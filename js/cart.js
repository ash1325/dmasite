(()=>{
 const relatedIds={"374": ["372", "510", "511"], "102": ["113", "502", "504"], "508": ["101", "503", "507"], "501": ["105", "502", "503"], "103": ["113", "502", "504"], "510": ["511", "372", "374"], "106": ["115", "506", "509"], "377": ["512", "374", "372"], "101": ["114", "104", "503"], "114": ["101", "104", "505"], "505": ["114", "503", "504"], "502": ["504", "103", "501"], "104": ["114", "503", "505"], "504": ["502", "103", "507"], "503": ["104", "114", "501"], "105": ["501", "103", "104"], "372": ["374", "511", "510"], "506": ["106", "115", "509"], "113": ["102", "103", "105"], "507": ["504", "502", "103"], "509": ["106", "115", "506"], "511": ["510", "374", "372"], "115": ["106", "506", "509"], "512": ["377", "510", "511"], "117": ["109", "110", "107"], "109": ["117", "110", "108"], "112": ["111", "118", "109"], "108": ["116", "107", "109"], "118": ["111", "112", "108"], "111": ["118", "112", "107"], "107": ["116", "108", "117"], "110": ["117", "109", "107"], "116": ["108", "107", "117"]}
 const area=$('#cartArea')
 const title=$('.pageTitle h1')
 const shop='<a class="shopLink" href="../products/">商品一覧を見る　→</a>'
 const image=i=>`<img src="/dmasite/img/${products[i][0]}.jpg" alt="">`
 function recommend(ids){
  const picks=new Set()
  for(const i of ids){
   for(const id of relatedIds[products[i][0]]||[]){
    const j=products.findIndex(row=>row[0]===Number(id))
    if(j>=0&&!cart[j])picks.add(j)
   }
  }
  if(!ids.length)(smart?[6,7,10]:[1,4,18]).forEach(i=>picks.add(i))
  $('#suggestions').innerHTML=picks.size?`<small>${ids.length?'RELATED PRODUCTS':'PICK UP'}</small>
   <h2>${ids.length?'関連商品':'おすすめ商品'}</h2><div class="shopGrid">${[...picks].slice(0,3).map(i=>
   `<a href="${productURL(i)}">${image(i)}<b>${products[i][1]}</b>${price(i)}（税込）</a>`).join('')}</div>`:''
 }
 function line(i,review){
  const n=cart[i],lot=lotSize(i),unit=tierPrice(i,n),name=products[i][1]
  return `<div class="shopRow">
   <a class="shopProduct" href="${productURL(i)}">${image(i)}<div>
    <small>${isSmart(i)?'Edison Smart':products[i][4]==='PORKA'?'PORKA':'Edison Bulb'}</small>
    <b>${name}</b>${wholesale()?'卸単価':'単価'}　${yen(unit)}（税込）<span>商品詳細を見る →</span></div></a>
   <div class="shopAdjust">${review?n+'点':`<div class="stepper">
    <button data-step="-${lot}" data-item="${i}" aria-label="${name}を${lot}点減らす" ${n<=lot?'disabled':''}>−</button>
    <strong>${n}</strong><button data-step="${lot}" data-item="${i}" aria-label="${name}を${lot}点増やす">＋</button></div>
    <button class="removeItem" data-item="${i}" data-step="0" aria-label="${name}を削除">削除</button>`}</div>
   <strong class="rowSum">${yen(unit*n)}</strong>
   ${wholesale()?`<div class="lotInfo">${bulkItem(i)?n>=10?'まとめ買い 10%OFF 適用中':'あと'+(10-n)+'点でこの商品が全数10%OFF':lot+'点単位でのご注文'}</div>`:''}</div>`
 }
 function render(review=false){
  const ids=Object.keys(cart).map(Number)
  const count=ids.reduce((s,i)=>s+cart[i],0)
  const sum=ids.reduce((s,i)=>s+tierPrice(i,cart[i])*cart[i],0)
  const discount=ids.reduce((s,i)=>s+unitPrice(i)*cart[i],0)-sum
  title.textContent=review?'ご注文内容の確認':'ショッピングカート'
  $('#cartTrade').innerHTML=wholesale()?tradeFAQ.slice(0,2).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''):''
  recommend(ids)
  $('#suggestions').hidden=review
  if(!count){
   area.innerHTML=`<div class="shopEmpty">カートに商品が入っていません。${shop}</div>`
   return
  }
  area.innerHTML=`<div class="shopLayout"><div><div class="shopHead">カート内の商品（${count}点）</div>
   ${ids.map(i=>line(i,review)).join('')}</div>
   <div class="shopSummary">
    <h2>ご注文内容</h2>
    <div aria-live="polite">
     <div class="shopPair">商品合計（${count}点）<span>${yen(sum+discount)}</span></div>
     ${discount?`<div class="shopPair shopDiscount">まとめ買い割引<span>−${yen(discount)}</span></div>`:''}
     <div class="shopPair shopTotal">商品小計（税込）<strong>${yen(sum)}</strong></div>
    </div>
    <p>送料は含まれていません。${review?'デモのため注文の送信・決済は行いません。':''}</p>
    <button class="shopNext">${review?'注文を確定する（デモ）':'購入手続きへ進む'}　→</button>
    ${review?'<button class="shopLink" id="editCart">← カートに戻る</button>':'<a class="shopLink" href="../products/">買い物を続ける</a>'}
   </div></div>`
  $('.shopNext').onclick=()=>{
   if(review){
    checkoutDemo()
    title.textContent='購入デモ完了'
    area.innerHTML=`<div class="shopEmpty">実際の注文・決済は行われていません。${signedIn?'<a class="shopLink" href="../mypage/#orders">注文履歴を見る　→</a>':shop}</div>`
   }else render(true)
   window.scrollTo(0,0)
  }
  if(review)$('#editCart').onclick=()=>{render();window.scrollTo(0,0)}
 }
 area.addEventListener('click',event=>{
  const button=event.target.closest('[data-step]')
  if(!button)return
  const {item,step}=button.dataset
  if(step==='0')delete cart[item]
  else cart[item]+=Number(step)
  syncStore();render()
  const target=area.querySelector(`[data-item="${item}"][data-step="${step}"]:enabled`)||area.querySelector(`[data-item="${item}"]:enabled`)
  target?.focus({preventScroll:true})
 })
 window.addEventListener('pageshow',e=>{if(e.persisted)render()})
 render()
})()
