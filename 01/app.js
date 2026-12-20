'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const view=$('#view'), sheet=$('#sheet'), topbar=$('#top');
const paths={cam:'M8 6l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',album:'M5 4h15v17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M7 4v17M3 8h3m-3 8h3m4-8h7m-7 4h4',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19 19 5',pin:'M12 22S4.5 14 4.5 9a7.5 7.5 0 1 1 15 0c0 5-7.5 13-7.5 13Zm2.7-13a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',bus:'M4 16V6q0-3 3-3h10q3 0 3 3v10q0 2-2 2H6q-2 0-2-2ZM4 6h16M4 12h16M7 15h1m8 0h1M6 19v2m12-2v2',walk:'M13 5a1.6 1.6 0 1 1 0-3.2A1.6 1.6 0 0 1 13 5ZM5 12l2-3 5-2 3 4 4 1M12 7l-2 7-4 7m4-7 4 2 2 6',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',plus:'M5 12h14m-7-7v14',minus:'M5 12h14',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',download:'M4 16v4h16v-4M12 3v12m-4-4 4 4 4-4',play:'M6 4l13 8-13 8Z',stop:'M8 4v16M16 4v16',sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',orbit:'M6 14a7 10 0 1 1 12 0M3 9C-4 13 6 17 14 15S26 9 19 9M7 17q4 10 10 0',focus:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M9 12h6m-3-3v6',edit:'M15 5l4 4M4 20l1-5L17 3q1-1 3 1t1 3L9 19Z',book:'M12 6Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 2v14',wave:'M2 9Q5 6 9 9T16 9T22 9M2 15Q5 12 9 15T16 15T22 15'};
const ico=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const logo=`<img class="sign" src="assets/seohado-ink.png" alt="" width="288" height="192">`;
const modes=[['tour','섬 여행'],['island','섬 지도'],['guide','특산물·관광지'],['cast','등장인물']];
const section=()=>mode==='street'?'island':['bus','walk'].includes(mode)?'tour':mode;
const viewRoutes=['tour','bus','walk','island','street','guide','cast'];
const src=id=>'assets/'+id+'.webp';
const send=(op,label,icon,css='')=>`<button class="${css}" data-do="${op}" title="${label}" aria-label="${label}">${ico(icon)}</button>`;
const el=(s,l)=>`<button data-do="${s}">${l}</button>`;
const get=(key,def)=>{try{return JSON.parse(localStorage.getItem('seo-trip-'+key))??def}catch{return def}};
let memory=true;
function set(key,value){try{localStorage.setItem('seo-trip-'+key,JSON.stringify(value))}catch{memory=false;toast('이 브라우저에서는 지금 연 화면에만 기록돼요.')}}
let current='town',mode='',visited=get('visits',[]),photos=get('photos',[]),clean=()=>{};
let toastTime=null;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toast(msg){let t=$('#toast');clearTimeout(toastTime);t.textContent=msg;t.classList.add('show');toastTime=setTimeout(()=>t.classList.remove('show'),2450)}
function visit(id){let area=places[id][4];if(villages.includes(area)&&!visited.includes(area)){visited.push(area);set('visits',visited);toast(places[area][0]+' 방문 도장을 여행첩에 찍었어요')}}
function header(){
 topbar.innerHTML=`<button class="brand" data-do="home" aria-label="서하도 처음으로">${logo}<span>SEOHADO</span></button>
 <nav aria-label="서하도 여행">${modes.map(([id,name])=>`<a href="#${id==='island'?'island/'+mapKind:id}" ${section()===id?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
 <div class="extras"><button data-do="album" class="album">${ico('album')}여행첩<em>${photos.length}</em></button></div>`;
}
function go(next,id){
 if(sheet.open)sheet.close();
 const hash='#'+next+(id?'/'+id:''); if(location.hash===hash){router();return}
 location.hash=hash;
}
let here='',lastStreet='',mapKind='air',journeyStart='town',destination='',moving=0;
function ride(id){
 if(!locations.includes(id))return go('island',mapKind);
 const start=here?stationOf(here):'town';
 if(id===start&&here&&villages.includes(id))return go('walk',here);
 go('bus',id+'/'+start)
}
function travelTo(id){
 if(!locations.includes(id))return;
 if(mode==='street'){go('street',id);return}
 if(mode==='guide'){ride(id);return}
 if(mode==='walk'&&areaOf(current)===areaOf(id))go('walk',id);
 else if(here&&areaOf(here)===areaOf(id))go('walk',id);
 else ride(id);
}
function arrive(id){
 if(sheet.open)sheet.close();
 here=id;
 history.replaceState(null,'','#walk/'+id);router();
}
function router(){
 const [a,b,c]=location.hash.slice(1).split('/');
 const next=viewRoutes.includes(a)?a:'tour';
 if(sheet.open)sheet.close();
 clean();clean=()=>{};
 if(carry&&(!['street','walk'].includes(next)||carry.id!==b)){carry.release();carry=null}
 mode=next;
 if(mode==='island'){
   mapKind=mapTypes.some(([n])=>n===b)?b:'air';
 }else if(mode==='tour'){current=here||'town'}else if(mode==='bus'){
   destination=locations.includes(b)?b:'';
   journeyStart=route.includes(c)?c:here?stationOf(here):'town';
   current=journeyStart;
 }else if(mode==='street'){
   current=locations.includes(b)?b:lastStreet||here||'eun2';lastStreet=current;
 }else if(mode==='walk'){
   current=locations.includes(b)?b:here||'eun1';here=current
 }
 document.body.dataset.scene=mode;document.body.classList.remove('shoot');
 document.title='서하도 · '+(mode==='walk'?namesAt(current):mode==='street'?namesAt(current)+' 거리뷰':mode==='bus'?'섬 여행 · 순환버스':modes.find(v=>v[0]===mode)[1]);
 window.scrollTo(0,0);header();view.className=mode;view.replaceChildren();
 if(mode==='tour'){tourMode();if(b==='postcard')openPhoto(-1,locations.includes(c)?c:'eun1')}
 if(mode==='street')roadMode();else {prevPoint='';bigMap=false}
 if(mode==='guide')guideMode(b,c);
 if(mode==='walk')walk();
 if(mode==='island')mapMode();
 if(mode==='bus')busMode(b==='loop');
 if(mode==='cast')castMode();
}
function modal(title,content,cl=''){
 sheet.className=cl;
 sheet.innerHTML=`<div class="sheetTop"><h2 id="sheetHeading">${title}</h2>${send('close','닫기','close')}</div>${content}`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0
}
function guide(id){
 const p=places[id];modal(namesAt(id),`<div class="guide"><img src="${vista(id)}" alt=""><div class="miniTitle">${p[1]} · ${p[6]}</div><p>${p[3]}</p><h3>여기서 이어지는 길</h3><div class="nexts">${[...new Set(around(id))].map(n=>el('to:'+n,namesAt(n))).join('')}</div></div>`,'local')
}
function namesAt(id){return villages.includes(id)?places[id][1]:places[id][0]}
function contents(){
 const ar=areaOf(current),path=pathsByVillage[ar];
 modal(titleOf(ar)+' 길 안내',`<div class="menuMap"><div class="selector">${Object.keys(pathsByVillage).map(v=>`<button data-route="${v}" aria-pressed="${v===ar}">${titleOf(v)}</button>`).join('')}</div><div id="routeBody"></div></div>`,'large');
 function menu(v){
  const list=pathsByVillage[v];
  $('#routeBody').innerHTML=v===ar?`<div class="chooser">${list.map((k,i)=>`<button class="mini" data-do="to:${k}" ${k===current?'aria-current="location"':''}><img src="${vista(k)}" alt=""><b>${namesAt(k)}</b>${k===current?'<small>여기 있어요</small>':''}</button>`).join('')}</div>`:
   `<div class="otherTown"><img src="${vista(v==='inland'?'town':entry(v))}" alt=""><button data-do="ride:${v==='inland'?'town':v}">${ico('bus')}${titleOf(v)}행 버스 타기</button></div>`;
  $$('[data-route]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.route===v))
 }
 menu(ar);$$('[data-route]').forEach(b=>b.onclick=()=>menu(b.dataset.route))
}
function turn(d){
 if(view.stride)view.stride(d)
}
const portraitSource=p=>'assets/people/'+p.id+'.webp';
function profileLines(rows){
 return rows.map(row=>`<span class="profileLine">${row.map(phrase=>`<span>${phrase}</span>`).join(' ')}</span>`).join(' ')
}
function castMode(){
 const selected=characters.findIndex(p=>p.id===location.hash.split('/')[1]);
 view.innerHTML=`<div class="folio">
   <div class="castNames" role="group" aria-label="등장인물 고르기">
    ${characters.map((p,i)=>`<button type="button" data-do="person:${i}"><img src="${portraitSource(p)}" alt=""><span>${p.name}</span></button>`).join('')}
   </div>
   <div id="portraitFrame"></div><article id="person" aria-labelledby="personName"></article>
  </div>`;
 person(Math.max(0,selected),false)
}
function person(i,update=true){
 const p=characters[i];if(!p)return;
 if(update)history.replaceState(null,'','#cast/'+p.id);
 document.title='서하도 · '+p.name;
 $$('.castNames button').forEach((b,id)=>b.setAttribute('aria-pressed',i===id));
 const stop=places[p.stop];
 const photoTime=[p.photoSeason,stop[6]].filter(Boolean).join(' · ');
 $('#portraitFrame').innerHTML=`<button class="portraitPrint" aria-label="${p.name} 그림 크게 보기">
  <img class="personPic" src="${portraitSource(p)}" alt="${p.name}" width="640" height="936">
  <span class="photoFoot">${ico('pin')}${stop[0]}<i></i><small>${photoTime}</small></span><span class="enlarge">${ico('focus')}</span>
 </button>`;
 $('#person').innerHTML=`<div class="personStory">
  <div class="castHeading"><h1 id="personName">${p.name}</h1><span>${p.work}</span></div>
  <div class="bioFacts"><span>${p.age}세</span><span>${p.height}</span></div>
  <p class="castAppearance">${profileLines(p.appearance)}</p>
  <p class="castPersonality">${profileLines(p.personality)}</p>
  <button class="personTrip" data-do="to:${p.stop}">${ico('walk')}${p.visit}</button>
 </div>`;
 $('.portraitPrint').onclick=()=>{
  modal(p.name,`<button class="portraitFull" data-do="close" aria-label="그림 닫기"><img src="${portraitSource(p)}" alt="${p.name}" width="640" height="936"></button>`,'portraitLight')
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]');if(!btn)return;
 const [op,arg]=btn.dataset.do.split(':');
 switch(op){
  case 'home':go('tour');break;
  case 'street':go('street',arg||current);break;
  case 'atlas':go('island',mapKind);break;
  case 'board':go('bus');break;
  case 'album':album();break;
  case 'person':person(+arg);break;
  case 'close':sheet.close();break;
  case 'prev':turn(-1);break;
  case 'next':turn(1);break;
  case 'to':travelTo(arg);break;
  case 'story':guide(current);break;
  case 'all':contents();break;
  case 'ride':ride(arg);break;
  case 'drop':go('walk',here||'eun1');break;
  case 'camera':cameraOn();break;
  default:break;
 }
});
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}});
document.addEventListener('keydown',e=>{
 if(sheet.open||e.target.matches('input,textarea,select'))return;
 if((mode==='walk'||mode==='street')&&!document.body.classList.contains('shoot')){
 if(e.repeat)return;
 if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();turn(-1)}
 }
});
window.addEventListener('hashchange',router);
window.addEventListener('DOMContentLoaded',router);
