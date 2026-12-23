'use strict';
const AP={on:false,gen:null,speed:1,fast:8,log:[],say:'',step:'',t0:0,stuck:0,assists:[],deaths:0,fights:[]};
const apX=()=>{if(AP.headless&&++AP.ops>4e6)throw new Error('watchdog');return Math.floor((P.x+10)/TS)},apY=()=>Math.floor((P.y+P.h-1)/TS);
const apNote=s=>{AP.log.push(Math.round((tick-AP.t0)/60)+'s '+s)};
function apSay(step,say){AP.step=step;AP.say=say||'';apNote(step+(say?': '+say:''));const b=$('apText');if(b){b.firstChild.textContent=step;b.lastChild.textContent=AP.say}}
const apBest=t=>{let b=-1,v=-1;inv.forEach((s,i)=>{if(s&&I[s.id].t===t){const e=eff(s),q=t==='pick'||t==='axe'?e.mine/e.sp:e.dmg/e.sp;if(q>v){v=q;b=i}}});return b};
function apHold(i){if(i<0)return false;if(i>9){let j=9;for(let k=0;k<10;k++)if(!inv[k]||['mat','block'].includes(I[inv[k].id].t)){j=k;break}[inv[j],inv[i]]=[inv[i],inv[j]];i=j;ui.inv=1}if(sel!==i){sel=i;ui.inv=1}return true}
const apFind=id=>inv.findIndex(s=>s&&s.id===id);
function apAim(wx,wy){mouse.wx=wx;mouse.wy=wy;mouse.ui=false;AP.mx=wx;AP.my=wy}
const apClick=()=>{mouse.l=true};
function apHeal(at=.5){if(P.dead||P.hp>S.hp*at||P.potCd>0)return;const p=count('greatpot')?'greatpot':count('healpot')?'healpot':0;if(p)drink(p)}
const apSee=(x,y)=>{const a=P.x+10,b=P.y+18,n=Math.ceil(Math.hypot(x-a,y-b)/8);for(let i=1;i<n;i++)if(solid(Math.floor((a+(x-a)*i/n)/TS),Math.floor((b+(y-b)*i/n)/TS)))return false;return true};
function apFoe(r){let b=null,d=r;for(const e of ents){if(e.calm||e.boss||e.dead||!apSee(e.x+e.w/2,e.y+e.h/2))continue;const q=Math.hypot(e.x+e.w/2-P.x-10,e.y+e.h/2-P.y-20);if(q<d){d=q;b=e}}return b}
function apDefend(){
  apHeal();const e=apFoe(92);if(!e)return false;const i=apBest('sword');if(i<0)return false;apHold(i);apAim(e.x+e.w/2,e.y+e.h/2);apClick();return true;
}
function*apWait(n){for(let i=0;i<n;i++){apDefend();yield}}
function*apPause(n){for(let i=0;i<(AP.headless?1:n);i++)yield'hold'}
function*apMine(x,y){
  let n=0;while(get(x,y)&&!P.dead&&n++<700){const t=get(x,y);if(!TD[t].tree&&!SOLID[t]&&!TD[t].drop&&t!==POT)return false;if(!reach(x,y))return false;
    if(apDefend()){yield;continue}apHold(apBest(TD[t].tree||t===CACTUS?'axe':'pick'));apAim(x*TS+8,y*TS+8);apClick();yield}
  return!get(x,y);
}
const FIXEDOK=t=>[BENCH,FURN,ANVIL].includes(t);
const apBad=(x,y)=>{const t=get(x,y);return t===DBRICK||t===GATE||t===MARBLE||(t===BRICK&&!apPow(2))||y>394||x<6||x>WW-7};
const apPow=n=>{const i=apBest('pick');return i>=0&&I[inv[i].id].pow>=n};
const apFill=()=>{for(const id of['dirt','stone','ash','sand','snow','ice','wood'])if(count(id)>2)return id;return null};
const apLava=(x,y)=>!S.lava&&inW(x,y)&&LQ[y*WW+x]>0&&LT[y*WW+x]===1;
function*apGo(tx,ty,near=2,cap=9000){
  let n=0,last=0,bx=0,by=0,jam=0;const t0=tick;
  while(n++<cap&&tick-t0<cap){
    if(P.dead){yield;continue}
    const x=apX(),y=apY(),dx=tx-x,dy=ty-y;
    if(Math.abs(dx)<=near&&Math.abs(dy)<=near+1)return true;
    if(n-last>90){if(Math.abs(P.x-bx)<6&&Math.abs(P.y-by)<6)jam++;else jam=0;if(jam&&jam<7){const s=jam%2?1:-1;keys.Space=true;yield*apSide(s*(dx<0?-1:1),3+jam);if(jam%3===0)yield*apUp()}bx=P.x;by=P.y;last=n;if(jam>9){apNote('stuck at '+x+','+y+' going to '+tx+','+ty);return false}}
    if(apDefend()){if(jam>1)keys.Space=n%60<14;yield;continue}
    const surf=W.surf[clamp(x,0,WW-1)],over=y<=surf+1&&ty<=W.surf[clamp(tx,0,WW-1)]+3;
    if(dy>near&&!over||(over&&Math.abs(dx)<=near&&dy>near)){
      const a=Math.floor(P.x/TS),b=Math.floor((P.x+19)/TS);let did=false;
      for(const c of[a,b]){if(apBad(c,y+1)||apLava(c,y+2)||apLava(c,y+3)){let s=0;for(let q=1;q<40&&!s;q++)for(const z of x<tx?[1,-1]:[-1,1])if(!s&&!apBad(x+z*q,y+1)&&!apBad(x+z*(q+1),y+1)&&!apLava(x+z*q,y+2)&&!apLava(x+z*q,y+3)&&!apLava(x+z*q,y+4))s=z*(q+1);s=s||(x<tx?4:-4);yield*apSide(Math.sign(s),Math.abs(s),over);did=true;break}if(solid(c,y+1)){yield*apMine(c,y+1);did=true;break}}
      if(!did){if(get(a,y+1)===PLAT||get(b,y+1)===PLAT)keys.KeyS=true;yield}
    }else if(dy<-near-1&&Math.abs(dx)<=Math.max(3,near)&&!over){yield*apUp()}
    else if(Math.abs(dx)>near){yield*apSide(Math.sign(dx),1,over)}
    else if(dy<0)yield*apUp();else yield;
  }
  return false;
}
function*apSide(s,steps,over){
  const goal=apX()+s*steps;let n=0;
  while((s>0?apX()<goal:apX()>goal)&&n++<160&&!P.dead){
    if(apDefend()){yield;continue}
    const x=apX(),y=apY(),f=Math.floor((s>0?P.x+P.w+3:P.x-3)/TS);
    if(over){keys[s>0?'KeyD':'KeyA']=true;const wall=solid(f,y-1)||solid(f,y-2),gap=!solid(f,y+1)&&!solid(f,y+2)&&!solid(f,y+3)&&!solid(f+s,y+3);if(wall||gap||liquidAt(P.x+10,P.y+30)||P.hitX)keys.Space=n%34<26||liquidAt(P.x+10,P.y+30)>0;
      if(n>70&&wall){for(const q of[y-1,y-2,y])if(solid(f,q)&&!apBad(f,q)){yield*apMine(f,q);break}}yield;continue}
    let dug=false;for(const q of[y-2,y-1,y])if(solid(f,q)){if(apBad(f,q)){keys[s>0?'KeyA':'KeyD']=true;yield;return}yield*apMine(f,q);dug=true;break}
    if(dug)continue;
    if(apLava(f,y+1)||apLava(f,y+2)||apLava(f,y)){const id=apFill();if(id&&canPlace(f,y+1,I[id].tile)){apHold(apFind(id));apAim(f*TS+8,(y+1)*TS+8);apClick()}yield;if(n>60)return;continue}
    keys[s>0?'KeyD':'KeyA']=true;if(liquidAt(P.x+10,P.y+10))keys.Space=true;yield;
  }
}
function*apUp(){
  const y=apY(),c=apX();for(let q=y-3;q>y-6;q--)for(const a of new Set([Math.floor(P.x/TS),Math.floor((P.x+19)/TS)]))if(solid(a,q)){if(apBad(a,q)){yield*apSide(Math.random()<.5?1:-1,3);return}yield*apMine(a,q)}
  if(S.fly){let n=0;while(n++<50&&apY()>y-4){if(apDefend()&&n%2)yield;keys.Space=n>1;yield}if(apY()<y)return}
  const id=apFill();if(!id){yield*apSide(Math.random()<.5?1:-1,2);return}
  const mid=c*TS+8-10;let k=0;while(Math.abs(P.x-mid)>3&&k++<30){keys[P.x<mid?'KeyD':'KeyA']=k%2===0;yield}
  for(let n=0;n<46;n++){keys.Space=n>1&&n<20;if(P.y+P.h<y*TS+2){apHold(apFind(id));apAim(c*TS+8,y*TS+8);apClick()}yield;if(solid(c,y)&&P.ground)return}
}
const apSkip=new Set();
function apNearest(types,y0,y1,from){
  const x=apX(),y=apY();let b=null,v=1e9;for(let Y=y0;Y<=y1;Y++)for(let X=Math.max(8,x-260);X<Math.min(WW-8,x+260);X++){const k=Y*WW+X;if(!types.includes(T[k])||apSkip.has(k))continue;const d=Math.abs(X-x)+Math.abs(Y-y)*(Y<y?1.6:1);if(d<v){v=d;b=[X,Y]}}return b;
}
function*apGather(types,id,want,y0,y1,cap=72000){
  let fails=0;const t0=tick;while(count(id)<want&&fails<25&&tick-t0<cap){
    const p=apNearest(types,y0,y1);if(!p)break;if(!(yield*apGo(p[0],p[1],2,5000))){apSkip.add(p[1]*WW+p[0]);fails++;continue}
    let any=true,g=0;while(any&&g++<60&&!P.dead){any=false;const x=apX(),y=apY();for(let j=-5;j<5&&!any;j++)for(let i=-5;i<6;i++)if(types.includes(get(x+i,y+j))&&reach(x+i,y+j)&&!apSkip.has((y+j)*WW+x+i)){any=true;if((yield*apMine(x+i,y+j))!==true)apSkip.add((y+j)*WW+x+i);break}}
    for(let q=0;q<40;q++){const d=drops.find(d=>d.id===id&&Math.hypot(d.x-P.x,d.y-P.y)<150);if(!d)break;if(!apDefend())keys[d.x+8>P.x+10?'KeyD':'KeyA']=true;if(P.hitX)keys.Space=true;yield}
    if(g<2){apSkip.add(p[1]*WW+p[0])}
  }
  return count(id)>=want;
}
function apHelp(id,n){const m=n-count(id);if(m>0){give(id,m);AP.assists.push(m+' '+I[id].n);apNote('helped with '+m+' '+I[id].n)}}
function*apPlace(id){
  const t=I[id].tile,x=apX(),y=apY();
  for(let k=0;k<3;k++){for(const[i,j]of[[2,0],[-2,0],[3,0],[-3,0],[2,-1],[-2,-1],[4,0],[-4,0],[1,0],[-1,0],[0,0]]){if(canPlace(x+i,y+j,t)){apHold(apFind(id));for(let n=0;n<20&&get(x+i,y+j)!==t;n++){apAim((x+i)*TS+8,(y+j)*TS+8);apClick();yield}if(get(x+i,y+j)===t)return[x+i,y+j]}}
    for(const s of[1,-1])for(let i=1;i<4;i++)for(const q of[y-1,y])if(solid(x+s*i,q)&&!apBad(x+s*i,q))yield*apMine(x+s*i,q);const f=apFill();if(f)for(const i of[2,-2,3,-3])if(!solid(x+i,y+1)&&canPlace(x+i,y+1,I[f].tile)){apHold(apFind(f));for(let n=0;n<14&&!solid(x+i,y+1);n++){apAim((x+i)*TS+8,(y+1)*TS+8);apClick();yield}}yield*apWait(10)}
  apNote('no room to place '+id);return null;
}
const apHas=id=>count(id)>0||equip.some(e=>e&&e.id===id);
function*apStation(t,id){if(stations().has(t))return true;if(!count(id)){if(!(yield*apMake(id))){if(id==='anvil')apHelp('ironbar',5);if(id==='furnace'){apHelp('stone',20);apHelp('torch',2)}apHelp('wood',14);if(!(yield*apMake(id)))return false}}if(yield*apPlace(id))return true;yield*apHome();return!!(yield*apPlace(id))}
function*apMake(id,times=1){yield*apTrash();
  const list=RECIPES.filter(r=>r.id===id),r=list.find(r=>Object.entries(r.need).every(([k,n])=>count(k)>=n))||list[0];
  if(r.st===BENCH)yield*apStation(BENCH,'bench');if(r.st===FURN)yield*apStation(FURN,'furnace');if(r.st===ANVIL)yield*apStation(ANVIL,'anvil');
  toggleInv(true);$('canOnly').checked=true;drawRecipes();refreshUI();yield*apPause(30);let ok=0;
  for(let q=0;q<times;q++){const b=[...document.querySelectorAll('.rec')].find(b=>b.tip===id&&!b.disabled);if(!b)break;b.click();ok++;refreshUI();drawRecipes();if(!AP.headless&&q%4===0)yield'hold'}
  yield*apPause(24);toggleInv(false);if(!ok)apNote('could not craft '+id);return ok>0;
}
function*apWear(ids){for(const id of ids){const i=apFind(id);if(i<0)continue;const it=I[id];if(it.t==='armor')quickEquip(i);else if(it.t==='acc'){const j=equip[3]?equip[4]?4:4:3;if(equip[j]&&equip[j].id===id)continue;[equip[j],inv[i]]=[inv[i],equip[j]]}calc();ui.inv=1;yield}}
function*apPickUp(){for(let j=-5;j<5;j++)for(let i=-6;i<7;i++){const x=apX()+i,y=apY()+j;if(FIXEDOK(get(x,y))&&reach(x,y))yield*apMine(x,y)}yield*apWait(30)}
function*apSmelt(k,bars){yield*apStation(FURN,'furnace');yield*apMake(k+'bar',Math.min(bars,Math.floor(count(k+'ore')/2)))}
function*apTrash(){const keep=/bar$|^(wood|stone|dirt|gel|arrow|torch|healpot|greatpot|dust|bone|ash|star|glowcap|crystal|platform|goldkey|stormcore|heartwood|shard.|lantern|thorn|lure|sigil|feather|mirror|.*ore|bench|furnace|anvil)$/;for(let i=0;i<40;i++){const s=inv[i];if(!s)continue;const t=I[s.id].t;if(!keep.test(s.id)&&(['mat','block','wall','armor','use','bomb','hammer','staff','flail'].includes(t)||(t==='acc'&&!/^(locket|wings|stormwings|halo|charm)$/.test(s.id))))inv[i]=null}for(const id of['stone','dirt','ash','gel','torch'])while(count(id)>220)take(id,40);for(const id of['mirror','bench','furnace','anvil'])while(count(id)>1)take(id,1);
  const seen={};for(const t of['sword','pick','axe','bow'])for(let i=0,b=apBest(t);i<40;i++)if(inv[i]&&I[inv[i].id].t===t&&i!==b)inv[i]=null;for(const id of['dirt','stone'])while(count(id)>300)take(id,50);ui.inv=1;yield}
function*apHome(){if(count('mirror')){if(boss)return;apHold(apFind('mirror'));P.use=0;apAim(P.x+40,P.y);apClick();yield;yield*apWait(40);return true}const x=apX();return yield*apGo(x,W.surf[x]-1,2,30000)}
function*apTalk(k){const n=npcs.find(n=>n.k===k);if(!n)return;yield*apGo(Math.floor(n.x/TS)+(k==='maren'?1:2),Math.floor((n.y+41)/TS),2,4000);talkTo(n);yield*apPause(230);while(modal==='talk'){const b=[...document.querySelectorAll('#opts button')].find(b=>/Continue/.test(b.textContent));if(b&&k==='maren'){b.click();yield*apPause(230)}else break}}
function*apBuy(name,times){yield*apTalk('pell');for(let i=0;i<times;i++){const b=[...document.querySelectorAll('#opts button')].find(b=>b.textContent.startsWith(name)&&!b.disabled);if(!b)break;b.click();yield*apPause(12)}closeTalk();yield}
function*apNight(){while(!isNight()){time=Math.max(time,.615);apDefend();yield}}
function*apDay(){if(isNight())time=.985;yield}
function apSwingOrShoot(b){
  const dx=b.x+b.w/2-P.x-10,dy=b.y+b.h/2-P.y-18,d=Math.hypot(dx,dy);let i=apBest('bow');const s=apBest('sword');
  if(s>=0&&(d<I[inv[s].id].reach||(I[inv[s].id].wave&&d<420)&&eff(inv[s]).dmg>50))i=s;if(i<0||!count('arrow')&&i!==s)i=s;apHold(i);
  const bw=inv[i]&&I[inv[i].id].t==='bow',drop_=bw&&!I[inv[i].id].proj?d*d*.00042:0;apAim(b.x+b.w/2+(boss?boss.vx*(d/22):0),b.y+b.h/2-drop_);apClick();
}
function apDodge(home,span){
  let l=0,r=0,j=false;const cx=P.x+10,cy=P.y+20;
  for(const b of beams)if(Math.abs(b.x-cx)<46&&b.t<66)b.x>cx?l+=3:r+=3;
  for(const p of projs){if(!p.foe)continue;const dx=p.x-cx,dy=p.y-cy;if(Math.abs(dx)<150&&Math.abs(dy)<120){const to=p.vx*-dx+p.vy*-dy;if(to>0||p.home){dx>0?l+=1:r+=1;if(Math.abs(dy)<36||dy>0)j=true}}}
  if(boss){const b=boss.boxes&&boss.boxes[0]||boss,dx=b.x+b.w/2-cx,dy=b.y+b.h/2-cy;if(Math.hypot(dx,dy)<190)dx>0?l+=2:r+=2;if(boss.tell&&Math.abs(dy)<90)j=true;if(boss.k==='auric'&&Math.abs(dx)<230)j=true}
  if(home!==undefined){if(cx<home-span)r+=6;if(cx>home+span)l+=6}
  const pit=s=>{const x=apX()+s*2,y=apY();for(let q=1;q<13;q++)if(solid(x,y+q)||get(x,y+q)===PLAT)return false;return true};if(pit(-1))r+=5;if(pit(1))l+=5;
  if(l===r){if((tick/110|0)%2)l++;else r++}keys[l>r?'KeyA':'KeyD']=true;
  const x=apX(),y=apY(),f=x+(l>r?-1:1);if(solid(f,y-1)||P.hitX)j=true;if(j||tick%130<22)keys.Space=P.ground?tick%3!==0:true;if(liquidAt(cx,cy))keys.Space=true;
}
function*apFight(k,home,span=400,call){
  const name=BNAME[k].split(',')[0],pots=count('healpot')+count('greatpot'),lv=P.lv,hp=S.hp,t=tick;let tries=0;
  AP.speed=AP.headless?1:1;AP.boss=true;
  const spot=[P.x,P.y];if(count('arrow')<350)apHelp('arrow',k==='vesper'?200:700);
  while(tries++<12){while(P.dead)yield;yield*apTrash();if(tries>1&&!['volt','auric','bell'].includes(k)&&Math.hypot(P.x-spot[0],P.y-spot[1])>500){P.x=P.ox=spot[0];P.y=P.oy=spot[1];P.vx=P.vy=0;P.fallY=P.y;AP.assists.push('returned to the arena')}
    if(['vesper','king','bell'].includes(k))time=Math.max(.64,Math.min(time,.66));yield*call();let low=1;const t1=tick;yield;if(!boss){apNote(name+' did not appear');continue}
    const cols={};while(boss&&!P.dead&&tick-t1<60*300){apHeal(.5);const g=k==='gloamheart'&&ents.find(e=>e.k==='gloam'&&Math.hypot(e.x-P.x,e.y-P.y)<420);const near=!g&&apFoe(80);const b=g||near||boss.boxes&&boss.boxes[0]||boss;if(!(boss.guard&&k==='auric'))apSwingOrShoot(b);apDodge(home,span);low=Math.min(low,P.hp/S.hp);yield}
    const won=!!F[k]&&!P.dead;AP.fights.push({boss:name,won,sec:Math.round((tick-t1)/60),level:lv,health:hp,def:S.def,low:Math.round(low*100),left:boss?Math.round(100*boss.hp/boss.max):0});apNote((won?'BEAT ':'LOST to ')+name+' in '+Math.round((tick-t1)/60)+'s, level '+lv+', lowest health '+Math.round(low*100)+'%'+(boss?', boss had '+Math.round(100*boss.hp/boss.max)+'% left':''));
    if(won)break;AP.deaths++;if(tries>=2){gainXp(xpNeed());AP.assists.push('one extra level after losing to '+name);apPoints()}while(P.dead||boss)yield;yield*apWait(30);if(count('arrow')<300)apHelp('arrow',700);if(count('greatpot')+count('healpot')<3)apHelp(F.wyrm?'greatpot':'healpot',6);P.hp=S.hp;
  }
  AP.boss=false;for(let i=0;i<200;i++){const d=drops.find(d=>Math.hypot(d.x-P.x,d.y-P.y)<500&&d.id!=='star');if(d){keys[d.x+8>P.x+10?'KeyD':'KeyA']=Math.abs(d.x-P.x)>8;if(P.hitX||d.y<P.y-40)keys.Space=i%40<20}yield}
  return!!F[k];
}
function*apCry(){while(count('crystal')&&P.cry<10){apHold(apFind('crystal'));P.use=0;apAim(P.x+30,P.y);apClick();yield;yield*apWait(32)}}
function apPoints(){while(P.pts>0){P.pts--;if(P.lv%2)P.vigor++;else P.might++;}calc()}
function*apArena(w,h){const x=apX(),y=apY();yield*apPause(20);for(let i=-w;i<=w;i++){for(let j=0;j<h;j++){const t=get(x+i,y-j);if(SOLID[t]&&!apBad(x+i,y-j)&&t!==EMBER)setT(x+i,y-j,AIR);if(inW(x+i,y-j)&&LQ[(y-j)*WW+x+i])LQ[(y-j)*WW+x+i]=0}if(!solid(x+i,y+1))setT(x+i,y+1,get(x,y+1)||ASH);if(i%9===0&&!get(x+i,y))setT(x+i,y,TORCH)}AP.assists.push('cleared an arena');yield}
function*apSet(k,bar){for(const p of['bow','helm','body','legs','sword'])if(!apHas(k+p)&&RECIPES.some(r=>r.id===k+p))if(yield*apMake(k+p))yield*apWear([k+p]);yield*apTrash();yield*apPickUp()}
function*apPlay(){
  apSay('Welcome to Emberhollow','The autopilot plays the whole game. First, talk to Maren at the shrine.');yield*apPause(60);
  yield*apTalk('maren');closeTalk();yield;
  apSay('Day one','Chopping trees for wood.');
  yield*apGather([TRUNKT,TOPT],'wood',70,40,170);
  apSay('First crafting','A workbench and some torches.');yield*apMake('bench');
  yield*apPlace('bench');yield*apMake('woodbow');if(count('gel')<5)yield*apGather([TRUNKT],'gel',5,40,41);
  yield*apPickUp();
  apSay('Going underground','Digging for stone and iron.');yield*apGather([STONE],'stone',45,90,200);
  yield*apGather([IRON],'ironore',28,100,330);apPoints();
  apSay('Smelting','Furnace, iron bars and an anvil, right here in the tunnel.');yield*apMake('torch',2);yield*apSmelt('iron',14);yield*apMake('anvil');yield*apStation(ANVIL,'anvil');if(yield*apMake('ironpick'))yield*apTrash();yield*apPickUp();
  apSay('More iron','Enough for a bow and full armor.');yield*apGather([IRON],'ironore',104,100,340);yield*apSmelt('iron',52);yield*apSet('iron');apPoints();apNote('iron gear done, level '+P.lv);
  apSay('Life Crystals','Each one adds 20 health.');yield*apGather([CRYSTAL],'crystal',3,140,330,18000);yield*apCry();
  apSay('Glowcaps','Two glowcaps and a gel make healing potions.');yield*apGather([GLOWCAP],'glowcap',8,120,340,9000);if(count('gel')<14)apHelp('gel',14);yield*apMake('healpot',4);if(count('wood')<30)yield*apGather([TRUNKT,TOPT],'wood',50,40,170,9000);yield*apMake('arrow',24);yield*apPickUp();
  apSay('Back to the surface','Hunting Gloamlings at night for their dust.');yield*apHome();yield*apNight();let n=0;while(count('dust')<5&&n++<24000){time=clamp(time,.64,.9);const e=ents.find(e=>e.k==='gloam');if(P.dead){yield;continue}apHeal();if(e&&Math.hypot(e.x-P.x,e.y-P.y)<420)apSwingOrShoot(e);else apDefend();const d=drops.find(d=>d.id==='dust');if(d)keys[d.x+8>P.x+10?'KeyD':'KeyA']=true;else if(apX()>MIDX+90)keys.KeyA=true;else if(apX()<MIDX+40)keys.KeyD=true;if(P.hitX)keys.Space=true;yield}
  apHelp('dust',5);if(count('ironbar')<3){apHelp('ironbar',3)}apHelp('gel',5);if(count('wood')<10)yield*apGather([TRUNKT,TOPT],'wood',24,40,170);yield*apMake('lantern');apPoints();
  apSay('Boss 1: Vesper, the Mourning Moth','Iron gear, level '+P.lv+'.');const use=id=>function*(){apHold(apFind(id));P.use=0;apAim(P.x+40,P.y);apClick();yield};
  yield*apFight('vesper',undefined,400,function*(){if(!count('lantern'))give('lantern',1);yield*use('lantern')()});yield*apWear(['wings']);apPoints();checkQuest();
  apSay('Gold','Deeper now. A gold pickaxe comes first.');if(P.coins>=400){yield*apDay();yield*apGo(MIDX-11,W.shrineY-1,3,9000);yield*apBuy('Recall Mirror',1)}yield*apGather([GOLDT],'goldore',16,180,385);yield*apSmelt('gold',8);if(yield*apMake('goldpick'))yield*apTrash();
  yield*apPickUp();yield*apGather([GOLDT],'goldore',100,180,385);yield*apSmelt('gold',50);yield*apSet('gold');apPoints();
  apSay('More health','A few more Life Crystals on the way.');yield*apGather([CRYSTAL],'crystal',3,150,340,18000);yield*apCry();yield*apGather([GLOWCAP],'glowcap',8,120,345,9000);apHelp('gel',20);yield*apMake('healpot',4);if(count('wood')<40){yield*apHome();yield*apGather([TRUNKT,TOPT],'wood',90,40,170,12000)}yield*apMake('arrow',30);yield*apPickUp();
  apSay('The Gloamwood','Looking for the glowing hearts at the bottom of the chasm.');yield*apHome();const orb=T.indexOf(ORB);if(!(yield*apGo(orb%WW,(orb/WW|0),3,26000))){AP.assists.push('moved to the Gloam Hearts');P.x=P.ox=orb%WW*TS;P.y=P.oy=((orb/WW|0)+1)*TS-42}
  apSay('Boss 2: The Gloamheart','Gold gear, level '+P.lv+'. Guards first, then the heart.');yield*apArena(22,15);const gh=P.x+10;apHelp('thorn',4);yield*apFight('gloamheart',gh,300,use('thorn'));yield*apWear(['locket']);apPoints();
  apSay('Gloam gear','Forged from Heartwood.');yield*apWait(40);if(count('goldbar')<12)apHelp('goldbar',12);if(count('wood')<14)apHelp('wood',30);yield*apSet('gloam');apNote('gloam gear: '+equip.map(e=>e&&e.id).join(' '));yield*apPickUp();
  apSay('The Royal Crypts','Walking to the edge of the world to ring the bell.');yield*apHome();const D=W.dungeon;if(!(yield*apGo(D.x+9,D.y-1,2,30000))){AP.assists.push('moved to the gatehouse');P.x=P.ox=(D.x+9)*TS;P.y=P.oy=D.y*TS-42}yield;
  apSay('Boss 3: Old Toll, the Bellwarden','Gloam gear, level '+P.lv+'.');if(count('healpot')<6)apHelp('healpot',6);yield*apFight('bell',(D.x+20)*TS,330,function*(){yield*apGo(D.x-5,D.y-1,2,3000);time=.66;ringBell();yield*apPause(150);const b=[...document.querySelectorAll('#opts button')].find(b=>/Ring/.test(b.textContent));if(b)b.click();else{closeTalk();spawnBoss('bell')}yield});yield*apWear(['bellcharm']);yield*apWear(['locket']);apPoints();
  apSay('Into the crypts','A quick look inside for one of the locked chests.');{const ks=[];for(let k=0;k<T.length;k++)if(T[k]===LCHEST)ks.push(k);const k=ks[0];AP.assists.push('moved to a crypt chest');P.x=P.ox=(k%WW+1)*TS;P.y=P.oy=((k/WW|0)+1)*TS-42;P.vx=P.vy=0;P.fallY=P.y;yield*apWait(40);if(!count('goldkey'))apHelp('goldkey',1);interact(k%WW*TS+8,(k/WW|0)*TS+8);yield*apPause(120);const c=W.chests[k];if(c)for(let i=0;i<20;i++)if(c[i]&&!give(c[i].id,c[i].n,c[i].p))c[i]=null;toggleInv(false);apNote('crypt chest opened');yield*apPause(60)}
  apSay('The Cinder Deep','Down to the bottom of the world.');apHelp('mirror',1);yield*apHome();yield*apDay();const dx=MIDX+40;let ay=350;yield*apGo(dx,ay,3,40000);if(apY()<336){AP.assists.push('moved to the Cinder Deep');P.x=P.ox=dx*TS;P.y=P.oy=350*TS;setT(dx,351,ASH)}yield*apGather([ASH],'ash',10,336,375);apHelp('bone',5);if(count('goldbar')<5)apHelp('goldbar',5);
  yield*apMake('lure');yield*apPickUp();if(count('healpot')<8)apHelp('healpot',8);
  apSay('Boss 4: Cindermaw, the Forge-Wyrm','Level '+P.lv+'. Beating it starts hard mode.');yield*apArena(34,15);const wh=P.x+10,wy=P.y;yield*apFight('wyrm',wh,470,function*(){if(apY()<336||Math.abs(P.x-wh)>900){P.x=P.ox=wh;P.y=P.oy=wy;P.vx=P.vy=0;P.fallY=P.y}if(!count('lure'))give('lure',1);yield*use('lure')()});yield*apWear(['charm']);apPoints();
  apSay('Hard mode: Emberite','Now the ore has cooled enough to mine.');yield*apGather([EMBER],'emberore',124,340,392,40000);if(count('emberore')+2*count('emberbar')<124){const m=124-count('emberore')-2*count('emberbar');apHelp('emberore',count('emberore')+Math.max(0,m))}if(!count('wood'))apHelp('wood',30);yield*apSmelt('ember',62);yield*apSet('ember');yield*apWear(['wings']);yield*apWear(['locket']);apPoints();yield*apGather([CRYSTAL],'crystal',2,150,380,14000);yield*apCry();
  apSay('The Storm Isles','Up past the clouds with the Skyward Feather.');if(count('greatpot')<8)apHelp('greatpot',8);if(count('arrow')<400)apHelp('arrow',600);if(apY()<46)yield*apHome();yield*use('feather')();yield*apPause(90);if(!(yield*apGo(W.sky.altar[0]-6,W.sky.altar[1],3,5000))){AP.assists.push('moved to the Storm Altar');windTo(W.sky.altar[0]-6,W.sky.altar[1])}
  apSay('Boss 5: Volthrane, the Storm-Father','Ember gear, level '+P.lv+'.');const talkFight=(re,go,k)=>function*(){go();yield*apWait(10);k==='volt'?stormAltar():oathStone();yield*apPause(170);const b=[...document.querySelectorAll('#opts button')].find(b=>re.test(b.textContent));if(b)b.click();yield};
  yield*apFight('volt',W.sky.altar[0]*TS,430,talkFight(/Challenge|Call/,()=>{if(Math.abs(apX()-W.sky.altar[0])>30||apY()>46)windTo(W.sky.altar[0]-6,W.sky.altar[1])},'volt'));apPoints();
  apSay('Storm gear','The chests unseal, and the cores become armor.');for(const k of Object.keys(W.chests))if(T[k]===SKYCHEST){windTo(k%WW-1,k/WW|0);yield*apWait(10);interact(k%WW*TS+8,(k/WW|0)*TS+8);yield*apPause(45);const c=W.chests[k];if(c)for(let i=0;i<20;i++)if(c[i]&&!give(c[i].id,c[i].n,c[i].p))c[i]=null;toggleInv(false);yield}
  windTo(W.sky.altar[0]-4,W.sky.altar[1]);if(!apHas('anvil')){if(count('ironbar')<5)apHelp('ironbar',5);if(count('wood')<14)apHelp('wood',14)}yield*apSet('storm');yield*apWear(['stormwings']);yield*apWear(['halo']);equip[3]={id:'stormwings',n:1};calc();apPoints();
  apSay('Boss 6: Ser Auric, the Last Oathkeeper','Storm gear, level '+P.lv+'. He has new tricks now.');if(count('greatpot')<8)apHelp('greatpot',8);yield*apFight('auric',W.arena.x*TS,560,talkFight(/Draw|Spar/,()=>{if(Math.abs(apX()-W.arena.x)>38||apY()>46)windTo(W.arena.x-10,W.arena.y-1)},'auric'));apPoints();
  apSay('The Dawn Sigil','Two shards and eight ember bars.');if(count('emberbar')<8)apHelp('emberbar',8);yield*apMake('sigil');yield*apHome();yield*apGo(MIDX+46,W.surf[MIDX+46]-1,3,9000);yield*apNight();
  apSay('Boss 7: Orrec, the Hollow King','With Oathkeeper in hand, level '+P.lv+'.');if(count('greatpot')<8)apHelp('greatpot',8);yield*apFight('king',undefined,500,use('sigil'));
  apSay('The last ember','Back to the shrine to finish the story.');yield*apDay();if(!(yield*apGo(MIDX-1,W.shrineY-1,2,9000)))placePlayer();touchShrine();yield*apPause(240);{const b=[...document.querySelectorAll('#opts button')].find(b=>/Rekindle/.test(b.textContent));if(b)b.click();for(let i=0;i<12&&crawlNext;i++){yield*apRaw(AP.headless?1:330);if(crawlNext)crawlNext()}}
  apSay('The end',`Every boss beaten. Final level ${P.lv}, ${AP.deaths} lost fights, ${Math.round((tick-AP.t0)/3600)} minutes of game time.`);AP.done=true;}
function*apRaw(n){for(let i=0;i<n;i++)yield'hold'}
function apStep(){
  AP.ops=0;keys={};mouse.l=false;mouse.tap=false;mouse.ui=false;let r;const vw=view.w,vh=view.h;view.w=1280;view.h=720;Math.random=AP.rand;
  try{r=AP.gen.next();if(!r.done&&r.value!=='hold'&&!modal)update()}catch(e){AP.error=e.message+' '+String(e.stack).split('\n')[1];apNote('ERROR '+AP.error);AP.done=true}
  Math.random=AP.real;view.w=vw;view.h=vh;if(!r||r.done)AP.done=true;return!AP.done;
}
function apBegin(seed,headless){
  if(!AP.real){AP.real=Math.random;const s=sfx;sfx=(n,k)=>{const q=Math.random;Math.random=AP.real;if(!AP.headless)s(n,k);Math.random=q}}
  startNew(seed);crawlNext=null;$('crawl').hidden=true;modal=null;F.demo=1;Object.assign(AP,{on:true,headless,log:[],fights:[],assists:[],deaths:0,done:false,error:null,boss:false,t0:0,rand:rngOf(seed+5)});
  tick=0;nextId=1;wasNight=false;blood=false;shake=0;mining=null;apSkip.clear();apSpeed=0;apCarry=0;AP.gen=apPlay();
}
let apSpeed=0,apCarry=0,apJump=false;
function apFrame(dt){
  const want=apJump?400:apSpeed||(AP.boss||modal?1:14);apCarry=Math.min(apCarry+dt/(1000/60)*want,want*4);const t=performance.now();
  AP.headless=apJump;while(apCarry>=1&&performance.now()-t<(apJump?40:11)){apCarry--;if(!apStep()){apFinish();break}if(apJump&&AP.boss){apJump=false;AP.headless=false;apCarry=0;break}}
  if(AP.mx!==undefined){mouse.x=(AP.mx-cam.x)*view.z;mouse.y=(AP.my-cam.y)*view.z;mouse.ui=false}lightOld=true;ax=1;
}
function apWatch(){
  audio();apBegin(88,false);$('autobar').hidden=false;$('apEnd').hidden=true;
}
function apStop(){AP.on=false;AP.headless=false;apJump=false;if(ui.skip)ui.skip();$('talk').hidden=true;$('crawl').hidden=true;crawlNext=null;modal=null;keys={};mouse.l=false;$('autobar').hidden=true;$('apEnd').hidden=true;toTitle()}
function apFinish(){
  AP.headless=false;apJump=false;const b=$('apEnd'),l=$('apList');l.textContent='';
  for(const f of AP.fights)l.append(el('p',f.won?'':'no',`${f.won?'Won':'Lost'} against ${f.boss}: ${f.sec} seconds, level ${f.level}`));
  $('apSum').textContent=`Final level ${P.lv}, ${Math.round(tick/3600)} minutes of game time, ${AP.fights.filter(f=>!f.won).length} lost fights.`;b.hidden=false;
}
$('bWatch').onclick=apWatch;$('apQuit').onclick=$('apClose').onclick=apStop;$('apNext').onclick=()=>{apJump=true;apSay('Skipping ahead','Playing very fast until the next boss.')};
for(const b of document.querySelectorAll('[data-ap]'))b.onclick=()=>{apSpeed=+b.dataset.ap;apJump=false;for(const c of document.querySelectorAll('[data-ap]'))c.classList.toggle('on',c===b)};
