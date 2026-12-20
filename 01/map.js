'use strict';
const pinsByMap={
 air:{eun:[.516,.235],sol:[.216,.617],dal:[.431,.80],bud:[.733,.683]},
 line:{eun:[830/1600,235/1050],sol:[355/1600,583/1050],dal:[676/1600,795/1050],bud:[1170/1600,687/1050]},
 paper:{eun:[.525,.259],sol:[.266,.576],dal:[.378,.784],bud:[.672,.751]}
};
const firstStreet=v=>({eun:'eun2',sol:'sol3',dal:'dal2',bud:'bud2'})[v];
function mapMode(){
 const air=mapKind==='air',paper=mapKind==='paper',file=air?src('air'):paper?src('seohado'):'assets/line.svg';
 view.dataset.map=mapKind;
 topbar.dataset.map=mapKind;
 view.innerHTML=`<div class="brine"></div><div class="mapViewport">
 <canvas id="land" role="img" aria-label="서하도 항공 지형"></canvas>
 ${paper?`<svg id="flat" viewBox="0 0 1536 1024" preserveAspectRatio="none" role="img" aria-label="수채화 지도">
   <image href="${file}" width="1536" height="1024"/>
   <g aria-label="승마장">
     <path fill="#fdf5dc" d="M301 466.8h6.5v4.4l-6.5.5Z"/>
     <path fill="#0b321d" d="M293.4 471.8Q303 470.2 312.7 469.3C315.1 469 315.5 472.1 313 472.2Q303.4 472.6 294.9 473.8C293 474 292.2 472.3 293.4 471.8Z"/>
   </g>
 </svg>`:`<img id="flat" src="${file}" draggable="false" alt="${mapTypes.find(p=>p[0]===mapKind)[1]}">`}
 <div class="moor">${villages.map(id=>`<button class="stopPin" data-do="street:${firstStreet(id)}" data-v="${id}" aria-label="${zones[id][0]} 거리뷰 열기"><span>${ico('walk')}${zones[id][0]}</span><i></i></button>`).join('')}</div>
 </div>
 <div class="coastIntro">
  <div class="mast"><div class="mastNote"><i></i>섬 지도와 거리뷰</div>
  <h1><img src="assets/title.svg" alt="서하도"></h1>
  <p>마을을 고르고 33곳의 거리를 360°로 둘러보세요.</p></div>
  <div class="coastList">${villages.map(id=>`<button class="pickTown" data-v="${id}" data-do="street:${firstStreet(id)}"><img src="${vista(firstStreet(id))}" alt=""><span><b>${zones[id][0]}</b><small>${zones[id][2]}</small></span>${ico('next')}</button>`).join('')}</div>
 ${(lastStreet||here)?`<button class="mapResume" data-do="street:${lastStreet||here}">${ico('pin')}${namesAt(lastStreet||here)} 거리뷰로 돌아가기</button>`:''}
 </div>
 <div class="mapSwitch" role="group" aria-label="지도 종류">${mapTypes.map(([id,name])=>`<a href="#island/${id}" ${mapKind===id?'aria-current="page"':''}><img src="${id==='line'?'assets/line.svg':src(id==='air'?'air':'seohado')}" alt="">${name}</a>`).join('')}</div>
 <div class="mapTools">
 <button class="north" title="북쪽으로 정렬" aria-label="북쪽으로 정렬"><span>N</span><svg viewBox="0 0 40 40" width="30"><path fill="#c34e30" d="M20 2 27 24 20 20 13 24Z"/><path fill="#0f4b54" d="M20 38 13 18 20 21 27 18Z"/></svg></button>
 <div class="scaleTools">${send('in','지도 확대','plus')+send('out','지도 축소','minus')+send('fit','지도 원래대로','reset')}</div>
 </div>
 <div class="mapCaption">${ico(air?'orbit':'focus')}${air?'드래그로 회전 · 스크롤로 확대':'드래그로 이동 · 스크롤로 확대'}</div>`;
 let disposed=false,draw,turn=0,tilt=.48,z=1,dx=0,dy=0,raf=0,loaded=false;
 const canvas=$('#land'),area=$('.mapViewport'),picture=$('#flat'),pins=$$('.stopPin'),compass=$('.north'),sheets=$$('.mapSwitch a');
 let width=0,cx=0,cy=0,frameW,frameH;
 function fit(){
   if(disposed)return;
   frameW=area.clientWidth;frameH=area.clientHeight;
   const dpr=Math.min(devicePixelRatio,1.65);
   if(canvas.width!==Math.round(frameW*dpr))canvas.width=Math.round(frameW*dpr);
   if(canvas.height!==Math.round(frameH*dpr))canvas.height=Math.round(frameH*dpr);
   request()
 }
 function paint(){
   raf=0;if(disposed)return;
   const compact=matchMedia('(max-width: 780px) and (min-height: 541px)').matches;
   const ratio=mapKind==='line'?1600/1050:1.5;
   const w0=Math.min(compact?frameW*.99:frameW*.94,frameH*(air?1.58:1.369));
   width=w0*z;
   const spillX=Math.max(0,width-frameW*.8)*.52,spillY=Math.max(0,width/ratio-frameH*.72)*.5;
   dx=limit(dx,-spillX,spillX);dy=limit(dy,-spillY,spillY);
   cx=frameW*(compact?.5:.487)+dx;cy=frameH*(compact?.512:.5)+dy;
   let project;
   if(draw){
     project=draw({cx,cy,width,yaw:turn,pitch:tilt});
     picture.hidden=true;
   }else{
     const h=width/ratio;
     picture.style.cssText=`width:${width}px;height:${h}px;left:${cx-width/2}px;top:${cy-h/2}px`;
     project=(u,v)=>({x:cx+(u-.5)*width,y:cy+(v-.5)*h})
   }
   compass.firstElementChild.style.transform=`rotate(${turn}rad)`;
   $('svg',compass).style.transform=`rotate(${turn}rad)`;
   for(const b of pins){
     let {x,y}=project(...pinsByMap[mapKind][b.dataset.v]);
     b.style.transform=`translate3d(${x}px,${y}px,0)`;
     b.classList.toggle('below',y<(compact?44:51));
     b.hidden=x<8||x>frameW-8||y<4||y>frameH-4;
   }
 }
 function request(){if(!raf)raf=requestAnimationFrame(paint)}
 function prepare(){
   if(disposed||loaded)return;loaded=true;
   if(air&&window.relief){try{draw=window.relief(canvas,picture,{})}catch{draw=null}}
   if(!draw)canvas.hidden=true;
   if(air&&!draw)view.classList.add('plainAir');
   request()
 }
 picture.onload=prepare;
 const ob=new ResizeObserver(fit);ob.observe(area);fit();
 if(paper||(picture.complete&&picture.naturalWidth))prepare();
 const fingers=new Map();let dist=0,wasDrag=false;
 const distance=()=>{const [a,b]=[...fingers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 const zoom=v=>{z=limit(z*v,.72,2.55);if(z<=1)dx=dy=0;request()};
 area.onpointerdown=e=>{
   if(e.button!==0)return;
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});wasDrag=false;
   if(fingers.size===2)dist=distance();
 };
 area.onpointermove=e=>{
   const p=fingers.get(e.pointerId);if(!p)return;const x=e.clientX-p.x,y=e.clientY-p.y;
   if(!wasDrag&&Math.hypot(x,y)<4)return;
   wasDrag=true;area.setPointerCapture(e.pointerId);p.x=e.clientX;p.y=e.clientY;
   if(fingers.size===2){const d=distance();if(dist>3)zoom(d/dist);dist=d}
   else if(!draw||e.shiftKey||z>1.22){dx+=x;dy+=y}
   else{turn+=x*.006;tilt=limit(tilt+y*.004,0,.95)}
   request()
 };
 const release=e=>fingers.delete(e.pointerId);
 area.onpointerup=area.onpointercancel=release;
 area.onpointerleave=e=>{if(!area.hasPointerCapture(e.pointerId))release(e)};
 area.onclick=e=>{if(wasDrag&&e.detail)e.stopPropagation()};
 area.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015))},{passive:false});
 const reset=()=>{tilt=.48;turn=0;dx=dy=0;z=1;request()};
 compass.onclick=reset;
 $('.scaleTools').onclick=e=>{
   const target=e.target.closest('button')?.dataset.do;
   if(target==='fit')reset();else if(target)zoom(target==='in'?1.23:1/1.23)
 };
 for(let b of $$('[data-v]')){
   const toggle=v=>$$('[data-v="'+b.dataset.v+'"]').forEach(btn=>btn.classList.toggle('lit',v));
   b.onmouseenter=b.onfocus=()=>toggle(true);
   b.onmouseleave=b.onblur=()=>toggle(false)
 }
 function keys(e){if(sheet.open)return;if(e.key==='Home')return reset();
 if(e.key==='+'||e.key==='=')zoom(1.22);if(e.key==='-')zoom(.82);
 if(e.key.startsWith('Arrow')){e.preventDefault();const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,v=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;
 if(draw){turn+=.19*d;tilt=limit(tilt+.08*v,0,.95)}else{dx-=d*22;dy-=v*22}request()}}
 document.addEventListener('keydown',keys);
 clean=()=>{disposed=true;ob.disconnect();if(raf)cancelAnimationFrame(raf);picture.onload=null;draw?.dispose();document.removeEventListener('keydown',keys)};
}
