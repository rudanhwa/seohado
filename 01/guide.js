'use strict';
const produce=[
 ['grain','서하도 쌀','가을','논길','바람이 먼저 지나간 자리','섬 한가운데를 가로지르는 길. 여름에는 온통 초록이던 논이 가을이면 바다보다 먼저 노을빛을 띤다. 추수가 끝난 뒤엔 이웃끼리 햅쌀을 조금씩 나눈다.','paddy'],
 ['leek','겨울 대파','겨울','대파밭','겨울까지 남은 초록','드문드문 눈이 오는 날에도 이랑을 따라 푸른 줄이 이어진다. 대파를 뽑는 철이면 여름에 과수원 일을 거들던 이웃이 이번엔 밭에서 일손을 보탠다.','leekfield'],
 ['fig','무화과','늦여름부터 가을','과수원','바다가 보이지 않는 곳','논과 밭을 지나 마을 가장 안쪽까지 들어가야 무화과나무가 보인다. 첫 수확이 시작되면 읍내 카페에도 이 섬에서 딴 무화과로 만든 메뉴가 하나둘 생긴다.','orchard'],
 ['crab','꽃게','여름','은포리 앞바다','삼겹살 한 점을 매달고','여름 낮, 은포리에서는 삼겹살을 미끼로 꽃게를 낚는다. 바닷바람이 서늘해지는 시간까지 모래사장에 앉아 줄 끝의 작은 움직임을 기다린다.','eun4']
];
const landmarks=[
 ['beach','은포해수욕장','북쪽 해안','낮','마을 앞부터 이어지는 모래사장'],
 ['garden','튤립 공원','서쪽 해안','봄','파도와 나란히 피는 꽃'],
 ['horse','해안 승마장','서쪽 들길','오후','공원에서 한 걸음 안으로'],
 ['port','은포리 포구','은포리','아침','빨간 등대까지 걸어서'],
 ['dal2','개울 위 돌다리','달목리','늦은 오후','논과 골목 사이의 작은 다리'],
 ['moon','달무리 해수욕장','달목리','해 질 무렵','해가 지고 달이 뜨는 동안'],
 ['mud','갯벌 데크','달목리','물이 빠진 뒤','발아래 반짝이는 물길'],
 ['cave','해수동굴','버들리','오전','바위가 만든 바다의 창']
];
function guideMode(group,key){
 const sightseeing=group==='places',items=sightseeing?landmarks:produce;
 const index=Math.max(0,items.findIndex(a=>a[0]===key)),item=items[index],spot=sightseeing?item[0]:item[6];
 const thumb=q=>sightseeing?vista(q[0]):src('goods/'+q[0]);
 const groupURL='#guide/'+(sightseeing?'places':'food')+'/';
 const nav=n=>groupURL+items[(index+n+items.length)%items.length][0];
 const subtitle=sightseeing?item[2]+' &nbsp; / &nbsp; '+item[3]:item[3]+' &nbsp; / &nbsp; '+item[2];
 const text=sightseeing?places[spot][3]:item[5];
 view.innerHTML=`<div class="fieldGuide">
 <header class="guideHead"><h1>섬의 맛과 풍경</h1>
 <div><a href="#guide/food" ${!sightseeing?'aria-current="page"':''}>특산물</a><a href="#guide/places" ${sightseeing?'aria-current="page"':''}>관광지</a></div>
 </header>
 <section class="guideSpread">
 <div class="spreadPhoto"><img src="${thumb(item)}" alt="${item[1]}" style="object-position:${spot==='horse'?'75%':'50%'} center">
 <div class="photoNav"><a title="이전 소개" aria-label="이전 소개" href="${nav(-1)}">${ico('prev')}</a><span>0${index+1} &nbsp; / &nbsp; 0${items.length}</span><a aria-label="다음 소개" title="다음 소개" href="${nav(1)}">${ico('next')}</a></div></div>
 <div class="spreadText">
 <div class="guideLoc"><i></i>${subtitle}</div>
 <h2>${item[1]}</h2>
 <h3>${item[4]}</h3>
 <p>${text}</p>
 <div class="guideLinks"><button data-do="ride:${spot}">${ico('bus')}${spot==='horse'?'승마장':sightseeing?item[1]:item[3]} 가기</button><button data-do="street:${spot}">${ico('map')}거리뷰로 보기</button></div>
 </div></section>
 <div class="guideShelf" aria-label="${sightseeing?'관광지':'특산물'} 전체 목록">
 ${items.map((q,i)=>`<a href="${groupURL+q[0]}" ${i===index?'aria-current="true"':''}><img alt="" src="${thumb(q)}"><span>${q[1]}</span></a>`).join('')}
 </div>
 </div>`;
 function keys(e){
  if(sheet.open)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();location.hash=nav(e.key==='ArrowRight'?1:-1)}
 }
 document.addEventListener('keydown',keys);
 clean=()=>document.removeEventListener('keydown',keys)
}
