/* Sunflowers behind the hives. Each one is a springy stem that the wind bends: the head swings after the stem, the leaves
   and petals after the head. A brush with the mouse pushes them, and a bee that lands on one makes it dip. */
{
const yard=document.querySelector('.yard'),hives=document.querySelector('#hives'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#1A1712',LEAF='#4A8C55',NS='http://www.w3.org/2000/svg';
const petals=(n,L,w,c,o=0)=>Array.from({length:n},(_,i)=>`<path d="M0 0C${-w} ${-L*.35} ${-w} ${-L} 0 ${-L}S${w} ${-L*.35} 0 0" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="rotate(${i*360/n+o})"/>`).join('');
const FLOWER=`<g data-p="back">${petals(12,36,11,'#E59312',15)}</g><g data-p="front">${petals(12,33,10,'#F2B100')}</g><circle r="15" fill="#6B4400" stroke="${INK}" stroke-width="3"/><path d="M-7 -6a9 9 0 0 1 9 -4" stroke="#E59312" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const leaf=d=>`<path data-p="leaf" d="M0 0q${20*d} -24 ${36*d} -14q${-10*d} 20 ${-36*d} 14Z" fill="${LEAF}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','sunny');svg.setAttribute('aria-hidden','true');yard.prepend(svg);
let all=[],wide=0;

const plant=()=>{
 const Y=yard.getBoundingClientRect(),hv=[...hives.children].map(e=>e.getBoundingClientRect()).filter(r=>r.width);if(!hv.length||Y.width===wide)return;
 wide=Y.width;const s=Math.max(.62,hv[0].width/230),w=hv[0].width,x=hv.map(r=>r.left-Y.left),gap=x.length>1?x[1]-x[0]-w:40,ground=Y.height-44-28*s,list=[];
 [x[0]-gap/2,...x.map(a=>a+w+gap/2)].forEach((a,i)=>list.push([a-4*s,i%2?250:230,1.08,i%2?-8:8]));               // tall ones in the gaps
 x.forEach((a,i)=>i!==1&&list.push([a+w*(i?.5:.42),210+i%3*8,.84,i%2?8:-8]));                                      // small ones looking over the lids, except behind the tall hive
 for(let a=x[0]-gap/2-150*s,i=0;a>-40;a-=130*s,i++){list.push([a,i%2?236:204,i%2?1.04:.88,i%2?7:-7]);list.push([Y.width-a,i%2?212:240,i%2?.88:1.04,i%2?-7:7])}  // wide windows: fill the sides
 svg.innerHTML=list.map(()=>`<g><path data-p="edge" stroke="${INK}" stroke-width="9.5"/><path data-p="stem" stroke="${LEAF}" stroke-width="4.5"/>${leaf(1)}${leaf(-1)}<g data-p="head">${FLOWER}</g><rect class="seat" data-p="seat" width="40" height="20" fill="none"/></g>`).join('');
 all=[...svg.children].map((g,i)=>{const [X,h,z,lean]=list[i],p={};g.querySelectorAll('[data-p]').forEach(e=>(p[e.dataset.p]??=[]).push(e));g.setAttribute('transform',`translate(${X.toFixed(1)} ${ground.toFixed(1)}) scale(${s.toFixed(3)})`);
  return {X,Y:ground-h*s,s,h,z,lean,p,w:2.5+(i*37%10)/14,ph:i*2.1,b:lean,v:0,a:0,av:0,d:0,dv:0,load:0}});
 all.forEach(f=>draw(f,0));
};
const draw=(f,t)=>{
 const {h,b,p}=f,top=-h+b*b*.6/h+f.d,c1=-h*.42,c2x=b*.35,c2y=top*.72;                                             // bending lowers the head, so the stem keeps its length
 const d=`M0 0C0 ${c1.toFixed(1)} ${c2x.toFixed(2)} ${c2y.toFixed(1)} ${b.toFixed(2)} ${top.toFixed(2)}`;p.edge[0].setAttribute('d',d);p.stem[0].setAttribute('d',d);
 p.leaf.forEach((e,i)=>{const u=i?.36:.24,m=1-u,x=3*m*u*u*c2x+u*u*u*b,y=3*m*m*u*c1+3*m*u*u*c2y+u*u*u*top;e.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(f.v*.1*(i?-1:1)+Math.sin(t*2.3+f.ph+i*2)*3.5+b*.15).toFixed(2)})`)});
 const turn=Math.atan2(b-c2x,c2y-top)*57.3*.8+f.a;
 p.head[0].setAttribute('transform',`translate(${b.toFixed(2)} ${top.toFixed(2)}) rotate(${turn.toFixed(2)}) scale(${f.z})`);
 p.back[0].setAttribute('transform',`rotate(${(-f.a*.55+Math.sin(t*1.7+f.ph)*1.2).toFixed(2)})`);p.front[0].setAttribute('transform',`rotate(${(f.a*.3).toFixed(2)})`);
 p.seat[0].setAttribute('x',(b-20).toFixed(2));p.seat[0].setAttribute('y',(top-32*f.z).toFixed(2));                  // where a bee puts its feet: moves with the head but never tilts
};
// Wind: a steady light breeze, and a gust that rolls across the section from left to right every ten seconds or so.
const wind=(x,t)=>4*Math.sin(t*.9-x*.004)+3*Math.sin(t*1.7-x*.007+1)+26*Math.max(0,Math.sin(t*.62-x*.0016))**8;
const blow=(t,dt)=>{for(const f of all){
 f.v+=((f.lean+wind(f.X,t)-f.b)*f.w*f.w-f.v*f.w*.42)*dt;f.b=Math.max(-60,Math.min(60,f.b+f.v*dt));                   // the stem
 f.av+=((-f.v*.16-f.a)*42-f.av*4)*dt;f.a+=f.av*dt;                                                                 // the head follows late and nods
 f.dv+=((f.load?7:0)-f.d)*60*dt-f.dv*6*dt;f.d+=f.dv*dt;f.load=0;draw(f,t)}};
plant();new ResizeObserver(plant).observe(yard);
// bees.js asks for this: the weight of a bee sitting on a seat
window.Sunny={rest:e=>{const f=all.find(f=>f.p.seat[0]===e);if(f)f.load=1}};
if(!calm){
 let seen=false,last=0,clock=0;new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(yard);
 const loop=ms=>{const dt=Math.min(.04,(ms-last)/1000);last=ms;if(seen)blow(clock+=dt,dt);requestAnimationFrame(loop)};requestAnimationFrame(loop);
 let px=null;yard.parentNode.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=yard.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(px!==null)for(const f of all)if(Math.hypot(x-f.X-f.b*f.s,y-f.Y)<62*f.s)f.v=Math.max(-110,Math.min(110,f.v+Math.max(-14,Math.min(14,x-px))*2.2));px=x},{passive:true});
 yard.parentNode.addEventListener('pointerleave',()=>px=null);
}
}
