const $=s=>document.querySelector(s), p=window.profile
function add(parent,tag,text=''){
 const el=document.createElement(tag)
 el.textContent=text
 parent.append(el)
 return el
}
function link(parent,label,url){
 const a=add(parent,'a',label)
 a.href=url
 a.target='_blank'
 a.rel='noopener'
 return a
}
const page=document.body.dataset.page
document.title=page==='Home'?p.name+' | Creative Portfolio':page+' | '+p.name
$('#credit').textContent='© '+new Date().getFullYear()+' '+p.name
if($('#bio')){
if($('#name'))$('#name').textContent=p.name
if($('#intro'))$('#intro').textContent=p.intro
for(const paragraph of p.about.split(/\n\s*\n/)){
 const line=add($('#bio'),'p')
 const pos=paragraph.indexOf(p.name)
 if(p.name && pos>=0){
  line.append(paragraph.slice(0,pos))
  add(line,'strong',p.name)
  line.append(paragraph.slice(pos+p.name.length))
 }else line.textContent=paragraph
}
$('#profile-name').textContent=p.name
const portrait=$('#portrait img')
portrait.alt=p.name
if(p.photo && p.photo!==portrait.getAttribute('src')){
 portrait.onerror=()=>{portrait.onerror=null;portrait.src='assets/jaswant.png'}
 portrait.src=p.photo
}
const avatar=$('#avatar')
if(avatar){
 avatar.textContent=p.name.trim().split(/ +/).map(x=>x[0]).slice(0,2).join('')
 if(p.photo){
  const photo=new Image()
  photo.fetchPriority='low'
  photo.alt=p.name
  photo.onload=()=>avatar.replaceChildren(photo)
  const illustrated=p.photo==='assets/jaswant.png'
  if(illustrated)photo.onerror=()=>{photo.onerror=null;photo.src=p.photo}
  photo.src=illustrated?'assets/jaswant-avatar.png':p.photo
 }
}
if(p.resume){
 $('#download').href=p.resume
 $('#download').hidden=false
}
}
const contacts=[['Email',p.email&&'mailto:'+p.email],['WhatsApp',p.whatsapp&&'https://wa.me/'+p.whatsapp.replace(/\D/g,'')],['LinkedIn',p.linkedin],['Instagram',p.instagram],['Behance',p.behance]].filter(pair=>pair[1])

document.querySelectorAll('.socials').forEach(row=>contacts.forEach(([label,url])=>link(row,label+' ↗',url)))
function theme(dark){
 document.documentElement.classList.toggle('dark',dark)
 $('#theme').textContent=dark?'☀':'☾'
}
try{theme(localStorage.mode==='dark')}catch{}
$('#theme').onclick=()=>{
 const dark=!document.documentElement.classList.contains('dark')
 theme(dark)
 try{localStorage.mode=dark?'dark':'light'}catch{}
}
function menu(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('header').onclick=e=>{if(e.target.closest('a'))menu(false)}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){
   menu(false)
   $('#menu').focus()
 }
})
matchMedia('(max-width: 850px)').addEventListener('change',()=>menu(false))
const toolIcons=new Map(Object.entries({
 'Premiere Pro':'premiere.svg','CapCut':'capcut.svg','Photoshop':'photoshop.svg',
 'Figma':'figma.svg','ChatGPT':'chatgpt.svg','Gemini':'gemini.svg',
 'Google Flow':'flow.png','Claude':'claude.svg',
 'Leonardo AI':'leonardo.png','Kling AI':'kling.svg',
 'Higgsfield':'higgsfield.ico','Seedance AI':'seedance.ico'
}))
function toolBadge(parent,name){
 const item=add(parent,'b')
 item.className='tool-badge'
 const icon=toolIcons.get(name)
 if(icon){
  const image=add(item,'img')
  image.alt=''
  image.width=image.height=24
  image.src='assets/tools/'+icon
  image.onerror=()=>image.remove()
 }
 item.append(name)
}
if($('#tools'))p.tools.split(',').map(t=>t.trim()).filter(Boolean).forEach(t=>toolBadge($('#tools'),t))
