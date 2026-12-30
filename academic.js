;(()=>{
  const cover=document.querySelector('#cover')
  cover.width=900
  cover.height=1017
  const ctx=cover.getContext('2d')
  function paint(){
    const night=document.documentElement.dataset.theme==='dark'
    const gradient=ctx.createLinearGradient(0,0,0,1017)
    const palette=night?['#0c1625','#294551','#101e27']:['#d2e6d7','#fdfbf0','#a4ceaf']
    palette.forEach((color,i)=>gradient.addColorStop(i/2,color))
    ctx.fillStyle=gradient
    ctx.fillRect(0,0,900,1017)
    if(night){
      ctx.fillStyle='#ebf6efa8'
      for(let i=1;i<=95;i++){
        const r=1.1+Math.sin(i)*.7
        ctx.beginPath()
        ctx.arc((i*577)%900,(i*i*37)%440,r,0,2*Math.PI)
        ctx.fill()
      }
    }
    const tmp=document.createElement('canvas')
    draw(tmp,0,night)
    ctx.drawImage(tmp,-451,30,1600,907)
  }
  paint()
  new MutationObserver(paint).observe(document.documentElement,{attributeFilter:['data-theme']})
})()
