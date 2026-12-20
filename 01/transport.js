'use strict';
function pathTo(from,to){
 const n=route.length,s=route.indexOf(from),t=route.indexOf(to);
 const cw=(t-s+n)%n,ccw=(s-t+n)%n;
 const dir=cw<=ccw?1:-1;
 return Array.from({length:Math.min(cw,ccw)+1},(_,i)=>route[(s+i*dir+n)%n]);
}
function busMode(loop=false){
 const dwell=1300,run=2500,n=route.length;
 const travel=()=>state==='route'||state==='tour';
 const modulo=i=>(i%n+n)%n;
 const at=k=>route[modulo(route.indexOf(current)+dir*k)];
 const next=()=>path[step+1];
 const ease=t=>t*t*(3-2*t);
 let state='park',from=current,end='',landing=entry(current),path=[],step=0,dir=1;
 let paused=false,autoOff=false,discard=false,elapsed=0,stamp=0,frame=0,timer=0;
 let front,back,waiting=false,turnAtNext='',shownDir=0;
 view.innerHTML=`<div class="rideWindow"><div class="glass"><div class="passing"></div></div>
  <img class="busFrame" src="assets/frame.webp" alt="햇살이 비치는 서하도 마을버스 창가">
  <div class="stationFlag" aria-live="polite"><div class="stopTitle"></div><h1 id="nextStop"></h1><p class="stopSub"></p></div>
  <button class="bell" aria-label="하차 벨" title="하차 벨"><span></span></button>
 </div>
 <section class="rail" aria-label="버스 노선">
  <div class="routeHeader">
   <div class="number">${ico('bus')}<span id="ticket"></span></div>
   <div class="controls">
    <button class="allStops" aria-haspopup="dialog">${ico('map')}전체 노선</button>
    <button class="drive"></button><button class="off"></button>
   </div>
  </div>
  <div class="busTrack" role="group" aria-label="정류장을 선택해 행선지 변경">
   <div class="busLine"></div><div class="busNodes"></div>
   <svg class="busCar" viewBox="0 0 58 39" aria-hidden="true">
    <path d="M3 26V10Q3 4 9 4H43Q48 4 50 10L55 22V30H3Z" fill="#ffbd42" stroke="#173e41" stroke-width="2.3" stroke-linejoin="round"/>
    <path fill="#1e4a4f" d="M7 9h8v10H7zm11 0h8v10h-8zm11 0h8v10h-8zm11 0h6l4.7 10H40z"/>
    <path d="M3 23h39" fill="none" stroke="#fff9da" stroke-width="2.8"/><path d="M50 24h5" stroke="#fffbd5" stroke-width="4"/>
    <g fill="#fffdf5" stroke="#153b40" stroke-width="3.4"><circle cx="14" cy="30" r="4.6"/><circle cx="43" cy="30" r="4.6"/></g>
   </svg>
  </div>
  <div class="busReadout"><span class="legState"></span><span class="legInfo"></span></div>
 </section>`;
 const drive=$('.drive'),off=$('.off'),bell=$('.bell'),glass=$('.passing'),nodes=$('.busNodes');
 const readout=$('.legInfo'),phase=$('.legState');
 const buttons=route.map((id,j)=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.stop=id;b.title=places[id][0];b.setAttribute('aria-label',b.title);
  b.innerHTML='<i></i><span>'+busNames[j]+'</span>';
  nodes.append(b);return b;
 });
 // The bus stays at the viewing point. Only a station far outside the
 // viewport is recycled at each stop, including across the island seam.
 function placeRail(){
  if(shownDir&&shownDir!==dir&&!reduce){
   const old=nodes.cloneNode(true);old.inert=true;old.setAttribute('aria-hidden','true');
   nodes.before(old);
   const out=old.animate([{opacity:1},{opacity:0}],{duration:210,fill:'forwards'});
   out.onfinish=()=>old.remove();
   nodes.animate([{opacity:0},{opacity:1}],{duration:260});
  }
  shownDir=dir;
  const j=route.indexOf(current);
  nodes.style.transform='translate3d(0,0,0)';
  buttons.forEach((b,i)=>{
   const offset=modulo((i-j)*dir+5)-5;
   b.style.left=offset*100+'%';
   b.dataset.side=offset<0?'past':offset?'ahead':'now';
   b.setAttribute('aria-pressed',!offset);
   b.tabIndex=offset>=-1&&offset<=2?0:-1;
   const target=state==='route'&&b.dataset.stop===end;
   b.classList.toggle('target',target);
   b.classList.toggle('onWay',offset>0&&travel()&&(state==='tour'||path.slice(step+1).includes(b.dataset.stop)));
  });
 }
 function sceneImage(id){
  const img=new Image();img.draggable=false;
  img.alt=places[id][1];img.dataset.scene=id;img.decoding='async';
  img.onerror=()=>{img.onerror=null;img.src=src(id)};
  img.src=vista(id);return img;
 }
 function prepare(){
  if(!travel()||!next())return;
  const id=next()===end?landing:entry(next());
  if(next()===end&&!navigator.connection?.saveData)getBubble(id,'low').catch(()=>{});
  const image=back=sceneImage(id);
  image.style.opacity='0';glass.append(image);
  waiting=true;
  function ready(){if(back===image&&!discard)waiting=false}
  if(image.decode)image.decode().then(ready,()=>{if(image.complete)ready();else image.addEventListener('load',ready,{once:true})});
  else image.onload=ready;
  image.addEventListener('error',()=>{if(!image.onerror&&image.src.endsWith('/assets/'+id+'.webp'))ready()});
 }
 function showScene(id){
  if(front&&front.dataset.scene===id)return;
  const img=sceneImage(id);
  if(!front||reduce){glass.replaceChildren(img);front=img;return}
  const old=front;front=img;img.style.opacity='0';glass.append(img);
  img.onload=()=>{
   if(discard||front!==img)return;
   img.style.opacity='1';img.animate([{opacity:0},{opacity:1}],{duration:380}).onfinish=()=>old.remove();
  };
 }
 function paint(p){
  nodes.style.transform='translate3d('+(-100*p)+'%,0,0)';
  if(!back)return;
  const opacity=ease(Math.min(1,Math.max(0,(p-.23)/.54)));
  back.style.opacity=opacity;
  if(!reduce){
   front.style.transform='translate3d('+(-5.6*p)+'%,0,0) scale(1.12)';
   back.style.transform='translate3d('+(5.6*(1-p))+'%,0,0) scale(1.12)';
  }
 }
 function status(){
  const arrived=state==='arrived',title=places[current][0],tour=state==='tour';
  const remaining=path.length-1-step;
  phase.textContent=paused?'잠시 정차':!travel()?(arrived?'도착':'승차 대기'):elapsed<=dwell?'정차 중':'운행 중';
  readout.textContent=autoOff&&travel()?'하차 예약 · '+namesAt(landing):turnAtNext?'다음 정류장에서 경로 변경':travel()?
   (tour?'섬 한 바퀴 · '+remaining+'곳 남음':places[end][0]+'까지 '+remaining+'정거장'):arrived?title+'에 도착했어요':'가고 싶은 정류장을 선택하세요';
 }
 function update(){
   const tour=state==='tour',arrived=state==='arrived',title=places[current][0];
   const area=places[end||current][0],spot=end&&landing!==entry(end)?namesAt(landing):'';
   view.classList.toggle('rolling',travel()&&!paused);view.classList.toggle('waiting',arrived);
   $('.stopTitle').textContent=arrived?(spot?area+' 정류장에 도착했어요':'정류장에 도착했어요'):travel()?tour?'순환선 · 섬 한 바퀴':area+'행'+(spot?' · '+spot:' 순환버스'):'서하도 순환선';
   $('#nextStop').textContent=arrived&&spot?spot:title;
   $('.stopSub').textContent=travel()&&next()?'다음 정류장 · '+places[next()][0]:arrived?places[landing][2]:places[current][2];
   $('#ticket').textContent=travel()&&!tour?places[from][0]+'  —  '+area:arrived?title+' 도착':'서하도 순환선';
   drive.innerHTML=travel()?ico(paused?'play':'stop')+(paused?'계속 가기':'잠시 정차'):ico('play')+'한 바퀴 타기';
   off.innerHTML=state==='route'?ico('bus')+'바로 도착':ico('walk')+(arrived?'<span class="busOffName">'+title+'에서</span> 내리기':'여기서 내리기');
   bell.classList.toggle('reserved',autoOff);bell.setAttribute('aria-pressed',autoOff);
   bell.title=state==='route'?(autoOff?'하차 예약 취소':'도착 시 자동 하차'):'여기서 내리기';
   bell.setAttribute('aria-label','하차 벨 · '+bell.title);
   status()
 }
 function clearBack(){
  if(back)back.remove();
  back=null;waiting=false;
  if(front)front.style.transform='';
 }
 function arriveNow(){
   clearTimeout(timer);cancelAnimationFrame(frame);clearBack();
   if(state==='tour'){end=path[path.length-1];landing=entry(end)}
   current=end||current;paused=false;state='arrived';turnAtNext='';
   showScene(landing);placeRail();update();
   if(!navigator.connection?.saveData)getBubble(landing,'high').catch(()=>{});
   if(autoOff)timer=setTimeout(()=>{if(!discard)disembark(landing)},1000);
 }
 function advance(){
   step++;current=path[step];elapsed=0;
   front.remove();front=back;back=null;front.style.opacity='1';front.style.transform='';
   if(turnAtNext){begin(turnAtNext);return}
   if(step>=path.length-1){arriveNow();return}
   prepare();placeRail();update();
 }
 function tick(now){
  if(discard||!travel()||paused)return;
  const dt=stamp?Math.max(0,Math.min(70,now-stamp)):0;stamp=now;
  if(!sheet.open&&!document.hidden){
   const wasDwelling=elapsed<=dwell;
   elapsed+=dt;if(waiting)elapsed=Math.min(elapsed,dwell);
   if(wasDwelling&&elapsed>dwell)status();
   if(elapsed>dwell){
    const p=Math.min(1,(elapsed-dwell)/run);
    if(!reduce||p===1)paint(ease(p));
    if(p>=1){advance();if(!elapsed)return schedule()}
   }
  }
  schedule()
 }
 function schedule(){
  cancelAnimationFrame(frame);
  if(!discard&&travel()&&!paused)frame=requestAnimationFrame(tick)
 }
 function begin(id,isTour=false){
  clearTimeout(timer);cancelAnimationFrame(frame);clearBack();
  from=current;step=0;elapsed=stamp=0;paused=autoOff=false;turnAtNext='';
  if(isTour){
    dir=1;path=Array.from({length:n+1},(_,i)=>at(i));state='tour';end='';landing=entry(from)
  }else{
    end=stationOf(id);path=pathTo(from,end);landing=entry(id);state='route';
    if(path.length===1)return arriveNow();
    dir=route[modulo(route.indexOf(from)+1)]===path[1]?1:-1;
  }
  if(!front)showScene(entry(current));
  placeRail();prepare();update();schedule()
 }
 function choose(id){
   if(travel()&&elapsed>dwell&&!reduce){
    // Finish the leg before turning around. Never snap back to the last stop.
    turnAtNext=id;autoOff=false;paused=false;stamp=0;update();schedule();
   } else begin(id)
 }
 let exiting=false,exitPanel;
 function disembark(id){
  if(exiting||discard)return;
  if(reduce||!front?.naturalWidth||!glass.getBoundingClientRect)return arrive(id);
  exiting=true;cancelAnimationFrame(frame);clearTimeout(timer);
  getBubble(id).catch(()=>{});
  const pane=exitPanel=document.createElement('img');
  pane.className='stepOff';pane.alt='';pane.src=vista(id);
  const win=glass.getBoundingClientRect();
  document.body.append(pane);
  const end=()=>{if(!discard)arrive(id)};
  const change=pane.animate([
   {clipPath:'inset('+win.y+'px '+(innerWidth-win.right)+'px '+(innerHeight-win.bottom)+'px '+win.left+'px round 52px)',opacity:0},
   {opacity:1,offset:.72},
   {clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1}
  ],{duration:430,fill:'forwards',easing:'cubic-bezier(.36,.05,.24,1)'});
  change.onfinish=end
 }
 function getOff(){
  if(state==='route'){
    if(turnAtNext){end=turnAtNext;landing=entry(end)}
    arriveNow();return
  }
  disembark(state==='arrived'?landing:entry(current))
 }
 drive.onclick=()=>{
   if(travel()){paused=!paused;stamp=0;update();schedule()}
   else begin(current,true)
 };
 off.onclick=getOff;
 bell.onclick=()=>{
  if(state==='route'){
   autoOff=!autoOff;toast(autoOff?places[end][0]+'에 도착하면 자동으로 내려요.':'자동 하차를 취소했어요.');update()
  }else getOff()
 };
 nodes.onclick=e=>{const b=e.target.closest('[data-stop]');if(b)choose(b.dataset.stop)};
 $('.allStops').onclick=()=>{
  clearTimeout(timer);
  modal('서하도 순환선 · 전체 노선',`<div class="busPicker">${route.map((_,i)=>{
    const id=at(i);
    return `<button data-board="${id}" ${id===current?'aria-current="location"':''}>
     <img src="${vista(id)}" alt=""><span>${places[id][0]}</span>${!i?'<b>현재</b>':id===end&&travel()?'<b>도착지</b>':i===1?'<b>다음</b>':''}</button>`
  }).join('')}</div>`,'large busSheet');
  $('.busPicker').onclick=e=>{const b=e.target.closest('[data-board]');if(b){sheet.close();choose(b.dataset.board)}};
  sheet.addEventListener('close',()=>{stamp=0;if(!discard&&state==='arrived'&&autoOff)timer=setTimeout(()=>{if(!discard)disembark(landing)},750)},{once:true});
 };
 if(loop)begin(current,true);else if(destination)begin(destination);else{showScene(entry(current));placeRail();update()}
 clean=()=>{exitPanel?.remove();clearTimeout(timer);cancelAnimationFrame(frame);discard=true}
}
