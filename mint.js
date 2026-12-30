(()=>{
 const header=document.querySelector('header')
 const shrink=()=>header.classList.toggle('compact',scrollY>80)
 addEventListener('scroll',shrink,{passive:true})
 shrink()
 const name=document.querySelector('#name')
 if(name && name.textContent.includes(' ')){
  const parts=name.textContent.trim().split(' ')
  const last=document.createElement('em')
  last.textContent=parts.pop()
  name.replaceChildren(parts.join(' ')+' ',last)
 }
 const stage=document.querySelector('.showcase')
 if(!stage)return
 const clips=window.profile.projects.filter(x=>x.video).slice(0,3)
 if(!clips.length){stage.hidden=true;return}
 const fan=stage.querySelector('.fan'),player=fan.querySelector('video')
 const wings=fan.querySelectorAll('.wing'),steps=stage.querySelectorAll('.stepper button')
 const trigger=fan.querySelector('.play-reel')
 let current=0
 let inView=false, timer
 function prime(){
  clearTimeout(timer)
  timer=setTimeout(()=>{
   if(!inView || !canWarmVideo() || document.querySelector('dialog[open]') || player.hasAttribute('src'))return
   player.preload='metadata'
   player.src=clips[current].video
  },300)
 }
 function release(){
  clearTimeout(timer)
  if(player.hasAttribute('src')){
   player.pause()
   player.removeAttribute('src')
   player.load()
  }
  player.controls=false
  trigger.hidden=false
 }
 trigger.onclick=()=>{
  trigger.hidden=true
  player.controls=true
  clearTimeout(timer)
  player.preload='auto'
  if(!player.hasAttribute('src'))player.src=clips[current].video
  player.play().catch(err=>{if(err.name!=='AbortError')release()})
 }
 function show(offset){
  current=(current+offset+clips.length)%clips.length
  const clip=clips[current]
  release()
  player.poster=clip.cover
  if(inView)prime()
  trigger.setAttribute('aria-label','Play '+clip.title)
  player.setAttribute('aria-label',clip.title)
  stage.querySelector('output').textContent=(current+1)+' / '+clips.length
  wings.forEach((button,i)=>{
   button.querySelector('img').src=clips[(current+(i?1:-1)+clips.length)%clips.length].cover
  })

 }
 for(const pair of [wings,steps])pair.forEach((el,i)=>el.onclick=()=>show(i?1:-1))
 let start
 fan.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 fan.addEventListener('touchend',e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(start.clientY<player.getBoundingClientRect().bottom-60 && Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.6){
   if(e.cancelable)e.preventDefault()
   show(dx>0?-1:1)
  }
  start=null
 },{passive:false})
 show(0)
 new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting
  if(!inView)release()
  else prime()
 }).observe(player)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause()})
 const modal=document.querySelector('dialog')
 new MutationObserver(()=>{if(modal.open)release()}).observe(modal,{attributes:true,attributeFilter:['open']})
})()
// Reveal each item once, including new project cards created by filters.
;(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 if (reduced.matches || !('IntersectionObserver' in window)) return
 const targets = [
  '.lead h1', '.lead > p', '.lead > .row', '.showcase',
  'section > h1', 'section > h2', 'section > h3', 'section > p',
  'section > .row:not(#tools)', '#cards > article', '#offers > article',
  '.profile-card', '#about-title', '#bio > p', '.profile-links',
  '#tools > b', '#examples > a', '.reach-intro', '#brief', '.nextContact', 'footer'
 ].join(',')
 const observer = new IntersectionObserver(entries => {
  const rows = new Map()
  for (const {target, isIntersecting, boundingClientRect:rect} of entries) {
   if (!isIntersecting) continue
   observer.unobserve(target)
   const row = Math.round(rect.top / 12)
   const order = rows.get(row) || 0
   rows.set(row, order + 1)
   const delay = target.matches('.lead > p, #filters, .profile-links, .showcase') ? 90 :
     target.matches('.lead > .row, #bio > p:last-child') ? 150 : 0
   target.style.setProperty('--arrival-delay', Math.min(210, order * 85 + delay) + 'ms')
   target.classList.remove('awaiting-scroll')
   if (!reduced.matches && !target.matches(':focus-within')) target.classList.add('arriving')
  }
 }, {threshold:0, rootMargin:'0px 0px -30px 0px'})
 function register(el) {
  if (reduced.matches || !el.matches(targets)) return
  observer.observe(el)
  el.classList.add('awaiting-scroll')
 }
 document.querySelectorAll(targets).forEach(register)
 const grid = document.querySelector('#cards')
 if (grid) new MutationObserver(records => {
  for (const record of records) {
   record.removedNodes.forEach(n => { if (n.nodeType === 1) observer.unobserve(n) })
   record.addedNodes.forEach(n => { if (n.nodeType === 1) register(n) })
  }
 }).observe(grid, {childList:true})
 document.addEventListener('animationend', e => {
  if (e.animationName.startsWith('mintEnter')) e.target.classList.remove('arriving')
 })
 document.addEventListener('focusin', e => {
  const item = e.target.closest('.awaiting-scroll,.arriving')
  if (item) {
   observer.unobserve(item)
   item.classList.remove('awaiting-scroll','arriving')
  }
 })
 reduced.addEventListener('change', () => {
  observer.disconnect()
  document.querySelectorAll('.awaiting-scroll,.arriving').forEach(el => el.classList.remove('awaiting-scroll','arriving'))
 })
})()
