'use strict';
let cameraOn=()=>{},filter=0;
const treatment=['none','sepia(23%) saturate(1.15) brightness(1.05) contrast(.91)','grayscale(1) contrast(1.1)'];
const limit=(n,a,b)=>Math.min(b,Math.max(a,n));
function initCamera(lookAround){
 const scene=$('#scene'),image=$('#vista'),p=places[current],overlay=$('#cameraLayer'),photoScene=scene;
 const focus=()=>.5;
 let zoom=1,cx=focus(),cy=.5,box={},size={},active=false;
 function paint(){
  const w=scene.clientWidth,h=scene.clientHeight,portion=active?box:{x:0,y:0,w,h};
  const aspect=image.naturalWidth?image.naturalWidth/image.naturalHeight:stops[current]?4.1:current==='eun'?1.777:2.03;
  const scale=Math.max(portion.w/aspect,portion.h)*zoom;
  const ww=scale*aspect,hh=scale;
  const x=limit(portion.w/2-cx*ww,portion.w-ww,0)+portion.x,y=limit(portion.h/2-cy*hh,portion.h-hh,0)+portion.y;
  cx=(portion.x+portion.w/2-x)/ww;cy=(portion.y+portion.h/2-y)/hh;
  size={x,y,ww,hh};
  image.style.cssText=`width:${ww}px;height:${hh}px;transform:translate3d(${x}px,${y}px,0);filter:${active?treatment[filter]:'none'}`;
  if(!active)lookAround(cx,cy,zoom,size);
 }
 function measure(){
  if(active){const r=$('.crop').getBoundingClientRect();box={x:r.left,y:r.top,w:r.width,h:r.height}}
  paint()
 }
 view.adjustLook=(d)=>{if(d===0){cx=focus();cy=.5;zoom=1;paint()}else magnify(zoom+d)};
 const ro=new ResizeObserver(measure);ro.observe(view);
 image.onload=measure;measure();
 let drag;
 scene.onpointerdown=e=>{if(e.button!==0)return;scene.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,i:e.pointerId}};
 scene.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.i)return;
   cx-=(e.clientX-drag.x)/size.ww;cy-=(e.clientY-drag.y)/size.hh;
   drag.x=e.clientX;drag.y=e.clientY;paint()
 };
 scene.onpointerup=scene.onpointercancel=()=>drag=null;
 const magnify=val=>{zoom=limit(+val,1,active?2.6:2);if(!active){paint();return;}$('.lens').value=zoom;$('.zoomRead').textContent=zoom.toFixed(1)+'×';paint()};
 scene.onwheel=e=>{e.preventDefault();magnify(zoom+(e.deltaY>0?-.1:.1))};
 let previous=null;
 function close(){active=false;overlay.hidden=true;document.body.classList.remove('shoot');[zoom,cx,cy]=previous;measure();$('.openCam').focus({preventScroll:true})}
 function shutter(){
  if(!image.naturalWidth)return toast('풍경을 불러오는 중이에요.');
  let shot={id:current,written:mailDate(),x:(box.x-size.x)/size.ww,y:(box.y-size.y)/size.hh,w:box.w/size.ww,h:box.h/size.hh,filter,note:''};
  if(image.src.startsWith('data:image/jpeg;base64,'))shot.frame=image.src;else shot.wide=true;
  photos.unshift(shot);set('photos',photos);
  $('.album em').textContent=photos.length;
  $('#flash').animate([{opacity:1},{opacity:0}],{duration:260});
  close();openPhoto(0)
 }
 cameraOn=()=>{
  const capture=view.capture?.();if(capture)image.src=capture;
  previous=[zoom,cx,cy];cx=cy=.5;active=true;zoom=Math.max(zoom,1.08);document.body.classList.add('shoot');overlay.hidden=false;
  overlay.innerHTML=`<div class="camTop"><div class="filmName">${ico('cam')}${p[0]}</div><div class="films">${film.map((f,i)=>`<button data-filter="${i}" aria-pressed="${filter===i}">${f}</button>`).join('')}</div><button aria-label="카메라 닫기" class="finish">${ico('close')}</button></div>
   <div class="crop"><div class="thirds"></div><i></i><i></i><i></i><i></i></div>
   <div class="camBottom"><div class="camHint">드래그해서 구도 잡기</div><button class="expose" aria-label="셔터 누르기" title="셔터 누르기"></button><div class="scaleBar"><button id="zoomOut" aria-label="배율 낮추기">${ico('minus')}</button><input type="range" min="1" step=".01" max="2.6" value="1.12" class="lens" aria-label="줌"><button id="zoomIn" aria-label="배율 높이기">${ico('plus')}</button><span class="zoomRead">1.1×</span></div></div>`;
  $('.finish').onclick=close;$('.expose').onclick=shutter;
  $('.lens').oninput=e=>magnify(e.target.value);
  $('#zoomOut').onclick=()=>magnify(zoom-.2);$('#zoomIn').onclick=()=>magnify(zoom+.2);
  $('.films').onclick=e=>{
   const b=e.target.closest('[data-filter]');if(!b)return;filter=+b.dataset.filter;
   $$('[data-filter]').forEach((el,i)=>el.setAttribute('aria-pressed',i===filter));paint()
  };
  measure();magnify(zoom);$('.expose').focus({preventScroll:true})
 };
 function escape(e){if(!active||sheet.open)return;if(e.key==='Escape')close();if(e.key.startsWith('Arrow')&&!e.target.matches('input')){const step=.04;if(e.key==='ArrowRight')cx+=step;if(e.key==='ArrowLeft')cx-=step;if(e.key==='ArrowDown')cy+=step;if(e.key==='ArrowUp')cy-=step;paint()}}
 document.addEventListener('keydown',escape);
 clean=()=>{ro.disconnect();image.onload=null;view.adjustLook=null;document.removeEventListener('keydown',escape)}
}
function album(){
 const cards=photos.map((p,i)=>`<button class="memory" data-pic="${i}">${preview(p)}<span>${places[p.id][0]}</span></button>`).join('');
 modal('나의 여행첩',`<div class="bookPage">
  <div class="titleRow"><h3>마을 방문 도장</h3><small>${visited.length} / 4</small></div>
  <div class="inkmarks">${villages.map((id,i)=>`<button data-do="ride:${id}" class="${visited.includes(id)?'yes':''}" aria-label="${places[id][0]}로 가기"><img alt="${places[id][0]}" src="assets/${id}.svg" style="transform:rotate(${[7,-11,10,-4][i]}deg)"><span>${places[id][0]}</span></button>`).join('')}</div>
  <div class="titleRow"><h3>여행 엽서 <small>${photos.length}장</small></h3><button class="startMail">${ico('edit')}풍경 엽서 쓰기</button></div>
  ${photos.length?`<div class="memories">${cards}</div>`:`<div class="notYet">${ico('cam')}<span>섬 여행에서 찍은 사진이나 서하도의 풍경으로 엽서를 만들 수 있어요.</span>${el('drop','사진 찍으러 가기')}</div>`}
  <p class="privacy">${memory?'도장과 엽서는 이 브라우저에만 보관돼요.':'브라우저 저장 공간을 쓸 수 없어 이번 여행은 지금 연 화면에만 남아요.'}</p></div>`,'large');
 $('.startMail').onclick=()=>openPhoto(-1,here||lastStreet||'eun1');
 $$('[data-pic]').forEach(b=>b.onclick=()=>openPhoto(+b.dataset.pic))
}
function preview(p){
 return `<div class="postImage"><img src="${mailPhoto(p)}" alt="" style="position:absolute;max-width:none;left:${-100*p.x/p.w}%;top:${-100*p.y/p.h}%;width:${100/p.w}%;height:${100/p.h}%;filter:${treatment[p.filter]}">${p.plain?"":'<img class="mailLogo" src="assets/title.svg" alt="">'}</div>`
}
