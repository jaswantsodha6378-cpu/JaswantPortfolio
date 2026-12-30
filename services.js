for(const [title,desc,tools] of [
 ['Video Editing','Short videos, promotional edits, captions and sound design.',['Premiere Pro', 'CapCut']],
 ['Graphic Design','Brand identities, posters, thumbnails and social media campaigns.',['Photoshop','ChatGPT','Leonardo AI']],
 ['UI/UX Design','Website and mobile app layouts, wireframes and interactive Figma prototypes.',['Figma']],
 ['AI Video Production','Visual concepts, AI video generation and final edits for digital campaigns.',['Kling AI','Higgsfield','Google Flow','Claude']]]){
 const grid=$('#offers')
 const index=grid.children.length
 const box=add(add(grid,'article'),'div')
 const scene=add(box,'span')
 scene.className='studio'
 const serial=add(scene,'span',String(index+1).padStart(2,'0'))
 serial.className='serial'
 serial.setAttribute('aria-hidden','true')
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
 art.setAttribute('viewBox','0 0 500 150')
 art.setAttribute('aria-hidden','true')
 art.innerHTML=artwork(index)
 scene.append(art)
 add(box,'h3',title)
 add(box,'p',desc)
 const row=add(scene,'span')
 row.className='service-tools'
 for(const name of tools){
  const layer=add(row,'span')
  layer.title=name
  const icon=add(layer,'img')
  icon.src='assets/tools/'+toolIcons.get(name)
  icon.alt=name
  icon.draggable=false
 }
}

function artwork(index){
 const ticks=Array.from({length:45},(_,i)=>'<path d="M'+(i*10)+' 0v'+(i%5?4:9)+'"/>').join('')
 const wave=Array.from({length:99},(_,i)=>{
  const a=2+Math.abs(Math.sin(i*.18)*Math.cos(i*.61))*10
  return '<path d="M'+(i*3)+' '+(-a)+'v'+(2*a)+'"/>'
 }).join('')
 const curves=Array.from({length:15},(_,i)=>'<path d="M-20 '+(118+i*3)+' C155 '+(130-i*8)+' 194 '+(4+i*12)+' 313 '+(66+i*4)+' S460 '+(86-i*7)+' 535 '+(50+i*5)+'"/>').join('')
 return [
  `<g transform="translate(62 44) rotate(-6 230 50)">
    <g stroke="currentColor" opacity=".45">${ticks}</g>
    <g fill="currentColor"><rect x="36" y="14" width="122" height="26" rx="6" opacity=".26"/><rect x="162" y="14" width="144" height="26" rx="6" opacity=".5"/><rect x="310" y="14" width="72" height="26" rx="6" opacity=".25"/></g>
    <rect x="83" y="44" width="320" height="32" rx="7" fill="currentColor" opacity=".14"/>
    <g transform="translate(94 60)" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".75">${wave}</g>
    <path d="M247 -8v102" stroke="#fa5268" stroke-width="2"/><path d="M240 -9h14v7l-7 7-7-7Z" fill="#fa5268"/>
    <path d="M182 21v12l10-6Z" fill="white"/>
   </g>`,
  `<g transform="rotate(7 274 69)">
    <path d="M43 135C106 136 126 12 252 65S425 128 497 14" stroke="currentColor" stroke-width="2" fill="none"/>
    <path d="M165 28L340 102" stroke="currentColor"/>
    <g fill="white" stroke="currentColor" stroke-width="2"><circle cx="165" cy="28" r="5"/><circle cx="340" cy="102" r="5"/><rect x="247" y="60" width="10" height="10"/></g>
   </g>
   <g transform="translate(212 90) rotate(-9)" stroke="white" stroke-width="3"><circle r="17" fill="#3668ea"/><circle cx="23" r="17" fill="#a68afc"/><circle cx="46" r="17" fill="#f78897"/><circle cx="69" r="17" fill="#ffbe79"/></g>`,
  `<g transform="translate(150 20) rotate(-5 120 60)" stroke="currentColor">
    <rect width="214" height="111" rx="9" fill="var(--paper)" stroke-width="1.5"/>
    <path d="M0 19H214M47 19V111" opacity=".4"/>
    <g fill="currentColor" stroke="none"><circle cx="12" cy="10" r="2.7"/><circle cx="21" cy="10" r="2.7" opacity=".65"/><circle cx="30" cy="10" r="2.7" opacity=".35"/>
    <rect x="59" y="30" width="72" height="8" rx="4" opacity=".7"/><rect x="59" y="44" width="54" height="5" rx="2" opacity=".3"/>
    <rect x="59" y="59" width="66" height="40" rx="5" opacity=".18"/><rect x="134" y="59" width="66" height="40" rx="5" opacity=".28"/></g>
    <path d="M10 34h25M10 46h20M10 58h25M10 70h16" stroke-width="4" stroke-linecap="round" opacity=".3"/>
    <path d="M71 87l13-13 11 9 8-8 11 12" fill="none" stroke-width="2"/>
    <path d="M153 45l13 34 5-13 15-6Z" fill="currentColor" stroke="white" stroke-width="2"/>
   </g>`,
  `<g stroke="currentColor" opacity=".38" fill="none" stroke-width="1.3">${curves}</g>
    <path fill="currentColor" d="M245 24Q245 55 276 55Q245 55 245 86Q245 55 214 55Q245 55 245 24M269 19Q269 33 282 33Q269 33 269 47Q269 33 256 33Q269 33 269 19"/>`
 ][index]
}
