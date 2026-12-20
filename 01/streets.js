'use strict';
function walk(){
 const id=current,p=places[id],v=areaOf(id),trail=pathsByVillage[v],idx=trail.indexOf(id);
 const [prev,next]=around(id);
 const dir=moving;moving=0;

 view.innerHTML=`${skyMarkup(id)}<div id="scene">
   <img id="vista" alt="${p[1]}" draggable="false" fetchpriority="high" src="${vista(id)}"><canvas id="cyl" aria-hidden="true"></canvas>
  </div>
  <div class="scrim"></div>
  <div class="sides">
  <button class="toLeft" data-do="prev" aria-label="왼쪽으로 이동 · ${namesAt(prev)}" title="${namesAt(prev)}">${ico('prev')}</button>
  <button class="toRight" data-do="next" aria-label="오른쪽으로 이동 · ${namesAt(next)}" title="${namesAt(next)}">${ico('next')}</button></div>
  <button class="rideAgain" data-do="board">${ico('bus')}순환버스 타기</button>
  <div class="streetFoot">
   <div class="where">
    <div class="statusLine">${ico('pin')}${titleOf(v)}<i></i>${p[6]}</div>
    <h1>${namesAt(id)}</h1>
    <div class="walkLinks"><button class="shortStory" data-do="story">${ico('book')}이곳의 이야기</button><button class="shortStory switch360">${ico('map')}지도와 함께 보기</button></div>
   </div>
   <div class="directions">
    ${walkControl(id)}
    <div class="beads" role="group" aria-label="산책 경로">${trail.map((k,i)=>`<button data-do="to:${k}" title="${namesAt(k)}" aria-label="${namesAt(k)}" ${id===k?'aria-current="location"':''}><i></i></button>`).join('')}</div>
    <div class="posText"><span>${idx+1} / ${trail.length}</span><button data-do="all">${ico('map')}마을 길안내</button></div>
   </div>
   <div class="fieldTools">
    <div class="lensControls">${send('out','시야 넓히기','minus')}<button class="recenter" title="시점 복원" aria-label="시점 복원"><span class="needle"></span></button>${send('in','시야 좁히기','plus')}</div>
    <button class="openCam" data-do="camera" aria-label="사진 찍기" title="사진 찍기">${ico('cam')}</button>
   </div>
  </div>
  <div id="cameraLayer" hidden></div>`;
 visit(id);
 initCamera(()=>{});
 const cameraClose=clean,needle=$('.needle');
 const close=streetRenderer(id,{yaw:angle=>needle.style.transform='rotate('+(-angle)+'deg)'},dir);
 $('.lensControls').onclick=e=>{const b=e.target.closest('button');if(b)view.adjustLook(b.dataset.do==='in'?.18:b.dataset.do==='out'?-.18:0)};
 clean=()=>{close();cameraClose()}
}
