const {themes,posts}=window.publicData
function rows(list){
  return '<div class="postlist">'+list.map(([key,date,title,t])=>`<a href="#${key}"><time>${date}</time><strong>${title}</strong><small>${themes[t][1]}</small><span>↗</span></a>`).join('')+'</div>'
}
function frame([key,name,id],i){
  const count=posts.filter(p=>p[3]===i).length
  return topicFrame('topic-'+key,name,id,count)
}
watch(key=>{
  const post=posts.find(p=>p[0]===key)
  const t=themes.findIndex(theme=>'topic-'+theme[0]===key)
  if(!posts.length){
    display('Blog','<h1>Blog</h1><p class="empty">暂无公开文章。</p>')
  }else if(post){
    const [,date,title,group,id,body]=post
    display(title,`<a href="blog.html">← Blog</a><article><p class="byline">${date}　 /　<a href="#topic-${themes[group][0]}">${themes[group][1]}</a></p><h2>${title}</h2><figure>${cover(id)}</figure>${body}</article><a class="return" href="blog.html">← All posts</a>`,'reading')
  }else if(t!==-1){
    display(themes[t][1],`<a href="blog.html">← Blog</a><h1>${themes[t][1]}</h1>${rows(posts.filter(p=>p[3]===t))}<a class="return" href="blog.html">← All topics</a>`)
  }else{
    display('Blog',`<h1>Latest Posts</h1>${rows(posts.slice(0,3))}<h1 class="topics">Topics</h1><div class="frames">${themes.map(frame).join('')}</div>`)
  }
})
