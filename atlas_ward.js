let activePart=null,wardRouteStart='desk';
const openedMechanisms=new Set();
const knownWardRooms=new Map();
function wardRooms(){
  if(!knownWardRooms.size)for(const [id,p] of Object.entries(plans))for(const z of p.rooms||[])knownWardRooms.set(z.key,{...z,id:+id});
  return knownWardRooms;
}
function containsTile(z,x,y){return z.rects.some(([l,t,w,h])=>x>=l&&x<l+w&&y>=t&&y<t+h);}
function partAt(id,x,y){return plans[id]?.rooms?.find(z=>containsTile(z,x,y));}
function roomNameAt(id,x,y){return partAt(id,x,y)?.name||plans[id]?.n||nameOf(id);}
function currentPart(){return plans[roomList[roomIndex]]?.rooms?.find(z=>z.key===activePart);}
function partFrame(z){
  const xs=z.rects.map(r=>r[0]),ys=z.rects.map(r=>r[1]),x=Math.min(...xs),y=Math.min(...ys);
  return [x,y,Math.max(...z.rects.map(r=>r[0]+r[2]))-x,Math.max(...z.rects.map(r=>r[1]+r[3]))-y];
}
function flagOpen(key){
  if(!key)return true;
  if(openedMechanisms.has(key)||roomTarget?.ward?.[roomIndex]?.flags.includes(key)||roomTarget?.expected?.includes(key))return true;
  return !roomTarget?.back&&Object.entries(roomTarget?.r.actions||{}).some(([i,a])=>+i<roomIndex&&a.key===key);
}
function isVisibleFeature(f){
  const z=currentPart();return !z||containsTile(z,f.x,f.y);
}
const wardOrder=['desk','floor1','lever','clinic','shelves','equipment','floor2','diary','blackHall','floor3','floor4','isolation','twins','bloodBeds','twoDoors','twoBeds','linked','westDead','mirrorDead','rowBeds','deadHall','deadEnd','witch','vision','ruins'];
const wardHints={
  desk:'初访走柜台右门。左侧捷径要从四楼平台西端开通，开通前这里是墙。',
  floor1:'先去右下走廊尽头的蓝椅房拉杆，再回到一楼，从最右上角新开的门上楼。',
  lever:'拉杆在房间北墙、两排蓝椅之间。面对它选「是」，再从南门回一楼，去东北角。',
  equipment:'来自一楼时从左侧出现。经过器材和病床，走尽头右门进入二楼血迹环廊。',
  floor2:'去隔离房间请进上排最右边的门。门后看到“就是这里！”就向下退回，进入黑纹长廊。',
  diary:'南口就在“就是这里！”下方。向下出去后，一路向左走到三楼。',
  blackHall:'去三楼选最左门。右门通魔女之家或残骸，落点取决于 SEN 与幻影事件。',
  floor3:'沿横廊走到中间，进北墙上的中央木门即可到四楼。右端暗门是双子支路。',
  floor4:'中央宽楼梯顶端的门通隔离房间。向西走到尽头则能打开回前台的捷径。',
  isolation:'由南往北走完整条走廊，在雾门前互动并继续向前，迎战钝色大鹫伊迪丝。',
  bloodBeds:'散床间的北门会回二楼入口，南口会把你送回本房南端。',
  linked:'两间病室由窄道相通。东间北门能回二楼环廊上排中门。'
};
function wardItinerary(startKey,goal,required=null){
  const rooms=wardRooms();if(!rooms.has(startKey)||!rooms.has(goal))return null;
  const bit={wardLever:1,deskShortcut:2,dollPass:4,dollLoot:8};
  const initial=Object.keys(bit).reduce((mask,k)=>openedMechanisms.has(k)?mask|bit[k]:mask,0);
  const first={key:startKey,state:initial,prev:null,step:null},queue=[first],seen=new Set([startKey+'/'+initial]);
  function push(key,state,prev,step){const token=key+'/'+state;if(seen.has(token))return;seen.add(token);queue.push({key,state,prev,step});}
  for(let h=0;h<queue.length;h++){
    const node=queue[h],z=rooms.get(node.key),p=plans[z.id];
    const flags=Object.keys(bit).filter(k=>node.state&bit[k]);
    if(node.key===goal&&(!required||(node.state&bit[required]))){
      const steps=[{scene:z.id,key:z.key,port:-1,flags}];
      for(let n=node;n.prev;n=n.prev)steps.push(n.step);
      return steps.reverse();
    }
    const action={lever:'wardLever',deadHall:'dollPass',deadEnd:'dollLoot'}[z.key];
    if(action&&!(node.state&bit[action]))push(z.key,node.state|bit[action],node,{scene:z.id,key:z.key,port:-3,flags,action});
    const preferred=goal==='isolation'?{floor2:[42,5],blackHall:[9,28],floor3:[30,44],floor4:[30,23]}[z.key]:null;
    const exits=[...p.ports.entries()];
    if(preferred)exits.sort((a,b)=>Number(b[1][1]===preferred[0]&&b[1][2]===preferred[1])-Number(a[1][1]===preferred[0]&&a[1][2]===preferred[1]));
    for(const [j,v] of exits){
      const [dest,x,y,tx,ty]=v,info=p.doorInfo[j],next=partAt(dest,tx,ty);
      if(info.storyTransfer)continue;
      if(!next||!containsTile(z,x,y)||!senAllows(p.portRules?.[[dest,x,y].join('/')]?.[0]))continue;
      if(info.mechanism&&!(node.state&bit[info.mechanism]))continue;
      if(info.closedAfter&&(node.state&bit[info.closedAfter]))continue;
      push(next.key,node.state|(bit[info.activates]||0),node,{scene:z.id,key:z.key,port:j,x,y,flags});
    }
  }
  return null;
}
function buildWardTarget(startKey,goal='isolation',required=null,wardBook=false,savedBegin=null){
  const steps=wardItinerary(startKey,goal,required);if(!steps)return null;
  const origin=wardRooms().get(startKey),target=wardRooms().get(goal);
  const guide=steps.map(s=>s.port===-1?[s.scene]:s.action?[s.scene,-3,...mechanisms[s.action].src.slice(1)]:[s.scene,s.port,s.x,s.y]);
  const standard={desk:[14,23],floor1:[21,43],lever:[53,23],equipment:[10,9],floor2:[5,18],diary:[148,23],blackHall:[40,28],floor3:[10,44],floor4:[30,38],isolation:[12,117]};
  const arrived=doorVisit?.trip.dest===origin.id&&containsTile(origin,...doorVisit.trip.point)?doorVisit.trip.point:null;
  const begin=savedBegin||arrived||standard[startKey];
  return {from:origin.id,to:target.id,back:false,ward:steps,begin,required,wardBook,r:{a:origin.id,b:target.id,kind:'walk',guide,f:'',r:'',senForward:{witch:'house',ruins:'ruins'}[goal],path:steps.map(s=>s.scene)}};
}
function openWardGuide(startKey,goal='isolation',required=null,wardBook=false){
  const l=buildWardTarget(startKey,goal,required,wardBook);if(!l)return false;
  const origin=wardRooms().get(startKey),target=wardRooms().get(goal);
  openLocal(l.r.path,'',origin.name+' → '+target.name,l);
  return true;
}
function wardStepHint(s){
  if(s.action)return mechanisms[s.action].text;
  if(s.port<0)return wardHints[s.key]||'已到达目的地。';
  const p=plans[s.scene],a=p.doorInfo[s.port];
  return (a.hint||a.label||'')+(s.key==='equipment'?'。从左端沿器材走廊往右走到底。':'');
}
function focusMapObject(id,x,y,key=null){
  const z=partAt(id,x,y);
  openLocal([id],'',z?.name||plans[id].n,null,z?.key);
  let j=features.findIndex(f=>f.x===x&&f.y===y&&(!key||f.control===key));
  if(j<0)j=features.findIndex(f=>f.x===x&&f.y===y);
  if(j>=0)selectFeature(j);
}
function setOpen(key,value){
  if(value)openedMechanisms.add(key);else openedMechanisms.delete(key);
  if(roomTarget?.ward&&activePart){
    const origin=activePart,book=roomTarget.wardBook;
    if(openWardGuide(origin,roomTarget.ward.at(-1).key,roomTarget.required,book)){
      if(book&&!trailPicking){trailWardOrigin=origin;trailStepIndex=0;renderTrailBook();}
      return;
    }
  }
  render();renderTrailBook();
}
function legMechanisms(l){
  const ids=new Set();
  for(const s of (l.back?l.r.returnGuide:l.r.guide)||[]){
    if(s.length<2||s[1]<0)continue;
    const k=plans[s[0]].doorInfo[s[1]].mechanism;
    if(k&&!openedMechanisms.has(k))ids.add(k);
  }
  return [...ids].map(k=>'<button class="subaction" data-road-mechanism="'+k+'">定位机关 · '+esc(mechanisms[k].label)+' ↗</button>').join(' ');
}
function showRoomHandbook(){
  const z=currentPart();
  if(!z||sceneDetails||mainSurface!=='scene'||mode!=='place')return;
  const exits=features.filter(f=>f.k==='port'&&isVisibleFeature(f));
  let html='<div class="placeTag">精神病栋 · 当前房间</div><h2>'+esc(z.name)+'</h2><div class="actions"><button class="solid" data-action="depart">从这里出发 →</button><button class="outline" data-action="local">出口详情</button></div><div class="subhead"><h3>这间房的出口</h3><small>'+exits.length+' 处</small></div>';
  for(const f of exits)html+='<div class="exit"><button class="exitTop" data-room-exit="'+f.doorIndex+'"><span>'+esc(f.mapLabel)+'</span><span>›</span></button><p>'+esc(f.desc)+'</p></div>';
  $('inspector').innerHTML=html;
}
function renderLocalGuide(){
  const id=roomList[roomIndex],z=currentPart(),target=roomTarget?.ward?.[roomIndex],p=plans[id];
  const keys=Object.keys(mechanisms).filter(k=>{
    const {src,dest}=mechanisms[k],v=plans[dest[0]].ports[dest[1]];
    return (src[0]===id&&(!z||containsTile(z,src[1],src[2])))||(dest[0]===id&&(!z||containsTile(z,v[1],v[2])))||(z?.key==='desk'&&k==='wardLever');
  });
  const box=$('localGuide'),expanded=box.querySelector('.mechList')?.open,doorsExpanded=box.querySelector('.wardDoors')?.open;
  let html='';
  if(z){
    html='<div class="wardLine"><b>'+esc(z.name)+'</b>';
    if(!target&&z.key!=='isolation')html+='<button class="solid" data-ward-go="isolation">从这里去隔离房间 →</button>';
    if(!target&&!['witch','vision','ruins'].includes(z.key))html+='<button class="quiet" data-ward-go="'+(senAllows('house')?'witch':'ruins')+'">去'+(senAllows('house')?'魔女之家':'魔女之家的残骸')+' →</button>';
    if(!target&&z.key==='isolation')html+='<button class="solid" data-ward-from="floor2">从二楼来这里 →</button><button class="quiet" data-ward-from="desk">从前台看全程</button>';
    if(!target&&z.key==='desk')html+='<button class="quiet" data-ward-go="lever">去找一楼拉杆</button>';
    if(target)html+='<span>第 '+(roomIndex+1)+' / '+roomList.length+' 步</span>';
    html+='</div><p>'+esc(target?wardStepHint(target):wardHints[z.key]||'点门旁的房间名称可查看实际落点。')+'</p>';
    if(target?.flags.includes('wardLever')&&!openedMechanisms.has('wardLever'))html+='<small>此步按已在蓝椅房拉过拉杆预览。</small>';
  }
  const exits=features.map((f,i)=>({f,i})).filter(({f})=>isVisibleFeature(f)&&(['port','inlet','boundary'].includes(f.k)||f.t&&f.t[0]!==id));
  if(exits.length)html+='<details class="wardDoors" '+(doorsExpanded?'open':'')+'><summary>本场景出入口（'+exits.length+'）</summary><div>'+
    exits.map(({f,i})=>'<button data-inside-door="'+i+'"'+(f.allowed===false?' class="closedPort"':'')+'>'+esc(f.mapLabel||f.title)+(f.condition?' · '+esc(f.condition):'')+'</button>').join('')+'</div></details>';
  if(keys.length){
    html+='<details class="mechList" '+(expanded?'open':'')+'><summary>机关位置与开通条件</summary>';
    for(const k of keys){
      const d=mechanisms[k];
      html+='<div class="mechanismRow"><b>'+esc(d.label)+'</b><p>'+esc(d.text)+'</p><button data-mech-source="'+k+'">定位开启处 ↗</button> <button data-mech-door="'+k+'">查看受控出口 ↗</button> <label><input type="checkbox" data-mech-state="'+k+'" '+(openedMechanisms.has(k)?'checked':'')+'>按已开通显示</label></div>';
    }
    html+='</details>';
  }
  box.innerHTML=html;box.hidden=!html;
}
document.getElementById('localGuide').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.wardGo){openWardGuide(activePart,b.dataset.wardGo);return;}
  if(b.dataset.wardFrom){openWardGuide(b.dataset.wardFrom,'isolation');return;}
  if(b.dataset.insideDoor!==undefined){useMapFeature(+b.dataset.insideDoor,null,true);return;}
  const k=b.dataset.mechSource||b.dataset.mechDoor,d=mechanisms[k];if(!d)return;
  if(b.dataset.mechSource){focusMapObject(...d.src,k);return;}
  const p=plans[d.dest[0]].ports[d.dest[1]];focusMapObject(d.dest[0],p[1],p[2]);
});
document.addEventListener('change',e=>{if(e.target.dataset.mechState)setOpen(e.target.dataset.mechState,e.target.checked);});
