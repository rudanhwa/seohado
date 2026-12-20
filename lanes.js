'use strict';
// The bearings at the 33 original stops are in roads.js. Each section has its own capture.
const midwayYaw={
 eun1:-4,eun2:-5,eun3:-31,eun:-17,eun4:-11,beach:0,port:0,night:9,
 sol1:0,sol2:0,sol:-10,sol3:-3,sol4:1,garden:-4,horse:-7,
 dal1:5,dal:4,dal2:24,dal3:4,dal4:0,moon:4,mud:6,
 bud1:12,bud:3,bud2:4,bud3:-3,bud4:-3,cave:5,
 town:-5,field:-7,paddy:1,leekfield:-1,orchard:-2
};
// Local cross-sections in metres. Distances to the left and right facades,
// incline and distance between capture positions. Open sides meet the sea.
const sectionShape={
 eun1:[2.06,2.34,-.067,3.85],eun2:[1.90,2.08,-.085,3.72],eun3:[2.4,4.8,-.064,3.95],eun:[2.4,7.4,-.086,4.08],
 eun4:[4.6,24,-.018,4.3],beach:[9,29,0,4.85],port:[27,25,0,1.2],night:[2.1,3.3,.024,4.1],
 sol1:[2.16,2.05,.048,3.7],sol2:[1.8,1.78,.035,3.56],sol:[1.9,1.95,-.046,3.75],sol3:[2.14,2.4,-.072,4.15],
 sol4:[7.5,5.2,.014,4.25],garden:[3.4,3.2,.021,4.05],horse:[4,3.3,-.025,4.24],
 dal1:[3.32,3.55,.036,4.6],dal:[2.1,2.46,.033,3.9],dal2:[1.94,2.14,.055,3.76],dal3:[2.32,2.42,-.02,3.84],
 dal4:[4.68,6.12,-.085,4.82],moon:[30,8,0,4.7],mud:[8.7,5.8,.03,4.35],
 bud1:[2.18,2.45,-.027,3.9],bud:[1.9,2.04,-.023,3.84],bud2:[2.2,4.4,-.042,4.02],bud3:[2.22,7.3,.01,4.26],bud4:[1.95,3.95,.01,3.82],cave:[2.9,6.2,-.01,3.95],
 town:[3.7,3.9,0,4.8],field:[7.2,7.25,0,4.6],paddy:[6.2,7.1,0,4.4],leekfield:[4.5,3.7,.03,4.15],orchard:[3.32,3.26,-.03,4.25]
};
// Approach and departure bearings where the lane turns at a gate or bridge.
// The turn is expressed in world angles, independent of the user's own look direction.
const laneTurns={
 sol1:[12,0],sol2:[1,-8],sol:[-2,3],sol3:[2,-15],sol4:[-18,-4],garden:[1,0],horse:[-24,19],
 dal1:[6,-11],dal:[15,1],dal2:[5,-6],dal3:[1,-7],dal4:[2,10],moon:[9,0],mud:[6,0],
 eun1:[1,1],eun2:[1,0],eun3:[-5,0],eun:[-3,0],eun4:[7,4],beach:[8,1],
 bud1:[1,0],bud:[4,-4],bud2:[-1,3],bud3:[2,3],bud4:[0,1],cave:[4,0],
 town:[-4,1],field:[-1,1],paddy:[2,1],leekfield:[0,-1],orchard:[3,0]
};
const STEPS=6;
function laneFor(a){
 const b=roadNeighbors(a)[1],m=a+'_'+b;
 return {a,b,m,shape:sectionShape[a],points:[a,m,b],angles:[bearings[a],midwayYaw[a],bearings[b]]}
}
function walkInterval(lane,step){
 const along=limit(step/3,0,2),i=along>=1?1:0,t=along-i;
 const [left,right,rise,span]=lane.shape;
 const l=lane.points[i],r=lane.points[i+1];
 const [start,end]=laneTurns[lane.a]||[0,0];
 const ease=v=>{const q=limit(v,0,1);return q*q*(3-2*q)};
 const approach=i===0?start*ease(step):0,depart=i===1?end*ease(6-step):0;
 return {t,span,left,right,rise,l,r,ang0:(lane.angles[i]+approach)*radians,ang1:(lane.angles[i+1]+depart)*radians,
  need:t<=.334?[l]:t>=.666?[r]:[l,r]}
}
function flowPoint(a,b,t){
 const chain=roadChain(a,b);
 let total=0;
 const spans=chain.slice(1).map(([x,y],i)=>{const len=Math.hypot(x-chain[i][0],y-chain[i][1]);total+=len;return len});
 let v=total*limit(t,0,1);
 for(let i=0;i<spans.length;i++){
  const [x,y]=chain[i],[u,w]=chain[i+1];
  if(v<=spans[i]||i===spans.length-1){const f=v/Math.max(.001,spans[i]);return [x+(u-x)*f,y+(w-y)*f,Math.atan2(u-x,y-w)*180/Math.PI]}
  v-=spans[i]
 }
 return [...streetPoints[a],0]
}
