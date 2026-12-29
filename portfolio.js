// Templates keep each original citation or experience in one place.
const groups = [...document.querySelectorAll('template[data-key]')].map(template=>({
  ...template.dataset,
  records:[...template.content.children]
}))
const headline = page==='work' ? 'Selected Work' : 'Experience'
const picks = page==='work' ? [
  ['floodguard','2026','FloodGuard','IEEE ICDCS'],
  ['cabernet','2026','CaberNet','ACM e-Energy'],
  ['metafan','2026','Meta-FAN','Energy']
] : [
  ['phd','2026','PhD in Data Science and Analytics','HKUST(GZ)'],
  ['scheduling','Ongoing','LLM Serving & Scheduling','Research'],
  ['precision','Ongoing','Mixed-Precision Quantization','Research']
]
if(page==='experience'){
  groups.find(group=>group.key==='education').records[0].id='phd'
  const projects=groups.find(group=>group.key==='projects')
  projects.records[0].id='scheduling'
  projects.records[1].id='precision'
}
const records=groups.flatMap(group=>group.records)
function indexMarkup(){
  const rows=picks.map(([key,date,label,source])=>{
    const record=records.find(item=>item.id===key)
    const title=record?.querySelector('h3')?.textContent||label
    return `<a href="#${key}"><time>${date}</time><strong>${title}</strong><small>${source}</small><span>↗</span></a>`
  })
  const frames=groups.map(group=>topicFrame(group.key,group.title,group.image,group.records.length))
  return `<h1>${headline}</h1><div class="postlist">${rows.join('')}</div>
    <h1 class="topics">Topics</h1><div class="frames">${frames.join('')}</div>`
}
watch(key=>{
  const selected=records.find(item=>key && item.id===key)
  const group=groups.find(item=>item.key===key||item.records.includes(selected))
  if(!group){
    display(headline,indexMarkup(),'portfolio')
    return
  }
  const title=selected?.querySelector('h3')?.textContent||group.title
  const content=(selected?[selected]:group.records).map(item=>item.outerHTML).join('')
  const back=`<a href="${page}.html">← ${headline}</a>`
  const more=selected?`<a class="return" href="#${group.key}">All ${group.title} →</a>`:''
  display(title,`${back}<h1>${group.title}</h1><div class="records">${content}</div>${more}`,'portfolio')
})
