/* 서하도 • Coastal relief and orthographic projection of the island survey. */
(function(){
'use strict';
const N=1536,M=1024,S=8,C=N/S+1,R=M/S+1;
const {min,max,abs,sqrt,sin,cos,floor}=Math;
const edge=[
 [20,446],[49,421],[70,375],[108,344],[126,303],[100,294],[131,255],[174,226],[242,200],[263,181],[305,177],[362,159],[440,140],[570,109],[623,101],[792,97],[834,88],[899,78],[966,62],[1030,43],[1099,18],[1140,21],[1156,46],[1100,80],[1082,115],[1110,140],[1177,161],[1239,165],[1285,188],[1328,237],[1361,278],[1375,308],[1367,410],[1394,463],[1427,512],[1420,607],[1388,661],[1425,730],[1453,796],[1367,840],[1347,829],[1341,794],[1320,785],[1295,809],[1284,853],[1175,868],[1090,892],[1138,920],[1076,949],[998,979],[925,974],[818,963],[756,956],[751,929],[709,940],[618,958],[556,950],[496,936],[405,896],[347,883],[356,850],[316,851],[262,841],[216,819],[146,778],[104,733],[71,662],[102,584],[59,548],[50,478]
];
const clamp=t=>t<0?0:t>1?1:t;
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
const segments=edge.map(([x,y],i)=>{
 const [u,v]=edge[(i+1)%edge.length],a=u-x,b=v-y;
 return [x,y,a,b,1/(a*a+b*b)];
});
function distance(x,y){
 let d=1e8,inland=false;
 for(let i=0;i<segments.length;i++){
  const e=segments[i],rx=x-e[0],ry=y-e[1],a=e[2],b=e[3],t=clamp((rx*a+ry*b)*e[4]);
  if((ry>0)!==(ry>b)&&rx<ry*a/b)inland=!inland;
  let dx=rx-a*t,dy=ry-b*t;d=min(d,dx*dx+dy*dy);
 }
 return (inland?1:-1)*sqrt(d)
}
const hills=[
 [440,253,174,105,9],[229,311,85,129,12],[203,511,125,73,17],[471,574,77,86,8],
 [925,165,160,120,9],[666,233,126,124,8],[724,438,98,49,15],[1057,88,85,75,14],
 [1227,288,145,91,13],[1207,474,132,96,5],[1327,727,126,89,20],[1128,757,92,66,12],
 [959,738,74,72,10],[540,804,108,57,9],[353,686,180,86,9],[88,432,43,137,7]
];
function terrain(img){
 const c=document.createElement('canvas');c.width=N;c.height=M;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,N,M);
 const pixels=ctx.getImageData(0,0,N,M),a=pixels.data;
 const field=new Float32Array(C*R),coast=new Float32Array(C*R);
 for(let j=0,k=0;j<R;j++)for(let i=0;i<C;i++,k++){
  const x=i*S,y=j*S,d=distance(x,y);coast[k]=d;
  let h=9+1.2*sin(x/91)*cos(y/62);
  for(let n=0;n<hills.length;n++){
   let b=hills[n],dx=(x-b[0])/b[2],dy=(y-b[1])/b[3];
   h+=b[4]*Math.exp(-dx*dx-dy*dy);
  }
  // A painted red beacon, a low breakwater and the bridge deck are separate from the shore.
  let pier=smooth((23-abs(y-(54+.00056*(x-1168)*(x-1168))))/16)*smooth((x-1082)/55)*smooth((1320-x)/57);
  let bridge=smooth((x-1280)/74)*smooth((33-abs(y-(426-.414*(x-1326)+.00055*(x-1326)**2)))/18);
  let beacon=11*Math.exp(-((x-1253)**2/196+(y-42)**2/484));
  let b=4*(min(y,M-1)*N+min(x,N-1)),r=a[b],g=a[b+1],blue=a[b+2];
  // Broadleaf canopy and tiled roofs. Restrained relief keeps oblique views continuous.
  h+=(smooth((g-r-5)/37)*smooth((179-g)/90)*3.9+smooth((blue-r-20)/79)*4.4+smooth((r-g-13)/107)*3.8)*smooth((d-37)/72);
  field[k]=max(h*smooth((d+6)/66),bridge*8,pier*5,beacon);
 }
 for(let j=1;j<R-1;j++)for(let i=1;i<C-1;i++){
  let k=j*C+i;field[k]=field[k]*.43+(field[k-1]+field[k+1]+field[k-C]+field[k+C])*.1425;
 }
 for(let y=0;y<M;y++){
  const k=(y>>3)*C,t=(y&7)/8;
  for(let x=0;x<N;x++){
   const z=k+(x>>3),f=(x&7)/8;
   const d=(coast[z]*(1-f)+coast[z+1]*f)*(1-t)+(coast[z+C]*(1-f)+coast[z+C+1]*f)*t;
   if(d>13)continue;
   const b=(y*N+x)*4,r=a[b],g=a[b+1],v=a[b+2];
   const water=smooth((max(g,v)-r-5)/36)*smooth((v-g+32)/48);
   // Outside the shoreline, retain the pier, entrance channel and offshore rocks.
   const port=x>1040&&y<179?smooth((x-1038)/80)*smooth((1410-x)/90)*smooth((194-y)/74):0;
   const span=x>1310&&y>288&&y<529?smooth((71-abs(y-(433-.315*(x-1326))))/32):0;
   const near=smooth((d+110)/100),surf=smooth((d+49)/41);
   const detail=max(port,span,smooth((d+50)/26));
   const rim=min(x,N-1-x,y,M-1-y);
   let opacity=max(near*.84,surf,port*.91,span*.90)*smooth(rim/65);
   opacity=max(opacity,detail*(1-water*.83)*smooth(rim/12));
   if(x>1424)opacity*=smooth((N-1-x)/112);
   a[b+3]=255*clamp(opacity)
  }
 }
 ctx.putImageData(pixels,0,0);
 return {field,pixels,texture:c,img}
}
function elevation(field,x,y){
 const u=min(N-.0001,max(0,x))/S,v=min(M-.0001,max(0,y))/S,i=floor(u),j=floor(v),f=u-i,t=v-j,k=i+C*j;
 if(f+t<=1)return field[k]*(1-f-t)+field[k+1]*f+field[k+C]*t;
 return field[k+C+1]*(f+t-1)+field[k+1]*(1-t)+field[k+C]*(1-f)
}
function gpu(gl,m){
 const free=[];
 function item(type,o){free.push(()=>gl['delete'+type](o));return o}
 function dispose(){for(const f of free)f();free.length=0}
 try{
  const prog=item('Program',gl.createProgram());
  function shader(src,type){
   const sh=item('Shader',gl.createShader(type));gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(prog,sh)
  }
  shader(`attribute vec3 island;
  uniform vec4 ax,ay;
  varying vec2 UV;
  void main(){
   UV=island.xy;
   vec4 world=vec4(island.xy-0.5,island.z,1.);
   gl_Position=vec4(dot(world,ax),dot(world,ay),0.,1.);
  }`,gl.VERTEX_SHADER);
  shader(`precision highp float;
  uniform sampler2D photo;
  varying vec2 UV;
  void main(){gl_FragColor=texture2D(photo,UV);}`,gl.FRAGMENT_SHADER);
  gl.bindAttribLocation(prog,0,'island');gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const ax=gl.getUniformLocation(prog,'ax'),ay=gl.getUniformLocation(prog,'ay');
  const vertices=new Float32Array(C*R*3),indices=new Uint16Array((C-1)*(R-1)*6);
  for(let j=0,k=0,n=0;j<R;j++)for(let i=0;i<C;i++,k++){
    vertices[k*3]=i/(C-1);vertices[k*3+1]=j/(R-1);vertices[k*3+2]=m.field[k]/N;
    if(j<R-1&&i<C-1){indices[n++]=k;indices[n++]=k+C;indices[n++]=k+1;indices[n++]=k+1;indices[n++]=k+C;indices[n++]=k+C+1}
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,item('Buffer',gl.createBuffer()));gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,item('Buffer',gl.createBuffer()));gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  const tex=item('Texture',gl.createTexture());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  let surface=m.texture;
  if(m.img.naturalWidth>N&&m.img.naturalWidth<=gl.getParameter(gl.MAX_TEXTURE_SIZE)){
   const large=document.createElement('canvas');large.width=m.img.naturalWidth;large.height=m.img.naturalHeight;
   const p=large.getContext('2d');p.drawImage(m.img,0,0);
   p.globalCompositeOperation='destination-in';p.drawImage(surface,0,0,large.width,large.height);surface=large
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,surface);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.uniform1i(gl.getUniformLocation(prog,'photo'),0);
  gl.clearColor(0,0,0,0);
  function draw(p){
    const sx=2/p.w,sy=-2/p.h,a=p.width,b=p.width/1.5;
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform4f(ax,sx*a*p.c,-sx*b*p.s,0,sx*p.cx-1);gl.uniform4f(ay,sy*a*p.s*p.cp,sy*b*p.c*p.cp,-sy*a*p.sp,1+sy*p.cy);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
  }
  draw.dispose=dispose;return draw
 }catch(e){dispose();return null}
}
/* The software path inverts the same height field along each camera ray.
   Adjacent inverse samples are interpolated over at most six output pixels. */
function cpu(ctx,m){
 const src=new Uint32Array(m.pixels.data.buffer),field=m.field;
 let frame,dst,low,timer=0,previous=-1,disposed=false;
 const mask=0x00ff00ff;
 function bilinear(x,y){
   x-=.5;y-=.5;if(x<0||y<0||x>=N-1||y>=M-1)return 0;
   const a=x|0,b=y|0,k=b*N+a,f=((x-a)*256)|0,t=((y-b)*256)|0;
   const A=src[k],B=src[k+1],D=src[k+N],E=src[k+N+1];
   const u=(((A&mask)*(256-f)+(B&mask)*f)>>>8)&mask;
   const v=(((D&mask)*(256-f)+(E&mask)*f)>>>8)&mask;
   const w=((((A>>>8)&mask)*(256-f)+((B>>>8)&mask)*f)>>>8)&mask;
   const q=((((D>>>8)&mask)*(256-f)+((E>>>8)&mask)*f)>>>8)&mask;
   return ((((u*(256-t)+v*t)>>>8)&mask)|((w*(256-t)+q*t)&0xff00ff00))>>>0
 }
 function render(p,fast){
  const {w,h,cx,cy,c,s,cp,sp,width}=p;
  const outW=ctx.canvas.width,outH=ctx.canvas.height;
  const scale=fast?min(1,Math.sqrt(430000/(outW*outH))):1;
  const W=max(1,Math.round(outW*scale)),H=max(1,Math.round(outH*scale));
  const a=W/w,b=H/h;
  if(sp<.008){
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,outW,outH);
   const k=width/N;ctx.setTransform(k*c*outW/w,k*s*cp*outH/h,-k*s*outW/w,k*c*cp*outH/h,cx*outW/w,cy*outH/h);
   ctx.drawImage(m.texture,-N/2,-M/2);ctx.setTransform(1,0,0,1,0,0);return
  }
  if(!frame||frame.width!==W||frame.height!==H){
   frame=ctx.createImageData(W,H);dst=new Uint32Array(frame.data.buffer)
  }else dst.fill(0);
  const delta=N/width,tan=sp/cp,A=delta*c/a,B=-delta*s/a;
  const radX=width*(.5*abs(c)+abs(s)/3)+1,radY=width*cp*(.5*abs(s)+abs(c)/3)+1;
  const firstX=max(0,floor((cx-radX)*a)),lastX=min(W,Math.ceil((cx+radX)*a));
  const firstY=max(0,floor((cy-radY-width*.024)*b)),lastY=min(H,Math.ceil((cy+radY)*b));
  const stride=fast?14:max(2,min(6,floor(6/delta)));
  function lift(x,y){
   if(x<-54||x>N+54||y<-54||y>M+54)return 0;
   let d=elevation(field,x,y)*tan;
   if(fast||d<.01)return d;
   d=elevation(field,x+s*d,y+c*d)*tan;
   return elevation(field,x+s*d,y+c*d)*tan;
  }
  for(let y=firstY;y<lastY;y++){
   let offset=((y+.5)/b-cy)*delta/cp,u=((firstX+.5)/a-cx)*delta;
   let x0=N*.5+c*u+s*offset,y0=M*.5-s*u+c*offset,d=lift(x0,y0),idx=y*W+firstX;
   for(let x=firstX;x<lastX;x+=stride){
    let n=min(stride,lastX-x),x1=x0+n*A,y1=y0+n*B,nd=lift(x1,y1);
    let du=A+s*(nd-d)/n,dv=B+c*(nd-d)/n,tx=x0+s*d,ty=y0+c*d;
    if(fast){
     if(tx>=0&&ty>=0&&tx<N&&ty<M&&x1+s*nd>=0&&x1+s*nd<N&&y1+c*nd>=0&&y1+c*nd<M){
      for(let j=0;j<n;j++,tx+=du,ty+=dv)dst[idx++]=src[(ty|0)*N+(tx|0)]
     }else if((tx<0&&x1+s*nd<0)||(tx>=N&&x1+s*nd>=N)||(ty<0&&y1+c*nd<0)||(ty>=M&&y1+c*nd>=M))idx+=n;
     else for(let j=0;j<n;j++,tx+=du,ty+=dv)dst[idx++]=tx>=0&&ty>=0&&tx<N&&ty<M?src[(ty|0)*N+(tx|0)]:0;
    }else for(let j=0;j<n;j++,tx+=du,ty+=dv)dst[idx++]=bilinear(tx,ty);
    x0=x1;y0=y1;d=nd
   }
  }
  if(scale===1)ctx.putImageData(frame,0,0);
  else{
   if(!low)low=document.createElement('canvas');
   if(low.width!==W||low.height!==H){low.width=W;low.height=H}
   low.getContext('2d').putImageData(frame,0,0);
   ctx.clearRect(0,0,outW,outH);ctx.drawImage(low,0,0,outW,outH)
  }
 }
 function draw(p){
  clearTimeout(timer);let now=performance.now(),fast=previous>0&&now-previous<110;
  render(p,fast);previous=performance.now();if(fast)timer=setTimeout(()=>{if(!disposed)render(p,false)},125)
 }
 draw.dispose=()=>{clearTimeout(timer);disposed=true;frame=dst=low=null};
 return draw
}
window.relief=function(canvas,img,opts={}){
 const model=terrain(img);
 let backend=null,disposed=false;
 const gl=opts.cpu?null:canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true});
 if(gl)backend=gpu(gl,model);
 if(!backend){
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return null;
  backend=cpu(ctx,model)
 }
 function draw({cx,cy,width,yaw=0,pitch=0}){
  const c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch),w=canvas.clientWidth||canvas.width,h=canvas.clientHeight||canvas.height;
  const valid=width>0&&w>0&&h>0;
  if(valid&&!disposed)backend({cx,cy,width,c,s,cp,sp,w,h});
  return function project(u,v){
   const x=(u-.5)*width,z=(v-.5)*width/1.5,alt=elevation(model.field,u*N,v*M)*width/N;
   return {x:cx+x*c-z*s,y:cy+(x*s+z*c)*cp-alt*sp}
  };
 }
 draw.dispose=function(){if(!disposed){disposed=true;backend.dispose()}};
 draw.mode=gl?'webgl':'cpu';
 return draw
}
})();
