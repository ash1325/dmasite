const $=q=>document.querySelector(q), panel=$('dialog'), content=$('article')
const products=[
 [101,'E26 チューブ ゴールド',1980,'細長いガラスの中に、縦に伸びるフィラメント。カウンターの上に複数並べると、光のラインがきれいに揃います。'],
 [102,'E26 ミニGLOBE ゴールド',1980,'小ぶりな球形とゴールドのガラスが特徴。ベッドサイドなど、近くで灯りを楽しむ場所に。'],
 [103,'E26 GLOBE クリア',1980,'丸いガラス越しにフィラメントが見えるクリアタイプ。シェードのないペンダント照明におすすめです。'],
 [104,'E26 ロング クリア',1980,'縦長のフォルムが印象的な透明の電球。天井の高い空間で、吊り下げる高さを変えて楽しめます。'],
 [105,'E26 ノーマル クリア',1980,'昔ながらの電球の形をしたクリアタイプ。お気に入りのシェードと組み合わせて、食卓の灯りに。'],
 [106,'E17 ミニGLOBE ゴールド',2200,'小さなE17口金の照明器具に合わせる丸形電球。ゴールドのガラスがアクセントになります。'],
 [107,'TREO ミニスポットライト ブラック',7920,'ダクトレールに取り付ける黒いWi-Fi照明。壁に飾った絵や棚の一角に光を集めたいときに。型番 TRE-TL182BK'],
 [108,'AOITO スポットライト ホワイト',8800,'白い天井や壁に合わせやすいホワイトのスポットライト。光を当てたい場所と器具の取り付け位置を確認してお選びください。'],
 [109,'TREO ミニシーリングライト ホワイト',8690,'ダクトレール用のコンパクトなWi-Fi照明。白を基調としたキッチンや廊下に。型番 TRE-TL178WH'],
 [110,'TREO ミニシーリングライト アーム付き ブラック',8690,'アーム付きのダクトレール用Wi-Fi照明。天井からの出幅を考慮して配置を決められます。型番 TRE-TL177BK'],
 [111,'スマート E26 スパイラルGLOBE ゴールド',3410,'らせん状のフィラメントを楽しめる球形のWi-Fi電球。食卓のペンダント照明に。口金はE26です。'],
 [112,'スマートDUO E17 ミニGLOBE ハーフミラー ゴールド',3740,'上半分のミラー加工が特徴の小さなWi-Fi電球。光を見せたい方向と取り付け向きを確認してください。口金はE17です。'],
 [113,'E26 ミニGLOBE クリア',1980,'透明なガラスの小ぶりな丸形電球。フィラメントの光を見せたい小さなペンダント照明に。'],
 [114,'E26 ロング ゴールド',1980,'縦に長いゴールドのガラスが特徴。食卓やカウンターに並べて落ち着いた雰囲気を楽しめます。'],
 [115,'E17 ミニロング ゴールド',2200,'小さなE17口金に合わせた細長い電球。シェードの内側の寸法も合わせてご確認ください。'],
 [116,'AOITO スポットライト ブラック',8800,'黒いボディで天井にアクセントを。絵や植物など、目を引かせたい場所を照らすスポットライトです。'],
 [117,'TREO ミニシーリングライト ブラック',8690,'ダクトレールに取り付けるコンパクトなWi-Fi照明。黒いレールに馴染むブラックです。型番 TRE-TL178BK'],
 [118,'スマート E26 ノーマル クリア',3410,'使い慣れた形状のクリアなWi-Fi電球。ご自宅のE26器具と通信環境をご確認ください。'],
 [374,'PORKA E26 ツートーンペンダントライト',6820,'ゴールドのアクセントが映えるペンダントライト。食卓の上に並べて、電球ごとの形や光の違いを楽しめます。','PORKA'],
 [377,'PORKA E26 ツートーンレセップライト',9900,'電球の形を引き立てる、コンパクトなツートーンの照明器具。丸い電球と合わせると柔らかな印象に。','PORKA'],
 [372,'PORKA E26 リブド アルミニウムソケット 100cm',5830,'縦のラインが陰影を生むアルミニウム製のソケット。コードの長さは100cm。細長い電球ともよく合います。','PORKA'],
[501,'E26 スパイラル ノーマル ゴールド',2530,'ゴールドのガラス越しに、らせん状の光を楽しめる電球です。',null,'spiral'],
 [502,'E26 スパイラル GLOBE ゴールド',2530,'丸いガラスと渦を巻くフィラメントが目を引く一灯です。',null,'spiral'],
 [503,'E26 スパイラル ロング クリア',2530,'透明な縦長のガラスに、らせん状のフィラメントが浮かびます。',null,'spiral'],
 [504,'E26 ノスタルジア GLOBE ゴールド',2640,'温かみのあるゴールドのガラスを使った丸い電球です。',null,'nostalgia'],
 [505,'E26 ノスタルジア ロング グレー',2640,'落ち着いたグレーのガラスが、縦に伸びる光を引き立てます。',null,'nostalgia'],
 [506,'E17 ノスタルジア シャンデリア グレー',2310,'先端の細いシャンデリア形。E17口金の照明器具に合わせて。',null,'nostalgia'],
 [507,'E26 プラネタ GLOBE オリジン',3630,'球体の中心を横切る光が、惑星の輪を思わせる電球です。',null,'other'],
 [508,'E26 Tバーライン クリア 300mm',3630,'横に伸びる直線的なフォルムの電球。器具の周囲に十分なスペースがあるかご確認ください。',null,'other'],
 [509,'E17 シングル ミニGLOBE ゴールド',2200,'小ぶりな丸いガラスの中に一本のフィラメントが光ります。',null,'other'],
 [510,'E26 鐘型真鍮ペンダントソケット 60cm',5830,'鐘のように裾が広がる真鍮のソケット。コードの長さは60cmです。','照明器具'],
 [511,'E26 レトロ真鍮ペンダントソケット 100cm',6380,'アンティーク調の真鍮に編み込みのコードを合わせたペンダントソケットです。','照明器具'],
 [512,'E26 シリンダーライト ブラス',16500,'真鍮の円筒形のボディが電球のシルエットを引き立てます。','照明器具']]
let smart=document.body.classList.contains("smart"),itemIndex=0,cart={},view=null
let memberType=0
const wholesale=()=>signedIn&&memberType===1
const unitPrice=i=>Math.round(products[i][2]*(wholesale()?.65:1))
const price=i=>'¥'+unitPrice(i).toLocaleString('ja-JP')
const isSmart=i=>(i>=6&&i<12)||(i>=15&&i<18)
function rotatePromo(dir){
 const rail=$('#rail')
 if(dir>0)rail.append(rail.firstElementChild)
 else rail.prepend(rail.lastElementChild)
}
function enlarge(img){show(`<img style="max-height:80vh" src="/dmasite/img/${img}.jpg" alt="製品ギャラリー">`)}

const asset=name=>'/dmasite/brand/'+name
function show(html){content.innerHTML=html;panel.showModal();panel.scrollTop=0}
function zoomDiagram(img){
 if(!img.naturalWidth)return
 const dialog=$('#diagram')
 dialog.querySelector('img').src=img.src
 dialog.querySelector('img').alt=img.alt
 dialog.querySelector('div').scrollTo(0,0)
 dialog.showModal()
}
function openChapter(index){
 const chapter=$('#part'+index)
 chapter.open=true
 chapter.scrollIntoView({block:'start'})
 chapter.querySelector('summary').focus({preventScroll:true})
}
// 一般・法人・ゲストの順。ゲストが保存した商品はログイン先へ引き継ぐ。
const saved=[new Set(),new Set(),new Set()]
const activeFavorites=()=>saved[signedIn?memberType:2]
const memberKey=key=>'edison.'+memberType+'.'+key
function profile(){
 return JSON.parse(sessionStorage.getItem(memberKey('profile'))) || (wholesale()
  ? {company:'株式会社サンプル照明',surname:'佐藤',given:'葵',email:'sato@example.com',phone:'03-0000-0000',address:'東京都渋谷区サンプル町 2-1'}
  : {surname:'原田',given:'洸希',email:'harada@example.com',phone:'090-0000-0000',address:'福岡県福岡市中央区サンプル町 1-2'})
}
function orderHistory(){
 const past=JSON.parse(sessionStorage.getItem(memberKey('orders')))
 if(past)return past
 const sample=(id,date,i,n)=>({id,date,items:[[i,n,tierPrice(i,n)]]})
 const initial=[sample('1038','2026/12/03',smart?6:0,wholesale()?12:2),
         sample('1021','2026/11/14',smart?10:18,wholesale()?(smart?6:10):1)]
 sessionStorage.setItem(memberKey('orders'),JSON.stringify(initial))
 return initial
}
function checkoutDemo(){
 if(signedIn){
  const orders=orderHistory()
  const items=Object.entries(cart).map(([i,n])=>[Number(i),n,tierPrice(i,n)])
  orders.unshift({id:String(Number(orders[0].id)+1),date:new Date().toLocaleDateString('ja-JP'),items})
  sessionStorage.setItem(memberKey('orders'),JSON.stringify(orders))
 }
 cart={};syncStore()

}
const favoriteButton=document.createElement('button')
favoriteButton.id='savedItems'
favoriteButton.setAttribute('aria-haspopup','dialog')
favoriteButton.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M12 21 3.5 12.4C-1.8 6.5 6.2-.8 12 5.8 17.8-.8 25.8 6.5 20.5 12.4Z"/></svg><span aria-live="polite"></span>`
favoriteButton.onclick=openFavorites
$('#bag').before(favoriteButton)
function openFavorites(){
 if(signedIn)return location.assign(pageURL('mypage')+'#favorites')
 const rows=[...activeFavorites()].map(i=>`<a class="line" href="${productURL(i)}">${products[i][1]}　${price(i)} →</a>`)
 show(`<h3>お気に入り（${rows.length}件）</h3>${rows.join('')||'<p>商品詳細の「お気に入りに追加」で、ここに保存できます。</p>'}<a class="cta" href="${pageURL('products')}">商品一覧を見る</a>`)
}
let signedIn=false

const pageURL=page=>'/dmasite/edison-'+(smart?'smart':'bulb')+'/'+page+'/'
const productURL=i=>'/dmasite/edison-'+(isSmart(i)?'smart':'bulb')+'/products/'+products[i][0]+'/'
const current=products.findIndex(row=>row[0]===Number($('.productView')?.dataset.id))
function goFAQ(topic=''){
 location.assign(pageURL('faq')+(topic?'?q='+encodeURIComponent(topic):''))
}
function detail(i){
 panel.close()
 if(i===current)syncStore()
 else location.assign(productURL(i))
}
const yen=value=>'¥'+value.toLocaleString('ja-JP')
const bulkItem=i=>wholesale()&&products[i][4]==='PORKA'
const lotSize=i=>wholesale()&&!bulkItem(i)?6:1
const tierPrice=(i,qty)=>bulkItem(i)&&qty>=10?Math.round(unitPrice(i)*.9):unitPrice(i)
const tradeFAQ=[
 ['まとめ買いの対象と割引条件は？','このデモではPORKAの照明器具3商品が対象です。同一商品を10点以上で、その商品の全数に卸単価から10%引きの価格を適用します。異なる商品は合算しません。','割引 大口 まとめ買い ポルカ PORKA ロット'],
 ['発注単位は何点ですか？','デモでは対象のPORKA製品は1点単位、その他は6点単位です。製品一覧と商品詳細で各商品の条件を確認できます。','注文数 数量 最低発注数 ロット'],
 ['送料が無料になる条件は？','現行の卸取引では、1回の発注が下代で税抜30,000円以上の場合に送料無料です。デモのカートは税込の商品小計のみを表示し、送料を計算しません。','配送 送料無料 送料'],
 ['どのような支払い方法がありますか？','現行の卸サイトではクレジットカード、銀行振込、代金引換が利用できます。銀行振込は入金確認後の発送です。','決済 支払い 振込 請求'],
 ['不良品が届いた場合の手続きは？','到着後7日以内に、返送前にこのページ下部のお問い合わせ窓口へご連絡ください。注文番号と不具合の内容を添えると確認がスムーズです。','返品 交換 不良品 初期不良']
]
function tradeCards(){
 document.querySelectorAll('.catalogResults a').forEach(link=>{
  link.querySelector('.tradePrice')?.remove()
  if(!wholesale())return
  const i=products.findIndex((p,j)=>productURL(j)===link.pathname)
  if(i>=0)link.insertAdjacentHTML('beforeend',`<div class="tradePrice">卸単価 ${price(i)}　／　${lotSize(i)}点単位${bulkItem(i)?'<br>10点以上で '+yen(tierPrice(i,10))+'／点':''}</div>`)
 })
}
function tradeContent(){
 const onHome=$('main .actions')
 const anchor=onHome||$('.catalogTools')
 if(anchor&&!$('#tradeNews')){
  anchor.insertAdjacentHTML('beforebegin',`<div id="tradeNews">
   <div><small>WHOLESALE　／　DEMO</small><h2>法人会員へのお知らせ</h2>
   <p>対象のPORKA照明器具は、同一商品10点以上で卸単価からさらに10%OFF。</p>
   <a href="/dmasite/edison-bulb/products/?category=porka">まとめ買い対象の3商品を見る　→</a></div>
   <div><b>発注前のご案内</b><p>1回のご注文で下代が税抜30,000円以上の場合、送料無料です。</p>
   <a href="${pageURL('faq')}#tradeQuestions">法人向けFAQ・お支払い方法　→</a></div></div>`)
 }
 if($('#tradeNews'))$('#tradeNews').hidden=!wholesale()
 if($('#tradeQuestions'))$('#tradeQuestions').hidden=!wholesale()
 document.dispatchEvent(new Event('memberchange'))
 tradeCards()
}
function updateAmount(){
 const qty=Number($('#units').value),existing=cart[current]||0
 const total=existing+qty,rate=tierPrice(current,total)
 $('#buy').textContent=existing&&bulkItem(current)?qty+'点追加する（追加後 '+yen(total*rate)+'）':'カートに入れる　'+yen(qty*rate)
 const box=$('#bulkHint')
 box.hidden=!bulkItem(current)
 if(!box.hidden){
  const saving=(unitPrice(current)-rate)*total
  box.innerHTML='<strong>同一商品10点以上で10%OFF（デモ）</strong><br>1〜9点　'+price(current)+'／点　　10点以上　'+yen(tierPrice(current,10))+'／点<br>'+
  (existing?'カート内の'+existing+'点と合わせて':'')+total+'点の小計　'+yen(total*rate)+'<br>'+
  (saving?'通常の卸価格より '+yen(saving)+' お得です。':'あと'+(10-total)+'点で全数に割引が適用されます。')+
  (existing?' 追加後の同一商品すべてに単価を適用します。':'')
 }
}
function syncStore(){
 try{sessionStorage.setItem('edisonStore',JSON.stringify({cart,memberType,signedIn,saved:saved.map(set=>[...set])}))}catch{}
 $('#login').textContent=signedIn?profile().surname+'様':'ログイン'
 const size=activeFavorites().size
 favoriteButton.querySelector('span').textContent=size||''
 favoriteButton.setAttribute('aria-label',`お気に入り（${size}件）`)
 if(signedIn)favoriteButton.removeAttribute('aria-haspopup')
 else favoriteButton.setAttribute('aria-haspopup','dialog')
 tradeContent()
 document.querySelectorAll('[data-entry]').forEach(el=>{
  if(el.id!=='login')el.textContent=signedIn?'マイページ':'会員登録・ログイン'
  el.href=signedIn?pageURL('mypage'):loginURL()
 })
 const total=Object.values(cart).reduce((a,b)=>a+b,0)
 $('#count').textContent=total||''
 $('#bag').setAttribute('aria-label','カート（'+total+'点）')

 if(current<0)return
 itemIndex=current
 const lot=lotSize(current)
 $('#tradeAccess').textContent=wholesale()?'法人会員でログイン中　›':signedIn?'一般会員でログイン中　›':'法人価格の確認にはログイン　→'
 $('.unit').innerHTML=(wholesale()?'卸単価':'一般価格')+'　<strong>'+price(current)+'</strong>（税込／点）'
 $('.unit + p').textContent=(wholesale()?lot+'点単位で発注・卸条件は仮設定':'1点から購入可能')+'。区分を変更するとカートは空になります。'
 const units=$('#units')
 if(units.dataset.lot!==String(lot)||units.dataset.trade!==String(wholesale())){units.dataset.lot=lot;units.dataset.trade=wholesale();units.replaceChildren(...Array.from({length:bulkItem(current)?30:10},(_,i)=>new Option((i+1)*lot+'点',(i+1)*lot)))}
 $('.save').textContent=activeFavorites().has(current)?'♥ お気に入りから外す':'♡ お気に入りに追加'
 $('.productView .favorites').hidden=false
 $('.productView .favorites').onclick=openFavorites
 updateAmount()
}
function restore(){
 try{
  const data=JSON.parse(sessionStorage.getItem('edisonStore'))
  if(data){
   cart=data.cart;memberType=data.memberType;signedIn=data.signedIn
   data.saved.forEach((items,i)=>saved[i]=new Set(items))
  }
 }catch{}
 syncStore()
}
function change(n){if(n!==memberType){memberType=n;cart={};syncStore()}}
function add(){
 const i=current
 cart[i]=(cart[i]||0)+Number($('#units').value)
 syncStore();basket()
}
function basket(){
 location.assign(pageURL('cart'))
}
function help(){
 const faq=smart?[
 ['アプリに追加できない','製品の型番とアプリで選んだ機種が一致するか確認してください。','登録 接続 つながらない 繋がらない ペアリング'],
 ['自宅で使える？','購入前に通信方式と対応アプリを機種別の仕様表で確認します。','Wi-Fi wifi 環境']]:
 [['器具に取り付けられる？','器具と電球の口金サイズ、電球の外径、器具の使用条件を照合してください。','サイズ 口金 E26 寸法'],
 ['調光器で使える？','電球と調光器の両方で対応を確認してください。不明な場合は型番を添えてご相談ください。','明るさ 調光']]
 show(`<button onclick="detail(itemIndex)">← 商品詳細</button><h3>${products[itemIndex][1]}</h3><input type=search placeholder="困っていることを検索" aria-label="FAQ検索"><div id="results"></div><div id="guide"></div><button class="line" onclick="goFAQ()">よくある質問をもっと見る　→</button>`)
 const search=$('input[type=search]')
 search.oninput=()=>{$('#guide').innerHTML='';$('#results').innerHTML=faq.map(([q,a,keys],i)=>(q+a+keys).toLowerCase().includes(search.value.trim().toLowerCase())?`<details><summary>${q}</summary><p>${a}</p><button class="cta" onclick="guide(${i})">関連手順を見る →</button></details>`:'').join('')||'<p>該当なし。短い言葉でお試しください。</p>'}
 search.oninput()
 window.guide=(i)=>{
 const steps=smart?['製品ラベルで型番を確認','対応アプリで同じ製品を選択','登録後に製品一覧で表示を確認']:['器具の型番を確認','口金と寸法を照合','調光器の有無と対応を確認']
 $('#guide').innerHTML='<h3>Web説明書 ／ 手順例</h3>'+steps.map((s,j)=>`<label><input type=checkbox> ${j+1}　${s}</label>`).join('')+`<button class="line" onclick="goFAQ('${(smart?['アプリ','Wi-Fi']:['口金','調光器'])[i]||''}')">関連するよくある質問を見る →</button>`
 $('#guide').scrollIntoView()
 }
 $('#guide').innerHTML='<button class="line" onclick="guide()">Web取扱説明書を開く　→</button>'
}
function account(){
 location.assign(signedIn?pageURL('mypage'):loginURL())
}
function loginURL(){
 const login=pageURL('login')
 const root=smart?'/dmasite/edison-smart/':'/dmasite/edison-bulb/'
 if(location.pathname===login)return location.href
 if([root,pageURL('register')].includes(location.pathname))return login
 return login+'?returnTo='+encodeURIComponent(location.pathname+location.search+location.hash)
}
function enter(n){
 for(const i of saved[2])saved[n].add(i)
 saved[2].clear()
 signedIn=true
 memberType===n?syncStore():change(n)
 const root=smart?'/dmasite/edison-smart/':'/dmasite/edison-bulb/'
 const back=new URLSearchParams(location.search).get('returnTo')
 let target=root+(wholesale()?'#tradeNews':'')
 if(back?.startsWith(root)){
  const url=new URL(back,location.origin)
  if(url.origin===location.origin&&url.pathname.startsWith(root)&&!url.pathname.startsWith(pageURL('login')))target=url.href
 }
 location.replace(target)
}
function saveProduct(i){
 const items=activeFavorites()
 if(items.has(i))items.delete(i)
 else items.add(i)
 itemIndex=i
 const count=$('#units').value
 detail(i)
 $('#units').value=count;updateAmount()
}
$('#bag').removeAttribute('aria-haspopup')
$('#bag').onclick=basket;$('#closeBtn').onclick=()=>panel.close()

document.querySelectorAll('.brands button').forEach((button,i)=>{
 button.onclick=()=>location.assign(i?'/dmasite/edison-smart/':'/dmasite/edison-bulb/')
})
if($('video')){
 const film=$('video'), control=$('.playback')
 const sync=()=>{
  control.textContent=film.paused?'▶':'Ⅱ'
  control.setAttribute('aria-label',film.paused?'動画を再生':'動画を一時停止')
 }
 film.onplay=film.onpause=sync
 film.muted=true
 const play=()=>film.play().catch(sync)
 control.onclick=()=>film.paused?play():film.pause()
 if(!$('main').hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches) play()

}
for(const img of document.querySelectorAll('.prose img')){
 img.onclick=()=>zoomDiagram(img)
 img.onerror=()=>img.replaceWith(document.createTextNode('［図版を読み込めませんでした］'))
}
restore()
window.addEventListener('pageshow',e=>{if(e.persisted){panel.close();restore()}})

