/* The character, its gear, pets, backdrops and the bosses. Everything is drawn on canvas; x is the canvas being drawn to. */
const OPT={skin:["#f3cda9","#dda878","#b97c4e","#8a5533","#583521"],hc:["#1c1714","#4a2d1b","#8d5a2f","#d8b065","#b8b8b8"],sh:["#ededed","#33363d","#a83240","#2f5fa8","#3b7a50"],hair:["Buzz","Crop","Quiff","Curls","Long","Bald"],beard:["None","Stubble","Full"]};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const SHOES={std:["#f2f2f2","#ec964e","#cfcfcf"],red:["#d3383d","#f2f2f2","#7d1a20"],volt:["#c8ff3d","#111111","#6f9a00"],goldk:["#e9b949","#ffffff","#8f6413"]};
let x=null;
const star=(cx,cy,r,n=5,k=.45)=>{const q=new Path2D();for(let i=0;i<2*n;i++){const a=-Math.PI/2+i*Math.PI/n,m=i%2?r*k:r;q.lineTo(cx+Math.cos(a)*m,cy+Math.sin(a)*m)}q.closePath();return q};
const box=(a,b,w,h,r=4)=>{const q=new Path2D();q.roundRect(a,b,w,h,r);return q};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hex(a),B=hex(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")};
const al=(h,a)=>{const v=hex(h);return`rgba(${v},${cl(a)})`};
function spl(p,k=1){const q=new Path2D(),n=p.length;q.moveTo(...p[0]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];q.bezierCurveTo(b[0]+(c[0]-a[0])/6*k,b[1]+(c[1]-a[1])/6*k,c[0]-(d[0]-b[0])/6*k,c[1]-(d[1]-b[1])/6*k,c[0],c[1])}q.closePath();return q}
const sym=r=>spl([...r,...r.slice().reverse().filter(p=>p[0]>0).map(p=>[-p[0],p[1]])]);
const ell=(cx,cy,a,b,r=0)=>{const q=new Path2D();q.ellipse(cx,cy,a,b,r,0,7);return q};
const line=(w,c,...p)=>{x.beginPath();x.moveTo(...p[0]);p.length>2?x.quadraticCurveTo(...p[1],...p[2]):x.lineTo(...p[1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap="round";x.stroke()};
const limb=(a,b,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,at=(t,o)=>[a[0]+dx*t+nx*o,a[1]+dy*t+ny*o];return spl([...w.map(v=>at(v[0],v[1])),...w.slice().reverse().map(v=>at(v[0],-v[2]))])};
const grad=(y0,y1,a,b)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function figure(p,o,t,flex,glow,g={},pose){
 const {ch,sh,ar,ba,co,le}=p,d=p.lean,big=cl((o.lb*703/o.inch**2-20)/9,0,2),f=(1-d)*(.35+big*.75),def=cl((d-.28)*1.7);
 const sk=o.skinHex||OPT.skin[o.skin],hi=mix(sk,"#ffffff",.16),lo=mix(sk,"#2a0f08",.34),dk=mix(sk,"#1a0805",.6),hc=o.hcHex||OPT.hc[o.hc],hh=mix(hc,"#ffffff",.16),sc=OPT.sh[o.sh],sd=mix(sc,"#000000",.32),gold="#e9b949";
 const br=calm?0:Math.sin(t/900)*1.3;
 const shade=(q,y0,y1)=>{x.fillStyle=grad(y0,y1,hi,mix(sk,lo,.45));x.fill(q)},edge=q=>{x.strokeStyle=dk;x.lineWidth=3;x.lineJoin="round";x.stroke(q)};
 const inside=(q,fn)=>{x.save();x.clip(q);fn();x.restore()};
 const lx=(v,y)=>v+Math.max(0,y-268)*.07;
 /* legs */
 for(const s of[-1,1]){x.save();x.scale(s,1);
  const L=[[37+5*f+3*le,240],[42+11*le+7*f,288],[37+9*le+6*f,328],[28+3*le+2*f,362],[30+8*le+2*f,393],[24+3*le+f,428],[18,456],[8,456],[8-2*le,425],[7-3*le,392],[10-le,362],[4-2*le,322],[1,274]].map(([a,b])=>[lx(a,b),b]),q=spl(L);
  const shoe=spl([[lx(7,456)-1,448],[lx(19,456)+1,448],[lx(23,456)+3,462],[lx(27,460)+6,475],[lx(16,470),479],[lx(4,470),476],[lx(4,456),462]]);
  edge(q);shade(q,250,470);inside(q,()=>{x.fillStyle=al(lo,.38);x.fill(ell(lx(3,390),380,9,90));
   x.fillStyle=al(hi,.35+.3*le);x.fill(ell(lx(23,335),338,8+4*le,22));
   line(2,al(dk,.2+.5*def*le),[lx(11,335),325],[lx(11,350),342],[lx(15,358),354]);line(2,al(dk,.2+.5*def*le),[lx(33+5*le,335),325],[lx(32+3*le,345),345],[lx(26,356),354]);
   line(2.2,al(dk,.3),[lx(13,365),366],[lx(19,372),373],[lx(26,366),366]);
   x.fillStyle=al(hi,.4);x.fill(ell(lx(25+4*le,395),394,3+2*le,20));line(2,al(dk,.15+.5*le),[lx(18,390),382],[lx(17,405),410],[lx(21+2*le,415),424])});
  const SH=SHOES[g.shoes]||SHOES.std;x.fillStyle="#d9d9d9";x.fillRect(lx(7.5,450),438,11.5,14);edge(shoe);x.fillStyle=SH[0];x.fill(shoe);inside(shoe,()=>{x.fillStyle=SH[1];x.fillRect(0,472,60,10);x.fillStyle=SH[2];x.fillRect(lx(9,456),455,10,3);x.fillRect(lx(9,456),461,12,3)});
  x.restore()}
 /* neck and torso */
 x.save();x.translate(0,br*.5);
 const T=sym([[0,70],[11+4*sh,72],[12+5*sh,86],[27+6*sh,95-4*sh],[45+10*sh,102],[45+9*sh+3*ch,130],[43+13*ba+5*f,156],[37+6*ba+9*f,182],[31+3*co+13*f-2*def,207],[36+8*f,236],[37+6*f+3*le,256],[14,272],[0,275]]);
 edge(T);shade(T,80,280);
 inside(T,()=>{
  x.fillStyle=al(dk,.38);x.fill(ell(0,79,17,10));
  for(const s of[-1,1]){x.save();x.scale(s,1);
   line(2,al(dk,.3+.25*def),[5,98],[18,96],[34,99]);
   x.fillStyle=al(lo,.3+.3*ba);x.fill(spl([[46+13*ba+5*f,140],[36+4*ba,158],[31+3*f,190],[40+14*f,196],[60,160]]));
   const P=spl([[2,112],[20,105],[42+8*sh,110],[42+5*ch,130],[26+4*ch,144+7*ch+3*f],[8,144+6*ch+2*f],[2,136+3*ch]]);
   x.save();x.translate(0,3+3*ch);x.fillStyle=al(dk,.25+.5*ch+.12*def);x.fill(P);x.restore();
   x.fillStyle=grad(105,152,mix(sk,hi,.95),mix(sk,lo,.12+.2*ch));x.fill(P);
   x.fillStyle=al("#ffffff",.05+.12*ch);x.fill(ell(23,119,14,7+3*ch,.1));
   x.fillStyle=al(dk,.55);x.fill(ell(29+3*ch,136+4*ch,2.7,2));
   for(let i=0;i<3;i++){const y=161+i*16.5,w=13+2.5*co-i*.8,q=new Path2D();q.roundRect(1.4,y,w,13.5+co,5);x.save();x.translate(.5,1.8);x.fillStyle=al(dk,def*(.3+.6*co));x.fill(q);x.restore();x.fillStyle=al(hi,def*(.35+.6*co));x.fill(q)}
   line(2,al(dk,def*.55),[22+3*co,160],[25+3*co,190],[20,222]);line(2.4,al(dk,def*.65),[34+8*f,222],[24,236],[12,252]);
   if(def>.4)for(let i=0;i<3;i++)line(2,al(dk,(def-.4)*.9),[31+4*ba-i*2,157+i*9],[34+4*ba-i*2,160+i*9],[39+6*ba-i*3,158+i*9]);
   x.restore()}
  line(2,al(dk,.25+.4*ch),[0,110],[0,142]);line(1.8,al(dk,def*.5),[0,150],[0,205]);
  x.fillStyle=al(dk,.6);x.fill(ell(0,213,1.8,2.8));
  if(f>.45)line(2,al(dk,(f-.45)*.7),[-24,222+3*f],[0,234+4*f],[24,222+3*f]);
 });
 x.restore();
 /* shorts */
 const hem=316;for(const s of[-1,1]){x.save();x.scale(s,1);const q=new Path2D(),oy=lx(43+10*le+7*f,hem)+4;q.moveTo(-1,236);q.lineTo(36+9*f+2*le,235);q.quadraticCurveTo(46+11*le+8*f,270,oy,hem);q.quadraticCurveTo(26,hem+6,lx(2,hem),hem-1);q.quadraticCurveTo(2,292,-1,280);q.closePath();edge(q);x.fillStyle=grad(235,hem,mix(sc,"#ffffff",.08),sd);x.fill(q);inside(q,()=>{line(5,g.belt==="champ"?gold:mix(sc,sc==="#ededed"?"#000000":"#ffffff",.55),[38+9*f+3*le,236],[46+11*le+8*f,272],[oy-2,hem+4]);line(2,al("#000000",.25),[12,262],[17,278],[14,300])});x.restore()}
 x.fillStyle=mix(sc,"#000000",.45);const wb=new Path2D();wb.roundRect(-(37+9*f+2*le),231,2*(37+9*f+2*le),9,3);x.fill(wb);
 if(g.belt){const champ=g.belt==="champ";const w=36+10*f+2*le,b=new Path2D();b.roundRect(-w,212,2*w,22,5);edge(b);x.fillStyle=champ?"#1c1c1c":"#6b3f22";x.fill(b);line(1.4,"rgba(255,255,255,.3)",[-w+4,216],[w-4,216]);line(1.4,"rgba(255,255,255,.3)",[-w+4,230],[w-4,230]);if(champ){x.fillStyle="#a87414";x.fill(ell(0,223,24,17));x.fillStyle=gold;x.fill(ell(0,222,21,14.5));x.fillStyle="#fff3c4";x.fill(star(0,222,9));for(const s of[-1,1]){x.fillStyle=gold;x.fill(ell(s*(w-7),223,5.5,7))}}else{x.strokeStyle=gold;x.lineWidth=3.5;x.strokeRect(-9,215,18,16)}}
 neck(g.neck,sh,dk);
 /* head */
 x.save();x.translate(0,br*.6);head(o,{sk,hi,lo,dk,hc,hh},f,d,t,g,flex);x.restore();
 /* arms */
 const A=[],hands=[];for(const s of[-1,1]){x.save();x.translate(0,br*.6);x.scale(s,1);
  const e=flex,PO=pose?pose(s):[13+4*ba+85*e,7+192*e],a1=PO[0]*Math.PI/180,a2=PO[1]*Math.PI/180,S=[45+10*sh,113],E=[S[0]+73*Math.sin(a1),S[1]+73*Math.cos(a1)],R=[E[0]+62*Math.sin(a2),E[1]+62*Math.cos(a2)];
  /* positive side of a limb is the inside when hanging, and the top when flexed */
  const bi=11+7*ar+4*f,up=limb(S,E,[[-.08,8+3*sh,8+3*sh],[.2,12+5*ar+3*f,12+5*ar+3*f],[.55,bi+e*(2+9*ar),bi+3*ar],[.9,9+2*ar+f,9+2*ar+f],[1.06,6,6]]);
  const fo=limb(E,R,[[-.08,6,6],[.12,9.5+2*ar+f,9.5+2*ar+f],[.36,10+4*ar+f,10.5+4*ar+f],[.8,7.5+ar,7.5+ar],[1.05,6.5,6.5]]);
  const u=[(R[0]-E[0])/62,(R[1]-E[1])/62],hd=ell(R[0]+u[0]*10,R[1]+u[1]*10,9,11,Math.atan2(u[1],u[0])-Math.PI/2),dl=ell(S[0]+1+2*sh,S[1]-1,13+8*sh,17+7*sh,-.35-e*.7);
  for(const q of[hd,fo,up])edge(q);x.save();x.beginPath();x.rect(S[0]+2,-200,300,900);x.clip();edge(dl);x.restore();
  const y0=Math.min(S[1],R[1])-20,y1=Math.max(E[1],R[1])+20;for(const q of[hd,fo,up])shade(q,y0,y1);
  const mid=t=>[S[0]+(E[0]-S[0])*t,S[1]+(E[1]-S[1])*t],n=[-(E[1]-S[1])/73,(E[0]-S[0])/73],off=(t,w)=>{const m=mid(t);return[m[0]+n[0]*w,m[1]+n[1]*w]};
  inside(up,()=>{const an=Math.atan2(E[1]-S[1],E[0]-S[0]);const B=off(.58,1+e*4*ar);x.fillStyle=al(dk,.12+.35*ar);x.fill(ell(B[0]+1,B[1]+2,24,8+6*ar,an));x.fillStyle=al(hi,.55+.4*ar);x.fill(ell(B[0],B[1],22,7+6*ar,an));line(2,al(dk,.15+.45*def),off(.35,-6-4*ar),off(.6,-7-5*ar),off(.88,-3))});
  inside(fo,()=>{line(2,al(dk,.12+.4*def*ar),[E[0]+u[0]*10,E[1]+u[1]*10],[E[0]+u[0]*28+3,E[1]+u[1]*28],[E[0]+u[0]*46,E[1]+u[1]*46]);if(def>.55)line(1.6,al("#4a5a78",(def-.55)*.7),[E[0]+u[0]*14+4,E[1]+u[1]*14],[E[0]+u[0]*30-2,E[1]+u[1]*30],[E[0]+u[0]*52+2,E[1]+u[1]*52])});
  x.fillStyle=grad(S[1]-22,S[1]+26,hi,mix(sk,lo,.4+.2*sh));x.fill(dl);inside(dl,()=>{x.fillStyle=al("#ffffff",.06+.13*sh);x.fill(ell(S[0]+1,S[1]-8,8+3*sh,6+3*sh));if(def>.25)line(1.8,al(dk,def*.4*sh+.08),[S[0]-4,S[1]-10],[S[0]-5,S[1]+4],[S[0]+1,S[1]+20])});
  /* fist */line(1.6,al(dk,.5),[R[0]+u[0]*8-4,R[1]+u[1]*8],[R[0]+u[0]*8+4,R[1]+u[1]*8]);
  if(g.wrist==="wraps"||g.wrist==="cuffs"){const a=[R[0]-u[0]*7,R[1]-u[1]*7],b=[R[0]+u[0]*3,R[1]+u[1]*3];x.lineCap="butt";x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineWidth=19+2*ar;x.strokeStyle=g.wrist==="cuffs"?gold:"#ec964e";x.stroke()}
  if(g.wrist==="gloves"){const q=ell(R[0]+u[0]*11,R[1]+u[1]*11,14,17,Math.atan2(u[1],u[0])-Math.PI/2);edge(q);x.fillStyle="#d3383d";x.fill(q);x.fillStyle="#ffffff55";x.fill(ell(R[0]+u[0]*14-4,R[1]+u[1]*14,4,6));x.lineCap="butt";x.beginPath();x.moveTo(R[0]-u[0]*8,R[1]-u[1]*8);x.lineTo(R[0]+u[0]*1,R[1]+u[1]*1);x.lineWidth=21;x.strokeStyle="#f2f2f2";x.stroke()}
  hands.push([(R[0]+u[0]*10)*s,R[1]+u[1]*10]);
  if(s>0)A.push(mid(.55));x.restore()}
 /* glow on whatever was just trained */
 if(glow){x.save();x.globalCompositeOperation="lighter";const at={ch:[[22,126,30]],sh:[[48+10*sh,110,28]],ar:[[A[0][0],A[0][1],30]],ba:[[44+10*ba,160,28]],co:[[0,188,34]],le:[[28,330,36],[28,395,26]]};for(const k in glow.m)for(const [a,b,r]of at[k])for(const s of k==="co"?[1]:[-1,1]){const g=x.createRadialGradient(a*s,b,0,a*s,b,r);g.addColorStop(0,`rgba(255,130,40,${glow.a*.75})`);g.addColorStop(1,"rgba(255,130,40,0)");x.fillStyle=g;x.fillRect(a*s-r,b-r,2*r,2*r)}x.restore()}
 return hands
}
function head(o,c,f,d,t,g,flex){
 const j=2.6*f-1.5*d,F=sym([[0,5],[18,9],[25,26],[24,44],[19+j,60],[9+j*.6,71],[0,73]]),hr=OPT.hair[o.hair],st=["cap","beanie","horns"].includes(g.head)&&hr!=="Bald"&&hr!=="Long"?"Buzz":hr;
 const ink=q=>{x.strokeStyle=c.dk;x.lineWidth=3;x.stroke(q)};
 if(st==="Long"){const q=sym([[0,-3],[24,3],[32,28],[31,60],[33,88],[20,92],[0,84]]);x.strokeStyle=mix(c.hc,"#000000",.4);x.lineWidth=3;x.stroke(q);x.fillStyle=mix(c.hc,"#000000",.2);x.fill(q)}
 for(const s of[-1,1]){const e=ell(s*26,40,4.5,7.5,s*.12);ink(e);x.fillStyle=mix(c.sk,c.lo,.3);x.fill(e)}
 ink(F);x.fillStyle=grad(8,74,c.hi,mix(c.sk,c.lo,.3));x.fill(F);
 x.save();x.clip(F);
 for(const s of[-1,1]){x.fillStyle=al(c.lo,.15+.4*d);x.fill(spl([[s*25,46],[s*17,53],[s*13,66],[s*24,70]]))}
 if(o.beard){const q=new Path2D();q.moveTo(-27,38);q.quadraticCurveTo(-21,52,-10,53);q.quadraticCurveTo(0,48.5,10,53);q.quadraticCurveTo(21,52,27,38);q.lineTo(27,80);q.lineTo(-27,80);q.closePath();x.fillStyle=al(c.hc,o.beard===1?.32:.96);x.fill(q)}
 x.restore();
 const bl=!calm&&t%4200<130;
 for(const s of[-1,1]){if(bl)line(2,c.dk,[s*6,39],[s*15,39]);else{x.fillStyle=o.eye||"#fff";x.fill(ell(s*10.5,39,5,3.5));x.fillStyle="#2b1d16";x.fill(ell(s*10.2,39,2.7,3));x.fillStyle="#fff";x.fill(ell(s*10.2+1,38,.9,.9));line(2,c.dk,[s*5.2,37],[s*10.5,33.6],[s*16,37.4])}
  line(3.2,o.hair===5?mix(c.sk,"#1a0805",.65):mix(c.hc,c.dk,.25),[s*5,31-flex],[s*11,27.5],[s*17.5,31])}
 line(2,al(c.dk,.55),[-3.5,50],[0,52],[3.5,50]);line(1.6,al(c.dk,.25),[2.4,40],[4,46],[3.4,49]);
 line(2.4,o.beard===2?"#c98678":mix(c.dk,"#7a2c22",.4),[-7,58],[1,60.5+2.5*flex],[8,57]);
 x.fillStyle=c.hc;const top=(p,k)=>{const q=spl(p,k);x.strokeStyle=mix(c.hc,"#000000",.45);x.lineWidth=2.4;x.stroke(q);x.fillStyle=grad(-10,28,c.hh,c.hc);x.fill(q);return q};
 if(st==="Buzz")top([[-26,30],[-25,13],[-12,2],[12,2],[25,13],[26,30],[21,20],[10,15],[-10,15],[-21,20]],.9);
 if(st==="Crop"){top([[-27,33],[-27,12],[-14,-3],[12,-4],[27,10],[27,33],[22,23],[14,20],[7,24],[0,19],[-7,24],[-14,19],[-22,23]],.8)}
 if(st==="Quiff"){top([[-26,34],[-27,14],[-24,0],[-8,-9],[14,-12],[29,-3],[27,14],[26,34],[22,20],[8,14],[-8,17],[-21,20]],1);for(const i of[0,1,2])line(1.6,al("#000000",.25),[-14+i*11,12-i*2],[-10+i*12,1-i*2],[2+i*11,-4-i])}
 if(st==="Curls"){for(const pass of[0,1])for(const [a,b,r]of[[-24,22,7],[-25,11,8],[-18,1,9],[-6,-5,10],[8,-5,10],[19,1,9],[26,11,8],[24,22,7],[-12,12,8],[1,9,9],[13,12,8]]){if(!pass){x.fillStyle=mix(c.hc,"#000000",.45);x.fill(ell(a,b,r+1.5,r+1.5))}else{x.fillStyle=c.hc;x.fill(ell(a,b,r,r));x.beginPath();x.arc(a,b,r*.55,3.4,5.6);x.lineWidth=1.8;x.strokeStyle=c.hh;x.stroke()}}}
 if(st==="Long")top([[0,12],[-12,17],[-23,34],[-29,50],[-30,24],[-20,1],[0,-5],[20,1],[30,24],[29,50],[23,34],[12,17]],.9);
 hat(g.head,t);
 if(g.eyes==="shades"){x.fillStyle="#0c0c0c";for(const s of[-1,1]){const q=new Path2D();q.roundRect(s>0?2:-20,33,18,12,4);x.fill(q);line(1.8,"#ffffff66",[s*11-4,41],[s*11+1,35.5])}line(3,"#0c0c0c",[-25,36],[25,36])}
 if(g.eyes==="visor"){const q=new Path2D();q.roundRect(-26,31,52,14,6);x.fillStyle=grad(31,45,"#4df0ff","#8a4dff");x.fill(q);x.fillStyle="#ffffffaa";x.fillRect(-20+((t/14)%40),32,5,12);x.lineWidth=2;x.strokeStyle="#101820";x.stroke(q)}
}

function neck(n,sh,dk){
 if(n==="chain"){for(let i=0;i<=16;i++){const u=i/16*2-1;x.fillStyle=i%2?"#e9b949":"#c48f22";x.fill(ell(u*(21+3*sh),94+(1-u*u)*27,3,3))}x.fillStyle="#fff3c4";x.fill(star(0,126,6))}
 if(n==="towel"){x.fillStyle="#f4f4f4";for(const s of[-1,1]){const q=spl([[s*8,88],[s*24,91],[s*32,104],[s*31,170],[s*15,172],[s*14,110]],.6);x.strokeStyle="#999";x.lineWidth=2;x.stroke(q);x.fill(q);line(3,"#6cb4ff",[s*16,160],[s*30,159])}}
 if(n==="medal"){for(const s of[-1,1])line(5,"#3d7be0",[s*22,94],[0,140]);x.fillStyle="#a87414";x.fill(ell(0,149,13,13));x.fillStyle="#e9b949";x.fill(ell(0,148,11,11));x.fillStyle="#fff3c4";x.fill(star(0,148,7))}}
function hat(n,t){const out=q=>{x.strokeStyle="#0008";x.lineWidth=2.5;x.stroke(q)};
 if(n==="band"){x.save();x.beginPath();x.rect(-29,15,58,10);x.clip();x.fillStyle="#ec964e";x.fill(sym([[0,-2],[24,5],[27.5,24],[26,46],[0,60]]));x.restore()}
 if(n==="cap"){const q=spl([[-28,22],[-26,2],[-10,-12],[10,-12],[26,2],[28,22],[0,19]],.9);out(q);x.fillStyle="#d3383d";x.fill(q);const b=spl([[-24,20],[0,15],[24,20],[30,27],[0,24],[-30,27]],.8);out(b);x.fillStyle="#8d2025";x.fill(b);x.fillStyle="#fff";x.fill(star(0,4,7))}
 if(n==="beanie"){const q=spl([[-28,16],[-24,-6],[0,-18],[24,-6],[28,16]],.9);out(q);x.fillStyle="#2f5fa8";x.fill(q);const b=box(-29,10,58,13,6);out(b);x.fillStyle="#4b80d0";x.fill(b);x.fillStyle="#f4f4f4";x.fill(ell(0,-19,8,8))}
 if(n==="crown"){const q=new Path2D("M-26 14L-31-15L-14-3L0-24L14-3L31-15L26 14Z");out(q);x.fillStyle=grad(-24,14,"#ffe28a","#d59a22");x.fill(q);for(const [a,b,c]of[[-31,-16,"#ff5a6c"],[0,-25,"#4df0ff"],[31,-16,"#ff5a6c"],[0,5,"#ff5a6c"]]){x.fillStyle=c;x.fill(ell(a,b,3.6,3.6))}}
 if(n==="horns"){for(const s of[-1,1]){const q=spl([[s*22,8],[s*40,-2],[s*44,-28],[s*52,-4],[s*42,16],[s*24,20]],.9);out(q);x.fillStyle="#efe3c8";x.fill(q)}const q=spl([[-28,22],[-24,-2],[0,-14],[24,-2],[28,22]],.9);out(q);x.fillStyle=grad(-14,22,"#b9c0c9","#6d7681");x.fill(q);x.fillStyle="#e9b949";x.fillRect(-28,15,56,6)}
 if(n==="halo"){const y=-22+(calm?0:Math.sin(t/500)*2);x.lineWidth=9;x.strokeStyle="#ffe28a44";x.stroke(ell(0,y,24,6));x.lineWidth=4;x.strokeStyle="#ffe28a";x.stroke(ell(0,y,24,6))}}
function pet(n,t){if(!n)return;const b=calm?0:Math.abs(Math.sin(t/330))*9;x.save();x.translate(-104,452);x.fillStyle="#0007";x.fill(ell(0,20,22-b/2,5));x.translate(0,-b);const eyes=(y,d)=>{for(const s of[-1,1]){x.fillStyle="#fff";x.fill(ell(s*d,y,4.5,5));x.fillStyle="#111";x.fill(ell(s*d+1,y+.5,2.3,2.8))}};
 if(n==="buddy"){x.fillStyle="#8b929c";x.fill(box(-20,-6,40,12,4));for(const s of[-1,1]){x.fillStyle="#30343b";x.fill(box(s*24-9,-19,18,38,6));x.fillStyle="#4a505a";x.fill(box(s*24-9,-19,18,9,5))}x.fillStyle="#ec964e";x.fill(ell(0,-1,14,13));eyes(-3,5);line(2,"#111",[-4,5],[0,8],[4,5])}
 if(n==="shaker"){x.fillStyle="#dfe5ea";x.fill(box(-15,-22,30,40,7));x.fillStyle="#77dd8a";x.fill(box(-15,-2,30,20,7));x.fillStyle="#222";x.fill(box(-17,-31,34,11,5));x.fill(box(-5,-38,10,9,3));eyes(-8,6);line(2,"#111",[-4,2],[0,5],[4,2])}
 if(n==="dragon"){const f=calm?0:Math.sin(t/110)*9;for(const s of[-1,1]){x.fillStyle="#2f8f5b";x.fill(spl([[s*10,-6],[s*30,-26-f],[s*36,-8-f],[s*24,2]],.7))}x.fillStyle="#4fcf86";x.fill(ell(0,4,16,16));x.fill(ell(0,-16,14,12));x.fillStyle="#d8f7c0";x.fill(ell(0,8,9,10));x.fillStyle="#e9b949";for(const s of[-1,1])x.fill(spl([[s*6,-25],[s*11,-36],[s*13,-23]],.4));eyes(-17,5.5);if(!calm&&t%3000<500){x.fillStyle="#ff9b3d";x.fill(ell(20,-10,11,5));x.fillStyle="#ffe28a";x.fill(ell(17,-10,6,3))}}
 x.restore()}
const AURA={ember:["#ff7a2e","#ffb15c"],frost:["#5cc8ff","#d6f4ff"],bolt:["#b06bff","#f0dcff"],gold:["#e9b949","#fff3c4"]};
function aura(n,t){const c=AURA[n];if(!c)return;const g=x.createRadialGradient(0,210,30,0,210,250);g.addColorStop(0,al(c[0],.55));g.addColorStop(1,al(c[0],0));x.fillStyle=g;x.fillRect(-260,-60,520,560);
 if(n==="bolt"){x.lineJoin="round";for(let i=0;i<4;i++){if(!calm&&Math.sin(t/90+i*2.1)<.1)continue;const s=i%2?1:-1,y=90+i*85;x.beginPath();x.moveTo(s*85,y);x.lineTo(s*112,y+16);x.lineTo(s*96,y+24);x.lineTo(s*126,y+48);x.lineWidth=4;x.strokeStyle=c[i%2];x.stroke()}return}
 for(let i=0;i<22;i++){const u=((calm?0:t/2600)+i*.37)%1,a=(i*67%230)-115,y=460-u*430,r=(1-u)*7+1;x.fillStyle=al(c[i%2],Math.sin(u*3.14)*.8);n==="gold"?x.fill(star(a+Math.sin(u*7+i)*10,y,r+2,4,.35)):x.fill(ell(a+Math.sin(u*7+i)*10,y,r,n==="ember"?r*1.5:r))}}
/* Backdrops fill the whole stage */
function scene(n,w,h,t){const fade=()=>{const g=x.createLinearGradient(0,h*.72,0,h);g.addColorStop(0,"#0a0a0a00");g.addColorStop(1,"#0a0a0a");x.fillStyle=g;x.fillRect(0,h*.7,w,h*.31)};const R=(c,a,b,k,l)=>{x.fillStyle=c;x.fillRect(a*w,b*h,k*w,l*h)};
 if(!n||n==="dark"){const g=x.createRadialGradient(w/2,h*.47,0,w/2,h*.47,h*.45);g.addColorStop(0,"#2b2b2b");g.addColorStop(1,"#0a0a0a00");x.fillStyle=g;x.fillRect(0,0,w,h);return}
 if(n==="garage"){R("#34302d",0,0,1,.82);for(let i=0;i<7;i++)for(let j=0;j<9;j++){x.fillStyle=(i+j)%3?"#3c3733":"#413b36";x.fillRect((j-(i%2)/2)*w/8+1,i*h*.117+1,w/8-2,h*.117-2)}R("#1f1d1b",0,.82,1,.18);for(const a of[.1,.74]){R("#15171a",a,.24,.16,.012);R("#15171a",a,.42,.16,.012);for(const b of[.24,.42])for(let i=0;i<3;i++){x.fillStyle=["#ec964e","#6cb4ff","#d3383d"][i];x.fill(ell((a+.03+i*.05)*w,b*h-h*.022,h*.022,h*.022))}}}
 if(n==="roof"){x.fillStyle=grad(0,h,"#141036","#5a2a6b");x.fillRect(0,0,w,h);x.fillStyle="#f6eecb";x.fill(ell(w*.8,h*.16,h*.055,h*.055));for(let i=0;i<14;i++){const a=i/14,b=.34+((i*37)%30)/100;R("#0d0a1f",a,b,.066,1);for(let k=0;k<12;k++)if((i*7+k*5)%4<2)R("#ffcf6b",a+.012+(k%2)*.026,b+.03+(k>>1)*.06,.013,.02)}}
 if(n==="beach"){x.fillStyle=grad(0,h*.6,"#3a1c5c","#ff8a5c");x.fillRect(0,0,w,h*.6);x.fillStyle="#ffe08a";x.fill(ell(w/2,h*.5,h*.15,h*.15));x.fillStyle=grad(h*.52,h*.75,"#e0607a","#3b3f8f");x.fillRect(0,h*.52,w,h*.24);for(let i=0;i<9;i++)R("#ffd9a066",.36+((i*29)%14)/100+(calm?0:Math.sin(t/700+i)*.02),.54+i*.022,.16,.005);R("#c99a62",0,.75,1,.25);for(const s of[0,1]){x.save();x.translate(s?w*.95:w*.05,h*.75);x.scale(s?-1:1,1);line(h*.018,"#2a1626",[0,0],[h*.02,-h*.2],[h*.06,-h*.38]);for(let i=0;i<5;i++){const a=-2.9+i*.75;line(h*.016,"#1f2a2a",[h*.06,-h*.38],[h*.06+Math.cos(a)*h*.09,-h*.42+Math.sin(a)*h*.06],[h*.06+Math.cos(a)*h*.16,-h*.34+Math.sin(a)*h*.08])}x.restore()}}
 if(n==="volcano"){x.fillStyle=grad(0,h,"#1c0708","#7a1c10");x.fillRect(0,0,w,h);x.fillStyle="#2b0d0c";x.fill(new Path2D(`M0 ${h*.8}L${w*.34} ${h*.2}L${w*.44} ${h*.25}L${w*.56} ${h*.25}L${w*.66} ${h*.2}L${w} ${h*.8}Z`));x.fillStyle="#ff6a24";x.fill(ell(w*.5,h*.25,w*.07,h*.014));for(const s of[-1,1]){const X=v=>w*(.5+s*v);x.fill(new Path2D(`M${X(.03)} ${h*.25}L${X(.075)} ${h*.245}Q${X(.2)} ${h*.42} ${X(.24)} ${h*.56}T${X(.44)} ${h*.8}L${X(.3)} ${h*.8}Q${X(.22)} ${h*.66} ${X(.18)} ${h*.54}T${X(.03)} ${h*.25}Z`))}for(let i=0;i<16;i++){const u=((calm?0:t/3800)+i*.29)%1;x.fillStyle=al("#ffb15c",1-u);x.fill(ell(w*((i*61%100)/100),h*(.9-u*.85),2.4,2.4))}}
 if(n==="ring"){R("#0d1630",0,0,1,1);for(let i=0;i<5;i++){x.fillStyle="#ffffff12";x.fill(new Path2D(`M${w*(.1+i*.2)} 0L${w*(i*.2-.1)} ${h}L${w*(.3+i*.2)} ${h}Z`))}for(let i=0;i<60;i++){x.fillStyle=i%7?"#1b2a55":"#fff";x.fill(ell(w*((i*53%100)/100),h*(.34+((i*31)%22)/100),i%7?5:1.6,i%7?6:1.6))}R("#c9ced8",0,.8,1,.2);for(const [i,c]of["#d3383d","#f4f4f4","#3d7be0"].entries())R(c,0,.56+i*.075,1,.012);for(const a of[.02,.93])R("#e9b949",a,.52,.05,.3)}
 fade()}
/* ---------- Bosses: name, what it is, colour, shape, extra ---------- */
const BOSS=[["Snoozer","Lives in your alarm clock","#5b7fe0","slime","cap"],["Couch Golem","It has your spot saved","#a8683f","block","arms"],["Excuse Imp","Always has a good reason","#e0484f","orb","horns"],["Soda Slime","All fizz, no protein","#d24fc0","slime","fizz"],["Doom Scroller","Just one more video","#8a5cf0","ghost","phone"],["The Plateau","Nothing moves it. Almost.","#8c949e","block","rock"],["Doubt","It only talks","#2fb3a6","ghost","eyes"],["Skip Day","Shows up on Fridays","#f08a2e","orb","spikes"],["Fryer Fiend","Smells amazing","#e8b730","block","fries"],["Frostbite","Too cold to train today","#8fd6f5","orb","ice"],["Burnout","Went too hard on week one","#f0562e","slime","flame"],["Day One","Your old self. Go past it.","#1a1a1f","you",""]];
function boss(i,t,hurt,o,s0){const [, ,c,sp,ex]=BOSS[i%12],w=calm?0:Math.sin(t/420),dk=mix(c,"#000000",.45),hi=mix(c,"#ffffff",.3);
 x.save();x.fillStyle="#0007";x.fill(ell(0,4,86,13));x.translate(hurt*Math.sin(t/18)*9,0);x.scale(1+w*.02+hurt*.08,1-w*.025-hurt*.1);
 if(sp==="you"){x.scale(.72,.72);x.translate(0,-476);figure(s0,{...o,skinHex:"#25252d",hcHex:"#0c0c10",eye:"#ff4040",sh:1},t,(w+1)/2,null,{});x.restore();return}
 let q;if(sp==="slime")q=spl([[-84,0],[-80,-50],[-48,-112],[0,-134],[48,-112],[80,-50],[84,0],[40,4],[-40,4]]);if(sp==="block")q=box(-72,-134,144,134,22);if(sp==="orb")q=ell(0,-74,74,72);if(sp==="ghost")q=spl([[-66,-4],[-68,-80],[-42,-138],[0,-154],[42,-138],[68,-80],[66,-4],[44,-18],[22,0],[0,-18],[-22,0],[-44,-18]],.9);
 x.lineJoin="round";const out=(p,f)=>{x.strokeStyle=dk;x.lineWidth=6;x.stroke(p);x.fillStyle=f;x.fill(p)};
 if(ex==="arms")for(const s of[-1,1])out(box(s*78-20,-84,40,86,16),mix(c,"#000000",.15));
 if(ex==="horns")for(const s of[-1,1])out(spl([[s*30,-130],[s*62,-150],[s*66,-186],[s*84,-140],[s*58,-108]],.8),"#f0dcc0");
 if(ex==="spikes"||ex==="ice")for(let k=0;k<11;k++){const a=k/11*6.28+.2,b=.17,r=ex==="ice"?116+k%2*14:104;out(new Path2D(`M${Math.cos(a-b)*66} ${-74+Math.sin(a-b)*66}L${Math.cos(a)*r} ${Math.min(0,-74+Math.sin(a)*r)}L${Math.cos(a+b)*66} ${-74+Math.sin(a+b)*66}Z`),hi)}
 if(ex==="fries")for(let k=0;k<7;k++)out(box(-62+k*18,-176-(k*17%26),14,70,3),"#ffd75c");
 if(ex==="flame")for(let k=0;k<5;k++)out(spl([[-52+k*26,-96],[-46+k*26+w*4,-160-(k*19%34)],[-32+k*26,-96]],.6),k%2?"#ffb13d":"#ff7a2e");
 out(q,grad(-150,10,hi,mix(c,"#000000",.12)));x.save();x.clip(q);x.fillStyle="#ffffff30";x.fill(ell(-34,-112,22,13,-.5));
 if(ex==="fizz")for(let k=0;k<12;k++){const u=((calm?0:t/2200)+k*.31)%1;x.fillStyle="#ffffff55";x.fill(ell(-60+k*31%120,-u*130,3+k%4,3+k%4))}
 if(ex==="rock")for(const l of[[[-60,-110],[-40,-90],[-54,-60]],[[60,-30],[36,-44],[40,-12]],[[20,-132],[30,-116],[16,-106]]])line(3,dk,...l);
 if(ex==="arms"){line(3,dk,[-70,-34],[70,-34]);line(3,dk,[0,-34],[0,0])}x.restore();
 if(ex==="cap"){out(spl([[-46,-112],[0,-126],[46,-112],[70,-160],[92,-140],[60,-186],[-6,-176]],.7),"#f4f4f4");out(ell(92,-138,10,10),"#ffd75c")}
 if(ex==="phone"){out(box(30,-60,34,56,6),"#111");x.fillStyle="#8fe3ff";x.fill(box(34,-55,26,44,3))}
 const E=ex==="eyes"?[[-30,-94],[0,-112],[30,-94]]:[[-27,-86],[27,-86]];for(const [a,b]of E){if(hurt>.15){line(5,"#fff",[a-9,b-8],[a+9,b+8]);line(5,"#fff",[a+9,b-8],[a-9,b+8]);continue}x.fillStyle="#fff";x.fill(ell(a,b,15,ex==="cap"?8:16));x.fillStyle="#14141a";x.fill(ell(a-6,b+2,7,ex==="cap"?6:8));if(ex!=="cap"&&ex!=="eyes")line(6,dk,[a-Math.sign(a)*15,b-10],[a+Math.sign(a)*13,b-21])}
 const m=ell(0,-46,24,hurt>.15?17:11);x.fillStyle="#2a0d12";x.fill(m);x.save();x.clip(m);x.fillStyle="#fff";for(let k=0;k<5;k++)x.fill(new Path2D(`M${-24+k*10} -60L${-19+k*10} -46L${-14+k*10} -60Z`));x.restore();x.restore()}
