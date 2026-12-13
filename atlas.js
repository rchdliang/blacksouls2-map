'use strict';
const {places,roads,sheets,plans,senRules,senBands,mechanisms,npcs,trails}=atlasData;
const npcSitesByScene=new Map();
for(const [personId,person] of npcs.entries())for(const [siteId,site] of person.sites.entries()){
  if(!npcSitesByScene.has(site.scene))npcSitesByScene.set(site.scene,[]);
  npcSitesByScene.get(site.scene).push({personId,siteId,site});
}
const $=id=>document.getElementById(id);
const nameOf=id=>places[id]?.name||plans[id]?.n||String(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kindNames={walk:'步行',gate:'门与机关',one:'单向',lift:'升降机',ride:'乘船',ring:'须戴戒指',safe:'可直接跳',event:'特殊通路',fire:'篝火传送'};
const alias={38:'孢子之森 孢子森林',53:'兔子洞篝火 红门',156:'无尽茶会 茶会',24:'时钟塔 钟楼 病态时钟塔',5:'路德维希市区 市街西区 鲁特维奇',6:'迷雾公园 柴郡猫戒指',9:'牛津大学',82:'无限食物 胃袋 食道 食殖器官 肠内 南瓜',304:'雪国 DLC3',130:'坦尼尔大桥',58:'道奇森大桥',347:'白城',350:'琳达梅尔 黑骑士',357:'格尔达 凯伊 雪人',359:'卡纳奇 暗门',27:'假海龟餐厅',159:'透明道路',34:'里彭大教堂 书架',561:'落差 下水道底部',37:'血池 瀑布',370:'血瀑布',151:'废弃娼馆',14:'幽灵船'};
const guideAliases={5:'路德希维市街',8:'路德希维市街上层',11:'船之牧场',24:'病态的计时塔',25:'比邻斯门鱼市场',30:'图宰场',35:'心脏的庭院',47:'烟熏之森',101:'梦之图书馆',125:'海象的居所',304:'秘密的雪原'};
for(const [id,n] of Object.entries(guideAliases))alias[id]=[alias[id],n].filter(Boolean).join(' ');
let sheet=0,selected=5,mode='place',start=5,end=25,route=[],activeLeg=0,zoom=1,center=[470,300],drag=null;
let sen=100,metDorothy=false;
const descendingSenBands=Object.keys(senBands).map(Number).reverse();
function currentSenBand(){return descendingSenBands.find(min=>sen>=min)??0;}
let roomList=[],roomIndex=0,localHint='',roomTarget=null,features=[],chosen=-1,chosenPoint=null,roomOwner=null;
let doorVisit=null,viewHistory=[],guidedCells={};
let mainSurface='world',sceneDetails=false;
let manualCamera=null,showMarkers=true,labelHits=[];
const icons={
town:'<path d="M4 34h39M7 33V21l6-8 6 8v12m-7-10v4m4 1v5m4 0V16l7-10 8 10v17m-13-16h11m-9 4v4m5-4v4m-6 8v-5h5v5m8 0V23l4-6 4 6v10M10 19l3-4m12-2 2-4"/>',
castle:'<path d="M3 35h41M6 34V15l3 1 1-4 3 2 2-4 2 2v20m1-11 5-1 5 1v12m0-1V13l3 2 2-5 2 3 3-2v23M6 21l11-3m12 1 9-2M20 34v-5a3 3 0 0 1 6 0v5m-16-9v4m22-8v5M7 12l4-7 6 4m13 0 4-6 4 4"/>',
college:'<path d="M4 35h40M7 31h34M6 19l18-12 18 12ZM10 20v10m5-10v10m6-10v10m6-10v10m6-10v10m5-10v10M9 17h30m-18-3h6"/>',
church:'<path d="M3 35h39M7 34V19l5-5 5 5v15m0-1V15l7-13 7 13v18m0 0V19l5-5 4 5v15M21 34v-7q3-6 6 0v7m-5-16q2-4 4 0v3h-4ZM10 21v5m26-5v5M24 3V0"/>',
cross:'<path d="M5 35h37M8 34V16l7-1V9l9-5 10 5v6l6 1v18M17 34V22h14v12M22 11v8m-4-4h8m-16 6v6m25-6v6m-14 1h5"/>',
gate:'<path d="M5 35h37M9 34V20a14 14 0 0 1 28 0v14m-23 0V20a9 9 0 0 1 18 0v14M10 17l5 1m-4-7 4 3m4-8 2 5m7-6-1 6m8 0-4 4m0 6 5-1M8 27h5m19 0h5"/>',
stairs:'<path d="M3 34h40M6 32h9v-6h7v-6h7v-6h7V7h7M7 28l7-5m1-1 6-5m4-2 7-5M29 31l12-9m-6 11 7-5"/>',
tree:'<path d="M3 35q18-4 39 0M7 30l6-7H9l7-9-2 1 5-9 4 10h-3l6 8h-4l5 5-9 1v5m9-5 5-7h-3l5-8 5 8h-3l5 7h-8v4M4 30l4-6-1 1 3-7 2 5"/>',
rabbit:'<path d="M3 35q9-2 19 0t21 0M9 33q-4-10 5-15 5-2 10 2l3-6q-4-10-2-13 4-1 7 10 2-9 5-9 2 1-1 11 5 4 5 8l-6 3-3 8 4 1-1 2H15l4-3q-1-6 5-8M10 25q-5-4-6 1t5 4"/><circle cx="35" cy="18" r="1.1" fill="currentColor"/>',
bridge:'<path d="M3 34q8-2 14 0t12 0 13 0M4 29l1-12h4v2l28-4v-3h4v15l-4 1v-4q-4-7-8 1v4l-5 1v-4q-4-6-7 1v4l-5 1v-4q-3-4-4 1Zm4-7 29-4M7 16v-4m32-1V7"/>',
grave:'<path d="M3 35q13-3 38-1M8 32l-1-12q4-6 8-1l1 12m-6-9 3-1M19 31V13q0-8 7-8 8 0 8 8v19m-15-3h15m-8-17v11m-5-7h10m5 13 2-11q3-4 5 0l-1 11"/>',
flower:'<path d="M22 35q5-12 3-21m0 13q-8-1-11-8 9-2 11 8Zm1-2q5-8 13-7-3 7-13 7ZM18 9q-3-7 4-6 1-5 5-2 7-1 6 6 5 5-2 9-1 6-7 3-6 2-7-4-5-3 1-6Z"/><circle cx="25" cy="10" r="4"/>',
crown:'<path d="m5 13 10 9 7-16 8 15 10-10-5 20H11Zm6 21h24m-23-7 22-1"/><circle cx="22" cy="4" r="2"/>',
house:'<path d="M4 35h39M7 21l16-13 17 13-2 1-15-10L9 23Zm5 0v13m24-13v13m-16 0V23h7v11m3-22V7h5v9m-19 9v4m16-4v4"/>',
tower:'<path d="M7 35h31M14 34l2-23h14l3 23m-19-23 9-10 9 10Zm2 7h14m-14 9h15m-10 7v-4h5v4"/><circle cx="23" cy="20" r="4"/><path d="M23 17v3l3 1"/>',
cup:'<path d="M6 17q0 15 13 15t13-15Zm26 1q13-3 8 6-3 4-10 3M5 34q15 4 31 0M12 12q-5-4 1-8m7 8q-3-5 2-10m6 10q-3-2 1-6"/>',
moon:'<path d="M30 4a16 16 0 1 0 9 24A15 15 0 0 1 30 4ZM36 7v6m-3-3h6M8 8v4m-2-2h4"/>',
bird:'<path d="M5 30q10-1 17-13l-4-8 11 4 7-4 1 6 6 3-7 2q-3 10-17 11L8 34l4-5m10-7 8-5m-9 15-1 4m6-5-1 4"/>',
drop:'<path d="M6 34q8-3 16 0t18-1M23 2q-3 8-9 16-7 11 2 15m9-26q2 5 7 13 4 8-2 11m-13-9q-2 5 1 7"/>',
mushroom:'<path d="M3 35h40M6 23Q11 7 21 8q12 0 16 12-12 6-31 3Zm12 1-2 10m10-11 3 11M11 23l5-4m6 3 1-5m7 4-2-4M31 28q5-9 11-1l-11 1Zm5 0 1 6"/>',
train:'<path d="M5 31h36M7 25h25v-9h-7V7h-8v12H9v-6H6v8m19-9h7l7 7v7h-7M4 36l38-2"/><circle cx="13" cy="28" r="3"/><circle cx="27" cy="28" r="3"/>',
book:'<path d="M3 9q10-4 19 2 10-8 20-5l-1 25q-9-2-19 4-8-5-18-3Zm19 2v23M7 13q6-2 11 2m-10 4 10 2m9-8 10-3m-10 9 10-3"/>',
fish:'<path d="M7 24q11-18 27-8l8-5-3 10 3 8-9-4Q18 37 7 24Zm18-10 2-6-10 6m8 15-6 4-2-4m-1-11q4 4 1 10"/><circle cx="12" cy="22" r="1"/>',
wave:'<path d="M3 27q5-12 13-11-4 7 2 8 6-1 8-8 5-9 11-8-4 7-1 10l6 2M3 33q5-4 10-1t11-1 12 0l6-2"/>',
shell:'<path d="M19 33Q1 25 4 17l4-4q-2-6 5-7 3-6 9-3 5-5 10 0 6-2 8 7 7 4 0 12L26 33Zm2-2L8 13m15 17L14 7m11 23L22 3m4 26 6-25m-3 25L40 11M18 35h11"/>',
ship:'<path d="m3 27 37-3-9 9-20 1Zm20-3V2l-9 17h7m5-14 9 16-9-1ZM3 37q8-3 15-1t14-1 10 0"/>',
snow:'<path d="M22 3v31M8 10l28 17M8 27l28-17M17 5l5 5 5-5m-10 27 5-5 5 5M8 16l6-2-1-6m23 13-6 1v8M7 21l7 1-2 7m24-13-7-2 1-7"/>',
mountain:'<path d="M2 33 15 13l5 8L29 4l14 28ZM11 21l4-4 5 7m4-11 5 4 3-3 4 8m-25 8 5-7m10 7 4-10m-1 11 4-7"/>'
};
function icon(key,x,y,size,color){return '<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="0 0 46 39" fill="none" stroke="currentColor" color="'+color+'" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(icons[key]||icons.gate)+'</svg>';}
function senAllows(key){
  if(!key)return true;
  const rule=senRules[key];
  if(rule.story==='afterOrSen'&&metDorothy)return true;
  if(rule.story==='before'&&metDorothy)return false;
  return sen>=(rule.min??-Infinity)&&sen<=(rule.max??Infinity);
}
function legRule(l){return l.back?l.r.senReverse:l.r.senForward;}
function describeLeg(l){
  let text=l.back?l.r.r:l.r.f;
  if(sen<=0&&(l.from===57||l.from===165))text+=' 低 SEN 时沿途会出现棋子，挡路的棋子可通过战斗清除。';
  if(l.from===17)text+=' 返回时 SEN 随机增加 6～600，继续赶路前请选择返院后的档位。';
  if(l.from===12&&l.to===85&&openedMechanisms.has('deskShortcut'))text='从已开通的前台左门直达四楼平台，向右到中央宽楼梯，向上进隔离房间。';
  if(l.from===12&&[20,70,85].includes(l.to)&&!openedMechanisms.has('deskShortcut'))text+=sen<=0?' 前台右门可直接调查一次。':' 前台右门累计调查 22 次后，再按门进入。';
  return text;
}
function outgoing(id,includeBlocked=false,ignoreSen=false){
  const result=[];
  roads.forEach((r,index)=>{
    if(r.a!==id&&!(r.b===id&&r.r))return;
    const back=r.b===id,leg={from:id,to:back?r.a:r.b,r,index,back};
    if(!includeBlocked&&!ignoreSen&&!senAllows(legRule(leg)))return;
    leg.text=describeLeg(leg);result.push(leg);
  });return result;
}
const campSites=new Map();
for(const [id,room] of [[1,1],[5,2],[53,53],[6,6],[151,151],[9,9],[156,156],[24,158],[33,33],[34,34],[35,35],[36,36],[370,37],[38,38],[39,39],[41,75],[82,42],[44,161],[45,45],[57,57],[25,91],[30,95],[31,31],[26,26],[125,125],[11,11],[139,139],[310,310],[331,331],[335,335],[343,343],[347,347],[353,353],[202,202]]){
  if(plans[room]?.fire.length)campSites.set(id,room);
}
function fireLeg(id,back){
  const room=campSites.get(id),r={a:id,b:101,path:[room,101],kind:'fire',r:'在图书室篝火选择传送到'+nameOf(id)+'。需要先在游戏里点燃目的地篝火。',f:'到'+plans[room].n+'的篝火处，选择“传送”，目的地选图书室之梦。'};
  return {from:back?101:id,to:back?id:101,back,index:-id,r,text:back?r.r:r.f};
}
function directions(from,to,ignoreSen=false){
  if(from===to)return [];
  const costs=new Map([[from,0]]),prev=new Map(),pending=new Set([from]);
  while(pending.size){
    let id=[...pending].reduce((a,b)=>costs.get(a)<=costs.get(b)?a:b);pending.delete(id);
    if(id===to)break;
    const steps=outgoing(id,false,ignoreSen);
    if((to===101||to===202)&&campSites.has(id)&&from!==101)steps.push(fireLeg(id,false));
    if(id===101&&(from===101||from===202)&&to!==202)for(const dest of campSites.keys())steps.push(fireLeg(dest,true));
    for(const leg of steps){
      // The pawn only moves once the player has entered from the castle.
      if(leg.r.a===165&&leg.r.b===202&&leg.back&&!openedMechanisms.has('castle'))continue;
      const length=(leg.back?leg.r.returnGuide:leg.r.guide)?.length??leg.r.path.length;
      const weight=1+Math.min(6,length-1)*.1+({gate:.4,event:2,one:1,ride:.3}[leg.r.kind]||0);
      const next=costs.get(id)+weight;
      if(next<(costs.get(leg.to)??Infinity)){costs.set(leg.to,next);prev.set(leg.to,leg);pending.add(leg.to);}
    }
  }
  if(!prev.has(to))return null;
  const result=[];for(let cur=to;cur!==from;cur=prev.get(cur).from)result.unshift(prev.get(cur));return result;
}
const sheetFor=(id,other=null)=>sheets.findIndex(s=>s.dots[id]&&(!other||s.dots[other]));
function edgeGeometry(a,b,bend=0){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
  const bendX=-dy/len*bend,bendY=dx/len*bend;
  return [a,[a[0]+dx*.33+bendX,a[1]+dy*.33+bendY],[a[0]+dx*.67+bendX,a[1]+dy*.67+bendY],b];
}
function compass(x,y){
  return '<g transform="translate('+x+' '+y+')" fill="none" stroke="#64705c" opacity=".76"><circle r="16" stroke-width=".8"/><circle r="12" stroke-width=".5"/><path d="M0-22 3-3 19 0 3 3 0 21-3 3-19 0-3-3Z" fill="#eeeedd"/><path d="M0-22v22l3-3Zm0 22v21l-3-18Z" fill="#5e705c"/><text y="-28" text-anchor="middle" stroke="none" fill="#576653" font-family="Georgia" font-size="10">N</text></g>';
}
function mapDecor(){
  let s='<defs><pattern id="mesh" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#a2ae96" stroke-width=".65" opacity=".36"/><circle r="1.5" fill="#87937d" opacity=".3"/></pattern></defs><rect x="-600" y="-500" width="2200" height="1600" fill="#f4f2e5"/><rect x="-600" y="-500" width="2200" height="1600" fill="url(#mesh)"/>';
  const islands=[[-14,40,131,73],[953,8,173,60],[500,610,146,42],[4,583,89,60],[980,371,62,103]];
  for(const [cx,cy,rx,ry] of islands)for(let k=0;k<6;k++){
    let pts=[];for(let j=0;j<84;j++){let t=j*Math.PI/42;let w=1+.055*Math.sin(t*5+cx)+.07*Math.cos(t*3+cy)+.025*Math.sin(t*9+k*.15);
      pts.push([(cx+(rx-k*8)*w*Math.cos(t)).toFixed(1),(cy+(ry-k*5)*w*Math.sin(t)).toFixed(1)].join(','));}
    s+='<path d="M'+pts.join('L')+'Z" fill="none" stroke="#929e79" opacity=".28" stroke-width=".9"/>';}
  return s;
}
function drawMap(){
  const sh=sheets[sheet];$('sheetName').textContent=sh.title;$('sheetEn').textContent=sh.eng;
  let out=mapDecor(),nodes='',edges='';const highlight=new Set(mode==='route'&&route?route.map(l=>l.index):[]);
  roads.forEach((r,i)=>{
    if(!sh.dots[r.a]||!sh.dots[r.b])return;
    const isRoute=highlight.has(i),here=mode==='place'&&(selected===r.a||selected===r.b),isRing=r.kind==='ring',limited=!senAllows(r.senForward);
    const color=isRoute?'#ab4b30':limited?'#856575':isRing?'#a46348':here?'#516b49':['lift','event','gate','ride'].includes(r.kind)?'#a08d6c':'#819078';
    const a=sh.dots[r.a],b=sh.dots[r.b],pts=edgeGeometry(a,b,r.a===53&&r.b===12?12:r.a===561?0:(i%3-1)*8);
    const d='M'+pts[0]+' C'+pts[1]+' '+pts[2]+' '+pts[3];
    edges+='<path d="'+d+'" fill="none" stroke="#f4f2e5" stroke-width="7"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+(isRoute?4:here?2.8:2.2)+'" '+(limited?'stroke-dasharray="2 5"':['lift','event','gate','ride','ring'].includes(r.kind)?'stroke-dasharray="5 4"':'')+'/>';
    if(limited){const x=a[0]*.35+b[0]*.65,y=a[1]*.35+b[1]*.65;
      edges+='<g><title>'+nameOf(r.a)+' → '+nameOf(r.b)+' 需 '+esc(senRules[r.senForward].label)+'</title><circle cx="'+x+'" cy="'+y+'" r="7" fill="#f5f0e5"/><path d="m'+(x-4)+' '+(y-4)+' 8 8 m0 -8 -8 8" fill="none" stroke="#805768" stroke-width="2.2"/></g>';}
    if((!r.r&&!limited)||isRoute||(limited&&r.r)){const x=(a[0]+b[0]+3*(pts[1][0]+pts[2][0]))/8,y=(a[1]+b[1]+3*(pts[1][1]+pts[2][1]))/8;
      let angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;if(limited&&r.r||isRoute&&route.find(l=>l.index===i)?.back)angle+=180;
      edges+='<path transform="translate('+x+' '+y+') rotate('+angle+')" d="m-5-4 8 4-8 4" stroke="'+color+'" fill="#f4f2e5" stroke-width="2"/>';}
  });
  for(const [str,[x,y]] of Object.entries(sh.dots)){
    const id=Number(str),p=places[id],sel=mode==='place'?id===selected:route?.length&&[route[activeLeg]?.from,route[activeLeg]?.to].includes(id);
    nodes+='<g role="button" tabindex="0" aria-label="'+esc(p.name)+'" data-id="'+id+'" class="node"><title>'+esc(p.name)+'</title><rect class="focusRing" x="'+(x-46)+'" y="'+(y-23)+'" width="92" height="46" rx="3" fill="#28382e" stroke="'+(sel?'#af512e':'#65725f')+'" stroke-width="'+(sel?4:1.8)+'"/>'+
      '<image href="'+sceneArt.scenes[p.scenes[0]].thumb+'" x="'+(x-44)+'" y="'+(y-21)+'" width="88" height="42" preserveAspectRatio="xMidYMid slice"/><text text-anchor="middle" x="'+x+'" y="'+(y+40)+'" class="nodeName '+(sel?'selected':'')+'">'+esc(p.name)+'</text></g>';
  }
  $('world').innerHTML=out+edges+nodes+compass(878,44);applyView();
  $('sheets').innerHTML=sheets.map((s,i)=>'<button class="'+(i===sheet?'active':'')+'" aria-pressed="'+(i===sheet)+'" data-sheet="'+i+'">'+s.tab+'</button>').join('');
}
function applyView(){const w=940/zoom,h=600/zoom;center[0]=Math.max(w/2,Math.min(940-w/2,center[0]));center[1]=Math.max(h/2,Math.min(600-h/2,center[1]));$('world').setAttribute('viewBox',[center[0]-w/2,center[1]-h/2,w,h].join(' '));$('minus').disabled=zoom<=1;$('plus').disabled=zoom>=3;scheduleSaveState();}
function fit(focus,adaptive=true){zoom=adaptive&&innerWidth<=720?1.65:1;center=focus&&sheets[sheet].dots[focus]?[...sheets[sheet].dots[focus]]:[470,300];applyView();}
function setZoom(value){zoom=Math.max(1,Math.min(3,value));applyView();}
function place(id,autoSheet=true){
  if(roomList.length)rememberView();
  selected=id;mode='place';mainSurface='scene';sceneDetails=false;
  if(autoSheet&&!sheets[sheet].dots[id])sheet=sheetFor(id);
  setRooms(places[id].scenes,places[id].info,nameOf(id),null);
  fit(id);render(true);
}
function adjustMode(){
  const details=mainSurface==='scene'&&sceneDetails;
  $('sceneInfo').hidden=!details;$('inspector').hidden=details;
  for(const [button,active] of [['placeMode',!details&&mode==='place'],['detailsMode',details],['routeMode',!details&&mode==='route']])$(button).setAttribute('aria-pressed',String(active));
}
function goLeg(n){
  if(!route?.[n])return;activeLeg=n;const {from,to}=route[n];
  mainSurface='world';
  const both=sheetFor(from,to);
  if(!sheets[sheet].dots[from]||!sheets[sheet].dots[to])sheet=both>=0?both:sheetFor(from===101?to:from);
  fit(null,false);if(innerWidth<=720){zoom=1.45;const sh=sheets[sheet].dots,a=sh[from]||sh[to],b=sh[to]||a;center=a.map((v,j)=>(v+b[j])/2);applyView();}
  drawMap();updateMainSurface();scheduleSaveState();
}
function typeText(l){return l.r.kind==='ring'?'须戴柴郡猫戒指':!l.r.r&&l.r.kind==='one'?'单向通行':kindNames[l.r.kind];}
const tag=l=>'<span class="type '+l.r.kind+'">'+typeText(l)+'</span>'+(legRule(l)?'<span class="type '+(senAllows(legRule(l))?'':'senBlocked')+'">'+(senAllows(legRule(l))?'':'当前不通 · ')+senRules[legRule(l)].label+'</span>':'');
function storyOption(){return '<label class="storyChoice"><input type="checkbox" data-dorothy '+(metDorothy?'checked':'')+'>已与多萝茜的幻影交谈</label>';}
function placeSenNote(id){
  if(id===12)return sen<=0?'前台右门朝上调查一次即可进一楼。':'前台右门要面朝上调查；累计 22 次后再按门进入。';
  if(id===57||id===165)return sen<=0?'低 SEN 下，街道上会出现挡路的棋子。场景图标出了它们的位置，可击败后通行。':'挡路的棋子在 SEN ≤ 0 时出现。';
  if(id===39)return sen<=0?'北边的建筑已消失，露出通往后庭的路。':'北边的建筑挡住后庭入口，降到 SEN 0 或以下才能通过。';
  return '';
}
function inspectPlace(){
  const p=places[selected],list=outgoing(selected,true);
  const count=outgoing(selected).length;
  let html='<div class="locHead"><div class="locEmblem"><svg viewBox="0 0 46 40">'+icon(p.icon,0,0,45,'#435a43')+'</svg></div><div><div class="placeTag">'+sheets[sheetFor(selected)].tab+'</div><h2>'+p.name+'</h2></div></div><p class="bodyCopy">'+p.info+'</p><div class="actions"><button class="solid" data-action="depart">从这里出发 →</button><button class="outline" data-action="local">出口详情</button></div><div class="subhead"><h3>从这里怎么走</h3><small>'+(count===list.length?count+' 个去向':count+' / '+list.length+' 个方向可用')+'</small></div>';
  if(placeSenNote(selected))html+='<p class="senNote">'+placeSenNote(selected)+'</p>';
  if([12,20,70].includes(selected))html+=storyOption();
  for(const l of list){html+='<div class="exit"><button class="exitTop" data-go="'+l.to+'"><span>'+nameOf(l.to)+'</span><span>›</span></button><p>'+tag(l)+l.text+'</p><button class="subaction" data-road="'+l.index+'">'+(senAllows(legRule(l))?'看这段的场景图':'查看受限入口')+' ↗</button> '+legMechanisms(l)+'</div>';}
  if(campSites.has(selected))html+='<button class="subaction" data-action="home">经此处篝火回图书室之梦 ↗</button>';
  $('inspector').innerHTML=html;
}
function options(value){return Object.keys(places).sort((a,b)=>nameOf(a).localeCompare(nameOf(b),'zh-CN')).map(id=>'<option value="'+id+'" '+(+id===value?'selected':'')+'>'+nameOf(id)+'</option>').join('');}
function inspectRoute(){
  let html='<div class="routeForm"><label class="field">从哪里出发<select id="start">'+options(start)+'</select></label><button class="swap" data-action="swap" aria-label="交换起点和终点">⇅</button><label class="field">要去哪里<select id="end">'+options(end)+'</select></label></div>';
  if([start,end].some(id=>[12,20,70].includes(id)))html+=storyOption();
  const wardGoal=start===12?({85:'isolation',20:'witch',70:'ruins'}[end]):null;
  if(wardGoal)html+='<label class="field">我在病栋的哪一间<select id="wardOrigin">'+wardOrder.filter(k=>wardRooms().has(k)).map(k=>'<option value="'+k+'" '+(k===wardRouteStart?'selected':'')+'>'+esc(wardRooms().get(k).name)+'</option>').join('')+'</select></label>';
  if(start===end)html+='<p class="empty">起点和终点是同一处。</p>';
  else if(!route){const preview=directions(start,end,true),closed=preview?.find(l=>!senAllows(legRule(l)));
    html+='<p class="empty">'+(closed?'当前 SEN '+senBands[currentSenBand()]+'。'+nameOf(closed.from)+' → '+nameOf(closed.to)+' 需要'+senRules[legRule(closed)].label+'。':'当前没有连通这两地的地面路线。可以在游戏里传送到已点燃的篝火，再从那里查路。')+'</p>';}
  else{html+='<div class="routeHead"><h3>沿途走法</h3><p class="routeState">'+route.length+' 段路 · SEN '+senBands[currentSenBand()]+(route.some(l=>l.r.kind==='ring')?' · 途中有落差需戴柴郡猫戒指':'')+'</p></div>';
    route.forEach((l,i)=>{
      const local=i===0&&wardGoal?wardItinerary(wardRouteStart,wardGoal):null;
      const names=local?local.map(s=>wardRooms().get(s.key).name).filter((v,j,a)=>j===0||v!==a[j-1]):null;
      html+='<div class="leg '+(i===activeLeg?'active':'')+'"><strong>'+(names?names[0]:nameOf(l.from))+' → '+nameOf(l.to)+'</strong><p class="legText">'+tag(l)+(names?names.join(' → '):l.text)+'</p><button class="subaction" data-leg="'+i+'">在总图上看</button><button class="subaction" data-localleg="'+i+'">逐屏看出口 ↗</button> '+(local?local.filter(s=>s.action).map(s=>'<button class="subaction" data-road-mechanism="'+s.action+'">定位'+esc(mechanisms[s.action].label)+' ↗</button>').join(' '):legMechanisms(l))+'</div>';
    });}
  if(start===17&&end!==17&&end!==9)html+='<p class="senNote">返回学院会随机增加 SEN。抵达后选择对应档位，再继续去'+nameOf(end)+'。</p><button class="outline" data-action="afterMoon">已返院，从学院继续 →</button>';
  $('inspector').innerHTML=html;
}
function render(reset=false,part=null){adjustMode();drawMap();mode==='place'?inspectPlace():inspectRoute();updateMainSurface(reset,part);scheduleSaveState();}
function recalc(){route=directions(start,start===17&&end!==17?9:end);activeLeg=0;if(route?.length)goLeg(0);render();}
function refreshSen(){
  renderTrailBook();
  $('sen').value=String(currentSenBand());
  $('localSen').value=doorVisit?.refreshSen?'':$('sen').value;
  if(mode==='route'&&mainSurface==='world')recalc();
  else{
    if(mode==='route')route=directions(start,start===17&&end!==17?9:end);
    render();
  }
}
function changeSen(e){
  sen=Number(e.target.value);
  if(doorVisit)doorVisit.refreshSen=false;
  refreshSen();
}
const roomGrid=new Map(),sewerPorts=[[23,1],[39,61],[24,19],[24,108]],sewerNames=['市街西区入口','娼馆街入口','桥之端落点','底层鱼市场口'];
let sewerFrom=0,sewerTo=3,sewerWalk=null,localSize=null,arrival=null,focusMap=false,entries=[];
function decodeGrid(id,layer='g'){
  const p=plans[id],band=currentSenBand();
  const variant=p.senTerrain?.[band],key=id+'/'+layer+'/'+(variant??'base');
  if(roomGrid.has(key))return roomGrid.get(key);
  const patches=p.terrainVariants?.[variant],buf=new Uint8Array(p.w*p.h),raw=atob(layer==='v'&&patches?patches[1]:p[layer]);
  let pos=0;for(let i=0;i<raw.length;i+=2){const next=pos+raw.charCodeAt(i);buf.fill(raw.charCodeAt(i+1),pos,next);pos=next;}
  if(layer==='g'&&patches)for(const [cell,flag] of patches[0])buf[cell]=flag;
  roomGrid.set(key,buf);return buf;
}
function sewerPath(from,to){return routeOnRoads(56,sewerPorts[from],sewerPorts[to]);}
function labelPos(x,y,p){
  const v=(y+.5)/p.h,h=(x+.5)/p.w;return (v<.34?'上':v>.66?'下':'中')+(h<.34?'部偏左':h>.66?'部偏右':'部中央');
}
function setRooms(list,hint,owner,target){
  roomList=[...list];roomIndex=0;localHint=hint;roomOwner=owner;roomTarget=target;chosen=-1;chosenPoint=null;arrival=null;focusMap=false;
  doorVisit=null;guidedCells={};manualCamera=null;activePart=null;
}
// Transit rooms without a regional menu of their own use the adjoining area.
const transitOwners={10:125,23:9,46:57,55:53,73:38,129:25,152:101,163:45,164:45,330:310,352:347};
function scenePlace(id,point=null,prefer=selected){
  if(point){
    if(id===56)return point[1]>=94?561:56;
    if(id===95)return point[0]>=40&&point[1]<15?950:30;
    if(id===37)return point[1]<=18||(point[0]===4&&point[1]===63)?370:37;
  }
  if(!point&&places[prefer]?.scenes.includes(id))return prefer;
  if(places[id]?.scenes.includes(id))return id;
  if(places[prefer]?.scenes.includes(id))return prefer;
  const owner=Object.keys(places).find(key=>places[key].scenes.includes(id));
  return owner?+owner:transitOwners[id];
}
function selectScenePlace(id,point=null,prefer=selected){
  selected=scenePlace(id,point,prefer);
  if(!sheets[sheet].dots[selected])sheet=sheetFor(selected);
}
function areaRooms(id,scene){
  const rooms=places[id].scenes;
  return rooms.includes(scene)?[...rooms]:[...rooms,scene];
}
function openLocal(list,hint='',owner=null,target=null,part=null,point=null){
  rememberView();setRooms(list,hint,owner,target);
  mainSurface='scene';sceneDetails=true;
  selectScenePlace(list[0],point,target?.from??selected);
  if(!target&&list.length===1){roomList=areaRooms(selected,list[0]);roomIndex=roomList.indexOf(list[0]);}
  render(true,part);revealScene();
}
function updateMainSurface(reset=false,part=null){
  const scene=mainSurface==='scene';
  $('viewScene').setAttribute('aria-pressed',String(scene));$('viewWorld').setAttribute('aria-pressed',String(!scene));
  $('sceneMount').hidden=!scene;$('mapFrame').hidden=scene;$('overviewLegend').hidden=scene;$('sheetHeading').hidden=scene;$('reset').hidden=scene;
  $('undoDoor').disabled=!viewHistory.length;
  if(!scene)return;
  $('dockPlace').innerHTML=Object.keys(sheets[sheet].dots).map(key=>'<option value="'+key+'">'+esc(nameOf(key))+'</option>').join('');
  $('dockPlace').value=String(selected);
  loadRoom(reset,part);
}
function openRoad(l){
  const destinations={12:'desk',85:'isolation',20:'witch',70:'ruins'};
  const insideStart=l.from===12&&mode==='route'&&start===12&&route?.includes(l)?wardRouteStart:destinations[l.from];
  if(insideStart&&destinations[l.to]&&senAllows(legRule(l))&&openWardGuide(insideStart,destinations[l.to]))return;
  const guide=l.back?l.r.returnGuide:l.r.guide;
  const ids=l.r.kind==='fire'?(l.back?[101,l.r.path[0]]:l.r.path):guide.map(step=>step[0]);
  if(l.r.a===56&&l.r.b===561){const inbound=previousLegArrival(l);
    const side=inbound?.dest===56?sewerPorts.findIndex(([x,y])=>inbound.point[0]===x&&inbound.point[1]===y):-1;
    sewerFrom=side>=0?side:0;sewerTo=3;}
  if(l.r.a===4&&l.r.b===56){sewerFrom=1;sewerTo=0;}
  openLocal(ids,l.text,nameOf(l.from)+' → '+nameOf(l.to),l);
}
const doorLandmarks={
  '1/20/53':'下层篝火旁 → 上层台阶','1/15/42':'上层台阶 → 下层篝火旁',
  '9/19/82':'穿学院外门 → 正门前庭','11/6/42':'西侧船群 → 升降机侧捷径','11/51/31':'升降机侧 → 西侧船群',
  '14/10/8':'船内西侧 → 中段北口','14/36/7':'中段北口 → 船内西侧','14/40/28':'船内中段 → 东侧底层','14/66/28':'东侧底层 → 船内中段',
  '34/8/28':'陷阱门 → 中殿北侧','37/0/13':'左边界 → 上层东岸','37/64/13':'右边界 → 上层西岸',
  '51/38/58':'入口区捷径门','155/60/22':'雕像间 → 隐藏房','155/99/17':'隐藏房 → 雕像走廊',
  '160/32/29':'塔顶南口 → 密码房门前',
  '51/18/16':'北段第一扇小门','51/16/14':'北段第二扇小门','51/18/11':'北段第三扇小门','51/17/6':'通往介绍所的北门',
  '52/18/40':'介绍所南门','56/39/52':'回娼馆街的出口','69/42/5':'二楼右上角的门',
  '67/148/24':'助言旁的南口','68/40/28':'楼梯间的折返门','160/14/21':'输入密码后出现的门'
};
const heightLayers={
  347:{ground:347,roof:409,kind:'ground',other:409,otherLabel:'屋顶层'},
  409:{ground:347,roof:409,kind:'roof',other:347,otherLabel:'地面层'},
  349:{ground:349,roof:410,kind:'ground',other:410,otherLabel:'屋顶层'},
  410:{ground:349,roof:410,kind:'roof',other:349,otherLabel:'地面层'},
};
function switchHeightLayer(targetScene,targetDoorIndex=-1){
  const cur=roomList[roomIndex];
  if(cur===targetScene&&targetDoorIndex<0)return;
  rememberView();
  const savedCam=manualCamera?{scale:manualCamera.scale,center:[...manualCamera.center]}:null;
  const inList=roomList.indexOf(targetScene);
  if(!roomTarget&&inList>=0){
    roomIndex=inList;doorVisit=null;arrival=null;
  }else{
    selectScenePlace(targetScene,null,selected);
    setRooms(areaRooms(selected,targetScene),'',nameOf(selected),null);
    roomIndex=roomList.indexOf(targetScene);
  }
  mainSurface='scene';sceneDetails=true;
  render(true);
  manualCamera=savedCam;
  if(targetDoorIndex>=0&&features[targetDoorIndex]){
    chosen=targetDoorIndex;chosenPoint=null;focusMap=false;
    $('feature').value=String(chosen);updateFeature();
  }
  drawPlan();revealScene();
}
function localFeatures(id){
  const p=plans[id],result=[];
  for(const [doorIndex,[dest,x,y,tx,ty]] of p.ports.entries()){
    const meta=p.doorInfo[doorIndex];
    const [rule,configuredName]=p.portRules?.[[dest,x,y].join('/')]||[];
    const landmark=configuredName||doorLandmarks[[id,x,y].join('/')];
    const senOK=senAllows(rule),expired=meta.closedAfter&&flagOpen(meta.closedAfter),progressOK=flagOpen(meta.mechanism)&&!expired,allowed=senOK&&progressOK;
    const name=roomNameAt(dest,tx,ty);
    const label=meta.label||(id!==dest?name:landmark||'通往'+labelPos(tx,ty,p)+'的出口');
    let desc=(meta.hint?meta.hint+' ':'')+(landmark&&!meta.hint?landmark+'。':'')+'落点在'+name+'。';
    if(rule)desc+=(senOK?'当前 SEN 条件满足。':'当前 SEN 条件不满足。')+'入口条件为 '+senRules[rule].label+'。';
    if(meta.mechanism)desc+=' '+mechanisms[meta.mechanism].text+(expired?' 已取得武器，去路已关闭。':progressOK?' 当前按已开通显示。':'');
    const conditions=[rule&&senRules[rule].label,meta.mechanism&&(expired?'取得武器后关闭':mechanisms[meta.mechanism].short),
      id===12&&dest===66?(sen<=0?'朝上调查一次':'调查 22 次后再按门'):null, meta.condition,meta.branch].filter(Boolean);
    const condition=conditions.join(' · ');
    const state=expired?'已关闭':!allowed?'当前不通':meta.mechanism?'已开通':'';
    result.push({k:'port',x,y,dest,rule,allowed,condition,state,mechanism:meta.mechanism,activates:meta.activates,doorIndex,scene:id,cells:meta.cells,branch:meta.branch,routeOnly:meta.routeOnly,mapLabel:label,title:(state?state+' · ':'出口 · ')+label+(condition?'（'+condition+'）':''),desc});
  }
  if(sen<=0)for(const [x,y] of p.chess||[])result.push({k:'chess',x,y,title:'挡路棋子 · '+labelPos(x,y,p),desc:'SEN ≤ 0 时出现在这里。可与棋子战斗，击败后可以通过。'});
  for(const [x,y] of p.fire)result.push({k:'fire',x,y,title:'篝火',desc:'场景内的篝火位置。'});
  for(const [x,y,title] of p.landmarks||[])if(!p.controls?.some(c=>c[0]===x&&c[1]===y))result.push({k:'site',x,y,title,desc:'步道通往这个地标。'});
  for(const [x,y,key] of p.controls||[]){
    const d=mechanisms[key];
    if(result.some(f=>f.k==='port'&&f.x===x&&f.y===y&&f.activates===key))continue;
    result.push({k:'control',x,y,control:key,title:d.label,desc:d.text});
  }
  for(const [x,y,title,desc,source] of p.gateNotes||[])if(!result.some(f=>f.x===x&&f.y===y))result.push({k:'gateNote',x,y,title,desc,source});
  for(const f of p.falls){
    const [x,y]=f.p[Math.floor(f.p.length/2)],t=f.t[0]?f.t:[id,x+f.t[1],y+f.t[2]];
    const crosses=t[0]!==id,condition=f.k==='ring'?'须戴柴郡猫戒指':'可直接跳下';
    result.push({k:f.k,x,y,t,points:f.p,rawTarget:f.t,mapLabel:crosses?'下跳 → '+plans[t[0]].n:null,condition:crosses?condition:null,title:(f.k==='ring'?'须戴戒指':'可直接跳')+' · '+labelPos(x,y,p),desc:(f.k==='ring'?'下跳前须装备柴郡猫戒指，否则会摔死。':'此处可以直接跳下。')+(crosses?'落点在'+plans[t[0]].n+'。':'虚线连接起跳位置与落点。')});}
  for(const {points,sources,routeOnly} of p.inlets||[]){
    const [x,y]=points[Math.floor(points.length/2)],names=[...new Set(sources.map(s=>roomNameAt(...s)))].join('、');
    result.push({k:'inlet',x,y,points,sources,routeOnly,title:'特殊落点 · '+names,desc:'从'+names+'会到这里。离开时请看本场景标出的出口。'});
  }
  for(const [x,y,label,condition] of p.boundary||[])result.push({k:'boundary',x,y,condition,mapLabel:label,title:'入口 · '+label,desc:condition});
  for(const [x,y,label,key,note] of p.guideSites||[]){
    const target=roomTarget?.goal===key;
    result.push({k:'guideSite',x,y,guideKey:key,title:label,desc:target?roomTarget.text:note,control:target?roomTarget.opens:null});
  }
  if(p.fogReturn){
    const [x,y]=p.fogReturn.point;
    result.push({k:'fogReturn',x,y,mapLabel:'送回点',title:'雾区送回点',desc:'踏入红色标出的格子，会被送到南侧篝火正北两格。'});
  }
  for(const {personId,siteId,site} of npcSitesByScene.get(id)||[]){
    const name=npcs[personId].name,condition=npcCondition(site);
    result.push({k:'npc',x:site.x,y:site.y,personId,siteId,mapLabel:name,title:'NPC · '+name,
      desc:site.note+(condition?'　'+condition:''),senRestricted:!!site.rule&&!senAllows(site.rule)});
  }
  const layer=heightLayers[id];
  if(layer){
    const otherPlan=plans[layer.other];
    for(const [otherDoorIndex,[dest,x,y,tx,ty]] of otherPlan.ports.entries()){
      if(dest===id||result.some(f=>f.x===x&&f.y===y))continue;
      const meta=otherPlan.doorInfo[otherDoorIndex];
      const name=meta.label||roomNameAt(dest,tx,ty);
      result.push({
        k:'otherLayer',x,y,otherScene:layer.other,otherDoorIndex,
        condition:'位于'+layer.otherLabel+' · 点击切层查看',
        mapLabel:layer.otherLabel+' · '+name,
        title:layer.otherLabel+'出口 · '+name,
        desc:'此出口位于'+layer.otherLabel+'（'+otherPlan.n+'），与当前'+
          (layer.kind==='ground'?'地面层':'屋顶层')+'共用同一街区画面，但无法从当前高度直接通过。点击切换至'+layer.otherLabel+'查看并进入。'
      });
    }
  }
  const names=new Map();for(const f of result){if(!names.has(f.title))names.set(f.title,[]);names.get(f.title).push(f);}
  for(const group of names.values())if(group.length>1){
    const horizontal=Math.max(...group.map(f=>f.x))-Math.min(...group.map(f=>f.x))>=Math.max(...group.map(f=>f.y))-Math.min(...group.map(f=>f.y));
    group.sort((a,b)=>horizontal?a.x-b.x||a.y-b.y:a.y-b.y||a.x-b.x).forEach((f,j)=>{
      const side=j===0?(horizontal?'左侧':'上方'):j===group.length-1?(horizontal?'右侧':'下方'):labelPos(f.x,f.y,p);
      f.title+=' · '+side;if(f.mapLabel&&f.k!=='npc')f.mapLabel+=' · '+side;
    });
  }
  return result;
}
function guideStep(n){
  if(!roomTarget||roomTarget.r.kind==='fire')return null;
  return (roomTarget.back?roomTarget.r.returnGuide:roomTarget.r.guide)[n];
}
function guideAction(n){
  return roomTarget?.ward?.[n]?.action||(!roomTarget?.back&&roomTarget?.r.actions?.[n]?.key);
}
function physicalCell(f,point){
  const [x,y]=point||[f.x,f.y];
  return f.cells.find(cell=>cell[0]===x&&cell[1]===y)||f.cells.find(cell=>cell[0]===f.x&&cell[1]===f.y);
}
function passage(f,point){
  const [x,y,tx,ty,dir]=physicalCell(f,point);
  return {from:f.scene,door:f.doorIndex,source:[x,y],dest:f.dest,point:[tx,ty],dir};
}
function guidedArrival(n){
  const step=guideStep(n);
  const action=!roomTarget?.back&&roomTarget?.r.actions?.[n];
  if(action?.returnAt)return {dest:step[0],point:action.returnAt};
  if(step?.[1]===-3){const w=plans[step[0]].w,n=sceneRoads(step[0]).stands.get(step[3]*w+step[2]);return {dest:step[0],point:n===undefined?[step[2],step[3]+1]:[n%w,Math.floor(n/w)]};}
  if(step?.[1]===-2){const f=plans[step[0]].falls.find(f=>f.p.some(([x,y])=>x===step[2]&&y===step[3]));
    return {dest:step[0],point:[step[2]+f.t[1],step[3]+f.t[2]]};}
  if(!step||step.length<2||step[1]<0)return null;
  const f=localFeatures(step[0])[step[1]];
  return passage(f,guidedCells[n]||(step.length===4?step.slice(2):null));
}
function previousLegArrival(l){
  if(l.preset)return null;
  const index=mode==='route'&&route?route.findIndex(leg=>leg.from===l.from&&leg.to===l.to&&leg.index===l.index):-1;if(index<=0)return null;
  const prev=route[index-1],guide=prev.back?prev.r.returnGuide:prev.r.guide;
  if(!guide||guide.length<2){
    if(prev.r.kind==='fire'){const id=prev.back?prev.r.path[0]:101;return plans[id].fire.length?{dest:id,point:plans[id].fire[0]}:null;}
    return null;
  }
  const step=guide.at(-2),id=step[0];
  if(step[1]===-1){const drop=plans[id].falls.find(f=>f.t[0]===guide.at(-1)[0]);return drop?{dest:drop.t[0],point:drop.t.slice(1)}:null;}
  if(step[1]<0)return null;
  return passage(localFeatures(id)[step[1]],step.length===4?step.slice(2):null);
}
function loadRoom(reset,requestedPart=null){
  const id=roomList[roomIndex],p=plans[id],old=features[chosen];features=localFeatures(id);
  if(!reset&&old)chosen=features.findIndex(f=>f.k===old.k&&f.x===old.x&&f.y===old.y&&f.dest===old.dest&&f.doorIndex===old.doorIndex&&f.personId===old.personId&&f.siteId===old.siteId);
  const blocked=roomTarget&&!senAllows(legRule(roomTarget));
  entries=[];
  if(roomTarget&&!blocked&&roomIndex===0){const prev=previousLegArrival(roomTarget);if(prev?.dest===id)entries=[prev.point];}
  if(roomTarget?.begin&&roomIndex===0)entries=[roomTarget.begin];
  if(roomTarget&&!blocked&&roomIndex>0){
    const prev=plans[roomList[roomIndex-1]],last=roomList[roomIndex-1];
    if(roomTarget.r.kind==='fire')entries=p.fire;
    else if(last===159&&id===156)entries=prev.falls.filter(f=>f.t[0]===id).slice(0,1).map(f=>f.t.slice(1));
    else{const inbound=guidedArrival(roomIndex-1);if(inbound?.dest===id)entries=[inbound.point];}
    entries=[...new Map(entries.map(v=>[v.join(','),v])).values()];
  }
  if(reset){chosen=-1;chosenPoint=null;arrival=null;focusMap=false;
    const next=roomTarget?roomList[roomIndex+1]:0;
    const step=guideStep(roomIndex);
    if(step?.length>=2&&step[1]>=0){chosen=step[1];chosenPoint=guidedCells[roomIndex]||(step.length===4?step.slice(2):null);}
    if(step?.[1]===-3)chosen=features.findIndex(f=>f.k==='control'&&f.control===guideAction(roomIndex));
    if(roomTarget?.ward?.[roomIndex]?.key==='isolation'&&roomIndex===roomList.length-1)chosen=features.findIndex(f=>f.k==='site');
    if(step?.[1]===-2){chosen=features.findIndex(f=>f.k==='safe'&&f.points.some(([x,y])=>x===step[2]&&y===step[3]));chosenPoint=step.slice(2);}
    if(roomTarget?.r.kind==='fire')chosen=features.findIndex(f=>f.k==='fire');
    if(roomTarget&&roomIndex===roomList.length-1){
      if(roomTarget.goal)chosen=features.findIndex(f=>f.guideKey===roomTarget.goal);
      else if(roomTarget.finish==='fire')chosen=features.findIndex(f=>f.k==='fire');
    }
    if(roomTarget?.r.kind==='ring'&&((id===159&&next===156)||id===56))chosen=features.findIndex(f=>f.k==='ring'&&(id!==56||f.y>60));
    if(roomTarget?.r.kind==='safe'&&((id===37&&roomTarget.r.a===370)||id===131||id===136))chosen=features.findIndex(f=>f.k==='safe');}
  const at=doorVisit?.trip.point||entries[0]||(chosen>=0?[features[chosen].x,features[chosen].y]:null);
  const piece=requestedPart||roomTarget?.ward?.[roomIndex]?.key||(!reset&&activePart)||(at&&partAt(id,...at)?.key);
  activePart=p.rooms?.find(z=>z.key===piece)?.key||p.rooms?.[0]?.key||null;
  $('roomHeading').textContent=currentPart()?.name||p.n;
  const roomOptions=[];
  for(const [n,i] of roomList.entries()){
    if(!roomTarget&&plans[i].rooms){
      for(const z of plans[i].rooms)roomOptions.push({value:n+':'+z.key,title:z.name,active:n===roomIndex&&activePart===z.key,order:wardOrder.indexOf(z.key)});
    }else{
      const w=roomTarget?.ward?.[n],step=guideStep(n),v=step?.[1]>=0?plans[i].ports[step[1]]:null;
      const prev=n>0&&!w&&plans[i].rooms?guidedArrival(n-1):null;
      const name=w?wardRooms().get(w.key).name:v?roomNameAt(i,v[1],v[2]):prev?roomNameAt(i,...prev.point):plans[i].rooms?.[0]?.name||plans[i].n;
      roomOptions.push({value:n,title:(roomTarget?(n+1)+' / '+roomList.length+'　':'')+name,active:n===roomIndex,order:n});
    }
  }
  if(!roomTarget&&roomOptions.every(o=>typeof o.value==='string'))roomOptions.sort((a,b)=>a.order-b.order);
  $('room').innerHTML=roomOptions.map(o=>'<option value="'+o.value+'" '+(o.active?'selected':'')+'>'+esc(o.title)+'</option>').join('');
  $('roomPrev').disabled=$('room').selectedIndex<=0;$('roomNext').disabled=$('room').selectedIndex>=roomOptions.length-1;
  let guidance='';
  if(blocked)guidance=(roomTarget.goal?'此目标的 SEN 条件为 ':'当前方向不通。入口条件为 ')+senRules[legRule(roomTarget)].label+'。';
  else if(roomTarget){
    if(entries.length===1)guidance='本屏从'+labelPos(...entries[0],p)+'进入。';
    else if(entries.length>1)guidance='前一场景有多个入口，图中以“进”标出。';
    if(roomIndex===roomList.length-1&&roomList.length>1)guidance+='已到达这段路线的目的地。';
    else if(features[chosen]?.k==='port'){const c=physicalCell(features[chosen],chosenPoint);guidance+='前往'+labelPos(c[0],c[1],p)+'标出的出口。';}
    else if(guideStep(roomIndex)?.[1]===-2)guidance+='贴左沿向下跳，下一屏标出墓地落点。';
  }
  $('roomHint').innerHTML=(guidance?'<b>'+esc(guidance)+'</b><br>':'')+esc((roomTarget?.ward?'':roomTarget?describeLeg(roomTarget):wardHints[activePart]||localHint)||'点门可查看实际去向。');
  $('localStory').innerHTML=[12,66,67,68,20,21,70].includes(id)?storyOption():'';
  $('feature').innerHTML='<option value="-1">显示本房间标记</option>'+features.map((f,i)=>isVisibleFeature(f)?'<option value="'+i+'">'+esc(f.title)+'</option>':'').join('');
  $('feature').value=String(chosen);
  $('localSen').value=doorVisit?.refreshSen?'':String(currentSenBand());
  renderLocalGuide();showRoomHandbook();updateFeature();renderLocalWalk();drawPlan();
}
function activeFeature(){
  const f=features[chosen];
  if(f?.k==='port'&&chosenPoint){const c=physicalCell(f,chosenPoint);return {...f,x:c[0],y:c[1]};}
  if(!f?.rawTarget||!chosenPoint)return f;
  const [x,y]=chosenPoint,t=f.rawTarget;
  return {...f,x,y,t:t[0]?t:[roomList[roomIndex],x+t[1],y+t[2]]};
}
function backAtDoor(trip){
  const p=plans[trip.dest],[x,y]=trip.point;
  const behind={2:[0,-1],4:[1,0],6:[-1,0],8:[0,1]}[trip.dir];
  const results=[];
  for(const f of localFeatures(trip.dest)){
    if(f.k!=='port')continue;
    let best=null;
    for(const c of f.cells){
      const dx=c[0]-x,dy=c[1]-y,d=Math.abs(dx)+Math.abs(dy);
      if(d===0||(d===1&&(!behind||dx===behind[0]&&dy===behind[1]))){
        if(!best||d<best.d)best={f,cell:c,d};
      }
    }
    if(best)results.push({...best,trip:passage(f,best.cell)});
  }
  return results;
}
function returnText(trip,back){
  const part=partAt(back.dest,...back.point);
  if(part){
    const old=partAt(trip.from,...trip.source);
    return '回头通往'+part.name+(part.key===old?.key?'（回到原房间）':'');
  }
  if(back.dest===trip.dest&&back.dest!==trip.from)return '仍在'+plans[back.dest].n+'，落到'+labelPos(...back.point,plans[back.dest]);
  if(back.dest!==trip.from)return '通往'+plans[back.dest].n+'（换到另一场景）';
  const original=plans[trip.from].doorInfo[trip.door].cells;
  const nearby=original.some(([x,y])=>Math.abs(x-back.point[0])+Math.abs(y-back.point[1])<=1);
  return (nearby?'回到原门旁':'回到同一场景的另一处')+' · '+plans[back.dest].n;
}
function returnPreview(trip){
  if(trip.from===17&&trip.dest===9)return '返回学院时 SEN 随机增加 6～600。请按返院后的数值判断望远镜是否可用。';
  const options=backAtDoor(trip);
  if(options.length)return options.map(({f,trip:back,d})=>{
    const prefix=!trip.dir&&d?'落点旁的通道':'在落点回头';
    const note=[f.branch,!f.allowed?(f.mechanism?'需先操作'+mechanisms[f.mechanism].label:senRules[f.rule]?.label||'当前条件不通'):''].filter(Boolean).join('，');
    return prefix+' · '+returnText(trip,back)+(note?'（'+note+'）':'')+'。';
  }).join('<br>');
  const elsewhere=localFeatures(trip.dest).filter(f=>f.k==='port'&&f.dest===trip.from&&trip.from!==trip.dest);
  if(elsewhere.length===1)return '落点旁没有已核实的返门。通往'+plans[trip.from].n+'的出口在本场景'+labelPos(elsewhere[0].x,elsewhere[0].y,plans[trip.dest])+'。';
  return '落点旁没有已核实的返门。';
}
function rememberView(){
  if(!roomList.length)return;
  viewHistory.push({selected,sheet,mode,mainSurface,sceneDetails,start,end,route,sen,metDorothy,activeLeg,wardRouteStart,zoom,center:[...center],trailGroup,trailRoute,trailStepIndex,trailOpen:$('trailBook').open,scrollY:window.scrollY,detailScroll:$('sceneInfo').scrollTop,bookScroll:$('inspector').scrollTop,
    trailPicking,trailWardOrigin,roomList:[...roomList],roomIndex,roomOwner,roomTarget,localHint,doorVisit,chosen,npc:features[chosen]?.k==='npc'?[features[chosen].personId,features[chosen].siteId]:null,chosenPoint,focusMap,arrival,manualCamera,activePart,sewerFrom,sewerTo,guidedCells:{...guidedCells}});
  $('undoDoor').disabled=false;
}
function showDoorLanding(trip,record=true,preview=doorVisit?.preview){
  if(record)rememberView();
  const effect=plans[trip.from].doorInfo[trip.door].activates;if(effect&&!preview)openedMechanisms.add(effect);
  if(!preview&&trip.from===21&&trip.dest===70)metDorothy=true;
  const previous=preview?null:doorVisit?.trip;
  const turning=previous&&backAtDoor(previous).some(o=>o.trip.door===trip.door&&o.trip.dest===trip.dest&&o.trip.source[0]===trip.source[0]&&o.trip.source[1]===trip.source[1]);
  selectScenePlace(trip.dest,trip.point);
  roomList=areaRooms(selected,trip.dest);roomIndex=roomList.indexOf(trip.dest);roomTarget=null;roomOwner='按门探索';localHint='';
  mainSurface='scene';sceneDetails=true;
  const displaced=turning&&previous.from===trip.dest&&!plans[previous.from].doorInfo[previous.door].cells.some(([x,y])=>Math.abs(x-trip.point[0])+Math.abs(y-trip.point[1])<=1);
  doorVisit={trip,preview,original:displaced?previous.source:null,report:turning?returnText(previous,trip):'',refreshSen:!preview&&trip.from===17&&trip.dest===9};
  manualCamera=null;
  render(true);$('sceneInfo').scrollTop=0;revealScene();
}
function showFallLanding(f,record=true){
  const from=plans[roomList[roomIndex]].n,t=f.t;if(record)rememberView();
  selectScenePlace(t[0],t.slice(1));setRooms(areaRooms(selected,t[0]),'', '落点场景',null);
  roomIndex=roomList.indexOf(t[0]);mainSurface='scene';sceneDetails=true;
  render(true,partAt(t[0],...t.slice(1))?.key);arrival={point:t.slice(1),from,needsRing:f.k==='ring'};
  render();$('sceneInfo').scrollTop=0;revealScene();
}
function revealScene(){
  if(innerWidth>720||mainSurface!=='scene')return;
  const rect=$('planWrap').getBoundingClientRect();
  if(rect.bottom<80||rect.top>innerHeight*.8)$('sceneMount').scrollIntoView({block:'start'});
}
function useMapFeature(index,point=null,explicit=false){
  if(index>=0)rememberView();
  sceneDetails=true;adjustMode();
  selectFeature(index,point);
  const f=activeFeature();
  if(f?.k==='otherLayer'){switchHeightLayer(f.otherScene,f.otherDoorIndex);return;}
  if(f?.k==='fogReturn')return;
  if(f?.k==='control'&&guideAction(roomIndex)===f.control){openedMechanisms.add(f.control);navigateRoom(roomIndex+1,null,false);return;}
  if(f?.t&&f.t[0]!==roomList[roomIndex]){showFallLanding(f,false);return;}
  if(f?.k==='port'&&!f.allowed){showDoorLanding(passage(f,point),false,{condition:f.condition,mechanism:f.mechanism});return;}
  if(f?.k!=='port'||(doorVisit?.refreshSen&&f.rule)){
    if(index>=0&&innerWidth<=720)$('sceneInfo').scrollIntoView({block:'nearest'});return;
  }
  const trip=passage(f,point);
  const ambiguous=!explicit&&f.branch&&features.some(other=>other.k==='port'&&other.allowed&&other.doorIndex!==f.doorIndex&&other.branch&&other.cells.some(c=>c[0]===trip.source[0]&&c[1]===trip.source[1]));
  if(!ambiguous&&guideStep(roomIndex)?.[1]===f.doorIndex&&roomList[roomIndex+1]===f.dest){
    if(f.activates)openedMechanisms.add(f.activates);
    guidedCells[roomIndex]=trip.source;navigateRoom(roomIndex+1,null,false);revealScene();return;
  }
  if(!ambiguous)showDoorLanding(trip,false);
  else if(innerWidth<=720)$('sceneInfo').scrollIntoView({block:'nearest'});
}
function jumpToLegEnd(l){
  openRoad(l);if(!senAllows(legRule(l)))return;
  navigateRoom(Math.max(0,roomList.length-2),null,false);
  const f=activeFeature();
  if(f?.k==='port'&&f.allowed){showDoorLanding(passage(f,chosenPoint),false);return;}
  if(f?.t)showFallLanding(f,false);
}
function restoreView(){
  const saved=viewHistory.pop();if(!saved)return;
  ({trailGroup,trailRoute,trailStepIndex,trailPicking,trailWardOrigin}=saved);$('trailBook').open=saved.trailOpen;
  ({selected,sheet,mode,mainSurface,sceneDetails,start,end,route,activeLeg,wardRouteStart,zoom,center,sewerFrom,sewerTo,
    roomList,roomIndex,roomOwner,roomTarget,localHint,doorVisit,guidedCells}=saved);
  if(mode==='route'&&(sen!==saved.sen||metDorothy!==saved.metDorothy)){route=directions(start,start===17&&end!==17?9:end);activeLeg=Math.max(0,Math.min(activeLeg,(route?.length||1)-1));}
  render(true,saved.activePart);
  chosen=saved.npc?features.findIndex(f=>f.personId===saved.npc[0]&&f.siteId===saved.npc[1]):saved.chosen;chosenPoint=saved.chosenPoint;focusMap=saved.focusMap;arrival=saved.arrival;manualCamera=saved.manualCamera;activePart=saved.activePart;
  if(mainSurface==='scene'){loadRoom(false,saved.activePart);}
  renderTrailBook();
  $('sceneInfo').scrollTop=saved.detailScroll;$('inspector').scrollTop=saved.bookScroll;
  window.scrollTo(0,saved.scrollY);
}
function drawDoorVisit(){
  let html='';
  if(doorVisit){
    const trip=doorVisit.trip;
    const preview=doorVisit.preview;
    html=preview?'<b>门后预览</b><p>通行条件：'+esc(preview.condition)+'。图中“预”标出这道门的落点。</p>':'<b>穿门落点</b><p>从'+esc(roomNameAt(trip.from,...trip.source))+'来到'+esc(roomNameAt(trip.dest,...trip.point))+'。图上的“到”标出当前站位。</p>';
    if(preview?.mechanism)html+=gateTrailButton(preview.mechanism)+'<button class="subaction" data-preview-source="'+preview.mechanism+'">地图上找开启处 ↗</button>';
    if(doorVisit.refreshSen)html+='<p>返院时 SEN 已随机增加。选择返院后的档位，即可查看望远镜的去向。</p><button class="subaction" id="editArrivalSen">选择返院后的档位</button>';
    if(doorVisit.report)html+='<p><b>'+esc(doorVisit.report)+'</b>'+(doorVisit.original?'。图中“原”是上一次出发的门。':'。')+'</p>';
    const opts=backAtDoor(trip);
    if(!opts.length)html+='<p>'+returnPreview(trip)+'</p>';
    for(const [n,{f,trip:back,d}] of opts.entries()){
      const explanation=(f.branch?f.branch+' · ':'')+returnText(trip,back);
      const pending=doorVisit.refreshSen&&f.rule;
      html+='<p>'+esc(explanation)+'</p><button class="quiet" data-through-back="'+n+'" '+(f.allowed&&!pending?'':'disabled')+'>'+(pending?'等待返院后的 SEN':!f.allowed?(senRules[f.rule]?.label||'需先开通机关'):trip.dir||!d?'回头走这道门 →':'走落点旁的通道 →')+'</button>';
    }
  }
  $('doorVisit').innerHTML=html;$('doorVisit').hidden=!html;
}
function updateFeature(){
  const f=activeFeature();let html=f?'<b>'+esc(f.title)+'</b><br>'+esc(f.desc):'蓝色方块是出口，落差用带箭头的标记表示。';
  const id=roomList[roomIndex],caption=$('sceneCaption');
  if(f?.k==='fogReturn'){
    const tile=chosenPoint?'雾区触发格（'+chosenPoint.join(', ')+'）':'雾区送回点';
    caption.textContent=tile+' · 送回南侧篝火正北两格（'+[f.x,f.y].join(', ')+'）';
    if(chosenPoint)html+='<p><button class="subaction" id="locateFogReturn">定位送回点 ↗</button></p>';
  }else if(f?.k==='npc'){
    const person=npcs[f.personId],site=person.sites[f.siteId];
    caption.textContent=person.name+' · '+roomNameAt(id,f.x,f.y)+(site.rule?' · '+npcCondition(site):'');
    if(person.sites.length>1)html+='<p><button class="subaction" data-npc-locations="'+f.personId+'">查看'+esc(person.name)+'的其他位置 ↗</button></p>';
  }else{
    caption.textContent=doorVisit?.preview?'预览 · '+roomNameAt(id,...doorVisit.trip.point)+'（'+doorVisit.preview.condition+'）':doorVisit?'到达 '+roomNameAt(id,...doorVisit.trip.point)+' · 图中“到”为穿门落点':arrival?'落点 · '+plans[id].n:roomTarget?roomOwner:'';
  }
  caption.hidden=!caption.textContent;
  for(const [id,x,y] of f?.sources||[])html+='<button class="subaction" data-other-end="'+[id,x,y].join('/')+'">查看来处 · '+esc(roomNameAt(id,x,y))+' ↗</button>';
  if(f?.mechanism)html+=gateTrailButton(f.mechanism)+'<button class="subaction" data-open-source="'+f.mechanism+'">地图上找开启处 ↗</button>';
  if(f?.activates){const d=mechanisms[f.activates];html+='<p>'+esc(d.text)+'</p><button class="subaction" data-open-gate="'+f.activates+'">看它打开哪扇门 ↗</button>';}
  if(f?.source)html+='<button class="subaction" data-other-end="'+f.source.join('/')+'">定位联动的另一处 ↗</button>';
  if(f?.control)html+='<button class="subaction" data-open-gate="'+f.control+'">看它打开哪扇门 ↗</button><label class="storyChoice"><input type="checkbox" data-mech-state="'+f.control+'" '+(openedMechanisms.has(f.control)?'checked':'')+'>按已开通显示</label>';
  if(arrival)html='<b>落点</b><br>由'+esc(arrival.from)+'落到此处。'+(arrival.needsRing?'该段下落须戴柴郡猫戒指。':'');
  if(f?.k==='port'){
    const t=passage(f,chosenPoint);
    if(f.branch){
      html+='<p>此门的去向随进度改变。</p>';
      for(const other of features.filter(v=>v.k==='port'&&v.doorIndex!==f.doorIndex&&v.branch&&v.cells.some(c=>c[0]===t.source[0]&&c[1]===t.source[1]))){
        html+='<button class="subaction" data-variant="'+other.doorIndex+'">查看另一去向 · '+esc(other.branch)+' ↗</button>';
      }
    }
    const pending=doorVisit?.refreshSen&&f.rule;
    html+='<p class="doorDetail">'+returnPreview(t)+'</p><button class="quiet" id="followDoor" '+(f.allowed&&!pending?'':'disabled')+'>'+(pending?'请选择返院后的档位':f.allowed?'穿过此门，看落点 →':'当前条件不通')+'</button>';
  }
  if(f?.t)html+='<br><button class="subaction" id="seeLanding">查看落点位置 ↗</button>';
  if(f||arrival||doorVisit)html+='<br><button class="subaction" id="planFocus">'+(focusMap?'看完整场景':'放大此处')+'</button>';
  $('featureInfo').innerHTML=html;drawDoorVisit();scheduleSaveState();
}
function renderLocalWalk(){
  const id=roomList[roomIndex];sewerWalk=null;
  if(id!==56){$('localPathFields').innerHTML='';return;}
  const opts=index=>sewerNames.map((n,i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+n+'</option>').join('');
  sewerWalk=sewerPath(sewerFrom,sewerTo);
  $('localPathFields').innerHTML='<h3>下水道走法</h3><label class="field">入口<select id="sewerFrom">'+opts(sewerFrom)+'</select></label><label class="field">去向<select id="sewerTo">'+opts(sewerTo)+'</select></label><p>'+(
    sewerFrom===sewerTo?'入口与去向相同。':sewerWalk?(sewerWalk.needsRing?'当前路线经过长平台，红色虚线处下跳前须戴柴郡猫戒指。':'沿高亮路线步行，绿色虚线处可以直接跳下。'):sewerFrom===3?'底层无法沿落差向上返回。先从鱼市场离开。':'这两个落点之间没有已核实的通路。')+'</p>';
}
function drawPlan(){
  if(!roomList.length||mainSurface!=='scene')return;
  const id=roomList[roomIndex],p=plans[id],c=$('plan'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,2),cw=Math.round(w*dpr),ch=Math.round(h*dpr);
  if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}
  const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
  const crop=p.crop||null,slice=p.rooms?.length>1?currentPart():null,frame=slice?partFrame(slice):crop||sceneArt.scenes[id].frame||[0,0,p.w,p.h],base=Math.min((w-20)/frame[2],(h-20)/frame[3],40);
  const f=activeFeature(),point=arrival?.point||(f?.k==='fogReturn'&&chosenPoint)||(f?[f.x,f.y]:doorVisit?.trip.point);
  const defaultCenter=[frame[0]+frame[2]/2,frame[1]+frame[3]/2];
  const fitted=!manualCamera&&!(focusMap&&point);
  let scale=base,center=defaultCenter;
  if(manualCamera){scale=manualCamera.scale;center=manualCamera.center;}
  else if(focusMap&&point){scale=Math.max(base,24);center=[point[0]+.5,point[1]+.5];}
  const bounds=crop||[0,0,p.w,p.h];
  const origin=(size,index)=>{
    const preferred=size/2-center[index]*scale;
    if(fitted)return preferred;
    const start=bounds[index],span=bounds[index+2];
    return span*scale<size?(size-span*scale)/2-start*scale:Math.max(size-8-(start+span)*scale,Math.min(8-start*scale,preferred));
  };
  const ox=origin(w,0),oy=origin(h,1);
  localSize={ox,oy,scale,base,w,h};
  function clipPart(){
    if(slice){ctx.beginPath();for(const [x,y,cw,ch] of slice.rects)ctx.rect(ox+x*scale,oy+y*scale,cw*scale,ch*scale);ctx.clip();}
    else if(crop){ctx.beginPath();ctx.rect(ox+crop[0]*scale,oy+crop[1]*scale,crop[2]*scale,crop[3]*scale);ctx.clip();}
  }
  ctx.fillStyle='#101411';ctx.fillRect(0,0,w,h);ctx.save();clipPart();
  const ready=drawSceneArt(ctx,id,ox,oy,scale,w,h,dpr);
  if(p.fogReturn)paintFogBoundary(ctx,p.fogReturn,p.w,ox,oy,scale);
  ctx.restore();
  $('fogLegend').hidden=!p.fogReturn;
  const layer=heightLayers[id];
  $('layerLegend').hidden=!layer;
  const ls=$('layerSwitch');ls.hidden=!layer;
  if(layer){
    ls.querySelector('[data-layer="ground"]').setAttribute('aria-pressed',String(layer.kind==='ground'));
    ls.querySelector('[data-layer="roof"]').setAttribute('aria-pressed',String(layer.kind==='roof'));
  }
  c.dataset.scene=id;c.dataset.ready=String(ready);$('artStatus').hidden=ready;
  $('artFit').setAttribute('aria-pressed',String(fitted));
  $('artTone').setAttribute('aria-pressed',String(!neutralArt));$('artTone').hidden=!p.tone;
  $('artMarks').setAttribute('aria-pressed',String(showMarkers));$('artMinus').disabled=scale<=base+.001;$('artPlus').disabled=scale>=80;
  $('artRoads').setAttribute('aria-pressed',String(showWalkways));
  labelHits=[];
  function xy(x,y){return [ox+(x+.5)*scale,oy+(y+.5)*scale];}
  function segment(a,b,col,dash,width){ctx.beginPath();ctx.setLineDash(dash);ctx.moveTo(...xy(...a));ctx.lineTo(...xy(...b));ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([]);}
  if(showWalkways){
    let highlight=null;
    if(id===56&&sceneDetails)highlight=sewerWalk;
    else if(f&&roomTarget&&senAllows(legRule(roomTarget))&&(f.k==='port'&&f.allowed||['control','site','guideSite','fire'].includes(f.k))){
      const start=entries[0]||p.fire[0];if(start)highlight=routeOnRoads(id,start,[f.x,f.y],f.doorIndex??null);
    }
    ctx.save();clipPart();paintWalkways(ctx,id,xy,scale,highlight);ctx.restore();
  }
  const colors={port:'#345f80',inlet:'#44867a',boundary:'#345f80',fire:'#b46a2a',ring:'#ae4733',safe:'#367d62',chess:'#805768',site:'#427567',guideSite:'#966524',control:'#b77920',gateNote:'#bd874d',npc:'#744789',fogReturn:'#a33f35',otherLayer:'#566f87'};
  function mark(feat,active){
    if(!feat||feat.routeOnly||!isVisibleFeature(feat)||!markerEnabled(feat))return;const [x,y]=xy(feat.x,feat.y),size=Math.max(2.6,Math.min(6.5,scale*.72));
    ctx.fillStyle=colors[feat.k];ctx.strokeStyle='#fffdf2';ctx.lineWidth=1;
    if(feat.k==='port'&&active&&feat.cells.length>1){
      ctx.save();ctx.globalAlpha=.33;ctx.fillStyle=feat.allowed?colors.port:'#805768';
      for(const [px,py] of feat.cells){const [sx,sy]=xy(px,py);ctx.fillRect(sx-scale/2,sy-scale/2,scale,scale);}ctx.restore();
    }
    if(feat.k==='inlet'){
      ctx.beginPath();ctx.moveTo(x,y-size);ctx.lineTo(x+size,y);ctx.lineTo(x,y+size);ctx.lineTo(x-size,y);ctx.closePath();ctx.fill();ctx.stroke();
    }else if(feat.points){
      for(const [px,py] of feat.points){const [tx,ty]=xy(px,py);ctx.globalAlpha=active?1:.7;ctx.fillRect(tx-scale*.51,ty-scale*.45,scale*1.03,Math.max(2,scale*.9));}ctx.globalAlpha=1;
      ctx.beginPath();ctx.moveTo(x-size,y-size/2);ctx.lineTo(x+size,y-size/2);ctx.lineTo(x,y+size);ctx.closePath();ctx.fill();ctx.stroke();
    }else if(feat.k==='port'&&feat.allowed===false){ctx.fillStyle='#f3e9e4';ctx.fillRect(x-size,y-size,2*size,2*size);ctx.strokeStyle='#805768';ctx.strokeRect(x-size,y-size,2*size,2*size);ctx.beginPath();ctx.moveTo(x-size,y-size);ctx.lineTo(x+size,y+size);ctx.moveTo(x+size,y-size);ctx.lineTo(x-size,y+size);ctx.stroke();}
    else if(feat.k==='otherLayer'){
      ctx.save();ctx.fillStyle='rgba(219,228,236,.92)';ctx.strokeStyle='#4f6982';ctx.lineWidth=1.4;ctx.setLineDash([3,2]);
      ctx.fillRect(x-size,y-size,2*size,2*size);ctx.strokeRect(x-size,y-size,2*size,2*size);ctx.restore();
    }
    else if(feat.k==='port'||feat.k==='boundary'){if(feat.condition)ctx.fillStyle='#97642e';ctx.fillRect(x-size,y-size,2*size,2*size);ctx.strokeRect(x-size,y-size,2*size,2*size);}
    else{ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();ctx.stroke();}
    if(active){ctx.beginPath();ctx.strokeStyle='#512e3b';ctx.lineWidth=2;ctx.arc(x,y,size+4,0,Math.PI*2);ctx.stroke();}
  }
  // Two destinations share the hospital doorway. Keep the usable marker on top.
  for(const feat of features.filter(f=>f.k==='inlet'))mark(feat,false);
  for(const feat of features.filter(f=>f.allowed===false))mark(feat,false);
  for(const feat of features.filter(f=>f.allowed!==false&&f.k!=='inlet'))mark(feat,false);
  for(const [x,y] of entries){
    const [sx,sy]=xy(x,y);ctx.beginPath();ctx.arc(sx,sy,7,0,Math.PI*2);ctx.fillStyle='#faf7e9';ctx.fill();ctx.strokeStyle='#345549';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#345549';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('进',sx,sy+.5);
  }
  if(f?.t&&f.t[0]===id){segment([f.x,f.y],f.t.slice(1),'#583648',[3,3],1.8);const [x,y]=xy(f.t[1],f.t[2]);ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.strokeStyle='#583648';ctx.lineWidth=2;ctx.stroke();}
  mark(f,true);
  if(f?.k==='fogReturn'&&chosenPoint){
    const [x,y]=chosenPoint;ctx.strokeStyle='#fff7d9';ctx.lineWidth=2;
    ctx.strokeRect(ox+x*scale,oy+y*scale,scale,scale);
  }
  if(doorVisit){
    for(const [point,label,color] of [[doorVisit.original,'原','#71576a'],[doorVisit.trip.point,doorVisit.preview?'预':'到',doorVisit.preview?'#78586d':'#335f50']]){
      if(!point)continue;
      const [x,y]=xy(...point);ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#fff9ed';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#fffbed';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y+.5);
    }
  }
  if(arrival){const [x,y]=xy(...arrival.point);ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.lineWidth=3;ctx.strokeStyle='#583648';ctx.stroke();}
  const labels=[];
  for(const [index,feat] of features.entries()){
    const current=chosen===index;
    if(feat.routeOnly||!isVisibleFeature(feat)||!markerEnabled(feat))continue;
    if(feat.k==='inlet'&&!current)continue;
    if(feat.k==='ring'&&!feat.mapLabel)continue;
    if(!['port','inlet','boundary','fire','ring','site','control'].includes(feat.k)&&!feat.mapLabel&&!(feat.k==='gateNote'&&(id===134||feat.source))&&!current)continue;
    let text=feat.k==='fire'?'篝火':feat.k==='port'?
      feat.mapLabel:feat.title;
    if(feat.t&&feat.mapLabel)text=feat.mapLabel;
    if(feat.k==='boundary'||feat.k==='npc'||feat.k==='fogReturn'||feat.k==='otherLayer')text=feat.mapLabel;
    if(id===5&&feat.dest===2)text=feat.x>57?'北区 · 东侧小路':'北区 · 主路';
    if(feat.k==='port'&&feat.allowed===false)text+=' ×';
    const [sx,sy]=xy(current&&f?f.x:feat.x,current&&f?f.y:feat.y);
    const bossDoor=activePart==='floor2'&&feat.x===42&&feat.y===5||activePart==='floor3'&&feat.x===30&&feat.y===44||activePart==='floor4'&&feat.dest===85;
    labels.push({x:sx,y:sy,text,index,condition:feat.k==='ring'?null:feat.condition,inlet:feat.k==='inlet',door:feat.k==='port'||feat.k==='boundary',disabled:feat.allowed===false,fire:feat.k==='fire',ring:feat.k==='ring',otherLayer:feat.k==='otherLayer',priority:current?-1:bossDoor?0:feat.k==='port'||feat.k==='boundary'?1:feat.k==='inlet'?3:2});
  }
  labels.sort((a,b)=>a.priority-b.priority);
  const toolsBox=$('artFit').parentElement,reserved=[{x:0,y:h-toolsBox.offsetHeight-14,w:toolsBox.offsetWidth+14,h:toolsBox.offsetHeight+14}];
  for(const feat of features)if(feat.k==='inlet'&&!feat.routeOnly&&isVisibleFeature(feat)){
    const [x,y]=xy(feat.x,feat.y);reserved.push({x:x-4,y:y-4,w:8,h:8});
  }
  for(const v of [doorVisit?.original,doorVisit?.trip.point,arrival?.point,...entries])if(v){
    const [x,y]=xy(...v);reserved.push({x:x-8,y:y-8,w:16,h:16});
  }
  labelHits=paintPinLabels(ctx,labels,w,h,reserved);
  scheduleSaveState();
}
function selectFeature(i,point=null){chosen=i;chosenPoint=point;arrival=null;$('feature').value=String(i);updateFeature();drawPlan();}
function markerEnabled(f){return f.k==='npc'||f.k==='guideSite'?f===features[chosen]:showMarkers||['port','inlet','boundary','ring','safe','fogReturn'].includes(f.k);}
function navigateRoom(index,part=null,record=true){
  if(record&&(index!==roomIndex||part&&part!==activePart))rememberView();
  const step=guideStep(roomIndex),f=activeFeature();
  if(step&&f?.k==='port'&&f.doorIndex===step[1])guidedCells[roomIndex]=physicalCell(f,chosenPoint).slice(0,2);
  roomIndex=index;manualCamera=null;doorVisit=null;arrival=null;
  if(roomTarget||!places[selected].scenes.includes(roomList[index]))selectScenePlace(roomList[index]);
  render(true,part);
  syncWardBook();
}
let searchScope='all';
function normalizedName(s){return s.normalize('NFKC').toLowerCase().replace(/[\s·・.（）()－-]/g,'');}
function npcCondition(site){
  if(site.rule&&!senAllows(site.rule))return '当前档位不出现（需 '+senRules[site.rule].label+'）';
  if(site.quiet&&currentSenBand()===1)return '此档位可能无法正常交谈';
  return site.rule?'出现条件 '+senRules[site.rule].label:'';
}
function npcResults(query){
  if(!query&&searchScope!=='npc')return '';
  const terms=query.split(/\s+/).map(normalizedName).filter(Boolean);
  const named=npcs.some(p=>terms.some(t=>normalizedName(p.name+' '+p.aliases).includes(t)));
  const rows=[];
  for(const [personId,person] of npcs.entries()){
    const names=normalizedName(person.name+' '+person.aliases);
    if(!query){
      rows.push('<button class="result" data-person="'+personId+'"><b>'+esc(person.name)+'</b><small>'+person.sites.length+' 处 ›</small></button>');
      continue;
    }
    if((named||searchScope!=='npc')&&!terms.some(t=>names.includes(t)))continue;
    const sites=[];
    for(const [siteId,site] of person.sites.entries()){
      const {scene,x,y}=site,room=roomNameAt(scene,x,y),region=nameOf(scenePlace(scene,[x,y]));
      const address=region===room?room:region+' › '+room;
      const matches=normalizedName(address+' '+site.note);
      if(!terms.every(t=>names.includes(t)||matches.includes(t)))continue;
      const condition=npcCondition(site),status=condition?'<span class="npcCondition'+(site.rule&&!senAllows(site.rule)?' restricted':'')+'">'+esc(condition)+'</span>':'';
      sites.push('<button class="result npcResult" data-npc="'+personId+'" data-site="'+siteId+'"><span><b>'+esc(address)+'</b><span class="npcNote">'+esc(site.note)+'</span>'+status+'</span><span aria-hidden="true">›</span></button>');
    }
    if(sites.length)rows.push('<section class="npcGroup" aria-label="'+esc(person.name)+'"><h3>'+esc(person.name)+' <small>NPC · '+sites.length+' 处</small></h3>'+sites.join('')+'</section>');
  }
  return rows.join('');
}
function openNpc(personId,siteId){
  const site=npcs[personId].sites[siteId],{scene,x,y}=site;
  openLocal([scene],'',null,null,partAt(scene,x,y)?.key,[x,y]);
  const i=features.findIndex(f=>f.personId===personId&&f.siteId===siteId);
  selectFeature(i);revealScene();
}
function search(){
  const q=$('searchBox').value.trim().toLocaleLowerCase();
  const ids=Object.keys(places).filter(id=>(nameOf(id)+' '+(alias[id]||'')+(+id===85?' 伊迪丝 伊迪斯 病栋boss 精神病栋boss 大鹫':'')).toLocaleLowerCase().includes(q)).sort((a,b)=>q?nameOf(a).indexOf(q)-nameOf(b).indexOf(q):sheetFor(+a)-sheetFor(+b));
  const parts=q?[...wardRooms().values()].filter(z=>z.key!=='isolation'&&('精神病栋 '+z.name+(['floor2','floor3','floor4'].includes(z.key)?' 分层走廊':'')+(z.id===67?' 病室':'')).includes(q)):[];
  const rooms=q?Object.entries(plans).filter(([id,p])=>!p.rooms&&p.n.includes(q)&&p.n!==places[id]?.name):[];
  const locations=searchScope==='npc'?'':ids.map(id=>'<button class="result" data-result="'+id+'"><b>'+nameOf(id)+'</b><small>'+sheets[sheetFor(+id)].tab+' ›</small></button>').join('')+parts.map(z=>'<button class="result" data-part="'+z.key+'"><b>'+esc(z.name)+'</b><small>精神病栋 ›</small></button>').join('')+rooms.map(([id,p])=>'<button class="result" data-scene="'+id+'"><b>'+esc(p.n)+'</b><small>'+esc(nameOf(scenePlace(+id)))+' ›</small></button>').join('');
  $('matches').innerHTML=(['all','npc'].includes(searchScope)?npcResults(q):'')+(['all','trail'].includes(searchScope)?trailMatches(q,searchScope==='all'?locations:''):locations)||'<p class="empty">没有匹配结果，可以试试简称或换一个搜索范围。</p>';
  $('matches').scrollTop=0;
  for(const b of $('searchDialog').querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',String(b.dataset.kind===searchScope));
}
function showSearch(query='',scope='all'){searchScope=scope;$('searchBox').value=query;search();if(!$('searchDialog').open)$('searchDialog').showModal();$('searchBox').focus();}
let dropFilter='all';
function showDropList(filter){
  dropFilter=filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
  $('dropList').innerHTML=Object.entries(plans).filter(([,p])=>p.falls.some(f=>filter==='all'||f.k===filter)).map(([id,p])=>{
    const count=k=>p.falls.filter(f=>f.k===k).length;
    const note=[count('ring')?'须戒指 '+count('ring'):'',count('safe')?'可直接跳 '+count('safe'):''].filter(Boolean).join(' · ');
    return '<button class="result" data-drop-room="'+id+'"><b>'+esc(p.n)+'</b><small>'+note+' ›</small></button>';
  }).join('');
}
$('fallIndex').onclick=()=>{showDropList('all');$('dropsDialog').showModal();};
$('dropsDialog').addEventListener('click',e=>{
  const filter=e.target.closest('[data-filter]');if(filter)showDropList(filter.dataset.filter);
  const loc=e.target.closest('[data-drop-room]');if(!loc)return;const id=+loc.dataset.dropRoom;
  $('dropsDialog').close();openLocal([id],'色带标出可踏出的边缘。选中标记后可以查看落点和戒指要求。',plans[id].n+' · 落差');
  selectFeature(features.findIndex(f=>['ring','safe'].includes(f.k)&&(dropFilter==='all'||f.k===dropFilter)));
});
function scrollBook(){if(innerWidth<=720)(mainSurface==='scene'?$('sceneMount'):$('book')).scrollIntoView({block:'nearest'});}
$('searchBox').oninput=search;$('findOpen').onclick=()=>showSearch();$('aboutOpen').onclick=$('aboutFoot').onclick=()=>$('aboutDialog').showModal();
$('searchDialog').querySelector('.searchKinds').onclick=e=>{const b=e.target.closest('[data-kind]');if(b){searchScope=b.dataset.kind;search();$('searchBox').focus();}};
$('searchBox').onkeydown=e=>{
  if(e.isComposing||!['ArrowDown','Enter'].includes(e.key))return;
  const first=$('matches').querySelector('button');if(!first)return;
  e.preventDefault();if(e.key==='ArrowDown')first.focus();else first.click();
};
for(const dlg of document.querySelectorAll('dialog')){dlg.querySelector('.close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();showSearch();}});
$('matches').onclick=e=>{const b=e.target.closest('button.result');if(!b)return;
  if(b.dataset.person!==undefined){showSearch(npcs[+b.dataset.person].name,'npc');return;}
  $('searchDialog').close();
  if(b.dataset.trailGroup!==undefined){
    const g=+b.dataset.trailGroup,r=+b.dataset.trailRoute,n=+b.dataset.trailStep;
    if(n===0&&trails.groups[g].routes[r].common)startCommonTrail(g,r);else showTrail(g,r,n);
    return;
  }
  if(b.dataset.npc!==undefined){openNpc(+b.dataset.npc,+b.dataset.site);return;}
  if(b.dataset.part){const z=wardRooms().get(b.dataset.part);place([20,21,70].includes(z.id)?(z.id===21?20:z.id):12);navigateRoom(roomList.indexOf(z.id),z.key,false);}
  else if(b.dataset.scene)openLocal([+b.dataset.scene]);
  else place(+b.dataset.result);scrollBook();};
$('sheets').onclick=e=>{const b=e.target.closest('[data-sheet]');if(!b||+b.dataset.sheet===sheet)return;
  rememberView();sheet=+b.dataset.sheet;
  if(mainSurface==='scene'&&!sheets[sheet].dots[selected]){
    selected=sheets[sheet].focus;sceneDetails=false;setRooms(places[selected].scenes,places[selected].info,nameOf(selected),null);fit(selected);render(true);
  }else{if(mainSurface==='world'&&!sheets[sheet].dots[selected]&&mode==='place'){selected=sheets[sheet].focus;setRooms(places[selected].scenes,places[selected].info,nameOf(selected),null);}fit(selected);render();}};
$('viewScene').onclick=()=>{if(mainSurface!=='scene')rememberView();if(!sheets[sheet].dots[selected])sheet=sheetFor(selected);mainSurface='scene';mode='place';render();};
$('viewWorld').onclick=()=>{if(mainSurface!=='world')rememberView();mainSurface='world';fit(null,false);render();};
$('dockPlace').onchange=e=>place(+e.target.value,false);
$('undoDoor').onclick=restoreView;
for(const el of [$('sen'),$('localSen')]){
  for(const [key,label] of Object.entries(senBands))el.add(new Option(label,key));
  el.value=String(currentSenBand());
  el.onchange=changeSen;
}
document.addEventListener('change',e=>{if(e.target.matches('[data-dorothy]')){metDorothy=e.target.checked;refreshSen();}});
$('placeMode').onclick=()=>{sceneDetails=false;mode='place';if(!sheets[sheet].dots[selected])sheet=sheetFor(selected);render();};
$('detailsMode').onclick=()=>{if(mainSurface!=='scene')rememberView();sceneDetails=true;mainSurface='scene';if(!sheets[sheet].dots[selected])sheet=sheetFor(selected);render();};
$('routeMode').onclick=()=>{if(mainSurface!=='world'||mode!=='route')rememberView();sceneDetails=false;mode='route';mainSurface='world';recalc();};
$('inspector').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.roomExit!==undefined){useMapFeature(+b.dataset.roomExit,null,true);return;}
  if(b.dataset.roadMechanism){const k=b.dataset.roadMechanism;focusMapObject(...mechanisms[k].src,k);return;}
  if(b.dataset.go){const l=outgoing(selected,true).find(item=>item.to===+b.dataset.go);if(l)jumpToLegEnd(l);}
  if(b.dataset.road){const l=outgoing(selected,true).find(item=>item.index===+b.dataset.road);if(l)openRoad(l);}
  if(b.dataset.leg!==undefined){goLeg(+b.dataset.leg);inspectRoute();if(innerWidth<=720)$('mapFrame').scrollIntoView({block:'center'});}
  if(b.dataset.localleg!==undefined)openRoad(route[+b.dataset.localleg]);
  if(b.dataset.action==='depart'){rememberView();sceneDetails=false;start=selected;if(start===12)wardRouteStart=activePart||'desk';if(end===start)end=start===5?25:5;mode='route';recalc();}
  if(b.dataset.action==='swap'){[start,end]=[end,start];recalc();}
  if(b.dataset.action==='afterMoon'){start=9;recalc();$('sen').focus();}
  if(b.dataset.action==='home'){rememberView();sceneDetails=false;start=selected;end=101;mode='route';recalc();}
  if(b.dataset.action==='local'){
    if(mainSurface!=='scene')rememberView();
    mainSurface='scene';sceneDetails=true;if(!sheets[sheet].dots[selected])sheet=sheetFor(selected);render();
    if(innerWidth<=720)$('book').scrollIntoView({block:'start'});
  }
});
$('inspector').addEventListener('change',e=>{if(e.target.id==='start'){start=+e.target.value;wardRouteStart='desk';}else if(e.target.id==='end')end=+e.target.value;else if(e.target.id==='wardOrigin')wardRouteStart=e.target.value;else return;recalc();});
const wsvg=$('world');let moved=false;
wsvg.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,center:[...center]};moved=false;});
wsvg.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4&&!moved){moved=true;wsvg.setPointerCapture(e.pointerId);}
  if(moved){const ratio=1/wsvg.getScreenCTM().a;center=[drag.center[0]-dx*ratio,drag.center[1]-dy*ratio];applyView();}});
window.addEventListener('pointerup',()=>{drag=null;});window.addEventListener('pointercancel',()=>{drag=null;});
wsvg.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(zoom*(e.deltaY<0?1.15:1/1.15));}},{passive:false});
function pickNode(e){const n=e.target.closest('[data-id]');if(n){place(+n.dataset.id,false);scrollBook();}}
wsvg.onclick=e=>{if(!moved)pickNode(e);};wsvg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pickNode(e);}};
$('plus').onclick=()=>setZoom(zoom*1.35);$('minus').onclick=()=>setZoom(zoom/1.35);$('reset').onclick=()=>fit(null,false);
function chooseRoom(value){const [n,key]=value.split(':');navigateRoom(+n,key||null);}
$('room').onchange=e=>chooseRoom(e.target.value);$('roomPrev').onclick=()=>chooseRoom($('room').options[$('room').selectedIndex-1].value);$('roomNext').onclick=()=>chooseRoom($('room').options[$('room').selectedIndex+1].value);$('feature').onchange=e=>useMapFeature(+e.target.value,null,true);
$('layerSwitch').onclick=e=>{
  const b=e.target.closest('[data-layer]');if(!b)return;
  const layer=heightLayers[roomList[roomIndex]];if(!layer)return;
  switchHeightLayer(layer[b.dataset.layer]);
};
$('featureInfo').onclick=e=>{
  if(e.target.id==='locateFogReturn'){rememberView();manualCamera=null;focusMap=true;selectFeature(chosen);revealScene();return;}
  const others=e.target.closest('[data-npc-locations]');if(others){showSearch(npcs[+others.dataset.npcLocations].name,'npc');return;}
  const linked=e.target.closest('[data-other-end]');if(linked){focusMapObject(...linked.dataset.otherEnd.split('/').map(Number));return;}
  const source=e.target.closest('[data-open-source]'),gate=e.target.closest('[data-open-gate]');
  if(source){const k=source.dataset.openSource;focusMapObject(...mechanisms[k].src,k);return;}
  if(gate){const d=mechanisms[gate.dataset.openGate],p=plans[d.dest[0]].ports[d.dest[1]];focusMapObject(d.dest[0],p[1],p[2]);return;}
  const alt=e.target.closest('[data-variant]');if(alt){useMapFeature(+alt.dataset.variant,chosenPoint,true);return;}
  if(e.target.id==='followDoor'){const f=activeFeature();if(f?.k==='port'&&f.allowed)showDoorLanding(passage(f,chosenPoint));}
  if(e.target.id==='planFocus'){manualCamera=null;focusMap=!focusMap;updateFeature();drawPlan();}
  if(e.target.id==='seeLanding')showFallLanding(activeFeature());
};
$('doorVisit').onclick=e=>{
  const source=e.target.closest('[data-preview-source]');if(source){const k=source.dataset.previewSource;focusMapObject(...mechanisms[k].src,k);return;}
  if(e.target.id==='editArrivalSen'){$('localSen').focus();return;}
  const b=e.target.closest('[data-through-back]');if(!b||!doorVisit)return;
  const option=backAtDoor(doorVisit.trip)[+b.dataset.throughBack];if(option?.f.allowed)showDoorLanding(option.trip);
};
$('localPathFields').onchange=e=>{if(e.target.id==='sewerFrom')sewerFrom=+e.target.value;else sewerTo=+e.target.value;renderLocalWalk();drawPlan();};
function zoomScene(value,anchor=null){
  if(!localSize)return;const {w,h,ox,oy,scale,base}=localSize;
  const [x,y]=anchor||[w/2,h/2],newScale=Math.max(Math.min(base,32),Math.min(80,value));
  if(Math.abs(newScale-base)<.01){manualCamera=null;focusMap=false;}
  else{manualCamera={scale:newScale,center:[(x-ox)/scale+(w/2-x)/newScale,(y-oy)/scale+(h/2-y)/newScale]};focusMap=false;}
  drawPlan();
}
const planCanvas=$('plan'),touches=new Map();let gesture=null,planMoved=false;
function canvasCoords(e){const r=planCanvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];}
function beginGesture(){
  if(!touches.size||!localSize){gesture=null;return;}
  const pts=[...touches.values()],a=pts[0],b=pts[1]||a;
  const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],{ox,oy,scale}=localSize;
  gesture={mid,scale,distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),world:[(mid[0]-ox)/scale,(mid[1]-oy)/scale]};
}
planCanvas.onpointerdown=e=>{
  if(e.button!==0||!localSize)return;
  if(!touches.size)planMoved=false;
  touches.set(e.pointerId,canvasCoords(e));planCanvas.setPointerCapture(e.pointerId);beginGesture();
};
planCanvas.onpointermove=e=>{
  if(!touches.has(e.pointerId)||!gesture)return;
  touches.set(e.pointerId,canvasCoords(e));const pts=[...touches.values()],a=pts[0],b=pts[1]||a,mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(pts.length===1&&!planMoved&&Math.hypot(mid[0]-gesture.mid[0],mid[1]-gesture.mid[1])<4)return;
  planMoved=true;focusMap=false;
  const scale=pts.length===1?gesture.scale:Math.min(80,Math.max(localSize.base,gesture.scale*Math.hypot(a[0]-b[0],a[1]-b[1])/gesture.distance));
  manualCamera={scale,center:[gesture.world[0]+(localSize.w/2-mid[0])/scale,gesture.world[1]+(localSize.h/2-mid[1])/scale]};schedulePlanDraw();
};
planCanvas.onpointerup=planCanvas.onpointercancel=e=>{touches.delete(e.pointerId);beginGesture();};
planCanvas.addEventListener('wheel',e=>{e.preventDefault();zoomScene(localSize.scale*(e.deltaY<0?1.2:1/1.2),canvasCoords(e));},{passive:false});
$('artPlus').onclick=()=>zoomScene(localSize.scale*1.4);$('artMinus').onclick=()=>zoomScene(localSize.scale/1.4);
$('artFit').onclick=()=>{manualCamera=null;focusMap=false;updateFeature();drawPlan();};
$('artNative').onclick=()=>zoomScene(32);
$('artMarks').onclick=()=>{showMarkers=!showMarkers;drawPlan();};
$('artRoads').onclick=()=>{showWalkways=!showWalkways;drawPlan();};
$('artTone').onclick=()=>{neutralArt=!neutralArt;drawPlan();};
planCanvas.onkeydown=e=>{
  if(e.key==='+'||e.key==='='){e.preventDefault();$('artPlus').click();}
  else if(e.key==='-'){e.preventDefault();$('artMinus').click();}
  else if(e.key==='Home'){e.preventDefault();$('artFit').click();}
  else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&localSize){
    e.preventDefault();const {ox,oy,scale,w,h}=localSize;
    const dx=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0,dy=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;
    manualCamera={scale,center:[(w/2-ox+dx*w*.15)/scale,(h/2-oy+dy*h*.15)/scale]};drawPlan();
  }
};
planCanvas.onclick=e=>{
  if(planMoved||!localSize)return;
  const [mx,my]=canvasCoords(e),{ox,oy,scale}=localSize;
  const label=labelHits.find(b=>mx>=b.x&&my>=b.y&&mx<=b.x+b.w&&my<=b.y+b.h);
  const p=plans[roomList[roomIndex]];
  if(!label&&p.fogReturn){
    const x=Math.floor((mx-ox)/scale),y=Math.floor((my-oy)/scale);
    if(x>=0&&x<p.w&&y>=0&&y<p.h&&p.fogReturn.cells.includes(y*p.w+x)){
      useMapFeature(features.findIndex(f=>f.k==='fogReturn'),[x,y]);return;
    }
  }
  let best=label?.index??-1,point=null,min=Math.max(8,Math.min(18,scale*.9));
  if(!label)features.forEach((f,i)=>{if(!isVisibleFeature(f)||!markerEnabled(f))return;for(const [x,y] of f.cells||f.points||[[f.x,f.y]]){
    const dist=Math.hypot(mx-ox-(x+.5)*scale,my-oy-(y+.5)*scale);
    if(dist<min||(dist===min&&best>=0&&features[best].allowed===false&&f.k==='port'&&f.allowed)){best=i;point=[x,y];min=dist;}
  }});
  if(best<0)return;
  useMapFeature(best,features[best].k==='fogReturn'?null:point,!!label);
};
new ResizeObserver(schedulePlanDraw).observe($('planWrap'));
const STORAGE_KEY='blacksouls2-atlas-state-v1';
let persistTimer=0,persistSuspended=false;
function validPoint(pt){return Array.isArray(pt)&&pt.length===2&&Number.isFinite(pt[0])&&Number.isFinite(pt[1]);}
function validCamera(cam){return cam&&Number.isFinite(cam.scale)&&cam.scale>0&&validPoint(cam.center)?{scale:cam.scale,center:[cam.center[0],cam.center[1]]}:null;}
function serializeTarget(t){
  if(!t)return null;
  if(t.ward?.length)return {kind:'ward',origin:t.ward[0].key,goal:t.ward.at(-1).key,required:t.required??null,wardBook:!!t.wardBook,begin:validPoint(t.begin)?t.begin:null};
  if(t.trailRef)return {kind:'trail',g:t.trailRef.g,r:t.trailRef.r,n:t.trailRef.n};
  if(t.r?.kind==='fire')return {kind:'fire',id:t.back?t.to:t.from,back:!!t.back};
  if(typeof t.index==='number'&&t.index>=0)return {kind:'road',index:t.index,from:t.from,to:t.to,back:!!t.back,begin:validPoint(t.begin)?t.begin:null,preset:!!t.preset};
  return null;
}
function deserializeTarget(spec){
  if(!spec||typeof spec!=='object')return null;
  if(spec.kind==='ward'){
    if(!wardRooms().has(spec.origin)||!wardRooms().has(spec.goal))return null;
    return buildWardTarget(spec.origin,spec.goal,spec.required||null,!!spec.wardBook,validPoint(spec.begin)?spec.begin:null);
  }
  if(spec.kind==='trail'){
    const built=buildTrailTarget(spec.g,spec.r,spec.n);
    return built?built.leg||built.target:null;
  }
  if(spec.kind==='fire')return campSites.has(spec.id)?fireLeg(spec.id,!!spec.back):null;
  if(spec.kind==='road'){
    const matches=r=>spec.back?r.b===spec.from&&r.a===spec.to&&r.r:r.a===spec.from&&r.b===spec.to;
    let index=Number.isInteger(spec.index)?spec.index:-1,r=roads[index];
    if(!r||!matches(r)){index=roads.findIndex(matches);r=roads[index];}
    if(!r)return null;
    const leg={from:spec.from,to:spec.to,r,index,back:!!spec.back};
    leg.text=describeLeg(leg);
    if(validPoint(spec.begin))leg.begin=spec.begin;
    if(spec.preset)leg.preset=true;
    return leg;
  }
  return null;
}
function featureMeta(f){
  if(!f)return null;
  return {k:f.k,x:f.x,y:f.y,dest:f.dest??null,doorIndex:f.doorIndex??null,personId:f.personId??null,siteId:f.siteId??null,control:f.control??null,guideKey:f.guideKey??null,otherScene:f.otherScene??null,otherDoorIndex:f.otherDoorIndex??null};
}
function matchFeature(meta,fallbackIndex){
  if(meta&&typeof meta==='object'){
    let idx=-1;
    if(meta.k==='npc')idx=features.findIndex(f=>f.k==='npc'&&f.personId===meta.personId&&f.siteId===meta.siteId);
    else if(meta.k==='port')idx=features.findIndex(f=>f.k==='port'&&f.x===meta.x&&f.y===meta.y&&f.dest===meta.dest&&(meta.doorIndex===null||f.doorIndex===meta.doorIndex));
    else if(meta.k==='otherLayer')idx=features.findIndex(f=>f.k==='otherLayer'&&f.otherScene===meta.otherScene&&f.otherDoorIndex===meta.otherDoorIndex);
    else if(meta.k==='control')idx=features.findIndex(f=>f.k==='control'&&f.control===meta.control&&f.x===meta.x&&f.y===meta.y);
    else if(meta.k==='guideSite')idx=features.findIndex(f=>f.k==='guideSite'&&f.guideKey===meta.guideKey);
    else idx=features.findIndex(f=>f.k===meta.k&&f.x===meta.x&&f.y===meta.y);
    if(idx>=0)return idx;
  }
  return Number.isInteger(fallbackIndex)&&fallbackIndex>=0&&fallbackIndex<features.length?fallbackIndex:-1;
}
function sanitizeDoorVisit(raw){
  if(!raw||typeof raw!=='object'||!raw.trip)return null;
  const t=raw.trip;
  if(!plans[t.from]?.doorInfo?.[t.door]||!plans[t.dest]||!validPoint(t.source)||!validPoint(t.point))return null;
  const trip={from:t.from,door:t.door,source:[...t.source],dest:t.dest,point:[...t.point],dir:t.dir??0};
  const preview=raw.preview&&typeof raw.preview==='object'?{condition:String(raw.preview.condition||''),mechanism:raw.preview.mechanism||undefined}:undefined;
  return {trip,preview,original:validPoint(raw.original)?[...raw.original]:null,report:String(raw.report||''),refreshSen:!!raw.refreshSen};
}
function sanitizeArrival(raw){
  if(!raw||typeof raw!=='object'||!validPoint(raw.point))return null;
  return {point:[...raw.point],from:String(raw.from||''),needsRing:!!raw.needsRing};
}
function sanitizeGuidedCells(raw){
  const out={};
  if(raw&&typeof raw==='object')for(const [k,v] of Object.entries(raw))if(validPoint(v))out[k]=[...v];
  return out;
}
function snapshotHistory(h){
  return {selected:h.selected,sheet:h.sheet,mode:h.mode,mainSurface:h.mainSurface,sceneDetails:!!h.sceneDetails,
    start:h.start,end:h.end,sen:h.sen,metDorothy:!!h.metDorothy,activeLeg:h.activeLeg,wardRouteStart:h.wardRouteStart,
    zoom:h.zoom,center:[...h.center],trailGroup:h.trailGroup,trailRoute:h.trailRoute,trailStepIndex:h.trailStepIndex,
    trailOpen:!!h.trailOpen,scrollY:h.scrollY||0,detailScroll:h.detailScroll||0,bookScroll:h.bookScroll||0,
    trailPicking:!!h.trailPicking,trailWardOrigin:h.trailWardOrigin,roomList:[...h.roomList],roomIndex:h.roomIndex,
    roomOwner:h.roomOwner,roomTarget:serializeTarget(h.roomTarget),localHint:h.localHint||'',doorVisit:h.doorVisit||null,
    chosen:h.chosen,npc:h.npc||null,chosenPoint:h.chosenPoint||null,focusMap:!!h.focusMap,arrival:h.arrival||null,
    manualCamera:h.manualCamera||null,activePart:h.activePart||null,sewerFrom:h.sewerFrom??0,sewerTo:h.sewerTo??3,
    guidedCells:h.guidedCells||{}};
}
function restoreHistoryEntry(raw){
  if(!raw||typeof raw!=='object'||!places[raw.selected])return null;
  const list=Array.isArray(raw.roomList)?raw.roomList.filter(id=>!!plans[id]):[];
  if(!list.length)return null;
  const entryMode=raw.mode==='route'?'route':'place';
  const entryStart=places[raw.start]?raw.start:5,entryEnd=places[raw.end]?raw.end:25;
  const entryRoute=entryMode==='route'&&raw.sen===sen&&!!raw.metDorothy===metDorothy?(directions(entryStart,entryStart===17&&entryEnd!==17?9:entryEnd)||[]):[];
  return {
    selected:raw.selected,sheet:Number.isInteger(raw.sheet)&&sheets[raw.sheet]?raw.sheet:sheetFor(raw.selected),
    mode:entryMode,mainSurface:raw.mainSurface==='world'?'world':'scene',sceneDetails:!!raw.sceneDetails,
    start:entryStart,end:entryEnd,route:entryRoute,sen:Number.isFinite(raw.sen)?raw.sen:100,metDorothy:!!raw.metDorothy,
    activeLeg:Math.max(0,Math.min(Number(raw.activeLeg)||0,Math.max(0,entryRoute.length-1))),
    wardRouteStart:wardRooms().has(raw.wardRouteStart)?raw.wardRouteStart:'desk',
    zoom:Number.isFinite(raw.zoom)?Math.max(1,Math.min(3,raw.zoom)):1,
    center:validPoint(raw.center)?raw.center:[470,300],
    trailGroup:Number.isInteger(raw.trailGroup)&&trails.groups[raw.trailGroup]?raw.trailGroup:0,
    trailRoute:Number.isInteger(raw.trailRoute)?raw.trailRoute:0,
    trailStepIndex:Math.max(0,Number(raw.trailStepIndex)||0),trailOpen:!!raw.trailOpen,
    scrollY:Math.max(0,Number(raw.scrollY)||0),detailScroll:Math.max(0,Number(raw.detailScroll)||0),bookScroll:Math.max(0,Number(raw.bookScroll)||0),
    trailPicking:typeof raw.trailPicking==='boolean'?raw.trailPicking:true,
    trailWardOrigin:wardRooms().has(raw.trailWardOrigin)?raw.trailWardOrigin:'desk',
    roomList:list,roomIndex:Math.max(0,Math.min(Number(raw.roomIndex)||0,list.length-1)),
    roomOwner:raw.roomOwner??null,roomTarget:deserializeTarget(raw.roomTarget),localHint:String(raw.localHint||''),
    doorVisit:sanitizeDoorVisit(raw.doorVisit),chosen:Number.isInteger(raw.chosen)?raw.chosen:-1,
    npc:Array.isArray(raw.npc)&&raw.npc.length===2?raw.npc:null,
    chosenPoint:validPoint(raw.chosenPoint)?raw.chosenPoint:null,focusMap:!!raw.focusMap,
    arrival:sanitizeArrival(raw.arrival),manualCamera:validCamera(raw.manualCamera),
    activePart:raw.activePart||null,sewerFrom:Math.max(0,Math.min(3,Number(raw.sewerFrom)||0)),sewerTo:Math.max(0,Math.min(3,Number(raw.sewerTo)||3)),
    guidedCells:sanitizeGuidedCells(raw.guidedCells)
  };
}
function savePersistedState(){
  persistTimer=0;
  if(persistSuspended)return;
  try{
    const guideBox=$('localGuide');
    const payload={
      v:1,sen,metDorothy,opened:[...openedMechanisms],
      showWalkways,showMarkers,neutralArt,
      sheet,selected,mode,mainSurface,sceneDetails,
      start,end,activeLeg,wardRouteStart,zoom,center:[...center],
      sewerFrom,sewerTo,roomList:[...roomList],roomIndex,roomOwner,
      roomTarget:serializeTarget(roomTarget),localHint,guidedCells:{...guidedCells},
      chosen,chosenMeta:featureMeta(features[chosen]),chosenPoint:chosenPoint?[...chosenPoint]:null,
      doorVisit,arrival,focusMap,manualCamera,activePart,
      trailGroup,trailRoute,trailStepIndex,trailPicking,trailWardOrigin,trailOpen:$('trailBook').open,
      wardDoorsOpen:!!guideBox?.querySelector('.wardDoors')?.open,
      mechListOpen:!!guideBox?.querySelector('.mechList')?.open,
      scrollY:window.scrollY||0,detailScroll:$('sceneInfo').scrollTop||0,bookScroll:$('inspector').scrollTop||0,
      history:viewHistory.slice(-12).map(snapshotHistory)
    };
    localStorage.setItem(STORAGE_KEY,JSON.stringify(payload));
  }catch(_){}
}
function scheduleSaveState(){
  if(persistSuspended)return;
  clearTimeout(persistTimer);
  persistTimer=setTimeout(savePersistedState,180);
}
function flushSaveState(){
  clearTimeout(persistTimer);
  if(!persistSuspended)savePersistedState();
}
function clearPersistedState(){
  clearTimeout(persistTimer);persistTimer=0;
  try{localStorage.removeItem(STORAGE_KEY);}catch(_){}
}
function restoreSavedState(){
  let saved=null;
  try{const raw=localStorage.getItem(STORAGE_KEY);if(raw)saved=JSON.parse(raw);}catch(_){}
  if(!saved||typeof saved!=='object')return false;
  persistSuspended=true;
  try{
    sen=Number.isFinite(saved.sen)?saved.sen:100;
    metDorothy=!!saved.metDorothy;
    openedMechanisms.clear();
    if(Array.isArray(saved.opened))for(const k of saved.opened)if(mechanisms[k])openedMechanisms.add(k);
    if(typeof saved.showWalkways==='boolean')showWalkways=saved.showWalkways;
    if(typeof saved.showMarkers==='boolean')showMarkers=saved.showMarkers;
    if(typeof saved.neutralArt==='boolean')neutralArt=saved.neutralArt;
    $('sen').value=String(currentSenBand());
    $('localSen').value=$('sen').value;

    selected=places[saved.selected]?saved.selected:5;
    sheet=Number.isInteger(saved.sheet)&&sheets[saved.sheet]?saved.sheet:sheetFor(selected);
    mode=saved.mode==='route'?'route':'place';
    mainSurface=saved.mainSurface==='world'?'world':'scene';
    sceneDetails=!!saved.sceneDetails;
    start=places[saved.start]?saved.start:5;
    end=places[saved.end]?saved.end:25;
    wardRouteStart=wardRooms().has(saved.wardRouteStart)?saved.wardRouteStart:'desk';
    zoom=Number.isFinite(saved.zoom)?Math.max(1,Math.min(3,saved.zoom)):1;
    center=validPoint(saved.center)?[...saved.center]:[470,300];
    sewerFrom=Math.max(0,Math.min(3,Number(saved.sewerFrom)||0));
    sewerTo=Math.max(0,Math.min(3,Number(saved.sewerTo)||3));
    if(mode==='route'){
      route=directions(start,start===17&&end!==17?9:end)||[];
      activeLeg=Math.max(0,Math.min(Number(saved.activeLeg)||0,Math.max(0,route.length-1)));
    }

    trailGroup=Number.isInteger(saved.trailGroup)&&trails.groups[saved.trailGroup]?saved.trailGroup:0;
    const routes=trails.groups[trailGroup]?.routes||[];
    trailRoute=Number.isInteger(saved.trailRoute)&&routes[saved.trailRoute]?saved.trailRoute:0;
    trailWardOrigin=wardRooms().has(saved.trailWardOrigin)?saved.trailWardOrigin:'desk';
    trailPicking=typeof saved.trailPicking==='boolean'?saved.trailPicking:true;
    trailStepIndex=Math.max(0,Number(saved.trailStepIndex)||0);
    $('trailBook').open=!!saved.trailOpen;

    roomTarget=deserializeTarget(saved.roomTarget);
    let list=Array.isArray(saved.roomList)?saved.roomList.filter(id=>!!plans[id]):[];
    let idx=Number.isInteger(saved.roomIndex)?saved.roomIndex:0;
    if(roomTarget){
      const expected=roomTarget.ward?roomTarget.r.path:roomTarget.r.kind==='fire'?(roomTarget.back?[101,roomTarget.r.path[0]]:roomTarget.r.path):(roomTarget.back?roomTarget.r.returnGuide:roomTarget.r.guide)?.map(s=>s[0]);
      if(expected?.length&&(list.length!==expected.length||list.some((id,i)=>id!==expected[i]))){
        const oldScene=list[idx];
        list=[...expected];
        idx=roomTarget.ward?Math.max(0,roomTarget.ward.findIndex(s=>s.key===saved.activePart)):Math.max(0,list.indexOf(oldScene));
      }
    }
    if(!list.length){list=[...places[selected].scenes];idx=0;roomTarget=null;}
    roomList=list;
    roomIndex=Math.max(0,Math.min(idx,roomList.length-1));
    roomOwner=saved.roomOwner??null;
    localHint=typeof saved.localHint==='string'?saved.localHint:'';
    guidedCells=sanitizeGuidedCells(saved.guidedCells);
    doorVisit=sanitizeDoorVisit(saved.doorVisit);
    const savedArrival=sanitizeArrival(saved.arrival);
    const savedFocus=!!saved.focusMap;
    const savedCam=validCamera(saved.manualCamera);
    const savedChosenPoint=validPoint(saved.chosenPoint)?[...saved.chosenPoint]:null;
    const currentScene=plans[roomList[roomIndex]];
    const savedPart=currentScene?.rooms?.some(z=>z.key===saved.activePart)?saved.activePart:null;
    activePart=savedPart;

    viewHistory=Array.isArray(saved.history)?saved.history.map(restoreHistoryEntry).filter(Boolean):[];
    $('undoDoor').disabled=!viewHistory.length;

    render(true,savedPart);
    features=localFeatures(roomList[roomIndex]);
    chosen=matchFeature(saved.chosenMeta,saved.chosen);
    chosenPoint=chosen>=0?savedChosenPoint:null;
    arrival=savedArrival;
    focusMap=savedFocus;
    manualCamera=savedCam;
    activePart=savedPart;
    if(mainSurface==='scene'){
      loadRoom(false,savedPart);
      if(doorVisit?.refreshSen)$('localSen').value='';
      if(saved.wardDoorsOpen){const d=$('localGuide').querySelector('.wardDoors');if(d)d.open=true;}
      if(saved.mechListOpen){const d=$('localGuide').querySelector('.mechList');if(d)d.open=true;}
    }
    renderTrailBook();

    const sy=Math.max(0,Number(saved.scrollY)||0),ds=Math.max(0,Number(saved.detailScroll)||0),bs=Math.max(0,Number(saved.bookScroll)||0);
    requestAnimationFrame(()=>{
      $('sceneInfo').scrollTop=ds;$('inspector').scrollTop=bs;
      if(sy)window.scrollTo(0,sy);
    });
    return true;
  }catch(_){
    return false;
  }finally{
    persistSuspended=false;
  }
}
function initDefaultView(){
  mainSurface='world';mode='place';sceneDetails=false;
  setRooms(places[selected].scenes,places[selected].info,nameOf(selected),null);
  fit(null,false);render(true);
}
function resetSavedState(){
  clearPersistedState();
  persistSuspended=true;
  try{
    sen=100;metDorothy=false;openedMechanisms.clear();
    showWalkways=true;showMarkers=true;neutralArt=true;
    sheet=0;selected=5;mode='place';mainSurface='world';sceneDetails=false;
    start=5;end=25;route=[];activeLeg=0;wardRouteStart='desk';
    sewerFrom=0;sewerTo=3;viewHistory=[];guidedCells={};
    trailGroup=0;trailRoute=0;trailStepIndex=0;trailPicking=true;trailWardOrigin='desk';
    $('trailBook').open=false;
    $('sen').value='100';$('localSen').value='100';
    initDefaultView();renderTrailBook();
    $('sceneInfo').scrollTop=0;$('inspector').scrollTop=0;window.scrollTo(0,0);
  }finally{
    persistSuspended=false;
  }
}
$('resetState').onclick=resetSavedState;
$('trailBook').addEventListener('toggle',scheduleSaveState);
$('localGuide').addEventListener('toggle',scheduleSaveState,true);
window.addEventListener('scroll',scheduleSaveState,{passive:true});
$('sceneInfo').addEventListener('scroll',scheduleSaveState,{passive:true});
$('inspector').addEventListener('scroll',scheduleSaveState,{passive:true});
window.addEventListener('pagehide',flushSaveState);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSaveState();});
initTrailBook();if(!restoreSavedState()){persistSuspended=true;try{initDefaultView();}finally{persistSuspended=false;}}
