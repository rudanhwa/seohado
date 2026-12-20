/* 서하도 | a small, navigable model in the South Sea. All the geometry is made here. */
(function(){
'use strict';
const {cos:C,sin:S,PI,atan2,hypot,min,max,abs,floor,sqrt}=Math, tau=2*PI;
const clamp=(v,a=0,b=1)=>min(b,max(a,v));
const points={
 port:[7.42,.92,-8.47],eun:[.9,1.33,-5.65],beach:[-5.6,.66,-7.52],garden:[-6.5,1,-3.94],
 sol:[-7.35,1.28,2.65],dal:[-2.55,1.27,6.07],moon:[-2.1,.65,8.83],mud:[3.52,.46,8.68],
 bud:[5.33,1.24,4.88],cave:[10.07,1.43,6.08],town:[8.38,1.7,-.32],field:[.05,1.06,.15]
};

function land(a){return 1+.018*C(5*a)+.017*S(a*7-.5)+.012*C(a*11+2)+.007*S(19*a)}
function at(x,z){return hypot(x/12,z/9.4)/land(atan2(z/9.4,x/12))}
function height(x,z,r=at(x,z)){
 let beach=(z>0&&x>-5&&x<6)||(z<0&&x>-9.2&&x<-.55);
 let t=clamp((r-(beach?.84:.905))/(beach?.205:.115));
 return .65 + .043*C(1.85*x+z)*S(.85*z-.1*x) + .11*clamp((-z-3)/2)*S(x*.68) - .85*t*t;
}
function oval(a,d){const r=land(a)*d;return [C(a)*r*12,S(a)*r*9.4]}
function makeModel(){
 let seed=995, random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const rand=(a,b)=>a+(b-a)*random(), pick=bag=>bag[floor(random()*bag.length)];
 let buf=new Float32Array(3200000),len=0;
 const colCache=new Map();
 const color=c=>typeof c!='string'?c:(colCache.get(c)||colCache.set(c,[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)).get(c));
 const mix=(a,b,r)=>color(a).map((v,i)=>v+(color(b)[i]-v)*r);
 const shade=(c,k)=>color(c).map((v,i)=>v*k+[0,.03,.09][i]*(1-k));
 function pt(p,c){buf[len++]=p[0];buf[len++]=p[1];buf[len++]=p[2];buf[len++]=c[0];buf[len++]=c[1];buf[len++]=c[2]}
 function face(a,b,c,d,h,kind=0){
   if(len+36>=buf.length){let b=new Float32Array(buf.length*2);b.set(buf);buf=b}
   let u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2], x=c[0]-a[0],y=c[1]-a[1],z=c[2]-a[2],
   nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x,l=sqrt(nx*nx+ny*ny+nz*nz)||1;
   const sun=kind===2?.7:((-.64*nx+ny+.49*nz)/(l*1.285))*(kind===1?1:ny<0?-1:1);
   const k=kind===2?1:.72+.35*clamp(sun)+.095*ny*(kind===1?1:ny<0?-1:1)/l;
   const t=shade(h,k);
   pt(a,t);pt(b,t);pt(c,t);if(d){pt(a,t);pt(c,t);pt(d,t)}
 }
 function box(x,y,z,w,h,d,c,a=0){
   const u=.5*w*C(a),v=.5*w*S(a), e=-.5*d*S(a),f=.5*d*C(a);
   const t=[[x-u-e,y,z-v-f],[x-u+e,y,z-v+f],[x+u+e,y,z+v+f],[x+u-e,y,z+v-f]],b=t.map(([x,y,z])=>[x,y+h,z]);
   face(...b,c);for(let i=0;i<4;i++){let j=(i+1)%4;face(t[i],t[j],b[j],b[i],c,1)}
 }
 function tube(x,y,z,w,top,h,c,n=8,a=0,d=1){
   let t=[],b=[];
   for(let i=0;i<n;i++){let p=a+i*tau/n; t.push([x+C(p)*top,y+h,z+S(p)*top*d]);b.push([x+C(p)*w,y,z+S(p)*w*d])}
   for(let i=0;i<n;i++){let j=(i+1)%n;face(b[j],b[i],t[i],top?t[j]:null,c,1);if(top&&i>0&&i<n-1)face(t[0],t[j],t[i],null,c)}
 }
 function puff(x,y,z,w,h,d,c,n=6){
   let a=rand(0,6.28), mid=[],high=[],low=[];
   for(let i=0;i<n;i++){
     const p=a+i*tau/n,u=C(p)*w,v=S(p)*d,r=rand(.9,1.11);
     mid.push([x+u*r,y+h*rand(-.14,.16),z+v*r]);
     high.push([x+u*.62,y+h*rand(.57,.81),z+v*.62]);low.push([x+u*.65,y-.75*h,z+v*.65]);
   }
   const top=[x+.1*w,y+h,z-.1*d];
   for(let i=0;i<n;i++){let j=(i+1)%n;face(low[j],low[i],mid[i],mid[j],shade(c,.84),1);face(mid[j],mid[i],high[i],high[j],c,1);face(high[j],high[i],top,null,shade(c,1.04),1)}
 }
 const plants=['5caa57','8eba3c','4b9f6e','69bb55','a4c83e','319269','94c84d','468b4c'];
 function tree(x,z,s=1,type=0,base=height(x,z)){
    const c=pick(plants),r=rand(.19,.26)*s;
    box(x,base-.1,z,.072*s,.58*s,.072*s,'865e42');
    if(type===1){
     tube(x,base+.24*s,z,r*1.24,.012,.49*s,'236954',7);
     tube(x,base+.42*s,z,r*1.04,0,.54*s,'328659',7);
     tube(x,base+.63*s,z,r*.76,0,.48*s,'57a84e',7);
    }else if(type===2){
     for(let i=0;i<6;i++)puff(x+C(i*1.047)*r*.8,base+.53*s,z+S(i*1.047)*r*.8,r*.73,.37*s,r*.73,i%2?'84b338':'a9cb46',5)
     puff(x,base+.82*s,z,r,.17*s,r,'a3cd49');
    }else{
     puff(x,base+.52*s,z,r*1.15,.275*s,r,c);
     if(random()<.7)puff(x+.11*s,base+.68*s,z,r*.76,.17*s,r*.74,shade(c,1.07),5);
    }
 }
 const stones=['958e82','aa9e89','7e8380','827975','c2b59f'];
 const rock=(x,z,s,y=.03)=>puff(x,y,z,s,rand(.59,1.13)*s,s*rand(.65,1.1),pick(stones),6);
 const step=.245;
 function line(coords,w,c,offset=.04,flat){
   for(let i=1;i<coords.length;i++){
    const [x1,z1]=coords[i-1],[x2,z2]=coords[i],u=x2-x1,v=z2-z1,n=hypot(u,v);
    if(!n) continue;
    const s=flat!=null?1:Math.ceil(n/.34),dx=w*.5*v/n,dz=-w*.5*u/n;
    let last,prev;
    for(let j=0;j<=s;j++){
     let x=x1+u*j/s+u/n*(j===0?-w*.07:j===s?w*.07:0),z=z1+v*j/s+v/n*(j===0?-w*.07:j===s?w*.07:0);
     const a=[x+dx,flat??height(x+dx,z+dz)+offset,z+dz], b=[x-dx,flat??height(x-dx,z-dz)+offset,z-dz];
     if(j)face(last,prev,b,a,c);last=a;prev=b;
    }
   }
 }
 const road=(coords,w=.24)=>{line(coords,w+.091,'d3ae74',.037);line(coords,w,'fee3b1',.053)};
 const wall=(x,z,u,v,w,h,c,y)=>box((x+u)/2,y??height((x+u)/2,(z+v)/2)-.05,(z+v)/2,hypot(u-x,v-z)+.01,h,w,c,atan2(v-z,u-x));
 // The shoreline is a continuous raised mesh. Narrow sand spits become visible on both sides.
 const beach=(x,z)=>(z>0&&x>-5.5&&x<6.2)||(z<0&&x>-9.5&&x<-.45);
 function ground(x,z){let r=at(x,z);return [x,height(x,z,r),z]}
 for(let i=-55;i<55;i++)for(let j=-44;j<44;j++){
   const x=i*step,z=j*step,r=at(x,z);
   if(r>1.1)continue;
   const a=ground(x,z),b=ground(x,z+step),c=ground(x+step,z+step),d=ground(x+step,z);
   const col=r>.878&&beach(x,z)?(x>1&&z>0?'c4a982':'f5d794'):r>.945?pick(stones):mix('83be54','d2d965',clamp(.5+.28*S(x*.91+z*1.11)+.13*S(z*2)+rand(-.07,.07)));
   face(a,b,c,null,col);face(c,d,a,null,col);
 }
 // a miniature archipelago
 const shore=[];
 for(let i=0;i<=154;i++){
   let t=tau*i/154,[x,z]=oval(t,rand(.99,1.015));shore.push(oval(t,.862));
   if(!beach(x,z)){
     rock(x,z,rand(.24,.59),.13);const [u,v]=oval(t,rand(1.032,1.072));rock(u,v,rand(.11,.29));
   }
 }
 // An outer coastal drive and the finer web of farm paths.
 road(shore,.277);
 const routes=[
 [[-8.3,-5.19],[-6.5,-3.43],[-4.7,-2.8],[-4.67,2],[-4.77,4.7],[-4.29,6.99]],
 [[-4.44,-7.56],[-4.83,-4.67],[-4.7,-2.8],[-1.67,-2.91],[1.5,-2.91],[4.81,-2.75],[5.87,-4.3],[6.14,-6.63]],
 [[4.81,-2.75],[5.23,-.25],[5.08,2.4],[4.35,3.14],[2.07,4.9],[1.35,8.05]],
 [[-9.56,.4],[-7.1,.35],[-4.62,.42],[-1.64,.36],[1.48,.41],[5.2,.47],[7.37,.38],[10.7,-.1]],
 [[-4.77,4.7],[-2.24,4.64],[2.29,4.76]],
 [[-1.67,-2.91],[-1.68,.37],[-1.93,4.67]],[[1.5,-2.91],[1.46,.4],[1.39,4.75]],
 [[-4.67,2.41],[2.2,2.41],[5.08,2.4],[7.74,2.55],[9.84,2.85]],
 [[-4.71,-1.33],[1.46,-1.32],[5.05,-1.32]],
 [[-9.99,.35],[-7.07,.38],[-6.98,2.38],[-6.2,5.81]],
 [[7.55,-5.1],[7.32,-2.83],[7.33,.4],[7.79,2.56],[7.05,5.34]],
 [[-4.61,-4.95],[-2.08,-5.06],[1.74,-4.98],[6.25,-4.91]],
 [[-2.11,-7.71],[-2.08,-5.06],[-2,-2.91]],[[1.81,-8.13],[1.73,-4.99],[1.53,-2.92]],
 [[-4.48,6.17],[-2.65,6.12],[-.36,6.44],[1.61,6.16]],
 [[3.47,3.81],[5.14,4.67],[6.27,6.39]],
 [[-9.7,2.55],[-7.03,2.38],[-4.72,2.4]], [[7.37,-1.63],[10.1,-1.8]]
 ];
 routes.forEach((arr,i)=>road(arr,i<6?.198:.14));
 const field=['b6cb32','97c14d','dcdb3d','bdd534','95c732','6db64a','5d9e44'];
 function plot(x,z,w,d,style){
  const y=.728,c=pick(field);
  box(x,y-.142,z,w,.14,d,'b68d55');
  box(x,y-.016,z,w-.06,.043,d-.06,style===1?'94874f':style===2?'5e8f3d':c);
  if(style===1){
   for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){let u=x+i*w*.18,v=z+j*d*.31;puff(u,.928,v,.204,.185,.205,pick(['468d42','77ac38','689c35','4b9248']),6)}
  }else{
   for(let i=0;i<11;i++){let u=x+(i-5)*w*.086;
    box(u,y+.015,z,w*.05,style===2?.086:.048,d*.91,style===2?(i%2?'34885b':'489956'):shade(c,i%2?.91:1.07));
   }
  }
 }
 for(let i=0;i<3;i++){
   let x=[-3.16,-.10,3.2][i];
   plot(x,-2.105,2.54,1.13,i===2?2:0);
   plot(x,-.471,2.59,1.24,i===1?1:i===2?2:0);
   plot(x,1.426,2.53,1.53,i===2?2:0);
   if(i<2)plot(x,4.022,2.48,.85,0);
 }
 plot(2.55,3.7,1.38,.47,0);plot(5.88,-3.26,1.22,.8,0);
 const stream=[[-5.4,3.54],[-3.9,3.15],[-2.15,3.21],[-.77,2.86],[.58,3],[2.41,2.95],[4.64,1.92],[6.08,2.29],[7.65,2.4],[10.2,1.5],[11.81,1.48]];
 line(stream,.29,'fff0c8',.068);line(stream,.21,'5dcfda',.076);
 for(let [x,z] of [[-4.72,3.34],[-1.83,3.13],[1.4,2.97],[5.1,2.03],[7.75,2.38]]){
   box(x,.74,z,.34,.082,.65,'bd7545');for(let dx of [-.16,.16])box(x+dx,.808,z,.03,.07,.58,'f7ce81')
 }
 // Painted roofs, plaster walls, awnings, door steps and garden walls. Local x follows the ridge.
 function cottage(x,z,ang=0,w=.91,d=.67,tall=false){
    const y=height(x,z)+.07,h=tall?.82:.44,a=C(ang),b=S(ang),roof=pick(tall?['467777','318ba6','59657e','da7047']:['5088a3','346e9e','e6793d','cb5b35','317e88','4c6482','eb9b46','528d9f','d55d48']);
    const p=(u,v,k=0)=>[x+u*a-v*b,y+k,z+u*b+v*a];
    const rect=(u,v,k,l,m,n,col)=>box(...p(u,v,k),l,m,n,col,ang);
    rect(0,0,-.15,w+.09,.176,d+.13,'c1ac8c');rect(0,0,0,w,h,d,pick(['fff7dc','fbe7c7','ffefce','fff7e3','fff0d2']));
    rect(0,d*.5,.015,w*.18,.315,.034,'80503e');
    for(let k of [-1,1]){
      for(let level=0;level<(tall?2:1);level++){
       rect(k*w*.31,d*.5,.122+level*.39,w*.221,.182,.041,'6b7468');
       rect(k*w*.31,d*.509,.141+level*.39,w*.176,.153,.048,pick(['63acbb','68a4ba','376381','7cabbc']));
       rect(k*w*.5,0,.147+level*.39,.035,.157,d*.32,'51859c');
       rect(k*w*.24,-d*.5,.147+level*.39,w*.20,.157,.035,'6799ac');
      }
    }
    if(tall){
      const awning=pick(['ea6344','589b87','e6a333','c95546']);
      for(let i=0;i<9;i++)rect((i-4)*w*.106,d*.5+.094,.335,w*.105,.066,.245,i%2?awning:'fffbd5');
      rect(0,0,h,w+.114,.069,d+.12,roof);
      rect(-w*.18,.008,h+.065,.35,.116,.247,'fae4c7');
    }else{
      const W=w*.60,D=d*.63,H=h+w*.245;
      rect(0,0,h-.032,W*2+.04,.054,D*2+.04,'6e5039');
      const A=p(-W,-D,h),B=p(-W,D,h),D1=p(W,D,h),E=p(W,-D,h),F=p(-W*.67,0,H),G=p(W*.67,0,H);
      face(A,B,F,null,roof);face(B,D1,G,F,roof);face(D1,E,G,null,roof);face(E,A,F,G,roof);
      rect(0,0,H-.023,W*1.45,.043,.067,shade(roof,1.06));
      if(random()<.33)rect(-w*.31,-.13,h+.02,.08,.248,.094,'ede5ce');
    }
    rect(0,d*.60,0,w*.38,.058,.124,'cac0a7');
    if(!tall){
     rect(-w*.62,0,-.106,.057,.237,d+.25,'a2987e');
     rect(-w*.45,d*.69,-.105,w*.33,.20,.054,'b8a491');
    }
 }
 function row(x1,x2,z,count,ang=0,tall=false){
   for(let i=0;i<count;i++){
     const x=x1+(x2-x1)*((i+.5)/count)+rand(-.081,.081),v=z+rand(-.135,.135);
     if(at(x,v)>.823)continue;
     const w=min((x2-x1)/count*.69,rand(.76,1.02));
     cottage(x,v,ang+rand(-.2,.2),w,rand(.51,.65),tall);
     const sign=C(ang)<0?-1:1;
     tree(x+w*.7,v+.25*sign,rand(.47,.81),v>2&&x>2&&random()<.65?2:0);
     if(random()<.76){
       const c=pick(['ed89a4','f8cc6b','fff8ef','c296e1','7daedd']);
       for(let k=0;k<3;k++)puff(x+w*(.24+k*.104),height(x,v)+.13,v+sign*.49,.089,.087,.083,c,4)
     }
   }
 }
 row(-4.54,-2.27,-5.99,2,.09);row(-1.97,1.52,-6.44,3,-.05);row(1.85,5.34,-5.89,3,.08);
 row(-4.61,-2.24,-3.9,2,-.16);row(-1.91,1.36,-3.9,3,.03);row(1.88,4.85,-3.91,2,.08);
 row(-9.68,-7.46,1.34,2,-.05);row(-6.91,-4.96,1.48,2,.08);
 row(-9.51,-7.31,3.33,2,.13);row(-6.65,-4.94,3.31,1,-.43);
 row(-8.59,-5.15,4.55,3,.21);row(-7.56,-4.92,5.56,2,.18);
 row(-4.28,-.24,5.43,3,.11);row(-4.52,.47,7.01,4,.12);
 row(.21,1.39,5.43,1,.10);
 row(2.06,4.85,5.67,2,-.29);row(3,4.79,6.61,1,-.16);row(4.63,6.77,3.54,2,-.21);
 row(6.05,8.35,4.53,2,-.48);row(7.8,9.47,3.48,1,-.18);
 row(5.61,7.13,-2.29,1,.18);row(5.43,7.16,-.56,1,.07,true);row(5.39,7.31,1.31,1,.12,true);
 row(7.65,10.37,-2.59,2,-.19);row(7.68,10.04,-.78,2,-.08,true);row(8.04,10.38,.74,2,-.13,true);
 // Public school with a pitched roof and classroom windows
 cottage(8.54,-3.66,-.18,1.84,.74,true);
 // West park, tulip beds and the paddock
 let tulips=['ff7975','ffcc37','ff848f','fff0ca','f77195','ffbe42'];
 for(let j=0;j<6;j++)for(let i=0;i<13;i++){
   const x=-8.17+i*.229,z=-5.23+j*.31-.145*(x+6.49);
   if(at(x,z)>.811)continue;
   const y=height(x,z);
   box(x,y,z,.224,.124,.219,'548e3e',-.142);
   puff(x,y+.165,z,.116,.122,.114,tulips[j],4);
 }
 for(let i=0;i<5;i++)tree(-5.13,-6.25+i*.64,.68);
 for(let i=0;i<4;i++)tree(-8.59+i*.66,-3.13,1.19,1);
 let paddock=[-7.62,-1.4];
 tube(-7.62,.59,-1.4,1.85,1.85,.16,'e2bb78',24,0,.62);
 for(let j=0;j<25;j++){
   const p=j*tau/25,q=(j+1)*tau/25,x=-7.62+1.81*C(p),z=-1.4+1.09*S(p);
   wall(x,z,-7.62+1.81*C(q),-1.4+1.09*S(q),.04,.087,'a37344',.85);
   box(x,.74,z,.067,.28,.067,'855531');
 }
 cottage(-6.37,-2.28,-.1,1.14,.72);
 for(const [u,v,s] of [[-8.29,-1.37,.78],[-7.36,-1.32,1]]){
   const col=s>.9?'784332':'b77746';
   puff(u,.78+s*.23,v,s*.253,s*.135,s*.092,col);
   puff(u+.22*s,.78+.414*s,v,s*.115,.126*s,.087*s,col,5);
   for(let k of [-1,1])for(let d of [-1,1])box(u+.145*k*s,.754,v+.048*d,.041,.231*s,.039,'5b4135');
 }
 // Pine belts and intervening garden trees
 for(let i=0;i<150;i++){
   let a=rand(0,tau),[x,z]=oval(a,rand(.901,.939));
   if(beach(x,z)||abs(z)<.84||x>7&&z>1||x>4.2&&z<-5.4)continue;
   tree(x,z,rand(.62,1.4),random()<.64?1:0);
 }
 for(let i=0;i<24;i++){
   let a=rand(2.99,3.83),[x,z]=oval(a,rand(.78,.82));tree(x,z,rand(.79,1.36),random()>.58?0:1);
 }
 for(let [x,z] of [[-9.13,-2.7],[-6.1,-.43],[-5.32,-1.25],[-5.35,-1.84],[-3.22,-7.41],[-.2,-7.34],[2.53,-7.06],[4.19,-6.59],[6.94,-2.88],[7.94,1.9],[-.22,3.19],[3.26,2.03],[3.92,2.03],[-2.35,2.74],[1.99,6.68],[7.19,3.61],[8.76,2.79],[5.1,5.75],[6.35,5.23],[-5.22,5.56]])tree(x,z,rand(.77,1.27),x>2&&z>2?2:0);
 // Deck into the mudflats, a trickle of seawater and shorebirds.
 for(let i=0;i<4;i++){
    let x=2.24+i*.918,way=[[x,7.68],[x+.1,8.12],[x-.29,8.36],[x-.39,8.75],[x-.1,9.37]];
    line(way,.063,'78d4d8',.052);
 }
 for(let i=0;i<13;i++){
    const x=2.83+.041*i,z=7.39+.13*i;
    box(x,.753,z,.48,.063,.122,i%2?'c98b4e':'bf8347',-.29);
    if(i%3===0)for(let d of [-1,1])box(x+d*.202,0,z,.055,1.014,.058,'8d5a32');
 }
 box(3.4,.703,9.171,1.033,.114,.63,'b48051',-.31);
 for(let t of [-1,1])for(let s of [-1,1])box(3.4+t*.372,0,9.15+s*.231,.085,.711,.081,'6b5243');
 // Parasols and beach chairs.
 function umbrella(x,z,r,c){
   let y=height(x,z);
   tube(x,y-.074,z,.027,.021,.53,'ac815e',5);
   for(let i=0;i<10;i++){
    let a=i*tau/10,b=(i+1)*tau/10;
    face([x+r*C(a),y+.411,z+r*S(a)],[x+r*C(b),y+.411,z+r*S(b)],[x,y+.602,z],null,i%2?c:'fff6d2')
   }
   box(x+.29,y-.009,z,.151,.047,.349,'fff7e2',.115);
 }
 for(let i=0;i<6;i++) {let [x,z]=oval(-2.28+i*.111,.942);umbrella(x,z,.34,i%2?'ed6c37':'ffac23')}
 for(let i=0;i<5;i++){let [x,z]=oval(1.617+i*.078,.945);umbrella(x,z,.31,i%2?'1a93c7':'54bcad')}
 // Rock arch on the east headland with a real opening facing the southern water.
 for(let i=0;i<=12;i++){
    let a=i/12*PI,u=1.218*C(a),y=1.68*S(a);
    rock(10.05+u*.92,6.19-.433*u,.52,y+.052);
    rock(9.47+u*.92,5.6-.433*u,.66,y+.017);
    if(i>2&&i<10)puff(9.65+u*.92,y+.53,5.79-.397*u,.466,.109,.33,pick(plants),5);
 }
 tree(9.43,5.89,.96,1,2.15);
 for(let i=0;i<8;i++)rock(10.55+rand(-.1,.89),rand(4.4,5.51),rand(.19,.6));
 // Bridge toward the mainland
 for(let i=0;i<8;i++){
    const x=10.14+1.784*i,z=-.125-.276*i,a=-.154,top=.817+.415*S(i*.53);
    box(x,.019,z,.29,top-.113,.72,'e7dfcc',a);
    let next=.817+.415*S((i+1)*.53);
    for(let j=0;j<10;j++){
      const u=(j+.5)/10,v=x+1.784*u,w=z-.276*u,h=top+(next-top)*u;
      box(v,h-.125,w,.195,.139,.798,'918e85',a);
      for(let k of [-1,1])box(v+.061*k,h,w+.369*k,.194,.071,.061,'fff1d6',a);
      if(j%4===0)box(v,h+.013,w,.114,.012,.043,'ffdc6c',a)
    }
    box(x+.051,top,z+.326,.022,.496,.022,'46555a');
    box(x+.048,top+.458,z+.33,.082,.082,.082,'fff2b2');
 }
 // Northern harbour and the red beacon.
 let pier=[[4.71,-6.41],[4.62,-8.56],[5.31,-9.44],[6.13,-9.76],[8.47,-9.76]];
 for(let j=1;j<pier.length;j++){
    let [x,z]=pier[j-1],[u,v]=pier[j];
    wall(x,z,u,v,.715,.641,'ada897',0);wall(x,z,u,v,.701,.102,'f4e8ce',.64);
    for(let k=0;k<8;k++)rock(x+(u-x)*k/8-.19,z+(v-z)*k/8-.42,rand(.183,.395),.149);
 }
 const X=7.92,Z=-9.76;
 for(let [h,r,t,z,c] of [[.724,.494,.451,.181,'874238'],[.895,.37,.237,1.108,'ee4834'],[1.97,.405,.392,.14,'a92b28'],[2.11,.215,.203,.269,'ffe681'],[2.37,.319,.049,.26,'db3e2b'],[2.58,.033,.029,.21,'502f28']])tube(X,h,Z,r,t,z,c,12);
 box(X,1.039,Z+.34,.144,.272,.061,'4e3532');box(X,1.63,Z+.29,.109,.154,.046,'433030');
 for(let i=0;i<8;i++)box(X+C(i*.785)*.224,2.1,Z+S(i*.785)*.221,.029,.304,.029,'662d28');
 function boat(x,z,a,k=1){
    const b=C(a),h=S(a),c=pick(['315f81','d2472c','1d8298']);
    function p(i,j,e){return [x+k*(b*i-h*j),e*k,z+k*(h*i+b*j)]}
    const rim=[[-.66,-.24],[.18,-.27],[.52,-.16],[.769,0],[.52,.16],[.18,.27],[-.66,.24]];
    for(let i=0;i<7;i++){
      const [u,v]=rim[i],[m,n]=rim[(i+1)%7];
      face(p(u,v,.197),p(m,n,.197),p(m*.79,n*.72,0),p(u*.79,v*.72,0),c);
      face(p(u,v,.197),p(m,n,.197),p(m,n,.239),p(u,v,.239),'fff3d4');
      face(p(u,v,.224),p(m,n,.224),p(0,0,.224),null,'e5b476');
    }
    box(...p(-.134,0,.228),.431*k,.237*k,.396*k,'fffce0',a);
    box(...p(-.134,0,.348),.434*k,.11*k,.409*k,'456687',a);
    box(...p(-.134,0,.447),.541*k,.064*k,.444*k,c,a);
    box(...p(.062,0,.41),.026*k,.562*k,.027*k,'725436',a);
    box(...p(.174,0,.831),.211*k,.122*k,.025*k,'fa6545',a);
 }
 boat(6.38,-8.81,.31,.87);boat(7.63,-8.31,.26,.77);boat(8.79,-7.64,.42,.89);boat(-10.8,6.21,.48,1.1);boat(12.25,-5.18,-.28,.92);boat(-.71,-11.4,.26,.8);
 for(let [x,z,s] of [[-12.41,-6.98,1.46],[-14.82,-5.67,.56],[14.24,7.03,1.13],[-14.01,4.52,.64],[9.11,10.83,.72],[-5.4,-13.62,.97],[.9,-15.9,.61],[16.73,-9.66,1.77]]){
   for(let i=0;i<10;i++)rock(x+rand(-s,s),z+rand(-s*.66,s*.66),s*rand(.19,.62));
   puff(x,s*.275,z,s*.854,s*.368,s*.625,'71b650');
   if(s>1)for(let j=-1;j<2;j++)tree(x+j*.39,z+.21*j,rand(.65,1),1,s*.508);
 }
 // Floating white commas, seen from an empty stretch of water.
 for(let j=0;j<64;j++){
   const x=rand(-21,21),z=rand(-16,16);
   if(at(x,z)<1.16) continue;
   for(let i=0;i<3;i++)line([[x+rand(-.5,.4),z+i*.13],[x+rand(.4,.86),z+i*.13+.04]],.022,'b3f3ed',0,.012);
 }

 // Windbreaks, tiny vegetable gardens and hedges.
 for(let [x,z,n,d] of [[-4.07,-6.79,4,.41],[-1.67,-7.39,6,.48],[1.97,-7.17,4,.51],[-1.49,-3.22,6,.39],[2.18,-3.24,4,.46],[4.45,-4.61,3,.37],[-8.95,.71,5,.32],[-6.79,.74,4,.348],[-8.81,3.99,3,.37],[-4.19,5.96,5,.26],[-.75,7.4,4,.49],[5.65,2.79,4,.38],[8.61,1.59,3,.35],[5.84,-4.91,4,.22],[7.51,-2.03,3,.38],[-3.39,3.53,6,.22],[-3.92,-4.52,4,.36],[-1.46,-4.53,3,.22],[3.08,3.05,3,.22],[.31,5.92,3,.19],[-8.3,-2.53,3,.28]]){
   for(let k=0;k<n;k++){
    const u=x+k*d,v=z+rand(-.08,.08);
    if(at(u,v)>.87) continue;
    if(random()>.76)tree(u,v,rand(.62,1.2),random()<.19?1:0);
    else puff(u,height(u,v)+.113,v,d*.61,.156,d*.52,pick(plants),5);
   }
 }
 for(let [x,z] of [[-4.29,-3.38],[-2.57,-4.41],[4.77,-6.62],[6.55,-4.14],[6.86,-1.53],[9.52,-1.32],[8.12,1.68],[4.96,4.13],[4.38,5.28],[2.16,6.09],[2.12,7.11],[-1.67,7.65],[-6.39,4.02],[-8.97,1.95],[-9.55,1.35],[-9.81,-.91],[-5.03,-.12],[.63,3.35],[-.16,3.41],[-4.2,2.95],[-5.03,3.79],[-.68,-7.61],[-3.29,-5.39],[-3.51,-5.5],[-2.26,-3.25]]){
   tree(x,z,rand(.8,1.33),x>0&&z>2?2:0)
 }
 for(let [x,z] of [[4.72,-8.56],[5.31,-9.44],[6.13,-9.76],[7.92,-9.76]])tube(x,0,z,.409,.429,.74,'eae6cb',12);
 for(let [x,z] of [[4.71,-7.26],[4.71,-7.91],[4.71,-8.55],[5.37,-9.45],[6.25,-9.76],[7.07,-9.76]]){
  tube(x,.729,z,.05,.043,.153,'394d56',6);
  tube(x,.863,z,.071,.066,.044,'303f4b',6);
 }
 // A cluster of gulls and the tall white waders on the low-tide shore.
 for(let [x,z] of [[-6.21,-10.14],[-6.97,-10.35],[-7.51,-9.83],[-7.79,-10.43],[12.33,3.07],[12.8,3.52],[13.63,3.31],[-11.42,4.6],[-11.16,4.06]]){
  const y=rand(.87,1.42);
  for(let k of [-1,1]){
   face([x,y,z+.106],[x+.204*k,y+.137,z],[x+.386*k,y+.119,z+.054],[x,y,z-.028],'fffef8',2)
  }
 }
 for(let [x,z] of [[4.16,8.45],[4.32,8.06],[4.67,8.29],[2.34,8.71]]){
    const y=max(0,height(x,z))+.16;
    tube(x,y-.22,z,.012,.012,.22,'925441',4);
    puff(x,y,z,.124,.074,.061,'f1f4ed',5);
    tube(x-.081,y,z,.027,.018,.157,'fff4e4',5);
    puff(x-.084,y+.16,z,.052,.046,.041,'fff6e3',5);
    box(x-.161,y+.15,z,.079,.016,.014,'dc8f33');
 }
 return buf.slice(0,len)
}
const vs=`
precision highp float;
attribute vec3 P;
attribute vec3 K;
uniform vec4 axisX, axisY;
uniform vec3 depth;
varying vec3 pos;
varying vec3 rgb;
void main(){
 pos=P; rgb=K;
 gl_Position=vec4(dot(axisX,vec4(P,1.)),dot(axisY,vec4(P,1.)),dot(P,depth),1.);
}
`;
const sunVS=`
precision highp float;
attribute vec3 P;
varying float top;
void main(){
 top=P.y*.25;
 gl_Position=vec4((P.x+.64*P.y)/17.,(P.z-.49*P.y)/17.,-top,1.);
}
`;
const sunFS=`
precision highp float;
varying float top;
void main(){gl_FragColor=vec4(top,0.,0.,1.);}
`;
const fs=`
precision highp float;
varying vec3 pos;
varying vec3 rgb;
uniform sampler2D occlusion;
uniform float texel;
uniform float time;
uniform float sea;
float blocked(vec2 uv){
 return smoothstep(.006,.017,texture2D(occlusion,uv).r-.25*pos.y);
}
float coast(vec2 p){
 vec2 s=p/vec2(12.,9.4);
 float a=atan(s.y,s.x);
 return length(s)/(1.+.018*cos(5.*a)+.017*sin(a*7.-.5)+.012*cos(a*11.+2.)+.007*sin(19.*a));
}
vec3 surf(vec2 p){
 float r=coast(p);
 float n=sin(p.x*1.61+p.y*2.1)+sin(p.x*2.38-p.y*1.9)+sin(p.y*6.+sin(p.x*2.));
 float t=r+.009*n;
 vec3 c=mix(vec3(.58,.927,.817),vec3(.185,.802,.807),smoothstep(.98,1.25,t));
 c=mix(c,vec3(.105,.647,.758),smoothstep(1.22,1.99,t));
 c=mix(c,vec3(.075,.542,.701),smoothstep(1.94,3.45,t));
 float l=sin(21.*p.y+1.7*sin(p.x*3.9+p.y*1.2)+time+sin(p.x*5.-p.y*3.));
 float k=sin(p.x*4.9-p.y*2.3-time*.42)*cos(p.x*1.9+p.y*7.1+time*.55);
 float ripples=smoothstep(.976,1.,l)*smoothstep(.37,.8,k);
 float foam=(1.-smoothstep(.002,.014,abs(t-1.046-.004*sin(time))))*(.5+.5*sin(p.x+p.y*2.1));
 c+=.015*n+.014*l+.008*k;
 return mix(c,vec3(.96,1.,1.),clamp(.62*ripples+.88*foam,0.,1.));
}
void main(){
 vec2 uv=(pos.xz+pos.y*vec2(.64,-.49))/34.+.5;
 float shade=0.;
 if(abs(uv.x-.5)<.499 && abs(uv.y-.5)<.499){
  shade=.25*(blocked(uv+vec2(-texel,texel))+blocked(uv+vec2(texel,-texel))+blocked(uv+texel)+blocked(uv-texel));
 }
 vec3 c=rgb;
 if(sea>.5)c=surf(pos.xz);
 c=mix(c,c*vec3(.58,.69,.86)+vec3(.006,.017,.05),shade);
 gl_FragColor=vec4(c,1.);
}
`;
window.makeIsland=function(canvas,onFrame){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
 if(!gl)return null;
 let released=false,frame=0,timer=0,resize,glObjects=[],model;
 function later(kind,x){glObjects.push(()=>gl['delete'+kind](x));return x}
 function program(v,f){
  let p=later('Program',gl.createProgram());
  function compile(src,type){
   const s=later('Shader',gl.createShader(type));gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
   gl.attachShader(p,s);
  }
  compile(v,gl.VERTEX_SHADER);compile(f,gl.FRAGMENT_SHADER);
  gl.bindAttribLocation(p,0,'P');gl.bindAttribLocation(p,1,'K');
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  return p;
 }
 function dispose(){
  released=true;
  if(resize)resize.disconnect();
  document.removeEventListener('visibilitychange',redraw);cancelAnimationFrame(frame);clearTimeout(timer);
  glObjects.forEach(f=>f()); glObjects.length=0;
 }
 try {
  const light=program(sunVS,sunFS),main=program(vs,fs);
  const modelBuffer=later('Buffer',gl.createBuffer()),water=later('Buffer',gl.createBuffer());
  model=makeModel();
  const n=model.length/6;
  gl.bindBuffer(gl.ARRAY_BUFFER,modelBuffer);gl.bufferData(gl.ARRAY_BUFFER,model,gl.STATIC_DRAW);model=null;
  gl.bindBuffer(gl.ARRAY_BUFFER,water);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([[-150,-150],[-150,150],[150,150],[150,150],[150,-150],[-150,-150]].flatMap(([x,z])=>[x,0,z,0,0,0])),gl.STATIC_DRAW);
  function setBuffer(b){
   gl.bindBuffer(gl.ARRAY_BUFFER,b);
   gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);
   gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
  }
  const shadowSize=min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
  const sky=later('Texture',gl.createTexture()),fb=later('Framebuffer',gl.createFramebuffer()),zbuf=later('Renderbuffer',gl.createRenderbuffer());
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sky);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,shadowSize,shadowSize,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.bindRenderbuffer(gl.RENDERBUFFER,zbuf);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,shadowSize,shadowSize);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,sky,0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,zbuf);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Could not allocate shadow surface');
  gl.useProgram(light);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  gl.viewport(0,0,shadowSize,shadowSize);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  setBuffer(modelBuffer);gl.drawArrays(gl.TRIANGLES,0,n);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,null);gl.useProgram(main);
  const u={};for(const key of ['axisX','axisY','depth','occlusion','texel','time','sea'])u[key]=gl.getUniformLocation(main,key);
  gl.uniform1i(u.occlusion,0);gl.uniform1f(u.texel,.61/shadowSize);
  const def=[0,1.003,1,0,.37,0],cam=def.slice(),target=def.slice();
  let previous=0;
  const noMotion=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  function paint(now){
   frame=0;
   if(released||document.hidden||!canvas.isConnected) return;
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=min(window.devicePixelRatio||1,2,Math.sqrt(2450000/(w*h)));
   if(w===0||h===0)return;
   const W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   const damp=noMotion?1:1-Math.exp(-clamp(now-previous,15,64)/94);previous=now;
   let moving=false;
   for(let i=0;i<6;i++){
    if(abs(target[i]-cam[i])<.0007||noMotion)cam[i]=target[i];
    else{moving=true;cam[i]+=(target[i]-cam[i])*damp}
   }
   const [a,b,zoom,x,y,z]=cam,scale=min(w/29.65,h/23.2)*zoom,
      ca=C(a),sa=S(a),sb=S(b),cb=C(b);
   const X=[ca,0,sa,-ca*x-sa*z],Y=[sa*sb,cb,-ca*sb,-sa*sb*x-cb*y+ca*sb*z];
   gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform4fv(u.axisX,X.map(v=>v*scale*2/w));gl.uniform4fv(u.axisY,Y.map(v=>v*scale*2/h));
   gl.uniform3f(u.depth,sa*cb/128,-sb/128,-ca*cb/128);
   gl.uniform1f(u.time,noMotion?0:(now*.001)%3000);
   setBuffer(modelBuffer);gl.uniform1f(u.sea,0);gl.drawArrays(gl.TRIANGLES,0,n);
   setBuffer(water);gl.uniform1f(u.sea,1);gl.drawArrays(gl.TRIANGLES,0,6);
   let screen={};
   for(const [name,p] of Object.entries(points)){
     const dot=t=>t[0]*p[0]+t[1]*p[1]+t[2]*p[2]+t[3];
     screen[name]={x:w*.5+scale*dot(X),y:h*.5-scale*dot(Y)}
   }
   onFrame(screen);
   if(moving)redraw();
  }
  function queue(){if(!released&&!frame)frame=requestAnimationFrame(paint)}
  requestPaint=queue;
  resize=new ResizeObserver(queue);resize.observe(canvas);
  document.addEventListener('visibilitychange',redraw);
  queue();
  return {
   orbit(dx,dy){target[0]+=dx;target[1]=clamp(target[1]+dy,.525,1.46);queue()},
   zoom(factor){
     target[2]=clamp(target[2]*factor,.68,5.5);
     const r=clamp((target[2]-1)/1.22);
     if(r<1)for(let i=3;i<6;i++)target[i]=def[i]+(target[i]-def[i])*r;
     queue()
   },
   reset(){
     target.splice(0,6,...def);cam[0]-=Math.round(cam[0]/tau)*tau;queue()
   },
   focus(id){
     const p=points[id];if(!p)return;
     target[2]=2.4;target[1]=.817;target[3]=p[0];target[4]=p[1]*.7;target[5]=p[2];queue()
   },
   dispose
  }
 }catch(err){
  console.warn('섬 모형을 표시할 수 없습니다.',err);dispose();return null;
 }
 var requestPaint;
 function redraw(){if(requestPaint)requestPaint()}
};
})();
