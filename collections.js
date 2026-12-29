const images=[
  "photos/1470770841072-f978cf4d019e.jpg",
  "photos/1501785888041-af3ef285b470.jpg",
  "photos/1476514525535-07fb3b4ae5f1.jpg",
  "photos/1441974231531-c6227db76b6e.jpg",
  "photos/1448375240586-882707db888b.jpg",
  "photos/1518837695005-2083093ee35b.jpg",
  "photos/1464822759023-fed622ff2c3b.jpg",
  "photos/1472396961693-142e6e269027.jpg",
  "photos/1470071459604-3b5ec3a7fe05.jpg",
  "photos/1500530855697-b586d89ba3ee.jpg",
  "photos/1469474968028-56623f02e42e.jpg",
  "photos/1500534314209-a25ddb2bd429.jpg"
]
if(window.publicData)images.push(...publicData.images)
const main=document.querySelector('main')
const route=()=>location.hash.slice(1)
const cover=(id,alt='')=>`<img src="${images[id]}" alt="${alt}">`
const folderIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 5h8l2 3h10v12H2z"/></svg>'
function display(title,content,style=''){
  document.title=title+' — Jiacheng Cui'
  main.className='standalone collection '+style
  main.innerHTML=content
  window.localizeContent?.(main)
  window.scrollTo(0,0)
}
function watch(render){
  let previous=route()
  render(previous)
  window.addEventListener('hashchange',()=>{
    if(route()==='top')return
    const old=previous
    previous=route()
    render(previous)
    const backLink=old && Array.from(main.querySelectorAll('a')).find(a=>a.hash==='#'+old)
    if(backLink){
      backLink.focus({preventScroll:true})
      backLink.scrollIntoView({block:'nearest'})
    }else main.focus({preventScroll:true})
  })
}

function topicFrame(key,name,id,count){
  return `<a class="frame" href="#${key}">
    <svg class="wire" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path d="M40 56L150 6L260 56" fill="none" stroke="#72644e" stroke-width="1.4"/></svg>
    <span class="mat">${cover(id)}<span class="caption">${folderIcon}${name}<small>${String(count).padStart(2,'0')}</small></span></span></a>`
}
