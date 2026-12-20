'use strict';
function tourMode(){
 const start=here?stationOf(here):'town';
 const origin=places[start][0];
 view.innerHTML=`<img class="coverBus" src="assets/hero.webp" alt="소나무 아래 해안도로를 달리는 서하도 순환버스" fetchpriority="high">
 <div class="coverLight"></div>
 <section class="welcome">
  <div class="coverCap"><span></span>남쪽 바다, 서쪽 노을</div>
  <h1><img src="assets/title.svg" alt="서하도"></h1>
  <p>버스가 멈추면, 그때부터는 걸어서.</p>
  ${here?`<button class="continueTrip" data-do="drop">${ico('walk')}${namesAt(here)}에서 이어가기${ico('next')}</button>`:''}
 </section>
 <div class="ticketBox">
 <div class="ticketTitle"><span>${ico('bus')} 서하도 순환버스</span><button id="fullRide">${ico('play')}섬 한 바퀴</button></div>
 <section class="boarding" aria-label="도착할 마을 고르기">
 <div class="ticketOrigin"><small>출발</small><strong>${origin}</strong><span>내릴 마을을 골라 주세요</span><svg viewBox="0 0 46 16"><path d="M0 14H42L28 2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></div>
 <div class="villages">${villages.map((v,i)=>`<button class="boardTown" data-do="${v===start&&here?'drop':'ride:'+v}" aria-label="${zones[v][0]}${v===start&&here?'에서 이어가기':'행 순환버스 타기'}"><span class="ticketImg"><img alt="" src="${vista(firstStreet(v))}"></span><span><strong>${zones[v][0]}</strong><small>${v===start&&here?'여기서 계속':zones[v][2]}</small></span>${ico('next')}</button>`).join('')}</div>
 </section></div>`;
 $('#fullRide').onclick=()=>go('bus','loop/'+start);
}
