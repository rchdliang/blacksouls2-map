let trailGroup=0,trailRoute=0,trailStepIndex=0,trailPicking=true,trailWardOrigin='desk';
const gateTrails=new Map();
function gateTrailButton(key){
  return gateTrails.has(key)?'<button class="subaction" data-gate-trail="'+esc(key)+'">查看开门走法 →</button>':'';
}
function trailLeg(step){
  if(!step.pair)return null;
  const [a,b]=step.pair;return outgoing(a,true).find(l=>l.to===b);
}
function trailStepTitle(step){return step.title||step.pair.map(nameOf).join(' → ');}
function trailPoint(key){
  if(!key)return null;
  const [scene]=key.split('/').map(Number);
  return plans[scene].guideSites.find(p=>p[3]===key);
}
function trailStart(steps,index,scene){
  const step=steps[index];
  if(step.begin)return step.begin;
  if(step.kind==='point')return null;
  if(!index)return null;
  const last=steps[index-1],leg=trailLeg(last);
  const guide=leg?(leg.back?leg.r.returnGuide:leg.r.guide):last.guide;
  if(guide.at(-1)[0]!==scene)return null;
  if(last.returnAt)return last.returnAt;
  if(last.target)return trailPoint(last.target).slice(0,2);
  if(last.finish==='fire')return plans[scene].fire[0];
  const prev=guide.at(-2);
  if(!prev||prev[1]<0)return null;
  const door=localFeatures(prev[0])[prev[1]];
  return passage(door,prev.length===4?prev.slice(2):null).point;
}
function activeWardBook(route,origin){
  const l=roomTarget;
  return !!(route.ward&&l?.wardBook&&l.ward[0].key===origin&&l.ward.at(-1).key===route.ward.goal&&l.required===route.ward.required);
}
function syncWardBook(){
  const route=trails.groups[trailGroup].routes[trailRoute];
  if(!trailPicking&&activeWardBook(route,trailWardOrigin)){trailStepIndex=roomIndex;renderTrailBook();}
}
function renderTrailBook(){
  const {groups,sources}=trails,r=groups[trailGroup].routes[trailRoute];
  $('trailGoals').hidden=!trailPicking;$('trailDetail').hidden=trailPicking;
  $('trailSummary').textContent=trailPicking?'':r.common||r.title;
  if(trailPicking)return;
  const ward=r.ward&&(activeWardBook(r,trailWardOrigin)?roomTarget.ward:wardItinerary(trailWardOrigin,r.ward.goal,r.ward.required));
  const steps=ward||r.steps;
  trailStepIndex=Math.min(trailStepIndex,steps.length-1);
  const step=steps[trailStepIndex],leg=ward?null:trailLeg(step),rule=step.rule||(leg&&legRule(leg));
  $('trailTitle').textContent=r.common||r.title;
  $('trailNote').textContent=r.note;
  $('trailOriginField').hidden=!ward;
  if(ward){
    $('trailOrigin').innerHTML=wardOrder.filter(k=>wardRooms().has(k)).map(k=>'<option value="'+k+'">'+esc(wardRooms().get(k).name)+'</option>').join('');
    $('trailOrigin').value=trailWardOrigin;
  }
  $('trailSteps').innerHTML=steps.map((v,i)=>{
    const title=ward?(v.action?mechanisms[v.action].label:wardRooms().get(v.key).name):trailStepTitle(v);
    return '<li><button data-step="'+i+'"'+(i===trailStepIndex?' aria-current="step"':'')+'>'+ (i+1)+'. '+esc(title)+'</button></li>';
  }).join('');
  const requirement=rule?(senAllows(rule)?'所需条件':step.target?'当前档位不满足此目标':'当前档位不通')+' · '+senRules[rule].label+'。':'';
  const hint=ward?(step.port===-1&&r.ward.required?'已到达'+wardRooms().get(step.key).name+'，受控的门已开通。':wardStepHint(step)):(step.note||leg?.text);
  const expected=ward?[]:r.steps.slice(0,trailStepIndex).map(s=>s.opens).filter(k=>k&&!openedMechanisms.has(k));
  $('trailInstruction').textContent=[requirement,hint,...expected.map(k=>'此步按已完成「'+mechanisms[k].short+'」预览。')].filter(Boolean).join(' ');
  $('trailPrev').disabled=trailStepIndex===0;$('trailNext').disabled=trailStepIndex===steps.length-1;
  $('trailSources').innerHTML=r.sources.length?'参考 · '+r.sources.map(k=>'<a href="'+sources[k].url+'" target="_blank" rel="noreferrer">'+esc(sources[k].name)+'</a>').join(' / '):
    '依据游戏事件与<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3614291796" target="_blank" rel="noreferrer">中文流程资料</a>';
  if(typeof scheduleSaveState==='function')scheduleSaveState();
}
function buildTrailTarget(g,r,n){
  const list=trails.groups[g]?.routes?.[r],step=list?.steps?.[n];
  if(!list||!step)return null;
  const leg=trailLeg(step);
  if(leg){
    const seq=leg.back?leg.r.returnGuide:leg.r.guide;
    leg.begin=trailStart(list.steps,n,seq[0][0]);leg.preset=true;leg.trailRef={g,r,n};
    return {list,step,leg};
  }
  const ids=step.guide.map(p=>p[0]),first=ids[0],last=ids.at(-1);
  const begin=trailStart(list.steps,n,first),goal=trailPoint(step.target);
  const from=scenePlace(first,begin),to=scenePlace(last,goal?.slice(0,2));
  const target={from,to,begin,goal:step.target,finish:step.finish,opens:step.opens,expected:list.steps.slice(0,n).map(s=>s.opens).filter(Boolean),preset:true,back:false,trailRef:{g,r,n},
    r:{a:from,b:to,f:step.note,r:'',kind:'walk',path:ids,guide:step.guide,senForward:step.rule},text:step.note};
  return {list,step,target,ids,point:begin||((first===last&&goal)?goal.slice(0,2):null)};
}
function showTrail(g,r,n=0,origin=null){
  const list=trails.groups[g].routes[r];
  if(list.ward){
    const same=!trailPicking&&trailGroup===g&&trailRoute===r;
    const startKey=origin||(same?trailWardOrigin:currentPart()?.key)||list.ward.origin;
    if(!activeWardBook(list,startKey)){
      if(!openWardGuide(startKey,list.ward.goal,list.ward.required,true))return;
    }
    if(roomIndex!==n)navigateRoom(n,null,same&&!origin);
    trailGroup=g;trailRoute=r;trailStepIndex=roomIndex;trailWardOrigin=startKey;
    trailPicking=false;$('trailBook').open=true;renderTrailBook();return;
  }
  const built=buildTrailTarget(g,r,n);if(!built)return;
  if(built.leg)openRoad(built.leg);
  else openLocal(built.ids,built.step.note,built.step.title,built.target,undefined,built.point);
  trailGroup=g;trailRoute=r;trailStepIndex=n;trailPicking=false;$('trailBook').open=true;renderTrailBook();
}
function trailMatches(query,locations=''){
  if(!query&&searchScope!=='trail')return locations;
  const normalize=s=>normalizedName(s).replace(/的/g,'');
  const terms=query.split(/\s+/).map(normalize).filter(Boolean),items=[];
  for(const [g,group] of trails.groups.entries())for(const [r,route] of group.routes.entries()){
    if(!query&&!route.common)continue;
    const header=normalize([route.common||'',route.title,group.name,...route.sources.map(k=>trails.sources[k].name)].join(' '));
    const n=route.ward?(terms.every(t=>header.includes(t))?0:-1):route.steps.findIndex(step=>{
      const where=step.target?trailPoint(step.target)[2]:'';
      const text=header+normalize(trailStepTitle(step)+' '+where);
      return terms.every(t=>text.includes(t));
    });
    if(n>=0)items.push({common:!!route.common,html:'<button class="result" data-trail-group="'+g+'" data-trail-route="'+r+'" data-trail-step="'+n+'"><b>'+esc(route.common||route.title)+'</b><small>'+(route.common?'常用走法':'探索行程')+' ›</small></button>'});
  }
  return items.filter(v=>v.common).map(v=>v.html).join('')+locations+items.filter(v=>!v.common).map(v=>v.html).join('');
}
function startCommonTrail(g,r,id=mainSurface==='scene'?roomList[roomIndex]:null,part=id&&currentPart()?.key){
  const goal=trails.groups[g].routes[r];
  if(goal.ward){showTrail(g,r,0,part||goal.ward.origin);return;}
  if(!id){showTrail(g,r);return;}
  const steps=goal.steps;
  const after=steps.reduce((min,s,j)=>s.opens&&openedMechanisms.has(s.opens)?j+1:min,0);
  const action=steps.findIndex((s,j)=>j>=after&&s.opens&&!openedMechanisms.has(s.opens)&&s.guide?.at(-1)[0]===id);
  if(action>=0){
    showTrail(g,r,action);
    if(roomList.length>1)navigateRoom(roomList.length-1,null,false);
    return;
  }
  const n=steps.findIndex((s,j)=>j>=after&&s.guide?.[0][0]===id);
  showTrail(g,r,n>=0?n:0);
}
function initTrailBook(){
  const goals=[];
  for(const [g,group] of trails.groups.entries())for(const [r,route] of group.routes.entries()){
    if(!route.common)continue;
    for(const key of [route.ward?.required,...route.steps.map(s=>s.opens)].filter(Boolean))gateTrails.set(key,[g,r]);
    const [area,title]=route.common.split(' · ');
    goals.push('<button data-group="'+g+'" data-route="'+r+'"><span>'+esc(area)+'</span><b>'+esc(title)+'</b></button>');
  }
  $('trailGoals').innerHTML=goals.join('');
  $('trailGoals').onclick=e=>{const b=e.target.closest('[data-route]');if(b)startCommonTrail(+b.dataset.group,+b.dataset.route);};
  $('book').addEventListener('click',e=>{
    const b=e.target.closest('[data-gate-trail]');if(!b)return;
    const k=b.dataset.gateTrail,[g,r]=gateTrails.get(k),[id,index]=mechanisms[k].dest;
    const [,x,y]=plans[id].ports[index];
    startCommonTrail(g,r,id,partAt(id,x,y)?.key);
  });
  $('trailList').onclick=()=>{trailPicking=true;renderTrailBook();};
  $('trailSteps').onclick=e=>{const b=e.target.closest('[data-step]');if(b)showTrail(trailGroup,trailRoute,+b.dataset.step);};
  $('trailOrigin').onchange=e=>showTrail(trailGroup,trailRoute,0,e.target.value);
  $('trailLocate').onclick=()=>showTrail(trailGroup,trailRoute,trailStepIndex);
  $('trailPrev').onclick=()=>showTrail(trailGroup,trailRoute,trailStepIndex-1);
  $('trailNext').onclick=()=>showTrail(trailGroup,trailRoute,trailStepIndex+1);
  renderTrailBook();
}
