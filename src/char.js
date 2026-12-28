/* ---------- Cartoon character. Starts skinny or heavy with no muscle; every value below runs 0 to 1 and only real progress moves it. ---------- */
const HERO=(()=>{
const OPT={skin:["#ffd7b0","#f0b684","#cf8c58","#99603a","#6b4128"],hair:["Buzz","Spikes","Swoop","Curls","Long","Bald"],hc:["#2a2230","#6b3f26","#b8743a","#f2c14e","#c9ccd6"],beard:["None","Stubble","Full"],top:["None","Tank"],sh:["#ffffff","#3a3f4d","#e5484d","#3e7bfa","#2fae66"]};
const NAMES={skin:["Lightest","Light","Medium","Brown","Deep"],hc:["Black","Brown","Light brown","Blond","Grey"],sh:["White","Charcoal","Red","Blue","Green"]};
const GROUPS=[["ch","Chest"],["sh","Shoulders"],["ar","Arms"],["ba","Back"],["co","Core"],["le","Legs"],["lean","Leanness"]];
const FIELD=["#6f86a8","#5b8def","#27a9c9","#1fae8b","#58b947","#e8b321","#f08a34","#ef5d5d","#a55bea","#f2b705"];
const PRIZE={3:"Headband",5:"Red kicks",7:"Lifting belt",9:"Crown",10:"Gold aura"};
const INK="#1d1722",still=matchMedia("(prefers-reduced-motion:reduce)").matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hex(a),B=hex(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")};
/* How heavy the character starts. Below a BMI of 24 it starts skinny, above it starts heavy; body can also be picked by hand. */
const fat=m=>{const b=cl((+m.lb||168)*703/(+m.inch||72)**2,14,60);return m.body==="skinny"?.06:m.body==="heavy"?cl(.55+(b-26)*.05,.55,1):b<24?cl((b-18)/6)*.1:cl(.4+(b-24)*.065,.4,1)};
const zero=()=>Object.fromEntries(GROUPS.map(g=>[g[0],0])),build=v=>GROUPS.reduce((a,[k])=>a+v[k],0)/GROUPS.length,form=v=>Math.min(10,1+Math.floor(build(v)*10+1e-6));
let x=null;
const E=(a,b,r,q=r,t=0)=>{const p=new Path2D();p.ellipse(a,b,r,q,t,0,7);return p},B=(a,b,w,h,r)=>{const p=new Path2D();p.roundRect(a,b,w,h,r);return p};
const spl=(p,k=1)=>{const q=new Path2D(),n=p.length;q.moveTo(...p[0]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];q.bezierCurveTo(b[0]+(c[0]-a[0])/6*k,b[1]+(c[1]-a[1])/6*k,c[0]-(d[0]-b[0])/6*k,c[1]-(d[1]-b[1])/6*k,c[0],c[1])}q.closePath();return q};
const sym=r=>spl([...r,...r.slice().reverse().filter(p=>p[0]>0).map(p=>[-p[0],p[1]])]);
const ln=(w,c,p,a=1)=>{if(a<=.01)return;x.globalAlpha=a;x.beginPath();x.moveTo(...p[0]);p.length>2?x.quadraticCurveTo(...p[1],...p[2]):x.lineTo(...p[1]);x.lineWidth=w;x.lineCap="round";x.strokeStyle=c;x.stroke();x.globalAlpha=1};
/* One clean outline around a whole group of shapes, then flat colour with a single shadow tone */
const part=(ps,c,s,o=5)=>{x.lineJoin="round";x.strokeStyle=INK;x.lineWidth=o*2;for(const p of ps)x.stroke(p);for(const p of ps){x.fillStyle=s;x.fill(p)}for(const p of ps){x.save();x.clip(p);x.translate(-5,-3);x.fillStyle=c;x.fill(p);x.restore()}};
const limb=(a,b,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,at=(t,o)=>[a[0]+dx*t+nx*o,a[1]+dy*t+ny*o];return spl([...w.map(v=>at(v[0],v[1])),...w.slice().reverse().map(v=>at(v[0],-(v[2]??v[1])))])};
const star=(a,b,r,n=5,k=.45)=>{const q=new Path2D();for(let i=0;i<2*n;i++){const t=-Math.PI/2+i*Math.PI/n,m=i%2?r*k:r;q.lineTo(a+Math.cos(t)*m,b+Math.sin(t)*m)}q.closePath();return q};
/* The body: feet at y 400, about 380 tall */
function body(m,v,f0,t,o){
 const P=k=>cl(v[k],0,1.15)**.75*(1+(o.pump[k]||0)*.16),ch=P("ch"),sh=P("sh"),ar=P("ar"),ba=P("ba"),co=P("co"),le=P("le"),lean=cl(v.lean),F=f0*(1-lean**.8),fm=o.form,e=o.flex,bd=build(v);
 const sk=OPT.skin[m.skin],sd=mix(sk,"#8a2f3a",.24),hl=mix(sk,"#ffffff",m.skin>2?.17:.32),hc=OPT.hc[m.hc],hd=mix(hc,"#000000",.25),sc=OPT.sh[m.sh],ss=mix(sc,"#1d1740",.22),br=still?0:Math.sin(t/480)*1.6,wob=still?0:Math.sin(t/240)*F*1.2;
 const SX=33+31*sh+11*F,lx=16+8*le+12*F;
 /* legs and shoes */
 for(const s of[-1,1]){x.save();x.scale(s,1);
  const hip=[lx-2,250],kn=[lx+2,322],an=[lx+3,384];
  part([limb(hip,kn,[[-.05,9+10*le+11*F],[.4,9.5+13*le+12*F,8+7*le+7*F],[.85,8+5*le+7*F],[1.05,6+3*le+4*F]]),limb(kn,an,[[-.05,7+3*le+5*F],[.35,7.5+10*le+6*F,7+6*le+5*F],[.8,6.5+2*le+3*F],[1.05,6+2*le+2*F]])],sk,sd);
  if(le>.12){ln(4,sd,[[lx-7-3*le,296],[lx-5,308],[lx-1,312]],le);ln(4,sd,[[lx+11+7*le,296],[lx+9+5*le,308],[lx+5,312]],le);ln(4,hl,[[lx+8+7*le,340],[lx+11+8*le,350],[lx+8+6*le,362]],le*.8)}
  const K=fm>=5?["#e5484d","#b0282f"]:["#f4f4f8","#c5c8d8"];part([B(lx-9-F*2,366,24+4*F,12,5)],"#ffffff","#d6d9e6");part([spl([[lx-13-2*F,398],[lx-13-2*F,380],[lx-2,374],[lx+13+2*F,376],[lx+27+3*F,388],[lx+28+3*F,398]],.7)],...K);x.fillStyle=INK;x.fill(B(lx-14-2*F,394,43+5*F,7,3));ln(3.5,"#ffffff",[[lx+5,381],[lx+12,379]]);x.restore()}
 x.save();x.translate(0,br);
 /* neck, torso */
 const NW=12+9*sh+8*F,T=sym([[0,132],[NW,134],[NW+3,143],[SX*.72,148-3*sh],[SX,158],[SX-3+5*ba+3*F,176],[30+27*Math.max(ba,ch*.7)+17*F,192],[27+13*ba+5*co+32*F,214],[25+7*co+40*F+wob,232],[27+5*le+31*F,250],[24+5*le+26*F,268],[0,270]]);
 const arms=()=>{for(const s of[-1,1]){x.save();x.scale(s,1);const a1=(9+15*ba+30*F)*(1-e)+(96)*e,a2=(3+4*ar)*(1-e)+(186)*e,R=Math.PI/180,S=[SX-5-3*sh,163],Q=[S[0]+48*Math.sin(a1*R),S[1]+48*Math.cos(a1*R)],H=[Q[0]+42*Math.sin(a2*R),Q[1]+42*Math.cos(a2*R)],u=[(H[0]-Q[0])/42,(H[1]-Q[1])/42],hand=[H[0]+u[0]*8,H[1]+u[1]*8],n=[Math.cos(a1*R),-Math.sin(a1*R)],bc=[S[0]+(Q[0]-S[0])*.58-(e>.5?0:n[0]*0),S[1]+(Q[1]-S[1])*.58];
   const ball=E(bc[0],bc[1]-e*(3+9*ar),8+13*ar+6*F,7.5+10*ar+6*F,Math.PI/2-a1*R);
   part([limb(S,Q,[[-.05,7+8*sh+5*F],[.5,7+11*ar+7*F],[1.05,6+4*ar+4*F]]),ball,limb(Q,H,[[-.08,6+4*ar+4*F],[.35,7+9*ar+5*F],[1.05,5.5+3*ar+2*F]]),E(S[0]+1+2*sh,S[1]-1,9+14*sh+5*F,10+13*sh+5*F),E(hand[0],hand[1],11.5+2.5*ar,11.5+2.5*ar)],sk,sd);
   if(ar>.08){const b=[bc[0],bc[1]-e*(3+9*ar)];ln(4,hl,e>.5?[[b[0]-7-3*ar,b[1]-3-5*ar],[b[0],b[1]-8-6*ar],[b[0]+7,b[1]-4-5*ar]]:[[b[0]-2,b[1]-8],[b[0]+3+3*ar,b[1]],[b[0]-1,b[1]+9]],cl(ar*1.6))}
   if(sh>.08)ln(4,hl,[[S[0]-3,S[1]-5-6*sh],[S[0]+5+4*sh,S[1]-6-6*sh],[S[0]+8+7*sh,S[1]+1]],cl(sh*1.6));
   ln(3.5,sd,[[hand[0]-5,hand[1]-1],[hand[0],hand[1]+3],[hand[0]+5,hand[1]-1]]);x.restore()}};
 if(e<.5)arms();
 part([T],sk,sd);x.save();x.clip(T);
 for(const s of[-1,1]){x.save();x.scale(s,1);
  ln(4,sd,[[7,150],[SX*.4,149],[SX*.62,153]],.7*(1-F));
  if(ba<.5&&F<.3)for(const y of[196,205])ln(3.5,sd,[[19,y],[23,y+3],[27,y+1]],(1-ba*2)*(1-F*3)*.75);
  const pw=SX*.72+4*ch,py=183+9*ch+5*F;if(ch>.05){x.globalAlpha=cl(ch*1.5);x.fillStyle=hl;x.fill(spl([[5,160],[pw*.6,157],[pw,166],[pw*.92,py-7],[pw*.5,py],[5,py-3]]));x.globalAlpha=1}
  ln(4.5,sd,[[3,py-1],[pw*.55,py+7+3*F],[pw,py-11]],cl(.12+ch*1.5+F));x.fillStyle=sd;x.fill(E(pw*.62,py-9,3,2.6));
  const ab=cl(co*1.5)*cl(1-F*3.2);if(ab>.03){x.globalAlpha=ab;x.fillStyle=hl;for(let i=0;i<3;i++)x.fill(B(2.2,200+i*16-1,12+4*co-i,13,4.5));x.globalAlpha=1;ln(4,sd,[[24+5*co,226],[20,240],[12,250]],ab)}
  x.restore()}
 if(ch>.2)ln(4,sd,[[0,162],[0,182]],ch);
 x.fillStyle=sd;x.fill(E(0,235-F*4,2.6,3.2));x.restore();
 if(m.top){const c=mix(sc,sc==="#ffffff"?"#e5484d":"#ffffff",.88),tk=new Path2D();x.save();x.clip(T);tk.moveTo(-SX*.62,140);tk.lineTo(-SX*.42,140);tk.quadraticCurveTo(-SX*.36,172,0,174);tk.quadraticCurveTo(SX*.36,172,SX*.42,140);tk.lineTo(SX*.62,140);tk.quadraticCurveTo(SX*.66,176,SX+16,190);tk.lineTo(100,280);tk.lineTo(-100,280);tk.lineTo(-SX-16,190);tk.quadraticCurveTo(-SX*.66,176,-SX*.62,140);x.fillStyle=c;x.fill(tk);x.strokeStyle=INK;x.lineWidth=4;x.stroke(tk);if(ch>.1)ln(4.5,mix(c,"#1d1740",.2),[[-SX*.5,188+8*ch],[0,200+4*ch],[SX*.5,188+8*ch]],cl(ch*1.4));if(F>.2)ln(4.5,mix(c,"#1d1740",.2),[[-20,238],[0,244],[20,238]],F);x.restore();x.strokeStyle=INK;x.lineWidth=5;x.stroke(T)}
 /* shorts, with a belly over the waistband when heavy */
 const w1=28+5*le+30*F,w2=lx+13+13*le+14*F,q=new Path2D();q.moveTo(-w1,246);q.lineTo(w1,246);q.quadraticCurveTo(w2+3,272,w2,303-br);q.lineTo(3,303-br);q.lineTo(0,284);q.lineTo(-3,303-br);q.lineTo(-w2,303-br);q.quadraticCurveTo(-w2-3,272,-w1,246);q.closePath();part([q],sc,ss);
 ln(4,ss,[[w1-2,254],[w2-5,274],[w2-7,294]]);ln(4,ss,[[-w1+2,254],[-w2+5,274],[-w2+7,294]]);
 if(F>.3){const b=(F-.3)/.7,Y=241+7*b,c=m.top?mix(sc,sc==="#ffffff"?"#e5484d":"#ffffff",.88):sk,p=new Path2D();p.moveTo(-w1-4*b,232);p.quadraticCurveTo(-w1,Y+18*b,0,Y+20*b+wob);p.quadraticCurveTo(w1,Y+18*b,w1+4*b,232);x.fillStyle=c;x.fill(p);x.strokeStyle=INK;x.lineWidth=5;x.lineCap="round";x.stroke(p);if(!m.top){x.fillStyle=sd;x.fill(E(0,235,4,3.4))}}
 if(fm>=7){const w=w1+3;part([B(-w,238,2*w,17,6)],"#a8663a","#7d4524");part([B(-11,235,22,23,5)],"#ffd34d","#d99a1c",3.5)}
 if(e>=.5)arms();
 head(m,{sk,sd,hl,hc,hd},F,sh,bd,t,o);x.restore()}
function head(m,c,F,sh,bd,t,o){
 x.save();x.translate(0,(1-sh)*3+(still?0:Math.sin(t/480+.6)*1.2));x.rotate(still?0:Math.sin(t/900)*.02);const st=OPT.hair[m.hair],j=9*F;
 if(st==="Long")part([sym([[0,8],[48,20],[66,70],[62,128],[40,146],[0,140]])],c.hd,mix(c.hd,"#000000",.2));
 part([E(-55-j*.6,86,11,12),E(55+j*.6,86,11,12)],c.sk,c.sd);
 const H=sym([[0,20],[36,27],[54,58],[54+j*.7,90],[42+j,118],[20+j*.5,132+j*.3],[0,134+j*.4]]);part([H],c.sk,c.sd);x.save();x.clip(H);
 if(st==="Buzz"){x.fillStyle=c.hc;x.fill(new Path2D("M-80 0H80V74L50 70Q46 52 30 50H-30Q-46 52 -50 70L-80 74Z"))}
 if(m.beard){const q=new Path2D("M-80 84L-47 84Q-40 104 -18 103Q0 97 18 103Q40 104 47 84L80 84V160H-80Z");x.globalAlpha=m.beard===1?.28:1;x.fillStyle=c.hc;x.fill(q);x.globalAlpha=1}
 if(F>.35&&!m.beard)ln(4,c.sd,[[-16,127],[0,132],[16,127]],F);x.restore();
 /* face: unsure on day one, proud by the end, delighted whenever something grows */
 const joy=o.joy>.15,bl=!still&&t%3700<120;x.fillStyle="#ff6b6b";x.globalAlpha=.32+o.joy*.3;x.fill(E(-34,101,9,6));x.fill(E(34,101,9,6));x.globalAlpha=1;
 for(const s of[-1,1]){if(joy)ln(5.5,INK,[[s*20-8,88],[s*20,76],[s*20+8,88]]);else if(bl)ln(5,INK,[[s*20-7,86],[s*20+7,86]]);else{x.fillStyle=INK;x.fill(E(s*20,85,7,9.5));x.fillStyle="#fff";x.fill(E(s*20+2.4,81,2.7,3.2))}
  const y=66-o.joy*5,k=bd<.12?-4:bd>.5?4:1;ln(6,m.hair===5?mix(c.sk,INK,.7):c.hd,[[s*11,y+k],[s*20,y-3],[s*30,y-(k>2?1:-1)]])}
 ln(4.5,c.sd,[[-3,97],[1,101],[5,97]]);
 if(joy){const q=new Path2D("M-13 107Q0 104 13 107Q12 124 0 124Q-12 124 -13 107Z");x.fillStyle=INK;x.fill(q);x.save();x.clip(q);x.fillStyle="#ff7a7a";x.fill(E(0,124,9,7));x.fillStyle="#fff";x.fillRect(-14,103,28,6.5);x.restore()}
 else if(bd<.12)ln(4.5,INK,[[-7,113],[0,111],[8,113]]);else if(bd<.5)ln(4.5,INK,[[-9,110],[0,118],[10,109]]);else{const q=new Path2D("M-12 108Q2 112 14 105Q12 119 0 119Q-9 118 -12 108Z");x.fillStyle="#fff";x.fill(q);x.strokeStyle=INK;x.lineWidth=4;x.lineJoin="round";x.stroke(q)}
 /* hair */
 const hair=ps=>part(ps,c.hc,c.hd);
 if(st==="Spikes")hair([spl([[-55,70],[-62,38],[-50,40],[-48,10],[-30,20],[-16,-6],[0,13],[20,-6],[28,17],[50,8],[49,36],[62,40],[55,70],[44,50],[24,46],[8,54],[-8,45],[-26,53],[-44,50]],.45)]);
 if(st==="Swoop")hair([spl([[-56,74],[-62,40],[-46,12],[-8,-4],[36,-6],[66,10],[60,30],[57,72],[48,54],[34,42],[4,50],[-26,46],[-46,54]],.95)]);
 if(st==="Curls")hair([[-52,56,13],[-54,36,14],[-38,18,16],[-14,8,17],[14,8,17],[38,18,16],[54,36,14],[52,56,13],[-26,36,14],[0,34,15],[26,36,14]].map(a=>E(a[0],a[1],a[2])));
 if(st==="Long")hair([spl([[0,40],[-22,48],[-44,64],[-58,92],[-63,60],[-50,22],[0,6],[50,22],[63,60],[58,92],[44,64],[22,48]],.9)]);
 if(o.form>=3&&o.form<9){x.save();const b=sym([[0,-10],[62,10],[59,58],[57,80],[0,90]]);x.beginPath();x.rect(-70,40,140,15);x.clip();x.fillStyle="#e5484d";x.fill(b);x.restore();for(const y of[40,55])ln(4,INK,[[-58,y],[0,y+1],[58,y]])}
 if(o.form>=9){const q=new Path2D("M-36 22L-43 -20L-20 -4L0 -31L20 -4L43 -20L36 22Q0 30 -36 22Z");part([q],"#ffd34d","#e09f1f");for(const [a,b,k]of[[-22,11,"#e5484d"],[0,13,"#3e7bfa"],[22,11,"#e5484d"]]){x.fillStyle=k;x.fill(E(a,b,4.5))}}
 x.restore()}
/* ---------- Motion: springs, so growth overshoots and settles like jelly ---------- */
let cur=null,vel={},want=null,last=0,poke=0,pv=0,flexT=0,flex=0,joyT=0,joy=0,pump={},bits=[],tags=[],ring=0,shown=0;
const toss=(w,h,n,L)=>{if(still)return;const C=L?[L.ink,L.acc,L.ok,L.ink]:["#ffffff","#ffd34d","#ff6b6b","#1d1722"];for(let i=0;i<n;i++){const a=-Math.PI*Math.random(),s=.12+Math.random()*.34;bits.push({x:w/2+(Math.random()-.5)*w*.3,y:h*.55,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6,w:(Math.random()-.5)*.02,s:5+Math.random()*7,l:900+Math.random()*700,k:i%3,c:C[i%4]})}};
function cheer(ms=1500){const n=performance.now();flexT=n+ms;joyT=n+ms;pv=-.011}
/* Call every frame. m: look and starting numbers. v: progress, 0 to 1 each. Growth is spotted here and celebrated. */
function tick(cv,m,v,t,on={}){
 const dt=Math.min(40,t-last||16);last=t;const r=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}x=cv.getContext("2d");x.setTransform(r,0,0,r,0,0);
 if(!cur)cur={...v};if(!want){want={...v};shown=form(v)}
 const up=on.quiet?[]:GROUPS.filter(([k])=>v[k]>want[k]+1e-6);if(up.length){cheer(1700);for(const [k]of up)pump[k]=1;toss(w,h,14,on.pal);tags=up.slice(0,3).map(([k,n],i)=>({s:`${n} +${((v[k]-want[k])*100).toFixed(1)}%`,l:1700+i*120,y:h*.66+i*25}));on.grow?.(up)}
 const fm=form(v);if(!on.quiet&&fm>shown){ring=1;toss(w,h,70,on.pal);cheer(2600);on.form?.(fm)}if(!on.quiet){shown=fm;want={...v}}
 for(const [k]of GROUPS){if(still){cur[k]=v[k];continue}for(let i=0;i<2;i++){const d=dt/2000;vel[k]=(vel[k]||0)+((v[k]-cur[k])*130-(vel[k]||0)*11)*d;cur[k]+=vel[k]*d}pump[k]=(pump[k]||0)*Math.exp(-dt/520)}
 for(let i=0;i<2;i++){pv+=(-poke*.00042-pv*.013)*dt/2;poke+=pv*dt/2}if(still)poke=0;flex+=((t<flexT?1:0)-flex)*(still?1:1-Math.exp(-dt/85));joy+=((t<joyT?1:0)-joy)*(1-Math.exp(-dt/90));ring=Math.max(0,ring-dt/900);
 const k=h/480,cx=w/2,L=on.pal;
 if(L){/* in the app: its own theme colours, one soft spotlight and a thin accent ring for progress to the next form */
  x.fillStyle=L.bg;x.fillRect(0,0,w,h);const R=Math.min(w/2-14,h*.455),b=build(cur)*10,to=b>=9.995?1:cl(b-Math.floor(b+1e-6));x.fillStyle=mix(L.bg,L.ink,.13);x.fill(E(cx,h*.5,R));x.fillStyle=mix(L.bg,L.ink,.2);x.fill(E(cx,h*.5,R*.8));
  x.lineCap="round";x.lineWidth=4;x.strokeStyle=mix(L.bg,L.ink,.2);x.stroke(E(cx,h*.5,R));if(!on.quiet&&to>.005){x.strokeStyle=L.acc;x.beginPath();x.arc(cx,h*.5,R,-Math.PI/2,-Math.PI/2+to*2*Math.PI);x.stroke()}
 }else{const bg=FIELD[fm-1];x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle="#ffffff24";x.save();x.translate(cx,h*.52);if(!still)x.rotate(t/9000);for(let i=0;i<10;i++){x.rotate(Math.PI/5);x.fill(new Path2D("M0 0L-70 -900L70 -900Z"))}x.restore();x.fillStyle=mix(bg,"#1d1722",.26);x.fill(E(cx,h*1.06,Math.max(w*.62,h*.7),h*.2))}
 if(ring){x.strokeStyle=L?L.acc:"#ffffff";x.lineWidth=26*ring;x.stroke(E(cx,h*.5,(1-ring)*w*.75,(1-ring)*w*.75))}
 if(fm>=10){for(let i=0;i<14;i++){const u=((still?0:t/2600)+i*.37)%1;x.globalAlpha=Math.sin(u*3.14);x.fillStyle="#fff6c9";x.fill(star(cx+((i*71%220)-110)*k,h*(.95-u*.8),(9-u*5)*k*1.2,4,.35))}x.globalAlpha=1}
 x.fillStyle="#1d172240";x.fill(E(cx,h-29*k,(62+20*cur.le+22*fat(m))*k,10*k));x.save();x.translate(cx,h-30*k);x.scale(k*(1-poke*.05),k*(1+poke*.05));x.translate(0,-400);body(m,cur,fat(m),t,{pump,flex,joy,form:fm});x.restore();
 bits=bits.filter(b=>(b.l-=dt)>0);for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=.0007*dt;b.r+=b.w*dt;x.save();x.globalAlpha=cl(b.l/300);x.translate(b.x,b.y);x.rotate(b.r);x.fillStyle=b.c;b.k===2?x.fill(star(0,0,b.s)):b.k?x.fill(E(0,0,b.s*.5)):x.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);x.restore()}
 tags=tags.filter(g=>(g.l-=dt)>0);x.textAlign="center";x.textBaseline="middle";x.font="700 19px Geist,Inter,system-ui,sans-serif";for(const g of tags){g.y-=dt*.012;x.globalAlpha=cl(g.l/300);x.lineWidth=6;x.lineJoin="round";x.strokeStyle=INK;x.strokeText(g.s,cx,g.y);x.fillStyle="#fff";x.fillText(g.s,cx,g.y)}x.globalAlpha=1}
return{busy:t=>t<flexT+400||t<joyT+400||bits.length>0||tags.length>0||ring>0||Math.abs(pv)>.0004||!cur||t-last>400,OPT,NAMES,GROUPS,PRIZE,FIELD,fat,zero,build,form,tick,cheer,seed(v){cur={...v};want={...v};shown=form(v);bits=[];tags=[]},_draw(c,m,v,f=0){x=c;body(m,v,fat(m),900,{pump:{},flex:f,joy:0,form:form(v)})}};
})();
