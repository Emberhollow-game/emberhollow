'use strict';

const $=i=>document.getElementById(i),ui={inv:1,stats:1,open:false,chest:null};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};

let AC=null,busS,busM,noiseB;const vol={s:.6,m:.35};
function audio(){
  if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return}
  try{AC=new(window.AudioContext||window.webkitAudioContext)();busS=AC.createGain();busM=AC.createGain();const lp=AC.createBiquadFilter();lp.frequency.value=1900;busS.connect(AC.destination);busM.connect(lp);lp.connect(AC.destination);
    noiseB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setVol()}catch(e){AC=null}
}
function setVol(){if(AC){busS.gain.value=vol.s;busM.gain.value=vol.m}}

const SFX={bolt:['sawtooth',1400,120,.22,.2,.25],toll:['sine',220,208,1.7,.5,.05],swing:[0,0,0,.12,0,.16],dig:['triangle',140,60,.09,.25,.3],tink:['square',900,500,.06,.09,.12],tree:['triangle',120,40,.4,.3,.35],place:['triangle',220,150,.07,.3,.1],hit:['square',260,110,.09,.16,.16],die:['sawtooth',240,50,.25,.16,.2],ouch:['sawtooth',330,130,.16,.22,0],bow:['triangle',500,180,.12,.25,.08],magic:['sine',500,1100,.2,.2,0],jump:['sine',240,390,.1,.2,0],pick:['sine',640,980,.08,.2,0],level:['triangle',440,1320,.6,.35,0],drink:['sine',300,620,.25,.3,0],roar:['sawtooth',150,42,1.1,.38,.3],slam:['triangle',95,28,.35,.6,.45],beam:['sawtooth',900,180,.35,.2,.3],charge:['sine',180,760,.7,.22,0],thud:['triangle',110,60,.08,.25,.12],rumble:['triangle',58,40,.14,.35,.2],bossdie:['sawtooth',420,32,1.6,.36,.35],talk:['square',330,300,.03,.05,0],click:['square',700,700,.03,.07,0]};
const lastS={};
function sfx(n,k=1){
  if(!AC||!vol.s)return;const s=SFX[n],t=AC.currentTime;if(t-(lastS[n]||0)<.035)return;lastS[n]=t;const[w,a,b,d,v,nz]=s;
  if(w){const o=AC.createOscillator(),g=AC.createGain(),p=.94+Math.random()*.12;o.type=w;o.frequency.setValueAtTime(a*p,t);o.frequency.exponentialRampToValueAtTime(b*p,t+d);g.gain.setValueAtTime(v*k,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(busS);o.start(t);o.stop(t+d)}
  if(nz){const o=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();o.buffer=noiseB;f.type='bandpass';f.frequency.value=n==='swing'?1800:n==='tink'?3200:650;g.gain.setValueAtTime(nz*k,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f);f.connect(g);g.connect(busS);o.start(t,Math.random()*.5);o.stop(t+d)}
}
const TUNES={
  day:[220,[0,2,4,7,9],.27,[0,2,4,5,4,2,3,-1,1,3,5,7,5,4,2,-1,0,2,4,7,6,4,5,-1,3,2,1,2,0,-1,-1,-1],[0,-1,-1,-1,3,-1,-1,-1,1,-1,-1,-1,2,-1,-1,-1]],
  night:[196,[0,2,3,7,8],.42,[0,-1,4,-1,3,-1,2,-1,1,-1,-1,4,-1,3,-1,-1,0,-1,5,-1,4,-1,2,-1,3,-1,1,-1,0,-1,-1,-1],[0,-1,-1,-1,-1,-1,-1,-1,2,-1,-1,-1,1,-1,-1,-1]],
  cave:[165,[0,3,5,7,10],.5,[-1,0,-1,-1,3,-1,-1,-1,2,-1,-1,4,-1,-1,-1,-1,-1,1,-1,-1,5,-1,3,-1,-1,-1,0,-1,-1,-1,-1,-1],[0,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1]],
  boss:[147,[0,1,3,5,7,8,10],.155,[0,4,7,4,8,7,4,3,0,4,7,4,9,8,7,4,1,5,8,5,9,8,5,3,0,4,7,9,11,9,7,4],[0,0,-1,0,0,-1,0,-1,1,1,-1,1,4,-1,3,-1]]
};
let mT=0,mI=0,mN='';
function music(n){
  if(!AC||AC.state!=='running'||!vol.m)return;if(n!==mN){mN=n;mI=0;mT=AC.currentTime+.4}if(mT<AC.currentTime-.5)mT=AC.currentTime+.1;
  while(mT<AC.currentTime+.35){const[r,sc,st,le,ba]=TUNES[n],note=(d,o)=>r*Math.pow(2,(sc[d%sc.length]+12*Math.floor(d/sc.length))/12)*o;
    const play=(f,w,v,d)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,mT);g.gain.linearRampToValueAtTime(v,mT+.015);g.gain.exponentialRampToValueAtTime(.001,mT+d);o.connect(g);g.connect(busM);o.start(mT);o.stop(mT+d)};
    const a=le[mI%32],b=ba[mI%16],up=(mI>>5)%2&&n!=='boss'?2:1;if(a>=0){play(note(a,n==='boss'?1:up===2?1:2),n==='boss'?'square':'triangle',n==='boss'?.13:.3,st*3);if(n==='day')play(note(a,4),'sine',.05,st*2)}if(b>=0)play(note(b,.5),n==='boss'?'sawtooth':'triangle',n==='boss'?.26:.34,n==='boss'?st*1.6:st*7);mI++;mT+=st}
}

function log(s){const b=$('log');if([...b.children].some(c=>c.textContent===s))return;const d=el('div','',s);b.append(d);setTimeout(()=>d.remove(),7000);while(b.children.length>5)b.firstChild.remove()}
let banT=0;function banner(s){const b=$('banner');b.textContent=s;b.style.opacity=1;clearTimeout(banT);banT=setTimeout(()=>b.style.opacity=0,3200)}

let hand=null;
const iconUrl=id=>I[id].url||(I[id].url=I[id].ic.toDataURL());
const arrOf=k=>k==='inv'?inv:k==='equip'?equip:W.chests[ui.chest];
const GEARN=['Helmet','Mail','Greaves','Accessory','Accessory'];
function slotEl(k,i){const d=el('div','slot');d.k=k;d.i=i;const s=(arrOf(k)||[])[i];if(s){const m=el('img');m.src=iconUrl(s.id);m.alt=I[s.id].n;m.draggable=false;d.append(m);if(s.n>1)d.append(el('b','',s.n))}if(k==='inv'&&i<10){d.append(el('s','',(i+1)%10));if(i===sel)d.classList.add('sel')}return d}
function fill(id,k,a,b){const g=$(id);g.textContent='';for(let i=a;i<b;i++)g.append(slotEl(k,i))}
const fits=(i,s)=>{const it=I[s.id];return i<3?it.t==='armor'&&it.slot===i:it.t==='acc'&&!equip.some((e,j)=>j!==i&&e&&e.id===s.id)};
function quickEquip(i){const s=inv[i];if(!s)return;const it=I[s.id];let j=it.t==='armor'?it.slot:equip[3]?equip[4]?3:4:3;if(!fits(j,s))return;inv[i]=equip[j];equip[j]=s;calc();ui.inv=1;sfx('place')}
function slotDown(d,e){
  const a=arrOf(d.k),i=d.i,s=a[i];sfx('click');
  if(!ui.open){if(d.k==='inv')sel=i;ui.inv=1;return}
  if(e.shiftKey&&s&&!hand){if(d.k==='equip'){if(!give(s.id,s.n,s.p))a[i]=null}else if(d.k==='chest'){const l=give(s.id,s.n,s.p);if(l)s.n=l;else a[i]=null}
    else if(ui.chest!==null){const c=arrOf('chest');for(const q of c)if(q&&q.id===s.id&&I[s.id].max>1){q.n+=s.n;s.n=0;break}if(s.n){const f=c.indexOf(null);if(f>=0){c[f]=s;a[i]=null}}else a[i]=null}
    else if(['armor','acc'].includes(I[s.id].t))quickEquip(i);else{const r=i<10?[10,40]:[0,10];for(let j=r[0];j<r[1];j++)if(!inv[j]){inv[j]=s;inv[i]=null;break}}}
  else if(e.button===2){if(hand){if((!s||s.id===hand.id)&&d.k!=='equip'){if(s){if(s.n<I[s.id].max){s.n++;hand.n--}}else{a[i]={id:hand.id,n:1};hand.n--}if(!hand.n)hand=null}}else if(s){if(d.k!=='equip'&&['armor','acc'].includes(I[s.id].t))quickEquip(i);else if(d.k!=='equip'){const h=Math.ceil(s.n/2);hand={id:s.id,n:h};s.n-=h;if(!s.n)a[i]=null}}}
  else{if(hand&&d.k==='equip'&&!fits(i,hand))return;if(hand&&s&&s.id===hand.id&&I[s.id].max>1){const k=Math.min(hand.n,I[s.id].max-s.n);s.n+=k;hand.n-=k;if(!hand.n)hand=null}else{a[i]=hand;hand=s}}
  calc();ui.inv=1;
}
function tipFor(s){
  const id=s.id,i=eff(s),l=[],ph=S.phys,mg=S.mag;if(['sword','pick','axe'].includes(i.t))l.push(`${Math.round(i.dmg*ph)} melee damage`);if(i.t==='bow')l.push(`${Math.round((i.dmg+3)*ph)} ranged damage, uses arrows`);if(i.t==='flail')l.push(`${Math.round(i.dmg*ph)} melee damage`);if(i.t==='staff')l.push(`${i.multi?i.multi+' x ':''}${Math.round(i.dmg*mg)} magic damage, ${i.mana} mana`);
  if(i.pow)l.push(`Digging speed ${Math.round(i.mine/i.sp*100)}`);if(i.def)l.push(`${i.def} defense`);if(i.t==='armor'&&id!=='crown')l.push('Wear all three pieces of one metal for a set bonus');if(i.t==='armor'||i.t==='acc')l.push('Right click to wear');if(i.t==='block'||i.t==='wall')l.push('Can be placed');if(i.desc)l.push(i.desc);return l.join('\n');
}
function showTip(id,e){const t=$('tip');t.textContent='';const h=el('b','',eff(id).n);h.style.color=rarity(id);t.append(h,tipFor(id));t.hidden=false;moveTip(e)}
function moveTip(e){const t=$('tip');if(!t.hidden){t.style.left=Math.min(e.clientX+16,innerWidth-t.offsetWidth-8)+'px';t.style.top=Math.min(e.clientY+16,innerHeight-t.offsetHeight-8)+'px'}$('cursor').style.transform=`translate(${e.clientX+4}px,${e.clientY+4}px)`}

function stations(){const r=new Set(),x=P.x/TS|0,y=(P.y+20)/TS|0;for(let j=-4;j<5;j++)for(let i=-6;i<7;i++){const t=get(x+i,y+j);if(t===BENCH||t===FURN||t===ANVIL)r.add(t)}return r}
const canMake=(r,st)=>(!r.st||st.has(r.st))&&Object.entries(r.need).every(([k,n])=>count(k)>=n);
function drawRecipes(){
  const st=stations(),box=$('recipes'),only=$('canOnly').checked,top=box.scrollTop;box.textContent='';
  $('stations').textContent='Nearby: '+([...st].map(t=>TD[t].n).join(', ')||'no crafting station');
  const list=RECIPES.filter(r=>!only||canMake(r,st));if(!only)list.sort((a,b)=>canMake(b,st)-canMake(a,st));
  for(const r of list){const ok=canMake(r,st),b=el('button','rec'),m=el('img'),d=el('span','',I[r.id].n+(r.n>1?` (${r.n})`:'')),s=el('small');m.src=iconUrl(r.id);m.alt='';
    Object.entries(r.need).forEach(([k,n],i)=>{const q=el('span',count(k)>=n?'':'no',`${i?', ':''}${n} ${I[k].n}`);s.append(q)});if(r.st){const q=el('span',st.has(r.st)?'':'no',` at ${TD[r.st].n}`);s.append(q)}
    d.append(s);b.append(m,d);b.disabled=!ok;b.tip=r.id;b.onclick=e=>{for(let k=0;k<(e.shiftKey?10:1)&&canMake(r,stations());k++){for(const q in r.need)take(q,r.need[q]);const mod=roll(r.id),left=give(r.id,r.n,mod);if(left)drop(r.id,left,P.x+10,P.y,undefined,mod);if(mod)log('You made a '+eff({id:r.id,p:mod}).n+'.');F.made[r.id]=1}sfx('place');checkQuest();ui.inv=1};box.append(b)}
  if(!list.length)box.append(el('p','','Nothing yet. Gather wood, stone and gel, or stand near a station. Untick the box to see every recipe.'));box.scrollTop=top;
}
function drawSheet(){const b=$('sheet');b.textContent='';const row=(k,v,f)=>{const p=el('p'),s=el('span','',k);p.append(s);if(f){const q=el('button','','+');q.disabled=!P.pts;q.ariaLabel='Add a point to '+k;q.onclick=()=>{if(P.pts){P.pts--;P[f]++;calc();sfx('pick')}};const w=el('span','',v+' ');w.append(q);p.append(w)}else p.append(el('span','',v));b.append(p)};
  row('Level',P.lv);row('Defense',S.def);if(S.set)row('Set bonus','+'+S.set+' defense');row('Coins',money(P.coins));row('Skill points',P.pts);row('Might: melee, bows +5%',P.might,'might');row('Vigor: +10 health',P.vigor,'vigor');row('Spirit: magic +5%',P.spirit,'spirit')}
function toggleInv(o=!ui.open){ui.open=o;if(!o){ui.chest=null;if(hand){drop(hand.id,hand.n,P.x+10,P.y+10,P.face*4,hand.p);hand=null}$('tip').hidden=true}$('inv').hidden=!o;$('held').hidden=$('quest').hidden=o;ui.inv=ui.stats=1}
function openChest(k){ui.chest=k;toggleInv(true);sfx('place')}

const HEART=art(10,9,(x,y)=>{const r=['.rr..rr.','rwrrrrrr','rrrrrrrd','rrrrrrdd','.rrrrdd.','..rrdd..','...dd...'][y-1];return r?{r:'#f0344a',w:'#ffc0c8',d:'#b31a34'}[r[x-1]]:null}),HEART0=art(10,9,(x,y)=>{const r=['.rr..rr.','rrrrrrrr','rrrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...'][y-1];return r&&r[x-1]==='r'?'#3a1f38':null});
const MSTAR=art(13,13,(x,y)=>{const a=Math.atan2(y-6,x-6)+Math.PI/2,d=Math.hypot(x-6,y-6);return d<2.6+2.8*Math.abs(Math.cos(a*2.5))**1.5?(x+y<10?'#c4d8ff':d<3.4?'#5a8cff':'#2a55d6'):null});
function refreshUI(){
  if(ui.inv){ui.inv=0;fill('hot','inv',0,10);$('held').textContent=inv[sel]?eff(inv[sel]).n:'';$('held').style.color=inv[sel]?rarity(inv[sel]):'';if(ui.open){fill('bagGrid','inv',10,40);fill('gearGrid','equip',0,5);[...$('gearGrid').children].forEach((c,i)=>{if(!equip[i])c.title=GEARN[i]});$('chestBox').hidden=ui.chest===null;if(ui.chest!==null)fill('chestGrid','chest',0,20);drawRecipes()}
    const c=$('cursor');c.textContent='';if(hand){const m=el('img');m.src=iconUrl(hand.id);c.append(m,hand.n>1?hand.n:'')}}
  if(ui.stats){ui.stats=0;const c=$('hearts'),g=c.getContext('2d');g.clearRect(0,0,220,70);const per=Math.max(20,S.hp/20),n=Math.ceil(S.hp/per-.01);
    g.font='700 14px Grandstander, sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const s=`Life: ${Math.ceil(P.hp)}/${S.hp}`;g.strokeText(s,120,14);g.fillStyle='#fff';g.fillText(s,120,14);
    for(let i=0;i<n;i++){const x=18+(i%10)*20,y=20+(i/10|0)*21,f=clamp((P.hp-i*per)/per,0,1);g.drawImage(HEART0,x,y);if(f>0){const k=.55+.45*f;g.globalAlpha=.35+.65*f;g.drawImage(HEART,x+10-10*k,y+9-9*k,20*k,18*k);g.globalAlpha=1}}
    const c2=$('stars'),h=c2.getContext('2d');h.clearRect(0,0,26,240);const pm=Math.max(20,S.mp/10),m=Math.ceil(S.mp/pm-.01);for(let i=0;i<m;i++){const f=clamp((P.mp-i*pm)/pm,0,1),k=.5+.5*f;h.globalAlpha=.3+.7*f;h.drawImage(MSTAR,12-12*k,12+i*23-12*k,24*k,24*k);h.globalAlpha=1}
    const bar=(id,v,m,t)=>{$(id).firstChild.style.transform=`scaleX(${clamp(v/m,0,1)})`;$(id).lastChild.textContent=t};bar('xp',P.xp,xpNeed(),`Level ${P.lv}${P.pts?' (points to spend)':''}`);if(ui.open)drawSheet()}
  $('boss').hidden=!boss;if(boss){$('boss').firstChild.textContent=BNAME[boss.k];$('boss').querySelector('i').style.transform=`scaleX(${clamp(boss.hp/boss.max,0,1)})`}
}
function drawQuest(){const q=QUESTS[F.quest],g=q.goal(),b=$('quest');b.textContent='';b.append(el('b','',q.t),q.d)}
function checkQuest(){let ch=false;while(F.quest<QUESTS.length-1){const[a,b]=QUESTS[F.quest].goal();if(a<b)break;F.quest++;ch=true}if(ch){sfx('level');log('New goal: '+QUESTS[F.quest].t);drawQuest()}}

let modal=null;
function talk(who,face,pages,opts=[]){
  modal='talk';mouse.l=false;$('talk').hidden=false;$('who').textContent=who;const g=$('face').getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,80,80);if(face)g.drawImage(face,4,0,40,40,0,0,80,80);
  let i=0,timer=0;const show=()=>{const s=pages[i],p=$('say');let n=0;clearInterval(timer);p.textContent='';timer=setInterval(()=>{n+=2;p.textContent=s.slice(0,n);if(n%6===0)sfx('talk');if(n>=s.length)clearInterval(timer)},22);
    const o=$('opts');o.textContent='';const add=(t,f,ic,dis)=>{const b=el('button','',t);if(ic){const m=el('img');m.src=ic;m.alt='';b.prepend(m)}b.disabled=!!dis;b.onclick=()=>{clearInterval(timer);sfx('click');f()};o.append(b);return b};
    if(i<pages.length-1)add('Continue',()=>{i++;show()}).focus();else{for(const q of opts)add(q[0],q[1],q[2],q[3]);add(opts.length?'Goodbye':'Close',closeTalk).focus()}};
  show();ui.skip=()=>{clearInterval(timer);$('say').textContent=pages[i]};
}
function closeTalk(){if(ui.skip)ui.skip();$('talk').hidden=true;modal=null;cv0.focus&&cv0.focus()}
function talkTo(n){
  if(n.k==='maren'){const q=F.quest,done=q===9;let p=MAREN[q];F.met=1;checkQuest();if(q===0)drawQuest();if(!F.mirror){F.mirror=1;if(!count('mirror')){if(give('mirror',1))drop('mirror',1,P.x+10,P.y);log('Maren gives you a Recall Mirror. Look into it to come home.')}}if(done&&F.ending==='dawn')p=MAREN[9];else if(done)p=['You carry it well. The nights are long, and somehow I sleep.'];talk('Maren, the last Keeper',SPR.maren.full[0],p,[['Where are the tablets?',()=>talk('Maren, the last Keeper',SPR.maren.full[0],[`You have read ${F.lore.length} of 7. They glow in the old royal ruins, under the hills. I have marked them on your map in gold. Press M.`])]])}
  else if(n.k==='wren'){const c=Math.ceil((S.hp-P.hp)*.6);talk('Wren the Healer',SPR.wren.full[0],[c>0?'Hold still. You are more hole than person today.':'Not a scratch on you. Suspicious, but well done.'],c>0?[[`Heal me, ${money(c)}`,()=>{if(P.coins>=c){P.coins-=c;P.hp=S.hp;P.potCd=0;ui.stats=1;sfx('drink');closeTalk()}},null,P.coins<c]]:[])}
  else shop(0);
}
function shop(say){const line=say||PELL[F.pellTalk++%PELL.length];talk('Pell the Peddler',SPR.pell.full[0],[line+`\n\nYou have ${money(P.coins)}.`],SHOP.map(([id,n,c])=>[`${I[id].n}${n>1?' x'+n:''}, ${money(c)}`,()=>{if(P.coins>=c){P.coins-=c;const l=give(id,n);if(l)drop(id,l,P.x+10,P.y);sfx('pick');ui.stats=1;shop('A pleasure. Anything else?')}},iconUrl(id),P.coins<c]))}
function readTablet(n){if(n===undefined)return;const l=LORE[n];if(!F.lore.includes(n)){F.lore.push(n);gainXp(40+n*15);log(`Story tablet ${F.lore.length} of 7. Saved in your journal (J).`)}const c=cv(44,44);c.g.drawImage(SPR.tablet,4,2);talk(l[0],c,[l[1]])}
function touchShrine(){
  if(F.ending)return talk('The Dawnheart',null,[F.ending==='dawn'?'It is warm, and it hums when you come near.':'The ashes are cold. The warmth came with you.']);
  if(!F.king)return talk('The Dawnheart',null,['Cold ash in the shape of a heart. Something in your chest answers it, faintly. It is not whole yet.']);
  talk('The Dawnheart',null,['Three shards lift out of your pack and hang in the air. There is room between them for one more piece. It is exactly your size.'],[['Rekindle the Dawnheart: give back your flame',()=>finish('dawn')],['Carry the light: keep it and walk the dark',()=>finish('carry')]]);
}
function finish(e){closeTalk();crawl(ENDINGS[e],()=>{F.ending=e;P.hp=S.hp;if(e==='dawn')time=.99;checkQuest();calc();drawQuest();banner(e==='dawn'?'Dawn returns to Vael':'You are the light now');log(e==='dawn'?'The nights on the surface are safe from now on.':'Your flame grows: more health, more damage, longer nights to fight in.');saveGame()})}
let crawlNext=null;
function crawl(lines,done){modal='crawl';let i=0;const c=$('crawl'),p=c.firstElementChild;c.hidden=false;const show=()=>{p.style.animation='none';void p.offsetWidth;p.style.animation='';p.textContent=lines[i]};show();crawlNext=()=>{sfx('talk');if(++i<lines.length)show();else{c.hidden=true;modal=null;crawlNext=null;done()}}}
$('crawl').onclick=()=>{if(!AP.on&&crawlNext)crawlNext()};
function journal(){modal='journal';$('journal').hidden=false;const b=$('jtext');b.textContent='';const add=(h,t)=>b.append(el('h3','',h),el('p','',t));add('Now: '+QUESTS[F.quest].t,QUESTS[F.quest].d);F.lore.slice().sort().forEach(n=>add(LORE[n][0],LORE[n][1]));if(F.lore.length<7)b.append(el('p','',`\n${7-F.lore.length} story tablets are still out there, in the ruins.`))}
$('jClose').onclick=()=>{$('journal').hidden=true;modal=null};

function showMap(){
  modal='map';$('map').hidden=false;const c=$('mapc');c.width=WW;c.height=WH;const g=c.getContext('2d');g.fillStyle='#12142b';g.fillRect(0,0,WW,WH);g.drawImage(mapC,0,0);
  const dot=(x,y,k,r)=>{g.fillStyle='#000';g.fillRect(x-r-1,y-r-1,r*2+2,r*2+2);g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)};if(F.met)for(const k in W.tablets)if(!F.lore.includes(W.tablets[k]))dot(k%WW,k/WW|0,'#ffd34d',4);dot(MIDX,W.shrineY,'#ff7f24',4);if(W.dungeon)dot(W.dungeon.x,W.dungeon.y-6,'#5aa0ff',5);if(W.sky)dot(...W.sky.altar,'#fff08a',5);if(W.arena)dot(W.arena.x,W.arena.y-2,'#ffffff',5);dot(P.x/TS,P.y/TS,'#ffffff',4);
}

const SAVE='emberhollow.save.v1';
function saveGame(){
  if(!P||mode!=='play'||F.demo)return false;
  try{localStorage.setItem(SAVE,JSON.stringify({v:1,time,day,P:{...P,hook:null,hits:null,useIt:null,use:0,dead:0,hp:P.dead?S.hp:P.hp},F,inv,equip,sel,W:{...W,surf:[...W.surf]},T:pack(T),WL:pack(WL),LQ:pack(LQ),LT:pack(LT),SEEN:pack(SEEN)}));return true}catch(e){log('Could not save: this browser is blocking or out of storage.');return false}
}

async function downloadSave(){
  if(mode==='play'&&!saveGame())return;
  let s=null;try{s=localStorage.getItem(SAVE)}catch(e){}if(!s)return log('There is no saved world yet.');
  const filename='emberhollow-save.json';
  try{
    {const u=URL.createObjectURL(new Blob([s],{type:'application/json'})),a=el('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
    log('Save file sent: '+filename+'. Look in your Downloads folder.');
  }catch(e){log('The save file was not downloaded. Press the button to try again.')}
}
function checkSave(t){
  const d=JSON.parse(t),items=a=>Array.isArray(a)&&a.every(s=>s===null||(s&&I[s.id]&&s.n>0));
  if(d.v!==1||!d.P||!d.F||!Array.isArray(d.F.lore)||!d.W||!d.W.surf||!items(d.inv)||!items(d.equip)||!Object.values(d.W.chests).every(items)||!isFinite(d.P.x)||!isFinite(d.P.y)||!QUESTS[d.F.quest])throw 0;
  for(const k of['T','WL','LQ','LT','SEEN']){const b=atob(d[k]);let n=0;for(let i=1;i<b.length;i+=2)n+=b.charCodeAt(i);if(n!==WW*WH)throw 0;if(k==='T')for(let i=0;i<b.length;i+=2)if(!TD[b.charCodeAt(i)])throw 0}
  return t;
}
function importSave(t){try{checkSave(t)}catch(e){log('That is not an Emberhollow save file.');return false}
  try{localStorage.setItem(SAVE,t)}catch(e){log('Could not store the save: this browser is blocking storage.');return false}return true}
const hasSave=()=>{try{return!!localStorage.getItem(SAVE)}catch(e){return false}};
function loadGame(){
  const d=JSON.parse(localStorage.getItem(SAVE));newPlayer();Object.assign(P,d.P);F=d.F;inv=d.inv;equip=d.equip;sel=d.sel;time=d.time;day=d.day;W=d.W;W.surf=Int16Array.from(W.surf);
  unpack(d.T,T);unpack(d.WL,WL);unpack(d.LQ,LQ);unpack(d.LT,LT);unpack(d.SEEN,SEEN);P.ox=P.x;P.oy=P.y;P.fallY=P.y;P.inv=60;calc();if(!inv.some(s=>s&&I[s.id].t==='axe'))give('wornaxe',1);for(const[dx,h]of[[-9,7],[-5,4],[5,6],[9,7]])for(let k=1;k<=h;k++){const i=(W.shrineY-k)*WW+MIDX+dx;if(T[i]===BRICK){T[i]=AIR;WL[i]=5}}
  if(F.wyrm&&!F.hard)startHard();
  if(!W.dungeon){genDungeon(rngOf((W.seed|0)+77));const x=(P.x+10)/TS|0,y=(P.y+20)/TS|0;if(P.spawn&&get(...P.spawn)!==BED)P.spawn=null;if(hits(P.x,P.y,P.w,P.h,1)||WL[y*WW+x]===8)placePlayer();setTimeout(()=>log('A new place has appeared in your world: the Royal Crypts. See the blue mark on your map (M).'),600)}
  if(F.hard&&!W.sky)genSky();if(F.volt&&!W.arena)genArena();owedLoot();
}
