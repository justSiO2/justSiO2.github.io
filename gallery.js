const {albums}=window.publicData
const viewer=document.querySelector('#viewer')
const large=viewer.querySelector('img')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let album,position,origin
function folder([key,name,cn,ids]){
  return `<a class="folder" href="#${key}"><span class="file">${cover(ids[1]??ids[0])}${cover(ids[0])}<span>${folderIcon} ${cn}<small>${ids.length} photos</small></span></span><strong>${name} ↗</strong></a>`
}
function print(id,i){
  return `<div class="peg"><button class="print" style="--delay:${i*70}ms" data-index="${i}">${cover(id,album[4][i])}<span>${album[4][i]}<small>0${i+1}</small></span></button></div>`
}
watch(key=>{
  if(viewer.open)viewer.close()
  album=albums.find(a=>a[0]===key)
  if(!albums.length){
    display('Gallery','<h1>Gallery</h1><p class="empty">暂无公开相册。</p>')
  }else if(!album){
    display('Gallery','<h1>Gallery</h1><div class="folders">'+albums.map(folder).join('')+'</div>')
  }else{
    display(album[1],`<a href="gallery.html">← All albums</a><h1>${album[1]} <small>${album[3].length} photos</small></h1><div class="prints">${album[3].map(print).join('')}</div>`)
  }
})
function slide(step){
  const ids=album[3]
  position=(position+step+ids.length)%ids.length
  const full=album[5]?.[position]||images[ids[position]]
  large.src=full
  const original=viewer.querySelector('.original')
  if(original)original.href=full
  large.alt=localized(album[4][position])
  viewer.querySelector('output').textContent=large.alt+'　'+(position+1)+' / '+ids.length
  if(step&&!reduce.matches)large.animate([{opacity:.25,transform:'translateX('+step*25+'px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'})
}
main.addEventListener('click',e=>{
  origin=e.target.closest('.print')
  if(!origin)return
  position=Number(origin.dataset.index)
  slide(0)
  viewer.showModal()
  if(!reduce.matches){
    const from=origin.getBoundingClientRect(),to=large.getBoundingClientRect()
    const dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2
    large.animate([{transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width})`,opacity:.65},{transform:'none',opacity:1}],{duration:370,easing:'cubic-bezier(.16,.8,.22,1)'})
  }
})
const [closeButton,prev,next]=viewer.querySelectorAll('button')
closeButton.onclick=()=>viewer.close()
prev.onclick=()=>slide(-1)
next.onclick=()=>slide(1)
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft')slide(-1)
  if(e.key==='ArrowRight')slide(1)
}
let startX
large.addEventListener('touchstart',e=>{startX=e.touches.length===1?e.touches[0].clientX:null},{passive:true})
large.addEventListener('touchend',e=>{
  if(startX==null)return
  const dx=e.changedTouches[0].clientX-startX
  if(Math.abs(dx)>45)slide(dx<0?1:-1)
  startX=null
},{passive:true})
