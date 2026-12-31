// Use the same timeline for the About preview and the complete News page.
function renderNews(extra){
 const list=document.querySelector('.news')
 if(!list)return
 if(extra)list.prepend(extra)
 const date=row=>row.querySelector('time').dateTime
 const rows=[...list.children].sort((a,b)=>date(b).localeCompare(date(a)))
 list.replaceChildren(...rows.slice(0,Number(list.dataset.limit)||rows.length))
}
document.querySelector('.news').insertAdjacentHTML('beforeend',`
<a href="work.html#tcglstm"><time datetime="2026-12">2026.12</time><span>我们与企业合作开展的跨酒店园区客房级用电负荷迁移预测研究已在 <em>Energy and AI</em> 开放获取发表。</span></a>
<a href="work.html#cloud-patent"><time datetime="2026-10">2026.10</time><span>云服务冷启动流量冲击控制方法的发明专利申请公开。</span></a>
<a href="work.html#appliance"><time datetime="2026-09">2026.09</time><span>非侵入式负荷监测研究 Ask for Any Appliance 发布于 arXiv。</span></a>
<a href="experience.html#phd"><time datetime="2026-09">Fall 2026</time><span>加入香港科技大学（广州）可持续计算实验室，开始博士阶段研究。</span></a>
<a href="work.html#floodguard"><time datetime="2026">2026</time><span>第一作者论文 FloodGuard 发表于 IEEE ICDCS 2026。</span></a>
`)
renderNews()
