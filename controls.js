(() => {
  const {root,scheme,save,read,init}=preferences
  const controls=document.createElement('div')
  controls.className='preferences'
  controls.innerHTML='<button type="button" id="language"></button><button type="button" id="theme"></button>'
  document.querySelector('header>div').append(controls)
  const [language,theme]=controls.children
  const originals=new WeakMap()
  const en=()=>root.lang==='en'
  function copy(text){
    if(!en())return text
    if(Object.hasOwn(englishCopy,text))return englishCopy[text]
    const clean=text.trim()
    if(Object.hasOwn(englishCopy,clean))return text.replace(clean,englishCopy[clean])
    return text
  }
  function translate(scope){
    const nodes=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT)
    let node
    while(node=nodes.nextNode()){
      if(node.parentElement.closest('script,style,.preferences,output'))continue
      if(!originals.has(node))originals.set(node,node.data)
      const value=copy(originals.get(node))
      if(node.data!==value)node.data=value
    }
    for(const el of scope.querySelectorAll('[aria-label],[alt]')){
      if(el.closest('.preferences,#viewer img'))continue
      for(const attr of ['aria-label','alt']){
        if(!el.hasAttribute(attr))continue
        const key=el.getAttributeNode(attr)
        if(!originals.has(key))originals.set(key,key.value)
        key.value=copy(originals.get(key))
      }
    }
  }
  window.localized=copy
  window.localizeContent=translate
  function refresh(){
    const night=root.dataset.theme==='dark'
    language.textContent=en()?'中文':'EN'
    language.title=en()?'切换到中文':'Switch to English'
    language.setAttribute('aria-label',language.title)
    theme.title=en()?(night?'Switch to light mode':'Switch to dark mode'):(night?'切换到日间模式':'切换到夜间模式')
    theme.setAttribute('aria-label',theme.title)
    const icon=night?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M21 14A9.1 9.1 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>'
    if(theme.dataset.mode!==root.dataset.theme){
      theme.dataset.mode=root.dataset.theme
      theme.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'+icon+'</svg>'
    }
    translate(document.body)
    document.querySelector('#viewer[open]')?.refreshPhoto()
  }
  language.onclick=()=>{
    const anchor=document.elementFromPoint(innerWidth*.6,Math.min(155,innerHeight/2))?.closest('article,.entry,.news,h2,p')
    const y=anchor?.getBoundingClientRect().top
    root.lang=en()?'zh-CN':'en'
    save('lang',root.lang)
    refresh()
    if(anchor&&scrollY>0)scrollBy(0,anchor.getBoundingClientRect().top-y)
  }
  theme.onclick=()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
    save('theme',root.dataset.theme)
    refresh()
  }
  const sync=()=>{init();refresh()}
  scheme.addEventListener('change',()=>{if(!read('theme'))sync()})
  addEventListener('pageshow',e=>{if(e.persisted)sync()})
  addEventListener('storage',e=>{if(e.key?.startsWith('jc.'))sync()})
  refresh()
})()
