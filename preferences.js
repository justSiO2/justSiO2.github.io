// Apply preferences before styles load, including when the site is opened offline.
const preferences = (() => {
  const root = document.documentElement
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  function read(key) {
    try {return localStorage.getItem('jc.'+key)} catch {return null}
  }
  function save(key,value) {
    try {localStorage.setItem('jc.'+key,value)} catch {}
  }
  function init(){
    root.lang = read('lang')==='zh-CN'?'zh-CN':'en'
    root.dataset.theme = read('theme') || (scheme.matches?'dark':'light')
  }
  init()
  return {root,scheme,save,read,init}
})()
