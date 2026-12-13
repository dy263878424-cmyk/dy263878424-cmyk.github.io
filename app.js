const $=s=>document.querySelector(s)
let cats=[['电商详情与信息设计','E-COMMERCE','按“看一眼—看懂—下单”的决策链重排信息：主图抓注意，卖点拆层级，成分与规格承接疑虑。让长页既能快速扫读，也能逐屏深读。',[2,12]],['品牌活动与场景视觉','CAMPAIGN','以一张主视觉定调整场活动，再延展到倒计时、观赛指南与现场装置。统一记忆点的同时，让每个触点都服务于到场的那一刻。',[4]],['美妆与商品传播','BEAUTY','用光泽、色温与质地特写建立第一印象，再以具象场景承接功效说明。让不同肤感与香型在同类货架上一眼可分。',[6,7,13]],['包装与会务延展','PACKAGING','把屏幕上的品牌视觉转译到盒型结构与印刷物料上，兼顾刀版、材质与工艺。让线上建立的认知，在手里和现场依然成立。',[8]]]
let names=["颐莲 · 新春礼盒","渐变礼盒包装","颐莲 · 新春礼遇","淘菜菜 · 新年开市","春日活动装置","护肤系列长页","美式咖啡 · 产品海报","美式咖啡 · 滤杯设计","淘菜菜 · 66大促","淘菜菜 · 活动预热","沉香 · 产品视觉","生鲜 · 鲜活到家","世界杯 · 主场开团","运动大会 · ONE","产品详情 · 功能解析","活动邀请函","济南电竞运动会","福特纵横 · 运营方案","春节不打烊","世界杯 · 观赛指南","世界杯 · 氛围海报","俏小宠 · 猫粮主图","京东建材 · 超级品类日","京东 · 双十一","俏小宠 · 包装展开图 A","俏小宠 · 包装展开图 B","夏日信息流海报","电竞运动会 · 倒计时一天","电竞运动会 · 倒计时两天","全润胖丁 · 精华","双十一 · 护肤好物","古茗 · 动态海报","吃货节 · 系列海报","六月盛夏 · 一起去野","大雪 · 节气海报","夏日活动 · 短视频封面","瑷尔博士 · 摇醒精华","无畏 · 国风主视觉","夏日活动 · 水牌","淘菜菜 · 兔年插画","大众点评 · 商场头图","颐莲 · 安肌修护精华","瑷尔博士 · 玻色因面霜","城市防疫 · 信息设计","夏日福利 · 护肤组合","箭牌 · 家居海报","美团 × 麦当劳","肉铺 · 商品长页","芒果 · 水果海报","大融城 · 花车装置 A","大融城 · 花车装置 B","电商详情 · 01","电商详情 · 02","颐莲 · 分体面膜详情","电商详情 · 04","商品信息 · 对比图解","贝润 · 海魂香","春日活动 · 转角镜","零食 · 场景海报","颐莲 · 保湿系列","颐莲 · 分体面膜","颐莲 · 和你在一起","颐莲 · 喷雾","颐莲 · 嘭嘭霜","颐莲 · 小黑瓶"],photos=names.map((_,i)=>[i]),groups=[[21,51,23,52,45,53,46,54,48,55,58,47,11,14,43,22,5],[16,17,33,39,27,28,3,18,19,20,8,9,12,13,26,31,32,34,35,37,40],[63,2,41,42,6,7,36,44,59,60,61,62,64,56,29,30,10],[0,1,24,25,4,38,49,50,57,15]]
$('#rows').innerHTML=cats.map(([name,en,p,ids],i)=>'<a class="entry" href="#c'+i+'"><span class="index">0'+(i+1)+'</span><div><small>'+en+'　/　02 件</small><h3>'+name+'</h3><p>'+p+'</p></div><div class="plates">'+''+'</div><span class="arrow">↗</span></a>').join('')
$('.skills').innerHTML=['电商详情','品牌视觉','信息设计','活动主视觉','商品传播','包装与印刷'].map((n,i)=>'<div class="skill"><div class="between"><b>'+n+'</b><i>'+['▤','✳','◫','✧','◉','⬡'][i]+'</i></div><p>'+['安排长页节奏，让卖点逐一展开。','统一标识、字体和色彩的使用。','把参数、规格和对比关系讲清楚。','从主海报延伸到现场与社交媒体。','用场景与细节表现产品质感。','结合材料、结构与印刷工艺完成设计。'][i]+'</p></div>').join('')
$('#about').insertAdjacentHTML('afterbegin','<svg viewBox="0 0 130 130" class="gem"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#7342db"/><stop offset=".3" stop-color="#f7ddff"/><stop offset=".52" stop-color="#ac65f1"/><stop offset=".7" stop-color="#523fbc"/><stop offset="1" stop-color="#fe98de"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="8" stroke-linecap="round"><circle cx="65" cy="65" r="54"/><path d="M45 44v13M83 44v13M37 76Q66 116 94 76"/></g></svg><svg class="gem right" viewBox="0 0 130 130"><path d="M12 10L53 117 69 78 103 112 115 100 82 66 119 49Z" fill="#271442" stroke="url(#g)" stroke-width="9" stroke-linejoin="round"/></svg>')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let reset
$('#wechat').onclick=async()=>{
let ok=false
try{await navigator.clipboard.writeText('DY263878424');ok=true}catch{const tmp=document.createElement('textarea');tmp.value='DY263878424';tmp.style='position:fixed;top:0;opacity:0';document.body.append(tmp);tmp.select();try{ok=document.execCommand('copy')}catch{}tmp.remove()}
if(!ok)return $('dialog').showModal()
$('#feedback').textContent='已复制微信号 ✓';$('#wechat').classList.add('ok');clearTimeout(reset);reset=setTimeout(()=>{$('#feedback').textContent='微信 · 点击复制';$('#wechat').classList.remove('ok')},2400)}
$('#pause').onclick=()=>{const paused=$('.wall').classList.toggle('paused');$('#pause').setAttribute('aria-pressed',paused);$('#pause').textContent=paused?'▶　继续滚动':'Ⅱ　暂停滚动'}
const face=$('.face')
$('#home').onpointermove=e=>{if(reduced.matches||e.pointerType==='touch')return;let box=e.currentTarget.getBoundingClientRect(),x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;face.style.translate=x*32+'px '+y*20+'px';face.style.rotate=x*7+'deg'}
$('#home').onpointerleave=()=>{face.style.translate='0px 0px';face.style.rotate='0deg'}
function progress(){let bar=$('#meter'),detail=$('.detail');bar.hidden=!detail||$('#inside').hidden;if(bar.hidden)return;let p=Math.min(100,Math.max(0,Math.round((innerHeight-detail.getBoundingClientRect().top)/detail.offsetHeight*100)));bar.style.setProperty('--pc',p+'%');bar.textContent=p===100?'↑':p+'%'}
$('#meter').onclick=()=>scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress)
const all=(s,r=document)=>[...r.querySelectorAll(s)],id=()=>crypto.randomUUID(),originalFace=$('.face').src
let data={photos,names,extra:{},text:{},assets:{},wall:[16,41,33,42,17,0,39,21,13,32,40,36],plates:[[21,23,46],[16],[63,59,60],[0]],face:null},editing=false,before,undo=[],changed=false,db,active,urls={},baseText={},seq=0
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const current=()=>/^#(p[0-9]+|c[0-3])$/.test(location.hash)&&(!location.hash.startsWith('#p')||data.photos[+location.hash.slice(2)])?location.hash.slice(1):'home'
const action=(cmd,label)=>'<button data-cmd="'+cmd+'">'+label+'</button>'
const catalog=[{"w":6000,"h":4000,"preview":"dy0p.webp","url":"dy0.webp","thumb":"dy0s.webp"},{"w":513,"h":431,"preview":"dy1p.webp","url":"dy1.webp"},{"w":1200,"h":1600,"preview":"dy2p.webp","url":"dy2.webp"},{"w":750,"h":1342,"preview":"dy3p.webp","url":"dy3.webp"},{"w":6596,"h":7707,"preview":"dy4p.webp","url":"dy4.webp"},{"w":1280,"h":2047,"preview":"dy5p.webp","url":"dy5.webp"},{"w":1000,"h":1326,"preview":"dy6p.webp","url":"dy6.webp"},{"w":1000,"h":1326,"preview":"dy7p.webp","url":"dy7.webp"},{"w":750,"h":1668,"preview":"dy8p.webp","url":"dy8.webp"},{"w":1200,"h":2320,"preview":"dy9p.webp","url":"dy9.webp"},{"w":1562,"h":1334,"preview":"dy10p.webp","url":"dy10.webp"},{"w":1200,"h":1920,"preview":"dy11p.webp","url":"dy11.webp"},{"w":2737,"h":4096,"preview":"dy12p.webp","url":"dy12.webp"},{"w":8192,"h":3781,"preview":"dy13p.webp","url":"dy13.webp","thumb":"dy13s.webp"},{"w":1010,"h":16958,"preview":"dy14p.webp","url":"dy14t0.webp","parts":[{"name":"dy14t0.webp","height":5652},{"name":"dy14t1.webp","height":5653},{"name":"dy14t2.webp","height":5653}]},{"w":720,"h":3368,"preview":"dy15p.webp","url":"dy15.webp"},{"w":1920,"h":1195,"preview":"dy16p.webp","url":"dy16.webp","thumb":"dy16s.webp"},{"w":3556,"h":2000,"preview":"dy17p.webp","url":"dy17.webp","thumb":"dy17s.webp"},{"w":1200,"h":2000,"preview":"dy18p.webp","url":"dy18.webp"},{"w":740,"h":1505,"preview":"dy19p.webp","url":"dy19.webp"},{"w":750,"h":1631,"preview":"dy20p.webp","url":"dy20.webp"},{"w":1254,"h":1254,"preview":"dy21p.webp","url":"dy21.webp","thumb":"dy21s.webp"},{"w":1500,"h":14469,"preview":"dy22p.webp","url":"dy22.webp"},{"w":658,"h":1119,"preview":"dy23.webp","url":"dy23.webp","thumb":"dy23s.webp"},{"w":7088,"h":4726,"preview":"dy24p.webp","url":"dy24.webp"},{"w":7088,"h":4726,"preview":"dy25p.webp","url":"dy25.webp"},{"w":370,"h":500,"preview":"dy26p.webp","url":"dy26.webp"},{"w":1440,"h":2560,"preview":"dy27p.webp","url":"dy27.webp"},{"w":1440,"h":2560,"preview":"dy28p.webp","url":"dy28.webp"},{"w":1200,"h":1754,"preview":"dy29p.webp","url":"dy29.webp"},{"w":744,"h":1000,"preview":"dy30p.webp","url":"dy30.webp"},{"w":1125,"h":2322,"preview":"dy31p.webp","url":"dy31.webp","motion":"31-web.webp"},{"w":7640,"h":4456,"preview":"dy32p.webp","url":"dy32.webp","thumb":"dy32s.webp"},{"w":5000,"h":2600,"preview":"dy33p.webp","url":"dy33.webp","thumb":"dy33s.webp"},{"w":750,"h":1446,"preview":"dy34p.webp","url":"dy34.webp"},{"w":1440,"h":2560,"preview":"dy35p.webp","url":"dy35.webp"},{"w":800,"h":800,"preview":"dy36p.webp","url":"dy36.webp","thumb":"dy36s.webp"},{"w":2000,"h":1125,"preview":"dy37p.webp","url":"dy37.webp"},{"w":1417,"h":1984,"preview":"dy38p.webp","url":"dy38.webp"},{"w":1920,"h":1080,"preview":"dy39p.webp","url":"dy39.webp","thumb":"dy39s.webp"},{"w":1125,"h":633,"preview":"dy40p.webp","url":"dy40.webp","thumb":"dy40s.webp"},{"w":800,"h":800,"preview":"dy41p.webp","url":"dy41.webp","thumb":"dy41s.webp"},{"w":800,"h":800,"preview":"dy42p.webp","url":"dy42.webp","thumb":"dy42s.webp"},{"w":2237,"h":1334,"preview":"dy43p.webp","url":"dy43.webp"},{"w":740,"h":987,"preview":"dy44p.webp","url":"dy44.webp"},{"w":1200,"h":1600,"preview":"dy45p.webp","url":"dy45.webp"},{"w":658,"h":1170,"preview":"dy46.webp","url":"dy46.webp","thumb":"dy46s.webp"},{"w":750,"h":3338,"preview":"dy47p.webp","url":"dy47.webp"},{"w":750,"h":1430,"preview":"dy48p.webp","url":"dy48.webp"},{"w":4252,"h":6236,"preview":"dy49p.webp","url":"dy49.webp"},{"w":4252,"h":6236,"preview":"dy50p.webp","url":"dy50.webp"},{"w":750,"h":6703,"preview":"dy51p.webp","url":"dy51.webp"},{"w":1500,"h":21047,"preview":"dy52p.webp","url":"dy52t0.webp","parts":[{"name":"dy52t0.webp","height":7015},{"name":"dy52t1.webp","height":7016},{"name":"dy52t2.webp","height":7016}]},{"w":750,"h":29290,"preview":"dy53p.webp","url":"dy53t0.webp","parts":[{"name":"dy53t0.webp","height":7322},{"name":"dy53t1.webp","height":7323},{"name":"dy53t2.webp","height":7322},{"name":"dy53t3.webp","height":7323}]},{"w":1007,"h":21090,"preview":"dy54p.webp","url":"dy54t0.webp","parts":[{"name":"dy54t0.webp","height":7030},{"name":"dy54t1.webp","height":7030},{"name":"dy54t2.webp","height":7030}]},{"w":2528,"h":5946,"preview":"dy55p.webp","url":"dy55.webp"},{"w":1700,"h":2550,"preview":"dy56p.webp","url":"dy56.webp"},{"w":340,"h":638,"preview":"dy57p.webp","url":"dy57.webp"},{"w":936,"h":1664,"preview":"dy58p.webp","url":"dy58.webp"},{"w":1200,"h":2132,"preview":"dy59p.webp","url":"dy59.webp","thumb":"dy59s.webp"},{"w":658,"h":1169,"preview":"dy60.webp","url":"dy60.webp","thumb":"dy60s.webp"},{"w":1280,"h":1890,"preview":"dy61p.webp","url":"dy61.webp"},{"w":800,"h":800,"preview":"dy62p.webp","url":"dy62.webp"},{"w":1200,"h":2132,"preview":"dy63p.webp","url":"dy63.webp","thumb":"dy63s.webp"},{"w":800,"h":800,"preview":"dy64p.webp","url":"dy64.webp"}]
const src=k=>catalog[k]?.url||(typeof k==='string'&&/^\/media\/[a-f0-9-]+$/.test(k)?k:'')
function photo(k,context){
 const m=catalog[k]
 if(!m)return ''
 const alt=esc(data.names[k]||'作品图片')
 const image=(file,h,style='')=>'<img loading="lazy" decoding="async" src="'+esc(file)+'" width="'+m.w+'" height="'+h+'" data-photo="'+esc(k)+'" alt="'+alt+'" '+style+'>'
 if(context==='detail'&&m.parts)return '<div class="long-parts">'+m.parts.map(p=>image(p.name,p.height,'style="display:block;width:100%;height:auto;margin:0;border-radius:0"')).join('')+'</div>'
 const file=context==='home'?(m.thumb||m.preview):m.motion&&!reduced.matches?m.motion:m.preview
 return image(file,m.h)
}
function neighbor(n,offset){let list=groups.flat().filter(i=>data.photos[i].length||editing);return list[(list.indexOf(n)+offset+list.length)%list.length]??n}

function say(msg){$('#notice').textContent=msg;clearTimeout(say.timer);say.timer=setTimeout(()=>$('#notice').textContent='',2600)}
const initialGroups=groups.map(g=>g.slice());let admin=false,chain=Promise.resolve(),savingTimer
function boot(){draw();document.body.classList.add('ready')}
function mark(){undo.push(structuredClone(data));if(undo.length>24)undo.shift()}
function change(fn){mark();fn();save();draw(true)}
function tools(path,i){return '<div class="tools">'+action('swap:'+path+':'+i,'替换图片')+action('remove:'+path+':'+i,'删除')+action('up:'+path+':'+i,'前移')+action('down:'+path+':'+i,'后移')+'</div>'}
function group(path){let [kind,n]=path.split('-');if(kind==='p')return data.photos[n];if(kind==='s')return data.plates[n];if(kind==='wall')return data.wall;return data.extra[path]??=[]}
function blocks(path){let arr=group(path);return '<div class="custom">'+arr.map((k,i)=>'<div class="unit">'+(editing?'<div class="insert">'+action('add:'+path+':'+i,'＋ 在此插图')+action('write:'+path+':'+i,'＋ 文字')+'</div>':'')+(typeof k==='object'?'<p data-t="'+k.key+'">'+esc(data.text[k.key]??'双击输入文字')+'</p>':photo(k,'detail'))+(editing?(typeof k==='object'?'<div class="tools">'+action('remove:'+path+':'+i,'删除文字')+action('up:'+path+':'+i,'前移')+action('down:'+path+':'+i,'后移')+'</div>':tools(path,i)):'')+'</div>').join('')+(editing?'<div class="insert">'+action('add:'+path,'＋ 添加图片')+action('write:'+path,'＋ 添加文字')+'</div>':'')+'</div>'}
function wall(){let items=data.wall.filter(n=>data.photos[n].some(k=>typeof k!=='object'));const mid=Math.ceil(items.length/2);$('.wall').innerHTML=[items.slice(0,mid),items.slice(mid)].filter(a=>a.length).map(a=>'<div class="strip">'+(editing?a:a.concat(a)).map(n=>'<a class="tile" href="#p'+n+'">'+photo(data.photos[n].find(k=>typeof k!=='object'),'home')+'<span>'+esc(data.names[n])+' ↗</span></a>').join('')+'</div>').join('')}
function editable(el,key){if(!el)return;el.dataset.t=key;if(baseText[key]===undefined)baseText[key]=el.innerText;el.innerText=data.text[key]??baseText[key]}
all('nav a,h1,.lead b,.lead p,.lead a,#about small,#about p,#about a,#works>.between small,#works>h2,.entry h3,.entry p,.entry small,#skills>small,#skills h2,.skill b,.skill p,footer>small,footer h2,footer .between small').forEach((el,i)=>{el.dataset.t='static'+i;baseText['static'+i]=el.innerHTML})
// Keep the original editing IDs stable when removing the old descriptions.
const translations=['E-COMMERCE PRODUCT PAGES & INFORMATION DESIGN','BRAND CAMPAIGNS & ENVIRONMENTAL GRAPHICS','BEAUTY & PRODUCT COMMUNICATIONS','PACKAGING & EVENT COLLATERAL']
all('.entry').forEach((entry,i)=>{
 const en=entry.querySelector('small')
 en.dataset.t='english'+i
 entry.querySelector('h3').after(en)
})
$('.wallbar small').textContent='精选作品'
$('#works .between small:last-child').remove()
function draw(keep=false){
groups=data.groups||initialGroups;let y=scrollY,pg=current(),n=+pg.slice(1),detail=pg[0]==='p',home=pg==='home',c=detail?groups.findIndex(a=>a.includes(n)):n
document.body.classList.toggle('editing',editing);$('#studio').hidden=!editing;$('#edit').hidden=editing||!admin
$('main').hidden=!home;$('#inside').hidden=home;$('#inside').innerHTML=''
all('[data-t^="static"]').forEach(el=>{let k=el.dataset.t;el.innerHTML=data.text[k]!=null?esc(data.text[k]).replaceAll('\n','<br>'):baseText[k]})
all('.entry small').forEach((el,i)=>el.textContent=data.text['english'+i]??translations[i])
$('.face').src=src(data.face)||originalFace
all('.added').forEach(e=>e.remove())
wall()
all('.plates').forEach((el,i)=>{el.innerHTML=data.plates[i].map((k,j)=>'<div>'+photo(k,'home')+(editing?'<div class="tools">'+action('swap:s-'+i+':'+j,'替换')+action('remove:s-'+i+':'+j,'删除')+'</div>':'')+'</div>').join('')+(editing?action('add:s-'+i,'＋ 图片'):'')})
if(home){for(let key of ['home','about','works','skills'])$('#'+key).insertAdjacentHTML('afterend','<div class="added">'+blocks(key)+'</div>')
if(editing){$('#home').insertAdjacentHTML('beforeend','<div class="added avatarTools">'+action('face','替换头像')+action('reset','恢复头像')+'</div>');$('.wall').insertAdjacentHTML('beforebegin','<div class="added insert">作品墙 · 点击封面进入作品编辑　'+action('manage','管理作品墙')+'</div>')}}
else{
const title=i=>all('.entry h3')[i].textContent
$('#inside').innerHTML='<header><a href="#'+(detail?'c'+c:'works')+'">← '+(detail?esc(title(c)):'作品目录')+'</a><h2>'+esc(detail?data.names[n]:title(c))+'</h2><div class="tabs">'+cats.map((a,i)=>'<a class="'+(i===c?'current':'')+'" href="#c'+i+'">'+esc(title(i))+'</a>').join('')+'</div></header>'+(detail?'<div class="light detail">'+blocks('p-'+n)+'</div><div class="between end"><a href="#p'+neighbor(n,-1)+'">上一件</a><a href="#c'+c+'">返回分类</a><a href="#p'+neighbor(n,1)+'">下一件</a></div>':'<div class="light gallery">'+groups[c].filter(k=>editing||data.photos[k].length).map(k=>{let i=data.photos[k].findIndex(j=>typeof j!=='object');return '<article class="project"><div class="window" tabindex="0">'+(i>=0?photo(data.photos[k][i]):'暂无图片')+'</div><a class="between" href="#p'+k+'"><span data-t="name'+k+'">'+esc(data.names[k])+'</span><span>'+(editing?'编辑作品':'查看详情')+' ↗</span></a>'+(editing?'<div class="insert">'+action('add:p-'+k,'＋ 添加图片')+(i>=0?action('swap:p-'+k+':'+i,'替换封面')+action('remove:p-'+k+':'+i,'删除封面'):'')+'</div>':'')+'</article>'}).join('')+'</div>'+blocks(pg))}
if(detail)$('#inside h2').dataset.t='name'+n
if(!home&&!detail){$('#inside h2').dataset.t=all('.entry h3')[c].dataset.t;if(editing)$('#inside header').insertAdjacentHTML('beforeend','<div class="insert">'+action('new:'+c,'＋ 新增独立作品')+'</div>')}
all('.window').forEach(v=>{
 const img=v.querySelector('img');if(!img)return
 const key=img.dataset.photo,tag=document.createElement('span')
 tag.className='hint';tag.hidden=true;v.after(tag)
 function update(){
  if(!img.naturalWidth&&!catalog[img.dataset.photo])return
  const mode=data.previewModes?.[key]||'auto'
  const long=mode==='long'||(mode==='auto'&&(img.naturalHeight||catalog[key]?.h)/(img.naturalWidth||catalog[key]?.w)>2.5)
  v.classList.toggle('longPreview',long)
  const h=v.scrollHeight-v.clientHeight
  tag.hidden=!long||h<3
  if(!tag.hidden){const p=Math.round(100*v.scrollTop/h);tag.textContent=p>=100?'已到底部 ↑':p?'阅读 '+p+'%':'长图 · 上下滚动 ↓';tag.style.setProperty('--pct',p+'%')}
 }
 if(editing){
  const label=document.createElement('label');label.className='modePicker'
  label.innerHTML='预览方式 <select><option value="auto">自动识别</option><option value="poster">海报 · 完整展示</option><option value="long">长图 · 滚动阅读</option></select>'
  const select=label.querySelector('select');select.value=data.previewModes?.[key]||'auto'
  select.onchange=()=>{mark();data.previewModes??={};data.previewModes[key]=select.value;v.scrollTop=0;update();save()}
  tag.after(label)
 }
 v.onscroll=update;img.onload=update;update()
})
all('.unit img,.window img').forEach(im=>{im.onclick=()=>openView(im);im.addEventListener('load',progress)})
$('#where').textContent=detail?data.names[n]:home?'首页':cats[c][0]
$('#target').innerHTML=home?['首屏下方','关于我下方','目录下方','能力下方'].map((v,i)=>'<option value="'+['home','about','works','skills'][i]+'">'+v+'</option>').join(''):'<option value="'+(detail?'p-'+n:pg)+'">当前页</option>'
if(keep)scrollTo({top:y,behavior:'instant'});else if(home&&location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));else scrollTo({top:0,behavior:'instant'})
progress()
}
const viewer=$('#viewer'),zone=$('#zone'),full=document.createElement('div')
full.id='full'
zone.replaceChildren(full)
const viewerInfo=$('#ratio')
viewerInfo.style.color='white'
function size(mode){
 const m=viewer.media
 if(!m)return
 const {w,h}=m,prev=full.getBoundingClientRect(),r=zone.getBoundingClientRect()
 const rx=prev.width?(r.left+r.width/2-prev.left)/prev.width:0.5
 const ry=prev.height?(r.top+r.height/2-prev.top)/prev.height:0
 const width=mode==='fit'?Math.min(zone.clientWidth,zone.clientHeight*w/h,w):mode==='width'?Math.min(zone.clientWidth,w):mode==='actual'?w:Math.max(80,Math.min(w*3,prev.width*Number(mode)))
 full.style.width=width+'px'
 zone.scrollLeft=rx*full.clientWidth-zone.clientWidth/2
 zone.scrollTop=ry*full.clientHeight-zone.clientHeight/2
 viewerInfo.textContent=w+' × '+h+'　'+Math.round(width/w*100)+'%'
}
function openView(im){
 const m=catalog[im.dataset.photo]
 if(!m)return
 viewer.media=m
 viewer.showModal()
 full.replaceChildren()
 const parts=m.parts||[{name:m.url,height:m.h}]
 for(let [i,part] of parts.entries()){
  const pic=document.createElement('img')
  pic.draggable=false;pic.alt=im.alt;pic.width=m.w;pic.height=part.height
  pic.style.cssText='display:block;width:100%;height:auto;margin:0;max-width:none;border-radius:0;'
  if(i>0)pic.loading='lazy'
  pic.decoding='async'
  if(!m.parts)pic.style.background='center / contain no-repeat url("'+encodeURI(m.preview)+'")'
  pic.onload=()=>{pic.style.background='none'}
  pic.onerror=()=>{if(pic.isConnected&&viewer.open)viewerInfo.textContent='原图加载失败，请关闭后重试'}
  full.append(pic);pic.src=part.name
 }
 size(m.h/m.w>2.5?'width':'fit');zone.scrollTo(0,0)
}
all('[data-scale]').forEach(b=>b.onclick=()=>size(b.dataset.scale))
zone.onpointerdown=e=>{if(e.pointerType!=='mouse')return;e.preventDefault();zone.setPointerCapture(e.pointerId);let x=zone.scrollLeft,y=zone.scrollTop;zone.onpointermove=v=>{zone.scrollLeft=x+e.clientX-v.clientX;zone.scrollTop=y+e.clientY-v.clientY}}
zone.onlostpointercapture=()=>zone.onpointermove=null
viewer.onclose=()=>{full.replaceChildren();viewer.media=null}
onhashchange=()=>{if(viewer.open)viewer.close();if(document.body.classList.contains('ready'))draw()}
boot()

window.addEventListener('resize',()=>all('.window').forEach(v=>v.onscroll?.()))

// Guide the eye with the existing illustration, without moving focus or clicking.
function installPortfolioMotion(){
 const area=$('#about'), arrow=area.querySelector('.right'), smile=area.querySelector('.gem'), cta=area.querySelector('.pill'),wallEl=$('.wall')
 const effects=[]
 const enabled=()=>!reduced.matches&&!editing&&document.body.classList.contains('ready')
 const clear=()=>{effects.splice(0).forEach(a=>a.cancel());cta.classList.remove('signal')}
 const play=(el,frames,duration,delay=0)=>effects.push(el.animate(frames,{duration,delay,easing:'linear'}))
 function guide(){
  if(!enabled()||!area.offsetWidth)return
  clear()
  const box=area.getBoundingClientRect(),button=cta.getBoundingClientRect(),w=arrow.clientWidth
  const x=button.right-box.left-13-(arrow.getBoundingClientRect().left+arrow.getBoundingClientRect().width/2-box.left)
  const y=button.bottom-box.top-10-(arrow.getBoundingClientRect().top+arrow.getBoundingClientRect().height/2-box.top)
  const s=Math.min(.88,Math.max(36,Math.min(62,w*.46))/w)
  const pose=(dx,dy,angle,scale)=>'translate('+dx+'px,'+dy+'px) rotate('+angle+'deg) scale('+scale+')'
  const home=pose(0,0,22,1),land=pose(x+w*s*.41,y+w*s*.42,-2,s)
  play(arrow,[
   {transform:home,offset:0,easing:'ease-in'},
   {transform:pose(x*.28,y*.18-12,8,.77),offset:.17,easing:'cubic-bezier(.18,.67,.25,1)'},
   {transform:land,offset:.39,easing:'ease-out'},
   {transform:pose(x+w*s*.41,y+w*s*.42,0,s*.84),offset:.44},
   {transform:land,offset:.50},{transform:land,offset:.65,easing:'cubic-bezier(.45,0,.2,1)'},
   {transform:home,offset:1}],2050,120)
  play(cta,[{transform:'scale(1)'},{transform:'scale(.94)',offset:.22},{transform:'scale(1.055)',offset:.55},{transform:'scale(1)'}],460,910)
  play(smile,[{transform:'rotate(-24deg)'},{transform:'rotate(-10deg) translateY(-7px)'},{transform:'rotate(-31deg)'},{transform:'rotate(-24deg)'}],1050,600)
  cta.classList.add('signal')
 }
 let entered=false
 new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio<.08){entered=false;clear()}
  else if(entry.intersectionRatio>=.55&&!entered&&enabled()){entered=true;guide()}
 },{threshold:[0,.08,.55,1]}).observe(area)
 const reset=()=>{entered=false;clear()}
 reduced.addEventListener('change',reset)
 window.addEventListener('resize',reset)
 new MutationObserver(()=>{if(!enabled())reset()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 let frame=0,hot=null
 function release(){
  cancelAnimationFrame(frame)
  if(!hot)return
  hot.classList.remove('tracking');hot=null
 }
 wallEl.addEventListener('pointermove',e=>{
  const tile=e.target.closest('.tile')
  if(!tile||!enabled()||e.pointerType==='touch'){release();return}
  if(hot!==tile){release();hot=tile}
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>{
   const rect=tile.getBoundingClientRect()
   const clamp=n=>Math.max(0,Math.min(1,n))
   const x=clamp((e.clientX-rect.left)/rect.width),y=clamp((e.clientY-rect.top)/rect.height)
   tile.style.setProperty('--rx',(0.5-y)*8+'deg')
   tile.style.setProperty('--ry',(x-0.5)*10+'deg')
   tile.style.setProperty('--px',x*100+'%')
   tile.style.setProperty('--py',y*100+'%')
   tile.classList.add('tracking')
  })
 })
 wallEl.addEventListener('pointerleave',release)
 wallEl.addEventListener('pointerout',e=>{if(hot&&!hot.contains(e.relatedTarget))release()})
 window.addEventListener('hashchange',release)
 wallEl.addEventListener('pointerdown',e=>{
  const tile=e.target.closest('.tile')
  if(tile&&enabled()&&e.pointerType==='touch')tile.animate([{scale:1},{scale:.96},{scale:1}],{duration:260})
 })
}
installPortfolioMotion()
