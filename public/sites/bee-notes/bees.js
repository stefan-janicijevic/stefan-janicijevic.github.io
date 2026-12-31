/* 3D bees, modelled in code with three.js. They live in the "Scan the hive" section only: the canvas is
   laid over that section and scrolls with it. They land on whatever is listed in SPOTS, rest there, and take off again. */
{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SPOTS='.hives svg,.sunny .seat';
const cv=document.querySelector('#bees');let rd=null;
try{if(window.THREE)rd=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){}
if(rd){
const T=THREE,rnd=(a,b)=>a+Math.random()*(b-a),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),col=c=>new T.Color(c).convertSRGBToLinear();
rd.outputEncoding=T.sRGBEncoding;rd.setClearColor(0,0);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,10,6000);
scene.add(new T.HemisphereLight(0xfff6e0,0xc98a3a,.72));
const sun=new T.DirectionalLight(0xffffff,.9);sun.position.set(-.6,1,.9);scene.add(sun);
const rim=new T.DirectionalLight(0xffd060,.35);rim.position.set(1,-.2,.3);scene.add(rim);

/* --- one bee: a round, soft toy-like body. Nose along +x, up along +y, about 2.7 units long --- */
const std=o=>new T.MeshStandardMaterial({roughness:.42,...o});
const M={body:std({vertexColors:true}),dark:std({color:col('#3B2117'),roughness:.36}),eye:std({color:col('#120d0b'),roughness:.12}),glint:new T.MeshBasicMaterial({color:0xffffff}),smile:std({color:col('#A8321F')})};
const wingMat=o=>std({vertexColors:true,transparent:true,opacity:o,roughness:.25,side:T.DoubleSide,morphTargets:true,depthWrite:o>.5,emissive:col('#BFE3F5'),emissiveIntensity:.36});
const paint=(g,f)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)f(p.getX(i),p.getY(i),p.getZ(i)).toArray(c,i*3);g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const mix=(a,b,k)=>a.clone().lerp(b,Math.min(1,Math.max(0,k)));
const TOP=col('#FFCB1F'),LOW=col('#F2850F'),BAND=col('#3B2117'),SKY=col('#BFE4FF'),WHITE=col('#FFFFFF');
// body: an egg, blunt at the face and tapering to the sting, with two broad bands and a warm underside
const FRONT=1.2,BACK=1.42;
const egg=new T.LatheGeometry(Array.from({length:121},(_,i)=>{const a=Math.PI*i/120,c=Math.cos(a);return new T.Vector2(Math.max(.001,Math.sin(a)*(c<0?1+.13*c*Math.abs(c):1)),c>0?-c*FRONT:-c*BACK)}),40);
egg.rotateZ(Math.PI/2);paint(egg,(x,y)=>(x<.36&&x>-.12)||(x<-.56&&x>-.98)?BAND:mix(LOW,TOP,(y+.85)/1.25));
const onFace=(y,z,out=0)=>V(FRONT*Math.sqrt(Math.max(0,1-y*y-z*z))+out,y,z);
const SPH=new T.SphereGeometry(1,18,12),STING=new T.ConeGeometry(.13,.42,18);
const SMILE=new T.TubeGeometry(new T.CatmullRomCurve3([-.15,-.08,0,.08,.15].map(z=>onFace(-.2+z*z*2.6,z,.004))),20,.018,8);
const ANT=new T.TubeGeometry(new T.CatmullRomCurve3([V(.62,.78,.24),V(.86,1.13,.3),V(1.22,1.33,.4)]),18,.052,10);
// wing: a puffy petal lying along +z, white at the tip and sky blue at the root; the morph target is the same wing bent at the tip
const petal=(len,w)=>{const g=new T.LatheGeometry(Array.from({length:29},(_,i)=>new T.Vector2(Math.max(.001,w*Math.pow(Math.sin(Math.PI*Math.pow(i/28,1.5)),.75)),len*i/28)),18);
 g.scale(1,1,.13/w);g.rotateX(Math.PI/2);paint(g,(x,y,z)=>mix(SKY,WHITE,z/len*1.25-.1));
 const p=g.attributes.position.array.slice();for(let i=0;i<p.length;i+=3)p[i+1]+=.55*(p[i+2]/len)**2;g.morphAttributes.position=[new T.BufferAttribute(p,3)];return g};
const PET=[petal(1.55,.5),petal(1.02,.36)];
// The shadow has the exact color of the hive entrances, so passing over one can't change how it looks.
const dotTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(26,23,18,1)');g.addColorStop(1,'rgba(26,23,18,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
// Pollen on a bee: a dusting over the lower half of the body, and a full basket on each back leg
const DUST=new T.MeshStandardMaterial({color:col('#FFE68A'),roughness:.9,transparent:true,emissive:col('#E8920C'),emissiveIntensity:.35}),dust=(()=>{
 const m=new T.Mesh(egg,M.body),ray=new T.Raycaster(),pos=[],nor=[],idx=[],one=new T.SphereGeometry(1,7,5),p=one.attributes.position,n=one.attributes.normal;m.updateMatrixWorld();
 for(let i=0;i<34;i++){const x=-1+1.75*((i*.618)%1),a=(i%2?1:-1)*(.25+1.25*((i*.377)%1)),r=.045+.035*((i*.71)%1),o=V(x,-Math.cos(a)*4,Math.sin(a)*4);ray.set(o,V(x,0,0).sub(o).normalize());const hit=ray.intersectObject(m)[0];if(!hit)continue;
  const b=pos.length/3;for(let j=0;j<p.count;j++){pos.push(hit.point.x+p.getX(j)*r,hit.point.y+p.getY(j)*r,hit.point.z+p.getZ(j)*r);nor.push(n.getX(j),n.getY(j),n.getZ(j))}for(const j of one.index.array)idx.push(j+b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g})();
const make=()=>{
 const ants=[],g=new T.Group(),body=new T.Group(),add=(geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);body.add(o);return o};g.add(body);
 add(egg,M.body);add(STING,M.dark,-BACK-.1,0,0).rotation.z=Math.PI/2;add(SMILE,M.smile);
 for(const s of[1,-1]){
  const p=onFace(.1,.43*s,-.03);add(SPH,M.eye,p.x,p.y,p.z).scale.set(.085,.165,.125);add(SPH,M.glint,p.x+.07,p.y+.07,p.z+.015).scale.setScalar(.036);
  const h=new T.Group(),k=new T.Mesh(ANT,M.dark),tip=new T.Mesh(SPH,M.dark);h.position.set(.62,.78,.24*s);k.position.set(-.62,-.78,-.24*s);k.scale.z=s;tip.position.set(.62,.56,.165*s);tip.scale.setScalar(.125);h.add(k,tip);body.add(h);ants.push(h);
  for(const x of[.5,-.05,-.6])add(SPH,M.dark,x,-.94+Math.abs(x)*.12,.36*s).scale.set(.1,.17,.1)}
 // each wing: hinge (flap) > sweep > petal (twist + bend); the two faint copies trail behind it as motion blur
 const wings=[];for(const s of[1,-1])for(const i of[0,1])for(const lag of i?[0]:[0,.28,.56]){
  const w=new T.Group(),t=new T.Group(),m=new T.Mesh(PET[i],wingMat(lag?0:.94));w.position.set(i?-.36:-.08,i?.88:.93,.13*s);w.scale.z=s;t.add(m);w.add(t);w.userData={s,i,lag,t,m};body.add(w);wings.push(w)}
 const load=[add(dust,DUST.clone()),add(SPH,DUST,-.6,-.86,.47),add(SPH,DUST,-.6,-.86,-.47)];for(const o of load)o.visible=false;
 return {g,body,wings,ants,load,pollen:0,shed:0,pow:1,beat:rnd(0,6),sq:0,sqv:0,crouch:0,h:1,ax:0};
};
/* --- wingbeat. pow is how hard the bee is working: 1 in flight, 0 at rest, above 1 while taking off --- */
const flutter=(b,t,dt,want)=>{
 b.pow+=(want-b.pow)*(1-Math.exp(-dt*(want>b.pow?9:4)));                       // quick to start, slower to settle
 const p=Math.min(1,b.pow),lazy=want===0?Math.max(0,Math.sin(t*.9+b.ph))**12:0;  // now and then a resting bee shuffles its wings
 b.beat+=dt*(4+18*Math.max(p*Math.max(1,b.pow),lazy*.45));
 for(const w of b.wings){const{s,i,lag,t:sw,m}=w.userData,a=b.beat-i*.45-lag,amp=.74*p+.16*lazy;
  const lift=.72*p+(1-p)*(1.02-.16*i)+amp*Math.sin(a);                           // up and down
  w.rotation.x=-s*lift;sw.rotation.y=-(.12+.22*i)*p-(1-p)*(.62+.2*i)+.16*p*Math.sin(a*2);  // folds back at rest; the double-speed sway draws a figure of eight
  m.rotation.z=.5*p*Math.cos(a);                                                 // leading edge dips on the way down, rises on the way up
  m.morphTargetInfluences[0]=-.85*p*Math.cos(a-.5);                              // the tip lags behind the root
  if(lag){m.material.opacity=p*(lag<.5?.16:.07);w.visible=p>.15}}
 // legs: a damped spring that gives on touchdown, folds before a jump and stretches after it. The feet stay where they are.
 b.sqv+=((-b.crouch-b.sq)*150-b.sqv*15)*dt;b.sq+=b.sqv*dt;
 const sy=1+b.sq+Math.sin(t*2.6+b.ph)*.012;b.body.scale.set(1-b.sq*.45,sy,1-b.sq*.45);b.body.position.y=-Math.sin(b.beat)*.05*p-(1-sy)*1.05*(1-p*.6);
 b.ants.forEach((h,i)=>{const w=t*1.1+b.ph+i*2.3;h.rotation.z=-.16*p*Math.min(1,b.pow)+.07*Math.sin(w)+.2*Math.max(0,Math.sin(w*1.7))**16;h.rotation.x=(i?-1:1)*.06*Math.sin(w*.8)});   // blown back in flight, twitching at rest
};

/* --- flight --- */
let W=1,H=1;const D=()=>H/2/Math.tan(35*Math.PI/360);
const field=cv.parentNode;let ox=0,oy=0;                                   // the section, and where its corner is in the window
const here=()=>{const r=cv.getBoundingClientRect();ox=r.left;oy=r.top};
const box=e=>{const r=e.getBoundingClientRect();return {left:r.left-ox,right:r.right-ox,top:r.top-oy,bottom:r.bottom-oy,width:r.width,height:r.height}};  // measured inside the section
const fit=()=>{W=field.clientWidth;H=field.clientHeight;here();rd.setPixelRatio(Math.min(devicePixelRatio||1,1.75));rd.setSize(W,H,false);cam.aspect=W/H;cam.position.z=D();cam.updateProjectionMatrix()};
const at=(x,y,z=0)=>{const k=(D()-z)/D();return V((x-W/2)*k,(H/2-y)*k,z)}; // section pixels to the scene, so a bee nearer the reader still lines up
const spots=()=>[...document.querySelectorAll(SPOTS)].map(e=>[e,box(e)]).filter(([e,r])=>r.width>20&&r.top>40&&r.top<H-60&&r.left<W-40&&r.right>40);
const bees=[];
const roam=b=>{b.on=null;b.door=false;let x,y,n=0;do{x=rnd(W*.04,W*.96);y=rnd(H*.05,H*.78)}while(n++<12&&quiet.some(r=>x>r.left-45&&x<r.right+45&&y>r.top-45&&y<r.bottom+45));b.goal=at(x,y,rnd(-150,200));b.till=rnd(4,9)};  // anywhere but over the text
// The hive entrances: the last shape in each hive drawing. Only measured, never changed.
const doors=()=>[...document.querySelectorAll('.hives svg')].map(e=>[...e.querySelectorAll('rect')].at(-1)).filter(e=>e.getBoundingClientRect().width);
const visit=b=>{const free=doors().filter(e=>e!==b.last&&!bees.some(o=>o.on===e));if(!free.length||bees.filter(o=>o.door).length>=(W<661?2:3))return false;
 const e=free[Math.floor(Math.random()*free.length)],r=box(e);b.on=b.last=e;b.door=true;b.u=.5;b.side=b.g.position.x<at(r.left+r.width/2,0).x?1:-1;b.till=30;return true};
const seek=b=>{b.door=false;if(!still&&(b.pollen||Math.random()<.35)&&visit(b))return;if(b.pollen){roam(b);b.till=rnd(2,4);return}   // with pollen on board the next stop is always a hive
 const s=spots().filter(([e,r])=>bees.filter(o=>o.on===e).length<(r.width>200?2:1));if(!s.length)return roam(b);const [e,r]=s[Math.floor(Math.random()*s.length)];b.on=e;b.u=Math.min(.86,Math.max(.14,(rnd(Math.max(r.left,20),Math.min(r.right,W-20))-r.left)/r.width));if(e.closest('.sunny'))b.u=rnd(.35,.65);const mate=bees.find(o=>o!==b&&o.on===e);if(mate&&r.width>200)b.u=mate.u>.5?rnd(.14,.3):rnd(.7,.86);b.side=b.g.position.x<at(r.left+r.width*b.u,0).x?1:-1;b.sit=0;b.till=30};
const perch=b=>{
 const e=b.on,r=box(e),x=r.left+r.width*b.u,y=b.door?r.bottom-r.height*.12:r.top+(e.closest('.hives')?r.width*.1:0);
 return {ok:r.width>0,p:at(x,y-b.size*b.k*1.08)}};
// Text in the section: bees passing over it are nudged to the nearest side.
let quiet=[],qt=-1;
const areas=t=>{here();if(t-qt>.12||t<qt){qt=t;quiet=[...field.querySelectorAll('.split>*')].map(box)}};
const mx=new T.Matrix4(),q=new T.Quaternion(),X=V(),Y=V(),Z=V();
const face=(b,f,up,k)=>{X.copy(f).normalize();Z.crossVectors(X,up).normalize();Y.crossVectors(Z,X);mx.makeBasis(X,Y,Z);q.setFromRotationMatrix(mx);b.g.quaternion.slerp(q,k)};
/* A bee is always doing one of four things:
   cruise  wander between points, or head for a spot just above and beside a chosen perch
   land    one smooth curve from wherever it is, at the speed it has, down to the perch
   rest    feet planted, wings folded, looking about; leaves when its time is up or the pointer comes close
   enter   on a hive's doorstep: fold the wings, turn round and walk in, getting smaller with depth until the dark hides it
   inside  out of sight for a few seconds
   exit    look out of the entrance, step onto the doorstep, then leave
   leave   crouch while the wings spin up, then a short jump upwards
   The perch is measured every frame, so a landing or resting bee follows a flower that sways. */
const damp=(k,dt)=>1-Math.exp(-k*dt);
let ptr=null;const seePtr=e=>{ptr={x:e.clientX,y:e.clientY}};
addEventListener('pointermove',e=>e.pointerType==='mouse'&&seePtr(e),{passive:true});addEventListener('pointerdown',seePtr,{passive:true});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr=null},{passive:true});addEventListener('pointercancel',()=>ptr=null);document.documentElement.addEventListener('pointerleave',()=>ptr=null);
const toPtr=p=>ptr?Math.hypot(p.x+W/2+ox-ptr.x,H/2-p.y+oy-ptr.y):1e9;
const off=V(),end=V();
const door=b=>box(b.on).height*.36;   // from the floor of the entrance to its middle
const step=(b,t,dt)=>{
 let work=1,high=1;b.till-=dt;
 const s=b.on?perch(b):null;
 if(b.on&&!s.ok){b.k=1;b.g.visible=true;if(b.st!=='cruise')b.v.set(b.dir*20,40,0);b.crouch=0;b.st='cruise';roam(b)}

 if(b.st==='land'){
  b.u1=Math.min(1,b.u1+dt/b.T);const u=b.u1,u2=u*u,u3=u2*u;
  off.copy(b.p0).multiplyScalar(2*u3-3*u2+1).addScaledVector(b.v0,(u3-2*u2+u)*b.T).addScaledVector(end.set(b.dir*7,-15,0),(u3-u2)*b.T);
  if(off.y<0)off.y=0;X.copy(b.g.position);b.g.position.copy(s.p).add(off);if(dt)b.v.copy(b.g.position).sub(X).divideScalar(dt);
  work=1-.45*u2;high=1-u2;
  face(b,V(b.dir,(1-u)*Math.max(-60,Math.min(60,b.v.y))*.004+.22*Math.sin(Math.PI*u),.6+.2*u),V(0,1,.15),damp(4,dt));                    // nose up a little, like braking
  if(u>=1){b.st=b.door?'enter':'rest';b.go=0;b.sit=rnd(5,12);b.rested=0;b.v.set(0,0,0);b.sqv=-1.5}
 }else if(b.st==='rest'){
  if(b.on.closest('.sunny'))Sunny.rest(b.on);
  b.g.position.copy(s.p);b.sit-=dt;b.rested+=dt;work=0;high=0;
  const glance=Math.sin(t*.37+b.ph)*Math.sin(t*.9+b.ph*2);face(b,V(b.dir,0,.8+.55*glance),V(0,1,.12),damp(3,dt));
  const near=b.rested>.8&&toPtr(b.g.position)<70+b.size;
  if(b.sit<=0||near){b.st='leave';b.left=near?.2:.34;if(near)b.dir=b.g.position.x+W/2+ox<ptr.x?-1:1;b.fled=near}
 }else if(b.st==='enter'){
  b.go+=dt;const u=Math.max(0,Math.min(1,(b.go-.45)/1.15)),e=u*u*(3-2*u);work=0;high=0;b.k=1-.95*e;
  b.g.position.copy(perch(b).p);b.g.position.x+=Math.sin(b.go*15)*1.3*b.k*Math.min(1,u*6);b.g.position.y+=door(b)*e;                                    // a small waddle
  face(b,V(b.dir*.3*(1-u),.02,-1),V(Math.sin(b.go*15)*.08*Math.min(1,u*6),1,.1),damp(5.5,dt));
  if(u>=1){b.st='inside';b.g.visible=false;b.sit=rnd(3,8)}
 }else if(b.st==='inside'){
  work=0;high=0;b.g.position.copy(s.p);b.g.position.y+=door(b);b.sit-=dt;if(b.sit<=0){b.st='exit';b.go=0;b.k=.05;b.g.visible=true;b.dir=Math.random()<.5?-1:1;face(b,V(0,0,1),V(0,1,.1),1)}
 }else if(b.st==='exit'){
  b.go+=dt;const c=(a,z)=>{const u=Math.max(0,Math.min(1,(b.go-a)/(z-a)));return u*u*(3-2*u)},out=c(1.25,2.15);work=0;high=0;
  b.k=.05+.27*c(0,.45)+.68*out;b.g.position.copy(perch(b).p);b.g.position.y+=door(b)*(1-c(0,.45));b.g.position.x+=Math.sin(b.go*15)*1.2*b.k*Math.min(1,out*6)*(1-out);
  face(b,V(Math.sin((b.go-.4)*7)*.75*c(.35,.5)*(1-c(1.1,1.3))+b.dir*.5*out,0,1),V(0,1,.1),damp(9,dt));                                                  // looks left and right first
  if(b.go>2.4){b.k=1;b.st='leave';b.left=.34;b.fled=false}
 }else if(b.st==='leave'){
  b.g.position.copy(s.p);b.left-=dt;b.crouch=.13;work=1.2;high=0;face(b,V(b.dir,.12,.7),V(0,1,.12),damp(9,dt));
  if(b.left<=0){b.crouch=0;b.sqv=1.6;b.v.set(b.dir*(b.fled?48:20),b.fled?78:62,14);b.st='cruise';if(!b.pollen||!visit(b)){roam(b);b.till=b.pollen?rnd(2,4):Math.max(b.till,6)}b.rise=.9;if(b.pollen)sprinkle(b,16,30,.8);
   if(!b.on&&b.fled&&ptr&&toPtr(b.goal)<200)b.goal.x+=b.dir*220}
 }else{
  if(b.on){
   const gap=X.copy(b.g.position).sub(s.p),far=gap.length();b.goal.copy(s.p);b.goal.x-=b.side*62;b.goal.y+=44;
   if(toPtr(s.p)<120)roam(b);
   else if(gap.y>4&&(far<95||b.goal.distanceTo(b.g.position)<30)){
    b.st='land';b.u1=0;b.p0=gap.clone();b.v0=b.v.clone();b.T=Math.min(2.6,Math.max(1.3,far/48));b.dir=Math.abs(gap.x)>14?-Math.sign(gap.x):b.dir;return step(b,t,0)}
  }
  if(b.till<0)!b.on&&(b.pollen||Math.random()<.8)?seek(b):roam(b);
  const d=X.copy(b.goal).sub(b.g.position),dist=d.length(),sp=Math.min(125,22+dist*.55);d.multiplyScalar(sp/Math.max(1,dist));
  const w=Math.min(1,dist/160),a=t+b.ph;d.x+=Math.sin(a*.9)*26*w;d.y+=(Math.sin(a*1.5)+Math.sin(a*.8))*18*w;d.z+=Math.sin(a*.6)*30*w;
  if(b.rise>0){b.rise-=dt;d.y+=75*b.rise}
  const k=D()/(D()-b.g.position.z),px=b.g.position.x*k+W/2,py=H/2-b.g.position.y*k,pad=b.size*1.7;
  for(const r of quiet){const l=px-r.left+pad,rr=r.right+pad-px,u=py-r.top+pad,dn=r.bottom+pad-py,m=Math.min(l,rr,u,dn);if(m>0){const f=b.on?50:165;if(m===l)d.x-=f;else if(m===rr)d.x+=f;else if(m===u)d.y+=f;else d.y-=f}}
  for(const o of bees)if(o!==b&&o.st!=='inside'){Y.copy(b.g.position).sub(o.g.position).setZ(0);const g=Y.length();if(g<110&&g>0)d.addScaledVector(Y,(110-g)*1.1/g)}
  const vx=b.v.x;b.v.lerp(d,damp(1.7,dt)).clampLength(0,140);b.g.position.addScaledVector(b.v,dt);
  if(dt)b.ax+=((b.v.x-vx)/dt-b.ax)*damp(4,dt);                                                                  // how hard it is turning: it banks into that
  if(Math.abs(b.v.x)>12)b.dir=Math.sign(b.v.x);const go=Math.max(40,Math.abs(b.v.x)),lean=Math.max(-.42,Math.min(.42,b.v.x*.0013+b.ax*.0035));
  face(b,V(b.dir*go,b.v.y*.4,go*.6),V(lean,1,.16),damp(3,dt));                                                  // always partly turned to the reader, so the face shows
  work=b.v.y>45?1.2:1;
 }
 flutter(b,t,dt,work);dusty(b,dt);
 b.g.scale.setScalar(b.size*b.k);b.dim+=((b.door&&b.st!=='cruise'?0:1)-b.dim)*damp(9,dt);                  // no shadow at an entrance, it would lighten the dark opening
 b.h+=(high-b.h)*damp(5,dt);b.sh.position.copy(b.g.position).add(V(10*b.h,-b.size*(1.08+1.02*b.h),-30));b.sh.material.opacity=(.3-.14*b.h)*b.dim;   // the shadow meets the feet at touchdown
};
/* --- pollen: a bee picks it up on a sunflower, sheds a little of it on the way, and leaves the rest in a hive --- */
const GRAINS=400,grain={p:new Float32Array(GRAINS*3),a:new Float32Array(GRAINS*2),v:new Float32Array(GRAINS*3),life:new Float32Array(GRAINS),full:new Float32Array(GRAINS).fill(1),size:new Float32Array(GRAINS),next:0};
const cloud=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(grain.p,3));g.setAttribute('look',new T.BufferAttribute(grain.a,2));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{dist:{value:1},dpr:{value:1}},
  vertexShader:'attribute vec2 look;uniform float dist,dpr;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=look.y;gl_PointSize=look.x*dpr*dist/-p.z;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying float a;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.,edge=1.-smoothstep(.78,1.,r);if(edge*a<.01)discard;vec3 c=mix(vec3(1.,.8,.22),vec3(.8,.42,.01),smoothstep(.25,.95,length(q-vec2(-.1,-.12))*2.));gl_FragColor=vec4(c,edge*a);}'});
 const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=2;scene.add(o);return o})();
const sprinkle=(b,n,up,wide,low=-.8)=>{for(let k=0;k<n;k++){const i=grain.next++%GRAINS,j=i*3,s=b.size*b.k,a=rnd(0,6.28),r=Math.sqrt(Math.random())*s*wide;
 grain.p[j]=b.g.position.x+Math.cos(a)*r-b.dir*s*.25;grain.p[j+1]=b.g.position.y+s*low+rnd(-.1,.25)*s;grain.p[j+2]=b.g.position.z+Math.sin(a)*r;
 grain.v[j]=Math.cos(a)*up*rnd(.3,.9)+b.v.x*.3;grain.v[j+1]=up*rnd(.3,1)+b.v.y*.2;grain.v[j+2]=Math.sin(a)*up*.5;grain.life[i]=grain.full[i]=rnd(1.1,2.1);grain.size[i]=rnd(.24,.44)*b.size+1}};
const drift=(t,dt)=>{for(let i=0;i<GRAINS;i++){if(grain.life[i]<=0){grain.a[i*2+1]=0;continue}
  const j=i*3,u=1-(grain.life[i]-=dt)/grain.full[i],slow=damp(1.5,dt);grain.v[j]+=(5*Math.sin(t*1.3+i)-grain.v[j])*slow;grain.v[j+1]+=(-24-grain.v[j+1])*slow;grain.v[j+2]-=grain.v[j+2]*slow;
  for(let k=0;k<3;k++)grain.p[j+k]+=grain.v[j+k]*dt;grain.a[i*2]=grain.size[i];grain.a[i*2+1]=Math.min(1,u*9)*Math.min(1,(1-u)*2.2)}
 cloud.geometry.attributes.position.needsUpdate=cloud.geometry.attributes.look.needsUpdate=true;cloud.material.uniforms.dist.value=D();cloud.material.uniforms.dpr.value=rd.getPixelRatio()};
const dusty=(b,dt)=>{
 const flower=b.st==='rest'&&b.on.closest('.sunny');
 if(flower){if(!b.pollen)sprinkle(b,24,46,.95);b.pollen=Math.min(1,Math.max(.3,b.pollen)+dt*.35);b.shed+=dt*5}                          // touchdown shakes the flower, then it gathers more
 else if(b.st==='inside')b.pollen=0;                                                                                                     // delivered: it comes out clean
 else if(b.pollen&&(b.st==='cruise'||b.st==='land'&&!(b.door&&b.u1>.45)))b.shed+=dt*(8+12*b.pollen);                                       // sheds in flight, but not in front of an entrance
 if(b.pollen)for(;b.shed>=1;b.shed--)sprinkle(b,1,flower?26:7,flower?.95:.5);else b.shed=0;
 const [d,...legs]=b.load;d.visible=legs[0].visible=legs[1].visible=b.pollen>0;d.material.opacity=Math.min(1,b.pollen*1.3);for(const o of legs)o.scale.set(.25,.3,.21).multiplyScalar(b.pollen)};
/* --- two bees that belong to the "Scan the hive" section: they cross above the hives on fixed paths and scroll with the page --- */
const yard=document.querySelector('.yard'),guests=[];
const track=(d,secs,from,size)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return {p,len:p.getTotalLength(),secs,from,size}};
const TRACKS=[track('M-120 90 C 80 -60 220 80 330 20 S 520 -50 600 50 S 800 90 1120 -30',32,.3,17),track('M1120 80 C 900 -40 760 90 640 30 S 420 -20 300 70 S 60 20 -120 -10',44,.45,13)];
const cross=(t,dt)=>{
 const r=box(yard);
 for(const b of guests){
  const k=b.tr,u=(k.from+t/k.secs)%1,a=k.p.getPointAtLength(u*k.len),n=k.p.getPointAtLength(Math.min(k.len,u*k.len+6)),sx=r.width/1000,tx=(n.x-a.x)*sx,ty=a.y-n.y,m=Math.hypot(tx,ty)||1;
  b.g.position.copy(at(r.left+a.x*sx,r.top+30+a.y+Math.sin(t*1.4+b.ph)*4));
  face(b,V(tx/m,ty/m*.45,.6),V(tx/m*.12,1,.16),1);
  flutter(b,t,dt,1);
  b.sh.position.copy(b.g.position).add(V(8,-b.size*2.1,-30));b.sh.material.opacity=.16}
};
const start=()=>{
 fit();areas(0);for(const tr of TRACKS){const b=make();b.tr=tr;b.size=tr.size*(W<661?.72:1.1);b.ph=tr.from*9;b.g.scale.setScalar(b.size);b.sh=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));b.sh.scale.set(b.size*3,b.size*.75,1);scene.add(b.g,b.sh);guests.push(b)}
const n=(W<661?3:5)+(still?0:1);   // one more than you see flying: it starts inside a hive
 for(let i=0;i<n;i++){const b=make();b.size=(W<661?11:16)*[1.25,1,.85,1.1,.75,.95][i];b.g.scale.setScalar(b.size);b.v=V();b.goal=V();b.ph=i*2.4;b.dir=i%2?-1:1;b.sit=0;b.st='cruise';b.k=b.dim=1;b.door=false;
  b.sh=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,opacity:0,depthWrite:false}));b.sh.scale.set(b.size*3,b.size*.75,1);b.till=0;b.g.position.copy(at(i%2?W+60:W*.5+i*W*.12,i%2?H*(.3+.12*i):-60,0));scene.add(b.g,b.sh);bees.push(b);i<2?seek(b):roam(b);if(i===n-1&&!still&&visit(b)){b.st='inside';b.k=.05;b.g.visible=false;b.sit=12}}
 if(still){areas(0);const set=()=>{for(const b of bees){b.on=null;b.pollen=0;seek(b);if(b.on){b.st='rest';b.rested=0;b.pow=0;b.h=0;ptr=null;b.g.position.copy(perch(b).p);for(let k=0;k<30;k++)face(b,V(b.dir,0,.8),V(0,1,.12),.5);b.sit=99;b.pollen=b.on.closest('.sunny')?1:0;step(b,0,0)}else b.g.position.set(1e4,0,0)}cross(0,0);rd.render(scene,cam)};set();new ResizeObserver(()=>{fit();areas(0);set()}).observe(field);return}
 for(let i=0;i<220;i++){areas(i*.05);for(const b of bees)step(b,i*.05,.05)}   // already spread out when the reader gets here
 let last=0,slow=0,seen=false;new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(field);
 const loop=ms=>{if(!seen){last=0;requestAnimationFrame(loop);return}if(!last)last=ms/1000;const t=ms/1000,gap=t-last,dt=Math.min(.05,gap);last=t;
  if(slow<90&&gap<.3){slow=Math.max(0,slow+(gap>.024?1:-1));if(slow===90)rd.setPixelRatio(1),rd.setSize(W,H,false)}   // a device that can't keep up gets fewer pixels, once
  areas(t);for(const b of bees)step(b,t,dt);cross(t,dt);drift(t,dt);rd.render(scene,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop);new ResizeObserver(()=>{if(field.clientWidth!==W||field.clientHeight!==H)fit()}).observe(field);
};
start();
}
}
