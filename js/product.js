const gallery=$('.productPhotos'),stage=$('.stage'),mainPhoto=stage.querySelector('img')
const thumbs=[...gallery.querySelectorAll('.thumbs button')]
const productName=mainPhoto.alt
let slide=0,touch
function displaySlide(index){
 slide=(index+thumbs.length)%thumbs.length
 mainPhoto.src=thumbs[slide].querySelector('img').src
 mainPhoto.alt=productName+'　商品画像'+(slide+1)
 stage.querySelector('span').textContent=(slide+1)+' / '+thumbs.length
 thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',i===slide))
}
thumbs.forEach((b,i)=>b.onclick=()=>displaySlide(i))
stage.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>displaySlide(slide+(i?1:-1)))
gallery.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  displaySlide(slide+(e.key==='ArrowRight'?1:-1))
  thumbs[slide].focus({preventScroll:true})
 }
}
stage.ontouchstart=e=>touch=e.touches[0]
stage.ontouchend=e=>{
 if(!touch)return
 const end=e.changedTouches[0],dx=end.clientX-touch.clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY))displaySlide(slide+(dx<0?1:-1))
 touch=null
}
const reviewID=$('.productView').dataset.id,form=$('#reviewForm')
function showReviews(){
 const {mine,html,rows}=rating(reviewID)
 $('.ratingLink').innerHTML=html+'　レビューを見る（デモ）'
 $('#average').innerHTML=html
 $('#write').textContent=mine?'レビューを編集':'レビューを書く'
 $('#reviewList').replaceChildren()
 rows.forEach(([score,comment],i)=>{
  const own=mine&&i===0
  const row=document.createElement('div')
  row.innerHTML='<span class="stars" aria-label="星'+score+'つ" style="--fill:'+score*20+'%">★★★★★</span>　'+(own?'あなたの投稿':'購入者 '+String.fromCharCode(65+i-Number(!!mine))+'（サンプル）')+'<p></p>'
  row.querySelector('p').textContent=comment
  if(own){
   const remove=document.createElement('button')
   remove.textContent='自分の投稿を削除'
   remove.onclick=()=>{
    localStorage.removeItem(reviewKey(reviewID))
    form.hidden=true
    showReviews()
    $('#notice').textContent='投稿を削除しました。'
   }
   row.append(remove)
  }
  $('#reviewList').append(row)
 })
}
function paintStars(){
 form.querySelectorAll('label span').forEach((el,i)=>el.classList.toggle('lit',i<Number(form.elements.score.value)))
}
$('#write').onclick=()=>{
 const mine=myReview(reviewID)
 form.reset()
 form.hidden=false
 $('#notice').textContent=''
 if(mine){
  form.elements.score.value=mine[0]
  form.querySelector('textarea').value=mine[1]
 }
 paintStars()
 form.querySelector('input:checked,input:first-of-type').focus({preventScroll:true})
 form.scrollIntoView({block:'center'})
}
form.onchange=paintStars
$('#cancel').onclick=()=>{form.hidden=true;$('#write').focus()}
form.onsubmit=e=>{
 e.preventDefault()
 const comment=form.querySelector('textarea').value.trim()
 if(!comment){$('#notice').textContent='コメントを入力してください。';return}
 try{localStorage.setItem(reviewKey(reviewID),JSON.stringify([Number(form.elements.score.value),comment]))}
 catch{$('#notice').textContent='このブラウザでは保存できません。';return}
 form.hidden=true
 showReviews()
 $('#notice').textContent='レビューを保存しました。'
}
showReviews()
window.addEventListener('storage',showReviews)
window.addEventListener('pageshow',showReviews)
