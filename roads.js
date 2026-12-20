'use strict';
// Local scene positions in the source island image, in pixels.
const streetPoints={
 eun1:[696,279],eun2:[729,223],eun3:[789,232],eun:[867,183],eun4:[699,128],beach:[459,166],port:[1092,97],night:[1245,65],
 sol1:[160,623],sol2:[270,625],sol:[343,704],sol3:[272,736],sol4:[205,718],garden:[413,257],horse:[269,395],
 dal1:[446,822],dal:[534,754],dal2:[594,649],dal3:[655,797],dal4:[723,860],moon:[597,916],mud:[901,879],
 bud1:[1187,650],bud2:[1174,748],bud:[1042,750],bud3:[1142,811],bud4:[1220,732],cave:[1311,806],
 town:[1325,422],field:[975,658],paddy:[792,667],leekfield:[879,466],orchard:[699,502]
};
const bearings={"eun1":-5,"eun2":-4,"eun3":-5,"eun":-52,"eun4":-19,"beach":-12,"port":0,"night":0,"sol1":-21,"sol2":0,"sol":-9,"sol3":-14,"sol4":0,"garden":0,"horse":-4,"dal1":4,"dal":4,"dal2":14,"dal3":15,"dal4":0,"moon":10,"mud":-4,"bud1":8,"bud":6,"bud2":-8,"bud3":-4,"bud4":-8,"cave":-46,"town":0,"field":-7,"paddy":-9,"leekfield":-2,"orchard":-3};
const sphereAt=Object.fromEntries(Object.entries(bearings).map(([name,angle])=>[name,[name,angle]]));
// A few bends between the stops follow the road and the seafront.
const bends={
 night:[[1186,72],[1091,121],[1008,149],[965,192],[886,221],[819,256],[759,261]],
 horse:[[190,460],[166,510],[140,552],[145,609]],
 mud:[[816,865],[693,881],[575,896],[505,877],[478,846]],
 cave:[[1327,774],[1288,707],[1236,673]],
 orchard:[[768,514],[875,532],[977,513],[1106,471],[1227,438]],
 eun1:[[705,273],[706,251]],eun2:[[743,230],[761,218]],eun3:[[810,227],[820,201],[855,206]],eun:[[915,180],[946,172],[935,143],[876,142],[789,145]],eun4:[[619,143],[549,163]],beach:[[662,122],[838,105],[986,126],[1050,125]],port:[[1135,57],[1201,55]],
 sol1:[[186,622],[221,613],[244,615]],sol2:[[307,642],[308,670],[299,689]],sol:[[313,725]],sol3:[[246,768],[224,745]],sol4:[[158,677],[129,511],[115,416],[176,306],[242,237],[317,213]],garden:[[353,275],[328,318]],
 dal1:[[489,796],[509,772]],dal:[[531,731],[574,706],[586,681]],dal2:[[581,689],[630,747],[650,776]],dal3:[[651,809],[701,834]],dal4:[[669,887],[595,896]],moon:[[646,900],[735,874],[837,851],[922,853]],
 bud1:[[1199,675],[1142,696],[1056,722]],bud:[[1068,744],[1100,759]],bud2:[[1152,788]],bud3:[[1164,794]],bud4:[[1250,749],[1289,769]],
 town:[[1344,477],[1354,556],[1164,575],[1064,536],[1021,570]],field:[[887,670]],paddy:[[847,625],[873,574],[888,511]],leekfield:[[821,400],[748,438],[738,503]]
};
const streetOrder=pathsByVillage;
function roadNeighbors(id){
 const list=streetOrder[areaOf(id)],i=list.indexOf(id);
 return [list[(i+list.length-1)%list.length],list[(i+1)%list.length]]
}
const roadChain=(start,to)=>[streetPoints[start],...(to===roadNeighbors(start)[1]?bends[start]||[]:[]),streetPoints[to]];
const roadFocus={eun1:.471,eun2:.674,eun3:.278,eun4:.404,sol1:.435,sol2:.436,sol3:.511,sol4:.32,dal1:.469,dal2:.518,dal3:.53,dal4:.539,bud1:.433,bud2:.518,bud3:.544,bud4:.68,horse:.82};
const roadSource=id=>'assets/spheres/'+id+'.webp';
const vista=id=>'assets/vista/'+id+'.webp';
let prevPoint='',bigMap=false;
function sideMap(id){
 const list=streetOrder[areaOf(id)],point=streetPoints[id],forward=streetPoints[roadNeighbors(id)[1]];
 let azimuth=Math.atan2(forward[0]-point[0],point[1]-forward[1])*180/Math.PI;
 const plane=$('.roadPlot'),box=$('.locMap');
 const lines=list.map((key,i)=>{
   const k=list[(i+1)%list.length],chain=roadChain(key,k).map(a=>a.join(',')).join(' ');
   return `<polyline points="${chain}" fill="none" stroke="white" stroke-width="7"/><polyline points="${chain}" fill="none" stroke="#047ed4" stroke-width="3.8"/>`
 }).join('');
 plane.innerHTML=`<svg viewBox="0 0 1536 1024" stroke-linejoin="round" stroke-linecap="round">${lines}</svg>
 ${list.map(key=>`<button class="geoPin ${sphereAt[key]?'is360':''}" style="left:${streetPoints[key][0]}px;top:${streetPoints[key][1]}px;" data-do="street:${key}" aria-label="${namesAt(key)}${sphereAt[key]?' 360°':''}" title="${namesAt(key)}" ${key===id?'aria-current="location" disabled aria-hidden="true"':''}><i></i></button>`).join('')}
 <div class="ray" style="left:${point[0]}px;top:${point[1]}px"><b></b></div>`;
 const marker=$('.ray',plane);
 let ox=point[0],oy=point[1],zoom=1,heading=0,hx=point[0],hy=point[1];
 function yaw(value){
  heading=value;
  marker.style.transform=`rotate(${value+azimuth}deg)`;
  $('.headingNeedle').style.transform=`rotate(${-value}deg)`
 }
 function fit(){
  const w=box.clientWidth,h=box.clientHeight;
  const xs=list.map(n=>streetPoints[n][0]),ys=list.map(n=>streetPoints[n][1]);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  if(bigMap){ox=(minX+maxX)/2;oy=(minY+maxY)/2;zoom=Math.min(2.3,(w-74)/(maxX-minX),(h-86)/(maxY-minY))}
  else{zoom=Math.min(1.42,Math.max(.68,w/330));ox=hx;oy=hy}
  ox=limit(ox,w*.5/zoom,1536-w*.5/zoom);oy=limit(oy,h*.5/zoom,1024-h*.5/zoom);
  plane.style.setProperty('--inv',1/zoom);
  plane.style.transform=`translate3d(${w/2-ox*zoom}px,${h/2-oy*zoom}px,0) scale(${zoom})`;
 }
 function move(a,b,t){
   const [x,y,bearing]=flowPoint(a,b,t);
   hx=x;hy=y;azimuth=bearing;
   marker.style.left=x+'px';marker.style.top=y+'px';
   yaw(heading);
   if(!bigMap){
    const w=box.clientWidth,h=box.clientHeight;
    ox=limit(x,w*.5/zoom,1536-w*.5/zoom);oy=limit(y,h*.5/zoom,1024-h*.5/zoom);
    plane.style.transform=`translate3d(${w/2-ox*zoom}px,${h/2-oy*zoom}px,0) scale(${zoom})`
   }
   const label=$('.plotTag');
   const target=titleOf(areaOf(a))+' · '+(list.indexOf(a)+1)+' / '+list.length;
   if(label.textContent!==target)label.textContent=target

 }
 function toggleMap(){
  box.classList.toggle('big',bigMap);
  $('.togglePlot').innerHTML=ico(bigMap?'minus':'plus');
  $('.togglePlot').setAttribute('aria-label',bigMap?'작은 지도로':'마을 경로 전체 보기');
  $('.togglePlot').setAttribute('aria-expanded',bigMap);
  fit()
 }
 $('.togglePlot').onclick=()=>{bigMap=!bigMap;toggleMap()};
 const ro=new ResizeObserver(fit);ro.observe(box);toggleMap();yaw(0);
 return {yaw,move,close(){ro.disconnect()}}
}
function roadMode(){
 const id=current,v=areaOf(id),sphere=sphereAt[id],p=places[id],list=streetOrder[v],[prev,next]=roadNeighbors(id);
 const dir=moving;moving=0;
 view.innerHTML=`${skyMarkup(id)}
 <div class="roadShade"></div>
 <div class="roadTop">
  <button class="backAir" data-do="atlas">${ico('prev')}전체 지도</button>
  <div class="streetTitle"><p>${titleOf(v)}<i></i>360° 거리뷰</p><h1>${namesAt(id)}</h1></div>
  <button class="roadIndex">${ico('grid')}장소 선택</button>
 </div>
 <div class="sides"><button class="toLeft" data-do="prev" aria-label="이전 지점 · ${namesAt(prev)}" title="${namesAt(prev)}">${ico('prev')}</button><button class="toRight" data-do="next" aria-label="다음 지점 · ${namesAt(next)}" title="${namesAt(next)}">${ico('next')}</button></div>
 <div class="locMap"><div class="roadPlot"></div><button class="togglePlot"></button><span class="plotTag">${titleOf(v)} &nbsp; ${list.indexOf(id)+1} / ${list.length}</span></div>
 <div class="roadNav">
 ${walkControl(id)}
 <div class="lookHint stepNote">화살표로 한 걸음 · 길게 눌러 걷기</div>
 </div>
 <div class="roadTools">
 <button class="realign" aria-label="처음 시점으로" title="처음 시점으로"><span class="headingNeedle needle"></span></button>
 <div><button class="closer" aria-label="거리뷰 확대">${ico('plus')}</button><button class="farther" aria-label="거리뷰 축소">${ico('minus')}</button></div>
 </div>
 <button class="joinWalk">${ico('walk')}여기서 여행하기</button>`;
 const side=sideMap(id);prevPoint=id;
 const close=streetRenderer(id,side,dir);
 $('.roadIndex').onclick=()=>streetMenu(v,id);
 clean=()=>{close();side.close()}
}
function streetMenu(area,id){
 modal('거리뷰로 이동',`<div class="selector">${Object.keys(streetOrder).map(v=>`<button data-area="${v}">${titleOf(v)}</button>`).join('')}</div><div class="chooser"></div>`,'large');
 const choose=v=>{
  $$('[data-area]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.area===v));
  $('.chooser').innerHTML=streetOrder[v].map(n=>`<button class="mini" data-do="street:${n}" ${id===n?'aria-current="location"':''}><img alt="" src="${vista(n)}"><b>${namesAt(n)}</b><small>360° 거리뷰</small></button>`).join('')
 };
 choose(area);$$('[data-area]').forEach(b=>b.onclick=()=>choose(b.dataset.area))
}
