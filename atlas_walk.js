const sceneRoadCache=new Map(),highlightCache=new Map();
let showWalkways=true;
function sceneRoads(id){
  const p=plans[id],w=p.walkways,table=w.requires&&!flagOpen(w.requires)?w.closedBands:w.bands,variant=table[currentSenBand()],key=id+'/'+variant;
  if(sceneRoadCache.has(key))return sceneRoadCache.get(key);
  const roads=p.walkways.variants[variant],graph=new Map();
  function edge(a,b,cost,jump=null){
    if(!graph.has(a))graph.set(a,[]);graph.get(a).push({to:b,cost,jump});
  }
  for(const [a,b] of roads.lines){
    const dx=Math.sign(b%p.w-a%p.w),dy=Math.sign(Math.floor(b/p.w)-Math.floor(a/p.w));
    const d=dy*p.w+dx;
    for(let n=a;n!==b;n+=d){edge(n,n+d,1);edge(n+d,n,1);}
  }
  for(const j of roads.jumps)edge(j[3],j[4],j[2]==='ring'?10:4,j);
  for(const [a,b] of roads.seams){edge(a,b,1,[a,b,'seam',a,b]);edge(b,a,1,[b,a,'seam',b,a]);}
  const passages=p.doorInfo.filter(d=>d.routeOnly).flatMap(d=>d.cells.map(([x,y,tx,ty])=>[y*p.w+x,ty*p.w+tx]));
  const result={...roads,graph,key,passages,stands:new Map([...roads.fires,...roads.sites,...roads.arrivals])};
  sceneRoadCache.set(key,result);return result;
}
function shortestRoadChain(r,startStand,target,allowDrop){
  const reached=new Map([[startStand,0]]),prev=new Map(),queue=[startStand],queued=new Set(queue);
  // Only the compact shared network is searched. Jumps are directed edges.
  for(let h=0;h<queue.length;h++){
    const a=queue[h];queued.delete(a);
    for(const e of r.graph.get(a)||[]){
      if(!allowDrop&&e.jump?.[2]==='ring')continue;
      const cost=reached.get(a)+e.cost;
      if(cost>=(reached.get(e.to)??Infinity))continue;
      reached.set(e.to,cost);prev.set(e.to,{from:a,...e});if(!queued.has(e.to)){queue.push(e.to);queued.add(e.to);}
    }
  }
  if(!reached.has(target))return null;
  const chain=[];for(let n=target;n!==startStand;){const e=prev.get(n);chain.push(e);n=e.from;}
  return {chain:chain.reverse(),cost:reached.get(target)};
}
function routeOnRoads(id,from,to,doorIndex=null){
  const p=plans[id],r=sceneRoads(id),start=from[1]*p.w+from[0],end=to[1]*p.w+to[0];
  const startStand=r.stands.get(start)??start;
  const target=doorIndex===null?r.stands.get(end)??end:r.destinations.find(([d,n])=>d===doorIndex&&n===end)?.[2];
  if(target===undefined)return null;
  const ordered=doorIndex===null&&r.ordered?.find(path=>path[0]===start&&path.at(-1)===end);
  if(ordered)return {moves:ordered.slice(1).map((n,i)=>[ordered[i],n,'walk']),needsRing:false};
  const key=[r.key,start,end,startStand,target].join('/');
  if(highlightCache.has(key))return highlightCache.get(key);
  let best=shortestRoadChain(r,startStand,target,true);
  if(best?.chain.some(e=>e.jump?.[2]==='ring')){
    const walk=shortestRoadChain(r,startStand,target,false);
    if(walk&&walk.cost<=best.cost*1.45+4)best=walk;
  }
  let result=null;
  if(best){
    const moves=[];
    function add(a,b,kind='walk'){if(a!==b)moves.push([a,b,kind]);}
    add(start,startStand);
    for(const e of best.chain){
      if(e.jump){const [a,b,kind,fromStand,toStand]=e.jump;add(fromStand,a);add(a,b,kind);add(b,toStand);}
      else add(e.from,e.to);
    }
    add(target,end,doorIndex===null?'walk':'contact');
    result={moves,needsRing:moves.some(v=>v[2]==='ring')};
  }
  highlightCache.set(key,result);return result;
}
function paintWalkways(ctx,id,xy,scale,highlight){
  const p=plans[id],r=sceneRoads(id),width=Math.min(4,Math.max(2,scale*.22));
  const at=n=>xy(n%p.w,Math.floor(n/p.w));
  function path(segments,color,thickness,dash=[]){
    ctx.beginPath();
    for(const [a,b] of segments){ctx.moveTo(...at(a));ctx.lineTo(...at(b));}
    ctx.strokeStyle=color;ctx.lineWidth=thickness;ctx.setLineDash(dash);ctx.stroke();
  }
  function arrow(a,b,color){
    const [x,y]=at(a),[xx,yy]=at(b),dx=xx-x,dy=yy-y,len=Math.hypot(dx,dy);
    if(len<3)return;
    const size=Math.min(8,Math.max(3,len*.24)),mx=(x+xx)/2,my=(y+yy)/2;
    ctx.save();ctx.translate(mx,my);ctx.rotate(Math.atan2(dy,dx));ctx.beginPath();ctx.moveTo(size,0);ctx.lineTo(-size,-size*.72);ctx.lineTo(-size,size*.72);ctx.closePath();
    ctx.setLineDash([]);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#242b2a';ctx.lineWidth=1;ctx.stroke();ctx.restore();
  }
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  path(r.lines,'#152e29e6',width+2.2);path(r.lines,'#8ce5ae',width);
  path(r.caps,'#173129',width+1.7);path(r.caps,'#a7ecc1',width);
  if(r.passages.length){
    path(r.passages,'#173129',width+1.7);path(r.passages,'#a7ecc1',width,[4,2]);
  }
  if(highlight){
    const walk=highlight.moves.filter(([, ,k])=>k==='walk'||k==='contact');
    path(walk,'#473413',width+2.3);path(walk,'#ffdd70',width+.7);
  }
  for(const [a,b,kind] of r.jumps){
    const reverse=kind==='lift'&&r.jumps.some(j=>j[0]===b&&j[1]===a&&j[2]==='lift');
    if(reverse&&a>b)continue;
    const color=kind==='ring'?'#ff9374':kind==='lift'?'#91d8ff':'#a8f1d2';
    path([[a,b]],'#252d29',width+2.3);path([[a,b]],color,width,[5,4]);
    if(reverse){
      const mid=(a+b)/2,half=Math.trunc((mid/p.w))*p.w+a%p.w;
      arrow(half,b,color);arrow(half,a,color);
    }else arrow(a,b,color);
  }
  for(const [index,pair] of r.seams.entries()){
    for(const n of pair){
      const [x,y]=at(n),left=n%p.w===0,txt=(left?'← ':'')+String.fromCharCode(65+index)+(left?'':' →');
      ctx.fillStyle='#203b35';ctx.fillRect(x-14,y-9,28,18);ctx.strokeStyle='#a2f3cd';ctx.lineWidth=1;ctx.setLineDash([]);ctx.strokeRect(x-14,y-9,28,18);
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 11px sans-serif';ctx.fillStyle='#c7ffe1';ctx.fillText(txt,x,y);
    }
  }
  for(const n of r.gates){
    const [x,y]=at(n);ctx.beginPath();ctx.arc(x,y,Math.min(4,Math.max(2,scale*.3)),0,2*Math.PI);
    ctx.fillStyle='#d9ac68';ctx.fill();ctx.strokeStyle='#483d2e';ctx.lineWidth=1;ctx.setLineDash([]);ctx.stroke();
  }
  ctx.restore();
}
