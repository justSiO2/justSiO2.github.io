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
// Use one curve for the rope, the clips and the slope of each photo.
const swings=new Map()
let motionFrame=0
function hangPrints(wall){
  const bounds=wall.getBoundingClientRect()
  const width=bounds.width
  if(!width)return
  const rows=new Map()
  for(const peg of wall.querySelectorAll('.peg')){
    const {left,top,width:w}=peg.getBoundingClientRect()
    const x=left-bounds.left
    if(!rows.has(top))rows.set(top,[])
    rows.get(top).push({peg,w,a:x+w*.16,b:x+w*.84})
  }
  const sag=Math.min(24,width*.027)
  const level=-11-sag*.5
  const paths=[]
  for(const [top,row] of rows){
    const y=top-bounds.top+level
    const moving=row.filter(pin=>swings.has(pin.peg))
    // A damped local deflection, with both ends of the line fixed.
    function height(x){
      const u=x/width
      let h=4*sag*u*(1-u)
      for(const {peg,a,b,w} of moving){
        const t=(x-(a+b)/2)/w
        h+=swings.get(peg)*Math.exp(-6*t*t)*(1.6+6*t)*Math.min(1,8*u,8*(1-u))
      }
      return h
    }
    const slope=x=>(height(x+.1)-height(x-.1))/.2
    if(moving.length){
      // Include each clip as an exact point on a smooth cubic path.
      let x=0,path='M0 '+y
      for(const next of [...row.flatMap(p=>[p.a,p.b]),width]){
        const dx=(next-x)/3
        path+=' C'+(x+dx)+' '+(y+height(x)+dx*slope(x))+' '+(next-dx)+' '+(y+height(next)-dx*slope(next))+' '+next+' '+(y+height(next))
        x=next
      }
      paths.push(path)
    }else paths.push('M0 '+y+' Q'+width/2+' '+(y+2*sag)+' '+width+' '+y)
    for(const {peg,a,b} of row){
      const css=peg.style,left=height(a),right=height(b)
      css.setProperty('--pin-left',level+left+'px')
      css.setProperty('--pin-right',level+right+'px')
      css.setProperty('--left-angle',Math.atan(slope(a))+'rad')
      css.setProperty('--right-angle',Math.atan(slope(b))+'rad')
      css.setProperty('--drop',level+11+(left+right)/2+'px')
      css.setProperty('--slope',Math.atan((right-left)/(b-a))+'rad')
    }
  }
  wall.querySelector('.cord path').setAttribute('d',paths.join(' '))
}
const starts=new Map()
function sway(time){
  const wall=main.querySelector('.prints')
  for(const [peg,start] of starts){
    const t=Math.max(0,(time-start)/1050)
    if(t>=1||reduce.matches||viewer.open){
      starts.delete(peg)
      swings.delete(peg)
    }else swings.set(peg,1.45*Math.sin(t*Math.PI*4)*(1-t)**2)
  }
  if(wall)hangPrints(wall)
  motionFrame=starts.size?requestAnimationFrame(sway):0
}
main.addEventListener('pointerover',event=>{
  if(event.pointerType!=='mouse'||reduce.matches||viewer.open)return
  const peg=event.target.closest('.peg')
  if(!peg||peg.contains(event.relatedTarget)||starts.has(peg))return
  starts.set(peg,performance.now())
  if(!motionFrame)motionFrame=requestAnimationFrame(sway)
})
const cordObserver=new ResizeObserver(entries=>{
  const wall=entries[0]?.target.closest('.prints')
  if(wall?.isConnected)hangPrints(wall)
})
watch(key=>{
  cordObserver.disconnect()
  cancelAnimationFrame(motionFrame)
  starts.clear();swings.clear();motionFrame=0
  if(viewer.open)viewer.close()
  album=albums.find(a=>a[0]===key)
  if(!albums.length){
    display('Gallery','<h1>Gallery</h1><p class="empty">暂无公开相册。</p>')
  }else if(!album){
    display('Gallery','<h1>Gallery</h1><div class="folders">'+albums.map(folder).join('')+'</div>')
  }else{
    display(album[1],`<a href="gallery.html">← All albums</a><h1>${album[1]} <small>${album[3].length} photos</small></h1><div class="prints"><svg class="cord" aria-hidden="true"><path fill="none"/></svg>${album[3].map(print).join('')}</div>`)
    const wall=main.querySelector('.prints')
    if(wall.querySelector('.peg')){
      hangPrints(wall)
      cordObserver.observe(wall)
      wall.querySelectorAll('.peg').forEach(peg=>cordObserver.observe(peg))
    }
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
