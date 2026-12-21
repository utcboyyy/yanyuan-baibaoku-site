/* 燕园百宝库 | 无构建依赖的静态页面。P、B、C 编号分别对应页面、区块、内容。 */
(() => {
'use strict';
const { records, names, blocks, tree, scenes, relatedGuides } = YY_DATA;
const { cats, byId, byScene, lookup, norm, order, pass, values, facets, services, permissions } = YY;
const root = document.querySelector('#app'), pop = document.querySelector('#pop');
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => [...ctx.querySelectorAll(s)];
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const owns = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
const icons = {
 search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.1 16.1 5 5"/>',
 star:'<path d="m12 3 2.85 5.8 6.45.94-4.67 4.54 1.1 6.42L12 17.64 6.27 20.7l1.1-6.42L2.7 9.74l6.45-.94Z"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 check:'<path d="m4 12 5 5L20 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
 fold:'<path d="m9 6 6 6-6 6"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 filter:'<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2.2"/><circle cx="16" cy="17" r="2.2"/>',
 S01:'<rect x="3" y="6.5" width="18" height="14" rx="2.6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 11q9 4 18 0m-9 1v3"/>',
 S02:'<path d="M2 8.7 12 4l10 4.7-10 4.7L2 8.7Zm4 2v5.9q6 5 12 0v-5.9m3-1.5v6"/>',
 S03:'<path d="M9 3h6m-5 0v7L4 19q-.8 2 2 2h12q2.8 0 2-2l-6-9V3M8 14h8M12 17h.1"/>',
 S04:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',
 S05:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-2.1c0-5.3 13-5.3 13 0V20m0-15.5a3.5 3.5 0 0 1 0 6.8M18 14.5Q22 15 22 20"/>',
 phone:'<path d="M6 3h3l2 5-3 2q2 4 6 6l2-3 5 2v3c0 2-1.5 3-3 3C10 20 4 14 3 6c0-2 1-3 3-3Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 redo:'<path d="M4 9a8.5 8.5 0 1 1 0 6M4 4v5h5"/>',
 share:'<path d="M10 8 8 8a5 5 0 0 0 0 10h3m2-12h3a5 5 0 0 1 0 10h-2m-5-4h6" transform="rotate(-35 12 12)"/>',
 book:'<path d="M12 6c-3-2-7-2-10-1v14q5-2 10 0 5-2 10 0V5q-5-2-10 1Zm0 0v13"/>',
 verified:'<path d="m12 2 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11V5Zm-4 9 3 3 5-6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
 pen:'<path d="m4 16-1 5 5-1L21 7l-4-4Zm10-10 4 4M13 20h8"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>', play:'<path d="M7 4v16l12-8Z"/>'
};
function icon(name,size=19) {
 return `<svg aria-hidden="true" class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.info}</svg>`;
}
const art = k => `<span class="art art-${k}" aria-hidden="true"></span>`;
const logo = '<span class="logo" aria-hidden="true"></span><span class="brand-title">燕园百宝库</span>';
const mark = (k) => `<span class="tag">${esc(k)}</span>`;
const ext = (dest,txt,cl='primary') => /^https?:\/\//i.test(dest) ? `<a href="${esc(dest)}" class="${cl}" rel="noopener noreferrer" target="_blank">${txt}<span class="sr">，在新窗口打开</span></a>` : '';
const route = (p, opts={}) => {
 const q=new URLSearchParams();
 for (const [k,v] of Object.entries(opts)) if (v !== undefined && v !== null && v!=='') q.set(k,v);
 return '#'+p+(q.toString()?'?'+q:'');
};
function parse() {
 const raw = location.hash.slice(1), idx=raw.indexOf('?'), path=idx<0?raw:raw.slice(0,idx);
 const p=owns(names,path)||path==='KIT'?path:'P01';
 const params=new URLSearchParams(idx<0?'':raw.slice(idx+1));
 const allowed=['q','sort','n','s','type','block','id','from','saved',...(facets[p]||[]).map(x=>x[0])];
 const a=Object.fromEntries([...params].filter(([key])=>allowed.includes(key)).map(([k,v])=>[k,v.slice(0,k==='from'?3200:k==='q'?120:180)]));
 return {p,a};
}
let {p,a}=parse(), previousPage='', lastFocus='', vScroll=0, filterOpen=false;
const getList=(kind,key) => {try {const x=JSON.parse(window[kind].getItem(key));return Array.isArray(x)?x:[]}catch{return []}};
const persist=(kind,key,data)=>{try{window[kind].setItem(key,JSON.stringify(data));return true}catch{return false}};
let favorites = [...new Set(getList('localStorage','yy_favs_v1').filter(v=>typeof v==='string' && owns(byId,v)))];
let recentWords = getList('sessionStorage','yy_recent_v1').filter(t=>typeof t==='string').slice(0,4);
const savedView = () => p==='P07' && a.saved==='1';
const active = (attrs={}) => route(p,{...a,...attrs});
const anchor=(href,html,cls='',extra='')=>`<a href="${esc(href)}" class="${cls}" ${extra}>${html}</a>`;
const sourceRoute=()=>/^P(?:0[1-79]|10)(?:\?|$)/.test(a.from||'')?a.from:'P01';
function detailUrl(id) {
 return route('P08',{id,from:(p==='P08'?sourceRoute():active().slice(1))});
}
function block(n,html,cls='',tag='div') {
 const id=p+'-B'+String(n).padStart(2,'0');
 return `<${tag} class="${cls}" data-block="${id}" data-bname="${esc(blocks[p]?.[n-1]?.[0]||'')}">${html}</${tag}>`;
}
const crumb=(name,cat='',back='')=>block(2,`<nav aria-label="当前位置">${anchor('#P01','首页')}${icon('fold',14)}${cat?anchor('#'+cat,names[cat])+icon('fold',14):''}<span aria-current="page">${esc(name)}</span></nav>${back}`,'crumbs');
const countCat=key=>records.filter(r=>r.cat===key).length;
const descriptions={
 P02:'查找正版软件、科研工具、文献管理工具和开发环境。',
 P03:'对比摄影、录音和照明器材，核对借用条件和办理地点。',
 P04:'查找自助文印、公共机房、研讨室和线上会议服务。',
 P05:'查找科研计算资源和校外访问学术资源的办法。',
 P06:'按学习主题查找操作教程、设备说明书与入门课程。'
};
const examples={P02:'Office、MATLAB、Zotero',P03:'相机、话筒、灯组',P04:'打印、机房、研讨室',P05:'高性能计算、VPN、CARSI',P06:'排版、编程、音视频'};
const quickWords=['相机','Zotero','研讨室','VPN','Office','MATLAB'];
const displayLabel=(k,v)=>k==='cat'&&owns(names,v)?names[v]:k==='scene'&&owns(byScene,v)?byScene[v].name:v;
function nav(){
 const primary=p==='P08'&&owns(byId,a.id)?byId[a.id].cat:p;
 const current=c=>c?' aria-current="page"':'';
 const drop=(label,name,active,links)=>`<div class="nav-group"><button class="nav-item menu-trigger${active?' chosen':''}" aria-haspopup="true" aria-controls="menu-${name}" aria-expanded="false">${label}${icon('down',15)}</button><div class="dropdown" id="menu-${name}" hidden>${links}</div></div>`;
 const menus=drop('资源分类','categories',cats.includes(primary)||(p==='P07'&&!savedView()),
  cats.map(c=>anchor('#'+c,art(c)+names[c]+`<small>${countCat(c)}</small>`,'drop-choice',current(c===primary))).join('')+
  anchor('#P07',icon('grid',17)+'全部资源','drop-all'))+
  drop('使用场景','scenes',p==='P09',scenes.map(s=>anchor(route('P09',{s:s.id}),icon(s.id,21)+s.name,'drop-choice',current(p==='P09'&&(a.s||'S01')===s.id))).join(''));
 return block(1,`<div class="wrap head-inner">
   ${anchor('#P01',logo,'brand','aria-label="燕园百宝库首页"')}
   <nav aria-label="主导航" class="main-nav" id="primary">
    ${anchor('#P01','首页','nav-item',current(p==='P01'))}${menus}
    ${anchor('#P10','关于与共建','nav-item',current(p==='P10'))}
   </nav>
   <div class="actions">
    ${(!['P01','P07'].includes(p)||savedView())?'<button class="mini-search" aria-label="全站搜索" data-global>'+icon('search',21)+'</button>':''}
    ${anchor('#P07?saved=1',icon('star',18)+'<span>我的收藏</span><i data-count>'+ (favorites.length||'')+'</i>','nav-save',current(savedView())+' aria-label="我的收藏"')}
    <button class="mobile-toggle" aria-label="展开导航" aria-expanded="false" aria-controls="primary">${icon('menu',24)}</button>
   </div></div>`,'site-head','header');
}
function footer(n){
 return block(n,`<div class="wrap foot-inner">
  <div>${anchor('#P01',logo,'brand')}<p>学生课程项目 · 资源办理以提供方最新说明为准</p></div>
  <div class="foot-nav">${anchor('#P10','平台说明')}${anchor(route('P10',{type:'反馈纠错'}),'联系与反馈')}${anchor('#P10?block=P10-B06','审核与更新')}<button data-map>${icon('map',16)}页面标注</button></div>
 </div>`,'site-foot','footer');
}
function searchForm(scope='P07',value='',id='main-search',hint='搜索资源名称、用途或关键词',saved=false){
 return `<form class="finder" role="search" data-search="${scope}" data-saved="${saved?1:0}">
 <div class="search-line">${icon('search',23)}
 <input id="${id}" type="search" name="q" maxlength="120" value="${esc(value)}" placeholder="${esc(hint)}" aria-label="${esc(hint)}" autocomplete="off" enterkeyhint="search" role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list">
 <button type="button" class="clear-search" aria-label="清空输入" ${value?'':'hidden'}>${icon('close',16)}</button>
 <button type="submit" class="primary search-go">搜索</button></div>
 <div class="suggest" id="${id}-list" role="listbox" aria-label="搜索建议" hidden></div></form>`;
}
function starButton(r,label=false){
 const yes=favorites.includes(r.id);
 return `<button type="button" class="save${label?' labelled':''}" data-save="${r.id}" aria-pressed="${yes}" aria-label="${esc((yes?'取消收藏':'收藏')+r.meta.内容标题)}" title="${yes?'取消收藏':'收藏'}">${icon('star',20)}${label?'<span>'+(yes?'已收藏':'收藏')+'</span>':''}</button>`;
}
function compactRow(r,date=false){
 return `<li>${anchor(detailUrl(r.id),art(r.cat)+`<span><strong>${esc(r.meta.内容标题)}</strong><small>${esc(date?r.meta.最近核验日期+' 核验':r.group)}</small></span>`,'mini-row','data-record="'+r.id+'"')}${starButton(r)}</li>`;
}
function band(title,extra='') {
 return `<div class="band"><h2>${title}</h2>${extra}</div>`;
}
function landscape(){
 // A single decorative layer allows motion to stop without blocking the form.
 const leaf=`<svg viewBox="0 0 34 34" aria-hidden="true"><path fill="currentColor" d="M17 27C15 22 7 23 3 17S1 5 7 5Q9 2 13 4L16 12 17 5Q19 2 23 4q5-2 6 3 4 1 3 6c-2 8-12 9-15 14Z"/><path stroke="#bb7024" stroke-width="1.4" fill="none" d="M20 33Q16 29 17 24M17 25Q15 15 7 10M17 25Q18 16 25 8"/></svg>`;
 const leaves=[['84%',-12,8,0,23],['68%',-6,10,.44,16],['91%',-13,9,.75,15],['57%',-9,11,1.25,13],['77%',-12,8,2.25,15],['96%',-7,10,3,22],['45%',-9,13,.24,15]];
 return `<div class="landscape" aria-hidden="true"><div class="painting"></div>
  <div class="water"><i></i><i></i><i></i><i></i></div>
  ${leaves.map(([x,dx,d,delay,w],i)=>`<i class="leaf leaf-${i}" style="--x:${x};--dx:${dx}vw;--d:${d}s;--t:${delay}s;--w:${w}px"><b>${leaf}</b></i>`).join('')}</div>`;
}
function home(){
 const popular=[...new Set([...recentWords.filter(t=>quickWords.includes(t)),...quickWords])].slice(0,5);
 const title=[...'燕园百宝库'].map((letter,i)=>`<span style="--i:${i}">${letter}</span>`).join('');
 const hero=block(2,`${landscape()}<div class="wrap hero-inner"><div class="hero-copy">
  <h1 aria-label="燕园百宝库"><span class="ink-title" aria-hidden="true">${title}</span><span class="seal" aria-hidden="true">燕<br>园</span></h1>
  <p class="hero-sub">校园工具、设备与技能资源导航</p>
  ${searchForm()}
  <div class="quick"><span>常用搜索</span>${popular.map(t=>anchor(route('P07',{q:t}),esc(t))).join('')}</div>
 </div></div>
 <div class="motion-tools"><button data-replay aria-label="重播入场动画" title="重播入场动画">${icon('redo',17)}</button><button data-motion aria-label="暂停动画" title="暂停动画">${icon('pause',16)}</button></div>`,'hero','section');
 const category=block(3,band('资源分类',anchor('#P07',icon('grid',16)+'全部 '+records.length+' 条资源','text-link'))+
   `<div class="categories">${cats.map((c,i)=>anchor('#'+c,art(c)+`<h3>${names[c]}</h3><span>${countCat(c)} 条资源</span>`,'category cat-'+c,`data-comp="分类卡片" style="--i:${i}" title="${examples[c]}"`)).join('')}</div>`,'home-section','section');
 const scene=block(4,band('按场景查找')+`<div class="scene-links">${scenes.map(s=>anchor(route('P09',{s:s.id}),icon(s.id,23)+s.name,'scene-link','data-comp="场景入口"')).join('')}</div>`,'home-section','section');
 const latest=[...records].sort((r,t)=>t.meta.最近核验日期.localeCompare(r.meta.最近核验日期)||r.id.localeCompare(t.id)).slice(0,3);
 const shelves=block(5,`<section>${band('推荐资源')}<ul>${['C012','C027','C026'].map(id=>compactRow(byId[id])).join('')}</ul></section>
 <section>${band('最近核验',anchor('#P07?sort=recent','按核验日期查看','text-link'))}<ul>${latest.map(r=>compactRow(r,true)).join('')}</ul></section>`,'home-section shelves');
 const join=block(6,`${art('box')}<div><h2>参与共建</h2><p>有好用的工具或教程？欢迎补充资源线索。</p></div><div class="join-links">${types.map(t=>anchor(route('P10',{type:t.kind}),t.label,'secondary')).join('')}</div>`,'join','section');
 return nav()+`<main id="main" class="home">${hero}<div class="wrap">${category}${scene}${shelves}${join}</div></main>`+footer(7);
}

// P02–P07 共享一套列表状态。修改某个条件只替换对应的 URL 参数。
function facet(base,k,title,compact=false){
 const selected=a[k]||'';
 const set=new Set(base.flatMap(h=>values(h.r,k)).filter(Boolean));
 if (selected) set.add(selected);
 if (!set.size) return '';
 const standard=k==='cat'?cats:k==='group'?Object.keys(tree[p]||{}):k==='scene'?scenes.map(s=>s.id):[];
 const choices=[...standard.filter(v=>set.has(v)),...[...set].filter(v=>!standard.includes(v))];
 const candidates=base.filter(h=>pass(h.r,p,a,k));
 const num=v=>candidates.filter(h=>values(h.r,k).includes(v)).length;
 if(compact) {
   return `<label class="select-label">${title}<select data-filter="${k}" aria-label="${title}"><option value="">全部</option>${choices.map(v=>`<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(displayLabel(k,v))}（${num(v)}）</option>`).join('')}</select></label>`;
 }
 return `<div class="facet"><h3>${title}</h3>${choices.map(v=>{
  const on=v===selected;
  return anchor(active({[k]:on?'':v,n:''}),`<i>${on?icon('check',14):''}</i><span>${esc(displayLabel(k,v))}</span><small>${num(v)}</small>`,'option',`data-facet="${k}" data-choice="${esc(v)}" role="checkbox" aria-checked="${on}"`);
 }).join('')}</div>`;
}
function filterPanel(base,selected){
 const groups=facets[p].map(([k,label],i)=>facet(base,k,label,i>0&&k!=='status'||k==='status'&&p!=='P03'));
 const head=`<div class="rail-head"><h2>筛选条件</h2>${anchor(clearFilters(),'清空','text-link','data-reset')}</div>`;
 const inside=p==='P07'?block(3,head+groups.join('')):block(4,head+groups[0])+block(5,groups.slice(1).join(''));
 const guides=(relatedGuides[p]||[]).filter(id=>!a.q||lookup('P07',{q:a.q}).some(h=>h.r.id===id));
 return `<aside class="sidebar"><button class="toggle-filter secondary" aria-expanded="${filterOpen}" aria-controls="facets">${icon('filter',17)}筛选条件${selected.length?' ('+selected.length+')':''}${icon('down',15)}</button>
 <div class="rail ${filterOpen?'open':''}" id="facets">${inside}</div>
 ${guides.length?'<div class="cross"><h3>配套指南</h3>'+guides.map(id=>anchor(detailUrl(id),esc(byId[id].meta.内容标题),'text-link')).join('')+'</div>':''}</aside>`;
}
function clearFilters(){
 return route(p,{q:a.q,sort:a.sort,saved:a.saved});
}
function toolbar(total,selected) {
 const tags=selected.map(([k])=>anchor(active({[k]:'',n:''}),esc(displayLabel(k,a[k]))+icon('close',14),'remove-filter','aria-label="移除筛选 '+esc(displayLabel(k,a[k]))+'"')).join('');
 const sorts=[['default',a.q?'相关度':'内容编号'],['recent','最近核验'],['title','标题顺序']];
 return `<div class="tools"><h2><strong>${total}</strong> 条结果</h2><div class="tags">${tags}</div><label>排序<select aria-label="排序" data-sort>${sorts.map(([v,n])=>`<option value="${v}" ${v===a.sort?'selected':''}>${n}</option>`).join('')}</select></label></div>`;
}
function card(hit){
 const {r,field}=hit, m=r.meta, sv=services[r.id], device=r.cat==='P03';
 const line=device?'需预约 · 430 办公室 · 费用待确认':sv?sv.slice(0,3).join(' · '):permissions[r.id]||'';
 const extra=sv?sv[3]:r.cat==='P06'?r.scenes.map(s=>byScene[s].name).join('、'):m.适用对象与场景;
 const target=detailUrl(r.id);
 const associated=p==='P06'?r.links.map(id=>byId[id]).filter(t=>t&&t.cat!=='P06').slice(0,2):[];
 return `<article class="resource panel">${anchor(target,`${art(r.cat)}<div class="row-body">
  <div class="row-title"><h3>${esc(m.内容标题)}</h3>${device?'<span class="waiting">'+icon('clock',14)+'时段待确认</span>':''}</div>
  <p>${esc(m.内容摘要)}</p>${line?'<div class="condition">'+esc(line)+'</div>':''}
  ${extra&&!device?'<div class="subline">'+esc(extra)+'</div>':''}
  <div class="meta"><span class="code">${r.id}</span><span>${esc(p==='P07'?names[r.cat]:r.group)}</span><span>${esc(m.内容类型)}</span><span>核验 ${esc(m.最近核验日期)}</span>${a.q?'<span class="match">匹配 '+esc(field)+'</span>':''}</div>
  </div>`,'row','data-record="'+r.id+'"')}${starButton(r)}
 ${associated.length?'<div class="side-links"><span>关联资源</span>'+associated.map(t=>anchor(detailUrl(t.id),esc(t.meta.内容标题),'text-link')).join('')+'</div>':''}</article>`;
}
const pageSize=4;
function pagination(n,max,total) {
 if(max<=1) return '';
 const pages=[...new Set([1,n-1,n,n+1,max])].filter(i=>i>0&&i<=max).sort((x,y)=>x-y);
 const page=(i,tx)=>i<1||i>max?`<span class="disabled" aria-disabled="true">${tx}</span>`:anchor(active({n:i}),tx,'pg',i===n?'aria-current="page"':'');
 return `<nav class="pagination" aria-label="翻页"><small>第 ${(n-1)*pageSize+1}–${Math.min(n*pageSize,total)} 条，共 ${total} 条</small>${page(n-1,'上一页')}${pages.map((i,j)=>(j&&i-pages[j-1]>1?'…':'')+page(i,i)).join('')}${page(n+1,'下一页')}</nav>`;
}
function empty(selected) {
 const noFav=savedView()&&!favorites.length;
 const title=noFav?'还没有收藏资源':'没有找到符合条件的资源';
 const message=noFav?'点击资源旁的星标，下次可以在这里找到它。':selected.length?'试试移除筛选，或用更短的名称和型号重新搜索。':'可以尝试设备型号、软件简称或资源编号。';
 return `<section class="empty panel">${art('box')}<h2>${title}</h2><p>${message}</p><div class="buttons">${selected.length?anchor(clearFilters(),'清除筛选','secondary'):''}${!noFav&&a.q?anchor(route('P07',{q:'相机'}),'搜索“相机”','secondary'):''}${anchor('#P07','查看全部资源','primary')}</div></section>`;
}
function list(){
 const isSearch=p==='P07', saved=savedView();
 const title=saved?'我的收藏':isSearch?a.q?'全站搜索':'全部资源':names[p];
 const subtitle=saved?'收藏保存在当前浏览器中。':isSearch?a.q?'当前关键词“'+esc(a.q)+'”':'检索五个分类中的 '+records.length+' 条资源。':descriptions[p];
 const base=lookup(p,a,favorites), result=order(base,p,a);
 const max=Math.max(1,Math.ceil(result.length/pageSize)), n=Math.min(max,Math.max(1,parseInt(a.n,10)||1));
 const selected=facets[p].filter(([k])=>a[k]);
 const header=`<div class="page-intro"><div><h1>${title}</h1><p>${subtitle}</p></div>${searchForm(p,a.q,'main-search',saved?'搜索我的收藏':isSearch?'搜索全站资源':'在本栏目中搜索',saved)}</div>`;
 const tabs=`<nav class="tabs" aria-label="切换一级分类">${cats.map(k=>anchor('#'+k,names[k],'',p===k?'aria-current="page"':'')).join('')}</nav>`;
 const rows=result.slice((n-1)*pageSize,n*pageSize).map(card).join('');
 const tools=toolbar(result.length,selected),pager=pagination(n,max,result.length);
 const body=isSearch?block(4,tools+rows+pager)+(rows?'':block(5,empty(selected))):block(6,tools)+block(7,rows||empty(selected))+block(8,pager);
 return nav()+`<main id="main" class="wrap page listing">${isSearch?block(2,header):crumb(names[p])+block(3,header+tabs)}
 <div class="list-body">${filterPanel(base,selected)}<div class="results" aria-live="polite">${body}</div></div></main>`+footer(isSearch?6:9);
}
function facts(pairs){
 return `<dl class="facts">${pairs.filter(([k,v])=>v).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}
const panel=(id,title,body,cls='')=>block(id,`<h2>${title}</h2>${body}`,'panel box '+cls,'section');
function accessKind(r) {
 if(r.cat==='P03') return 'borrow';
 if(r.cat==='P06') return r.meta.适用类别==='其他资源'?'course':'guide';
 if(['P04','P05'].includes(r.cat)||r.meta.适用类别==='校园服务与平台') return 'service';
 if(r.meta.适用类别==='教程与使用指南') return 'guide';
 return 'tool';
}
function detail(){
 const id=a.id||'C012';
 if(!owns(byId,id))return nav()+`<main id="main" class="wrap page"><div class="empty panel">${art('box')}<h1>未找到该资源</h1><p>请检查内容编号，或返回资源目录重新查找。</p>${anchor('#P07','查看全部资源','primary')}</div></main>`+footer(10);
 const r=byId[id],m=r.meta, kind=accessKind(r), device=kind==='borrow', sv=services[id], dest=m.资源访问地址;
 const from=a.from?sourceRoute():r.cat;
 const backText=from.startsWith('P07')?from.includes('saved=1')?'返回我的收藏':'返回搜索结果':from.startsWith('P09')?'返回场景资源':from==='P01'?'返回首页':'返回列表';
 const back=anchor('#'+from,backText,'text-link','data-return');
 const keywords=r.terms.filter(t=>t && !t.includes('待补充')).slice(0,5);
 const actions=starButton(r,true)+'<button class="share secondary" data-share>'+icon('share',19)+'复制链接</button>';
 const title=block(3,`${art(r.cat)}<div class="entry-title"><div class="meta"><span class="code">${id}</span><span>${esc(r.group)}</span><span>${esc(m.内容类型)}</span></div><h1>${esc(m.内容标题)}</h1>
 <div class="tags">${keywords.map(t=>anchor(route('P07',{q:t}),esc(t),'tag')).join('')}</div></div><div class="buttons">${actions}</div>`,'record-head');
 const intro=panel(4,'核心信息',`<p class="summary">${esc(m.内容摘要)}</p><p>${esc(m.内容导览)}</p>${facts([['适用条件',m.适用对象与场景],['使用场景',r.scenes.map(s=>byScene[s].name).join('、')]])}`,'intro');
 const action={borrow:'查看预约办法',guide:'打开指南原文',course:'打开学习资料',service:'查看服务入口',tool:'前往获取资源'}[kind];
 const needsBooking=device||r.id==='C011'||r.id==='C026'||r.id==='C029';
 const level=m.访问权限.includes('未在内容文件')?'请向提供方确认具体权限。':m.访问权限;
 const access=panel(5,'获取与使用',facts([['提供方',r.publisher],['访问权限',device?'按学院借用规定办理。':permissions[id]||level],['资料形式',m.资源格式.replace(/^TXT；来源/, '')]])+`<div class="buttons">${ext(dest,action)}</div>`,'access');
 const availability=needsBooking?panel(6,'可用状态与预约',`<div class="waiting">${icon('clock',16)}${device||id==='C026'?'时段待确认':'预约情况待确认'}</div>`+
  (device?facts([['办理地点','新闻与传播学院 430 办公室'],['借还时间','工作日 8:30 后借出，当天 17:00 前归还。夜间或节假日使用须另获批准，寒暑假不外借。'],['领取要求','提前预约。办理时需抵押学生证、填写借用登记并逐件核对器材。'],['库存与费用','请向教学实验中心确认可借时段、资格和费用。']])+
  '<button class="secondary" data-contact>'+icon('phone',17)+'联系提供方</button>':
   facts([['办理地点',sv[0]],['开放时间',sv[1]],['费用',sv[2]],['办理方式',sv[3]]])+ext(dest,'查看服务方预约说明','secondary')),'booking'):'';
 const verification=panel(7,'来源与核验',facts([['内容来源',m.内容来源.replace('校方官方｜','校方｜')],['核验状态',m.核验状态],['原始核验',m.最近核验日期],['复查频率',m.更新频率]])+`<p class="subline">${device?'已核对设备清单，实际库存以学院答复为准。':'访问条件以来源页面的最新说明为准。'}</p>`,'source');
 const related=r.links.filter(t=>owns(byId,t)).map(t=>`<li>${anchor(detailUrl(t),`<span class="code">${t}</span><span>${esc(byId[t].meta.内容标题)}</span>`,'related-row','data-record="'+t+'"')}</li>`).join('');
 const links=panel(8,'关联内容',related?'<ul>'+related+'</ul>':'<p>暂无直接关联的条目。可从'+anchor('#'+r.cat,esc(names[r.cat]),'text-link')+'继续浏览。</p>','related');
 const feedback=panel(9,'纠错与反馈',`<p>发现链接失效或借用条件有变？</p>${anchor(route('P10',{type:'反馈纠错',id:r.id,from}),icon('pen',17)+'反馈纠错','text-link')}`,'feedback');
 return nav()+`<main id="main" class="wrap page entry">${crumb(m.内容标题,r.cat,back)}${title}<div class="detail-body"><div class="column">${intro}${availability}${verification}</div><div class="column">${access}${links}${feedback}</div></div></main>`+footer(10);
}
function scenePage(){
 const s=owns(byScene,a.s)?byScene[a.s]:scenes[0];
 const items=s.items.map(id=>byId[id]).filter(Boolean);
 const tabs=scenes.map(t=>anchor(route('P09',{s:t.id}),icon(t.id,20)+t.name,'',s.id===t.id?'aria-current="page"':'')).join('');
 const groups=['P03','P02','P04','P05','P06'].map(c=>{
  const rows=items.filter(i=>i.cat===c);
  if(!rows.length)return '';
  return `<section class="panel scene-group"><div class="group-title">${art(c)}<h3>${names[c]}</h3><span>${rows.length} 条</span></div>
   <ul>${rows.map(r=>`<li>${anchor(detailUrl(r.id),`<span><strong>${esc(r.meta.内容标题)}</strong><small>${r.id}　${esc(r.group)}</small></span>`,'mini-row','data-record="'+r.id+'"')}${starButton(r)}</li>`).join('')}</ul></section>`;
 }).filter(Boolean);
 const sceneLine=`<div><h2>${s.name}</h2><p>${s.desc}</p></div>${anchor(route('P07',{scene:s.id}),'查看全部 '+items.length+' 条','secondary')}`;
 return nav()+`<main id="main" class="wrap page scene-page">${block(2,'<div class="page-intro"><h1>按场景找资源</h1></div><nav class="tabs" aria-label="使用场景">'+tabs+'</nav>')}${block(3,sceneLine,'scene-lead')}${block(4,groups.join(''),'scene-grid groups-'+groups.length)}</main>`+footer(5);
}

// P10 必须明确预览边界。表单数据只用于生成本地预览，绝不提交到网络。
const types=[
 {n:3,kind:'提供资源线索',label:'提交线索',title:'资源名称',detail:'资源用途',hint:'分享一项对同学有用的资源及其来源。'},
 {n:4,kind:'分享教程',label:'分享教程',title:'教程名称',detail:'操作步骤或教程简介',hint:'分享实际使用过的操作步骤或学习资料。'},
 {n:5,kind:'反馈纠错',label:'反馈纠错',title:'内容编号',detail:'需要更正的信息',hint:'指出过时的资源信息或失效的入口。'}
];
function contribution(t,selected){
 const issue=t.n===5, ref=owns(byId,a.id)?a.id:'';
 const ret=ref&&issue?anchor(route('P08',{id:ref,from:a.from}),'返回原条目','text-link'):'';
 const entry=anchor(route('P10',{type:t.kind,id:ref,from:a.from}),'填写','text-link','aria-label="填写'+t.label+'"');
 const title=`<div class="form-head"><h2>${t.label}</h2>${selected?ret:entry}</div><p>${t.hint}</p>`;
 const form=`<form class="contribution" data-rc-form="${t.n}">
   <label>${t.title}<input name="title" required maxlength="${issue?4:160}" ${issue?'pattern="[cC]0(0[1-9]|[1-4][0-9]|5[0-5])" title="请输入 C001 至 C055 之间的内容编号"':'pattern=".*[^ ].*"'} placeholder="${issue?'例如 C012':t.title}" value="${issue?ref:''}"></label>
   <label>${t.detail}<textarea name="detail" required maxlength="2000" rows="4" placeholder="${issue?'例如，预约页面已更换地址。':t.detail}"></textarea></label>
   <label>来源链接${issue?'（选填）':''}<input type="url" name="link" pattern="https?://.+" maxlength="1000" ${issue?'':'required'} title="请填写 http 或 https 开头的网页地址" placeholder="https://"></label>
   <div class="buttons"><button class="primary" type="submit">预览提交</button><small>内容仅在本页预览，不会发送。</small></div>
   <div id="receipt" aria-live="polite"></div></form>`;
 return block(t.n,title+(selected?form:''),'panel box contribute'+(selected?' current-form':''),'section');
}
function about(){
 const t=types.find(v=>a.type===v.kind||v.label===a.type||a.block==='P10-B0'+v.n)||types[0];
 const intro=block(2,`<div class="page-intro"><div><h1>关于与共建</h1><p>燕园百宝库收录校园师生常用的数字工具、器材、校园服务、学术资源与学习资料。搜索名称或别名，也可以按分类和使用场景查找。</p></div>${art('box')}</div>`);
 const notes=panel(6,'审核与更新机制',facts([['待核验','对照资源名称、用途与原始链接。'],['已核验','记录来源、核验日期与提供单位公布的规则。'],['待更新','链接失效、预约规则或访问权限变化时重新核对。']])+
 '<p>本站为课程演示项目。共建内容支持预览与复制，尚未接入在线审核。请勿填写学号、密码等个人信息。</p>','rules');
 return nav()+`<main id="main" class="wrap page about-page">${intro}<div class="detail-body"><div class="column">${types.map(u=>contribution(u,u===t)).join('')}</div>${notes}</div></main>`+footer(7);
}
function styleKit(){
 return `<main class="wrap page" id="main"><div class="page-intro"><h1>组件与视觉规范</h1>${anchor('#P01','返回首页','secondary')}</div>
 <div class="column"><section class="panel box"><h2>颜色与文字</h2><p>正文为 16 像素。常用字体为微软雅黑、苹方和思源黑体。标题用衬线体，首页题字为马善政毛笔楷书。</p>
 <div class="tags">${['#24594B','#182F29','#51665E','#D7E1DC','#FBFAF6'].map(c=>`<span class="tag"><i style="width:1em;height:1em;background:${c};border:1px solid #87948f"></i>${c}</span>`).join('')}</div></section>
 <section class="panel box"><h2>搜索和导航</h2>${searchForm()}<p>全站搜索通过 P07 返回结果，分类页共享筛选、卡片与分页组件。</p></section>
 ${card({r:byId.C012,field:''})}</div></main>`;
}
function showPop(title,html,cl=''){
 if(pop.open)pop.close();
 pop.className=cl;
 pop.innerHTML=`<div class="dialog-head"><h2 id="pop-title">${title}</h2><button data-close aria-label="关闭">${icon('close',22)}</button></div>${html}`;
 pop.showModal();
}
function showMap() {
 const rows=(blocks[p]||[]).map(([title,desc],i)=>{
  const id=p+'-B'+String(i+1).padStart(2,'0'), visible=!!$('[data-block="'+id+'"]');
  return `<li><button data-jump="${id}" ${visible?'':'disabled'}><span class="code">${id}</span><b>${esc(title)}</b>${visible?'':'<small>当前隐藏</small>'}<span>${esc(desc)}</span></button></li>`;
 }).join('');
 showPop(esc(p+'　'+names[p]),`<p>选择区块查看它在页面上的位置。</p><ul class="block-list">${rows}</ul>`,'map-dialog');
}
let noticeTimer;
function notify(txt){
 const box=$('#notice'); box.textContent=txt;box.classList.add('visible');
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.classList.remove('visible'),2300);
}
async function copy(text,msg){
 try { await navigator.clipboard.writeText(text);notify(msg); }
 catch {
   showPop('复制内容','<textarea aria-label="待复制内容" readonly>'+esc(text)+'</textarea><p>已选中内容，请使用系统复制功能。</p>');
   $('textarea',pop).select();
 }
}
function save(button){
 const id=button.dataset.save;
 if(!owns(byId,id))return;
 const on=!favorites.includes(id);
 favorites=on?[id,...favorites]:favorites.filter(s=>s!==id);
 const stored=persist('localStorage','yy_favs_v1',favorites);
 notify((on?'已加入收藏':'已取消收藏')+(stored?'':'，仅本次打开有效'));
 if(savedView()) {render('retain');return}
 for(const b of $$('[data-save="'+id+'"]')){
   b.setAttribute('aria-pressed',String(on));
   b.title=on?'取消收藏':'收藏';
   b.setAttribute('aria-label',b.title+byId[id].meta.内容标题);
   const span=$('span',b); if(span)span.textContent=on?'已收藏':'收藏';
 }
 if($('[data-count]'))$('[data-count]').textContent=favorites.length||'';
}
function closeMenus(except){
 for(const trigger of $$('.menu-trigger')) {
  if (trigger===except) continue;
  trigger.setAttribute('aria-expanded','false');
  trigger.nextElementSibling.hidden=true;
 }
}
function closeSuggestions(except){
 for(const form of $$('.finder')){
  if(form===except)continue;
  const input=$('input',form);
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
  $('.suggest',form).hidden=true;
 }
}
function suggest(input){
 const form=input.form, panel=$('.suggest',form), q=input.value.trim(), scope=form.dataset.search;
 $('.clear-search',form).hidden=!input.value;
 input.removeAttribute('aria-activedescendant');
 closeSuggestions(form);
 if(!q||!norm(q)){closeSuggestions();return}
 const opts={q,saved:form.dataset.saved};
 const top=order(lookup(scope,opts,favorites),scope,opts);
 const from=route(scope,{q,saved:opts.saved==='1'?'1':''}).slice(1);
 const items=top.slice(0,4).map(({r})=>[route('P08',{id:r.id,from}),icon('search',16)+`<span>${esc(r.meta.内容标题)}</span><small>${r.id}</small>`]);
 items.push(['#'+from,top.length?'查看全部 '+top.length+' 条结果':'没有匹配结果，查看搜索建议']);
 panel.innerHTML=items.map(([url,html],i)=>anchor(url,html,'suggest-item',`role="option" id="${panel.id}-${i}" aria-selected="false" tabindex="-1"`)).join('');
 input.setAttribute('aria-expanded','true');panel.hidden=false;
}
function globalSearch(){
 if($('#main-search')&&['P01','P07'].includes(p)&&!savedView()){
  $('#main-search').focus();$('#main-search').select();
 } else {
  showPop('全站搜索',searchForm('P07','','dialog-search')+'<div class="quick">'+quickWords.slice(0,4).map(t=>anchor(route('P07',{q:t}),esc(t))).join('')+'</div>','search-dialog');
  $('#dialog-search').focus();
 }
}
function remember(q){
 const v=quickWords.find(w=>norm(w)===norm(q));
 if(!v)return;
 recentWords=[v,...recentWords.filter(t=>t!==v)].slice(0,4);
 persist('sessionStorage','yy_recent_v1',recentWords);
}
function go(href){
 if(pop.open)pop.close();
 if(location.hash===href)render('again');else location.hash=href;
}
const reduceQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
let motionOff=reduceQuery.matches || getList('localStorage','yy_motion')[0]==='off';
reduceQuery.addEventListener?.('change',e=>{
 motionOff=e.matches||getList('localStorage','yy_motion')[0]==='off';
 document.body.classList.toggle('still',motionOff);
 motion();
});
function motion(replay=false){
 const hero=$('.hero');
 if(!hero)return;
 if(replay){
  hero.classList.remove('start');
  void hero.offsetWidth;
  hero.classList.add('start');
 }
 const b=$('[data-motion]');
 const label=motionOff?'播放动画':'暂停动画';
 b.setAttribute('aria-label',label);b.title=label;b.innerHTML=icon(motionOff?'play':'pause',16);
 document.body.classList.toggle('still',motionOff);
 if(motionOff)hero.classList.remove('start');
}
function focusBlock(id){
 const node=$('[data-block="'+id+'"]');
 if(!node)return;
 node.tabIndex=-1;node.focus({preventScroll:true});node.scrollIntoView({block:'center'});
 node.classList.add('lit');setTimeout(()=>node.classList.remove('lit'),2000);
}
function render(mode=''){
 if(pop.open)pop.close();
 const y=window.scrollY, old=p;
 ({p,a}=parse());
 if(old!==p)filterOpen=false;
 let view,title=names[p];
 if(p==='P01') {view=home();title='校园资源导航'}
 else if(p==='P09')view=scenePage();
 else if(p==='P10')view=about();
 else if(p==='P08'){view=detail();title=owns(byId,a.id||'C012')?byId[a.id||'C012'].meta.内容标题:'未找到该资源'}
 else if(p==='KIT'){view=styleKit();title='组件与视觉规范'}
 else {view=list();if(p==='P07')title=savedView()?'我的收藏':a.q?'搜索“'+a.q+'”':'全部资源'}
 document.title=p==='P01'?'燕园百宝库 · '+title:title+' · 燕园百宝库';
 root.innerHTML=view;
 const main=$('#main');main.tabIndex=-1;
 document.body.classList.toggle('still',motionOff);
 if(p==='P01'){
  if(!previousPage&&!motionOff) $('.hero').classList.add('start');
  motion();
 }
 const keep=mode==='retain'||(previousPage===p&&lastFocus);
 if(keep){
   window.scrollTo(0,mode==='retain'?y:vScroll);
   const el=lastFocus&&$$('[data-facet],[data-filter],[data-sort]').find(e=>e.dataset.facet?'f:'+e.dataset.facet+':'+e.dataset.choice===lastFocus:e.dataset.filter?'s:'+e.dataset.filter===lastFocus:lastFocus==='sort');
   if(el)el.focus({preventScroll:true});
 } else {
   window.scrollTo(0,0);
   if(previousPage)main.focus({preventScroll:true});
 }
 if(p==='P10' && (a.type||a.block)){
   const selected=a.block==='P10-B06'?'.rules':'.current-form';
   const el=$(selected);
   if(el&&matchMedia('(max-width: 760px)').matches)el.scrollIntoView({block:'start'});
 }
 lastFocus='';previousPage=p;
}
function submitPreview(form){
 const t=types.find(x=>x.n===Number(form.dataset.rcForm));
 const [name,desc,href]=['title','detail','link'].map(key=>form.elements[key].value.trim());
 if(!name||!desc){notify('请填写完整的名称和说明。');return}
 if(href&&!/^https?:\/\/[^/]/i.test(href)){notify('请填写有效的来源链接。');return}
 const pairs=[[t.title,t.n===5?name.toUpperCase():name],[t.detail,desc],['来源链接',href]];
 const out=$('#receipt',form);
 out.innerHTML=`<div class="receipt"><h3>${t.label}预览</h3>${facts(pairs)}<p>内容尚未发送，可修改后重新预览。</p><button type="button" class="secondary" data-copy-preview>复制反馈内容</button></div>`;
 $('[data-copy-preview]',out).onclick=()=>copy([t.label,...pairs.filter(pair=>pair[1]).map(pair=>pair.join('　'))].join('\n'),'已复制预览内容');
 out.scrollIntoView({block:'nearest'});
}
document.addEventListener('submit',event=>{
 const form=event.target;
 if(form.matches('.finder')){
   event.preventDefault();
   const q=form.elements.q.value.trim();
   if(q&&!norm(q)){notify('请输入资源名称或关键词。');return}
   remember(q);
   go(route(form.dataset.search,{q,saved:form.dataset.saved==='1'?'1':''}));
 } else if(form.matches('[data-rc-form]')){
   event.preventDefault();submitPreview(form);
 }
});
document.addEventListener('input',e=>{
 if(e.target.matches('.finder input')&&!e.isComposing)suggest(e.target);
 if(e.target.closest('.contribution'))$('#receipt').textContent='';
});
document.addEventListener('compositionend',e=>{if(e.target.matches('.finder input'))suggest(e.target)});
document.addEventListener('change',e=>{
 const x=e.target;
 if(x.matches('[data-filter],[data-sort]')){
   const k=x.dataset.filter||'sort';
   lastFocus=k==='sort'?'sort':'s:'+k;vScroll=window.scrollY;
   go(active({[k]:x.value,n:''}));
 }
});
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 const el=e.target;
 const textField=/INPUT|SELECT|TEXTAREA/.test(el.tagName)||el.isContentEditable;
 if(!pop.open && ((!textField&&e.key==='/'&&!e.ctrlKey&&!e.metaKey)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))){
   e.preventDefault(); globalSearch();return;
 }
 if(e.key==='Escape'){
  const hasList=$('.suggest:not([hidden])');if(hasList)e.preventDefault();
  closeMenus();closeSuggestions();
  $('.mobile-toggle')?.setAttribute('aria-expanded','false');$('.main-nav')?.classList.remove('mobile-open');return;
 }
 if(el.matches('[role="checkbox"]')&&e.key===' '){e.preventDefault();el.click();return}
 if(!el.matches('.finder input'))return;
 const list=$('.suggest',el.form);
 if(list.hidden)return;
 const options=$$('[role="option"]',list);
 const i=options.findIndex(item=>item.getAttribute('aria-selected')==='true');
 if(e.key==='Enter'&&i>=0){e.preventDefault();options[i].click();return}
 if(!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();
 const n=e.key==='ArrowUp'?(i<0?options.length-1:(i+options.length-1)%options.length):(i+1)%options.length;
 options.forEach((v,j)=>v.setAttribute('aria-selected',String(j===n)));
 el.setAttribute('aria-activedescendant',options[n].id);
});
document.addEventListener('focusin',e=>{
 const group=e.target.closest('.nav-group');
 if(!group)closeMenus();
 closeSuggestions(e.target.closest('.finder'));
});
document.addEventListener('click',event=>{
 const el=event.target;
 const trigger=el.closest('.menu-trigger');
 closeMenus(trigger);
 if(!el.closest('.finder'))closeSuggestions();
 if(trigger){
  const next=trigger.nextElementSibling;
  next.hidden=!next.hidden;trigger.setAttribute('aria-expanded',String(!next.hidden));return;
 }
 const mobile=$('.mobile-toggle');
 if(el.closest('.mobile-toggle')){
   mobile.setAttribute('aria-expanded',String($('.main-nav').classList.toggle('mobile-open')));return;
 }
 if(!el.closest('.main-nav')){mobile?.setAttribute('aria-expanded','false');$('.main-nav')?.classList.remove('mobile-open')}
 if(el.closest('[data-skip]')){event.preventDefault();$('#main').focus();return}
 const link=el.closest('a[href^="#"]');
 if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
  if(link.matches('[data-facet]')) {lastFocus='f:'+link.dataset.facet+':'+link.dataset.choice;vScroll=window.scrollY}
  if(link.matches('.suggest-item'))remember(el.closest('form').elements.q.value.trim());
  if(link.matches('.quick a'))remember(link.textContent);
  if(pop.open)pop.close();
  if(link.hash===location.hash){event.preventDefault();render('again')}
  return;
 }
 const btn=el.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if('save' in d)save(btn);
 else if('share' in d){
   const r=byId[a.id||'C012'];
   const local=location.protocol==='file:';
   const target=local?r.id+'　'+r.meta.内容标题+'\n'+r.meta.资源访问地址:location.href.split('#')[0]+route('P08',{id:r.id});
   copy(target,local?'已复制资源编号和来源链接':'已复制资源链接');
 }
 else if('close' in d)pop.close();
 else if('contact' in d)showPop('联系提供方',`<h3>北京大学新闻与传播学院教学实验中心</h3>${facts([['办理地点','430 办公室'],['预约时确认','请告知设备型号和使用日期，确认借用资格、可借时段与费用。']])}<div class="buttons"><a href="tel:01062764968" class="primary">${icon('phone',17)}010-62764968</a>${ext(byId[a.id||'C012'].meta.资源访问地址,'学院借用规定','secondary')}</div>`);
 else if('map' in d)showMap();
 else if('jump' in d){pop.close();focusBlock(d.jump)}
 else if('global' in d)globalSearch();
 else if('replay' in d){motionOff=false;motion(true)}
 else if('motion' in d){motionOff=!motionOff;persist('localStorage','yy_motion',[motionOff?'off':'on']);motion(!motionOff)}
 else if(btn.matches('.clear-search')){const input=btn.form.elements.q;input.value='';input.focus();suggest(input)}
 else if(btn.matches('.toggle-filter')){filterOpen=!filterOpen;$('#facets').classList.toggle('open',filterOpen);btn.setAttribute('aria-expanded',String(filterOpen))}
});
pop.addEventListener('click',e=>{
 if(e.target!==pop)return;
 const r=pop.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();
});
pop.addEventListener('close',()=>{if(!pop.open)pop.innerHTML=''});
// 收起入场状态，避免表单失去焦点或跨尺寸调整时重新执行入场动画。
root.addEventListener('animationend',e=>{
 if(e.animationName==='reveal')e.target.closest('.hero')?.classList.remove('start');
});
window.addEventListener('hashchange',()=>render());
window.addEventListener('storage',e=>{
 if(e.key==='yy_favs_v1') {
  favorites=getList('localStorage',e.key).filter(v=>owns(byId,v));
  if(p==='P10'||pop.open){if($('[data-count]'))$('[data-count]').textContent=favorites.length||''}
  else render('retain');
 }
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
render();
})();
