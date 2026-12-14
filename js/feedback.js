(() => {
 const reasons = [
  ['unclear','説明がわかりにくい'], ['missing','必要な情報がない'],
  ['visual','画像や動画で見たい'], ['unresolved','試しても解決しない'], ['other','その他']
 ]
 const thumb = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M2 10h4v11H2zM6 11c4-3 5-6 5-9 4 0 4 3 3 7h6q3 0 2 4l-2 7q-.4 1-2 1h-8l-4-2"/></svg>'
 const votes = new Map()
 function mount(box, kind, id) {
  box.className = 'helpVote'
  box.innerHTML = `
   <div class="voteLine" role="group" aria-label="役立ち度の評価">
    <strong>この${kind==='faq'?'回答':'記事'}は役に立ちましたか？</strong>
    <div class="voteButtons">
     <button type="button" data-vote="yes">${thumb}はい</button>
     <button type="button" data-vote="no">${thumb}いいえ</button>
    </div>
   </div>
   <div class="voteWhy" hidden>よろしければ、理由を教えてください（任意）
    <div role="group" aria-label="理由を一つ選択">${reasons.map(([key,label])=>`<button type="button" data-reason="${key}">${label}</button>`).join('')}</div>
   </div>
   <div role="status"></div>
   <div class="voteContact" hidden>解決しない場合は、<a href="${pageURL('contact')}">お問い合わせ窓口へ →</a></div>`
  function render(){
   const {vote,reason}=votes.get(id)||{}
   box.querySelectorAll('button').forEach(b=>{
    b.setAttribute('aria-pressed', b.hasAttribute('data-vote') ? b.dataset.vote===vote : b.dataset.reason===reason)
   })
   box.querySelector('.voteWhy').hidden = vote!=='no'
   box.querySelector('.voteContact').hidden = vote!=='no'
   box.querySelector('[role=status]').textContent = reason ? 'ご意見ありがとうございます。' : vote ? 'ご回答ありがとうございます。' : ''
  }
  box.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b || b.getAttribute('aria-pressed')==='true') return
   const {reason,vote}=b.dataset
   votes.set(id,{vote:vote||'no',reason})
   render()
   // Local demo only. No analytics provider is loaded.
   window.dataLayer=window.dataLayer||[]
   window.dataLayer.push({event:reason?'support_reason':'support_vote',brand:smart?'smart':'bulb',
    content_type:kind,content_id:id,helpful:vote||'no',feedback_reason:reason||null})
  })
  render()
 }
 const article=document.getElementById('feedback')
 if(article) mount(article,'manual',location.pathname.split('/manual/').pop())
 const faq=document.querySelector('.faqPage')
 if(!faq)return
 faq.addEventListener('toggle',e=>{
  const row=e.target
  if(!row.matches('details[open]'))return
  const label=row.querySelector('summary span').cloneNode(true)
  label.querySelector('em')?.remove()
  row.querySelector('.helpVote')?.remove()
  const panel=document.createElement('div')
  mount(panel,'faq',label.textContent.trim())
  row.append(panel)
 },true)
 if(location.hash==='#feedback'){
  const first=faq.querySelector('#topFAQ details')
  first.open=true
  first.scrollIntoView({block:'start'})
 }
})()
