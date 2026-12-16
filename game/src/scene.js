// Twin Lanterns — procedural SVG scenes. One generator draws both panels;
// the right panel applies the level's seven differences.
export const LEVELS = [
  { name:'Lantern Festival', sub:'Level 1 · Night Market', sky:['#1b2350','#4a2a6e','#c65d7b'], hill:'#2c2a5e', hill2:'#3d3470', ground:'#241f4d', water:'#2e4a7a', house:'#5b3a6e', roof:'#e4572e', accent:'#ffb84d', accent2:'#ff6b9d', tree:'#1f5c4d', sign:'★', animal:'#f4a259' },
  { name:'Seaside Morning', sub:'Level 2 · Harbour Café', sky:['#8fd8ef','#cdeffd','#fff3c4'], hill:'#7fb069', hill2:'#a7c957', ground:'#f2e2b6', water:'#48cae4', house:'#fff8ec', roof:'#ef476f', accent:'#ffd166', accent2:'#06d6a0', tree:'#2a9d8f', sign:'☀', animal:'#8d6e63' },
  { name:'Forest Camp', sub:'Level 3 · Dusk Pines', sky:['#2d4059','#7c4d68','#f2a65a'], hill:'#274156', hill2:'#386150', ground:'#1e352f', water:'#35618e', house:'#8a5a44', roof:'#d1495b', accent:'#f6bd60', accent2:'#84a98c', tree:'#14532d', sign:'▲', animal:'#e9c46a' },
];
export const DIFFS = [
  { id:'moon', x:505, y:78, r:44, label:'The moon changed' },
  { id:'lantern', x:300, y:150, r:40, label:'A lantern changed colour' },
  { id:'window', x:111, y:323, r:42, label:'A window went dark' },
  { id:'hat', x:430, y:408, r:44, label:'The cat lost its hat' },
  { id:'sign', x:300, y:262, r:42, label:'The sign symbol changed' },
  { id:'balloon', x:88, y:120, r:42, label:'A balloon vanished' },
  { id:'flag', x:512, y:330, r:42, label:'The boat flag changed' },
];
const esc = s => s;
function stars(seed,n,w,h){let s='',x=seed;const rnd=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};for(let i=0;i<n;i++){const cx=(rnd()*w).toFixed(0),cy=(rnd()*h*0.45).toFixed(0),r=(1+rnd()*2).toFixed(1);s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" opacity="${(0.35+rnd()*0.6).toFixed(2)}"/>`}return s}
function lantern(x,y,c,r=17){return `<line x1="${x}" y1="${y-r-14}" x2="${x}" y2="${y-r}" stroke="#2b2b3a" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.18}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${r*0.55}" ry="${r*1.18}" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2"/><rect x="${x-7}" y="${y-r*1.18-5}" width="14" height="6" rx="2" fill="#8a5a2b"/><rect x="${x-7}" y="${y+r*1.18}" width="14" height="6" rx="2" fill="#8a5a2b"/><line x1="${x}" y1="${y+r*1.18+6}" x2="${x}" y2="${y+r*1.18+18}" stroke="${c}" stroke-width="3"/>`}
function house(x,y,w,h,L,winDark,signSym){return `
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${L.house}"/>
 <polygon points="${x-14},${y+4} ${x+w/2},${y-52} ${x+w+14},${y+4}" fill="${L.roof}"/>
 <rect x="${x+w/2-17}" y="${y+h-62}" width="34" height="62" rx="14" fill="#3a2a3f"/>
 <circle cx="${x+w/2+9}" cy="${y+h-30}" r="3.5" fill="${L.accent}"/>
 <rect x="${x+18}" y="${y+34}" width="42" height="42" rx="6" fill="${winDark?'#26304d':'#ffe9a3'}" stroke="#3a2a3f" stroke-width="4"/>
 <line x1="${x+39}" y1="${y+34}" x2="${x+39}" y2="${y+76}" stroke="#3a2a3f" stroke-width="3"/>
 <rect x="${x+w-60}" y="${y+34}" width="42" height="42" rx="6" fill="#ffe9a3" stroke="#3a2a3f" stroke-width="4"/>
 <line x1="${x+w-39}" y1="${y+34}" x2="${x+w-39}" y2="${y+76}" stroke="#3a2a3f" stroke-width="3"/>`}
function tree(x,y,L,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="0" width="18" height="86" rx="7" fill="#6b4226"/><circle cx="0" cy="-52" r="58" fill="${L.tree}"/><circle cx="-46" cy="-18" r="40" fill="${L.tree}" opacity=".88"/><circle cx="46" cy="-18" r="40" fill="${L.tree}" opacity=".88"/><circle cx="-24" cy="-62" r="7" fill="${L.accent2}"/><circle cx="22" cy="-40" r="7" fill="${L.accent}"/><circle cx="2" cy="-92" r="7" fill="${L.accent2}"/><circle cx="-52" cy="-24" r="6" fill="${L.accent}"/><circle cx="54" cy="-28" r="6" fill="${L.accent2}"/></g>`}
function cat(x,y,L,hat){return `<g transform="translate(${x},${y})">
 <ellipse cx="0" cy="26" rx="34" ry="24" fill="${L.animal}"/><circle cx="-26" cy="2" r="21" fill="${L.animal}"/>
 <polygon points="-42,-12 -38,-32 -24,-18" fill="${L.animal}"/><polygon points="-18,-18 -8,-34 -2,-14" fill="${L.animal}"/>
 <circle cx="-33" cy="0" r="3" fill="#26222e"/><circle cx="-18" cy="0" r="3" fill="#26222e"/>
 <path d="M-28 9 Q-25 13 -21 9" stroke="#26222e" fill="none" stroke-width="2.4" stroke-linecap="round"/>
 <path d="M30 30 Q58 22 52 -6" stroke="${L.animal}" stroke-width="11" fill="none" stroke-linecap="round"/>
 <ellipse cx="-12" cy="48" rx="13" ry="7" fill="${L.animal}"/><ellipse cx="18" cy="48" rx="13" ry="7" fill="${L.animal}"/>
 ${hat?`<g transform="translate(-26,-24) rotate(-10)"><rect x="-20" y="0" width="40" height="8" rx="4" fill="#4361ee"/><rect x="-13" y="-22" width="26" height="24" rx="5" fill="#4361ee"/><rect x="-13" y="-6" width="26" height="7" fill="${L.accent}"/></g>`:''}
</g>`}
export function sceneSVG(levelIdx, side, found=new Set(), hintId=null){
  const L=LEVELS[levelIdx], alt=side===1, W=600,H=500;
  const gid=`g${levelIdx}${side}`;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" role="img" aria-label="${esc(L.name)} ${alt?'right':'left'} picture">`;
  s+=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.sky[0]}"/><stop offset=".55" stop-color="${L.sky[1]}"/><stop offset="1" stop-color="${L.sky[2]}"/></linearGradient></defs>`;
  s+=`<rect width="${W}" height="${H}" fill="url(#${gid})"/>`;
  if(levelIdx!==1) s+=stars(42+levelIdx,70,W,H);
  // celestial (diff: moon)
  if(alt) s+=`<g><circle cx="505" cy="78" r="30" fill="#ffd166"/><circle cx="505" cy="78" r="42" fill="#ffd166" opacity=".22"/><circle cx="494" cy="70" r="5" fill="#e0a83e"/><circle cx="516" cy="88" r="4" fill="#e0a83e"/></g>`;
  else s+=`<g><circle cx="505" cy="78" r="34" fill="#fff6d8"/><circle cx="505" cy="78" r="48" fill="#fff6d8" opacity=".18"/><circle cx="492" cy="66" r="6" fill="#e8dcb0"/><circle cx="518" cy="90" r="5" fill="#e8dcb0"/><circle cx="512" cy="60" r="3.5" fill="#e8dcb0"/></g>`;
  // clouds
  const cloud=(x,y,sc,op)=>`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><ellipse cx="0" cy="0" rx="52" ry="20" fill="#fff"/><ellipse cx="-30" cy="6" rx="34" ry="15" fill="#fff"/><ellipse cx="32" cy="6" rx="36" ry="16" fill="#fff"/></g>`;
  s+=cloud(150,72,1,levelIdx===1?.95:.35)+cloud(360,48,.7,levelIdx===1?.9:.3);
  // balloon (diff)
  if(!alt) s+=`<g><path d="M88 148 Q78 178 92 204" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="88" cy="118" rx="27" ry="33" fill="${L.accent2}"/><ellipse cx="78" cy="104" rx="8" ry="13" fill="#fff" opacity=".45"/><polygon points="82,150 94,150 88,160" fill="${L.accent2}"/></g>`;
  else s+=`<g><path d="M88 148 Q78 178 92 204" stroke="#fff" stroke-width="2" fill="none" opacity=".0"/></g>`;
  // hills
  s+=`<path d="M0 300 Q130 205 280 282 T600 262 V500 H0 Z" fill="${L.hill}"/>`;
  s+=`<path d="M0 352 Q170 282 340 340 T600 326 V500 H0 Z" fill="${L.hill2}"/>`;
  // bunting / lantern string (diff: middle lantern)
  s+=`<path d="M20 118 Q300 196 580 104" stroke="rgba(20,18,40,.65)" stroke-width="3" fill="none"/>`;
  const cols=[L.accent2,L.accent,'#4cc9f0',L.accent,L.accent2];
  const pts=[[158,150],[228,158],[300,150],[404,142],[500,120]];
  pts.forEach((p,i)=>{const c=(alt&&i===2)?'#7b2ff7':cols[i];s+=lantern(p[0],p[1]+22,c,16)});
  // houses
  s+=house(72,268,170,150,L,alt,'');
  s+=house(356,282,150,136,L,false,'');
  // sign post (diff symbol)
  s+=`<g><rect x="292" y="252" width="12" height="150" rx="5" fill="#6b4226"/><rect x="248" y="222" width="104" height="58" rx="12" fill="#fff3d6" stroke="#6b4226" stroke-width="5"/>${alt?`<path d="M300 268 C282 248 262 258 268 240 C272 228 292 228 300 242 C308 228 328 228 332 240 C338 258 318 248 300 268Z" fill="${L.roof}"/>`:(levelIdx===1?`<circle cx="300" cy="251" r="15" fill="${L.roof}"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${300+20*Math.cos(a*Math.PI/180)}" y1="${251+20*Math.sin(a*Math.PI/180)}" x2="${300+27*Math.cos(a*Math.PI/180)}" y2="${251+27*Math.sin(a*Math.PI/180)}" stroke="${L.roof}" stroke-width="5" stroke-linecap="round"/>`).join('')}`:(levelIdx===2?`<polygon points="300,228 326,270 274,270" fill="${L.roof}"/>`:`<polygon points="300,226 308,244 327,245 312,257 317,276 300,264 283,276 288,257 273,245 292,244" fill="${L.roof}"/>`))}</g>`;
  // tree
  s+=tree(548,330,L,.92);
  // ground / water
  s+=`<path d="M0 418 Q300 392 600 418 V500 H0 Z" fill="${L.ground}"/>`;
  s+=`<path d="M0 452 Q150 438 300 452 T600 452 V500 H0 Z" fill="${L.water}" opacity=".9"/>`;
  for(let i=0;i<7;i++) s+=`<path d="M${30+i*82} ${466+(i%3)*10} q18 -7 36 0" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
  // boat (diff flag)
  s+=`<g transform="translate(468,404)"><polygon points="-58,26 62,26 42,54 -38,54" fill="#8a5a44"/><rect x="-4" y="-52" width="8" height="80" fill="#6b4226"/><polygon points="4,-50 4,18 52,18" fill="#fff8ec"/><polygon points="-6,-38 -6,18 -42,18" fill="${L.accent}"/><polygon points="4,-52 ${alt?'44':'4'},${alt?'-38':'-52'} 4,-24" fill="${alt?'#06d6a0':L.roof}"/>${alt?'':'<polygon points="4,-52 40,-40 4,-28" fill="'+L.roof+'"/>'}</g>`;
  // cat (diff hat)
  s+=cat(430,408,L,!alt);
  // flowers & grass
  const fl=[[40,438],[120,448],[210,436],[330,446],[560,440],[250,458],[90,462]];
  fl.forEach((p,i)=>{const c=i%2?L.accent2:L.accent;s+=`<g transform="translate(${p[0]},${p[1]})"><line x1="0" y1="0" x2="0" y2="-16" stroke="#2f7d4f" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${(8*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(-20+8*Math.sin(a*Math.PI/180)).toFixed(1)}" r="6" fill="${c}"/>`).join('')}<circle cx="0" cy="-20" r="5" fill="#fff3b0"/></g>`});
  // found markers + hint
  for(const d of DIFFS){
    if(found.has(d.id)) s+=`<g class="marker"><circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="none" stroke="#2ee66b" stroke-width="6"/><circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 9"/></g>`;
    if(hintId===d.id) s+=`<circle cx="${d.x}" cy="${d.y}" r="${d.r+12}" fill="none" stroke="#ffd60a" stroke-width="5" stroke-dasharray="4 10"><animate attributeName="r" values="${d.r+6};${d.r+18};${d.r+6}" dur="1s" repeatCount="indefinite"/></circle>`;
  }
  s+='</svg>';
  return s;
}
