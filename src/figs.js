/* ---------- Animated exercise figures (side view, ground at y=140) ---------- */
const L={torso:40,ua:22,fa:20,th:26,sh:26},R=d=>d*Math.PI/180;
function ik(s,t,l1,l2,bend){let dx=t[0]-s[0],dy=t[1]-s[1],d=Math.hypot(dx,dy);const max=l1+l2-.01;if(d>max){const k=max/d;dx*=k;dy*=k;d=max}if(d<.01)d=.01;const a=Math.atan2(dy,dx),phi=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),g=a+bend*phi;return [[s[0]+l1*Math.cos(g),s[1]+l1*Math.sin(g)],[s[0]+dx,s[1]+dy]]}
const shOf=(h,t)=>[h[0]+L.torso*Math.cos(R(t)),h[1]+L.torso*Math.sin(R(t))];
function resolve(p){const sh=shOf(p.hip,p.t),ab=(v,r,b)=>v||[b[0]+r[0],b[1]+r[1]],h1=ab(p.h1,p.hr1,sh),f1=ab(p.f1,p.fr1,p.hip);return {hip:p.hip,t:p.t,h1,b1:p.b1??1,h2:(p.h2||p.hr2)?ab(p.h2,p.hr2,sh):h1,b2:p.b2??p.b1??1,f1,k1:p.k1??-1,f2:(p.f2||p.fr2)?ab(p.f2,p.fr2,p.hip):f1,k2:p.k2??p.k1??-1}}
const lerp=(a,b,u)=>a+(b-a)*u,lp=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
/* While CAP is a list, the drawing calls only record coordinates, so a frame can move the existing shapes and not rebuild them */
let CAP=null;
const ci=(x,y,r,c)=>CAP?(CAP.push([x,y]),""):`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${c}"/>`;
const ln=(a,b,c,w)=>CAP?(CAP.push([a[0],a[1],b[0],b[1]]),""):`<line x1="${a[0].toFixed(2)}" y1="${a[1].toFixed(2)}" x2="${b[0].toFixed(2)}" y2="${b[1].toFixed(2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const C={fg:"var(--body)",back:"var(--fl)",acc:"var(--red)",prop:"var(--prop)"};
const bell=p=>ln([p[0]-6,p[1]],[p[0]+6,p[1]],C.acc,3)+ln([p[0]-6,p[1]-3],[p[0]-6,p[1]+3],C.acc,5)+ln([p[0]+6,p[1]-3],[p[0]+6,p[1]+3],C.acc,5);
const bellV=p=>ln([p[0],p[1]-6],[p[0],p[1]+6],C.acc,3)+ln([p[0]-3,p[1]-6],[p[0]+3,p[1]-6],C.acc,5)+ln([p[0]-3,p[1]+6],[p[0]+3,p[1]+6],C.acc,5);
function drawSide(f,u){
  const A=f._A,B=f._B,hip=lp(A.hip,B.hip,u),t=lerp(A.t,B.t,u),sh=shOf(hip,t),hd=[hip[0]+53*Math.cos(R(t)),hip[1]+53*Math.sin(R(t))];
  const [e1,w1]=ik(sh,lp(A.h1,B.h1,u),L.ua,L.fa,A.b1),[e2,w2]=ik(sh,lp(A.h2,B.h2,u),L.ua,L.fa,A.b2),[k1,a1]=ik(hip,lp(A.f1,B.f1,u),L.th,L.sh,A.k1),[k2,a2]=ik(hip,lp(A.f2,B.f2,u),L.th,L.sh,A.k2);
  let s="";(f.props||[]).forEach(p=>{if(p.bench){const [x,y,z]=p.bench;s+=`<rect x="${x}" y="${z}" width="${y-x}" height="7" rx="2" fill="${C.prop}"/>`+ln([x+6,z+7],[x+6,139],C.prop,4)+ln([y-6,z+7],[y-6,139],C.prop,4)}if(p.bar)s+=ln([p.bar[0],p.bar[2]],[p.bar[1],p.bar[2]],C.prop,5);if(p.ln)s+=ln(p.ln[0],p.ln[1],C.prop,p.ln[2]||6)});
  s+=ln(hip,k2,C.back,8)+ln(k2,a2,C.back,7)+ln(sh,e2,C.back,7)+ln(e2,w2,C.back,6);
  s+=ln(hip,sh,C.fg,12)+ci(hd[0],hd[1],8.5,C.fg)+ln(hip,k1,C.fg,9)+ln(k1,a1,C.fg,7);
  if(f.toe)s+=ln(a1,[a1[0]+9,139],C.fg,5);
  s+=ln(sh,e1,C.back,9)+ln(e1,w1,C.back,8)+ln(sh,e1,C.fg,7)+ln(e1,w1,C.fg,6);
  if(f.db==="two")s+=bell(w2)+bell(w1);if(f.db==="right")s+=bell(w1);if(f.db==="one")s+=bellV(lp(w1,w2,.5));
  return s}
function drawFront(f,u){
  const cx=120,top=f.top||40,hy=f.hy||88,sl=[cx-14,top+8],sr=[cx+14,top+8];let s="",ar;
  if(f.hands){const h=lp(f.hands[0],f.hands[1],u);const [e,w]=ik(sr,[cx+h[0],top+h[1]],L.ua,L.fa,1);ar=[e,w]}
  else{const a=lerp(82,0,u),e=[sr[0]+L.ua*Math.cos(R(a)),sr[1]+L.ua*Math.sin(R(a))];ar=[e,[e[0]+L.fa*Math.cos(R(a+8)),e[1]+L.fa*Math.sin(R(a+8))]]}
  const m=p=>[2*cx-p[0],p[1]],hl=[cx-8,hy],hr=[cx+8,hy];
  s+=ln([cx,top+10],[cx,hy],C.fg,18)+ln(sl,sr,C.fg,10);
  [[hr,[cx+12,114]],[hl,[cx-12,114]]].forEach(([a,b])=>{s+=ln(a,b,C.fg,9)+ln(b,[b[0]+(b[0]>cx?1:-1),138],C.fg,7)});
  s+=ci(cx,top-(f.top?-2:7),9.5,f.top?C.back:C.fg);
  [ar,ar.map(m)].forEach(([e,w],i)=>{s+=ln(i?sl:sr,e,C.fg,7)+ln(e,w,C.fg,6)+(f.bare?"":bellV(w))});return s}
const ST={hip:[110,88],t:-90,f1:[112,139],k1:-1,f2:[108,139]},HG={hr1:[3,40],hr2:[-1,40]},LY={hip:[120,131],t:180,f1:[156,139],f2:[152,139],k1:-1};
const FIGS={
 gsq:{db:"one",A:{...ST,h1:[126,66],h2:[124,66]},B:{hip:[90,110],t:-66,f1:[112,139],f2:[108,139],h1:[124,88],h2:[122,88]}},
 bench:{db:"two",props:[{bench:[40,128,104]}],A:{hip:[110,97],t:180,f1:[152,139],f2:[146,139],h1:[71,57],h2:[69,57]},B:{hip:[110,97],t:180,f1:[152,139],f2:[146,139],h1:[76,80],h2:[74,80]}},
 floorp:{db:"two",A:{...LY,h1:[82,91],h2:[79,91]},B:{...LY,h1:[92,112],h2:[89,112]}},
 inc:{db:"two",props:[{ln:[[54,74],[102,109],7]},{ln:[[102,109],[122,109],7]},{ln:[[106,112],[106,139],4]},{ln:[[70,88],[70,139],4]}],A:{hip:[106,99],t:-144,f1:[148,139],f2:[142,139],h1:[76,36],h2:[73,36]},B:{hip:[106,99],t:-144,f1:[148,139],f2:[142,139],h1:[86,62],h2:[83,62]}},
 fly:{top:42,hands:[[52,14],[7,20]]},
 rear:{top:62,hy:90},lat:{front:1},
 ohp:{db:"two",A:{...ST,h1:[118,46],h2:[115,46]},B:{...ST,h1:[113,8],h2:[110,8]}},
 bss:{db:"two",props:[{bench:[52,86,116]}],A:{hip:[112,90],t:-88,f1:[142,139],f2:[70,114],k2:-1,...HG},B:{hip:[104,113],t:-80,f1:[142,139],f2:[70,114],k2:-1,...HG}},
 push:{A:{hip:[133.7,116.4],t:207,f1:[180,139],f2:[178,139],h1:[98,139],h2:[96,139],b1:-1},B:{hip:[128.5,130],t:188,f1:[180,139],f2:[178,139],h1:[98,139],h2:[96,139],b1:-1}},
 dec:{props:[{bench:[168,206,112]}],A:{hip:[129,103],t:186,f1:[180,108],f2:[178,108],h1:[88,139],h2:[86,139],b1:-1},B:{hip:[129,119],t:170,f1:[180,108],f2:[178,108],h1:[88,139],h2:[86,139],b1:-1}},
 rdl:{db:"two",A:{...ST,...HG},B:{hip:[98,90],t:-18,f1:[112,139],f2:[108,139],hr1:[1,40],hr2:[-2,40]}},
 row:{db:"right",props:[{bench:[84,156,112]}],A:{hip:[100,86],t:-5,f1:[112,139],f2:[74,112],k2:-1,hr1:[0,40],h2:[146,112]},B:{hip:[100,86],t:-5,f1:[112,139],f2:[74,112],k2:-1,h1:[124,92],h2:[146,112]}},
 pull:{noground:1,props:[{bar:[70,170,14]}],A:{hip:[118,98],t:-90,fr1:[6,49],fr2:[2,49],h1:[121,15],h2:[117,15]},B:{hip:[118,72],t:-90,fr1:[6,49],fr2:[2,49],h1:[121,15],h2:[117,15]}},
 pullover:{db:"one",A:{...LY,h1:[84,92],h2:[82,92],b1:-1},B:{...LY,h1:[42,120],h2:[40,120],b1:-1}},
 skull:{db:"two",A:{...LY,h1:[80,90],h2:[77,90],b1:1},B:{...LY,h1:[62,107],h2:[59,107],b1:1}},
 rlunge:{db:"two",A:{...ST,...HG},B:{hip:[104,112],t:-88,f1:[124,139],f2:[70,139],k2:-1,...HG}},
 curl:{db:"two",A:{...ST,...HG},B:{...ST,hr1:[16,-4],hr2:[13,-4]}},
 tri:{db:"one",A:{...ST,hr1:[3,-40],hr2:[1,-40]},B:{...ST,hr1:[-12,-12],hr2:[-14,-12]}},
 calf:{db:"two",toe:1,A:{hip:[110,86],t:-90,f1:[112,137],f2:[108,137],...HG},B:{hip:[110,76],t:-90,f1:[112,127],f2:[108,127],...HG}},
 legr:{A:{hip:[120,133],t:180,f1:[171,135],f2:[171,135],h1:[104,136],h2:[102,136]},B:{hip:[120,133],t:180,f1:[126,83],f2:[126,83],h1:[104,136],h2:[102,136]}},
 plank:{A:{hip:[134,122],t:185,f1:[184,137],f2:[182,137],h1:[74,137],h2:[72,137],b1:-1},B:{hip:[134,120.5],t:183.5,f1:[184,137],f2:[182,137],h1:[74,137],h2:[72,137],b1:-1}}
};
/* Same moves with no dumbbells drawn, plus the moves other equipment unlocks */
const bare=(id,x={})=>({...FIGS[id],db:null,...x}),SQ={...ST,h1:[132,62],h2:[130,62]};
Object.assign(FIGS,{
 bwsq:{A:{...SQ},B:{hip:[90,110],t:-66,f1:[112,139],f2:[108,139],h1:[138,70],h2:[136,70]}},
 bwbss:bare("bss"),bwlunge:bare("rlunge"),bwcalf:bare("calf"),
 bridge:{A:{hip:[118,131],t:180,f1:[146,139],f2:[143,139],h1:[118,138],h2:[116,138]},B:{hip:[116,112],t:155,f1:[146,139],f2:[143,139],h1:[120,138],h2:[118,138]}},
 pike:{A:{hip:[126,84],t:128,f1:[156,132],f2:[153,132],h1:[84,139],h2:[82,139],b1:1},B:{hip:[121,92],t:145,f1:[156,132],f2:[153,132],h1:[80,139],h2:[78,139],b1:1}},
 invrow:{props:[{bar:[60,104,84]}],A:{hip:[122,128],t:187,f1:[172,137],f2:[170,137],h1:[82,85],h2:[80,85]},B:{hip:[124,117],t:197,f1:[172,137],f2:[170,137],h1:[86,85],h2:[84,85]}},
 superm:{A:{hip:[126,133],t:180,f1:[177,136],f2:[175,136],h1:[46,136],h2:[44,136]},B:{hip:[126,133],t:193,f1:[176,122],f2:[174,122],h1:[48,112],h2:[46,112]}},
 towel:bare("curl"),press:bare("ohp"),pulldn:{props:[{ln:[[128,2],[176,2],4]}],A:{...ST,h1:[134,14],h2:[131,14]},B:{...ST,h1:[127,52],h2:[124,52]}},
 pushdn:{A:{...ST,hr1:[22,8],hr2:[20,8]},B:{...ST,hr1:[8,39],hr2:[6,39]}},facep:{A:{...ST,hr1:[40,-4],hr2:[38,-4]},B:{...ST,hr1:[13,-8],hr2:[10,-8]}},
 swing:{db:"one",A:{hip:[94,92],t:-24,f1:[112,139],f2:[108,139],h1:[104,108],h2:[102,108]},B:{...ST,h1:[148,56],h2:[146,56]}},
 dips:{noground:1,props:[{ln:[[96,72],[134,72],5]},{ln:[[100,72],[100,140],4]},{ln:[[130,72],[130,140],4]}],A:{hip:[112,72],t:-86,fr1:[-8,46],fr2:[-12,46],k1:-1,h1:[114,70],h2:[111,70],b1:1},B:{hip:[106,94],t:-68,fr1:[-8,42],fr2:[-12,42],k1:-1,h1:[114,70],h2:[111,70],b1:1}},
 rollout:{A:{hip:[122,108],t:200,f1:[152,137],f2:[150,137],h1:[84,134],h2:[82,134],b1:-1},B:{hip:[116,124],t:186,f1:[152,137],f2:[150,137],h1:[40,134],h2:[38,134],b1:-1}},
 bbsq:{db:"one",A:{...ST,hr1:[-4,-3],hr2:[-6,-3]},B:{hip:[90,110],t:-62,f1:[112,139],f2:[108,139],hr1:[-4,-3],hr2:[-6,-3]}},
 bentrow:{db:"two",A:{hip:[98,90],t:-24,f1:[112,139],f2:[108,139],hr1:[1,40],hr2:[-2,40]},B:{hip:[98,90],t:-24,f1:[112,139],f2:[108,139],hr1:[-14,16],hr2:[-17,16]}},
 jump:{A:{...ST,hr1:[10,30],hr2:[-10,30]},B:{hip:[110,76],t:-90,f1:[112,126],f2:[108,126],hr1:[12,28],hr2:[-12,28]}},
 browf:{A:{hip:[98,90],t:-24,f1:[112,139],f2:[108,139],hr1:[1,40],hr2:[-2,40]},B:{hip:[98,90],t:-24,f1:[112,139],f2:[108,139],hr1:[-14,16],hr2:[-17,16]}},carryf:{db:"one",A:{...ST,h1:[127,72],h2:[125,72],f1:[124,139],f2:[96,136]},B:{...ST,h1:[127,72],h2:[125,72],f1:[96,136],f2:[124,139]}},
 bfly:{top:42,hands:[[40,30],[6,28]],bare:1},blat:{front:1,bare:1},bpa:{top:42,hands:[[8,14],[42,14]],bare:1}
});
Object.values(FIGS).forEach(f=>{if(f.A){f._A=resolve(f.A);f._B=resolve(f.B)}});
const LOW=new Set(["pike","invrow","superm","bridge","rollout","push","dec","floorp","pullover","skull","plank","legr"]);
const figSVG=(id,u)=>{const f=FIGS[id];return `<svg viewBox="${LOW.has(id)?"30 72 180 74":"20 0 200 146"}" aria-hidden="true">${f.noground||f.hands?"":ln([24,143],[216,143],C.prop,2.5)}${f.A?drawSide(f,u):drawFront(f,u)}</svg>`};
function moveFig(el,id,u){let n=el._n;if(!n||el._id!==id||!el.firstChild){el.innerHTML=figSVG(id,u);el._id=id;n=el._n=[...el.querySelectorAll("line,circle")];return}CAP=[];figSVG(id,u);const c=CAP;CAP=null;for(let i=0;i<n.length;i++){const v=c[i],e=n[i],p=e._v;if(p&&p[0]===v[0]&&p[1]===v[1]&&p[2]===v[2]&&p[3]===v[3])continue;e._v=v;if(v.length===2){e.cx.baseVal.value=v[0];e.cy.baseVal.value=v[1]}else{e.x1.baseVal.value=v[0];e.y1.baseVal.value=v[1];e.x2.baseVal.value=v[2];e.y2.baseVal.value=v[3]}}}
