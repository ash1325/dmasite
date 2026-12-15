function resetFAQ(){
 searchFAQ('')
 scrollTo(0,0)
 $('#query').focus({preventScroll:true})
}
const groups=[
 ['エジソンバルブLED','口金・明るさ・調光器','M9 18h6M10 21h4M9 15c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Z'],
 ['エジソンスマート','接続・アプリ・説明書','M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M11 20h2'],
 ['ショッピング','発送・在庫・領収書','M3 7h18l-1 14H4ZM8 10V6a4 4 0 0 1 8 0v4'],
 ['使い方の画像・動画','スマート製品の操作方法','M2 4h20v16H2ZM10 8l6 4-6 4Z']
]
const faqLink=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
const watch=(id,label)=>faqLink('https://www.youtube.com/watch?v='+id,label)
const faqBank=[
 [0,'口金のE17とE26はどう違いますか？','数字は口金の直径の目安です。E17は約17mm、E26は約26mmです。照明器具に記載された口金と同じサイズを選んでください。','サイズ 大きさ 合わない ソケット'],
 [0,'調光器は使えますか？','電球の「調光器対応」表示と、調光器がLEDに対応しているかを確認してください。組み合わせに迷ったら、電球と調光器の型番を添えてご相談ください。','ちらつき 点滅 明るさ 調光器対応'],
 [0,'電球の明るさはどのように選べばいいですか？','明るさの目安は全光束（ルーメン）です。今の電球の値と比べてください。部屋全体を照らす場合は、複数の灯りを組み合わせる方法もあります。','lm ワット 暗い'],
 [0,'ゴールドとクリアの違いは？','ゴールドは色付き、クリアは透明なガラスです。フィラメントの輪郭をくっきり見せたいときはクリアがおすすめです。','色味 色 ガラス'],
 [1,'Wi-Fiに接続できず、アプリに製品を追加できません。','まず製品の型番とアプリで選択した機種を照合し、対応する通信方式を確認してください。Wi-Fiモデルは機種別の説明書から登録手順を確認できます。'+ '<a href="/dmasite/edison-smart/manual/">Web取扱説明書一覧</a>' ,'つながらない 繋がらない 接続できない ペアリング 登録できない 設定 ワイファイ'],
 [1,'取扱説明書はどこからダウンロードできますか？','パッケージの通信方式を確認し、該当する一覧から製品を選んでください。<br>'+ '<a href="/dmasite/edison-smart/manual/">Wi-Fi製品</a>' +'　'+faqLink('https://edison-led.co.jp/edison-smart/manual_matter/','Matter製品'),'マニュアル 取説 PDF'],
 [1,'スマートスピーカーで操作できますか？','対応する音声サービスや操作できる機能は製品ごとに異なります。購入前に製品仕様の対応サービス欄を確認してください。','alexa アレクサ siri google 音声 連携'],
 [1,'ダクトレール用の照明を選ぶときの注意点は？','ダクトレール用と引掛シーリング用では取り付け方法が異なります。天井の取り付け器具と製品の対応表示を照合してください。','天井 設置'],
 [2,'注文した商品はいつ発送されますか？','公式ショップでは、平日15時までに入金確認が済んだ注文は原則当日または翌営業日に発送されます。休業日や一部のメーカー直送品は対象外です。','配送 いつ届く 納期 出荷'],
 [2,'在庫を確認するには？','商品名または商品番号と必要な数量を、ページ下部の「メールお問い合わせ」からお知らせください。','品切れ 大量注文'],
 [2,'領収書を発行できますか？','インボイス対応の領収書を発行できます。'+faqLink('https://edison-led.co.jp/shopping-guide/#info06','発行手順を見る'),'インボイス 適格請求書'],
 [2,'贈り物に金額入りの納品書を入れたくありません。','通常は金額が記載された納品書が同封されます。不要な場合は、注文時の備考欄に「納品書不要」とご記入ください。','ギフト プレゼント'],
 [2,'法人価格はどこで確認できますか？','ログインで法人会員を選択し、製品一覧から商品を開くと卸単価と発注単位を確認できます。','卸売 業務用'],
 [3,'スマート電球の登録方法を動画で見たい。',watch('Exu0i6q0sIQ','スマート電球の登録動画を見る'),'デバイス アプリ 初期設定 追加 ペアリング'],
 [3,'Alexaとの連携方法は？',watch('Tvi25dnGnMI','Alexaアプリとの連携動画を見る'),'アレクサ 音声 設定'],
 [3,'マルチスマートリモコンの登録方法は？',watch('nVP6l5cURPg','リモコンの登録動画を見る'),'アプリ 初期設定 デバイス'],
 [3,'赤外線リモコンの使い方は？',watch('m8w7KWc5dAY','赤外線リモコンの操作動画を見る'),'マルチスマートリモコン 操作']
]
if(!smart){
 groups.push(['照明器具（PORKA・その他のブランド）','ポルカ'])
 faqBank.push(
  [4,'PORKAのソケットにエジソンバルブLEDは使えますか？','まずソケットと電球の口金を確認してください。例えば、E26のソケットにはE26の電球を選びます。器具がLED電球に対応しているか、電球の消費電力やサイズが器具の指定範囲に収まるかもご確認ください。','ポルカ 互換性 E17'],
  [4,'照明器具に電球は付属していますか？','商品によって異なります。商品写真に電球が写っていても、器具のみの販売の場合があります。商品説明の「付属品」や「電球別売」の表記をご確認ください。','ポルカ セット 同梱'],
  [4,'ペンダントライトのコードは60cmと100cmのどちらがいいですか？','天井から電球の下端までの希望の長さを、ひもなどで再現してみてください。コードの長さにソケットや電球の高さも加わります。ダイニングでは、座ったときに向かいの人の顔が隠れないかも確認しましょう。','ポルカ 長さ 高さ 食卓'],
  [4,'他社製のシェードを取り付けられますか？','ソケットがシェードの取り付けに対応しているか確認し、固定方法や取り付け穴の直径、対応重量を照らし合わせてください。組み合わせが分からない場合は、両方の型番を添えて<a href="../contact/">お問い合わせください</a>。','ポルカ 他ブランド ランプシェード'],
  [4,'PORKA以外の照明器具も見比べられますか？','<a href="../products/?category=lighting">照明器具一覧</a>では、PORKAのほか、真鍮のペンダントソケットなどもご覧いただけます。お部屋の雰囲気に合わせて、素材や色、コードの長さを比べてみてください。','ポルカ 他社 ブランド 比較']
 )
}
function faqRows(ids,showGroup=false){
 return ids.map(i=>{
  const [group,q,a]=faqBank[i]
  return `<details><summary><b>Q</b><span>${showGroup?'<em>'+groups[group][0]+'</em>':''}${q}</span></summary><p>${a}</p></details>`
 }).join('')
}
function openGroup(i){
 searchFAQ('')
 document.querySelectorAll('.topics button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.group)===i))
 $('#groupRows').innerHTML='<h2>'+groups[i][0]+'</h2>'+faqRows(faqBank.flatMap(([group],n)=>group===i?[n]:[]))
 $('#groupRows').focus({preventScroll:true})
 $('#groupRows').scrollIntoView()
}
function searchFAQ(value){
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[‐‑−-]/g,'')
 const terms=norm(value).trim().split(/\s+/).filter(Boolean)
 if($('#tradeQuestions'))$('#tradeQuestions').hidden=!!terms.length
 $('#query').value=value
 document.querySelectorAll('.keywords button').forEach(b=>b.setAttribute('aria-pressed',norm(b.textContent)===norm(value)))
 document.querySelectorAll('.topics button').forEach(b=>b.setAttribute('aria-pressed',false))
 $('#groupRows').replaceChildren()
 $('#matches').hidden=!terms.length
 $('#topFAQ').hidden=!!terms.length
 if(!terms.length)return
 const ids=faqBank.flatMap(([group,q,a,k],i)=>{
  const text=norm([groups[group][0],q,a.replace(/<[^>]*>/g,''),k].join(' '))
  return terms.every(t=>text.includes(t))?[i]:[]
 })
 $('.resultHead strong').textContent='検索結果　'+ids.length+'件'
 $('#found').innerHTML=ids.length?faqRows(ids,true):'<p>該当する質問がありません。短い言葉で検索するか、下のカテゴリーからお探しください。</p>'
}

const generalCount=faqBank.length
function refreshTradeFAQ(){
 faqBank.length=generalCount
 $('#tradeQuestions')?.remove()
 if(wholesale()){
  faqBank.push(...tradeFAQ.map(([q,a,k])=>[2,q,a,'法人 卸売 '+k]))
  $('#topFAQ').insertAdjacentHTML('beforebegin',`<div id="tradeQuestions"><h2>法人向けのよくある質問</h2>${faqRows(tradeFAQ.map((_,i)=>generalCount+i))}</div>`)
 }
 searchFAQ($('#query').value)
}
document.addEventListener('memberchange',refreshTradeFAQ)
refreshTradeFAQ()
const topic=new URLSearchParams(location.search).get('q')
if(topic) searchFAQ(topic)
