(()=>{
 const body=$('#myBody')
 const product=(i,info)=>`<a class="myItem" href="${productURL(i)}"><img src="/dmasite/img/${products[i][0]}.jpg" alt=""><div><small>${isSmart(i)?'Edison Smart':products[i][4]==='PORKA'?'PORKA':'Edison Bulb'}</small><b>${products[i][1]}</b>${info}<span>商品詳細を見る →</span></div></a>`
 function orders(){
  const rows=orderHistory()
  body.innerHTML=rows.map(({id,date,items},index)=>`<div class="myCard">
   <div class="myMeta"><b>${date}</b> 注文番号 #${id}<span>${index<rows.length-2?'注文受付':'お届け済み'}</span></div>
   ${items.map(([i,n,unit])=>product(i,yen(unit)+' × '+n+'点')).join('')}
   <div class="mySummary"><div>商品小計（税込） <b>${yen(items.reduce((sum,[i,n,unit])=>sum+unit*n,0))}</b></div>
    <button class="myBtn" data-repeat="${index}">再注文する　→</button></div></div>`).join('')+
    '<p>再注文すると、同じ商品と数量がカートに追加されます。現在の価格と割引が適用されます。</p>'
  body.querySelectorAll('[data-repeat]').forEach(btn=>btn.onclick=()=>{
   for(const [i,n] of rows[btn.dataset.repeat].items)cart[i]=(cart[i]||0)+n
   syncStore();basket()
  })
 }
 function favorites(){
  body.innerHTML=[...activeFavorites()].map(i=>`<div class="myCard myFav">${product(i,price(i)+'（税込）')}<button data-remove="${i}">お気に入りから外す</button></div>`).join('')||
   '<div class="myCard myEmpty">お気に入りはまだありません。<p>商品詳細の「♡ お気に入りに追加」で、気になる商品を保存できます。</p><a class="myBtn" href="../products/">商品一覧を見る　→</a></div>'
  body.querySelectorAll('[data-remove]').forEach(btn=>btn.onclick=()=>{
   activeFavorites().delete(Number(btn.dataset.remove));syncStore();render()
  })
 }
 function info(edit=false,notice=''){
  const fields={company:'会社名',surname:'姓',given:'名',email:'メールアドレス',phone:'電話番号',address:'住所'}
  const person=profile()
  body.innerHTML=`<form class="myCard myForm" autocomplete="off"><p role="status">${notice}</p>
   ${edit?'<p>デモ用の架空の情報を入力してください。</p>':''}
   ${Object.keys(person).map(k=>`<label>${fields[k]}${edit?`<input name="${k}" type="${k==='email'?'email':k==='phone'?'tel':'text'}" maxlength="${k==='surname'?20:120}" required>`:'<b></b>'}</label>`).join('')}
   <div class="myControls">${edit?'<button type="button">キャンセル</button><button class="myBtn">変更を保存</button>':'<button type="button" class="myBtn">会員情報を編集</button>'}</div></form>`
  const form=body.querySelector('form')
  Object.values(person).forEach((value,i)=>{
   const field=form.querySelectorAll('label')[i].lastElementChild
   if(edit)field.value=value
   else field.textContent=value
  })
  form.querySelector('button').onclick=()=>info(!edit)
  form.oninput=e=>e.target.setCustomValidity('')
  form.onsubmit=e=>{
   e.preventDefault()
   if(!edit)return
   for(const input of form.querySelectorAll('input')){
    if(!input.value.trim()){input.setCustomValidity('入力してください');input.reportValidity();return}
    person[input.name]=input.value.trim()
   }
   sessionStorage.setItem(memberKey('profile'),JSON.stringify(person))
   syncStore();render('会員情報を変更しました。')
  }
 }
 function render(message){
  if(!signedIn){location.replace(loginURL());return}
  const person=profile()
  $('#kind').textContent=wholesale()?'法人会員':'一般会員'
  $('#who').textContent=(wholesale()?person.company+'　':'')+person.surname+' '+person.given+' 様'
  $('.myLinks').hidden=!wholesale()
  $('#myCount').textContent=activeFavorites().size
  const tab=['#profile','#favorites'].includes(location.hash)?location.hash:'#orders'
  document.querySelectorAll('.myTabs a').forEach(a=>a.setAttribute('aria-current',a.hash===tab?'page':'false'))
  if(tab==='#orders')orders()
  else if(tab==='#favorites')favorites()
  else info(false,message)
 }
 $('#exitMember').onclick=()=>{
  if(Object.keys(cart).length&&!confirm('ログアウトするとカートが空になります。ログアウトしますか？'))return
  signedIn=false;memberType=0;cart={};syncStore();location.replace('../')
 }
 window.addEventListener('hashchange',()=>render())
 window.addEventListener('pageshow',e=>{if(e.persisted)render()})
 render()
})()
