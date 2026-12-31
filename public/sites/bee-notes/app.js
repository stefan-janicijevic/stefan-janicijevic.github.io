{
const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const HEX='50,1.5 98.5,27.6 98.5,80.4 50,106.5 1.5,80.4 1.5,27.6'; // the app's cell: 100 wide, 108 tall
const QR='M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM12 0h1v1h-1zM14 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM21 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM11 2h1v1h-1zM13 2h1v1h-1zM15 2h1v1h-1zM16 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM11 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM21 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM15 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM8 7h1v1h-1zM9 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM15 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM19 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM1 11h1v1h-1zM5 11h1v1h-1zM7 11h1v1h-1zM8 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM17 11h1v1h-1zM18 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM1 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM18 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM24 12h1v1h-1zM0 13h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM20 13h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM2 15h1v1h-1zM4 15h1v1h-1zM7 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM22 15h1v1h-1zM23 15h1v1h-1zM24 15h1v1h-1zM0 16h1v1h-1zM1 16h1v1h-1zM3 16h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM24 16h1v1h-1zM8 17h1v1h-1zM12 17h1v1h-1zM15 17h1v1h-1zM16 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM0 18h1v1h-1zM1 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM16 19h1v1h-1zM20 19h1v1h-1zM22 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h1v1h-1zM3 21h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM9 21h1v1h-1zM13 21h1v1h-1zM14 21h1v1h-1zM15 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM10 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM23 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM0 24h1v1h-1zM1 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1z';
const PAINT={white:'#FFFFFF',yellow:'#EFC53F',blue:'#3E6FA8',green:'#4C8A55',red:'#B23A2E',brown:'#7B5434',grey:'#9A9890',naturalWood:'#D8B47E'};
const PNAME={white:'White',yellow:'Yellow',blue:'Blue',green:'Green',red:'Red',brown:'Brown',grey:'Gray',naturalWood:'Natural wood'};
const QUEEN={Yellow:'#FFD400',Red:'#E02B20',Blue:'#2F7DE1',White:'#FFFFFF'};
const WORD=['','Very low','Low','Medium','High','Very high'];
const SAY={Honey:['','No stores. Feed now.','A little at the frame edges.','Some full frames of stores.','Plenty of stores for now.','Full. Add a super or harvest.'],
Pollen:['','No pollen seen.','A few cells here and there.','Pollen around the brood.','A clear band of pollen.','Pollen on many frames.'],
Brood:['','No eggs or brood seen.','Small patches of brood.','Brood on a few frames.','Brood on most brood frames.','Brood nest full. Check space.']};
const METRICS=Object.keys(SAY);
const I={share:'M12 15V3M8 6.5 12 3l4 3.5M7 10H5v11h14V10h-2',cog:'M9.9 5.3L10.2 2.7L13.8 2.7L14.1 5.3L15.3 5.8L17.3 4.1L19.9 6.7L18.2 8.7L18.7 9.9L21.3 10.2L21.3 13.8L18.7 14.1L18.2 15.3L19.9 17.3L17.3 19.9L15.3 18.2L14.1 18.7L13.8 21.3L10.2 21.3L9.9 18.7L8.7 18.2L6.7 19.9L4.1 17.3L5.8 15.3L5.3 14.1L2.7 13.8L2.7 10.2L5.3 9.9L5.8 8.7L4.1 6.7L6.7 4.1L8.7 5.8ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',tune:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',find:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21',back:'M20 12H4M11 5l-7 7 7 7',go:'M9 5l7 7-7 7',plus:'M12 4v16M4 12h16',scan:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',more:'M5 12h.01M12 12h.01M19 12h.01',bug:'M12 7c-3 0-4.500 2.500-4.500 6s1.500 7 4.500 7 4.500-3.500 4.500-7-1.500-6-4.500-6ZM12 7v13M9 7l-1.500-3M15 7l1.500-3M7.500 13H3M21 13h-4.500M8 17l-4 3M16 17l4 3M8 9.500 4 7M16 9.500 20 7'};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='more'?3.5:1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const hive=(c,q,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 44 44" aria-hidden="true" stroke="#1A1712" stroke-width="2"><rect x="5" y="12" width="30" height="27" rx="3" fill="${PAINT[c]}"/><rect x="2" y="5" width="36" height="8" rx="2" fill="${PAINT[c]}"/><rect x="12" y="32" width="10" height="3" rx="1.500" fill="#1A1712" stroke="none"/>${q?`<circle cx="35" cy="35" r="8.500" fill="#fff" stroke="none"/><circle cx="35" cy="35" r="6.500" fill="${QUEEN[q]}"/>`:''}</svg>`;
const gauge=v=>`<div class="gauge" aria-hidden="true">${[1,2,3,4,5].map(i=>`<svg width="13" height="14" viewBox="0 0 100 108"><polygon points="50,7 93,30 93,78 50,101 7,78 7,30" fill="${i<=v?'#F2B100':'#fff'}" stroke="#8F8676" stroke-width="12"/></svg>`).join('')}</div>`;

/* ---------- phone demo ---------- */
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d}, dm=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const hives=[
 {n:'Hive 3',f:10,m:'Langstroth (LR)',l:'Back field',c:'yellow',q:'Blue',v:[{d:day(9),l:[3,4,4],s:1}],mite:null},
 {n:'Hive 2',f:12,m:'Dadant-Blatt (DB)',l:'Orchard',c:'white',q:'Red',treat:1,v:[{d:day(12),l:[2,3,3],s:1}],mite:{r:2,d:day(12)}},
 {n:'Hive 1',f:10,m:'Langstroth (LR)',l:'Orchard',c:'blue',q:'Yellow',v:[{d:day(14),l:[3,4,3],s:1},{d:day(35),l:[2,3,4],s:1}],mite:{r:1.7,d:day(35)}}];
const LIMIT=3;
let at='list', h=hives[2], form, mites, add, timer, toastT;
const sb='<div class="sb"><span>9:41</span><span></span></div>';
const no=(cls,icon,name)=>`<button class="${cls}" data-a="no" aria-label="${name}">${ic(icon)}</button>`;
const head=(t,extra='')=>`<div class="hd"><button class="ib" data-a="back" aria-label="Back">${ic('back')}</button><h4>${t}</h4>${extra}</div>`;
const rate=r=>r.toFixed(1);
const PAGES={
 list:()=>`${sb}<div class="hd"><h4><small>Hives: ${hives.length}</small>My hives</h4>${no('ib','share','Export')}${no('ib','cog','Settings')}</div>
  <div class="hd" style="padding-top:0">${`<button class="srch" data-a="no">${ic('find')}Name or registration no.</button>`}${no('ib','tune','Filters')}</div>
  <div class="bd">${hives.map((x,i)=>`<button class="cd hv ${x===hives.at(-1)?'hint':''}" data-a="hive" data-i="${i}">${hive(x.c,x.q,50)}<div><b>${esc(x.n)}</b><span>${x.f}-frame · ${x.m}</span>${x.l?`<span>${x.l}</span>`:''}${x.mite&&x.mite.r>=LIMIT?`<span class="tag m">MITES ${rate(x.mite.r)}</span>`:''}${x.treat?'<span class="tag">TREATING</span>':''}</div>${ic('go',20)}</button>`).join('')}</div>
  <div class="dock"><button class="b" data-a="scan">${ic('scan')}Scan</button><button class="b h" data-a="add">${ic('plus')}Add hive</button></div>`,
 hive:()=>{const v=h.v[0],p=h.v[1],m=h.mite;return `${sb}${head('Hive details',no('ib','more','More actions'))}<div class="bd">
  <div><div class="big">${esc(h.n)}</div><div style="margin:6px 0"><span class="pill">${hive(h.c,'',20)}Hive: ${PNAME[h.c]}</span>${h.q?`<span class="pill"><i class="dot" style="background:${QUEEN[h.q]}"></i>Queen: ${h.q}</span>`:''}</div><span class="mut">${h.f}-frame · ${h.m}</span></div>
  ${v?`<div class="cd"><div class="rowb"><span class="lab">Last inspection</span><span class="mut">${dm(v.d)}</span></div><div class="three" style="margin-top:8px">${METRICS.map((k,i)=>{const c=p?v.l[i]-p.l[i]:null;return `<div><small>${k}</small><b>${v.l[i]} · ${WORD[v.l[i]]}</b>${gauge(v.l[i])}<small>${c===null?'':c>0?'▲ '+c:c<0?'▼ '+-c:'= Same'}</small></div>`}).join('')}</div><span class="lab" style="margin-top:6px">${v.s?'Queen seen':'Queen not seen'}</span></div>`:'<div class="cd mut">No inspections yet</div>'}
  <div class="cd"><div class="rowb"><span class="lab">Varroa</span><span class="mut">Limit ${LIMIT} per 100 bees</span></div>${m?`<div><span class="big">${rate(m.r)}</span> <b>per 100 bees</b></div><span class="mut">${m.r>LIMIT?`<b style="color:#1A1712">Over your limit of ${LIMIT}</b> · `:m.r===LIMIT?`<b style="color:#1A1712">At your limit of ${LIMIT}</b> · `:''}Alcohol wash · ${dm(m.d)}</span>`:'<div class="mut">No counts yet</div>'}<button class="b" data-a="mites" style="width:100%;min-height:56px;margin-top:10px">${ic('bug')}Count mites</button></div></div>
  <div class="dock"><button class="b h hint" data-a="inspect">${ic('plus')}Start inspection</button></div>`},
 inspect:()=>`${sb}${head('New inspection')}<div class="bd">${METRICS.map((k,m)=>`<div><span class="lab">${k}</span><div class="strip" role="radiogroup" aria-label="${k}">${[1,2,3,4,5].map(i=>`<button role="radio" aria-checked="${form.l[m]===i}" data-a="lvl" data-m="${m}" data-i="${i}" aria-label="${k} ${i}, ${WORD[i]}"><svg viewBox="0 0 100 108"><polygon points="${HEX}" fill="${i<=form.l[m]?'#F2B100':'#fff'}" stroke="${form.l[m]===i?'#6B4400':'#8F8676'}" stroke-width="${form.l[m]===i?3.5:2.5}"/></svg><em>${i}</em></button>`).join('')}</div><span class="mut">${form.l[m]?`<b style="color:#1A1712">${form.l[m]} · ${WORD[form.l[m]]}</b> ${SAY[k][form.l[m]]}`:'Not recorded yet · tap a cell'}</span></div>`).join('')}
  <div><span class="lab" style="margin-bottom:6px">Queen</span><div class="two"><button data-a="seen" data-i="1" aria-pressed="${form.s===1}">Seen</button><button data-a="seen" data-i="0" aria-pressed="${form.s===0}">Not seen</button></div></div></div>
  <div class="dock"><button class="b k" data-a="saveI">Save inspection</button></div>`,
 mites:()=>{const r=Math.round(mites.c*1000/mites.b)/10;const row=(k,l,u,note)=>`<div><div class="rowb"><span class="lab">${l}</span><span class="mut">${note}</span></div><div class="num"><button class="ib" data-a="step" data-k="${k}" data-i="${-u}" aria-label="Fewer: ${l}">−</button><span>${mites[k]}</span><button class="ib" data-a="step" data-k="${k}" data-i="${u}" aria-label="More: ${l}">+</button></div></div>`;
  return `${sb}${head('Count mites')}<div class="bd" style="gap:26px"><span class="mut">${esc(h.n)} · Alcohol wash · Today, ${dm(new Date())}</span>${row('c','Mites counted',1,'')}${row('b','Bees in the sample',50,'300 is about ½ cup')}<div class="res ${r>=LIMIT?'o':''}" aria-live="polite"><b>${rate(r)}</b> <strong>per 100 bees</strong><br><strong>${r>LIMIT?`Over your limit of ${LIMIT}`:r===LIMIT?`At your limit of ${LIMIT}`:`Below your limit of ${LIMIT}`}</strong></div></div><div class="dock"><button class="b k" data-a="saveM">Save count</button></div>`},
 add:()=>`${sb}${head('New hive')}<div class="bd" style="gap:22px"><label class="lab">Name / track number<input class="inp" id="hiveName" maxlength="24" value="${esc(add.n)}" autocomplete="off"></label><div><span class="lab">Hive color</span><div class="sw">${Object.keys(PAINT).map(c=>`<button data-a="paint" data-c="${c}" aria-pressed="${add.c===c}">${hive(c,'',34)}${PNAME[c]}</button>`).join('')}</div></div></div><div class="dock"><button class="b k" data-a="saveH">Save hive</button></div>`,
 scan:()=>`${sb}${head('Scan hive label')}<div class="view"><div class="lbl"><svg viewBox="0 0 25 25" shape-rendering="crispEdges" aria-hidden="true"><path d="${QR}"/></svg>Hive 1</div><span style="margin-top:20px">Reading the label…</span></div>`
};
const STEPS=[['Open a hive','hive'],['Log an inspection','inspect'],['Count mites','mites'],['Scan a label','scan']];
const steps=()=>$('#steps').innerHTML=STEPS.map(([t,p])=>`<button data-go="${p}" aria-pressed="${p===at}">${t}</button>`).join('');
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2200)};
const show=(p,how='')=>{
 clearTimeout(timer);const y=how==='still'?$('#app .bd')?.scrollTop:0;
 at=p;$('#app').innerHTML=`<div class="pg ${how} ${p==='scan'?'cam':''}">${PAGES[p]()}</div>`;
 if(y)$('#app .bd').scrollTop=y;steps();
 if(p==='scan')timer=setTimeout(()=>{h=hives.at(-1);show('hive')},2000);
};
const open=p=>{if(p==='inspect')form={l:[0,0,0],s:1};if(p==='mites')mites={c:12,b:300};if(p==='add')add={n:'Hive '+(hives.length+1),c:'green'};show(p)};
$('#steps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=b.dataset.go;h=hives.at(-1);open(p);$(`#steps [data-go=${p}]`).focus({preventScroll:true});
 if(innerWidth<=660)$('.device').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
$('#app').oninput=e=>{if(e.target.id==='hiveName')add.n=e.target.value};
$('#app').onclick=e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset,i=+d.i;
 const redo=()=>{const key=['a','m','k','i','c'].filter(k=>d[k]!==undefined).map(k=>`[data-${k}="${d[k]}"]`).join('');show(at,'still');$('#app '+key)?.focus({preventScroll:true})};
 ({no:()=>toast('This part is in the app, not in the demo.'),
  hive:()=>{h=hives[i];show('hive')},back:()=>show(at==='inspect'||at==='mites'?'hive':'list','back'),
  scan:()=>open('scan'),add:()=>open('add'),inspect:()=>open('inspect'),mites:()=>open('mites'),
  lvl:()=>{form.l[d.m]=form.l[d.m]===i?0:i;redo()},seen:()=>{form.s=i;redo()},
  step:()=>{mites[d.k]=Math.max(d.k==='b'?50:0,Math.min(d.k==='b'?600:99,mites[d.k]+i));redo()},
  paint:()=>{add.c=d.c;redo()},
  saveI:()=>{if(form.l.some(x=>!x))return toast('Tap a cell for honey, pollen and brood first.');h.v.unshift({d:new Date(),l:form.l,s:form.s});show('hive','back');toast('Inspection added to '+h.n)},
  saveM:()=>{h.mite={r:Math.round(mites.c*1000/mites.b)/10,d:new Date()};show('hive','back');$('#app .bd').scrollTop=999;toast('Mite count added to '+h.n)},
  saveH:()=>{const n=add.n.trim();if(!n)return toast('Name is required');hives.unshift({n,f:10,m:'Langstroth (LR)',l:'',c:add.c,q:'',v:[],mite:null});show('list','back')}
 })[d.a]();
};
show('list','still');

/* ---------- big comb ---------- */
let metric='Honey', level=4;
const big=$('#big');
$('#metric').innerHTML=METRICS.map(m=>`<button data-m="${m}">${m}</button>`).join('');
big.innerHTML=[1,2,3,4,5].map(i=>`<button role="radio" data-i="${i}"><svg viewBox="0 0 100 108" aria-hidden="true"><clipPath id="c${i}"><polygon points="${HEX}"/></clipPath><polygon points="${HEX}" fill="#fff"/><g clip-path="url(#c${i})"><g class="liq" style="transition-delay:${i*70}ms"><path class="wv" style="animation-delay:${-i*.7}s" fill="#E59312" d="M0 0q25-9 50 0t50 0 50 0 50 0V130H0Z"/><path class="wv" style="animation-duration:4.600s" fill="#F2B100" d="M0 5q25 8 50 0t50 0 50 0 50 0V130H0Z"/></g></g><polygon class="rim" points="${HEX}" fill="none" stroke-linejoin="round"/><path d="M12 48V34L34 21" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><text x="50" y="65">${i}</text></svg></button>`).join('');
const fill=()=>{
 big.querySelectorAll('button').forEach((b,k)=>{const i=k+1,on=i===level;b.setAttribute('aria-checked',on);b.setAttribute('aria-label',`${metric} ${i}, ${WORD[i]}`);b.tabIndex=on?0:-1;
  b.querySelector('.liq').style.transform=`translateY(${i<=level?17:118}px)`;const r=b.querySelector('.rim');r.setAttribute('stroke',on?'#6B4400':'#8F8676');r.setAttribute('stroke-width',on?3:1.5)});
 $('#metric').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===metric));
 $('#verdict').innerHTML=`<b>${metric}: ${level} · ${WORD[level]}.</b> ${SAY[metric][level]}`;
};
big.onclick=e=>{const b=e.target.closest('button');if(b){level=+b.dataset.i;fill()}};
big.onkeydown=e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();level=Math.max(1,Math.min(5,level+s));fill();big.children[level-1].focus()}};
$('#metric').onclick=e=>{const b=e.target.closest('button');if(b){metric=b.dataset.m;level={Honey:4,Pollen:3,Brood:2}[metric];fill()}};
fill();

/* ---------- real app screens ---------- */
$('#shots').innerHTML=[
 ['levels','See what changed since last time','Each visit shows the change in honey, pollen and brood, and the chart follows them over the season.','Last inspection with honey 4, pollen 3 and brood 4, above charts of each level over time'],
 ['mites','Know when mites pass your limit','Enter the mites and the size of the sample. The app works out the rate and marks hives at or over the limit you set.','Mite count form showing 4.0 per 100 bees, over the limit of 3'],
 ['treat','Keep the medicine record straight','Note the product, dose, batch number and withdrawal period, then get a reminder on the last day.','Treatment form with a choice of durations and a medicine record'],
 ['export','Hand over a clean PDF','Export inspections, a yearly treatment record or a sheet of QR labels to share or save.','Export sheet with inspections, treatments and QR labels']
].map(([f,t,p,a])=>`<article><h3>${t}</h3><p>${p}</p><div class="frame ${f==='export'?'s':''}"><div><img src="img/${f}.webp" alt="${a}" width="780" height="1170"></div></div></article>`).join('');
const slide=n=>$('#shots').scrollBy({left:n*320,behavior:still?'auto':'smooth'});
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);

/* ---------- offline combs ---------- */
const CELLS=[[100,97],[0,97],[200,97],[50,14],[150,14],[50,180],[150,180]];
const cluster=(el,n)=>el.innerHTML=CELLS.map(([x,y],i)=>`<g transform="translate(${x+3} ${y-10}) scale(.94)"><polygon points="${HEX}" style="transition-delay:${i>3?(i-3)*.35+.5:0}s" fill="${i<n?'#F2B100':'#26221C'}" stroke="${i<n?'#FFC21A':'#857C6B'}" stroke-width="3" stroke-linejoin="round"/><path d="M14 47V35L32 24" fill="none" stroke="#FFE7A3" stroke-width="5" stroke-linecap="round" opacity="${i<n?.9:0}"/></g>`).join('');
cluster($('#combA'),7);cluster($('#combB'),4);
const sig=$('#signal');
const signal=on=>{sig.setAttribute('aria-checked',on);$('.link').classList.toggle('on',on);
 $('#combB').querySelectorAll('g').forEach((g,i)=>{if(i>3){const [p,l]=g.children;p.style.transitionDelay=on?`${(i-3)*.35+.5}s`:'0s';p.setAttribute('fill',on?'#F2B100':'#26221C');p.setAttribute('stroke',on?'#FFC21A':'#857C6B');l.setAttribute('opacity',on?.9:0)}});
 $('#sync').textContent=on?'Everything is backed up':'Waiting to upload: 3';$('#backed').textContent=`Records: ${on?7:4}`};
sig.onclick=()=>signal(sig.getAttribute('aria-checked')!=='true');signal(false);

/* ---------- painted hives ---------- */
$('#hives').innerHTML=[['yellow','Hive 3'],['blue','Hive 1',1],['white','Hive 2'],['red','Hive 4'],['green','Hive 5']].map(([c,n,qr])=>{
 const h=qr?300:230,o=h-230,paint=`fill="${PAINT[c]}" stroke="#1A1712" stroke-width="6"`; // o: how far the brood box sits down when a second box is stacked on it
 const box=(y,b)=>`<rect x="22" y="${y}" width="186" height="${b}" rx="10" ${paint}/><path d="M176 ${y+4}h28v${b-8}h-28z" fill="#1A1712" opacity=".13"/>`;
 return `<svg width="230" height="${h}" viewBox="0 0 230 ${h}" role="img" aria-label="${n}, painted ${c}${qr?', with a QR label':''}">${qr?box(60,92):''}${box(60+o+(qr?20:0),150-(qr?20:0))}
 <rect x="8" y="26" width="214" height="38" rx="9" ${paint}/><path d="M20 38H150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>
 ${qr?`<rect x="87" y="79" width="56" height="56" rx="5" fill="#fff" stroke="#1A1712" stroke-width="2.500"/><g transform="translate(93 85) scale(1.760)"><path d="${QR}" fill="#1A1712" shape-rendering="crispEdges"/></g>`:'<rect x="92" y="76" width="46" height="9" rx="4.500" fill="#1A1712" opacity=".75"/>'}
 <text x="115" y="${146+o}" text-anchor="middle" font-weight="800" font-size="26" fill="${/blue|red|green/.test(c)?'#fff':'#1A1712'}">${n}</text>
 <rect x="80" y="${184+o}" width="70" height="12" rx="6" fill="#1A1712"/></svg>`}).join('');

/* ---------- hero honeycomb ---------- */
const cv=$('#comb'),cx=cv.getContext('2d'),hero=$('.hero');
let W,H,cells=[],mouse=null,seen=true;
const rnd=(a,b)=>a+Math.random()*(b-a);
const size=()=>{
 W=hero.clientWidth;H=hero.clientHeight;const dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
 const w=W<661?72:96,hh=w*1.08,gap=7,clear=W<661?$('.pitch').getBoundingClientRect().bottom-hero.getBoundingClientRect().top-10:-w*2;cells=[];
 for(let r=0,y=-hh*.4;y<H-hh*.9;r++,y+=hh*.75+gap)for(let x=(r%2?-.5:0)*(w+gap)-w*.3;x<W+w;x+=w+gap){
  const u=(x+w/2)/W,v=(y+hh/2)/H,right=W<661?.25+.6*v:Math.max(0,(u-.42)*1.9);
  const p=Math.min(.9,right)*(v>.84?.35:1);if(y<clear||Math.random()>p)continue;
  const l=Math.random()<.62?rnd(.35,1):0;cells.push({x,y,w,h:hh,l:still?l:0,t:l,ph:rnd(0,6),sp:rnd(.004,.014)})}
 Honey?.size(W);
};
const hexPath=c=>{const{x,y,w,h}=c,q=h/4;cx.beginPath();cx.moveTo(x+w/2,y);cx.lineTo(x+w,y+q);cx.lineTo(x+w,y+h-q);cx.lineTo(x+w/2,y+h);cx.lineTo(x,y+h-q);cx.lineTo(x,y+q);cx.closePath()};
const comb=t=>{
 cx.clearRect(0,0,W,H);cx.lineJoin='round';
 for(const c of cells){
  if(mouse&&Math.hypot(c.x+c.w/2-mouse.x,c.y+c.h/2-mouse.y)<130)c.t=1;else if(!still&&Math.random()<.0009)c.t=Math.random()<.3?0:rnd(.35,1);
  c.l+=(c.t-c.l)*c.sp*1.6;
  hexPath(c);cx.fillStyle='#F8C63C';cx.fill();
  if(c.l>.02){cx.save();cx.clip();const top=c.y+c.h*(1-c.l*1.04),g=cx.createLinearGradient(0,c.y,0,c.y+c.h);g.addColorStop(0,'#F0A81C');g.addColorStop(1,'#DF8A0C');
   cx.fillStyle=g;cx.beginPath();cx.moveTo(c.x,c.y+c.h);for(let i=0;i<=8;i++)cx.lineTo(c.x+c.w*i/8,top+Math.sin(t*1.3+c.ph+i*.8)*2.6);cx.lineTo(c.x+c.w,c.y+c.h);cx.fill();cx.restore()}
  hexPath(c);cx.strokeStyle='#FFD968';cx.lineWidth=2.5;cx.stroke();
  cx.beginPath();cx.moveTo(c.x+c.w*.13,c.y+c.h*.46);cx.lineTo(c.x+c.w*.13,c.y+c.h*.32);cx.lineTo(c.x+c.w*.34,c.y+c.h*.2);cx.strokeStyle='rgba(255,241,200,.75)';cx.lineWidth=4;cx.lineCap='round';cx.stroke()}
};
const frame=ms=>{if(seen){comb(ms/1000);Honey?.draw(ms/1000,!still)}if(!still)requestAnimationFrame(frame)};
let lastW=0;const rs=new ResizeObserver(()=>{if(hero.clientWidth!==lastW||Math.abs(hero.clientHeight-H)>40){lastW=hero.clientWidth;size();if(still){comb(0);Honey?.draw(0,false)}}});rs.observe(hero);
const vis=new IntersectionObserver(e=>{seen=e[0].isIntersecting},{rootMargin:'0px 0px 300px 0px'});vis.observe(hero);
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});hero.addEventListener('pointerleave',()=>mouse=null);
size();requestAnimationFrame(frame);
}
