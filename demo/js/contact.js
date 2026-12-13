(()=>{
 const form=$('#ask'), fields=form.elements, review=$('#askReview'), done=$('#askDone')
 const list=review.querySelector('dl')
 function switchKind(){
  const hide=fields.kind.value!=='法人のお客様'
  $('#companyFields').hidden=hide
  $('#companyFields').disabled=hide
 }
 function step(index){
  document.querySelectorAll('.steps li').forEach((li,i)=>{
   if(i===index)li.setAttribute('aria-current','step')
   else li.removeAttribute('aria-current')
  })
  ;[form,review,done].forEach((part,i)=>part.hidden=i!==index)
  const focus=index?[form,review,done][index].querySelector('h2'):form.querySelector(':checked')
  focus.focus({preventScroll:true})
  $('.steps').scrollIntoView()
 }
 if(wholesale())fields.kind.value='法人のお客様'
 switchKind()
 form.onchange=switchKind
 form.oninput=e=>{e.target.setCustomValidity('');fields.mailCheck.setCustomValidity('')}
 form.onsubmit=e=>{
  e.preventDefault()
  if(fields.mail.value!==fields.mailCheck.value)fields.mailCheck.setCustomValidity('メールアドレスが一致しません。')
  for(const el of form.querySelectorAll('input:enabled,textarea')){
   if(!el.value.trim())el.setCustomValidity('入力してください。')
  }
  if(!form.reportValidity())return
  list.replaceChildren()
  function row(label,value){
   const dt=document.createElement('dt'),dd=document.createElement('dd')
   dt.textContent=label;dd.textContent=value;list.append(dt,dd)
  }
  row('お問い合わせ区分',fields.kind.value)
  for(const label of form.querySelectorAll('.formLine>label')){
   const el=label.control
   if(el.matches(':disabled')||el===fields.mailCheck)continue
   const prefix=el===fields.street?'〒'+fields.zip1.value+'-'+fields.zip2.value+'\n':''
   row(label.textContent,prefix+el.value.trim())
  }
  step(1)
 }
 $('#revise').onclick=()=>step(0)
 $('#finish').onclick=()=>{form.reset();list.replaceChildren();step(2)}
})()
