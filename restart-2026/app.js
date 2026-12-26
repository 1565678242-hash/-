/* RESTART 2026 · vanilla JS · local-first · no external API required */
const $=s=>document.querySelector(s), app=$('#app');
const KEY='restart2026.archive.v1';
const data={
cats:[
{key:'life',name:'生活',question:'你这一年发生了什么？',words:'独处 旅行 相遇 告别 等待 改变 搬迁 新鲜 重复 忙碌 松弛 冒险 探索 停滞 重启 远行 平凡 意外'.split(' ')},
{key:'mood',name:'情绪',question:'这一年感觉怎么样？',words:'开心 焦虑 平静 悲伤 兴奋 迷茫 委屈 愤怒 愉悦 失落 紧张 安心 烦躁 期待 疲惫 孤独 释然 热烈'.split(' ')},
{key:'growth',name:'成长',question:'你觉得自己发生了哪些改变？',words:'勇敢 突破 尝试 坚持 接纳 学习 独立 妥协 放弃 反思 探索 坚定 转变 重建 挑战 选择 释怀 自洽'.split(' ')},
{key:'relation',name:'关系',question:'你和身边人的关系怎么样？',words:'陪伴 疏离 亲密 自由 遗憾 重逢 信任 依赖 理解 分离 心动 告别 靠近 克制 友情 和解 相知'.split(' ')}
],
results:[
{group:'成长与改变',words:'涅槃重生 向内生长 自我突破 破茧成蝶 温柔坚定 全新起点 慢慢苏醒 悄然改变 重拾勇气 重新出发'.split(' ')},
{group:'生活与探索',words:'自由探索 未知旅程 生活冒险家 旷野来信 漫游时刻 不设边界 意外之喜 另一种可能 慢速生活 随心而行'.split(' ')},
{group:'情绪与内心',words:'温柔自愈 情绪漫游 内心秩序 平静力量 与我和解 浪漫余温 柔软坚定 悄悄释怀 静默生长 心有所归'.split(' ')},
{group:'关系与连接',words:'重新靠近 自由边界 真诚连接 学会告别 双向奔赴 独立星球 温暖回响 关系重构 彼此照亮 留白时刻'.split(' ')},
{group:'行动与选择',words:'勇敢试错 主动选择 长期主义 破局时刻 不再等待 自我掌舵 重新掌控 蓄势待发 持续行动 慢慢兑现'.split(' ')}
],
treasures:{
'人':'今年遇见的人|陪伴自己的人|一位老朋友|一位新朋友|曾经喜欢的人|重新联系的人|给过自己帮助的人|想念的人|想感谢的人|一段重要关系',
'事':'一次旅行|一次冒险|一次成功|一次失败|一次勇敢的决定|一次重要的转折|一次特别的相遇|一次离别|一次新的尝试|一次意外的惊喜',
'物':'一件喜欢的衣服|一本书|一张照片|一份礼物|一件纪念品|一件陪伴自己的物品|一款常用的物品|一个特别的小玩意|一件有纪念意义的物品',
'记忆':'最开心的一天|最难忘的一次旅行|最意外的一个瞬间|最想重新体验的一天|最温暖的一段记忆|最想留住的一个画面|一次特别的夜晚|一次久违的重逢|一个没有预料到的瞬间|一段不想忘记的时光',
'情绪':'开心|悲伤|兴奋|愤怒|委屈|焦虑|紧张|平静|失落|满足|期待|心动|感动|释然|快乐|不甘|惊喜|怀念',
'感受':'被理解|被看见|被需要|被珍惜|安全感|归属感|自由感|掌控感|真实感|生命力|充实感|疏离感|存在感|成就感|满足感|松弛感|希望感|确定感'
},
letters:{
'温柔鼓励':'辛苦了，希望下一年的你能对自己好一点。|不用每一步都走得很快，慢慢来就好。|希望你永远不要忘记照顾自己的感受。|愿你拥有面对生活的勇气，也拥有休息的自由。|希望你能够越来越喜欢现在的自己。|别着急，你已经走了很远。|希望往后的日子，多一点温柔，少一点为难。|请继续相信，生活还有很多值得期待的事情。',
'成长与改变':'希望下一年的我，能够更加坚定自己的选择。|不要害怕改变，新的生活也许正在等你。|希望你能成为自己真正想成为的人。|愿你有重新开始的勇气，也有坚持下去的力量。|不要再被过去的自己定义。|希望你能够完成那些曾经不敢想象的事情。|继续探索，继续尝试，继续寻找自己的答案。|愿每一次选择，都能让你更靠近自己。',
'自由与生活':'希望下一年的我，拥有更多选择的自由。|去看看更大的世界吧。|希望有一天，可以按照自己喜欢的方式生活。|愿你有独属于自己的空间，也有随时出发的勇气。|不要为了迎合所有人而忘记自己。|希望下一年，能有更多真正属于自己的时间。|愿你拥有喜欢的生活，而不只是别人眼中的好生活。|去做那些真正让你开心的事情。',
'关于关系':'希望你依然拥有爱人的勇气。|愿你遇见真诚的人，也成为真诚的人。|希望重要的人都能平安健康。|不必强求每一段关系都有结局。|愿你被理解、被珍惜，也能够好好爱自己。|希望下一年，能拥有更多真诚的相遇。|愿你既有独处的能力，也有拥抱别人的勇气。|请珍惜那些真正愿意留下来的人。',
'现实与期待':'希望下一年，银行卡余额能够越来越好看。|希望努力的事情都能慢慢有结果。|愿工作顺利，生活顺心，钱包鼓鼓。|希望能完成今年没有完成的计划。|下一年，想去更多地方，见更多的人。|希望所有等待都有回应。|愿生活有惊喜，努力有回报。|希望一切都在往好的方向发展。',
'幽默与轻松':'明年一定要比今年有钱。|希望下一年少加班，多赚钱。|请记住，你的快乐比工作重要。|希望明年的自己不要再拖延了。|愿我的烦恼少一点，余额多一点。|下一年请继续保持可爱。|希望明年能少一点意外支出。|祝自己好运，其他的以后再说。'
}
};
const seasonInfo=[
{name:'春',en:'SPRING',colors:['#b9d9ed','#a9b6d9','#b6a5c8','#e5b8ca','#efc2ad'],names:['冰川蓝','雾蓝紫','灰紫','樱花粉','蜜桃粉']},
{name:'夏',en:'SUMMER',colors:['#a8d9ce','#9ccfd8','#b7d9a9','#e8df9c','#edb18e'],names:['薄荷绿','湖水蓝','蜜瓜绿','奶油黄','暖橘']},
{name:'秋',en:'AUTUMN',colors:['#a9b6c4','#b7a4b5','#c8a7a0','#c59a70','#b86f52'],names:['灰蓝','烟紫','灰粉棕','焦糖棕','枫叶橘']},
{name:'冬',en:'WINTER',colors:['#c5d2dc','#a8bed8','#a9a1c6','#a95f83','#823f50'],names:['冰灰','冷蓝','霜紫','莓果红','酒红']}
];
const state=load()||{step:0,nickname:'',avatar:'✦',selected:{life:[],mood:[],growth:[],relation:[]},keywords:[],keywordReveal:false,seasons:[50,50,50,50],treasures:[],letter:'',letterCustom:'',treasureTab:'人'};
if(typeof state.keywordReveal!=='boolean')state.keywordReveal=false;
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(s){let n=document.createElement('div');n.className='toast';n.textContent=s;document.body.append(n);setTimeout(()=>n.remove(),2100)}
function progress(n){return '<div class="progress">'+Array.from({length:7},(_,i)=>'<i class="'+(i<n?'done':'')+'"></i>').join('')+'</div>'}
function head(k,t,p){return progress(k)+'<div class="section-head"><div class="eyebrow">RESTART / 2026 · '+String(k).padStart(2,'0')+' — 07</div><h1>'+t+'</h1><p>'+p+'</p></div>'}
function go(step){state.step=step;save();render();window.scrollTo({top:0,behavior:'smooth'})}
function render(){
let html='';
if(state.step===0)html='<section class=\"screen hero\"><div class=\"hero-orbit\"></div><div class=\"eyebrow\">YOUR YEAR. YOUR STORY. YOUR NEXT CHAPTER.</div><h1 class=\"display\">RESTART<br><em>重启 2026</em></h1><p class=\"subtitle\">「这一年，你留下了什么？」</p><p class=\"copy\">2026 年即将成为过去。在翻开下一年的篇章前，不如让我们重新打开这一年。看看那些曾经发生的事情，那些没有被记录的瞬间，还有那个一路走到这里的自己。</p><p class=\"hero-mark\">PERSONAL YEAR ARCHIVE　/　NO. 2026</p><div class=\"btn-row\"><button class=\"btn primary\" data-go=\"1\">RESTART｜重启 2026 ↗</button></div></section>';
if(state.step===1)html=head(1,'WELCOME BACK','「在正式开始之前，先确认一下这份档案属于谁。」')+`<section class="panel center"><div class="avatar">${esc(state.avatar||'✦')}</div><div class="panel-title">IDENTITY / 档案持有人</div><p class="copy" style="margin:0 auto 18px">「欢迎回来，${esc(state.nickname||'旅人')}。」</p><input id="nickname" class="name-input" maxlength="18" placeholder="输入你的昵称" value="${esc(state.nickname)}"><p class="hint">网页体验暂不读取小红书账号信息。你可以在这里填写昵称；进入小红书正式小程序后，再接入平台授权。</p></section><div class="btn-row"><button class="btn ghost" data-go="0">← 返回</button><button class="btn primary" id="identityNext">开始 →</button></div>`;
if(state.step===2){html=head(2,'YOUR KEYWORDS','「用这些词汇，重新组成你的 2026。」<br>如果要用一些词语记录这一年，你会选择什么？这一年你可能有过意外的相遇，也可能有过漫长的等待。有些事情让你变得勇敢，有些事情让你学会放下。<br>从下面四个维度，挑选最符合你的 2026 关键词吧。')+'<p class=\"hint\">每个类别可选择 1～3 个关键词，挑选最能代表你这一年的词语即可。</p>';
data.cats.forEach(c=>{html+='<section class=\"panel category\"><h3>'+c.name+'</h3><p>'+c.question+'　<span class=\"tiny\">'+(state.selected[c.key].length)+'/3</span></p><div class=\"choice-grid\">'+c.words.map(w=>'<button class=\"chip '+(state.selected[c.key].includes(w)?'selected':'')+'\" data-word=\"'+esc(w)+'\" data-cat=\"'+c.key+'\">'+w+'</button>').join('')+'</div></section>'});
html+='<div class=\"btn-row\"><button class=\"btn ghost\" data-go=\"1\">← 返回</button><button class=\"btn primary\" id=\"keywordNext\" '+(data.cats.every(c=>state.selected[c.key].length>0)?'':'disabled')+'>生成我的年度关键词 →</button></div>'}
if(state.step===3)html=head(3,'YOUR KEYWORDS',state.keywordReveal?'你的 2026 年度关键词，已经生成。<br>这是从你选择的词语中，整理出的年度注脚。':'正在整理你的 2026……<br>正在分析你的年度轨迹……<br>你的专属关键词即将生成……')+'<div class=\\\"slot-machine\\\">'+[0,1,2].map((n)=>'<div class=\\\"slot '+(state.keywordReveal?'revealed':'')+'\\\" id=\\\"slot'+n+'\\\"><div><small>KEYWORD / 0'+(n+1)+'</small>'+(state.keywordReveal?esc(state.keywords[n]||''):'✦')+'</div></div>').join('')+'</div><p class=\\\"center hint\\\" id=\\\"slotHint\\\">'+(state.keywordReveal?'这三个词，组成了你的年度关键词。':'正在读取你的年度关键词……')+'</p><div class=\\\"btn-row center\\\"><button class=\\\"btn primary\\\" id=\\\"slotFinish\\\" '+(state.keywordReveal?'':'disabled')+'>'+(state.keywordReveal?'继续下一步 →':'查看我的关键词 →')+'</button></div>';
if(state.step===4){html=head(4,'YOUR FOUR SEASONS','「如果 2026 是一组颜色，你会如何调配它？」<br>一年有四季，四季也有不同的色彩。有些季节像雾，有些季节像阳光。如果让你为今年的四个季节分别挑选一种颜色，你会如何选择？');
seasonInfo.forEach((s,i)=>{let v=state.seasons[i],idx=Math.min(4,Math.floor(v/20));html+='<section class=\"panel season\"><div class=\"season-top\"><div class=\"season-name\">'+s.name+'季 <small>'+s.en+'</small></div><div class=\"swatch\" id=\"swatch'+i+'\" style=\"background:'+colorAt(i,v)+'\"></div></div><p class=\"season-desc\">'+['春天的颜色，想象一次新的开始。','夏天的颜色，记录生活的温度。','秋天的颜色，收藏变化与沉淀。','冬天的颜色，留住安静与力量。'][i]+'</p><input class=\"range\" type=\"range\" min=\"0\" max=\"100\" value=\"'+v+'\" data-season=\"'+i+'\" id=\"range'+i+'\"><div class=\"range-labels\"><span>冷调 0%</span><span id=\"rangeText'+i+'\">'+v+'% / '+s.names[idx]+'</span><span>暖调 100%</span></div></section>'});
html+='<div class=\"btn-row\"><button class=\"btn ghost\" data-go=\"3\">← 返回</button><button class=\"btn primary\" data-go=\"5\">封存四季色谱 →</button></div>'}
if(state.step===5){html=head(5,'YOUR TREASURES','「在 2026 年末，如果你只能带走三样东西到 2027 年，你会带走什么？」<br>时间不会为任何人停留。有些东西值得留下，有些东西或许应该交还给过去。假如现在有一个盒子可以带走 2026 年的记忆，你最想把什么放进去？')+'<div class=\"panel\"><div class=\"panel-title\">YOUR MEMORY BOX / 已收藏 '+state.treasures.length+'/3</div><div class=\"treasure-box\"><div class=\"selected-list\">'+(state.treasures.length?state.treasures.map(x=>'<span>'+esc(x)+'</span>').join(''):'你的收藏会出现在这里……')+'</div></div><div class=\"tabs\">'+Object.keys(data.treasures).map(t=>'<button class=\"tab '+(state.treasureTab===t?'active':'')+'\" data-tab=\"'+t+'\">'+t+'</button>').join('')+'</div><div class=\"choice-grid\">'+data.treasures[state.treasureTab].split('|').map(w=>'<button class=\"chip '+(state.treasures.includes(w)?'selected':'')+'\" data-treasure=\"'+esc(w)+'\">'+w+'</button>').join('')+'</div><p class=\"hint\">六个类别可以自由选择，所有类别合计最多选择三项。可以只选择一项、两项或三项。</p></div><div class=\"btn-row\"><button class=\"btn ghost\" data-go=\"4\">← 返回</button><button class=\"btn primary\" id=\"treasureNext\" '+(!state.treasures.length?'disabled':'')+'>装入我的年度收藏 →</button></div>'}
if(state.step===6){html=head(6,'A LETTER TO 2027','「如果能留一句话给 2027 年的自己，你想说什么？」<br>这一年的故事快要结束了。或许还有遗憾，或许还有很多事情没有完成。但下一年仍然会有新的故事。现在，给未来的自己留下一句话吧。');
Object.entries(data.letters).forEach(([cat,lines])=>{html+='<section class=\"panel\"><div class=\"panel-title\">'+cat+'</div>'+lines.split('|').map(line=>'<div class=\"quote-card '+(state.letter===line?'active':'')+'\" data-letter=\"'+esc(line)+'\">'+line+'</div>').join('')+'</section>'});
html+='<section class=\"panel\"><div class=\"panel-title\">WRITE YOUR OWN / 写下自己的话</div><textarea id=\"customLetter\" class=\"name-input\" maxlength=\"180\" placeholder=\"也可以写一句只属于你的话……\">'+esc(state.letterCustom)+'</textarea><p class=\"hint\">最多 180 字。选择自定义内容后，将以你的原文收录进报告。</p></section><div class=\"btn-row\"><button class=\"btn ghost\" data-go=\"5\">← 返回</button><button class=\"btn primary\" id=\"sealLetter\" '+(!(state.letter||state.letterCustom.trim())?'disabled':'')+'>封存这封信 →</button></div>'}
if(state.step===7)html=head(7,'YOUR 2026 REPORT','「你的 2026，已经整理完毕。」<br>这一年的故事有了新的注脚。现在，看看你亲手描绘的 2026。')+'<div class=\"center panel\"><p class=\"copy\" style=\"margin:auto\">正在整理年度档案……<br>正在排列你的年度关键词……<br>正在绘制四季色谱……<br>正在收藏这一年的记忆……<br>正在写下最后的年度注脚……</p></div><div class=\"btn-row\"><button class=\"btn primary\" id=\"buildReport\">生成我的年度报告 ↗</button></div>';
if(state.step===8)html=reportHTML();
app.innerHTML='<div class="screen">'+html+'</div>';bind();if(state.step===3&&!state.keywordReveal)runSlots();
}
function colorAt(i,v){let s=seasonInfo[i],x=v/25,lo=Math.floor(x),hi=Math.min(4,lo+1),t=x-lo;return mix(s.colors[lo],s.colors[hi],t)}
function mix(a,b,t){let A=a.match(/[\da-f]{2}/gi).map(x=>parseInt(x,16)),B=b.match(/[\da-f]{2}/gi).map(x=>parseInt(x,16));return '#'+A.map((x,i)=>Math.round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('')}
function colorName(i,v){return seasonInfo[i].names[Math.min(4,Math.floor(v/20))]}
function analyze(){
const tags={独处:['内省','独立'],旅行:['探索','自由'],相遇:['连接','变化'],告别:['释怀','变化'],等待:['沉淀','期待'],改变:['变化','行动'],搬迁:['变化','探索'],新鲜:['探索','期待'],重复:['稳定','沉淀'],忙碌:['行动','压力'],松弛:['平衡','自由'],冒险:['探索','勇气'],探索:['探索','行动'],停滞:['沉淀','内省'],重启:['变化','勇气'],远行:['探索','自由'],平凡:['稳定','平衡'],意外:['变化','惊喜'],开心:['积极','连接'],焦虑:['压力','内省'],平静:['平衡','内省'],悲伤:['释怀','压力'],兴奋:['积极','行动'],迷茫:['探索','内省'],委屈:['压力','关系'],愤怒:['压力','边界'],愉悦:['积极','平衡'],失落:['释怀','关系'],紧张:['压力','行动'],安心:['平衡','关系'],烦躁:['压力','边界'],期待:['积极','未来'],疲惫:['沉淀','压力'],孤独:['内省','独立'],释然:['释怀','平衡'],热烈:['积极','行动'],勇敢:['勇气','行动'],突破:['勇气','变化'],尝试:['行动','探索'],坚持:['行动','稳定'],接纳:['释怀','内省'],学习:['行动','成长'],独立:['独立','边界'],妥协:['关系','平衡'],放弃:['释怀','选择'],反思:['内省','成长'],坚定:['勇气','稳定'],转变:['变化','成长'],重建:['变化','行动'],挑战:['勇气','行动'],选择:['选择','独立'],自洽:['平衡','内省'],陪伴:['关系','连接'],疏离:['边界','独立'],亲密:['关系','连接'],自由:['自由','边界'],遗憾:['释怀','关系'],重逢:['关系','变化'],信任:['关系','连接'],依赖:['关系','安全'],理解:['关系','连接'],分离:['边界','释怀'],心动:['关系','积极'],靠近:['关系','勇气'],克制:['边界','内省'],友情:['关系','连接'],和解:['释怀','关系'],相知:['关系','连接']};
let score={};Object.values(state.selected).flat().forEach(w=>(tags[w]||['平衡']).forEach(t=>score[t]=(score[t]||0)+1));
let chosen=Object.entries(score).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
let groups=chosen.map(t=>({内省:2,独立:4,探索:1,自由:1,连接:3,变化:0,行动:4,压力:2,释怀:2,平衡:2,稳定:0,积极:2,勇气:0,边界:3,成长:0,选择:4,未来:1,惊喜:1,关系:3,安全:3}[t]??2));
let picked=[],used=new Set();
for(let g of groups){let words=data.results[g].words.filter(w=>!used.has(w));if(words.length){let idx=(state.nickname.length+picked.length*3+Object.values(state.selected).flat().length)%words.length;let w=words[idx];picked.push(w);used.add(w)}if(picked.length===3)break}
for(let group of data.results)for(let w of group.words){if(picked.length===3)break;if(!picked.includes(w)&&!Object.values(state.selected).flat().includes(w))picked.push(w)}
return picked.slice(0,3)}
function reportHTML(){
let seasons=seasonInfo.map((s,i)=>'<div style="background:'+colorAt(i,state.seasons[i])+'">'+s.name+'季</div>').join('');
let avg=state.seasons.reduce((a,b)=>a+b,0)/4,trend=state.seasons[1]>state.seasons[0]+20?'逐渐升温':state.seasons[1]<state.seasons[0]-20?'慢慢沉静':'保持着自己的节奏';
let treasureText=state.treasures.map(t=>'<div>✧　'+esc(t)+'</div>').join('');
let summary='你的 2026，像一段'+trend+'的旅程。'+(state.nickname?state.nickname+'，':'')+'你把「'+state.keywords.join('、')+'」写进这一年的注脚，也为四季留下了不同的颜色。你决定带走的，是'+state.treasures.join('、')+'。愿这封写给未来的信，陪你走进新的篇章。';
return '<div class=\"report\" id=\"reportCard\"><div class=\"report-cover\"><div class=\"avatar\">'+esc(state.avatar||'✦')+'</div><div class=\"tiny\">PERSONAL YEAR ARCHIVE</div><h2>RESTART 2026</h2><p>'+esc(state.nickname||'我的')+' 的年度回响</p><div class=\"eyebrow\">YOUR YEAR. YOUR STORY.</div></div><div class=\"report-block\"><h3>01 / YOUR KEYWORDS · 年度关键词</h3><div class=\"keyword-result\">'+state.keywords.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div><p>这一年，你在变化中寻找方向，也在一次次选择里，慢慢靠近真实的自己。</p></div><div class=\"report-block\"><h3>02 / FOUR SEASONS · 四季色谱</h3><div class=\"season-result\">'+seasons+'</div>'+seasonInfo.map((s,i)=>'<p>'+s.en+' / '+s.name+'季　'+state.seasons[i]+'% 暖调 · '+colorName(i,state.seasons[i])+'</p>').join('')+'<p>四季整体温度：'+Math.round(avg)+'% 暖调。你的这一年，'+trend+'。</p></div><div class=\"report-block\"><h3>03 / YOUR TREASURES · 年度珍藏</h3><div class=\"treasure-report\">'+treasureText+'</div></div><div class=\"report-block\"><h3>04 / A LETTER TO 2027 · 年度寄语</h3><p class=\"letter\">“'+esc(state.letterCustom.trim()||state.letter)+'”</p></div><div class=\"report-block\"><h3>05 / YEAR IN REVIEW · 年度总结</h3><p class=\"summary\">'+esc(summary)+'</p><p class=\"hint\">WELCOME TO 2027 / 开启你的新篇章</p></div></div><div class=\"report-actions\"><button class=\"btn primary\" id=\"saveImage\">保存年度报告图片</button><button class=\"btn\" id=\"shareXhs\">准备小红书分享文案</button></div><div class=\"btn-row\"><button class=\"btn ghost\" data-go=\"2\">重新整理关键词</button><button class=\"btn ghost\" data-go=\"0\">回到首页</button></div><p class=\"hint\">当前为网页版本。小红书账号授权与官方发笔记组件需在小红书正式小程序环境中接入；此网页不会伪造平台授权或发布成功状态。</p>'}
function bind(){
app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
let ni=$('#nickname');if(ni)$('#identityNext').onclick=()=>{state.nickname=ni.value.trim()||'旅人';go(2)};
app.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{let a=state.selected[b.dataset.cat],w=b.dataset.word;if(a.includes(w))state.selected[b.dataset.cat]=a.filter(x=>x!==w);else if(a.length<3)a.push(w);else return toast('每个类别最多选择 3 个词语');save();render()});
let kn=$('#keywordNext');if(kn)kn.onclick=()=>{state.keywords=analyze();state.keywordReveal=false;go(3)};
let sf=$('#slotFinish');if(sf)sf.onclick=()=>{if(!state.keywordReveal){state.keywordReveal=true;save();render()}else go(4)};
app.querySelectorAll('[data-season]').forEach(r=>r.oninput=()=>{let i=+r.dataset.season;state.seasons[i]=+r.value;$('#swatch'+i).style.background=colorAt(i,+r.value);$('#rangeText'+i).textContent=r.value+'% / '+colorName(i,+r.value);save()});
app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{state.treasureTab=b.dataset.tab;save();render()});
app.querySelectorAll('[data-treasure]').forEach(b=>b.onclick=()=>{let w=b.dataset.treasure;if(state.treasures.includes(w))state.treasures=state.treasures.filter(x=>x!==w);else if(state.treasures.length<3)state.treasures.push(w);else return toast('年度收藏最多只能带走三样');save();render()});
let tn=$('#treasureNext');if(tn)tn.onclick=()=>go(6);
app.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{state.letter=b.dataset.letter;state.letterCustom='';save();render()});
let ta=$('#customLetter');if(ta)ta.oninput=()=>{state.letterCustom=ta.value;save();$('#sealLetter').disabled=!(state.letter||ta.value.trim())};
let sl=$('#sealLetter');if(sl)sl.onclick=()=>go(7);
let br=$('#buildReport');if(br)br.onclick=()=>{go(8);save()};
let si=$('#saveImage');if(si)si.onclick=saveReportImage;
let sx=$('#shareXhs');if(sx)sx.onclick=()=>{let txt='重新打开自己的 2026，发现这一年我原来留下了这么多东西。\n三个年度关键词：'+state.keywords.join('、')+'\n四季色谱，还有那些决定带去下一年的收藏。\n你的 2026，是什么颜色？';if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt).then(()=>toast('分享文案已复制，可以粘贴到小红书')).catch(()=>prompt('复制这段分享文案',txt));else prompt('复制这段分享文案',txt)};
}
function runSlots(){if(state.step!==3||state.keywordReveal)return;let button=$('#slotFinish');if(!button)return;let started=Date.now();let timers=[];for(let i=0;i<3;i++){let el=$('#slot'+i),n=0;if(!el)continue;let timer=setInterval(()=>{if(state.step!==3||state.keywordReveal){clearInterval(timer);return}el.innerHTML='<div><small>KEYWORD / 0'+(i+1)+'</small>'+data.results[(i+n)%5].words[n%10]+'</div>';n++},90);timers.push(timer)}let finish=setTimeout(()=>{timers.forEach(clearInterval);if(state.step!==3||state.keywordReveal)return;for(let i=0;i<3;i++){let el=$('#slot'+i);if(el)el.innerHTML='<div><small>KEYWORD / 0'+(i+1)+'</small>✦</div>'}let hint=$('#slotHint'),btn=$('#slotFinish');if(hint)hint.textContent='分析完成。点击下方按钮，揭晓你的年度关键词。';if(btn)btn.disabled=false},1800);}
function saveReportImage(){
const el=$('#reportCard');if(!el)return;
const w=900,scale=2,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');let h=Math.ceil(el.scrollHeight*w/el.clientWidth);canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale);ctx.fillStyle='#0c1530';ctx.fillRect(0,0,w,h);ctx.fillStyle='#8eeaff';ctx.font='20px monospace';ctx.fillText('RESTART 2026',44,52);ctx.fillStyle='#f3f2ec';ctx.font='28px sans-serif';ctx.fillText((state.nickname||'我的')+' 的年度回响',44,105);ctx.strokeStyle='#536887';ctx.beginPath();ctx.moveTo(44,130);ctx.lineTo(w-44,130);ctx.stroke();let y=180;const sections=[['01 / YOUR KEYWORDS',state.keywords.join('　·　')],['02 / FOUR SEASONS',seasonInfo.map((s,i)=>s.name+'季 '+colorName(i,state.seasons[i])+' / '+state.seasons[i]+'% 暖调').join('\n')],['03 / YOUR TREASURES',state.treasures.join('、')],['04 / A LETTER TO 2027',state.letterCustom.trim()||state.letter],['05 / YEAR IN REVIEW','你的 2026，像一段旅程。愿你把珍贵的记忆带去下一年，继续探索属于自己的生活。'],['WELCOME TO 2027','开启你的新篇章']];sections.forEach((s,i)=>{ctx.fillStyle='#8eeaff';ctx.font='16px monospace';ctx.fillText(s[0],44,y);y+=38;ctx.fillStyle='#eee9dc';ctx.font='24px sans-serif';let words=s[1]||'—',lines=wrapCanvas(ctx,words,790);lines.forEach(line=>{ctx.fillText(line,44,y);y+=38});y+=30;ctx.strokeStyle='#304263';ctx.beginPath();ctx.moveTo(44,y-10);ctx.lineTo(w-44,y-10);ctx.stroke()});let a=document.createElement('a');a.download='RESTART-2026-'+(state.nickname||'report')+'.png';a.href=canvas.toDataURL('image/png');a.click();toast('年度报告图片已生成')}
function wrapCanvas(ctx,text,max){let out=[],line='';for(let ch of text){if(ch==='\n'){out.push(line);line='';continue}if(ctx.measureText(line+ch).width>max&&line){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out}
$('#soundToggle').onclick=()=>toast('本版本为静音体验，无需加载外部音频');
render();