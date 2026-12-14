const artLayouts=new Map(),palettePages=new Map(),renderChunks=new Map();
let artChunkBytes=0,artRedraw=0,artSceneId=null;
let neutralArt=true;
function clearRenderChunks(){
  for(const old of renderChunks.values())old.width=old.height=0;
  renderChunks.clear();artChunkBytes=0;
}
if(typeof document!=='undefined'){
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden){clearRenderChunks();schedulePlanDraw();}
  });
}
function schedulePlanDraw(){
  if(artRedraw)return;
  artRedraw=requestAnimationFrame(()=>{artRedraw=0;drawPlan();});
}
function sceneLayout(id,band,useProgress=true){
  const s=sceneArt.scenes[id],variant=s.bands?.[band],on=useProgress&&s.opened&&flagOpen(s.opened.key)?s.opened.bands[band]:undefined;
  const key=id+'/'+(variant??'base')+(on!==undefined?'/open'+on:'');
  if(artLayouts.has(key))return artLayouts.get(key);
  let grid;
  if(on!==undefined||variant!==undefined){
    grid=(on!==undefined?sceneLayout(id,band,false):sceneLayout(id,100,false)).grid.slice();
    const patch=on!==undefined?s.opened.patches[on]:s.patches[variant];
    for(let k=0;k<patch.length;k+=2)grid[patch[k]]=patch[k+1];
  }else{
    const raw=atob(s.grid);grid=new Uint32Array(plans[id].w*plans[id].h);
    let pos=0;for(let i=0;i<raw.length;i+=4){
      const n=raw.charCodeAt(i),v=raw.charCodeAt(i+1)|(raw.charCodeAt(i+2)<<8)|(raw.charCodeAt(i+3)<<16);
      grid.fill(v,pos,pos+n);pos+=n;
    }
  }
  const result={key,grid};artLayouts.set(key,result);return result;
}
function pageImage(page){
  if(palettePages.has(page)){
    const cached=palettePages.get(page);palettePages.delete(page);palettePages.set(page,cached);return cached;
  }
  if(palettePages.size>=32){
    for(const [n,old] of palettePages){if(old.complete)palettePages.delete(n);if(palettePages.size<32)break;}
  }
  const img=new Image();img._artReady=false;
  const done=()=>{if(palettePages.get(page)!==img)return;img._artReady=true;schedulePlanDraw();};
  img.onload=()=>{if(img.decode)img.decode().then(done,done);else done();};
  img.onerror=()=>{if(palettePages.get(page)===img)palettePages.delete(page);};
  img.src=sceneArt.pages[page];
  if(img.complete&&img.naturalWidth){if(img.decode)img.decode().then(done,done);else img._artReady=true;}
  palettePages.set(page,img);return img;
}
function sceneChunk(id,layout,cx,cy,tileSize){
  const tone=neutralArt?null:plans[id].tone;
  const key=layout.key+'/'+cx+'/'+cy+'/'+tileSize+(tone?'/tone':''),existing=renderChunks.get(key);
  if(existing){renderChunks.delete(key);renderChunks.set(key,existing);return existing;}
  const p=plans[id],left=cx*16,top=cy*16,cols=Math.min(16,p.w-left),rows=Math.min(16,p.h-top);
  const pages=new Set();
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)pages.add(layout.grid[(top+y)*p.w+left+x]>>>10);
  const images=new Map();let ready=true;
  for(const n of pages){const img=pageImage(n);images.set(n,img);if(!img._artReady||!img.complete||!img.naturalWidth)ready=false;}
  if(!ready)return null;
  const cv=document.createElement('canvas');cv.width=cols*tileSize;cv.height=rows*tileSize;
  const ctx=cv.getContext('2d',{alpha:false,willReadFrequently:true});ctx.imageSmoothingQuality='high';
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const n=layout.grid[(top+y)*p.w+left+x];
    ctx.drawImage(images.get(n>>>10),(n&31)*32,((n>>>5)&31)*32,32,32,x*tileSize,y*tileSize,tileSize,tileSize);
  }
  if(tone){
    const [red,green,blue,gray]=tone,blend=gray/255,keep=1-blend;
    const block=ctx.getImageData(0,0,cv.width,cv.height),px=block.data;
    for(let n=0;n<px.length;n+=4){const r=px[n],g=px[n+1],b=px[n+2],luma=blend*(r*.299+g*.587+b*.114);
      px[n]=r*keep+luma+red;px[n+1]=g*keep+luma+green;px[n+2]=b*keep+luma+blue;}
    ctx.putImageData(block,0,0);
  }
  renderChunks.set(key,cv);artChunkBytes+=cv.width*cv.height*4;
  while(artChunkBytes>24*1024*1024){
    const first=renderChunks.keys().next().value,old=renderChunks.get(first);renderChunks.delete(first);
    artChunkBytes-=old.width*old.height*4;old.width=old.height=0;
  }
  return cv;
}
function drawSceneArt(ctx,id,ox,oy,scale,w,h,dpr){
  if(artSceneId!==id){clearRenderChunks();artSceneId=id;}
  const p=plans[id],layout=sceneLayout(id,currentSenBand());
  const unit=scale*dpr<=8?8:scale*dpr<=16?16:32;
  const startX=Math.max(0,Math.floor(-ox/scale/16)),startY=Math.max(0,Math.floor(-oy/scale/16));
  const endX=Math.min(Math.ceil(p.w/16),Math.ceil((w-ox)/scale/16)),endY=Math.min(Math.ceil(p.h/16),Math.ceil((h-oy)/scale/16));
  ctx.fillStyle='#101411';ctx.fillRect(0,0,w,h);let ready=true;
  ctx.imageSmoothingEnabled=scale<32;ctx.imageSmoothingQuality='high';
  // Snap shared chunk boundaries to physical pixels to avoid hairline gaps at fit zoom.
  const snap=v=>Math.round(v*dpr)/dpr;
  for(let cy=startY;cy<endY;cy++)for(let cx=startX;cx<endX;cx++){
    const chunk=sceneChunk(id,layout,cx,cy,unit);if(!chunk){ready=false;continue;}
    const x=snap(ox+cx*16*scale),y=snap(oy+cy*16*scale);
    const right=snap(ox+(cx*16+chunk.width/unit)*scale),bottom=snap(oy+(cy*16+chunk.height/unit)*scale);
    ctx.drawImage(chunk,x,y,right-x,bottom-y);
  }
  return ready;
}
function paintFogBoundary(ctx,zone,w,ox,oy,scale){
  if(!zone.paths){
    const cells=new Set(zone.cells),tiles=new Path2D(),outline=new Path2D(),hatch=new Path2D();
    function edge(x,y,dx,dy){outline.moveTo(x,y);outline.lineTo(x+dx,y+dy);}
    for(const n of cells){
      const x=n%w,y=Math.floor(n/w);tiles.rect(x,y,1,1);
      hatch.moveTo(x+.12,y+.86);hatch.lineTo(x+.86,y+.12);
      if(!cells.has(n-w))edge(x,y,1,0);
      if(!cells.has(n+w))edge(x,y+1,1,0);
      if(x===0||!cells.has(n-1))edge(x,y,0,1);
      if(x===w-1||!cells.has(n+1))edge(x+1,y,0,1);
    }
    zone.paths={tiles,outline,hatch};
  }
  const {tiles,outline,hatch}=zone.paths;
  ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
  ctx.fillStyle='rgba(203,60,55,.60)';ctx.fill(tiles);
  if(scale>=6){
    ctx.strokeStyle='rgba(255,220,196,.85)';ctx.lineWidth=Math.min(.12,1.5/scale);ctx.stroke(hatch);
  }
  if(scale>=11){
    ctx.strokeStyle='rgba(80,28,29,.58)';ctx.lineWidth=.8/scale;ctx.stroke(tiles);
  }
  ctx.strokeStyle='#ffd4ac';ctx.lineWidth=Math.min(.16,1.4/scale);ctx.stroke(outline);ctx.restore();
}
function paintPinLabels(ctx,items,w,h,reserved,mapBox=null){
  ctx.save();ctx.textAlign='left';ctx.textBaseline='middle';
  const used=[...reserved],hits=[];
  function linesFor(text,maxWidth){
    const lines=[];let line='';
    for(const ch of text){
      if(line&&ctx.measureText(line+ch).width>maxWidth){lines.push(line);line='';}
      line+=ch;
    }
    if(line)lines.push(line);return lines;
  }
  function overlapArea(b){
    if(!mapBox)return 0;
    const ix=Math.max(0,Math.min(b.x+b.w,mapBox.x+mapBox.w)-Math.max(b.x,mapBox.x));
    const iy=Math.max(0,Math.min(b.y+b.h,mapBox.y+mapBox.h)-Math.max(b.y,mapBox.y));
    return ix*iy;
  }
  for(const item of items){
    if(item.x<0||item.y<0||item.x>w||item.y>h)continue;
    const titleFont='600 12px "Microsoft YaHei", sans-serif',noteFont='11px "Microsoft YaHei", sans-serif';
    const maxWidth=Math.min(194,w-20);ctx.font=titleFont;
    const title=linesFor(item.text,maxWidth),titleWidth=Math.max(...title.map(t=>ctx.measureText(t).width));
    ctx.font=noteFont;
    const note=linesFor(item.condition||'',maxWidth),noteWidth=Math.max(0,...note.map(t=>ctx.measureText(t).width));
    const tw=Math.ceil(Math.max(titleWidth,noteWidth))+12,th=8+title.length*14+note.length*14;
    const nearLeft=mapBox&&item.x-mapBox.x<=36;
    const nearRight=mapBox&&mapBox.x+mapBox.w-item.x<=36;
    const nearTop=mapBox&&item.y-mapBox.y<=28;
    const nearBottom=mapBox&&mapBox.y+mapBox.h-item.y<=28;
    const primary=nearLeft?[[-tw-9,-th/2],[9,-th/2],[-tw/2,-th-12],[-tw/2,12]]:
      nearRight?[[9,-th/2],[-tw-9,-th/2],[-tw/2,-th-12],[-tw/2,12]]:
      nearTop?[[-tw/2,-th-12],[-tw/2,12],[9,-th/2],[-tw-9,-th/2]]:
      nearBottom?[[-tw/2,12],[-tw/2,-th-12],[9,-th/2],[-tw-9,-th/2]]:
      [[9,-th/2],[-tw-9,-th/2],[-tw/2,-th-12],[-tw/2,12]];
    const offsets=[...primary,
      nearLeft?[-tw+9,-th-20]:[-9,-th-20],
      nearLeft?[-9,-th-20]:[-tw+9,-th-20],
      nearLeft?[-tw+9,20]:[-9,20],
      nearLeft?[-9,20]:[-tw+9,20],
      [-tw/2,-th-38],[-tw/2,38]];
    function candidate(dx,dy,allowSelf=false){
      const x=Math.min(w-tw-2,Math.max(2,item.x+dx)),y=Math.min(h-th-2,Math.max(2,item.y+dy));
      if(!allowSelf&&item.x>=x-3&&item.x<=x+tw+3&&item.y>=y-3&&item.y<=y+th+3)return null;
      if(used.some(b=>x<b.x+b.w+3&&x+tw+3>b.x&&y<b.y+b.h+2&&y+th+2>b.y))return null;
      if(items.some(other=>other!==item&&(other.x!==item.x||other.y!==item.y)&&other.x>=x-3&&other.x<=x+tw+3&&other.y>=y-3&&other.y<=y+th+3))return null;
      return {x,y,w:tw,h:th,index:item.index};
    }
    let box=null,bestScore=Infinity;
    offsets.forEach(([dx,dy],rank)=>{
      const b=candidate(dx,dy);if(!b)return;
      const score=overlapArea(b)/(tw*th)*100+rank;
      if(score<bestScore){bestScore=score;box=b;}
    });
    if(!box&&(item.door||item.inlet)){
      // Crowded entrances (including distinct outcomes at one tile) may need
      // a longer leader. Pick the nearest remaining space on the viewport.
      let best=Infinity;
      for(let y=2;y<=h-th-2;y+=8)for(let x=2;x<=w-tw-2;x+=12){
        const distance=Math.hypot(Math.max(x-item.x,0,item.x-x-tw),Math.max(y-item.y,0,item.y-y-th));
        if(distance>=best)continue;
        const b=candidate(x-item.x,y-item.y);if(!b)continue;
        const cost=distance+overlapArea(b)/(tw*th)*24;
        if(cost<best){best=cost;box=b;}
      }
    }
    if(!box)for(const [dx,dy] of offsets){box=candidate(dx,dy,true);if(box)break;}
    if(!box)continue;
    const {x,y}=box;used.push(box);hits.push(box);
    ctx.strokeStyle='#e8dbaf';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(item.x,item.y);
    ctx.lineTo(Math.max(x,Math.min(x+tw,item.x)),Math.max(y,Math.min(y+th,item.y)));ctx.stroke();
    ctx.fillStyle=item.disabled?'#e5d7df':item.inlet?'#d4e8dd':item.ring?'#ffd3bd':item.fire?'#f6ce80':'#f2e7cb';ctx.fillRect(x,y,tw,th);
    ctx.strokeStyle='#3b3c31';
    ctx.strokeRect(x+.5,y+.5,tw-1,th-1);
    ctx.fillStyle='#252c26';ctx.font=titleFont;let lineY=y+11;
    for(const line of title){ctx.fillText(line,x+6,lineY);lineY+=14;}
    ctx.font=noteFont;ctx.fillStyle=item.disabled?'#634157':'#70481c';
    for(const line of note){ctx.fillText(line,x+6,lineY);lineY+=14;}
  }
  ctx.restore();return hits;
}
