// Public, read-only data. No editor sessions or private APIs are used by Pages.
(async()=>{
 const endpoint=document.currentScript.dataset.origin
 const scripts=document.currentScript.dataset.load.split(',')
 const asset=id=>endpoint+'/public/photo?id='+encodeURIComponent(id)
 const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
 const data=window.publicData
 const timeout=new AbortController()
 const timer=setTimeout(()=>timeout.abort(),5500)
 try{
  const res=await fetch(endpoint+'/public/items',{credentials:'omit',cache:'no-store',signal:timeout.signal})
  if(!res.ok)throw Error('Cloud content unavailable')
  const rows=await res.json()
  const news=document.createDocumentFragment(),inserts=new Map()
  for(const item of rows){
   const {id,kind,html,date}=item
   const title=escapeText(item.title),category=escapeText(item.category)
   const link=item.url.startsWith('https://')?escapeText(item.url):''
   if(page==='about'||page==='news'){
    if(page==='about'&&kind==='profile'){
      const intro=document.querySelector('#about .intro')
      if(html)intro.innerHTML=html
    }else if(kind==='news'){
      const line=document.createElement('a')
      line.href=link?item.url:'work.html'
      line.innerHTML=`<time datetime="${escapeText(date)}">${escapeText(date)}</time><span>${title}</span>`
      news.append(line)
    }
   }else if(page==='blog'&&kind==='post'){
    const covers=item.photos.map(p=>12+data.images.push(asset(p.id))-1)
    const name=category||'Notes'
    let group=data.themes.findIndex(t=>t[1]===name)
    if(group<0)group=data.themes.push(['cloud-'+encodeURIComponent(name),name,covers[0]??(data.themes.length%12)])-1
    const rest=item.photos.slice(1).map(p=>`<figure><img loading="lazy" src="${asset(p.id)}" alt="${escapeText(p.caption)}"></figure>`).join('')
    data.posts.push([id,date.replaceAll('-','.'),title,group,covers[0]??0,html+rest])
   }else if(page==='gallery'&&kind==='album'&&item.photos.length){
    const ids=item.photos.map(p=>12+data.images.push(asset(p.id)+(p.pixels?'&size=thumb':''))-1)
    data.albums.push([id,title,category||'Album',ids,item.photos.map((p,i)=>escapeText(p.caption||'Photo '+(i+1))),item.photos.map(p=>asset(p.id))])
   }else if(page==='work'||page==='experience'){
    const group=document.querySelector('template[data-key="'+CSS.escape(kind)+'"]')
    if(!group)continue
    const card=document.createElement('article')
    card.className='work'
    card.id=id
    card.innerHTML=`<div class="tag">${date}　${category}</div><h3>${title}</h3>${html}${link?'<a href="'+link+'" target="_blank" rel="noopener noreferrer">Link ↗</a>':''}`
    if(!inserts.has(group))inserts.set(group,document.createDocumentFragment())
    inserts.get(group).append(card)
   }
  }
  if(page==='about'||page==='news')renderNews(news)
  for(const [group,nodes] of inserts)group.content.append(nodes)
  if(data)data.posts.sort((a,b)=>b[1].localeCompare(a[1]))
 }catch{
  if(['blog','gallery'].includes(page)){
   const note=document.createElement('p')
   note.className='demo';note.textContent='云端内容暂时无法加载，请稍后刷新。 / Please refresh to retry.'
   document.querySelector('main').before(note)
  }
 }finally{
  clearTimeout(timer)
  if(page==='about'||page==='news')window.localizeContent?.(document.querySelector('main'))
  for(const name of scripts.filter(Boolean)){
    await new Promise(resolve=>{
     const s=document.createElement('script')
     s.src=name+'.js'+(name==='gallery'?'?v=sway1':'')
     s.onload=s.onerror=resolve
     document.body.append(s)
    })
  }
 }
})()
