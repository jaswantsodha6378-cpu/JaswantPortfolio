const picks = [
 ['Video Editing','Motion Graphics Explainer','Premiere Pro & CapCut',
  'I cut footage in Premiere Pro and use CapCut to time captions for short reels. I also use AI tools to generate scenes.'],
 ['UI/UX Design','MakanMitra','Figma',
  'I map out the steps a user takes, design each screen in Figma and connect the screens into a clickable prototype.'],
 ['Graphic Design','Future Profilez','Photoshop',
  'I use Photoshop to retouch photos, combine images and balance type and colour for brochures and social posts.']
]
for(const [category,title,tools,workflow] of picks){
 const item=p.projects.find(x=>x.category===category && x.title===title) || p.projects.find(x=>x.category===category)
 if(!item)continue
 const tile=add($('#examples'),'a')
 tile.href='projects.html?category='+encodeURIComponent(category)
 if(item.cover){
  const frame=add(tile,'div')
  frame.className='sample'
  const img=add(frame,'img')
  img.src=item.cover
  img.alt=item.title
  img.loading='lazy'
 }
 const copy=add(tile,'div')
 add(copy,'small',category)
 add(copy,'h3',tools)
 add(copy,'p',workflow)
 add(tile,'strong','Explore '+category+' ↗')
}
