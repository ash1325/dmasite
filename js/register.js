const registration=$('#regForm')
const fields=registration.elements
const business=()=>fields.kind.value==='business'
function updateType(){
 const corporate=business()
 for(const field of [$('#companyFields'),fields.phone]){
  field.disabled=!corporate
  field.hidden=!corporate
 }
 $('#phoneRow').hidden=$('.bizInfo').hidden=!corporate
 $('#formTitle').textContent=corporate?'法人のお取引申請':'お客様情報'
 $('#nameLabel').textContent=corporate?'ご担当者名':'お名前'
 fields.consent.checked=false
}
function showStep(step){
 ;[registration,$('#regConfirm'),$('#regDone')].forEach((block,i)=>block.hidden=i!==step)
 document.querySelectorAll('.regSteps li').forEach((node,i)=>{
  if(i===step)node.setAttribute('aria-current','step')
  else node.removeAttribute('aria-current')
 })
 const title=$('.pageTitle h1')
 title.tabIndex=-1
 title.focus({preventScroll:true})
 window.scrollTo(0,0)
}
for(const type of fields.kind)type.onchange=updateType
if(new URLSearchParams(location.search).get('type')==='business')fields.kind.value='business'
updateType()
$('#sample').onclick=()=>{
 const sample={company:'株式会社サンプル',position:'店舗開発部 部長',website:'https://example.com',zip:'000-0000',address:'福岡県サンプル市見本町1-2-3',purpose:'店舗・施設への導入',project:'新店舗にペンダントライトを12点',fullName:'山田 太郎',kana:'やまだ たろう',phone:'00000000000',email:'sample@example.com',repeat:'sample@example.com'}
 for(const [key,value] of Object.entries(sample)){
  if(fields[key].disabled)continue
  fields[key].value=value
  fields[key].setCustomValidity('')
 }
 fields.consent.checked=false
}
registration.oninput=e=>{
 e.target.setCustomValidity('')
 fields.repeat.setCustomValidity('')
}
registration.onsubmit=e=>{
 e.preventDefault()
 const rows=[['会員種別',business()?'法人（取引申請）':'個人']]
 for(const el of registration.querySelectorAll('input:not([type=radio],[type=checkbox]),textarea,select')){
  if(el.matches(':disabled'))continue
  const value=el.value.trim()
  if(el.required&&!value)el.setCustomValidity('入力してください。')
  if(el===fields.repeat){
   if(el.value!==fields.email.value)el.setCustomValidity('メールアドレスが一致しません。')
   continue
  }
  rows.push([el.labels[0].firstChild.textContent,value||'未入力'])
 }
 if(!registration.reportValidity())return
 const list=$('#regConfirm dl')
 list.replaceChildren()
 for(const [key,value] of rows){
  const dt=document.createElement('dt'),dd=document.createElement('dd')
  dt.textContent=key
  dd.textContent=value
  list.append(dt,dd)
 }
 $('#completeReg').textContent=business()?'法人取引を申請する（デモ）':'会員登録する（デモ）'
 showStep(1)
}
$('#editReg').onclick=()=>showStep(0)
$('#completeReg').onclick=()=>{
 const corporate=business()
 $('#regDone h2').textContent=corporate?'法人取引の申請を受け付けました（デモ）':'個人会員の登録が完了しました（デモ）'
 $('#regDone p').textContent=corporate?'実際のお取引では、担当者から取引条件と口座開設書をご案内します。書類審査と承認が完了するまで、卸価格はご利用いただけません。':'このデモではアカウントの作成やメール送信は行いません。画面上部のログインから一般会員の操作をお試しいただけます。'
 registration.reset()
 $('#regConfirm dl').replaceChildren()
 showStep(2)
}
$('#reviewRegistration').disabled=false
