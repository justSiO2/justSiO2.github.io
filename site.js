function draw(el,k=0,night=false){
let c=el.getContext('2d');el.width=1800;el.height=1020;c.scale(3,3)
let {exp,sin,cos,pow}=Math,seed=79,rand=()=>((seed=seed*16807%2147483647)/2147483647)
function stroke(points,color,w){c.strokeStyle=color;c.lineWidth=w;c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.stroke()}
let x0=[417,236,340][k],y0=[90,99,55][k]
if(night){
  x0=378;y0=75
  const glow=c.createRadialGradient(x0,y0,17,x0,y0,104)
  glow.addColorStop(0,'#ffedbd45')
  glow.addColorStop(1,'#ffedbd00')
  c.fillStyle=glow;c.fillRect(0,0,600,340)
}
c.fillStyle=night?'#ffedc6':['#cb8b46','#e19b63','#bbc4c2'][k];c.beginPath();c.arc(x0,y0,night?19:29,0,7);c.fill()
for(let j=0;j<3;j++){
let col=night?['#91b7ac','#548e87','#29585d'][j]:[['#749a79','#326d4b','#124834'],['#bb9177','#98604d','#593e32'],['#8895a7','#465d7c','#182c46']][k][j]
for(let l=0;l<43;l++){
let t=l/43,p=[]
for(let x=4;x<598;x+=1){
let u=x+18*t+40*k,peak=(a,w)=>exp(-pow((u-a)/w,2))
let h=[148*peak(258,83)+63*peak(370,62)+70*peak(157,62),98*peak(421,90)+58*peak(209,78)+34*peak(492,59),68*peak(157,90)+38*peak(296,84)+30*peak(460,59)][j]
let e=sin(Math.PI*(x-4)/594),noise=sin(u/18+j*3+t)*9+sin(u/7+t*2)*4+cos(u/3.3)*2+sin(u*.9)*1.3+rand()*1.6
let y=239+j*13-(h+noise*e)*(1-t)*pow(e,.47)+sin(x/58+j)*5*e
p.push([x,y])}
stroke(p,col,l===0?1:.47)
}}
for(let i=0;i<560;i++){let x=rand()*550+25,y=rand()**2*56;if(y<55*sin(Math.PI*x/600)**3)stroke([[x,274+y],[x+rand()*37,274+y]],night?'#9bcaca70':'#52757399',rand()*.72)}
if(night)for(let i=0;i<44;i++){
  const y=rand()*37
  const x=x0+(rand()-.5)*(12+y*.85)
  stroke([[x,274+y],[x+rand()*14,274+y]],'#fdd99c99',rand()*.85)
}
}
let icons={about:'M4 21a8 8 0 0116 0M12 3a4 4 0 1 0 .01 0',news:'M5 3h16v16q0 2-2 2H4q-2 0-2-2V7h3v12M9 8h8M9 12h8M9 16h5',work:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',experience:'M2 7h20v14H2zM8 7V3h8v4M2 12q10 5 20 0M12 13v3',file:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h7',camera:'M2 7h5l2-3h6l2 3h5v14H2zM12 10a4 4 0 1 0 .01 0',water:'M2 6q5-4 10 0t10 0M2 12q5-4 10 0t10 0M2 18q5-4 10 0t10 0',chart:'M3 3v18h19M7 16l5-7 4 3 5-8'}

let page = document.body.dataset.page
const items = ['about','news','work','experience','blog','gallery']
const links = items.map((id,i)=>{
  const url = id+'.html'
  const icon = ['about','news','work','experience','file','camera'][i]
  const title = ['About','News','Work','Experience','Blog','Gallery'][i]
  return `<a href="${url}" data-icon="${icon}">${title}</a>`
})
document.querySelector('nav').innerHTML=links.join('')+'<span class="nav-line" aria-hidden="true"></span>'
function addIcons(scope){
 scope.querySelectorAll('[data-icon]').forEach(a=>a.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="${icons[a.dataset.icon]}"/></svg>`))
}
addIcons(document)
const nav = [...document.querySelectorAll('nav a')]
function mark(index){
  nav.forEach((a,i)=>{
    a.classList.toggle('active',i===index)
    if(i===index) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
}
function legacy(){
  const key=location.hash.slice(1)
  if(items.slice(1).includes(key)) location.replace(key+'.html')
  else if(['floodguard','cabernet','metafan','tcglstm','appliance','cloud-patent','iot-patent','patents','awards','list'].includes(key)){
    location.replace('work.html#'+(key==='list'?'publications':key))
  }
}
if(page==='about')legacy()
addEventListener('hashchange',()=>{if(page==='about')legacy()})
mark(items.indexOf(page))

// Keep the glass highlight aligned as the active link, viewport or font changes.
const bar=document.querySelector('header')
const rail=bar.querySelector('nav')
let previousLink
function positionLens(){
  const link=rail.querySelector('.active')
  if(!link)return
  const line=rail.querySelector('.nav-line')
  const current=line.getBoundingClientRect()
  const target=link.getBoundingClientRect()
  const distance=Math.abs(target.left+target.width/2-current.left-current.width/2)
  // Ease back less on long jumps so the overshoot stays within a few pixels.
  const bounce=previousLink && previousLink!==link && distance>1
    ? Math.min(.2,1.4/Math.sqrt(distance)) : 0
  rail.style.setProperty('--rebound',String(1+bounce))
  previousLink=link
  rail.style.setProperty('--x',link.offsetLeft+'px')
  rail.style.setProperty('--w',link.offsetWidth+'px')
}
new MutationObserver(positionLens).observe(rail,{subtree:true,attributeFilter:['class']})
const lensObserver=new ResizeObserver(positionLens)
nav.forEach(link=>lensObserver.observe(link))
lensObserver.observe(rail)
positionLens()
requestAnimationFrame(()=>requestAnimationFrame(()=>rail.classList.add('ready')))
const still=matchMedia('(prefers-reduced-motion: reduce)')
let highlightFrame
bar.addEventListener('pointermove',e=>{
  if(still.matches||e.pointerType!=='mouse')return
  cancelAnimationFrame(highlightFrame)
  highlightFrame=requestAnimationFrame(()=>{
    bar.style.setProperty('--shine',(e.clientX-bar.getBoundingClientRect().left)+'px')
  })
})
bar.addEventListener('pointerleave',()=>{
  cancelAnimationFrame(highlightFrame)
  bar.style.removeProperty('--shine')
})

// A neutral displacement map leaves the middle flat and bends the outer 9px.
if (/Chrom(e|ium)\//.test(navigator.userAgent) && CSS.supports('backdrop-filter','url(#glassEdge)') &&
    !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
  const ns='http://www.w3.org/2000/svg'
  const defs=document.createElementNS(ns,'svg')
  defs.setAttribute('aria-hidden','true')
  defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none'
  defs.innerHTML='<defs><filter id="glassEdge" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage preserveAspectRatio="none" result="lens"/><feDisplacementMap in="SourceGraphic" in2="lens" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'
  document.body.append(defs)
  const map=document.createElement('canvas')
  const ctx=map.getContext('2d')
  function updateEdge(){
    const w=map.width=bar.offsetWidth,h=map.height=bar.offsetHeight
    const r=parseFloat(getComputedStyle(bar).borderRadius)
    const pixels=ctx.createImageData(w,h)
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const dx=x-Math.min(w-r,Math.max(r,x)),dy=y-Math.min(h-r,Math.max(r,y))
      const len=Math.hypot(dx,dy),depth=r-len
      const bend=depth>=0&&depth<9?100*Math.sin(Math.PI*depth/9)/len:0
      const i=4*(y*w+x)
      pixels.data[i]=128-dx*bend
      pixels.data[i+1]=128-dy*bend
      pixels.data[i+3]=255
    }
    ctx.putImageData(pixels,0,0)
    defs.querySelector('feImage').setAttribute('href',map.toDataURL())
    bar.style.backdropFilter='blur(4px) url(#glassEdge)'
  }
  new ResizeObserver(updateEdge).observe(bar)
}
