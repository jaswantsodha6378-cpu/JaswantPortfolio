const dialog=$('dialog'), media=$('#media')
// Warm one likely player, then reuse that exact element on tap.
function canWarmVideo(){
 const net=navigator.connection
 return !document.hidden && !net?.saveData && !['slow-2g','2g'].includes(net?.effectiveType)
}
let warmVideo, warmTimer
function clearWarm(){
 clearTimeout(warmTimer)
 if(!warmVideo)return
 warmVideo.removeAttribute('src')
 warmVideo.load()
 warmVideo=null
}
function prepareVideo(src){
 if(!canWarmVideo() || dialog.open || warmVideo?.getAttribute('src')===src)return
 clearWarm()
 warmVideo=document.createElement('video')
 warmVideo.playsInline=true
 warmVideo.preload='metadata'
 warmVideo.src=src
}
const visibleReels=new Set()
const nearReel=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.intersectionRatio>=0.45)visibleReels.add(e.target)
  else visibleReels.delete(e.target)
 }
 clearTimeout(warmTimer)
 if(!visibleReels.size){clearWarm();return}
 warmTimer=setTimeout(()=>prepareVideo([...visibleReels][0].dataset.video),450)
},{threshold:[0,.45]})
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearWarm()})
let change
function openProject(project){
 dialog.classList.toggle('makanViewer',project.folder==='makan')
 dialog.classList.toggle('player',Boolean(project.video))
 dialog.classList.toggle('artwork',Boolean(project.unit))
 let n=0
 const total=project.pages?.length||project.count||1
 dialog.classList.toggle('pageViewer',Boolean(project.pages))
 $('#title').textContent=project.title
 $('#external').hidden=!project.link
 $('#external').href=project.link||''
 $('#external').textContent=project.prototype?'View prototype ↗':project.live?'Visit live website ↗':project.prefix?'Open prototype ↗':'Open project ↗'
 for(const id of ['prev','next','position'])$('#'+id).hidden=total===1
 change=delta=>{
   n=(n+delta+total)%total
   media.replaceChildren()
   media.classList.toggle('longpage',Boolean(project.pages))
   media.scrollLeft=0
   media.scrollTop=0
   if(project.pages){
     const [label,slug,height]=project.pages[n]
     const strip=add(media,'div')
     strip.className='pageStrip'
     const hd=project.folder==='makan'
     const step=hd?(slug==='study'?3776:height):(slug==='home'?height:3240)
     for(let y=0;y<height;y+=step){
       const img=add(strip,'img')
       img.width=hd?3024:1920
       img.height=Math.min(step,height-y)
       img.alt=y?'':project.title+' — '+label
       img.loading=y?'lazy':'eager'
       img.src='assets/'+(project.folder||'bima')+'/'+slug+'-'+(y/step)+(hd?'.webp':'.jpg')
     }
     strip.onclick=e=>{
       const bounds=strip.getBoundingClientRect()
       const x=(e.clientX-bounds.left)/bounds.width
       const y=(e.clientY-bounds.top)/bounds.height
       strip.classList.toggle('zoomed')
       media.scrollLeft=x*strip.offsetWidth-media.clientWidth/2
       media.scrollTop=y*strip.offsetHeight-(e.clientY-media.getBoundingClientRect().top)
     }
     $('#position').textContent=(n+1)+' / '+total+' · '+label
     return
   }else if(project.video){
     const v=warmVideo?.getAttribute('src')===project.video?warmVideo:document.createElement('video')
     if(v===warmVideo)warmVideo=null
     clearWarm()
     media.append(v)
     v.preload='auto'
     v.controls=true
     v.playsInline=true
     if(project.cover)v.poster=project.cover
     if(!v.hasAttribute('src'))v.src=project.video
   }else{
     const img=add(media,'img')
     img.alt=project.title+' screen '+(n+1)
     img.src=project.slides?.[n] || (project.prefix?'assets/'+project.prefix+(n+1)+'.jpg':project.cover)
   }
   const label=project.labels?.[n]
   if(project.unit){
     const img=media.querySelector('img')
     const full=link(media,'',img.src)
     full.title='Open full-size artwork'
     full.append(img)
   }
   $('#position').textContent=(n+1)+' / '+total+(label?'  ·  '+label:'')
   if(label)media.querySelector('img').alt=project.title+' — '+label
 }
 change(0)
 dialog.showModal()
 media.querySelector('video')?.play().catch(()=>{})
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{
 const video=media.querySelector('video')
 if(video){
  video.pause()
  video.removeAttribute('src')
  video.load()
 }
 media.replaceChildren()
}
$('#prev').onclick=()=>change(-1)
$('#next').onclick=()=>change(1)
let startTouch
media.addEventListener('touchstart',e=>{
 startTouch=e.touches.length===1&&!media.querySelector('video, iframe, .zoomed')?e.touches[0]:null
},{passive:true})
media.addEventListener('touchend',e=>{
 if(!startTouch||e.touches.length)return
 const dx=e.changedTouches[0].clientX-startTouch.clientX
 const dy=e.changedTouches[0].clientY-startTouch.clientY
 startTouch=null
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)&&!$('#next').hidden){
   if(e.cancelable)e.preventDefault()
   change(dx<0?1:-1)
 }
},{passive:false})
dialog.onkeydown=e=>{
 if(e.target.tagName==='VIDEO')return
 if(e.key==='ArrowRight')change(1)
 if(e.key==='ArrowLeft')change(-1)
}
function render(category){
 nearReel.disconnect()
 visibleReels.clear()
 clearWarm()
 $('#cards').replaceChildren()
 for(const project of orderedProjects){
   if(category!=='All'&&category!==project.category)continue
   const card=add($('#cards'),'article')
   if(project.category==='UI/UX Design')card.classList.add('interface')
   if(project.unit)card.classList.add('design')
   const action=()=>project.cover||project.video?openProject(project):window.open(project.link,'_blank','noopener')
   if(project.cover){
    const frame=project.video?add(card,'figure'):card
    const img=add(frame,'img')
    if(project.video){
      frame.className='reel'
      frame.dataset.video=project.video
      nearReel.observe(frame)
      card.onpointerenter=card.onfocusin=()=>prepareVideo(project.video)
      frame.onclick=action
      if(project.duration)add(frame,'figcaption',project.duration)
    }
    img.src=project.cover
    img.loading='lazy'
    img.alt=project.title
    if(!project.video)img.onclick=action
   }
   const box=add(card,'div')
   const count=project.pages?.length||project.count
   add(box,'small',project.caseStudy?'UI/UX Design · Mobile app':project.category+(count?'  ·  '+count+' '+(project.unit||'screens'):''))
   add(box,'h3',project.title)
   add(box,'p',project.description)
   add(box,'button',project.caseStudy?'View case study →':project.pages?'Explore design →':project.slides?'View slideshow →':project.unit==='pages'?'Read brochure →':project.unit?'View designs →':project.count?'View screens →':project.video?'Play video →':'View project →').onclick=action
   if(project.pages){
     card.style.cursor='pointer'
     card.onclick=e=>{if(!e.target.closest('a,button,img'))action()}
   }
   if(project.link&&(project.cover||project.video))link(box,project.prototype?'Prototype ↗':project.live?'Live website ↗':project.prefix?'Figma ↗':'Project link ↗',project.link)
 }
}
const priority=['Video Editing','UI/UX Design','Graphic Design']
const present=new Set(p.projects.map(item=>item.category))
const categories=[...new Set([...priority,...present])].filter(name=>present.has(name))
const orderedProjects=categories.flatMap(name=>p.projects.filter(item=>item.category===name))
if(categories.length>1)for(const label of ['All',...categories]){
 const btn=add($('#filters'),'button',label==='Graphic Design'?'Graphics Design':label)
 btn.classList.toggle('selected',label==='All')
 btn.setAttribute('aria-pressed',label==='All')
 btn.onclick=()=>{
  const old=$('#filters .selected')
  old?.classList.remove('selected')
  old?.setAttribute('aria-pressed','false')
  btn.classList.add('selected')
  btn.setAttribute('aria-pressed','true')
  render(label)
 }
}
const categoryIndex=categories.indexOf(new URLSearchParams(location.search).get('category'))
if(categoryIndex>=0 && categories.length>1) $('#filters').children[categoryIndex+1].click()
else render('All')
