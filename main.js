'use strict';

const cv0=$('cv'),G=cv0.getContext('2d'),lay=cv(1,1),skyC=cv(1,1);
let mode='title',view={w:0,h:0,z:2},zoomAdj=0,cam={x:0,y:0},keys={},mouse={x:0,y:0,wx:0,wy:0,l:false,ui:false},lightOld=true,titleX=MIDX*TS;
const perf={u:0,r:0,fps:0,n:0,t:0,show:false};
function resize(){
  const w=innerWidth,h=innerHeight,z=clamp(Math.max(1,Math.round(Math.min(w/1300,h/700)))+zoomAdj,1,5);
  view={w:Math.ceil(w/z),h:Math.ceil(h/z),z};cv0.width=view.w;cv0.height=view.h;cv0.style.width=view.w*z+'px';cv0.style.height=view.h*z+'px';lay.width=view.w;lay.height=view.h;skyC.width=Math.ceil(view.w/2);skyC.height=Math.ceil(view.h/2);lightOld=true;
}
addEventListener('resize',resize);

const DAYK=[[0,'#46518f','#ffab6e',[.62,.52,.52]],[.05,'#5f9ae6','#ffe0b0',[.92,.88,.85]],[.1,'#4a94ee','#b4defc',[1,1,1]],[.5,'#4a94ee','#b4defc',[1,1,1]],[.58,'#4c5cb0','#ff9a5c',[.85,.66,.56]],[.64,'#171a44','#4a3a72',[.3,.3,.48]],[.7,'#0a0e2a','#1f2a5c',[.17,.2,.36]],[.93,'#0a0e2a','#1f2a5c',[.17,.2,.36]],[1,'#46518f','#ffab6e',[.62,.52,.52]]];
function sky(){let i=0;while(i<DAYK.length-2&&time>=DAYK[i+1][0])i++;const a=DAYK[i],b=DAYK[i+1],t=clamp((time-a[0])/(b[0]-a[0]),0,1);let am=a[3].map((v,k)=>lerp(v,b[3][k],t));
  if(blood&&time>.62){const k=clamp((time-.62)/.04,0,1)*clamp((1-time)/.03,0,1);am=am.map((v,i)=>lerp(v,[.5,.17,.2][i],k));return{top:mix('#0a0e2a','#3a0a16',k),bot:mix('#1f2a5c','#7a1c2a',k),am}}
  if(F&&F.ending==='dawn')am=am.map((v,k)=>Math.max(v,[.4,.42,.6][k]));if(gloom)am=am.map(v=>v*(1-gloom*.8));return{top:mix(a[1],b[1],t),bot:mix(a[2],b[2],t),am}}
let bgNow='forest',bgOld=null,bgT=1;const tinted=new Map();
function hill(name,l,am){const q=Math.round(am*14),k=name+l,c=tinted.get(k);if(c&&c.q===q)return c.c;const s=HILLS[name][l],d=c?c.c:cv(s.width,s.height);d.g.globalCompositeOperation='copy';d.g.drawImage(s,0,0);d.g.globalCompositeOperation='source-atop';d.g.fillStyle=`rgba(12,14,44,${(1-q/14)*.85})`;d.g.fillRect(0,0,d.width,d.height);tinted.set(k,{c:d,q});return d}
function drawSky(s){
  const g=skyC.g,w=skyC.width,h=skyC.height,gr=g.createLinearGradient(0,0,0,h*.8);g.imageSmoothingEnabled=false;gr.addColorStop(0,s.top);gr.addColorStop(1,s.bot);g.globalAlpha=1;g.fillStyle=gr;g.fillRect(0,0,w,h);
  const night=clamp((.8-s.am[0])/.5,0,1);
  if(night>0){for(let i=0;i<110;i++){const x=(hash(i,1)*w*1.2-cam.x*.004)%w,y=hash(i,2)*h*.75;g.globalAlpha=night*(.35+.6*Math.abs(Math.sin(frameNo*.012+i)));g.fillStyle=i%7?'#fff':'#ffdca0';g.fillRect((x+w)%w|0,y|0,i%9?1:2,i%9?1:2)}}
  const body=(p,c1,c2,r)=>{const x=p*(w+60)-30,y=h*.5-Math.sin(p*Math.PI)*h*.38;g.globalAlpha=.16;g.fillStyle=c2;g.beginPath();g.arc(x,y,r*2,0,TAU);g.fill();g.globalAlpha=1;g.fillStyle=c2;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle=c1;g.beginPath();g.arc(x,y,r*.78,0,TAU);g.fill();return[x,y]};
  if(time<.63){const p=time/.63,x=p*(w+60)-30,y=h*.5-Math.sin(p*Math.PI)*h*.38;g.globalAlpha=.55;g.drawImage(GLOW.gold,x-70,y-70,140,140);body(p,'#fffbe0','#ffdf6b',13)}
  if(time>.6)body((time-.6)/.4,blood?'#ff8a7a':'#f4f2ff',blood?'#c4243a':'#b8bfe8',11);
  for(let i=0;i<8;i++){const c=CLOUD[i%3],x=((hash(i,5)*w*1.7-cam.x*(.01+i*.002)+frameNo*(.02+i*.004))%(w+160)+w+160)%(w+160)-130;g.globalAlpha=.16+.76*Math.max(0,s.am[0]-.1);g.drawImage(c,x|0,h*(.03+hash(i,6)*.32)|0,i%2?100:74,i%2?44:32)}
  const sy=(W.surf?W.surf[MIDX]:120)*TS,off=(cam.y+view.h*.5-sy);
  const lay3=(n,al)=>{for(let l=0;l<3;l++){const c=hill(n,l,s.am[0]),f=[.06,.14,.28][l],y=h*[.36,.42,.46][l]-off*[.05,.1,.17][l]|0;let x=-Math.floor((cam.x*f/2)%256);if(x>0)x-=256;g.globalAlpha=al;for(;x<w;x+=256)g.drawImage(c,x|0,y,256,100);if(y+100<h){g.fillStyle=mix(HILLCOL[n][l],'#0c0e2c',(1-Math.round(s.am[0]*14)/14)*.85);g.fillRect(0,y+100,w,h-y-100)}}};
  if(bgT<1&&bgOld){lay3(bgOld,1);lay3(bgNow,bgT)}else lay3(bgNow,1);g.globalAlpha=1;
}
const HILLCOL={forest:['#7d9fd6','#3f8f7c','#256b45'],snow:['#8fa8d8','#6f93bf','#47708f'],desert:['#c99a78','#c88f52','#b87a3c'],gloam:['#6d62a8','#4e3a7c','#332452']};

function update(){
  tick++;time+=1/DAYLEN;if(time>=1){time=0;day++;if(F.quest>0)log('Day '+day)}
  updPlayer();spawner();updMobs();updProj();updBeams();updDrops();updParts();
  for(const n of npcs){n.ox=n.x;n.oy=n.y;n.vy=Math.min((n.vy||0)+.4,9);n.vx=0;move(n);n.face=P.x>n.x?1:-1}
  stepSand();nightfall();if(tick%120===0)checkHome();
  if(tick%2===0)stepLiquid();if(tick%10===0)nature();if(tick%30===0){checkQuest();if(ui.open)ui.inv=1;prompt()}
  if(tick%3600===0)saveGame();if(shake>0)shake*=.9;if(shake<.3)shake=0;
  if(F.ending==='dawn'&&tick%6===0)part(MIDX*TS+8+(Math.random()-.5)*20,W.shrineY*TS-40,0,-.6,'#ffd257',50,2,0,1);
}
function prompt(){
  let s='';const cx=P.x+10,cy=P.y+20;for(const n of npcs)if(Math.hypot(n.x+10-cx,n.y+20-cy)<110)s='E: talk to '+{maren:'Maren',pell:'Pell',wren:'Wren'}[n.k];
  if(!s){const x=cx/TS|0,y=cy/TS|0;for(let j=-2;j<3&&!s;j++)for(let i=-3;i<4;i++){const t=get(x+i,y+j);if(t===TABLET)s='E: read the tablet';else if(t===CHEST)s='E: open the chest';else if(t===SHRINE)s='E: touch the Dawnheart';else if(t===BED)s='E: rest here';else if(t===LCHEST)s=count('goldkey')?'E: unlock the chest':'Locked: needs a Golden Key';else if(t===BELLT)s='E: look at the bell';else if(t===SALTAR)s='E: look at the Storm Altar';else if(t===OATH)s='E: speak to the knight';else if(t===GUST)s='E: ride the wind';else if(t===SKYCHEST)s=F.volt?'E: open the storm chest':'Sealed by the Storm-Father'}}
  $('prompt').hidden=!s||ui.open;$('prompt').textContent=s;
}

const LANT=IC.lantern(R.ghost),FBALL=art(14,14,stack((x,y)=>Math.abs(x-6.5)+Math.abs(y-6.5)<7&&(Math.abs(x-6.5)<1||Math.abs(y-6.5)<1)?R.steel[3]:null,ball(6.5,6.5,4.6,4.6,R.bronze)));

function zigzag(x0,y0,x1,y1,w,seed,wob,c){const n=Math.max(2,Math.hypot(x1-x0,y1-y0)/14|0),s=seed+(tick>>1);let px=x0;G.fillStyle=c;
  for(let i=0;i<=n;i++){const t=i/n,y=lerp(y0,y1,t),x=lerp(x0,x1,t)+(i&&i<n?(hash(i,s)-.5)*wob:0);G.fillRect(x-w/2|0,y|0,w,Math.ceil((y1-y0)/n)+2);const a=Math.min(px,x);G.fillRect(a-w/2|0,y|0,Math.abs(x-px)+w,Math.max(2,w*.7));px=x}}
function drawStrike(b,x){
  const seed=b.x|0;if(b.t<48){const q=b.t/48;G.globalAlpha=.14+.2*q;G.fillStyle='#5a9cff';G.fillRect(x-24,0,48,view.h);if(hash(tick>>1,seed)<.35+q*.5){G.globalAlpha=.35+.4*q;zigzag(x,0,x,view.h,2,seed,16,'#bfe4ff')}return}
  const f=b.t<66?1:(70-b.t)/4;G.globalAlpha=.4*f;G.fillStyle='#3a78e0';G.fillRect(x-30,0,60,view.h);G.globalAlpha=f;zigzag(x,0,x,view.h,14,seed,30,'#4a90ff');zigzag(x,0,x,view.h,7,seed,30,'#ffffff');
  for(let i=0;i<5;i++){const y=hash(i,seed)*view.h*.8,s=i%2?1:-1;zigzag(x+s*6,y,x+s*(40+hash(i,seed+3)*34),y+44,3,seed+i*9,14,'#cfe8ff')}
}
let ax=0;const ix=e=>e.ox+(e.x-e.ox)*ax,iy=e=>e.oy+(e.y-e.oy)*ax;
let hero=null,heroWing=false;
function heroArt(){const p={...PAL.hero},[a,b,c]=equip;if(a)p.helm=I[a.id].ramp.slice(0,3).map((q,i)=>i<2?I[a.id].ramp[i+1]:I[a.id].ramp[3]);if(b)p.shirt=I[b.id].ramp.slice(1);if(c){const r=I[c.id].ramp;p.pants=[r[1],r[2]];p.boot=[r[0],r[1]]}hero=human(p);heroWing=equip.some(e=>e&&(e.id==='wings'||e.id==='stormwings'));heroDirty=false}
function spr(g,s,x,y,flip,flash,sx=1,sy=1){const q=flash?white(s):s;if(!flip&&sx===1&&sy===1){g.drawImage(q,Math.round(x),Math.round(y));return}g.save();g.translate(Math.round(x+s.width/2),Math.round(y+s.height));g.scale(flip?-sx:sx,sy);g.drawImage(q,-s.width/2,-s.height);g.restore()}
function drawPlayer(g){
  if(P.dead||(P.inv>0&&P.inv<40&&(P.inv>>2)%2))return;if(heroDirty||!hero)heroArt();
  const x=Math.round(ix(P)-cam.x)-12,y=Math.round(iy(P)+(P.vis||0)-cam.y)+P.h-52,fr=!P.ground&&!P.hook?1:Math.abs(P.vx)>.3?2+(P.walk|0)%6:0,it=inv[sel]&&I[inv[sel].id],using=P.use>0,carry=it&&it.light;
  if(P.hook){g.strokeStyle='#2dbb4e';g.lineWidth=3;g.beginPath();g.moveTo(x+22,y+28);g.lineTo(P.hook.x-cam.x,P.hook.y-cam.y);g.stroke();g.fillStyle='#dfe5f5';g.fillRect(P.hook.x-cam.x-4,P.hook.y-cam.y-4,8,8)}
  g.save();g.translate(x+22,y);g.scale(P.face,1);
  if(heroWing){g.save();g.translate(-4,28);g.scale(1,P.flap?.7+.5*Math.sin(tick*.5):.8);g.drawImage(SPR.wing,0,0,104,104,4,-26,-46,46);g.restore();}
  g.drawImage((using||carry?hero.bare:hero.full)[fr],-22,0);
  if(using||carry){const ui_=using?P.useIt:it,q=using?1-P.use/P.useMax:0;let th=using?P.anim===2?Math.atan2(Math.sin(P.ang),Math.cos(P.ang)*P.face):-2.1+3.1*(1-(1-q)*(1-q)):-.15;
    g.translate(-1,28);g.rotate(th);
    if(ui_){g.save();g.translate(16,0);g.rotate(Math.PI/4);const k=ui_.reach?ui_.reach/52:1;if(ui_.t==='bow'){g.drawImage(ui_.ic,-15,-17)}else if(['sword','pick','axe','hammer','staff'].includes(ui_.t)){g.scale(k,k);g.drawImage(ui_.ic,-5,-27)}else{g.rotate(-Math.PI/4-th);g.drawImage(ui_.ic,-8,-14,22,22)}g.restore()}
    g.drawImage(hero.arm,-3,-5)}
  g.restore();
}
function drawMob(g,e){
  const x=ix(e)-cam.x,y=iy(e)+(e.vis||0)-cam.y,f=e.flash>2;if(x<-200||y<-200||x>view.w+200||y>view.h+200)return;
  const s=SPR[e.k];
  if(s.full){const w=Math.abs(e.vx)>.2&&e.ground?2+(e.t/6|0)%6:e.ground?0:1;spr(g,s.full[w],x-12,y+e.h-52,e.face<0,f)}
  else if(e.ai==='slime'){g.globalAlpha=.84;const q=e.ground?1+Math.sin(e.t*.18)*.07:1.12;spr(g,s[0],x-4,y+e.h-26,e.face<0,f,2-q,q);g.globalAlpha=1}
  else if(e.ai==='hare')spr(g,s[0],x-3,y+e.h-21,e.face<0,f);
  else spr(g,s[(e.t>>3)&1],x+e.w/2-22,y+e.h/2-16,e.face<0,f);
  if(e.hp<e.max){const w=30,bx=Math.round(x+e.w/2-w/2),by=Math.round(y+e.h+5);g.fillStyle='#000';g.fillRect(bx-1,by-1,w+2,5);g.fillStyle=e.hp>e.max/2?'#5ee060':'#ff6a4a';g.fillRect(bx,by,w*Math.max(0,e.hp/e.max),3)}
}
function drawBoss(g,e){
  const x=ix(e)-cam.x,y=iy(e)-cam.y,f=e.flash>3;g.save();
  if(e.k==='vesper'){const cx=Math.round(x+30),cy=Math.round(y+36),fl=e.dash?.45+.1*Math.sin(tick*.8):.68+.34*Math.sin(tick*(e.tell?.5:.17));g.translate(cx,cy);g.rotate(clamp(e.vx*.03,-.35,.35));const w=f?white(SPR.wing):SPR.wing;for(const s of[-1,1]){g.save();g.scale(s*fl,1);g.drawImage(w,6,-60);g.restore()}const b=f?white(SPR.vbody):SPR.vbody;g.drawImage(b,-30,-40)}
  else if(e.k==='volt'){const cx=Math.round(x+50),cy=Math.round(y+52+Math.sin(tick*.06)*4);g.translate(cx,cy);g.rotate(clamp(e.vx*.018,-.28,.28));g.scale(e.face,1);g.drawImage(f?white(SPR.volt):SPR.volt,-70,-66)}
  else if(e.k==='auric'){const S_=SPR.auric,run=e.ground&&Math.abs(e.vx)>.4,fr=!e.ground?1:run?2+(tick/5|0)%6:0,s=S_.bare[fr];g.translate(Math.round(x+20),Math.round(y+84+(e.vis||0)));g.scale(e.face*2,2);g.drawImage(f?white(s):s,-22,-52);g.translate(-1,-24);
    const th=e.st===6&&e.n>=26?tick*.55:e.st===2&&!e.ground?-1.9:e.sw>0?-2.1+3.1*(1-(e.sw/15)**2):e.guard?-1.25:e.tell?-2.2:.35;g.rotate(th);g.save();g.translate(16,0);g.rotate(Math.PI/4);g.scale(1.25,1.25);g.drawImage(I.oathkeeper.ic,-5,-27);g.restore();g.drawImage(S_.arm,-3,-5)}
  else if(e.k==='bell'){const cx=Math.round(x+48),cy=Math.round(y+52);for(const[lx,ly]of e.lan){const X=lx-cam.x,Y=ly-cam.y;for(let j=1;j<11;j++){const q=j/11;g.fillStyle='#1c1424';g.fillRect((cx+(X-cx)*q|0)-4,(cy+(Y-cy)*q|0)-4,8,8);g.fillStyle=j%2?'#a1a9c2':'#6f7690';g.fillRect((cx+(X-cx)*q|0)-2,(cy+(Y-cy)*q|0)-2,4,4)}g.drawImage(LANT,X-20|0,Y-20|0,40,40)}
    g.translate(cx,cy-52);g.rotate(e.st===2?Math.sin(tick*.9)*.06:Math.sin(tick*.07)*(e.st===0?.17:.03)+(e.tell?Math.sin(tick)*.04:0));g.drawImage(f?white(SPR.bell):SPR.bell,-62,-8)}
  else if(e.k==='gloamheart'){const cx=Math.round(x+38),cy=Math.round(y+38),bt=(tick%(e.phase>1?34:52))/(e.phase>1?34:52),pu=1+.1*Math.exp(-bt*6)+(e.tell?.06*Math.sin(tick):0);
    for(let i=0;i<9;i++){const a=i/9*TAU+Math.sin(tick*.02+i)*.25;for(let j=0;j<13;j++){const r=26+j*6,b=a+Math.sin(tick*.05+j*.45+i*2)*.028*j,s=j<5?8:j<9?6:4,vx=cx+Math.cos(b)*r|0,vy=cy+Math.sin(b)*r|0;g.fillStyle='#190824';g.fillRect(vx-s/2-2,vy-s/2-2,s+4,s+4);g.fillStyle=j%2?'#4a2a6e':'#6a3a96';g.fillRect(vx-s/2,vy-s/2,s,s);if(j%3===2){g.fillStyle='#e8c8f8';g.fillRect(vx+(Math.cos(b+1.57)*6|0)-1,vy+(Math.sin(b+1.57)*6|0)-1,4,4)}}}
    g.translate(cx,cy);g.scale(pu,pu);g.drawImage(f?white(SPR.heart):SPR.heart,-50,-48)}
  else if(e.k==='wyrm'){const part_=(s,px,py,a)=>{g.save();g.translate(Math.round(px-cam.x),Math.round(py-cam.y));g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.drawImage(f?white(s):s,-s.width/2,-s.height/2);g.restore()};for(let i=e.seg.length-1;i>=0;i--){const s=e.seg[i];part_(i===e.seg.length-1?SPR.wtail:SPR.wbody,lerp(s.ox??s.x,s.x,ax),lerp(s.oy??s.y,s.y,ax),s.a)}part_(SPR.whead,ix(e)+22,iy(e)+22,e.ang)}
  else{const k=f?white(SPR.king):SPR.king;spr(g,k,x-18,y-12+Math.sin(tick*.05)*3,e.face<0);for(const h of e.hands){const hx=lerp(h.ox,h.x,ax)-cam.x,hy=lerp(h.oy,h.y,ax)-cam.y;g.save();g.translate(Math.round(hx),Math.round(hy));g.scale(h.s,1);if(h.st===1)g.rotate(Math.sin(tick*.9)*.07);g.drawImage(f?white(SPR.hand):SPR.hand,-26,-30);g.restore()}}
  g.restore();
}
function drawObjects(g,x0,y0,x1,y1){
  const cx=Math.round(cam.x),cy=Math.round(cam.y);
  for(let pass=0;pass<2;pass++)for(let y=Math.max(0,y0-1);y<=Math.min(WH-1,y1+6);y++)for(let x=Math.max(0,x0-3);x<=Math.min(WW-1,x1+3);x++){
    const t=T[y*WW+x];if(!t||t===PLAT)continue;
    if(SOLID[t]){if(pass&&(t===GRASS||t===GGRASS||t===MOSS)&&get(x,y+1)===AIR&&hash(x,y+9)>.4){
      const n=2+hash(x+5,y)*5|0,q=R[t===GRASS?'grass':t===MOSS?'moss':'gloam'];for(let k=0;k<n&&get(x,y+1+k)===AIR;k++)for(let j=0;j<4;j++){const sw=Math.round(Math.sin(tick*.02+x+k*.6)*k*.35+Math.sin(k*4+j)*1.2)*2;g.fillStyle=q[j%2?1:2];g.fillRect(x*TS-cx+6+sw,(y+1+k)*TS-cy+j*4,4,4);if((k*4+j)%3===0){g.fillStyle=q[3];g.fillRect(x*TS-cx+(k%2?2:10)+sw,(y+1+k)*TS-cy+j*4,4,2)}}}continue}const px=x*TS-cx,py=y*TS-cy,r=hash(x,y);
    if(pass){if(t===TRUNKT&&r>.74&&biome(x)!=='snow'&&biome(x)!=='gloam'&&get(x,y+1)===TRUNKT&&get(x,y-1)===TRUNKT){const c=BRANCH[hash(x,3)*3|0],f=r>.87;if(f){g.save();g.translate(px+2,py-18);g.scale(-1,1);g.drawImage(c,0,0);g.restore()}else g.drawImage(c,px+14,py-18);continue}
      if(t===TOPT){const sn=biome(x)==='snow',sw=Math.sin(tick*.015+x)*1.2,c=sn?SNOWTOP[r*2|0]:biome(x)==='gloam'?GLOAMTOP[r*2|0]:CANOPY[hash(x,3)*3|0];g.drawImage(c,Math.round(px+8-c.width/2+sw),py-(sn?66:70))}continue}
    switch(t){
      case TRUNKT:case TOPT:g.drawImage(TRUNK[r*3|0],px-6,py);if(SOLID[get(x,y+1)])g.drawImage(ROOT,px-14,py);break;
      case POT:{const c=SPR.pots[r*3|0];g.drawImage(c,px-3,py-6);break}
      case CACTUS:g.drawImage(SPR.cactus,px-4,py);break;
      case TORCH:g.drawImage(SPR.torch[(tick>>3)+x&1],px,py-8);break;
      case PLANT:g.drawImage(SPR.plants[r*6|0],px-2,py-3);break;
      case BANNER:g.drawImage(SPR.ban,px-4,py);break;
      case DOOR:g.drawImage(SPR.door,px,py);break;
      case SHRINE:{const s=F.ending==='dawn'?SPR.shrineLit:SPR.shrine;g.drawImage(s,px+8-30,py+16-62);break}
      default:{const s=SPR[TD[t].spr];if(s)g.drawImage(s,Math.round(px+8-s.width/2),py+18-s.height)}
    }}
}
function drawLiquid(g,x0,y0,x1,y1){
  const cx=Math.round(cam.x),cy=Math.round(cam.y);
  for(let y=Math.max(0,y0);y<=Math.min(WH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(WW-1,x1);x++){const k=y*WW+x,a=LQ[k];if(!a||SOLID[T[k]])continue;
    const top=y&&LQ[k-WW]>0&&!SOLID[T[k-WW]],h=top?16:Math.max(2,a/4|0),px=x*TS-cx,py=y*TS-cy+16-h,lv=LT[k];g.fillStyle=lv?'rgba(232,82,16,.93)':'rgba(34,92,214,.62)';g.fillRect(px,py,16,h);
    if(!top){const w=Math.sin(tick*.06+x*.9)>0?2:0;g.fillStyle=lv?'#ffd257':'rgba(170,215,255,.85)';g.fillRect(px,py+w,16,2)}}
}
function render(){
  frameNo++;const play=mode==='play';
  if(play){const tx=ix(P)+10-view.w/2,ty=iy(P)+(P.vis||0)+16-view.h/2;cam.x=tx;cam.y=ty}else{titleX+=.35;if(titleX>(WW-120)*TS)titleX=120*TS;cam.x=titleX-view.w/2;const x=clamp(titleX/TS|0,0,WW-1);let a=0;for(let i=-30;i<=30;i+=3)a+=W.surf[clamp(x+i,0,WW-1)];cam.y+=((a/21)*TS-view.h*.72-cam.y)*(cam.y?.02:1)}
  if(shake&&play){cam.x+=(Math.random()-.5)*shake;cam.y+=(Math.random()-.5)*shake}
  cam.x=Math.round(clamp(cam.x,TS,WW*TS-view.w-TS));cam.y=Math.round(clamp(cam.y,0,WH*TS-view.h));
  mouse.wx=mouse.x/view.z+cam.x;mouse.wy=mouse.y/view.z+cam.y;
  const x0=Math.floor(cam.x/TS),y0=Math.floor(cam.y/TS),x1=Math.floor((cam.x+view.w)/TS),y1=Math.floor((cam.y+view.h)/TS),open=y0<200,s=sky();
  const b=biome(x0+x1>>1);if(b!==bgNow){bgOld=bgNow;bgNow=b;bgT=0}if(bgT<1)bgT=Math.min(1,bgT+.015);
  const M=12;if(lightOld||Math.abs(L.x+M-x0)>3||Math.abs(L.y+M-y0)>3){computeLight(x0-M,y0-M,x1-x0+M*2+2,y1-y0+M*2+2,s.am,.02);lightOld=false;if(play&&frameNo%12===0)reveal(x0,y0,x1,y1)}
  const g=open?lay.g:G;g.imageSmoothingEnabled=false;g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(open)g.clearRect(0,0,view.w,view.h);else{g.fillStyle='#07060d';g.fillRect(0,0,view.w,view.h)}
  for(let cy=y0>>4;cy<=y1>>4;cy++)for(let cx=x0>>4;cx<=x1>>4;cx++)if(cx>=0&&cy>=0&&cy<WH/16)g.drawImage(chunk(cx,cy),cx*256-cam.x,cy*256-cam.y);
  drawObjects(g,x0,y0,x1,y1);
  if(play){
    for(const d of drops){const i=I[d.id].ic;g.drawImage(i,Math.round(ix(d)-cam.x)-3,Math.round(iy(d)-cam.y)-4+Math.sin((d.t+d.x)*.07)*1.5,22,22)}
    for(const s of sands)g.drawImage(SHEET[SAND],0,0,16,16,s.x*TS-cam.x,Math.round(s.y-cam.y),16,16);
    for(const p of projs)if(p.k==='flail'){const X=p.x-cam.x,Y=p.y-cam.y,a=ix(P)+10-cam.x,b=iy(P)+18-cam.y,n=Math.max(2,Math.hypot(X-a,Y-b)/9|0);for(let j=1;j<n;j++){g.fillStyle=j%2?'#a1a9c2':'#4a4f63';g.fillRect((a+(X-a)*j/n|0)-2,(b+(Y-b)*j/n|0)-2,5,5)}g.drawImage(FBALL,X-14|0,Y-14|0)}
    for(const p of projs)if(p.k==='bomb'){g.save();g.translate(p.x-cam.x,p.y-cam.y);g.rotate(p.x*.04);g.drawImage(I.bomb.ic,-12,-14,24,24);g.restore()}
    for(const n of npcs)spr(g,SPR[n.k].full[0],ix(n)-cam.x-12,iy(n)-cam.y+n.h-52+(Math.sin(tick*.04+n.x)>.6?1:0),n.face<0);
    for(const e of ents)if(!e.boss)drawMob(g,e);
    for(const e of ents)if(e.boss)drawBoss(g,e);
    drawPlayer(g);
    for(const p of projs)if(p.k==='arrow'){g.save();g.translate(lerp(p.ox,p.x,ax)-cam.x,lerp(p.oy,p.y,ax)-cam.y);g.rotate(Math.atan2(p.vy,p.vx)+Math.PI/4);g.drawImage(I.arrow.ic,-16,-16);g.restore()}
    for(const p of parts)if(!p.glow){g.globalAlpha=Math.min(1,p.life/14);g.fillStyle=p.c;g.fillRect(p.x-cam.x|0,p.y-cam.y|0,p.s,p.s)}g.globalAlpha=1;
    if(mining){const q=mining.d/TD[mining.t].hp,px=mining.x*TS-cam.x,py=mining.y*TS-cam.y;g.fillStyle='rgba(10,6,18,.75)';for(let i=0;i<q*14;i++)g.fillRect(px+(hash(i,mining.x)*7|0)*2,py+(hash(i,mining.y+50)*7|0)*2,i%2?4:2,i%2?2:4)}
  }
  drawLiquid(g,x0,y0,x1,y1);
  g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;
  if(open){G.globalCompositeOperation='copy';G.globalAlpha=1;G.imageSmoothingEnabled=false;G.drawImage(lay,0,0);G.globalCompositeOperation='multiply';G.imageSmoothingEnabled=true;G.drawImage(L.c,L.x*TS-cam.x,L.y*TS-cam.y,L.w*TS,L.h*TS);G.globalCompositeOperation='destination-in';G.drawImage(lay,0,0);drawSky(s);G.imageSmoothingEnabled=false;G.globalCompositeOperation='destination-over';G.drawImage(skyC,0,0,skyC.width*2,skyC.height*2);g.globalCompositeOperation='source-over'}
  else G.drawImage(L.c,L.x*TS-cam.x,L.y*TS-cam.y,L.w*TS,L.h*TS);
  G.globalCompositeOperation='lighter';G.imageSmoothingEnabled=false;
  const gl=(k,x,y,r,a=1)=>{G.globalAlpha=a;G.drawImage(GLOW[k],x-cam.x-r,y-cam.y-r,r*2,r*2)};
  for(let y=Math.max(0,y0);y<=Math.min(WH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(WW-1,x1);x++){const t=T[y*WW+x];if(t===TORCH)gl('fire',x*TS+8,y*TS,26+Math.sin(tick*.2+x)*2,.7);else if(t===CRYSTAL)gl('fire',x*TS+8,y*TS,30,.5);else if(t===TABLET)gl('cyan',x*TS+8,y*TS,34,.4+.15*Math.sin(tick*.05));else if(t===SHRINE)gl('fire',x*TS+8,y*TS-24,F.ending==='dawn'?130:44,F.ending==='dawn'?.9:.3+.1*Math.sin(tick*.04))}
  if(play){
    for(const d of drops)if(d.id==='star')gl('gold',d.x+8,d.y+8,30,.8);
    for(const p of projs){const l=LOOKS[p.k];if(!l)continue;const x=lerp(p.ox,p.x,ax),y=lerp(p.oy,p.y,ax),r=p.k==='blade'?34:p.k==='wave'?28:20;gl(l[0],x,y,r);G.globalAlpha=1;G.fillStyle=l[1];if(p.k==='lance'){G.save();G.globalAlpha=1;G.translate(x-cam.x,y-cam.y);G.rotate((p.wait>0?Math.atan2(P.y+20-y,P.x+10-x):Math.atan2(p.vy,p.vx))+Math.PI/4);G.drawImage(I.oathkeeper.ic,-16,-16);G.restore()}
      else if(p.k==='ball'){gl('cyan',x,y,44,.9);const a=x-cam.x,b=y-cam.y;G.globalAlpha=1;G.fillStyle='#4a90ff';G.fillRect(a-10|0,b-7|0,20,14);G.fillRect(a-7|0,b-10|0,14,20);G.fillStyle='#ffffff';G.fillRect(a-6|0,b-6|0,12,12);for(let i=0;i<4;i++){const t=hash(i,tick>>2)*TAU;zigzag(a,b,a+Math.cos(t)*24,b+Math.sin(t)*24,2,i*7+p.t,9,'#cfe8ff')}}
      else if(p.k==='zap'||p.k==='jolt'){G.save();G.translate(x-cam.x,y-cam.y);G.rotate(Math.atan2(p.vy,p.vx));for(let i=0;i<7;i++){G.fillStyle=i%2?'#ffffff':l[1];G.fillRect(12-i*6,(hash(i,tick+p.t)-.5)*9-2,7,4)}G.restore()}else if(p.k==='blade'||p.k==='wave'){G.save();G.translate(x-cam.x,y-cam.y);G.rotate(Math.atan2(p.vy,p.vx));for(let i=-5;i<6;i++)G.fillRect(10-Math.abs(i)*2.4,i*4,7,4);G.restore()}else G.fillRect(x-cam.x-4|0,y-cam.y-4|0,8,8)}
    for(const p of parts)if(p.glow){G.globalAlpha=Math.min(1,p.life/16);G.fillStyle=p.c;G.fillRect(p.x-cam.x|0,p.y-cam.y|0,p.s,p.s)}
    if(boss){const e=boss;if(e.k==='volt'){gl('cyan',ix(e)+50,iy(e)+50,e.tell?110:80,e.tell?.3:.12);const hx=ix(e)+50+e.face*57-cam.x,hy=iy(e)-4-cam.y;G.globalAlpha=1;for(let j=0;j<11;j++){G.fillStyle=j%2?'#ffffff':'#ffe27a';const o=(hash(j,tick>>2)-.5)*(e.tell?18:9);G.fillRect(hx+o-3|0,hy+j*7-34|0,e.tell?8:5,8)}}
      if(e.k==='volt'){const c=ix(e)+50-cam.x,d=iy(e)+50-cam.y;G.globalAlpha=.9;for(let i=0;i<(e.tell?8:e.phase>1?5:3);i++){const t=hash(i,tick>>2)*TAU,r=62+hash(i+9,tick>>2)*(e.tell?52:26);zigzag(c+Math.cos(t)*40,d+Math.sin(t)*34,c+Math.cos(t)*r,d+Math.sin(t)*r*.85,3,i*5,12,i%2?'#ffffff':'#8fc4ff')}}
      if(e.k==='auric'){gl('gold',ix(e)+20,iy(e)+40,e.tell?95:60,e.tell?.36:.14);if(e.guard)gl('cyan',ix(e)+20+e.face*20,iy(e)+40,70,.8)}if(e.k==='bell'){gl('cyan',ix(e)+48,iy(e)+52,e.tell?80:48,.6);for(const[a,b]of e.lan)gl('cyan',a,b,34,.6)}if(e.k==='gloamheart'){gl('violet',ix(e)+38,iy(e)+38,e.tell?95:e.guard?84:62,e.tell?.75:.45);if(e.tell)gl('red',ix(e)+38,iy(e)+38,60,.5)}if(e.k==='vesper'){gl('gold',ix(e)+30,iy(e)+26,e.tell?70:40,e.tell?.7:.35)}if(e.k==='king'){gl('cyan',ix(e)+25,iy(e)+37,22);gl('cyan',ix(e)+53,iy(e)+37,22);for(const h of e.hands)if(h.st===1)gl('red',h.x,h.y,50,.8)}if(e.k==='wyrm')gl('fire',ix(e)+22+Math.cos(e.ang)*16,iy(e)+22+Math.sin(e.ang)*16,40)}
    for(const b of beams){const x=b.x-cam.x;if(b.z){drawStrike(b,x);continue}if(b.t<48){G.globalAlpha=.25+.35*(b.t/48);G.fillStyle='#ffd257';G.fillRect(x-2,0,4,view.h)}else{const w=b.t<66?30:(70-b.t)*7;G.globalAlpha=.5;G.fillStyle='#ffb52e';G.fillRect(x-w,0,w*2,view.h);G.globalAlpha=1;G.fillStyle='#fff6d0';G.fillRect(x-w*.55,0,w*1.1,view.h)}}
  }
  G.globalCompositeOperation='source-over';G.globalAlpha=1;
  if(play){
    const it=inv[sel]&&I[inv[sel].id];if(it&&!mouse.ui&&['pick','axe','block','hammer','wall'].includes(it.t)){const[x,y]=aimTile(it);if(reach(x,y)){const ok=it.t!=='block'||canPlace(x,y,it.tile);if(it.t==='block'&&ok){G.globalAlpha=.45;G.drawImage(it.ic,x*TS-cam.x,y*TS-cam.y,16,16);G.globalAlpha=1}G.strokeStyle=ok?'rgba(255,235,130,.8)':'rgba(255,90,80,.7)';G.lineWidth=1;G.strokeRect(x*TS-cam.x+.5,y*TS-cam.y+.5,15,15)}}
    if(P.air<600&&!P.dead)for(let i=0;i<Math.ceil(P.air/60);i++){G.fillStyle='#1c1424';G.fillRect(P.x-cam.x-24+i*7|0,P.y-cam.y-20|0,6,6);G.fillStyle='#8fd0ff';G.fillRect(P.x-cam.x-23+i*7|0,P.y-cam.y-19|0,4,4)}
    G.textAlign='center';for(const t of texts){G.font=`700 ${t.big?18:14}px Grandstander, "Trebuchet MS", sans-serif`;G.globalAlpha=clamp((60-t.t)/20,0,1);const x=t.x-cam.x|0,y=t.y-cam.y|0;G.lineWidth=3;G.strokeStyle='#1c1424';G.strokeText(t.s,x,y);G.fillStyle=t.c;G.fillText(t.s,x,y)}G.globalAlpha=1;
    if(frameNo%8===0){const m=$('mini'),q=m.getContext('2d');q.imageSmoothingEnabled=false;q.fillStyle='#0b0d1c';q.fillRect(0,0,180,120);q.drawImage(mapC,P.x/TS-60,P.y/TS-40,120,80,0,0,180,120);q.fillStyle='#000';q.fillRect(86,56,8,8);q.fillStyle='#fff';q.fillRect(88,58,4,4);
      const hr=(time*24+6)%24,d=Math.round(P.y/TS-W.shrineY);$('clock').textContent=`Day ${day}, ${(hr|0)%12||12}:${String((hr%1)*60|0).padStart(2,'0')} ${hr<12?'am':'pm'}, ${d>12?d+' deep':'surface'}`}
    if(hurtFlash>0){hurtFlash-=.04;$('hurt').style.opacity=Math.max(0,hurtFlash)*.8}
  }
  if(perf.show){G.fillStyle='#000a';G.fillRect(0,view.h-18,250,18);G.fillStyle='#fff';G.textAlign='left';G.font='12px monospace';G.fillText(`${perf.fps} fps  step ${perf.u.toFixed(2)}ms  draw ${perf.r.toFixed(2)}ms`,4,view.h-5)}
}

let last=0,acc=0;const STEP=1000/60;
function frame(t){
  requestAnimationFrame(frame);const dt=Math.min(100,t-last);last=t;
  perf.n++;if(t-perf.t>1000){perf.fps=Math.round(perf.n*1000/(t-perf.t));perf.n=0;perf.t=t}
  const auto=typeof AP!=='undefined'&&AP.on;if(auto&&mode==='play'){if(!AP.done)apFrame(dt)}
  else if(mode==='play'&&!modal){acc+=dt;const a=performance.now();let n=0;while(acc>=STEP&&n<6){update();acc-=STEP;n++;lightOld=true}if(n)perf.u=perf.u*.95+(performance.now()-a)/n*.05;ax=clamp(acc/STEP,0,1)}
  else if(mode==='title'){tick++;lightOld=true;ax=1}
  if(modal&&modal!=='talk'&&frameNo>2&&modal!=='pause')return;
  const a=performance.now();render();perf.r=perf.r*.95+(performance.now()-a)*.05;
  if(mode==='play'){refreshUI();music(boss?'boss':P.y/TS>W.surf[clamp(P.x/TS|0,0,WW-1)]+14?'cave':isNight()?'night':'day')}else music('night');
}

function placeNpcs(){npcs=[['maren',3],['pell',-13]].map(([k,d])=>{const x=(MIDX+d)*TS;let y=W.shrineY-6;while(!solid(MIDX+d,y+1)&&y<WH)y++;return{k,x,y:(y+1)*TS-42,ox:x,oy:(y+1)*TS-42,w:20,h:42,vx:0,vy:0,face:1}});if(F.healer)addHealer()}
function addHealer(){const[a,b]=F.healer;npcs.push({k:'wren',x:a*TS,y:(b+1)*TS-42,ox:a*TS,oy:(b+1)*TS-42,w:20,h:42,vx:0,vy:0,face:1})}
function enter(){sands=[];blood=false;chunks.clear();lqA=[];lqIn.fill(0);initMap();placeNpcs();mode='play';modal=null;acc=0;lightOld=true;ui.inv=ui.stats=1;$('title').hidden=true;$('hud').hidden=false;mapReset();drawQuest();document.activeElement&&document.activeElement.blur()}
function mapReset(){L.x=-999}
function startNew(seed){genWorld(seed);newPlayer();placePlayer();enter();crawl(INTRO,()=>{banner('Emberhollow');saveGame()})}
function toTitle(){saveGame();mode='title';modal=null;boss=null;ents=[];gloom=0;titleX=P.x;toggleInv(false);$('pause').hidden=true;$('hud').hidden=true;$('title').hidden=false;$('bCont').hidden=$('bDown').hidden=!hasSave();time=.08;resetNew()}
let armed=false;function resetNew(){armed=false;$('bNew').textContent='New world'}
$('bNew').onclick=()=>{audio();if(hasSave()&&!armed){armed=true;$('bNew').textContent='Replace saved world?';return}resetNew();startNew(Math.random()*1e9|0)};
$('bCont').onclick=()=>{audio();try{loadGame();enter()}catch(e){log('That save could not be read. Start a new world.')}};
$('bDown').onclick=$('pDown').onclick=downloadSave;
let loadArmed=false;$('bLoad').onclick=()=>{if(hasSave()&&!loadArmed){loadArmed=true;$('bLoad').textContent='Replace saved world?';return}loadArmed=false;$('bLoad').textContent='Load save file';$('fLoad').click()};
$('fLoad').onchange=async()=>{const f=$('fLoad').files[0];$('fLoad').value='';if(!f)return;audio();if(importSave(await f.text())){loadGame();enter();log('Save file loaded. Welcome back.')}};
$('bHow').onclick=()=>{$('how').hidden=!$('how').hidden};
const pause=o=>{modal=o?'pause':null;$('pause').hidden=!o;mouse.l=false};
$('pGo').onclick=()=>pause(false);$('pSave').onclick=()=>{if(saveGame())log('World saved in this browser.')};$('pQuit').onclick=toTitle;
for(const[id,k]of[['vSfx','s'],['vMus','m']]){try{const v=localStorage.getItem('emberhollow.'+id);if(v!==null)$(id).value=v}catch(e){}vol[k]=+$(id).value;$(id).oninput=()=>{vol[k]=+$(id).value;setVol();try{localStorage.setItem('emberhollow.'+id,$(id).value)}catch(e){}}}
$('canOnly').onchange=()=>{ui.inv=1};

addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'&&e.target.type==='range'&&e.code.startsWith('Arrow'))return;
  if(e.code==='F3'){perf.show=!perf.show;e.preventDefault();return}
  if(mode!=='play')return;
  if(AP.on){if(e.code==='Escape')apStop();e.preventDefault();return}
  if(modal==='crawl'){if((e.code==='Space'||e.code==='Enter')&&!e.repeat){e.preventDefault();crawlNext()}return}
  if(modal){if(e.code==='Escape'||(modal==='map'&&e.code==='KeyM')||(modal==='journal'&&e.code==='KeyJ')){if(modal==='talk')closeTalk();else{$('map').hidden=$('journal').hidden=$('pause').hidden=true;modal=null}e.preventDefault()}return}
  if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  keys[e.code]=true;if(e.repeat)return;
  if(e.code==='ControlLeft'){ui.smart=!ui.smart;log('Smart cursor '+(ui.smart?'on: tools find the next block for you.':'off.'))}
  if(/^Digit/.test(e.code)&&!e.ctrlKey){sel=(+e.code[5]+9)%10;ui.inv=1}
  switch(e.code){case'Tab':case'KeyI':toggleInv();break;case'Escape':ui.open?toggleInv(false):pause(true);break;case'KeyE':interact(0,0,true);break;case'KeyQ':throwHook();break;
    case'KeyH':if(!P.dead){const h=count('healpot')?'healpot':count('greatpot')?'greatpot':0;if(h)drink(h);else log('You have no healing potions.')}break;
    case'KeyM':toggleInv(false);showMap();break;case'KeyJ':toggleInv(false);journal();break;case'Equal':case'NumpadAdd':if(!e.ctrlKey){zoomAdj++;resize()}break;case'Minus':case'NumpadSubtract':if(!e.ctrlKey){zoomAdj--;resize()}break}
});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{keys={};mouse.l=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{if(AP.on)return;mouse.x=e.clientX;mouse.y=e.clientY;mouse.ui=e.target!==cv0;const s=e.target.closest&&e.target.closest('.slot,.rec');let id=null;if(s&&mode==='play'){if(s.tip)id={id:s.tip};else{const a=arrOf(s.k);id=a&&a[s.i]}}if(id&&!hand)showTip(id,e);else $('tip').hidden=true;moveTip(e)});
addEventListener('mousedown',e=>{
  audio();if(mode!=='play'||modal||AP.on)return;const s=e.target.closest('.slot');if(s){slotDown(s,e);e.preventDefault();return}
  if(e.target!==cv0)return;mouse.ui=false;mouse.x=e.clientX;mouse.y=e.clientY;mouse.wx=mouse.x/view.z+cam.x;mouse.wy=mouse.y/view.z+cam.y;
  if(hand){drop(hand.id,hand.n,P.x+10,P.y+10,(mouse.wx>P.x?1:-1)*5,hand.p);hand=null;ui.inv=1;return}
  if(e.button===0)mouse.l=mouse.tap=true;else if(e.button===2)interact(mouse.wx,mouse.wy);
});
addEventListener('mouseup',e=>{if(e.button===0)mouse.l=false});
addEventListener('wheel',e=>{if(mode!=='play'||modal||e.ctrlKey||e.target.closest('#inv'))return;sel=(sel+(e.deltaY>0?1:9))%10;ui.inv=1},{passive:true});
$('talk').addEventListener('mousedown',e=>{if(ui.skip&&!e.target.closest('button'))ui.skip()});
addEventListener('pagehide',saveGame);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame()});

resize();buildArt();buildSheets();buildItems();genWorld(20261);newPlayer();placePlayer();calc();titleX=(MIDX+30)*TS;$('bCont').hidden=$('bDown').hidden=!hasSave();requestAnimationFrame(frame);
