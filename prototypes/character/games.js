/* The mini games. Each one has start, tick(dt) and draw; tap and move are optional. The arena in game.js runs them. */
const spark=(P,a,b,n,cols=["#ec964e","#f4f4f4","#77dd8a"],v=.3)=>{if(calm)return;for(let i=0;i<n;i++){const d=Math.random()*6.28,s=Math.random()*v;P.push({x:a,y:b,vx:Math.cos(d)*s,vy:Math.sin(d)*s-.1,l:400+Math.random()*600,s:3+Math.random()*5,c:cols[i%cols.length]})}};
const sparks=(P,dt)=>{for(let i=P.length;i--;){const p=P[i];if((p.l-=dt)<=0){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.0007*dt;x.fillStyle=al(p.c,p.l/500);x.fillRect(p.x,p.y,p.s,p.s)}};
const word=(s,a,b,z,c="#fff",w=700)=>{x.font=`${w} ${z}px Geist,Inter,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillStyle=c;x.fillText(s,a,b)};
const floats=(F,dt)=>{for(let i=F.length;i--;){const f=F[i];if((f.l-=dt)<=0){F.splice(i,1);continue}f.y-=dt*.05;x.globalAlpha=cl(f.l/300);word(f.s,f.x,f.y,f.z,f.c);x.globalAlpha=1}};
function meter(cx,y,w,pos,zc,zw,pw){const h=34,l=cx-w/2;x.fillStyle="#222";x.fill(box(l,y,w,h,h/2));x.save();x.clip(box(l,y,w,h,h/2));x.fillStyle="#ec964e";x.fillRect(l+(zc-zw/2)*w,y,zw*w,h);x.fillStyle="#77dd8a";x.fillRect(l+(zc-pw/2)*w,y,pw*w,h);x.restore();x.fillStyle="#000";x.fill(box(l+pos*w-6,y-9,12,h+18,6));x.fillStyle="#fff";x.fill(box(l+pos*w-4,y-7,8,h+14,4))}
const wave=p=>{p%=2;return p<1?p:2-p};
const PLATE=["#d3383d","#3d7be0","#e9b949","#3b9a5c","#f0f0f0","#8a5cf0"];
/* Rep Rush: stop the needle in the zone to press the bar */
const rep={name:"Rep Rush",tip:"Tap when the needle hits green",stat:"perf",
 start(w,h){Object.assign(this,{w,h,ph:0,v:.00085,zc:.5,zw:.34,sc:0,combo:0,hp:3,lift:0,reps:0,P:[],F:[],shake:0,n:0})},
 tap(){if(this.lift>0||this.hp<1)return;const d=Math.abs(wave(this.ph)-this.zc),pf=this.zw*.17;
  if(d<=this.zw/2){const p=d<=pf;this.combo=p?this.combo+1:0;const g=p?2+Math.min(8,this.combo):1;this.sc+=g;this.reps++;this.lift=520;if(p)this.n++;this.F.push({x:this.w/2,y:this.h*.79,s:p?(this.combo>1?"Perfect x"+this.combo:"Perfect"):"Good",z:p?34+Math.min(14,this.combo*2):26,c:p?"#77dd8a":"#ec964e",l:800});if(p){spark(this.P,this.w/2,this.h*.3,16+this.combo*3);this.shake=5}snd(p?"perfect":"good",this.combo);this.v=Math.min(.0021,this.v*1.045);this.zw=Math.max(.13,this.zw*.965);this.next=.2+Math.random()*.6}
  else{this.hp--;this.combo=0;this.shake=14;snd("miss");this.F.push({x:this.w/2,y:this.h*.79,s:"Miss",z:32,c:"#ff5a5a",l:800});if(this.hp<1)this.over=900}},
 tick(dt){if(this.lift>0){this.lift-=dt;if(this.lift<=0&&this.next){this.zc=this.next;this.next=0}}else if(this.hp>0)this.ph+=dt*this.v;this.shake=Math.max(0,this.shake-dt*.04)},
 draw(dt,t){const {w,h}=this;x.save();x.translate((Math.random()-.5)*this.shake,(Math.random()-.5)*this.shake);const k=h*.6/476,u=this.hp<1?0:this.lift>0?Math.sin(cl(1-this.lift/520)*Math.PI):0;x.save();x.translate(w/2,h*.77-476*k);x.scale(k,k);x.fillStyle="#222";x.fill(ell(0,478,130,18));
  const H=figure(G.s,G.c,t,0,null,G.eq,()=>[52+118*u,196-14*u]),y=H[0][1]-2;line(7,"#c8cdd4",[-190,y],[190,y]);const n=Math.min(6,1+(this.reps/5|0));for(const s of[-1,1])for(let i=0;i<n;i++){const r=46-i*3;x.fillStyle="#000";x.fill(box(s*(128+i*11)-6,y-r-1,12,2*r+2,4));x.fillStyle=PLATE[i];x.fill(box(s*(128+i*11)-5,y-r,10,2*r,4))}
  x.restore();meter(w/2,h*.85,Math.min(w-48,460),wave(this.ph),this.zc,this.zw,this.zw*.34);sparks(this.P,dt);floats(this.F,dt);x.restore();word(45+this.reps*5+" lb",w/2,h*.945,17,"#a3a3a3",500)}};
/* Plate Stack: drop each plate square on the last one */
const stack={name:"Plate Stack",tip:"Tap to drop the plate",stat:"plate",
 start(w,h){const b=Math.min(w*.56,250);Object.assign(this,{w,h,bw:b,st:[{x:w/2,w:b,c:"#4a505a"}],ph:0,v:.0007,sc:0,n:0,combo:0,hp:1,cam:0,P:[],F:[],cut:[]})},
 ph2x(){const a=this.w/2,r=this.w*.42;return a+(wave(this.ph)*2-1)*r},
 tap(){if(this.hp<1)return;const l=this.st[this.st.length-1],X=this.ph2x(),d=X-l.x,c=PLATE[this.st.length%6],y=this.top();
  if(Math.abs(d)<7){this.combo++;const nw=Math.min(this.bw,l.w+(this.combo>2?9:0));this.st.push({x:l.x,w:nw,c});this.sc+=1+Math.min(4,this.combo);snd("perfect",this.combo);spark(this.P,l.x-l.w/2,y,9);spark(this.P,l.x+l.w/2,y,9);this.F.push({x:this.w/2,y:y-60,s:this.combo>1?"Perfect x"+this.combo:"Perfect",z:28,c:"#77dd8a",l:700})}
  else{const nw=l.w-Math.abs(d);this.combo=0;if(nw<8){this.hp=0;this.over=900;this.cut.push({x:X,y,w:l.w,c,v:0,r:0});snd("miss");return}this.st.push({x:l.x+d/2,w:nw,c});this.cut.push({x:l.x+Math.sign(d)*(l.w/2+Math.abs(d)/2),y,w:Math.abs(d),c,v:0,r:0});this.sc++;snd("good")}
  this.n++;this.ph=this.st.length%2;this.v=Math.min(.0015,this.v*1.022)},
 top(){return this.h*.8-this.st.length*30+this.cam},
 tick(dt){if(this.hp)this.ph+=dt*this.v;const c=Math.max(0,this.st.length*30-this.h*.36);this.cam+=(c-this.cam)*(1-Math.exp(-dt/160));for(const c of this.cut){c.v+=dt*.002;c.y+=c.v*dt;c.r+=dt*.002}this.cut=this.cut.filter(c=>c.y<this.h+90)},
 plate(a,y,w,c){x.fillStyle=mix(c,"#000000",.4);x.fill(box(a-w/2,y,w,28,Math.min(9,w/2)));x.fillStyle=c;x.fill(box(a-w/2,y,w,22,Math.min(8,w/2)));x.fillStyle="#ffffff44";x.fill(box(a-w/2+4,y+3,Math.max(0,w-8),4,2))},
 draw(dt){const {w,h}=this,b=h*.8+this.cam;x.fillStyle="#1d1d1d";x.fillRect(0,b,w,h);line(12,"#2f333a",[w/2,b],[w/2,b-this.st.length*30-60]);this.st.forEach((s,i)=>{const y=b-(i+1)*30+2;if(y<h+30)this.plate(s.x,y,s.w,s.c)});if(this.hp)this.plate(this.ph2x(),this.top()-28,this.st[this.st.length-1].w,PLATE[this.st.length%6]);for(const c of this.cut){x.save();x.translate(c.x,c.y);x.rotate(c.r);this.plate(0,0,c.w,c.c);x.restore()}sparks(this.P,dt);floats(this.F,dt);word(this.n*45+" lb stacked",w/2,h*.945,17,"#d0d0d0",500)}};
/* Macro Catch: slide the shaker under the food and away from the kettlebells */
const FOOD=["chicken","rice","egg","scoop","potato"];
function drawFood(n,a,b,r){x.save();x.translate(a,b);x.rotate(r);x.lineWidth=3;x.strokeStyle="#0009";const o=(q,c)=>{x.stroke(q);x.fillStyle=c;x.fill(q)};
 if(n==="chicken"){o(box(-5,8,10,20,4),"#f4ead8");o(ell(-5,28,5,5),"#f4ead8");o(ell(5,28,5,5),"#f4ead8");o(spl([[0,-24],[17,-12],[14,8],[4,16],[-4,16],[-14,8],[-17,-12]]),"#c9762f");x.fillStyle="#ffffff40";x.fill(ell(-6,-10,4,8,.3))}
 if(n==="rice"){o(ell(0,-4,21,14),"#f7f7f2");o(new Path2D("M-25 -2H25Q22 22 0 22Q-22 22 -25 -2Z"),"#3d7be0")}
 if(n==="egg"){o(spl([[0,-23],[14,-6],[16,8],[0,20],[-16,8],[-14,-6]]),"#fbf3e4");x.fillStyle="#ffc53d";x.fill(ell(0,5,8,8))}
 if(n==="scoop"){o(box(6,-4,28,8,4),"#ec964e");o(new Path2D("M-22 -8H12L8 18H-18Z"),"#ec964e");o(ell(-5,-9,17,9),"#6b4226")}
 if(n==="potato"){o(spl([[-22,-4],[-8,-17],[14,-14],[23,2],[12,16],[-10,15]]),"#c98a4b");x.fillStyle="#0003";for(const [i,j]of[[-8,-4],[6,3],[12,-6]])x.fill(ell(i,j,2.4,1.8))}
 if(n==="bell"){x.lineWidth=8;x.strokeStyle="#5b626d";x.stroke(box(-11,-28,22,24,10));x.fillStyle="#30343b";x.fill(ell(0,7,20,19));x.fillStyle="#d3383d";x.fill(ell(0,8,9,9))}
 if(n==="star"){x.fillStyle="#e9b949";x.shadowColor="#e9b949";x.shadowBlur=18;x.fill(star(0,0,22))}
 x.restore()}
const grab={name:"Macro Catch",tip:"Drag to catch food. Dodge kettlebells.",stat:"food",
 start(w,h){Object.assign(this,{w,h,X:w/2,tx:w/2,it:[],T:0,nx:300,sc:0,n:0,combo:0,hp:3,x2:0,P:[],F:[],shake:0,key:0})},
 move(a){this.tx=a},
 tick(dt){if(this.hp<1)return;this.T+=dt;this.x2=Math.max(0,this.x2-dt);this.shake=Math.max(0,this.shake-dt*.04);if(this.key)this.tx+=this.key*dt*.7;this.tx=cl(this.tx,34,this.w-34);this.X+=(this.tx-this.X)*(1-Math.exp(-dt/45));const lv=Math.min(1,this.T/70000);
  if((this.nx-=dt)<0){this.nx=760-430*lv+Math.random()*180;const r=Math.random();this.it.push({k:r<.2+.2*lv?"bell":r>.965?"star":FOOD[Math.random()*5|0],x:34+Math.random()*(this.w-68),y:-40,v:(.17+.25*lv)*(.85+Math.random()*.4)*this.h/760,r:0,w:(Math.random()-.5)*.004})}
  const cy=this.h*.84;for(const i of this.it){i.y+=i.v*dt;i.r+=i.w*dt;if(!i.d&&i.y>cy-42&&i.y<cy+8&&Math.abs(i.x-this.X)<46){i.d=1;if(i.k==="bell"){this.hp--;this.combo=0;this.shake=16;snd("miss");spark(this.P,i.x,i.y,18,["#ff5a5a","#888888"]);if(this.hp<1)this.over=900}else if(i.k==="star"){this.x2=7000;snd("win");spark(this.P,i.x,i.y,30,["#e9b949","#fff3c4"]);this.F.push({x:this.w/2,y:this.h*.3,s:"Double points",z:32,c:"#e9b949",l:1000})}else{this.combo++;this.n++;const g=(1+Math.min(4,this.combo/5|0))*(this.x2?2:1);this.sc+=g;snd("good",Math.min(12,this.combo));spark(this.P,i.x,cy-30,8);this.F.push({x:i.x,y:cy-60,s:"+"+g,z:22,c:this.x2?"#e9b949":"#77dd8a",l:600})}}
   else if(!i.d&&i.y>this.h){i.d=1;if(i.k!=="bell")this.combo=0}}this.it=this.it.filter(i=>!i.d)},
 draw(dt){const {w,h}=this,cy=h*.84;x.save();x.translate((Math.random()-.5)*this.shake,0);if(this.x2){x.fillStyle="#e9b9491f";x.fillRect(-20,0,w+40,h)}x.fillStyle="#1d1d1d";x.fillRect(-20,cy+46,w+40,h);for(const i of this.it)drawFood(i.k,i.x,i.y,i.r);x.save();x.translate(this.X,cy);x.fillStyle="#e4e9ee";x.fill(new Path2D("M-36 -34H36L28 46H-28Z"));const f=Math.min(1,this.n%20/20+.12);x.save();x.clip(new Path2D("M-36 -34H36L28 46H-28Z"));x.fillStyle=this.x2?"#e9b949":"#ec964e";x.fillRect(-40,46-76*f,80,80);x.restore();x.fillStyle="#222";x.fill(box(-40,-41,80,10,5));for(const s of[-1,1]){x.fillStyle="#fff";x.fill(ell(s*10,2,6,7));x.fillStyle="#111";x.fill(ell(s*10,1,3,4))}line(3,"#111",[-7,14],[0,20],[7,14]);x.restore();sparks(this.P,dt);floats(this.F,dt);if(this.combo>4)word(this.combo+" in a row",w/2,h*.945,17,"#ec964e",600);x.restore()}};
const GAMES={rep,stack,grab};
