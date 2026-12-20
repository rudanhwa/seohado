'use strict';const islandNotes=
{
  "eun1": "버스에서 내리면 빨간 등대가 바로 보여. 네가 오는 날엔 여기 그늘진 쪽에 앉아 있을게.",
  "eun2": "골목이 좁아서 수국에 자꾸 어깨가 닿아. 네가 좋아하는 연보랏빛도 담장 한쪽에 잔뜩 피었어.",
  "eun3": "옆집 대문에 누가 오이를 한 봉지 걸어 뒀어. 나도 내일 네 문고리에 뭐 하나 슬쩍 걸어 놓을까?",
  "eun": "이 언덕에선 집집마다 뭘 심었는지 다 보여. 참, 네 창가에 심은 방울토마토는 좀 빨개졌어?",
  "eun4": "발목 옆으로 새끼 숭어 떼가 휙 지나갔어. 한꺼번에 방향을 틀 때 딱 한 번 반짝이는데, 너도 봤으면!",
  "port": "빨간 등대 앞에서 배가 들어오는 걸 봤어. 배 이름이 다들 재밌어. 넌 네 배에 무슨 이름을 지을래?",
  "beach": "파라솔 그늘 따라 돗자리를 세 번 옮겼어. 너라면 진작 물에 들어갔을 텐데. 나도 슬슬 가 볼까 봐.",
  "night": "불이 하나둘 꺼지니까 배에 물 부딪히는 소리가 들려. 너도 아직 깨어 있으면 잠깐 전화할까?",
  "sol1": "정류장 지붕 위로 솔가지가 길게 뻗어 있어. 버스 한 대쯤 그냥 보내도 좋겠다던 네 말이 이제야 이해돼.",
  "sol2": "솔잎 밟는 소리가 듣기 좋아서 돌계단을 두 번이나 오르내렸어. 넌 벌써 저 위에서 날 기다리고 있겠지?",
  "sol": "파란 대문을 지나서 오른쪽이랬는데 여긴 파란 대문이 세 개야. 길 잘 찾는 네가 오늘따라 보고 싶네.",
  "sol3": "갈림길에서 잠깐 고민하다 바다가 먼저 보이는 쪽으로 왔어. 다른 쪽은 너랑 걸어 보려고 남겨 뒀어.",
  "sol4": "솔숲 끝에 배 한 척이 햇볕을 다 받고 있어. 네가 챙겨 준 모자, 아까는 짐 같더니 지금은 딱 좋아.",
  "garden": "바람이 지나가면 튤립들이 한꺼번에 고개를 숙여. 그걸 보고 나도 인사를 했어. 너 지금 웃지?",
  "horse": "밤색 말이 풀을 씹다 말고 귀를 쫑긋 세웠어. 네가 좋아할 것 같아서 오늘은 이 녀석으로 골랐어.",
  "dal1": "버스가 떠나고 나서도 길가 풀이 한참 흔들렸어. 네가 잘 도착하면 꼭 연락하랬지. 나 잘 왔어.",
  "dal": "붉은 지붕 사이로 바다가 보이기 시작했어. 개울 옆에 앉아 네 편지를 마저 읽고 저기까지 걸어가려고.",
  "dal2": "돌다리 아래로 잎사귀 두 장이 나란히 떠내려가. 어릴 때 우리도 저렇게 잎사귀로 경주를 했지.",
  "dal3": "파란 트럭 위로 꽃이 한가득 늘어졌어. 꼭 꽃을 싣고 가는 것 같지? 이건 네 방에 붙여 둬.",
  "dal4": "너한테 노을 보여 주려고 언덕을 뛰어 내려왔어. 신발에 모래가 잔뜩 들었는데 사진은 제법 잘 나왔지?",
  "moon": "모래에 네 이름을 썼더니 파도가 끝 글자만 쏙 지워 갔어. 이번엔 조금 더 위에다 쓸 거야.",
  "mud": "갯벌에 물새 한 마리가 서 있어. 눈 한 번 깜빡할 새에 뭘 잡아먹었는데, 넌 뭔지 알아봤을까?",
  "bud1": "버스 창에 버드나무 그림자가 어른거려서 여기 내렸어. 다음에 너랑 올 땐 꼭 오른쪽 창가에 앉자.",
  "bud": "돌담을 따라 걷는데 어디선가 풍경이 울려. 네 방 창가에 걸어 둔 것도 바람 불면 이런 소리가 나?",
  "bud2": "버드나무 아래 돌담이 어찌나 서늘한지 등을 대고 한참을 쉬었어. 너랑 수박 한 통 나눠 먹기 딱 좋은 자리야.",
  "bud3": "그물 맞은편에 흰 빨래가 펄럭여. 아, 맞다. 네가 빌려 준 흰 셔츠는 돌아가자마자 갖다줄게.",
  "bud4": "나무 데크 끝에 서면 바위 너머에서 파도 소리가 먼저 들려. 네가 준 이어폰은 오늘 주머니에만 있었어.",
  "cave": "동굴에 들어가거든 꼭 한 번 뒤를 돌아봐. 천장에 푸른 물빛이 일렁여. 너라면 저걸 무슨 색으로 칠할까?",
  "town": "다리를 건너자마자 빵 냄새가 나서 아침을 두 번 먹었어. 네 몫으로 사 둔 건 무사하니 걱정 마.",
  "field": "바람이 논을 가로지르는 게 눈에 보여. 네가 왜 버스에서 늘 들판 쪽 창가에 앉는지 알겠어.",
  "paddy": "벼가 다 익어서 논이 온통 노랗다. 햅쌀 나오면 우리 집에 와. 넌 김만 한 봉지 들고 오면 돼.",
  "leekfield": "한겨울에도 대파밭은 이렇게 파랗네. 뜨끈한 국에 파를 한 움큼씩 썰어 넣던 네가 생각났어.",
  "orchard": "나무 그늘에 들어서니 무화과 냄새가 나. 잘 익은 건 금세 무른대. 내가 도착하는 날 바로 만나자."
}

;

const mailDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()).replaceAll('-','.');
const mailPhoto=p=>/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.frame)?p.frame:p.wide?vista(p.id):src(p.id);
const PostOffice=(()=>{
 const W=1800,H=1200,forest='#254953',rust='#b54c37',hand='Ink, Holiday, Prose, serif',cream='#fff9e9';
 const roman={eun:'EUNPO-RI',sol:'SOLJAE-RI',dal:'DALMOK-RI',bud:'BEODEUL-RI',inland:'SEOHADO'};
 const plate=(w=W,h=H)=>{const n=document.createElement('canvas');n.width=w;n.height=h;return n};
 const asset=url=>new Promise((yes,no)=>{const i=new Image();i.onload=()=>yes(i);i.onerror=no;i.src=url});
 let kit,grain;
 function stock(){
  if(grain)return grain;
  const page=plate(),g=page.getContext('2d');
  let seed=30169;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const bits=g.createImageData(W,H);
  for(let j=0;j<bits.data.length;j+=4){
   const a=(rnd()+rnd()-1)*23;
   bits.data[j]=a+247;bits.data[j+1]=a+239;bits.data[j+2]=a+217;bits.data[j+3]=255;
  }
  g.putImageData(bits,0,0);
  for(let j=0;j<10000;j++){
   const x=rnd()*W,y=rnd()*H,l=rnd()*9,dy=(rnd()-.5)*10;
   g.strokeStyle=rnd()<.55?'#946c3016':'#ffffff85';g.lineWidth=.25+rnd();
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.6,y+dy*.4,x+l,y+dy);g.stroke()
  }
  const wash=g.createRadialGradient(880,560,140,840,600,1140);
  wash.addColorStop(0,'#fffef42a');wash.addColorStop(.7,'#fffef416');wash.addColorStop(1,'#a4793d2a');g.fillStyle=wash;g.fillRect(0,0,W,H);
  return grain=page
 }
 function supplies(){
  if(!kit)kit=Promise.all([
   asset('assets/title.svg'),asset('assets/post/harbor.svg'),
   ...villages.map(v=>asset('assets/post/'+v+'.webp')),
   ...villages.map(v=>asset('assets/'+v+'.svg')),
   ...['55px Ink','54px Holiday','700 54px Prose','40px Sea','700 28px Sea'].map(f=>document.fonts.load(f,'서하도 Seohado'))
  ]).then(([logo,harbor,...files])=>({logo,harbor,stamps:files.slice(0,4),seals:files.slice(4,8)})).catch(e=>{kit=null;throw e});
  return kit
 }
 function type(g,s,x,y,font,color,align='left',tracking=0,max=1750){
  g.save();g.fillStyle=color;g.font=font;g.textAlign=align;g.textBaseline='alphabetic';
  if('letterSpacing' in g)g.letterSpacing=tracking+'px';
  g.fillText(s,x,y,max);g.restore()
 }
 function rule(g,x,y,xx,yy,width,color){
  g.save();g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();g.restore()
 }
 function star(g,x,y,s,color){
  g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=color;g.beginPath();
  for(let k=0;k<4;k++){g.moveTo(0,0);g.lineTo(0,-1);g.quadraticCurveTo(.09,-.11,1,0);g.closePath();g.rotate(Math.PI/2)}
  g.fill();g.restore()
 }
 function front(canvas,p,im,set){
  const g=canvas.getContext('2d');
  g.drawImage(stock(),0,0);g.save();
  g.fillStyle='#fffef274';g.fillRect(0,0,W,H);
  g.filter=treatment[p.filter]||'none';
  g.drawImage(im,p.x*im.naturalWidth,p.y*im.naturalHeight,p.w*im.naturalWidth,p.h*im.naturalHeight,42,28,1716,1144);
  g.filter='none';g.beginPath();g.rect(42,28,1716,1144);g.clip();
  g.globalAlpha=.145;g.globalCompositeOperation='soft-light';g.drawImage(stock(),0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(!p.plain){
   const shade=(x,y,r,a)=>{const fog=g.createRadialGradient(x,y,60,x,y,r);fog.addColorStop(0,'rgba(5,32,50,'+a+')');fog.addColorStop(1,'rgba(5,32,50,0)');g.fillStyle=fog;g.fillRect(0,0,W,H)};
   shade(295,180,575,.44);shade(1540,1190,610,.65);
   g.save();g.translate(114,111);g.rotate(-.064);
   g.shadowColor='#0418208a';g.shadowBlur=12;g.shadowOffsetY=4;
   type(g,'Greetings from',26,54,'68px Holiday',cream);
   g.drawImage(set.logo,4,78,479,181);
   star(g,386,41,23,'#ffd171');star(g,419,64,11,cream);g.restore();
   g.save();g.shadowColor='#071b2abb';g.shadowOffsetY=3;g.shadowBlur=9;
   type(g,places[p.id][0],1678,1050,'700 58px Prose,serif',cream,'right',2,1050);
   const region=areaOf(p.id),street=roman[region]+(region==='inland'?'':'   /   SEOHADO');
   type(g,street,1680,1102,'bold 25px Arial, sans-serif',cream,'right',5);g.restore()
  }
  g.restore()
 }
 // Each stamp has a paper edge punched all the way around its four sides.
 function stamp(img,v){
  const out=plate(258,340),g=out.getContext('2d');
  g.fillStyle='#fffdf3';g.fillRect(0,0,258,340);
  g.globalCompositeOperation='destination-out';
  for(let n=0;n<18;n++){
   for(const x of [0,258]){g.beginPath();g.arc(x,(n+.5)*340/18,5.4,0,7);g.fill()}
   if(n<14)for(const y of [0,340]){g.beginPath();g.arc((n+.5)*258/14,y,5.4,0,7);g.fill()}
  }
  g.globalCompositeOperation='source-over';
  g.fillStyle=({eun:'#174e79',sol:'#285642',dal:'#864450',bud:'#0b696e'})[v];g.fillRect(13,13,232,314);
  g.drawImage(img,16,16,226,278);
  type(g,places[v][0],28,319,'700 23px Sea,sans-serif',cream,'left',2);
  type(g,'SEOHADO',232,317,'bold 17px Arial,sans-serif',cream,'right',2);
  return out
 }
 function postmark(g,date){
  g.save();g.translate(1312,274);g.rotate(-.135);
  g.globalCompositeOperation='multiply';g.globalAlpha=.86;
  const ink='#374e59';
  for(let j=0;j<5;j++){
   const y=-58+j*29;
   g.beginPath();g.moveTo(153,y);
   for(let n=0;n<2;n++){const x=153+n*91;g.bezierCurveTo(x+42,y-24,x+53,y+24,x+91,y)}
   g.strokeStyle=ink;g.lineWidth=3.6;g.stroke()
  }
  for(const [r,w] of [[142,5],[130,2.5]]){
   g.lineWidth=w;g.strokeStyle=ink;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke()
  }
  for(const y of [-35,35])rule(g,-124,y,124,y,3,ink);
  const arc=(s,r,d,font,start,spacing)=>{
   [...s].forEach((letter,i)=>{g.save();g.rotate(start+i*spacing);type(g,letter,0,d*r,font,ink,'center');g.restore()})
  };
  arc('서하도우체국',80,-1,'700 29px Sea,sans-serif',-.91,.364);
  arc('SEOHADO',111,1,'bold 31px Georgia,serif',.91,-.3033);
  type(g,date,0,13,'bold 35px Georgia,serif',ink,'center',.3,216);
  for(const x of [-100,100])for(const y of [54,-54])star(g,x,y,9,ink);
  g.restore()
 }
 function airBorder(g){
  g.save();g.globalAlpha=.92;
  for(let i=0;i<4;i++){
   const len=(i%2?H:W)-42;
   g.save();g.translate(21,21);g.beginPath();g.rect(0,0,len,14);g.clip();
   for(let j=0;j<len;j+=80){
    g.fillStyle=j%160?'#257186':'#ca5741';
    g.beginPath();g.moveTo(j+6,14);g.lineTo(j+18,0);g.lineTo(j+61,0);g.lineTo(j+49,14);g.fill();
   }
   g.restore();g.translate(i%2?H:W,0);g.rotate(Math.PI/2)
  }
  g.restore()
 }
 function wrap(g,str,w){
  const lines=[];
  for(const para of str.split('\n')){
   let s='';
   for(const word of para.split(/(\s+)/u)){
    if(!word)continue;
    if(s&&g.measureText(s+word).width>w){
     if(word.length<9||/\s/u.test(word)){lines.push(s.trimEnd());s=''}
    }
    if(!s&&/^\s+$/u.test(word))continue;
    for(const char of word){
     if(g.measureText(s+char).width>w&&s){lines.push(s.trimEnd());s=''}
     s+=char
    }
   }
   lines.push(s.trimEnd())
  }
  return lines
 }
 function message(g,text){
  let size=62,lines=[];
  for(;size>=34;size-=2){
   g.font=size+'px '+hand;lines=wrap(g,text,765);
   if(lines.length<=6)break
  }
  const n=Math.max(5,lines.length),gap=558/n;
  for(let i=0;i<n;i++){
   let y=298+(i+.78)*gap;
   rule(g,103,y+12,888,y+12,1.6,'#456b7c55');
   if(lines[i]){
    g.save();g.translate(117,y-4);g.rotate([-.009,.004,-.005,-.003,.005,-.004][i%6]);
    type(g,lines[i],0,0,Math.min(size,gap*.79)+'px '+hand,'#254470','left',0,758);g.restore()
   }
  }
 }
 function back(canvas,p,set){
  const g=canvas.getContext('2d');
  g.drawImage(stock(),0,0);airBorder(g);
  type(g,'POST CARD',494,187,'bold 87px Georgia,"Times New Roman",serif',forest,'center',11);
  type(g,'서하도  우편엽서',494,252,'700 32px Prose,serif',rust,'center',9);
  for(const x of [160,828]){rule(g,x-63,239,x+63,239,2,rust);star(g,x+(x<400?91:-91),239,11,rust)}
  rule(g,973,110,973,1090,2.2,'#35576888');
  g.save();g.translate(977,600);g.rotate(-Math.PI/2);g.fillStyle='#f8f1dd';g.fillRect(-191,-23,382,42);
  type(g,'SEOHADO  ISLAND',0,5,'bold 23px Arial,sans-serif',forest,'center',5);g.restore();
  message(g,p.note);
  g.drawImage(set.harbor,97,903,795,167);
  const mark=p.stamp;
  g.save();g.translate(1571,252);g.rotate(.05);g.shadowColor='#42342660';g.shadowOffsetY=4;g.shadowBlur=7;
  g.drawImage(stamp(set.stamps[villages.indexOf(mark)],mark),-129,-170);g.restore();
  postmark(g,p.written);
  g.save();g.strokeStyle='#b85341cd';g.lineWidth=3.2;
  for(let j=0;j<5;j++)g.strokeRect(1065+j*63,483,51,61);
  g.restore();
  for(const [y,l,v] of [[665,'To.',p.to],[841,'From.',p.from]]){
   const start=l==='To.'?1196:1244;
   type(g,l,1060,y,'68px Holiday',rust);
   rule(g,1062,y+26,1682,y+26,2.1,'#496877a0');
   type(g,v,start,y-1,'61px '+hand,'#204574','left',0,1670-start)
  }
  const village=areaOf(p.id);
  if(villages.includes(village)&&visited.includes(village)){
   g.save();g.translate(1584,1006);g.rotate(.102);g.globalAlpha=.79;g.globalCompositeOperation='multiply';
   g.drawImage(set.seals[villages.indexOf(village)],-104,-104,208,208);g.restore();
  }
  type(g,places[p.id][0],1060,995,'700 42px Prose, serif',forest,'left',.4,376);
  type(g,'SEOHADO   /   '+places[p.id][6],1061,1051,'28px Sea, sans-serif',forest,'left',1.5,397)
 }
 function both(a,b){
  const n=plate(W+144,H*2+204),g=n.getContext('2d');
  g.fillStyle='#cbdbd6';g.fillRect(0,0,n.width,n.height);
  g.shadowColor='#17363454';g.shadowOffsetY=12;g.shadowBlur=32;
  g.drawImage(a,72,72);g.drawImage(b,72,132+H);return n
 }
 return {asset,supplies,front,back,both}
})();

function openPhoto(index=-1,place='eun1'){
 const frame=id=>({id,wide:true,x:5/64,y:0,w:54/64,h:1,filter:0});
 const example=index===-1;
 let p=example?frame(place):photos[index];
 if(!p||!locations.includes(p.id))return;
 p={...p,written:p.written||mailDate(),note:p.composed||p.note?p.note||'':islandNotes[p.id],to:p.to||'',from:p.from||''};
 const local=id=>places[id][4]||'eun';
 p.stamp=villages.includes(p.stamp)?p.stamp:local(p.id);
 const symbol=d=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="i"><path d="${d}"/></svg>`;
 const stampNames={eun:'은포리 등대',sol:'솔재리 승마장',dal:'달목리 노을',bud:'버들리 해수동굴'};
 const scenery=Object.entries(pathsByVillage).map(([v,ids])=>`<optgroup label="${titleOf(v)}">${ids.map(k=>`<option value="${k}" ${p.id===k?'selected':''}>${places[k][0]}</option>`).join('')}</optgroup>`).join('');
 const faceIcon=symbol('M3 4h18v16H3zM3 15l5-5 6 6 3-3 4 4M15 9h.01');
 const letterIcon=symbol('M2 5h20v14H2zM2 6l10 7 10-7');
 const bookmark=symbol('M6 3h12v18l-6-4-6 4V3Z');
 const caption=symbol('M4 8V5h16v3M12 5v14m-4 0h8');
 modal('여행 엽서',`<section class="mailRoom">
  <div class="mailBar">
   <button class="backBook">${ico('album')}여행첩</button>
   <div class="faces" role="group" aria-label="엽서 방향">
    <button data-face="front" aria-pressed="true">${faceIcon}앞면</button>
    <button data-face="back" aria-pressed="false">${letterIcon}뒷면</button>
   </div>
   <button class="endMail" data-do="close" aria-label="엽서 닫기">${ico('close')}</button>
  </div>
  <div class="mailBody">
   <div class="mailMain">
    <div class="mailStage">
     <button class="mailFlip" aria-label="엽서 뒤집기" disabled>
      <canvas width="1800" height="1200" class="cardFront"></canvas>
      <canvas width="1800" height="1200" class="cardBack"></canvas>
     </button>
     <button class="mailLoad" disabled>엽서를 준비하고 있어요</button>
    </div>
    <div class="mailTray">
     <div class="mailMeta">
      ${example?`<label class="mailSelect">${ico('pin')}<span></span><select aria-label="엽서 풍경 고르기">${scenery}</select>${symbol('M6 9l6 6 6-6')}</label>`:`<span class="mailWhere">${ico('pin')}${places[p.id][0]}</span>`}
      <button class="mailTitle" aria-pressed="${!p.plain}" aria-label="앞면 글씨" title="앞면 글씨 표시">${caption}</button>
     </div>
     <div class="mailActions">
      ${example?`<button class="keepMail">${bookmark}<span>담기</span></button>`:''}
      <button class="writeMail">${ico('edit')}<span>편지 쓰기</span></button>
      <button class="saveMail" aria-expanded="false" disabled>${ico('download')}저장</button>
     </div>
     <div class="mailMenu" hidden>
       <div>PNG 이미지 저장</div>
       <button data-print="front">${faceIcon}앞면만</button>
       <button data-print="back">${letterIcon}뒷면만</button>
       <button data-print="both">${symbol('M3 3h18v8H3ZM3 14h18v7H3Z')}앞뒷면 한 장으로</button>
     </div>
    </div>
    <div class="mailState" role="status"></div>
   </div>
   <aside class="mailPanel" hidden>
    <div class="panelHeading"><h3>서하도에서 보내는 편지</h3><button class="collapseMail" aria-label="편집창 닫기">${ico('close')}</button></div>
    <div class="mailNames">
     <label>받는 이<input type="text" name="to" placeholder="이름이나 별명" maxlength="12" autocomplete="off"></label>
     <label>보내는 이<input type="text" name="from" placeholder="내 이름" maxlength="12" autocomplete="off"></label>
    </div>
    <div class="messageTop"><label for="note">편지</label><button type="button" class="resetMessage">기본 문구로</button></div>
    <textarea id="note" rows="4" maxlength="120" placeholder="여기서 꼭 해 주고 싶었던 말" autocomplete="off"></textarea>
    <div class="messageBase"><span></span><output for="note"></output></div>
    <fieldset class="stampStrip"><legend>우표 고르기</legend>
    ${villages.map(v=>`<button data-postage="${v}" aria-label="${stampNames[v]} 우표" title="${stampNames[v]}"><img src="assets/post/${v}.webp" alt="">${places[v][0]}</button>`).join('')}
    </fieldset>
    <button class="finishMail">작성 완료</button>
   </aside>
  </div>
 </section>`,'postal');
 const room=$('.mailRoom'),q=s=>$(s,room),all=s=>$$(s,room);
 const a=q('.cardFront'),b=q('.cardBack'),turner=q('.mailFlip'),editor=q('.mailPanel'),text=q('#note');
 const picker=q('select'),keep=q('.keepMail'),save=q('.saveMail'),menu=q('.mailMenu'),status=q('.mailState');
 const addr=q('[name=to]'),writer=q('[name=from]'),write=q('.writeMail'),title=q('.mailTitle');
 addr.value=p.to;writer.value=p.from;text.value=p.note;
 let back=false,printing=false,ready=false,image,supplies,serial=0,timer=0,drawing=0,hasEditedNote=!!p.composed,customStamp=!!p.customStamp;
 const active=()=>room.isConnected&&sheet.open;
 const message=s=>{clearTimeout(timer);status.textContent=s;if(s)timer=setTimeout(()=>{status.textContent=''},3200)};
 function arrange(){
  room.classList.toggle('reverse',back);room.classList.toggle('editing',!editor.hidden);
  all('[data-face]').forEach(btn=>btn.setAttribute('aria-pressed',back===(btn.dataset.face==='back')));
  turner.setAttribute('aria-label',back?'풍경 앞면 보기':'편지가 있는 뒷면 보기');
  title.hidden=back;
  write.setAttribute('aria-expanded',!editor.hidden);
  write.hidden=!editor.hidden;
  if(picker)q('.mailSelect span').textContent=places[p.id][0];
  all('[data-postage]').forEach(el=>el.setAttribute('aria-pressed',p.stamp===el.dataset.postage));
  updateCount();
 }
 function updateCount(){
  q('.messageBase output').textContent=text.value.length+' / 120';
 }
 function shutMenu(){save.setAttribute('aria-expanded','false');menu.hidden=true}
 function turn(to){
  shutMenu();back=to;if(!back)editor.hidden=true;
  arrange()
 }
 function edit(on){
  shutMenu();editor.hidden=!on;if(on)back=true;arrange();
  if(on&&matchMedia('(max-width: 949px)').matches)requestAnimationFrame(()=>{
   if(active()&&editor.getBoundingClientRect().bottom>innerHeight)editor.scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})
  });
  if(!on){sheet.scrollTop=0;write.focus({preventScroll:true})}
 }
 function drawBack(){
  cancelAnimationFrame(drawing);
  if(ready)PostOffice.back(b,p,supplies)
 }
 function redraw(){
  cancelAnimationFrame(drawing);drawing=requestAnimationFrame(drawBack)
 }
 function storeDraft(){
  if(index>=0){
   Object.assign(photos[index],p);set('photos',photos);
   if(!memory)message('브라우저가 가득 차서 임시로 보관 중이에요. PNG로 저장해 주세요.')
  }
  if(keep){
   keep.disabled=index>=0;
   $('span',keep).textContent=index>=0?'담았어요':'담기';
   keep.title=index>=0?'여행첩에 담긴 엽서':'여행첩에 담기'
  }
 }
 async function prepare(){
  const no=++serial,loader=q('.mailLoad');
  ready=false;save.disabled=turner.disabled=loader.disabled=true;
  loader.textContent='엽서를 준비하고 있어요';loader.hidden=false;room.classList.remove('issued');
  try{
   const data=await Promise.all([PostOffice.asset(mailPhoto(p)),PostOffice.supplies()]);
   if(no!==serial||!active())return;
   [image,supplies]=data;
   PostOffice.front(a,p,image,supplies);PostOffice.back(b,p,supplies);
   ready=true;save.disabled=turner.disabled=false;loader.hidden=true;room.classList.add('issued')
  }catch(e){
   if(no!==serial||!active())return;
   loader.textContent='엽서 다시 불러오기';loader.disabled=false;loader.onclick=prepare
  }
 }
 function onType(e){
  if(e.isComposing)return;
  if(e.target===text){
   hasEditedNote=p.composed=true;
   const lines=text.value.split('\n');
   if(lines.length>6){
    const pos=text.selectionStart;
    text.value=lines.slice(0,5).join('\n')+'\n'+lines.slice(5).join(' ');
    text.setSelectionRange(pos,pos);
    q('.messageBase span').textContent='줄바꿈은 다섯 번까지 가능해요.'
   }else q('.messageBase span').textContent='';
  }
  p.to=addr.value;p.from=writer.value;p.note=text.value;updateCount();redraw();storeDraft()
 }
 for(const input of [addr,writer,text]){input.oninput=onType;input.oncompositionend=onType}
 q('.resetMessage').onclick=()=>{
  p.note=text.value=islandNotes[p.id];hasEditedNote=p.composed=false;
  q('.messageBase span').textContent='';updateCount();storeDraft();redraw()
 };
 all('[data-postage]').forEach(btn=>btn.onclick=()=>{
  p.stamp=btn.dataset.postage;p.customStamp=customStamp=true;arrange();storeDraft();redraw()
 });
 if(picker)picker.onchange=()=>{
  if(!locations.includes(picker.value))return;
  index=-1;Object.assign(p,frame(picker.value));
  if(!hasEditedNote)text.value=p.note=islandNotes[p.id];
  if(!customStamp)p.stamp=local(p.id);
  shutMenu();arrange();storeDraft();prepare()
 };
 if(keep){
  keep.title='여행첩에 담기';keep.onclick=()=>{
   if(index>=0)return;
   photos.unshift({...p});index=0;$('.album em').textContent=photos.length;storeDraft();
   if(memory)message('여행첩에 엽서를 담았어요.')
  }
 }
 title.onclick=()=>{
  p.plain=!p.plain;title.setAttribute('aria-pressed',!p.plain);
  if(ready)PostOffice.front(a,p,image,supplies);storeDraft()
 };
 q('.backBook').onclick=album;
 turner.onclick=()=>turn(!back);
 all('[data-face]').forEach(t=>t.onclick=()=>turn(t.dataset.face==='back'));
 write.onclick=()=>edit(editor.hidden);
 q('.finishMail').onclick=()=>{edit(false);if(index<0)keep.click();else if(memory)message('여행첩에 기록했어요.')};
 q('.collapseMail').onclick=()=>edit(false);
 save.onclick=()=>{menu.hidden=!menu.hidden;save.setAttribute('aria-expanded',!menu.hidden)};
 room.addEventListener('click',e=>{if(!e.target.closest('.mailMenu, .saveMail'))shutMenu()});
 room.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&(!menu.hidden||!editor.hidden)){
   e.preventDefault();
   if(!menu.hidden){shutMenu();save.focus()}else edit(false)
  }
 });
 all('[data-print]').forEach(btn=>btn.onclick=async()=>{
  if(printing||!ready)return;
  const kind=btn.dataset.print,part=({front:'앞면',back:'뒷면',both:'양면'})[kind];
  printing=true;save.disabled=true;shutMenu();message('이미지를 만들고 있어요.');
  try{
   drawBack();
   const canvas=kind==='both'?PostOffice.both(a,b):kind==='front'?a:b;
   const name='서하도_'+places[p.id][0]+'_엽서_'+part+'.png';
   const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
   if(!active())return;
   if(!blob)throw Error('PNG');
   const link=document.createElement('a');link.download=name;
   const data=URL.createObjectURL(blob);link.href=data;
   room.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(data),60000);
   message(part+' PNG 다운로드를 요청했어요.')
  }catch{message('저장하지 못했어요. 한 번 더 눌러 주세요.')}
  finally{save.disabled=!ready;printing=false}
 });
 arrange();prepare()
}
