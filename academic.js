let tmp=document.createElement('canvas');draw(tmp);let cover=document.querySelector('#cover');cover.width=900;cover.height=1017;let ctx=cover.getContext('2d')
let g=ctx.createLinearGradient(0,0,0,1017);g.addColorStop(0,'#d2e6d7');g.addColorStop(.5,'#fdfbf0');g.addColorStop(1,'#a4ceaf');ctx.fillStyle=g;ctx.fillRect(0,0,900,1017);ctx.drawImage(tmp,-451,30,1600,907)
