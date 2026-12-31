/* Dripping honey: a small WebGL strip under the hero. Each drip is a distance field, blended with its neighbours so
   it stretches, pinches and lets go like thick liquid, then lit as a rounded glossy surface. */
window.Honey=(()=>{
 const cv=document.querySelector('#drips'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true});if(!gl)return null;
 const N=18,F=5,HGT=300;
 const fs=`precision highp float;uniform vec2 S;uniform float T,P;uniform vec4 D[${N}];uniform vec4 Q[${F}];
 float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
 float map(vec2 p){
  float d=p.y-(15.+4.*sin(p.x*.011+T*.25)+3.*sin(p.x*.027-T*.17));
  for(int i=0;i<${N};i++){vec4 a=D[i];if(a.y<.5)continue;float dx=p.x-a.x;if(abs(dx)>120.)continue;
   float t=clamp(p.y/a.z,0.,1.);float r=a.y*mix(a.w,1.,smoothstep(.45,1.,t));
   d=smin(d,length(vec2(dx,p.y-clamp(p.y,-20.,a.z)))-r,30.);}
  for(int i=0;i<${F};i++){vec4 a=Q[i];if(a.z<.5)continue;vec2 q=p-a.xy;float up=clamp(-q.y/(a.z*a.w),0.,1.);
   d=smin(d,length(vec2(q.x,q.y+up*a.z*a.w))-a.z*(1.-.8*up),7.);}
  return d;}
 void main(){
  vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)/P;float d=map(p);
  float sh=.2*smoothstep(16.,-10.,map(p-vec2(9.,13.)))*smoothstep(0.,26.,p.y);
  vec4 shade=vec4(vec3(.36,.2,.0)*sh,sh);
  float cover=smoothstep(.7,-.7,d);
  if(cover<=0.){gl_FragColor=shade;return;}
  vec2 g=vec2(map(p+vec2(1.,0.)),map(p+vec2(0.,1.)))-d;g/=max(length(g),.001);
  float h=clamp(-d/17.,0.,1.),e=1.-h;h=sqrt(1.-e*e);
  vec3 n=normalize(vec3(g*e,h+.02)),l=normalize(vec3(-.5,-.62,.6)),hv=normalize(l+vec3(0.,0.,1.));
  vec3 honey=vec3(.949,.694,0.),amber=vec3(.80,.40,.0),glow=vec3(1.,.83,.25);
  float side=dot(n.xy,l.xy);
  vec3 c=mix(honey,amber,smoothstep(.0,1.,e)*(.55-.35*side));
  c=mix(c,glow,smoothstep(.12,.75,-side)*smoothstep(.98,.55,e)*.75);        // light gathered on the far side
  c=mix(c,vec3(.66,.31,.0),smoothstep(.8,1.,e)*.55);                          // thin dark rim
  float s=pow(max(dot(n,hv),0.),70.);
  float strip=smoothstep(.045,.0,abs(n.x+.52))*smoothstep(.5,-.15,n.y)*smoothstep(.1,.4,h);
  c+=vec3(1.,.96,.82)*(s*.95+strip*.5);
  gl_FragColor=vec4(c,1.)*cover+shade*(1.-cover);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);gl.useProgram(pr);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),uS=U('S'),uT=U('T'),uP=U('P'),uD=U('D'),uQ=U('Q');
 const rnd=(a,b)=>a+Math.random()*(b-a);
 let W=0,dpr=1,dr=[],q=[],last=0;
 const life=o=>{o.goal=rnd(60,o.big?205:135);o.v=rnd(7,17)};
 return {
  size(w){W=w;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=W*dpr;cv.height=HGT*dpr;gl.viewport(0,0,cv.width,cv.height);
   const n=Math.min(N,Math.max(5,Math.round(W/88))),gap=W/n;q=[];
   dr=Array.from({length:n},(_,i)=>{const big=Math.random()<.4,o={x:gap*(i+.5)+rnd(-.26,.26)*gap,r:big?rnd(15,21):rnd(8,13),big,sp:0};life(o);o.L=rnd(24,o.goal*.9);return o})},
  draw(t,move){
   const dt=Math.min(.05,Math.max(0,t-last));last=t;
   if(move){for(const o of dr){
     if(o.back){o.sp+=((o.back-o.L)*26-o.sp*6)*dt;o.L+=o.sp*dt;if(Math.abs(o.back-o.L)<1&&Math.abs(o.sp)<2){o.back=0;life(o)}}      // springs back after letting go
     else{const k=o.L/o.goal;o.L+=o.v*(.35+1.5*k*k)*dt;                                                                        // slow, then its own weight takes over
      if(k>=1){if(q.length<F){q.push({x:o.x,y:o.L+o.r*.35,r:o.r*.72,v:26,s:1.6});o.back=o.L*rnd(.45,.65);o.sp=-20}else o.L=o.goal}}}
    for(const f of q){f.v+=620*dt;f.y+=f.v*dt;f.s=Math.min(3.4,1.6+f.v/260)}q=q.filter(f=>f.y<HGT+60)}
   const a=new Float32Array(N*4),b=new Float32Array(F*4);
   dr.forEach((o,i)=>{const k=Math.min(1,o.L/o.goal);a.set([o.x,o.r*(.82+.24*k),o.L,.8-.4*k],i*4)});q.forEach((f,i)=>b.set([f.x,f.y,f.r,f.s],i*4));
   gl.uniform2f(uS,cv.width,cv.height);gl.uniform1f(uT,t%1000);gl.uniform1f(uP,dpr);gl.uniform4fv(uD,a);gl.uniform4fv(uQ,b);gl.drawArrays(gl.TRIANGLES,0,3)}
 }})();
