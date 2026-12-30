const form=$('#brief'), notice=$('#notice'), draft=$('#draft')
$('#person').textContent=p.name
for(const [label,url] of contacts){
 const a=link($('#channels'),'',url)
 add(a,'span',label)
 add(a,'strong',label==='Email'?p.email:label==='WhatsApp'?p.whatsapp:'View profile ↗')
}
const phone=(p.whatsapp||'').replace(/\D/g,'')
const submit=form.querySelector('button')
if(p.email){
 submit.textContent='Open email draft ↗'
 notice.textContent='Review and send your message in your email app.'
}else if(phone){
 submit.textContent='Continue on WhatsApp ↗'
 notice.textContent='Review and send your message in WhatsApp.'
}else{
 notice.textContent='You can copy your brief here. Direct messaging is currently unavailable.'
}
if(p.email && phone){
 const wa=document.createElement('button')
 wa.className='btn'
 wa.id='whatsappDraft'
 wa.type='submit'
 wa.textContent='Continue on WhatsApp ↗'
 submit.after(wa)
 notice.textContent='Review and send your message in your email app or WhatsApp.'
}
form.onsubmit=async event=>{
 event.preventDefault()
 const data=new FormData(form)
 const subject=data.get('subject').trim()
 const body=data.get('message').trim()+'\n\n'+data.get('sender').trim()+'\n'+data.get('reply')
 const text=subject+'\n\n'+body
 if(p.email && event.submitter?.id!=='whatsappDraft'){
  location.href='mailto:'+p.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }else if(phone){
  window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank','noopener')
 }else{
  draft.value=text
  draft.hidden=false
  try{
   await navigator.clipboard.writeText(text)
   notice.textContent='Brief copied. No message has been sent.'
  }catch{
   draft.select()
   notice.textContent='Copy the selected brief to share it.'
  }
 }
}
