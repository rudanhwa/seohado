'use strict';
// Only keep the current image and its neighbours decoded.
const bubbleCache=new Map();
const radians=Math.PI/180;
let lastGaze=null,carry=null;
function getBubble(id,priority='high'){
 let item=bubbleCache.get(id);
 if(item){bubbleCache.delete(id);bubbleCache.set(id,item);item.photo.fetchPriority=priority;return item.ready}
 const photo=new Image();
 photo.decoding='async';photo.fetchPriority=priority;
 const ready=new Promise((resolve,reject)=>{
  photo.onload=async()=>{try{await photo.decode()}catch{}resolve(photo)};
  photo.onerror=()=>{bubbleCache.delete(id);reject(Error('panorama'))};
 });
 bubbleCache.set(id,{photo,ready});photo.src=roadSource(id);
 if(bubbleCache.size>4)bubbleCache.delete(bubbleCache.keys().next().value);
 return ready
}
function skyMarkup(id){
 return `<div class="streetSky" role="img" aria-label="${namesAt(id)} 360도 풍경"><img src="${vista(id)}" alt="" draggable="false" fetchpriority="high"><canvas aria-hidden="true"></canvas></div>`
}

// Two calibrated eye positions are projected onto a shared floor and roadside surfaces.
// Change material in the distance first. A wall beside the walker stays attached to
// the near capture while a more distant bend comes into view.
function passageGPU(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<3548)throw Error('software');
 const prog=gl.createProgram();
 function shader(type,s){
  const sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('projection');
  gl.attachShader(prog,sh);gl.deleteShader(sh)
 }
 shader(gl.VERTEX_SHADER,`attribute vec2 a;varying vec2 uv;void main(){uv=a;gl_Position=vec4(a,0.,1.);}`);
 shader(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 uv;
 uniform sampler2D photoA,photoB;
 uniform vec4 lens,section,track,eye;
 vec2 address(vec3 ray,float angle){
   return vec2(fract(.5+(atan(ray.x,ray.z)+angle)*.159154943),.5-atan(ray.y,length(ray.xz))*.318309886);
 }
 vec3 readView(sampler2D photo,vec3 p,float theta){
   vec2 st=address(p,theta);
   vec3 col=texture2D(photo,st).rgb;
   if(eye.w>0.0){
    vec2 d=vec2(.00044,.00088);
    vec3 avg=(texture2D(photo,st+d).rgb+texture2D(photo,st-d).rgb+texture2D(photo,st+vec2(d.x,-d.y)).rgb+texture2D(photo,st+vec2(-d.x,d.y)).rgb)*.25;
    col+=clamp(col-avg,-.062,.062)*eye.w;
   }
   return col;
 }
 void main(){
   vec2 p=uv*lens.xy;
   float curve=p.x*p.x;
   vec3 r=normalize(vec3(p.x*(1.+.085*curve),p.y*(1.+.114*curve),1.));
   float c=cos(lens.w),s=sin(lens.w);
   r.yz=mat2(c,-s,s,c)*r.yz;
   c=cos(lens.z);s=sin(lens.z);
   r.xz=mat2(c,-s,s,c)*r.xz;
   float side=r.x<0.?section.x+eye.x:section.y-eye.x;
   float wall=(abs(r.x)-max(0.,r.y-.105)*.87)/side;
   float ground=(r.z*section.z-r.y)/(1.58+eye.y);
   float invD=max(.0125,max(wall,ground));
   float t=track.z;
   float z=section.w*t;
   vec3 a=r+vec3(eye.x,z*section.z+eye.y,z)*invD;
   vec3 b=a-vec3(0.,section.w*section.z,section.w)*invD;
   float signal=clamp((r.z/invD-5.)*.03,-.061,.061);
   signal+=clamp(r.x*.011,-.011,.011);
   float f=smoothstep(.408,.592,t+signal);
   vec3 col;
   if(f<=0.)col=readView(photoA,a,track.x);
   else if(f>=1.)col=readView(photoB,b,track.y);
   else col=mix(readView(photoA,a,track.x),readView(photoB,b,track.y),f);
   col+=.009*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
   gl_FragColor=vec4(col,1.);
 }`);
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('link');
 gl.useProgram(prog);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(loc);
 gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const uniform=name=>gl.getUniformLocation(prog,name);
 const lens=uniform('lens'),eye=uniform('eye'),track=uniform('track'),section=uniform('section');
 gl.uniform1i(uniform('photoA'),0);gl.uniform1i(uniform('photoB'),1);
 const pool=new Map();
 function load(name,photo){
  if(pool.has(name)){const tex=pool.get(name);pool.delete(name);pool.set(name,tex);return}
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
  pool.set(name,tex);
  if(pool.size>3){const k=pool.keys().next().value;gl.deleteTexture(pool.get(k));pool.delete(k)}
 }
 return {load,has:k=>pool.has(k),draw(x,y,yaw,pitch,m,tx,ty,settled){
   gl.viewport(0,0,canvas.width,canvas.height);
   const fallback=pool.get(m.need[0]);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,pool.get(m.l)||fallback);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pool.get(m.r)||fallback);
   gl.uniform4f(lens,x,y,yaw,pitch);gl.uniform4f(section,m.left,m.right,m.rise,m.span);
   gl.uniform4f(track,m.ang0,m.ang1,m.t,0);gl.uniform4f(eye,tx,ty,0,settled?.53:.08);
   gl.drawArrays(gl.TRIANGLES,0,3)
  },close(){
   for(const tex of pool.values())gl.deleteTexture(tex);
   pool.clear();gl.deleteBuffer(buffer);gl.deleteProgram(prog);gl.getExtension('WEBGL_lose_context')?.loseContext()
  }}
}

// Same perspective and surface intersections for browsers without WebGL.
function passageCPU(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),pool=new Map(),iw=3548,ih=1774;
 let data,out;
 function load(id,img){
  if(pool.has(id)){const q=pool.get(id);pool.delete(id);pool.set(id,q);return}
  const temp=document.createElement('canvas');temp.width=iw;temp.height=ih;
  const src=temp.getContext('2d',{alpha:false});src.drawImage(img,0,0,iw,ih);
  const bytes=src.getImageData(0,0,iw,ih).data;
  temp.width=temp.height=1;
  pool.set(id,{bytes,pal:new Uint32Array(bytes.buffer)});
  if(pool.size>3)pool.delete(pool.keys().next().value)
 }
 return {load,cpu:true,has:k=>pool.has(k),draw(x,y,yaw,pitch,m,tx,ty,settled){
  const w=canvas.width,h=canvas.height,b=settled?7:13;
  if(!data||w!==data.width||h!==data.height){data=ctx.createImageData(w,h);out=new Uint32Array(data.data.buffer)}
  const cs=Math.cos(pitch),sn=Math.sin(pitch),cy=Math.cos(yaw),sy=Math.sin(yaw);
  const both=m.t>.334&&m.t<.666,second=m.t>=.666;
  const {bytes:px,pal}=pool.get(second?m.r:m.l),aux=both?pool.get(m.r).pal:null;
  const wrap=u=>u>iw/2?u-iw:u< -iw/2?u+iw:u;
  const row=j=>{
   const rowY=y*(1-(2*j+1)/h),a=[];
   for(let i=0;i<w+b;i+=b){
    const U=x*((2*i+1)/w-1),curve=U*U,fy=rowY*(1+.114*curve),fx=U*(1+.085*curve);
    const py=fy*cs+sn,pz=cs-sn*fy,vx=fx*cy+pz*sy,vz=pz*cy-fx*sy;
    const side=vx<0?m.left+tx:m.right-tx;
    const k=Math.max(.0125*Math.hypot(vx,py,vz),(m.rise*vz-py)/(1.58+ty),(Math.abs(vx)-Math.max(0,py-.105)*.87)/side);
    const u=vx+tx*k,dz=(m.t-(second?1:0))*m.span*k,v=py+ty*k+m.rise*dz,z=vz+dz;
    const s=(second?m.ang1:m.ang0)+Math.atan2(u,z);
    a.push(iw*(1.5+s/(Math.PI*2)),ih*(.5-Math.atan2(v,Math.hypot(u,z))/Math.PI));
    if(both){
     const z1=z-m.span*k;
     const q=limit((m.t+limit((vz/k-5)*.03,-.061,.061)+limit(vx*.011,-.011,.011)-.408)/.184,0,1);
     a.push(iw*(1.5+(m.ang1+Math.atan2(u,z1))/(Math.PI*2)),ih*(.5-Math.atan2(v-m.span*k*m.rise,Math.hypot(u,z1))/Math.PI),q*q*(3-2*q))
    }
   }
   return a
  };
  let a=row(0);
  const step=both?5:2;
  for(let top=0;top<h;top+=b){
   const c=row(top+b);
   for(let i=0,k=0;i<w;i+=b,k+=step){
    const u0=a[k],v0=a[k+1],u1=a[k+step],v1=a[k+step+1];
    const du=wrap(u1-u0),dv=v1-v0,eu=wrap(c[k+step]-c[k]),ev=c[k+step+1]-c[k+1];
    for(let j=top;j<Math.min(h,top+b);j++){
     const t=(j-top)/b,dx=(du+t*(eu-du))/b,dy=(dv+t*(ev-dv))/b;
     let xx=u0+t*wrap(c[k]-u0)+iw-.5,yy=v0+t*(c[k+1]-v0)-.5;
     let X=0,Y=0,F=0,sx=0,syy=0,sf=0;
     if(both){
      X=a[k+2]+t*wrap(c[k+2]-a[k+2])+iw-.5;Y=a[k+3]+t*(c[k+3]-a[k+3])-.5;
      F=a[k+4]+t*(c[k+4]-a[k+4]);
      sx=wrap(a[k+7]+t*wrap(c[k+7]-a[k+7])+iw-.5-X)/b;
      syy=(a[k+8]+t*(c[k+8]-a[k+8])-.5-Y)/b;sf=(a[k+9]+t*(c[k+9]-a[k+9])-F)/b
     }
     for(let l=i;l<Math.min(w,i+b);l++,xx+=dx,yy+=dy){
      const ix=(xx|0)%iw,iy=Math.max(0,Math.min(ih-2,yy|0)),pos=iy*iw+ix;
      if(both){
       const A=pal[pos],B=aux[Math.max(0,Math.min(ih-1,Y|0))*iw+(X|0)%iw],q=F*256|0;
       out[j*w+l]=0xff000000|((((A&0xff00ff)*(256-q)+(B&0xff00ff)*q)>>>8)&0xff00ff)|((((A&0xff00)*(256-q)+(B&0xff00)*q)>>>8)&0xff00);
       X+=sx;Y+=syy;F+=sf;continue
      }
      if(!settled){out[j*w+l]=pal[pos];continue}
      const fx=xx-(xx|0),fy=limit(yy-iy,0,1),p=pos*4,q=p+(ix===iw-1?4-4*iw:4),n=(j*w+l)*4;
      for(let z=0;z<3;z++)data.data[n+z]=(1-fy)*((1-fx)*px[p+z]+fx*px[q+z])+fy*((1-fx)*px[p+4*iw+z]+fx*px[q+4*iw+z]);
      data.data[n+3]=255
     }
    }
   }
   a=c
  }
  ctx.putImageData(data,0,0)
 },close(){pool.clear()}}
}

function streetRenderer(id,side){
 const sky=$('.streetSky'),next=roadNeighbors(id)[1],prev=roadNeighbors(id)[0];
 const raw=location.hash.split('/')[2],gardenLook=raw==='horse'&&id==='garden';
 let position=Number.isInteger(+raw)&&+raw>0&&+raw<STEPS?+raw:0;
 let lane=laneFor(id),frame=0,settle=0,hover=0,alive=true,loaded=false,movingNow=false;
 let renderer,can=$('canvas',sky),timer=0,queued=0,cruise=0,speed=0,requestNumber=0;
 let oriented=0,gesture=0,tripStep=position,active=0,arrived=false;
 const old=lastGaze?.id===id&&lastGaze.step===position?lastGaze:null;
 let yaw=gardenLook?152:old?.yaw??0,pitch=gardenLook?12:old?.pitch??0,mag=gardenLook?1.28:old?.mag??1;
 if(carry?.id===id){
  const oldFrame=carry;carry=null;
  can.replaceWith(oldFrame.can);can=oldFrame.can;renderer=oldFrame.renderer;
  yaw=oldFrame.yaw;pitch=oldFrame.pitch;mag=oldFrame.mag
 }else{
  try{renderer=passageGPU(can)}catch{
   const alt=document.createElement('canvas');alt.setAttribute('aria-hidden','true');can.replaceWith(alt);can=alt;
   renderer=passageCPU(can)
  }
 }
 const plot=$('.realign'),run=$('.walkAlong'),pace=$('.stepMeasure'),left=$('.toLeft'),right=$('.toRight');
 const tight=()=>document.body.classList.contains('shoot')||sheet.open;
 const cut=x=>((x%360)+540)%360-180;
 const place=()=>position===STEPS?lane.b:lane.a+(position?'/'+position:'');
 const reframe=()=>{if(location.hash!=='#'+mode+'/'+place())history.replaceState(null,'','#'+mode+'/'+place())};
 const changeView=()=>go(mode==='walk'?'street':'walk',place());
 if(plot)$('.joinWalk').onclick=changeView;else $('.switch360').onclick=changeView;
 function labels(){
  const between=position>0&&position<STEPS;
  const previous=between?lane.a:prev,upcoming=between?lane.b:next;
  left.title=namesAt(previous)+' 쪽으로 한 걸음';right.title=namesAt(upcoming)+' 쪽으로 한 걸음';
  left.setAttribute('aria-label','왼쪽 화살표 · '+left.title);
  right.setAttribute('aria-label','오른쪽 화살표 · '+right.title);
  const going=cruise!==0;
  const dest=going&&cruise<0?previous:upcoming;
  run.setAttribute('aria-label',going?'걷기 멈추기':namesAt(dest)+'까지 계속 걷기');
  run.title=run.getAttribute('aria-label');
  run.classList.toggle('traveling',going);
  $('.paceName',run).textContent=going?'잠시 멈추기':namesAt(dest)+'까지 걷기';
  $('.paceIcon',run).innerHTML=ico(going?'stop':'walk');
  const at=between?namesAt(lane.a)+' – '+namesAt(lane.b):namesAt(id);
  const nearby=between?(position<=2?namesAt(lane.a)+' 근처':position===3?namesAt(lane.b)+' 가는 길':namesAt(lane.b)+' 앞'):namesAt(id);
  sky.setAttribute('aria-label',at+' 360도 풍경');
  if(loaded)document.title='서하도 · '+at+(plot?' 거리뷰':'');
  const info=$('.stepNote');
  if(info)info.textContent=between?('구간 '+position+' / '+STEPS+'  ·  끌어서 둘러보기'):'화살표로 한 걸음 · 길게 눌러 걷기';
  if(plot){
   $('.streetTitle h1').textContent=nearby
  }else{
   $('.where h1').textContent=nearby;
   $('.posText span').textContent=between?position+' / '+STEPS+' 걸음':(streetOrder[areaOf(id)].indexOf(id)+1)+' / '+streetOrder[areaOf(id)].length
  }
  const horse=$('.seeHorse');if(horse)horse.hidden=between
 }
 function showStep(step){
  pace.style.setProperty('--walked',limit(step/STEPS,0,1)*100+'%');
  side.move?.(lane.a,lane.b,step/STEPS)
 }
 function render(step=position,settled=true,force=false){
  if(!alive||(!loaded&&!force))return;
  const m=walkInterval(lane,step);
  if(!m.need.every(key=>renderer.has(key)))return;
  const w=sky.clientWidth,h=sky.clientHeight;if(!w||!h)return;
  const cap=renderer.cpu?(settled?2260000:430000):(settled?5050000:1640000);
  const ratio=Math.min(settled?2:1.25,devicePixelRatio||1,Math.sqrt(cap/(w*h)));
  const W=Math.round(w*ratio),H=Math.round(h*ratio);
  if(can.width!==W)can.width=W;if(can.height!==H)can.height=H;
  const k=(w>h?Math.min(1.24,.81*w/h):1.014)/Math.max(w,h)/mag;
  const j=step*Math.PI,bob=reduce?0:Math.sin(j*2)*.021,lean=reduce?0:Math.sin(j)*.035;
  const tx=lean,ty=bob;
  renderer.draw(w*k,h*k,yaw*radians,pitch*radians,m,tx,ty,settled);
  side.yaw(yaw);showStep(step);
  if(lookHorse){
   const label=Math.abs(cut(yaw-152))<45?'꽃길 쪽 보기':'목장 쪽 보기';
   if(lookHorse.lastChild.textContent!==label)lookHorse.lastChild.textContent=label
  }
 }
 function request(move=false){
  if(!alive||!loaded)return;
  if(move){clearTimeout(settle);settle=setTimeout(()=>{if(!movingNow)render()},110)}
  if(frame||movingNow)return;
  frame=requestAnimationFrame(()=>{frame=0;if(!movingNow)render(position,!move)})
 }
 const ro=new ResizeObserver(()=>request());ro.observe(sky);
 const fetchGroup=async keys=>{
  const photos=await Promise.all(keys.map(k=>getBubble(k)));
  if(!alive)return;
  keys.forEach((key,i)=>renderer.load(key,photos[i]))
 };
 const veil=on=>{if(on)sky.setAttribute('aria-busy','true');else sky.removeAttribute('aria-busy')};
 function warm(){
  if(!alive||navigator.connection?.saveData)return;
  const keys=position===0?[laneFor(id).m,laneFor(prev).m]:[lane.m,lane.b,lane.a];
  keys.filter(k=>!renderer.has(k)).forEach(k=>getBubble(k,'low').catch(()=>{}))
 }
 async function open(){
  try{
   const keys=walkInterval(lane,position).need;
   if(!keys.every(k=>renderer.has(k)))await fetchGroup(keys);
   if(!alive)return;
   loaded=true;labels();render();can.classList.add('shown');
   hover=setTimeout(warm,90);
   if(queued){const d=queued;queued=0;travel(d)}
  }catch(e){
   if(!alive)return;
   const retry=document.createElement('button');retry.className='retryPano';retry.textContent='360° 풍경 다시 불러오기';
   retry.onclick=()=>{retry.remove();open()};sky.append(retry)
  }
 }
 function cancelCruise(){cruise=0;queued=0;labels()}
 function land(target){
  arrived=true;carry={id:target,can,renderer,yaw,pitch,mag,release:()=>{renderer.close();can.remove()}};
  if(mode==='street')prevPoint='';
  history.replaceState(null,'','#'+mode+'/'+target);router()
 }
 // A click moves a single stride. Holding the arrow continues along the same geometry.
 async function travel(d,drive=false){
  if(!alive||tight())return;
  if(drive&&cruise){cancelCruise();return}
  if(!loaded){queued=d;return}
  if(drive)cruise=d;
  else if(cruise){const before=cruise;cancelCruise();if(before===d)return}
  if(movingNow){if(!drive)queued=d;labels();return}
  if(position===0&&d<0){lane=laneFor(prev);position=STEPS}
  else if(position===STEPS&&d>0){lane=laneFor(id);position=0}
  const start=position,end=position+d;
  if(end<0||end>STEPS){cancelCruise();return}
  const needed=[...new Set([...walkInterval(lane,start).need,...walkInterval(lane,end).need])];
  movingNow=true;labels();cancelAnimationFrame(oriented);
  const n=++requestNumber,prime=needed.filter(k=>!renderer.has(k));
  if(prime.length){
   timer=setTimeout(()=>{if(alive&&n===requestNumber)veil(true)},180);
   try{await fetchGroup(needed)}
   catch(error){if(alive){movingNow=false;clearTimeout(timer);veil(false);cancelCruise();toast('길을 불러오지 못했어요. 화살표를 다시 눌러 주세요.')}return}
   clearTimeout(timer);if(!alive||n!==requestNumber)return;veil(false)
  }
  if(!alive)return;
  const smooth=cruise!==0,wasRunning=speed===d;
  const ms=reduce?0:smooth?710:870;
  let began=null;
  function stride(now){
   if(!alive||n!==requestNumber)return;
   if(tight()||document.hidden){began=null;movingNow=false;speed=0;cancelCruise();render();return}
   if(began==null)began=now;
   const t=ms?Math.min(1,(now-began)/ms):1;
   const out=cruise&&end!==0&&end!==STEPS&&cruise===d;
   const u=t*t*(3-2*t)+(wasRunning?t*(1-t)*(1-t):0)-(out?t*t*(1-t):0);
   tripStep=start+d*u;
   render(tripStep,false);
   if(t<1){active=requestAnimationFrame(stride);return}
   movingNow=false;position=end;speed=out?d:0;
   if(position===0||position===STEPS){
    const at=position===STEPS?lane.b:lane.a;
    if(at!==id){land(at);return}
    position=0;lane=laneFor(id);cruise=0
   }
   reframe();labels();warm();
   if(cruise){const dir=cruise;cruise=0;travel(dir,true)}
   else if(queued){const q=queued;queued=0;travel(q)}
   else render()
  }
  active=requestAnimationFrame(stride)
 }
 view.stride=d=>travel(d);
 const hold=(button,d)=>{
  let down=false;
  button.onpointerdown=e=>{
   if(e.button!==0)return;down=true;button.setPointerCapture(e.pointerId);
   gesture=setTimeout(()=>{if(!down)return;button.dataset.held='1';travel(d,true)},360)
  };
  button.oncontextmenu=e=>e.preventDefault();
  button.onpointercancel=button.onpointerup=()=>{down=false;clearTimeout(gesture)};
  button.onclick=e=>{
   e.stopPropagation();clearTimeout(gesture);
   if(button.dataset.held){delete button.dataset.held;return}
   travel(d)
  }
 };
 hold(left,-1);hold(right,1);
 run.onclick=e=>{e.stopPropagation();travel(1,true)};
 const zoom=scale=>{mag=limit(mag*scale,.9,2.35);request(true)};
 function lookAt(angle,tilt,scale){
  if(movingNow)return;
  const offset=cut(yaw-angle),dy=pitch-tilt,dz=mag-scale;
  cancelAnimationFrame(oriented);
  let t0;
  function screen(t){
   if(!alive)return;if(t0==null)t0=t;
   const u=reduce?1:Math.min(1,(t-t0)/(340+Math.abs(offset)*2.1)),q=(1-u)**3;
   yaw=angle+offset*q;pitch=tilt+dy*q;mag=scale+dz*q;
   render(position,u===1);
   if(u<1)oriented=requestAnimationFrame(screen)
  }
  oriented=requestAnimationFrame(screen)
 }
 const orient=()=>lookAt(0,0,1);
 const lookHorse=$('.seeHorse');
 if(lookHorse)lookHorse.onclick=()=>Math.abs(cut(yaw-152))<45?orient():lookAt(152,12,1.28);
 const points=new Map();let span=1;
 function dist(){const [a,b]=[...points.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 sky.onpointerdown=e=>{
  if(e.button!==0||e.target.closest('button'))return;
  cancelAnimationFrame(oriented);sky.setPointerCapture(e.pointerId);
  points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===2)span=dist()
 };
 sky.onpointermove=e=>{
  const a=points.get(e.pointerId);if(!a)return;
  const dx=e.clientX-a.x,dy=e.clientY-a.y;a.x=e.clientX;a.y=e.clientY;
  if(points.size===2){const d=dist();if(span>0)zoom(d/span);span=d;return}
  const gain=126/Math.max(545,sky.clientWidth)/mag;
  yaw=(yaw-dx*gain)%360;pitch=limit(pitch+dy*gain,-85,85);request(true)
 };
 sky.onlostpointercapture=sky.onpointerup=sky.onpointercancel=e=>points.delete(e.pointerId);
 sky.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014))};
 if(plot){
  plot.onclick=orient;$('.closer').onclick=()=>zoom(1.2);$('.farther').onclick=()=>zoom(1/1.2)
 }
 view.adjustLook=d=>d===0?orient():zoom(1+d);
 view.capture=()=>{
  if(!loaded)return '';
  if(movingNow)cancelCruise();
  const target=document.createElement('canvas'),s=Math.min(1,1450/Math.max(can.width,can.height));
  target.width=can.width*s;target.height=can.height*s;
  target.getContext('2d').drawImage(can,0,0,target.width,target.height);return target.toDataURL('image/jpeg',.89)
 };
 function key(e){
  if(tight()||e.target.matches('input,textarea'))return;
  if(e.key==='Escape'){if(cruise)cancelCruise();else if(plot){if(bigMap)$('.togglePlot').click();else go('island',mapKind)}}
  if(e.key==='+'||e.key==='=')zoom(1.2);
  if(e.key==='-')zoom(1/1.2);
  if(e.key.toLowerCase()==='a'||e.key.toLowerCase()==='d'){
   yaw=(yaw+(e.key.toLowerCase()==='a'?-18:18))%360;request(true)
  }
  if(e.key==='Home')orient()
 }
 document.addEventListener('keydown',key);
 labels();open();
 return ()=>{
  alive=false;requestNumber++;
  lastGaze={id:lane.a,step:position,yaw,pitch,mag};
  view.stride=view.capture=view.adjustLook=null;
  clearTimeout(settle);clearTimeout(hover);clearTimeout(timer);clearTimeout(gesture);
  cancelAnimationFrame(active);cancelAnimationFrame(frame);cancelAnimationFrame(oriented);
  if(!arrived)renderer.close();
  ro.disconnect();document.removeEventListener('keydown',key)
 }
}
function walkControl(id){
 const garden=id==='garden'?`<button class="seeHorse">${ico('orbit')}목장 쪽 보기</button>`:'';
 return `<div class="stepControls">${garden}<button class="walkAlong"><span class="paceIcon"></span><span class="paceName"></span><span class="stepMeasure"></span></button></div>`
}
