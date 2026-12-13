const series={standard:'スタンダード',spiral:'スパイラル',nostalgia:'ノスタルジア',other:'その他'}
function manualKey(text){
 return text.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+96)).replace(/[\s‐‑–ー-]/g,'')
}
function resetCatalog(){
 if($('#baseSize'))$('#baseSize').value=''
 $('#ratingLimit').value='0'
 $('#ratingSort').value=''
 $('#catalogQuery').value=''
 filterCatalog('all')
}
function filterCatalog(kind,initial=false){
 const input=$('#catalogQuery')
 if(initial)input.value=new URLSearchParams(location.search).get('q')||''
 kind=kind||$('.catalog [aria-pressed=true]').dataset.kind
 document.querySelectorAll('.catalog [data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===kind))
 const terms=input.value.trim().split(/\s+/).map(manualKey)
 const base=$('#baseSize')?.value||''
 const minimum=Number($('#ratingLimit').value)
 const sort=$('#ratingSort').value
 const matches={}
 const ratings=products.map(([id])=>rating(id))
 products.forEach(([id,name,,description,brand,type],i)=>{
  if(ratings[i].score<minimum||isSmart(i)!==smart||!name.toLowerCase().includes(base))return
  const category=smart?(name.includes('スポットライト')?'spot':name.includes('シーリングライト')?'ceiling':'bulb'):
   brand?'lighting':type||'standard'
  if(kind==='socket'?!(brand&&name.includes('ソケット')):kind==='porka'?brand!=='PORKA':kind!=='all'&&category!==kind)return
  const tags=brand?(brand==='PORKA'?'ポルカ 照明器具':'照明器具'):smart?'Edison Smart エジソンスマート':'Edison Bulb エジソンバルブ LED 電球 '+series[category]
  const key=manualKey([name,tags,name.includes('GLOBE')?'グローブ':'',smart?description:''].join(' '))
  if(terms.every(word=>key.includes(word)))(matches[category]??=[]).push(i)
 })
 const ids=Object.values(matches).flat()
 if(sort)ids.sort((a,b)=>ratings[b][sort]-ratings[a][sort]||ratings[b].score-ratings[a].score||ratings[b].count-ratings[a].count)
 $('.catalog [role=status]').textContent=ids.length+'件の製品'
 $('.catalogCount button').hidden=kind==='all'&&!input.value&&!base&&!minimum&&!sort
 const results=smart||sort?`<div class="grid">${cards(ids)}</div>`:Object.entries({...series,lighting:'照明器具'}).map(([k,label])=>matches[k]?`<h3 class="groupTitle">${label}</h3><div class="grid">${cards(matches[k])}</div>`:'').join('')
 $('.catalogResults').innerHTML=ids.length?results:'<p class="emptyCatalog">該当する製品がありません。検索条件を変更するか、条件をクリアしてください。</p>'
 tradeCards()
 if(!initial){
  const params=new URLSearchParams()
  if(minimum)params.set('rating',minimum)
  if(sort)params.set('sort',sort)
  if(input.value)params.set('q',input.value)
  if(base)params.set('base',base)
  if(kind!=='all')params.set('category',kind)
  const path=pageURL('products')+(params.size?'?'+params:'')
  history.replaceState(history.state,'',path)
 }
}

const filters=new URLSearchParams(location.search)
const category=filters.get('category')
const base=filters.get('base')||category
if($('#baseSize')&&['e17','e26'].includes(base))$('#baseSize').value=base
for(const [id,key] of [['ratingLimit','rating'],['ratingSort','sort']]){
 const el=document.getElementById(id)
 if([...el.options].some(o=>o.value===filters.get(key)))el.value=filters.get(key)
}
window.addEventListener('pageshow',e=>{if(e.persisted)filterCatalog()})
window.addEventListener('storage',()=>filterCatalog())
filterCatalog([...document.querySelectorAll('[data-kind]')].some(btn=>btn.dataset.kind===category)?category:'all',true)
function cards(ids){
 return ids.map(i=>{
  const [img,name]=products[i]
  return `<a href="${productURL(i)}"><img loading="lazy" src="/dmasite/img/${img}.jpg" alt="">${name}<div class="cardRating">${rating(img).html}</div></a>`
 }).join('')
}
