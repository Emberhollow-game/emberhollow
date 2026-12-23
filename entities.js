'use strict';

const I={},RECIPES=[];
function buildItems(){
  const it=(id,n,t,ic,o={})=>I[id]=Object.assign({id,n,t,ic,max:999},o);
  const tileIc=t=>{const c=cv(32,32);c.g.drawImage(SHEET[t],0,16,16,16,4,4,24,24);return c};
  const fit=s=>{const c=cv(32,32),k=Math.min(1,32/Math.max(s.width,s.height)),w=s.width*k,h=s.height*k;c.g.drawImage(s,(32-w)/2,(32-h)/2,w,h);return c};
  const wallIc=w=>{const c=cv(32,32);c.g.drawImage(WSHEET[w],0,0,32,16,4,8,24,16);return c};
  for(const[id,n,t]of[['dirt','Dirt',DIRT],['stone','Stone',STONE],['wood','Wood',PLANK],['sand','Sand',SAND],['snow','Snow',SNOW],['ice','Ice',ICE],['ash','Ash',ASH],['brick','Royal Brick',BRICK]])it(id,n,'block',tileIc(t),{tile:t});
  for(const[id,n,r]of[['copper','Copper',R.copper],['iron','Iron',R.iron],['gold','Gold',R.gold],['ember','Ember',R.ember]]){it(id+'ore',id==='ember'?'Emberite':n+' Ore','mat',IC.ore(r),{desc:'Smelt it at a Furnace.'});it(id+'bar',n+' Bar','mat',IC.bar(r))}
  it('torch','Torch','block',fit(SPR.torch[0]),{tile:TORCH,light:1});it('platform','Wood Platform','block',art(16,16,stack(box(1,6,14,4,R.wood[2]),box(1,6,14,1,R.wood[3]))),{tile:PLAT});
  it('bench','Workbench','block',fit(SPR.bench),{tile:BENCH,desc:'Stand near it to craft more things.'});it('furnace','Furnace','block',fit(SPR.furn),{tile:FURN,desc:'Smelts ore into bars.'});it('anvil','Anvil','block',fit(SPR.anvil),{tile:ANVIL,desc:'Forges weapons, tools and armor.'});
  it('chest','Chest','block',fit(SPR.chest),{tile:CHEST});it('door','Door','block',fit(SPR.door),{tile:DOOR,desc:'You pass through it. Monsters cannot. Stack three high.'});it('bed','Bedroll','block',fit(SPR.bed),{tile:BED,desc:'Right click to set your spawn and sleep through the night.'});
  it('woodwall','Wood Wall','wall',wallIc(6),{wall:6});it('stonewall','Stone Wall','wall',wallIc(2),{wall:2});
  it('glowcap','Glowcap','block',fit(SPR.glowcap),{tile:GLOWCAP,desc:'Brew it into potions.'});
  it('star','Fallen Star','mat',SPR.star,{desc:'Falls at night, gone by morning. Five make a Mana Crystal.'});it('manacrystal','Mana Crystal','use',IC.gem(['#16308c','#2a55d6','#5a8cff','#d0e0ff']),{desc:'Raises your mana by 20, up to eight times.'});
  it('mirror','Recall Mirror','use',IC.mirror(),{max:1,desc:'Look into it to go home.'});it('shoe','Lucky Horseshoe','acc',IC.shoe(),{max:1,nofall:1,def:1,desc:'You take no damage from falling.'});it('cloud','Cloud','block',tileIc(CLOUDT),{tile:CLOUDT});
  it('bomb','Bomb','bomb',IC.bomb(),{max:99,desc:'Blows a hole in the ground. Stand back.'});it('acorn','Acorn','block',IC.acorn(),{tile:SAPLING,desc:'Plant it on grass or snow to grow a tree.'});
  it('gel','Gel','mat',IC.blob(R.gel),{desc:'Burns well. Slimes are full of it.'});it('bone','Bone','mat',IC.bone());
  it('dust','Gloam Dust','mat',IC.gem(['#3a2056','#6b4a94','#a67fd0','#e3d0ff']),{desc:'Grief, ground fine. From Gloamlings at night.'});
  it('shard1','Moonlit Shard','mat',IC.gem(['#5d3a85','#a67fd0','#ffcf6b','#ffffff']),{desc:'A piece of the Dawnheart. Vesper kept it warm.'});it('shard2','Molten Shard','mat',IC.gem(R.ember),{desc:'A piece of the Dawnheart, from the wyrm.'});it('shard3','Hollow Shard','mat',IC.gem(['#1c1430','#4c4678','#58e6ff','#ffffff']),{desc:'The last piece. Take it to the shrine.'});
  it('arrow','Arrow','ammo',IC.arrow(),{dmg:3});it('crystal','Life Crystal','use',fit(SPR.crystal),{desc:'Raises your health by 20, up to ten times.'});
  it('healpot','Healing Potion','use',IC.potion(['#8c1424','#c4243a','#ee4a5e','#ff9aa4']),{heal:70,desc:'Heals 70. Press H to drink one quickly.'});it('greatpot','Great Healing Potion','use',IC.potion(['#a3154a','#e0306e','#ff6a9c','#ffc0d6']),{heal:140,desc:'Heals 140.'});it('manapot','Mana Potion','use',IC.potion(['#16308c','#2a55d6','#5a8cff','#b0ccff']),{mana:80,desc:'Restores 80 mana.'});
  const TI=[['worn','Worn',R.bone,0],['copper','Copper',R.copper,1],['iron','Iron',R.iron,2],['gold','Gold',R.gold,3],['ember','Ember',R.ember,4]];
  for(const[k,n,r,l]of TI){
    it(k+'pick',n+' Pickaxe','pick',IC.pick(r),{max:1,pow:[1,1,2,3,4][l],mine:[21,28,36,46,64][l],sp:[16,15,14,12,10][l],dmg:[4,5,7,9,15][l],desc:'Digs blocks.'});
    it(k+'sword',n+' Sword','sword',IC.sword(r),{max:1,dmg:[8,11,16,23,38][l],sp:[21,20,19,18,17][l],reach:[58,62,66,72,82][l],kb:5});
    it(k+'axe',n+' Axe','axe',IC.axe(r),{max:1,pow:1,mine:[30,38,48,60,90][l],sp:[18,17,16,15,13][l],dmg:[5,7,9,12,20][l],desc:'Chops down trees.'});
    if(!l)continue;
    it(k+'bow',n+' Bow','bow',IC.bow(r),{max:1,dmg:[0,7,11,16,28][l],sp:[0,26,24,21,17][l],v:[0,9,10,11.5,13][l]});
    it(k+'helm',n+' Helmet','armor',IC.helm(r),{max:1,slot:0,def:[0,2,3,5,8][l],ramp:r});it(k+'body',n+' Mail','armor',IC.body(r),{max:1,slot:1,def:[0,3,5,7,11][l],ramp:r});it(k+'legs',n+' Greaves','armor',IC.legs(r),{max:1,slot:2,def:[0,2,4,6,9][l],ramp:r});
  }
  it('heartwood','Heartwood','mat',IC.blob(R.gloam),{desc:'Still beating, very slowly. Forge it into Gloam gear.'});it('thorn','Pulsing Thorn','summon',IC.gem(R.gloam),{boss:'gloamheart',desc:'Wakes the Gloamheart. Use it in the Gloamwood.'});
  it('gloampick','Gloam Pickaxe','pick',IC.pick(R.gloam),{max:1,pow:3,mine:54,sp:11,dmg:12,desc:'Digs blocks.'});it('gloamsword','Gloam Sword','sword',IC.sword(R.gloam),{max:1,dmg:30,sp:17,reach:78,kb:5});it('gloambow','Gloam Bow','bow',IC.bow(R.gloam),{max:1,dmg:21,sp:19,v:12});
  it('gloamhelm','Gloam Helmet','armor',IC.helm(R.gloam),{max:1,slot:0,def:6,ramp:R.gloam});it('gloambody','Gloam Mail','armor',IC.body(R.gloam),{max:1,slot:1,def:9,ramp:R.gloam});it('gloamlegs','Gloam Greaves','armor',IC.legs(R.gloam),{max:1,slot:2,def:7,ramp:R.gloam});
  it('dbrick','Crypt Brick','block',tileIc(DBRICK),{tile:DBRICK});it('goldkey','Golden Key','mat',IC.key(),{desc:'Opens one locked chest in the Royal Crypts.'});
  it('tollblade','Tollblade','sword',IC.sword(R.bronze.slice(1),'#2b427a'),{max:1,dmg:35,sp:19,reach:86,kb:8,wave:1,desc:'Rings when it swings, and the sound cuts.'});
  it('flail','Warden\'s Flail','flail',IC.flail(),{max:1,dmg:44,sp:32,desc:'Flies out on a chain and hits again on the way back.'});
  it('psalter','Drowned Psalter','staff',IC.book(),{max:1,dmg:20,sp:24,mana:10,v:6.5,proj:'psalm',multi:3,desc:'Three pages of cold fire that seek the living and the dead.'});
  it('crossbow','Keymaster\'s Crossbow','bow',IC.bow(R.dbrick),{max:1,dmg:23,sp:16,v:15,pierce:2,desc:'Bolts pass through two enemies.'});
  it('treads','Phantom Treads','acc',IC.boots(R.ghost),{max:1,speed:.45,dj:1,desc:'Run faster, and jump once more in the air.'});
  it('bulwark','Crypt Bulwark','acc',IC.shield(),{max:1,def:8,nokb:1,desc:'Hits no longer knock you back.'});
  it('monocle','Scholar\'s Monocle','acc',IC.monocle(),{max:1,crit:.14,desc:'+14% critical hit chance.'});
  it('candle','Restless Candle','acc',IC.candle(),{max:1,mreg:1,mag:.15,desc:'+15% magic damage. Mana returns much faster.'});
  it('bellcharm','Cracked Bell','acc',IC.ore(R.bronze.slice(1)),{max:1,def:3,bell:1,desc:'When you are hurt, it rings and harms everything near you.'});
  it('marble','Sky Marble','block',tileIc(MARBLE),{tile:MARBLE});it('stormcore','Storm Core','mat',IC.bolt(),{desc:'It hums. Forge it into Storm armor.'});
  it('feather','Skyward Feather','use',IC.feather(),{max:1,desc:'Carries you up to the Storm Isles, or back home. Never used up.'});
  it('stormhelm','Storm Helmet','armor',IC.helm(R.storm),{max:1,slot:0,def:11,ramp:R.storm});it('stormbody','Storm Mail','armor',IC.body(R.storm),{max:1,slot:1,def:15,ramp:R.storm});it('stormlegs','Storm Greaves','armor',IC.legs(R.storm),{max:1,slot:2,def:12,ramp:R.storm});
  it('galeblade','Galeblade','sword',IC.sword(R.storm,'#e8b23c'),{max:1,dmg:54,sp:14,reach:96,kb:7,wave:1,desc:'The wind finishes the swing for you.'});
  it('stormbow','Tempest Bow','bow',IC.bow(R.storm),{max:1,dmg:37,sp:14,v:17,pierce:3,proj:'zap',desc:'Arrows become lightning and fly straight.'});
  it('stormrod','Rod of the First Storm','staff',IC.staff(R.gold,R.storm),{max:1,dmg:40,sp:20,mana:11,v:17,proj:'zap',storm:1,desc:'Calls three bolts down on the pointer.'});
  it('stormwings','Storm-Father\'s Wings','acc',IC.wings(R.storm),{max:1,fly:150,nofall:1,speed:.15,desc:'Fly twice as long. No damage from falling.'});
  it('cloak','Thunderhide Cloak','acc',IC.body(['#1c2440','#2a3f7a','#4a78c8','#ffe27a']),{max:1,def:5,phys:.14,mag:.14,desc:'+14% to all damage.'});
  it('halo','Halo of First Light','acc',IC.ring(['#b08a3c','#ffe27a','#fff3b0','#ffffff']),{max:1,hp:60,regen:1,desc:'+60 health, and heals you slowly.'});
  it('oathkeeper','Oathkeeper','sword',IC.sword(['#b08a3c','#e8e2d0','#fff6d0','#ffffff'],'#3a78e0'),{max:1,dmg:76,sp:13,reach:112,kb:9,wave:2,desc:'The last sword of the first morning. Each swing throws three blades of dawn.'});
  it('locket','Beating Locket','acc',IC.gem(['#57206e','#c850c4','#f29af0','#ffffff']),{max:1,hp:40,regen:1,desc:'+40 health, and heals you slowly.'});
  it('woodbow','Wooden Bow','bow',IC.bow(R.wood),{max:1,dmg:5,sp:28,v:8.5});it('hammer','Hammer','hammer',IC.hammer(R.wood),{max:1,sp:13,desc:'Knocks down background walls.'});
  it('sparkwand','Spark Wand','staff',IC.staff(R.wood,R.gold),{max:1,dmg:12,sp:22,mana:5,v:8,proj:'spark'});
  it('mothstaff','Vesper\'s Staff','staff',IC.staff(R.steel,['#3a2056','#8258b0','#c5a8e6','#ffffff']),{max:1,dmg:21,sp:19,mana:7,v:7,proj:'moth',desc:'Small moths that always find the light.'});
  it('cinderstaff','Cindermaw\'s Breath','staff',IC.staff(R.bone,R.ember),{max:1,dmg:34,sp:15,mana:7,v:10,proj:'ember',desc:'Bursts when it lands.'});
  it('kingsword','Orrec\'s Regret','sword',IC.sword(['#3b3560','#7d7599','#58e6ff','#ffffff'],'#d9a441'),{max:1,dmg:64,sp:15,reach:94,kb:7,wave:1,desc:'Each swing throws a blade of cold light.'});
  it('boots','Wayfarer Boots','acc',IC.boots(R.copper),{max:1,speed:.35,desc:'Run faster.'});it('regen','Band of Renewal','acc',IC.ring(R.gold),{max:1,regen:1,desc:'Heals you slowly.'});it('hook','Rootline Hook','acc',IC.hook(),{max:1,hook:1,desc:'Wear it, then press Q to swing to a block.'});
  it('wings','Moonsilk Wings','acc',IC.wings(['#3a2056','#8258b0','#c5a8e6','#ffcf6b']),{max:1,fly:75,desc:'Hold jump in the air to fly. Softens falls.'});it('charm','Wyrmscale Charm','acc',IC.gem(['#231419','#6b3d3a','#ff7f24','#ffd257']),{max:1,lava:1,def:4,desc:'Lava cannot hurt you.'});it('crown','Crown of Orrec','armor',IC.helm(R.gold),{max:1,slot:0,def:12,ramp:R.gold,desc:'Heavier than it looks.'});
  it('lantern','Mourning Lantern','summon',IC.lantern(['#3a2056','#6b4a94','#a67fd0','#ffe9a8']),{boss:'vesper',desc:'Calls Vesper. Use on the surface at night.'});it('lure','Ember Lure','summon',IC.lantern(R.ember),{boss:'wyrm',desc:'Calls Cindermaw. Use in the Cinder Deep.'});it('sigil','Dawn Sigil','summon',IC.gem(R.gold),{boss:'king',desc:'Calls the Hollow King. Use on the surface at night. It is never used up.'});

  const rc=(id,n,st,need)=>RECIPES.push({id,n,st,need});
  rc('bench',1,0,{wood:10});rc('torch',4,0,{wood:1,gel:1});rc('torch',2,0,{wood:3});rc('platform',2,0,{wood:1});
  rc('manacrystal',1,0,{star:5});rc('bomb',3,BENCH,{stone:10,gel:5,ironore:2});
  rc('chest',1,BENCH,{wood:10});rc('door',3,BENCH,{wood:6});rc('woodwall',4,BENCH,{wood:1});rc('stonewall',4,BENCH,{stone:1});rc('hammer',1,BENCH,{wood:8});rc('bed',1,BENCH,{wood:12,gel:6});rc('woodbow',1,BENCH,{wood:10});rc('arrow',15,BENCH,{wood:1,stone:1});
  rc('furnace',1,BENCH,{stone:20,wood:4,torch:2});rc('anvil',1,BENCH,{ironbar:5});rc('healpot',2,BENCH,{glowcap:2,gel:1});rc('manapot',2,BENCH,{glowcap:1,gel:2});rc('greatpot',2,BENCH,{healpot:2,glowcap:2,bone:2});
  rc('lantern',1,BENCH,{dust:5,gel:5,ironbar:3});rc('lure',1,ANVIL,{goldbar:5,ash:10,bone:5});rc('sigil',1,ANVIL,{shard1:1,shard2:1,emberbar:8});
  for(const k of['copper','iron','gold'])rc(k+'bar',1,FURN,{[k+'ore']:2});rc('emberbar',1,FURN,{emberore:2});
  for(const k of['copper','iron','gold','ember']){const b=k+'bar';rc(k+'pick',1,ANVIL,{[b]:8,wood:4});rc(k+'axe',1,ANVIL,{[b]:6,wood:3});rc(k+'sword',1,ANVIL,{[b]:8});rc(k+'bow',1,ANVIL,{[b]:7});rc(k+'helm',1,ANVIL,{[b]:8});rc(k+'body',1,ANVIL,{[b]:12});rc(k+'legs',1,ANVIL,{[b]:10})}
  rc('thorn',1,BENCH,{dust:8,gel:8});
  for(const[k,n]of[['pick',8],['sword',8],['bow',7],['helm',8],['body',12],['legs',10]])rc('gloam'+k,1,ANVIL,{heartwood:n,goldbar:2});
  for(const[k,n]of[['helm',8],['body',12],['legs',10]])rc('storm'+k,1,ANVIL,{stormcore:n,emberbar:3});
  rc('sparkwand',1,ANVIL,{copperbar:8,dust:3});rc('hook',1,ANVIL,{ironbar:6,gel:8});
}
const money=n=>{const g=n/10000|0,s=(n/100|0)%100,c=n%100;return[g&&g+' gold',s&&s+' silver',(c||!n)&&c+' copper'].filter(Boolean).join(' ')};

const MODS=[null,['Sharp',1.12,1,1],['Quick',1,.88,1],['Keen',1.06,.95,1],['Heavy',1.1,1.08,1.1],['Savage',1.16,.94,1],['Deadly',1.2,.9,1],['Legendary',1.25,.85,1.12],['Dull',.9,1,1],['Broken',.82,1.06,.95],['Sluggish',1,1.15,1],['Large',1.04,1,1.18]];
const WEAP=['sword','bow','staff','flail','pick','axe'],EFF={};
const roll=id=>WEAP.includes(I[id].t)&&Math.random()<.8?1+Math.floor(Math.random()*(MODS.length-1)):0;
function eff(s){if(!s.p)return I[s.id];const k=s.id+s.p;if(EFF[k])return EFF[k];const i=I[s.id],m=MODS[s.p],o=Object.assign({},i,{n:m[0]+' '+i.n,dmg:Math.max(1,Math.round(i.dmg*m[1])),sp:Math.max(5,Math.round(i.sp*m[2]))});if(i.reach)o.reach=Math.round(i.reach*m[3]);return EFF[k]=o}
const RARE=['#ffffff','#9696ff','#96ff96','#ffc896','#ff9696','#ff96ff'];
const rarity=s=>{const d=s.id;let r=/^(kingsword|crown|oathkeeper)$/.test(d)?5:/^(storm|galeblade|cloak|halo|feather|tollblade|flail|psalter|crossbow|treads|bulwark|monocle|candle|bellcharm|mothstaff|cinderstaff|wings|charm|shard|sigil)/.test(d)?4:/^(ember|gloam|locket)/.test(d)?3:/^gold|^(mirror|shoe|regen)$/.test(d)?2:/^iron|^(hook|boots|sparkwand|lantern|lure|crystal|manacrystal)$/.test(d)?1:0;if(s.p)r+=s.p>=5&&s.p<=7?1:s.p>=8&&s.p<=10?-1:0;return RARE[clamp(r,0,5)]};
const SHOP=[['mirror',1,400],['bomb',3,30],['acorn',5,10],['healpot',1,18],['manapot',1,10],['arrow',25,8],['torch',10,10],['hook',1,160],['boots',1,220],['glowcap',5,20]];

let P=null,F=null,inv=[],equip=[],sel=0,S={};
let ents=[],projs=[],drops=[],parts=[],texts=[],beams=[],npcs=[],boss=null,bossPick=null;
let time=.08,day=1,tick=0,shake=0,nextId=1,mining=null,gloom=0;
const DAYLEN=60*780,isNight=()=>time>.62&&time<.975;
const brightNights=()=>F.ending==='dawn';
function newPlayer(){
  P={x:0,y:0,w:20,h:42,vx:0,vy:0,ox:0,oy:0,face:1,hp:100,mp:40,lv:1,xp:0,pts:0,might:0,vigor:0,spirit:0,cry:0,coins:0,ground:false,step:1,use:0,useMax:1,ang:0,inv:0,jt:0,fly:0,fallY:0,anim:0,dead:0,potCd:0,regenT:0,hook:null,player:1,vis:0,spawn:null};
  F={met:0,made:{},quest:0,lore:[],pellTalk:0,ending:null};
  inv=Array(40).fill(null);equip=Array(5).fill(null);sel=0;ents=[];projs=[];drops=[];parts=[];texts=[];beams=[];boss=null;time=.08;day=1;gloom=0;
  give('wornsword',1);give('wornpick',1);give('wornaxe',1);give('torch',12);give('healpot',3);calc();P.hp=S.hp;
}
function placePlayer(){const s=P.spawn||W.spawn;P.x=P.ox=s[0]*TS-2;P.y=P.oy=(s[1]+1)*TS-P.h;P.vx=P.vy=0;P.fallY=P.y;P.hook=null}
function calc(){
  S={def:0,hp:100+P.cry*20+P.vigor*10+(P.lv-1)*3,mp:40+(P.mcry||0)*20+P.spirit*12+(P.lv-1)*2,phys:1+P.might*.05,mag:1+P.spirit*.05,speed:3.3,fly:0,lava:0,regen:0,hook:0,crit:0,nokb:0,dj:0,mreg:0,bell:0};
  if(F.ending==='carry'){S.hp+=60;S.phys+=.2;S.mag+=.2}
  for(const e of equip)if(e){const i=I[e.id];S.def+=i.def||0;S.speed+=3.3*(i.speed||0);S.fly=Math.max(S.fly,i.fly||0);S.lava|=i.lava||0;S.regen+=i.regen||0;S.hook|=i.hook||0;S.nofall|=i.nofall||0;S.hp+=i.hp||0;S.crit+=i.crit||0;S.mag+=i.mag||0;S.phys+=i.phys||0;for(const q of['nokb','dj','mreg','bell'])S[q]|=i[q]||0}
  const set=['copper','iron','gold','gloam','ember','storm'].findIndex(k=>equip[0]&&equip[1]&&equip[2]&&[equip[0],equip[1],equip[2]].every(e=>e.id.startsWith(k)));S.set=set<0?0:set+2;S.def+=S.set;
  P.hp=Math.min(P.hp,S.hp);P.mp=Math.min(P.mp,S.mp);heroDirty=true;ui.stats=1;
}
let heroDirty=true;
const xpNeed=()=>Math.round(35*Math.pow(P.lv,1.5));
function gainXp(n){P.xp+=n;while(P.xp>=xpNeed()){P.xp-=xpNeed();P.lv++;P.pts++;calc();P.hp=S.hp;P.mp=S.mp;sfx('level');banner('Level '+P.lv);log('You have a skill point. Spend it in your backpack (Tab).');burst(P.x+10,P.y+20,'#ffd257',30,4)}ui.stats=1}

function give(id,n,p){
  const m=I[id].max;
  for(const s of inv)if(s&&s.id===id&&s.n<m){const k=Math.min(n,m-s.n);s.n+=k;n-=k;if(!n)break}
  for(let i=0;i<40&&n;i++)if(!inv[i]){const k=Math.min(n,m);inv[i]=p?{id,n:k,p}:{id,n:k};n-=k}
  ui.inv=1;return n;
}
const count=id=>inv.reduce((a,s)=>a+(s&&s.id===id?s.n:0),0);
function take(id,n){for(let i=39;i>=0&&n;i--){const s=inv[i];if(s&&s.id===id){const k=Math.min(n,s.n);s.n-=k;n-=k;if(!s.n)inv[i]=null}}ui.inv=1}
function useOne(){const s=inv[sel];if(--s.n<=0)inv[sel]=null;ui.inv=1}
function drop(id,n,x,y,vx,p){drops.push({id,n,p,x:x-8,y:y-8,ox:x-8,oy:y-8,w:16,h:16,vx:vx===undefined?(Math.random()-.5)*3:vx,vy:-2.5,t:0,wait:vx===undefined?12:50})}

function part(x,y,vx,vy,c,life,s=2,g=.15,glow=0){if(parts.length<450)parts.push({x,y,vx,vy,c,life,max:life,s,g,glow})}
function burst(x,y,c,n,v=2.5,glow=0){for(let i=0;i<n;i++){const a=Math.random()*TAU,q=Math.random()*v;part(x,y,Math.cos(a)*q,Math.sin(a)*q-1,c,20+Math.random()*25,Math.random()<.4?4:2,glow?0:.15,glow)}}
const text=(x,y,s,c,big)=>{if(texts.length<40)texts.push({x,y,s:String(s),c,t:0,big})};

function hits(x,y,w,h,pl){const x1=Math.floor((x+w-.001)/TS),y1=Math.floor((y+h-.001)/TS);for(let b=Math.floor(y/TS);b<=y1;b++)for(let a=Math.floor(x/TS);a<=x1;a++){const t=get(a,b);if(SOLID[t]||(t===DOOR&&!pl))return true}return false}
function move(e,through){
  e.hitX=e.hitY=false;const was=e.ground;e.ground=false;let nx=e.x+e.vx;
  if(e.vx){if(!hits(nx,e.y,e.w,e.h,e.player))e.x=nx;
    else if(e.step&&was&&!hits(nx,e.y-TS,e.w,e.h,e.player)&&!hits(e.x,e.y-TS,e.w,e.h,e.player)){e.y-=TS;e.oy-=TS;e.vis=(e.vis||0)+TS;e.x=nx}
    else{const q=e.vx>0?Math.floor((nx+e.w-.001)/TS)*TS-e.w:Math.floor(nx/TS)*TS+TS;if(Math.abs(q-e.x)<=Math.abs(e.vx)+1&&!hits(q,e.y,e.w,e.h,e.player))e.x=q;e.vx=0;e.hitX=true}}
  const ny=e.y+e.vy;
  if(e.vy>=0&&!through&&!e.flying){const f=e.y+e.h,r=Math.floor((ny+e.h-.001)/TS);if(r*TS>=f-.01){for(let a=Math.floor(e.x/TS);a<=Math.floor((e.x+e.w-.001)/TS);a++)if(get(a,r)===PLAT){e.y=r*TS-e.h;e.vy=0;e.ground=true;return}}}
  if(!hits(e.x,ny,e.w,e.h,e.player))e.y=ny;
  else{const q=e.vy>0?Math.floor((ny+e.h-.001)/TS)*TS-e.h:Math.floor(ny/TS)*TS+TS;if(Math.abs(q-e.y)<=Math.abs(e.vy)+1)e.y=q;if(e.vy>0)e.ground=true;e.vy=0;e.hitY=true}
}
const liquidAt=(x,y)=>{const a=Math.floor(x/TS),b=Math.floor(y/TS);if(!inW(a,b))return 0;const k=b*WW+a;return LQ[k]>20&&!SOLID[T[k]]?1+LT[k]:0};

const reach=(x,y)=>Math.hypot(x*TS+8-P.x-10,y*TS+8-P.y-18)<TS*6.2;
function mineAt(x,y,it){
  if(!inW(x,y)||!reach(x,y))return;const t=get(x,y),d=TD[t];if(!t)return;
  if([TABLET,SHRINE,LCHEST,BELLT].includes(t)||FIXED.includes(t))return;
  if((t===GATE||t===DBRICK||t===SPIKE)&&!F.bell){log('The crypt is sealed. The bell in the gatehouse may have something to do with it.');sfx('tink');return}
  const chop=d.tree||t===CACTUS;if(chop&&it.t!=='axe'){log('Trees need an axe.');return}if(!chop&&it.t==='axe'&&SOLID[t])return;
  const up=get(x,y-1);if(!d.tree&&SOLID[t]&&(up===CHEST||FIXED.includes(up)||up===LCHEST||up===BELLT||up===TABLET||up===SHRINE||TD[up].tree||up===CACTUS))return;
  if(t===CHEST){const c=W.chests[y*WW+x];if(c&&c.some(Boolean)){log('Empty the chest first.');return}}
  if(t===EMBER&&!F.wyrm){log('The ore is too hot to touch while the wyrm still breathes on it.');sfx('tink');return}
  if((d.pow||0)>it.pow){log('This needs a better pickaxe.');sfx('tink');return}
  if(!mining||mining.x!==x||mining.y!==y||mining.t!==t)mining={x,y,t,d:0};
  mining.d+=it.mine;mining.k=tick;sfx(d.s&&t!==DIRT&&t!==GRASS&&t!==SAND&&t!==SNOW?'tink':'dig');
  for(let i=0;i<4;i++)part(x*TS+8,y*TS+8,(Math.random()-.5)*3,-Math.random()*2,d.col,22);
  if(mining.d>=d.hp){breakTile(x,y);mining=null;const xp={[COPPER]:2,[IRON]:4,[GOLDT]:7,[EMBER]:11,[CRYSTAL]:25}[t];if(xp)gainXp(xp)}
}
function breakTile(x,y){
  const t=get(x,y),d=TD[t];if(!t)return;
  if(d.tree){let n=0;for(let k=y;TD[get(x,k)].tree;k--){setT(x,k,AIR);n++;burst(x*TS+8,k*TS+8,'#86593a',3)}drop('wood',n*2,x*TS+8,y*TS);drop('acorn',1+(Math.random()*2|0),x*TS+8,y*TS-20);sfx('tree');burst(x*TS+8,(y-n)*TS,'#2dbb4e',26,5);return}
  setT(x,y,AIR);if(d.drop)drop(d.drop,1,x*TS+8,y*TS+8);if(t===PLANT&&Math.random()<.1)drop('glowcap',1,x*TS+8,y*TS+8);
  if(t===CHEST)delete W.chests[y*WW+x];if(t===POT)smash(x*TS+8,y*TS+8,y);if(t===ORB){drop('dust',2+(Math.random()*2|0),x*TS+8,y*TS);burst(x*TS+8,y*TS,'#b56cf0',34,5,1);sfx('roar',.6);shake=12;if(!boss){F.orbs=(F.orbs||0)+1;if(F.orbs%3===0)spawnBoss('gloamheart');else log(F.orbs%3===1?'A cold wind moves through the Gloamwood.':'Something huge is beating, down in the dark...')}for(const s of[-1,1])addMob('gloam',x*TS+s*90,y*TS-30)}
  const u=get(x,y-1);if(TD[u].floor)breakTile(x,y-1);
}
function smash(x,y,d){
  sfx('tink');burst(x,y,'#b97c4c',12,3);const r=Math.random(),c=3+Math.round(Math.random()*d/14);
  if(r<.22)drop('torch',2+(Math.random()*5|0),x,y);else if(r<.36)drop('arrow',8+(Math.random()*12|0),x,y);else if(r<.5)drop('healpot',1,x,y);else if(r<.58)drop('bomb',1+(Math.random()*2|0),x,y);else if(r<.66)drop('manapot',1,x,y);
  P.coins+=c;text(x,y-14,'+'+money(c),'#ffd34d');ui.stats=1;
}

function aimTile(it){
  const mx=Math.floor(mouse.wx/TS),my=Math.floor(mouse.wy/TS);if(!ui.smart||(it.t!=='pick'&&it.t!=='axe'))return[mx,my];
  const cx=P.x+10,cy=P.y+21;
  if(it.t==='axe'){let b=null,d=1e9;for(let j=-5;j<5;j++)for(let i=-6;i<7;i++){const x=(cx/TS|0)+i,y=(cy/TS|0)+j,q=Math.hypot(x*TS+8-mouse.wx,y*TS+8-mouse.wy)-y*4;if(TD[get(x,y)].tree&&reach(x,y)&&q<d){d=q;b=[x,y]}}return b||[mx,my]}
  const a=Math.atan2(mouse.wy-cy,mouse.wx-cx),side=Math.abs(Math.cos(a))>.5,off=side?[0,-16,16]:[0,-9,9];
  for(let d=8;d<TS*6;d+=8)for(const o of off){const x=Math.floor((cx+Math.cos(a)*d+(side?0:o))/TS),y=Math.floor((cy+Math.sin(a)*d+(side?o:0))/TS);if(solid(x,y)&&reach(x,y)&&!(side&&Math.sin(a)<.35&&y*TS>=P.y+P.h-1))return[x,y]}
  return[mx,my];
}
function explode(x,y){
  const tx=x/TS|0,ty=y/TS|0;sfx('slam');sfx('bossdie',.5);shake=Math.max(shake,14);burst(x,y,'#ff8a24',40,7,1);burst(x,y,'#57474b',24,5);
  for(let j=-4;j<5;j++)for(let i=-4;i<5;i++){if(i*i+j*j>16)continue;const a=tx+i,b=ty+j,t=get(a,b),u=get(a,b-1);if(!inW(a,b)||!t||TD[t].tree||(TD[t].pow||0)>2||[CHEST,TABLET,SHRINE].includes(t)||[CHEST,TABLET,SHRINE].includes(u)||TD[u].tree)continue;breakTile(a,b)}
  for(const e of ents)if(!e.calm&&touch(e,x-70,y-70,140,140))damage(e,90,Math.sign((e.x||0)-x)*5);if(Math.hypot(P.x+10-x,P.y+21-y)<76)hurt(45,x);
}

let blood=false,wasNight=false;
function nightfall(){
  const n=isNight();
  if(n&&!wasNight&&day>1&&!brightNights()&&Math.random()<.14){blood=true;banner('The Red Moon is rising');sfx('roar')}
  if(!n){blood=false;if(wasNight&&F.house&&!F.healer){const[a,b]=F.house;if(house(a,b)){F.healer=F.house;addHealer();banner('Wren the Healer has arrived');log('Wren moved into your house.')}else F.house=null}}
  wasNight=n;if(n&&Math.random()<.0011&&P.y/TS<W.surf[clamp(P.x/TS|0,0,WW-1)]+20){const x=clamp(P.x+(Math.random()-.5)*view.w*1.1,50,WW*TS-50);drops.push({id:'star',n:1,x,y:Math.max(20,P.y-view.h*.7),ox:x,oy:P.y-view.h*.7,w:16,h:16,vx:(Math.random()-.5)*4,vy:7,t:0,wait:0});sfx('magic',.3)}
}
function house(x,y){
  if(!inW(x,y)||solid(x,y)||!WL[y*WW+x])return null;const seen=new Set([y*WW+x]),q=[[x,y]];let door=0,light=0,table=0;
  while(q.length){const[a,b]=q.pop(),t=get(a,b);if(t===TORCH)light=1;if(t===BENCH)table=1;if(!WL[b*WW+a])return null;if(seen.size>450)return null;
    for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=a+i,d=b+j,k=d*WW+c,u=get(c,d);if(!inW(c,d))return null;if(u===DOOR||u===PLAT){door=1;continue}if(!SOLID[u]&&!seen.has(k)){seen.add(k);q.push([c,d])}}}
  return seen.size>=24&&door&&light&&table;
}
function checkHome(){if(F.healer||F.house)return;const x=(P.x+10)/TS|0,y=(P.y+36)/TS|0,w=WL[y*WW+x];if((w===6||w===2)&&y<W.surf[x]+6&&house(x,y)){F.house=[x,y];banner('A proper home');log('Someone may move in by morning.');sfx('level')}}
function canPlace(x,y,t){
  if(t===SAPLING&&![GRASS,SNOW,GGRASS].includes(get(x,y+1)))return false;
  if(!inW(x,y)||!reach(x,y))return false;const c=get(x,y);if(c!==AIR&&c!==PLANT)return false;const k=y*WW+x;
  if(TD[t].floor){if(!solid(x,y+1)&&get(x,y+1)!==PLAT)return false}
  else if(!WL[k]&&!solid(x,y+1)&&!solid(x,y-1)&&!solid(x-1,y)&&!solid(x+1,y)&&![PLAT,DOOR].includes(get(x-1,y))&&![PLAT,DOOR].includes(get(x+1,y))&&get(x,y+1)!==DOOR&&get(x,y-1)!==DOOR)return false;
  if(t===TORCH&&LQ[k]>20)return false;
  if(SOLID[t]){const o=e=>e.x<x*TS+16&&e.x+e.w>x*TS&&e.y<y*TS+16&&e.y+e.h>y*TS;if(o(P)||ents.some(e=>!e.boss&&o(e))||npcs.some(o))return false}
  return true;
}

function useItem(){
  const s=inv[sel];if(!s)return;const it=eff(s),cx=P.x+10,cy=P.y+16,mx=mouse.wx,my=mouse.wy,[tx,ty]=aimTile(it);
  const go=(sp,a)=>{P.use=P.useMax=sp;P.anim=a;P.useId=s.id;P.useIt=it;P.face=mx>=cx?1:-1;P.ang=Math.atan2(my-cy,mx-cx);P.hits=new Set()};
  switch(it.t){
    case'bomb':go(26,1);useOne();sfx('swing');shoot('bomb',cx,cy,P.ang,7,0,{g:.22,life:170});break;
    case'pick':case'axe':go(it.sp,1);mineAt(tx,ty,it);sfx('swing',.3);break;
    case'hammer':go(it.sp,1);if(inW(tx,ty)&&reach(tx,ty)&&WL[ty*WW+tx]&&WL[ty*WW+tx]!==8&&!solid(tx,ty)){const w=WL[ty*WW+tx];setWall(tx,ty,0);sfx('dig');const id=w===6?'woodwall':w===2?'stonewall':0;if(id)drop(id,1,tx*TS+8,ty*TS+8)}break;
    case'sword':go(it.sp,1);sfx('swing');if(it.wave)for(let q=0;q<(it.wave>1?3:1);q++)shoot('blade',cx,cy,P.ang+(q?(q*2-3)*.17:0),it.wave>1?13:11,it.dmg*(it.wave>1?(q?.25:.5):.6)*S.phys,{pierce:it.wave>1?6:3,life:50});break;
    case'bow':if(!count('arrow')){if(tick%30===0)log('You have no arrows.');return}go(it.sp,2);take('arrow',1);sfx('bow');shoot(it.proj||'arrow',cx,cy,P.ang,it.v,(it.dmg+3)*S.phys,{g:it.proj?0:.09,life:200,pierce:it.pierce||0});break;
    case'flail':go(it.sp,2);sfx('swing');shoot('flail',cx,cy,P.ang,12,it.dmg*S.phys,{hit:new Set()});break;
    case'staff':if(P.mp<it.mana)return;go(it.sp,2);P.mp-=it.mana;P.manaT=50;sfx('magic');if(it.storm)for(let q=0;q<3;q++)shoot('zap',mx+(q-1)*24,my-250-q*50,Math.PI/2,it.v,it.dmg*S.mag,{life:36,pierce:3,ghost:1});else for(let q=0;q<(it.multi||1);q++)shoot(it.proj,cx+Math.cos(P.ang)*24,cy+Math.sin(P.ang)*24,P.ang+(it.multi?(q-1)*.32:0),it.v,it.dmg*S.mag,{life:110,home:it.proj==='moth'||it.proj==='psalm'?.35:0,burst:it.proj==='ember'});break;
    case'block':if(canPlace(tx,ty,it.tile)){go(8,1);setT(tx,ty,it.tile);if(it.tile===CHEST)W.chests[ty*WW+tx]=Array(20).fill(null);useOne();sfx('place')}break;
    case'wall':if(inW(tx,ty)&&reach(tx,ty)&&!WL[ty*WW+tx]&&!solid(tx,ty)){const n=(a,b)=>solid(a,b)||(inW(a,b)&&WL[b*WW+a]);if(n(tx-1,ty)||n(tx+1,ty)||n(tx,ty-1)||n(tx,ty+1)){go(6,1);setWall(tx,ty,it.wall);useOne();sfx('place')}}break;
    case'use':if(it.id==='feather'){if(boss)return;go(60,2);const up=P.y/TS>46;burst(cx,cy,'#ffffff',40,5,1);if(up&&W.sky)windTo(...W.sky.land);else placePlayer();burst(P.x+10,P.y+20,'#8fc4ff',40,5,1);sfx('level');break}
      if(it.id==='mirror'){if(boss)return;go(60,2);burst(cx,cy,'#a8e0ff',40,5,1);placePlayer();burst(P.x+10,P.y+20,'#a8e0ff',40,5,1);sfx('level');break}
      if(it.heal){drink(s.id);P.use=P.useMax=20;break}
      if(it.mana){if(P.mp>=S.mp)return;P.mp=Math.min(S.mp,P.mp+it.mana);useOne();sfx('drink');go(20,2)}
      else if(it.id==='manacrystal'){if((P.mcry||0)>=8)return;P.mcry=(P.mcry||0)+1;useOne();calc();P.mp=S.mp;sfx('level');burst(cx,cy,'#5a8cff',24,4);go(30,2)}
      else if(it.id==='crystal'){if(P.cry>=10){if(tick%30===0)log('You cannot hold any more life.');return}P.cry++;useOne();calc();P.hp=Math.min(S.hp,P.hp+20);sfx('level');burst(cx,cy,'#ff8a3d',24,4);go(30,2)}break;
    case'summon':summon(it);P.use=P.useMax=40;break;
    case'armor':case'acc':P.use=P.useMax=20;quickEquip(sel);break;
  }
}
function drink(id){if(P.potCd>0||P.hp>=S.hp)return;const h=I[id].heal;P.hp=Math.min(S.hp,P.hp+h);take(id,1);P.potCd=60*20;text(P.x+10,P.y,'+'+h,'#7dff8a');sfx('drink')}
function summon(it){
  const b=it.boss,d=(P.y/TS)|0,surfY=W.surf[clamp((P.x/TS)|0,0,WW-1)];
  if(boss)return log('Something is already listening.');
  if(b==='wyrm'){if(d<335)return log('Nothing answers. Go deeper, to the Cinder Deep.')}
  else if(b==='gloamheart'){if(W.gloam&&biome((P.x/TS)|0)!=='gloam')return log('It lies still. Take it to the Gloamwood.')}
  else{if(!isNight())return log('It is too bright. Wait for night.');if(d>surfY+14)return log('It cannot hear you down here. Go to the surface.')}
  if(b!=='king')useOne();
  spawnBoss(b);
}

function shoot(k,x,y,a,v,dmg,o={}){projs.push(Object.assign({k,x,y,ox:x,oy:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dmg,life:120,r:6,g:0,pierce:0,t:0},o))}
const LOOKS={arrow:0,spark:['gold','#ffe27a',[.7,.6,.3]],moth:['violet','#e3d0ff',[.4,.3,.7]],ember:['fire','#ffb040',[.9,.5,.2]],blade:['cyan','#bff6ff',[.3,.7,.9]],dust:['violet','#cfa8ff',[.4,.25,.6]],fire:['fire','#ff8a24',[.9,.45,.15]],soul:['cyan','#a8f4ff',[.2,.6,.8]],orb:['red','#ff9aa0',[.8,.2,.2]],flail:0,zap:['cyan','#fff8c8',[.6,.75,1]],lance:['gold','#fff3b0',[.8,.7,.4]],ball:['cyan','#bfe4ff',[.8,.95,1.2]],jolt:['cyan','#fff8c8',[.5,.65,.9]],psalm:['cyan','#bff6ff',[.25,.6,.75]],toll:['gold','#ffe9a8',[.6,.5,.25]],thorn:['violet','#f0a8ff',[.6,.25,.7]],wave:['cyan','#d0faff',[.3,.6,.8]]};
function updProj(){
  for(let i=projs.length-1;i>=0;i--){const p=projs[i];if(p.spent){projs[i]=projs[projs.length-1];projs.pop();continue}
    p.ox=p.x;p.oy=p.y;p.t++;p.vy+=p.g;
    if(p.wait>0){if(--p.wait===0){const a=Math.atan2(P.y+20-p.y,P.x+10-p.x);p.vx=Math.cos(a)*11.5;p.vy=Math.sin(a)*11.5;sfx('bow')}else{addLight(p.x,p.y,.7,.6,.35);continue}}
    if(p.k==='flail'){const dx=P.x+10-p.x,dy=P.y+18-p.y,d=Math.hypot(dx,dy)||1;if(!p.back&&(p.t>15||solid(Math.floor(p.x/TS),Math.floor(p.y/TS)))){p.back=1;p.hit=new Set()}
      if(p.back){p.vx=dx/d*14;p.vy=dy/d*14}p.x+=p.vx;p.y+=p.vy;
      if((p.back&&d<26)||P.dead||p.t>200){projs[i]=projs[projs.length-1];projs.pop();continue}
      for(const e of ents){if(e.calm||e.dead||p.hit.has(e))continue;const b=touch(e,p.x-13,p.y-13,26,26);if(b){p.hit.add(e);damage(e,p.dmg*(b.weak||1),Math.sign(p.vx)*5)}}continue}
    if(p.k==='bomb'){const s=(x,y)=>solid(Math.floor(x/TS),Math.floor(y/TS));if(s(p.x+p.vx+Math.sign(p.vx)*7,p.y))p.vx*=-.4;if(s(p.x,p.y+p.vy+Math.sign(p.vy)*8)){p.vy*=-.35;p.vx*=.8;if(Math.abs(p.vy)<.6)p.vy=0}p.x+=p.vx;p.y+=p.vy;if(tick%3===0)part(p.x+6,p.y-10,0,-.6,'#ffb52e',14,2,0,1);if(--p.life<=0){projs[i]=projs[projs.length-1];projs.pop();explode(p.x,p.y)}continue}
    if(p.home){let tx,ty,best=1e9;if(p.foe){tx=P.x+10;ty=P.y+20;best=P.dead?1e9:1}else for(const e of ents){if(e.calm)continue;const b=e.boxes?e.boxes[0]:e,d=Math.hypot(b.x+b.w/2-p.x,b.y+b.h/2-p.y);if(d<best&&d<420){best=d;tx=b.x+b.w/2;ty=b.y+b.h/2}}
      if(best<1e9){const a=Math.atan2(ty-p.y,tx-p.x),v=Math.hypot(p.vx,p.vy);p.vx+=Math.cos(a)*p.home;p.vy+=Math.sin(a)*p.home;const q=v/Math.max(.01,Math.hypot(p.vx,p.vy));p.vx*=q;p.vy*=q}}
    p.x+=p.vx;p.y+=p.vy;let dead=--p.life<=0;
    const L=LOOKS[p.k];if(L){addLight(p.x,p.y,...L[2]);if(tick%2===0)part(p.x,p.y,(Math.random()-.5),(Math.random()-.5),L[1],14,2,0,1)}
    if(p.k==='wave'||p.k==='jolt'){const a=Math.floor(p.x/TS),b=Math.floor((p.y+8)/TS);if(solid(a,b-1))p.y-=8;else if(!solid(a,b))p.y+=6}
    else if(!p.ghost&&solid(Math.floor(p.x/TS),Math.floor(p.y/TS))){dead=true;if(p.k==='arrow'&&Math.random()<.5)drop('arrow',1,p.x-p.vx,p.y-p.vy);sfx('thud',.3)}
    if(p.foe){if(!P.dead&&p.x+p.r>P.x&&p.x-p.r<P.x+P.w&&p.y+p.r>P.y&&p.y-p.r<P.y+P.h){if(hurt(p.dmg,p.x))dead=true}}
    else for(const e of ents){if(e.calm||e.dead||(p.hit&&p.hit.has(e)))continue;const b=touch(e,p.x-p.r,p.y-p.r,p.r*2,p.r*2);if(b){damage(e,p.dmg*(b.weak||1),Math.sign(p.vx)*3);(p.hit=p.hit||new Set()).add(e);if(p.pierce-->0)continue;dead=true;break}}
    if(dead&&p.k==='ball'){sfx('bolt');burst(p.x,p.y,'#8fc4ff',22,5,1);for(let q=0;q<6;q++)shoot('zap',p.x,p.y,q*TAU/6+p.t*.1,5.5,24,{foe:1,ghost:1,life:46})}
    if(dead){if(p.burst){burst(p.x,p.y,'#ff8a24',16,4,1);for(const e of ents)if(!e.calm&&!(p.hit&&p.hit.has(e))&&touch(e,p.x-44,p.y-44,88,88))damage(e,p.dmg*.6,0)}else if(L)burst(p.x,p.y,L[1],5,2,1);projs[i]=projs[projs.length-1];projs.pop()}
  }
}
const over=(a,x,y,w,h)=>a.x<x+w&&a.x+a.w>x&&a.y<y+h&&a.y+a.h>y;
function touch(e,x,y,w,h){if(e.boxes){for(const b of e.boxes)if(over(b,x,y,w,h))return b;return null}return over(e,x,y,w,h)?e:null}

const MOB={
  slime:{hp:16,dmg:8,def:0,xp:6,w:28,h:20,ai:'slime',coin:2,loot:[['gel',1,2,1]]},iceslime:{hp:28,dmg:11,def:2,xp:9,w:28,h:20,ai:'slime',coin:3,loot:[['gel',1,3,1]]},sandslime:{hp:26,dmg:11,def:1,xp:9,w:28,h:20,ai:'slime',coin:3,loot:[['gel',1,3,1]]},
  caveslime:{hp:42,dmg:15,def:3,xp:14,w:28,h:20,ai:'slime',coin:5,loot:[['gel',2,4,1]]},lavaslime:{hp:95,dmg:30,def:8,xp:34,w:28,h:20,ai:'slime',coin:12,loot:[['gel',3,5,1]],light:[.6,.3,.1]},
  husk:{hp:46,dmg:14,def:3,xp:16,w:20,h:42,ai:'walk',sp:1.25,coin:6,loot:[['torch',1,3,.3],['healpot',1,1,.12]]},bones:{hp:72,dmg:21,def:6,xp:24,w:20,h:42,ai:'walk',sp:1.7,coin:9,loot:[['bone',1,3,.85],['arrow',3,8,.3]]},knight:{hp:170,dmg:34,def:14,xp:60,w:20,h:42,ai:'walk',sp:2.1,coin:24,loot:[['ironbar',1,3,.5],['bone',1,3,.5],['healpot',1,1,.25]]},
  bat:{hp:24,dmg:13,def:1,xp:11,w:24,h:16,ai:'fly',sp:3,coin:4,loot:[]},gloam:{hp:30,dmg:12,def:1,xp:15,w:26,h:18,ai:'fly',sp:2.5,coin:5,loot:[['dust',1,2,.9]],light:[.25,.15,.4]},imp:{hp:85,dmg:25,def:7,xp:36,w:26,h:18,ai:'imp',sp:2.4,coin:14,loot:[['ash',2,5,.6],['bone',1,2,.4]],light:[.6,.3,.1]},
  sentinel:{hp:140,dmg:29,def:11,xp:48,w:20,h:42,ai:'walk',sp:1.9,coin:20,loot:[['goldkey',1,1,.13],['bone',1,3,.6],['healpot',1,1,.12]]},acolyte:{hp:85,dmg:24,def:5,xp:46,w:20,h:42,ai:'cast',coin:20,loot:[['goldkey',1,1,.16],['manapot',1,2,.3],['bone',1,2,.4]],light:[.1,.3,.4]},wisp:{hp:62,dmg:22,def:4,xp:34,w:26,h:22,ai:'fly',sp:2.8,coin:14,loot:[['goldkey',1,1,.08],['dust',1,2,.4]],light:[.2,.55,.7]},
  dire:{hard:1,hp:260,dmg:46,def:14,xp:95,w:20,h:42,ai:'walk',sp:2.5,coin:45,loot:[['healpot',1,2,.25],['greatpot',1,1,.12],['emberore',2,4,.3]]},duskeye:{hard:1,hp:170,dmg:40,def:10,xp:85,w:26,h:18,ai:'imp',sp:3.2,coin:40,loot:[['dust',1,3,.5],['star',1,2,.2]],light:[.1,.45,.45]},
  molten:{hard:1,hp:340,dmg:52,def:20,xp:125,w:20,h:42,ai:'walk',sp:2,coin:60,loot:[['emberore',3,7,.7],['greatpot',1,1,.15]],light:[.7,.35,.1]},galewing:{hard:1,hp:200,dmg:42,def:10,xp:105,w:26,h:18,ai:'imp',sp:3.4,coin:55,loot:[['stormcore',1,1,.3],['cloud',3,8,.4]],light:[.35,.45,.6]},
  hare:{hp:5,dmg:0,def:0,xp:0,w:22,h:16,ai:'hare',calm:1,coin:0,loot:[]}
};
function addMob(k,x,y){const m=MOB[k],lv=m.hard?1:F.hard?1.7:1,e={k,id:nextId++,x:x-m.w/2,y:y-m.h,vx:0,vy:0,w:m.w,h:m.h,hp:m.hp*lv,max:m.hp*lv,dmg:Math.round(m.dmg*(F.hard&&!m.hard?1.3:1)),def:m.def,ai:m.ai,calm:m.calm,face:1,t:Math.random()*60|0,flash:0,step:m.ai==='walk',flying:m.ai==='fly'||m.ai==='imp'};e.ox=e.x;e.oy=e.y;ents.push(e);return e}
function spawner(){
  const px=P.x/TS|0,py=P.y/TS|0,s=W.surf[clamp(px,0,WW-1)],under=py>s+10,night=isNight(),deep=py>340;
  const n=ents.filter(e=>!e.boss&&!e.calm).length,safe=Math.abs(px-MIDX)<34&&!under;
  if(boss)return;
  if(inCrypt(px,py+1)){if(n<7&&Math.random()<.013){const q=Math.random();spot(q<.45?'sentinel':q<.72?'acolyte':'wisp',px,py,1)}return}
  if(F.hard&&py<46){if(n<4&&Math.random()<.008)spot('galewing',px,py);return}
  if(!under&&!night&&Math.random()<.002&&ents.filter(e=>e.calm).length<3&&biome(px)==='forest')spot('hare',px,py);
  if(safe&&(!night||F.ending==='dawn'))return;if(night&&!under&&brightNights())return;
  const cap=under?(deep?8:7):night?(F.ending==='carry'?10:6):3,rate=under?.011:night?.011:.004;
  const red=blood&&!under;if(n>=(red?12:cap)||Math.random()>rate*(red?2.4:safe?.4:1))return;
  let k;const r=Math.random(),b=biome(px);
  if(deep)k=r<.35?'lavaslime':r<.75?'imp':F.vesper?'knight':'bones';
  else if(under)k=py>200?(r<.45?'bones':r<.7?'bat':r<.92||!F.wyrm?'caveslime':'knight'):r<.5?'caveslime':r<.85?'bat':'bones';
  else if(night)k=r<.5?'husk':r<.92||!F.wyrm?'gloam':'knight';
  else k=b==='gloam'&&r<.75?'gloam':b==='snow'?'iceslime':b==='desert'?'sandslime':'slime';
  if(F.hard){const h=Math.random();if(deep){if(h<.4)k='molten'}else if(under){if(h<.32)k=h<.16?'molten':'duskeye'}else if(night&&h<.45)k=h<.26?'dire':'duskeye'}
  spot(k,px,py);
}
function spot(k,px,py,crypt){
  const hw=Math.ceil(view.w/32)+3,fly=MOB[k].ai==='fly'||MOB[k].ai==='imp';
  for(let q=0;q<12;q++){const x=px+(Math.random()<.5?-1:1)*(crypt?18+(Math.random()*26|0):hw+(Math.random()*12|0));let y=py-14+(Math.random()*28|0);if(!inW(x,y)||y<3||solid(x,y))continue;
    if(!fly)for(let i=0;i<24&&!solid(x,y+1);i++)y++;
    if(!fly&&!solid(x,y+1))continue;if(solid(x,y)||solid(x,y-1)||solid(x,y-2)||solid(x-1,y)||solid(x+1,y)||LQ[y*WW+x]>20||WL[y*WW+x]===6||(crypt?!inCrypt(x,y):WL[y*WW+x]===8))continue;
    addMob(k,x*TS+8,(y+1)*TS);return}
}
function updMobs(){
  const pcx=P.x+10,pcy=P.y+20,dayNow=!isNight();
  for(let i=ents.length-1;i>=0;i--){const e=ents[i];e.ox=e.x;e.oy=e.y;if(e.flash)e.flash--;e.t++;
    if(e.boss){BOSSAI[e.k](e);if(e.gone){ents.splice(i,1);boss=null;beams=[];gloom=0}continue}
    const dx=pcx-(e.x+e.w/2),dy=pcy-(e.y+e.h/2),dist=Math.hypot(dx,dy),m=MOB[e.k],dir=Math.sign(dx)||1;
    if(dist>1500||e.hp<=0){ents.splice(i,1);continue}
    if(m.light)addLight(e.x+e.w/2,e.y+e.h/2,...m.light);
    const liq=liquidAt(e.x+e.w/2,e.y+e.h*.6);if(liq===2&&e.k!=='lavaslime'&&e.k!=='imp'&&e.t%20===0)damage(e,15,0);
    if(dayNow&&biome(e.x/TS|0)!=='gloam'&&(e.k==='husk'||e.k==='gloam'||e.k==='knight')&&e.y/TS<W.surf[clamp(e.x/TS|0,0,WW-1)]+3&&e.t%12===0){e.hp-=e.max*.06;burst(e.x+e.w/2,e.y+8,'#777788',2,1);if(e.hp<=0){ents.splice(i,1);continue}}
    if(e.ai==='slime'||e.ai==='hare'){e.vy=Math.min(e.vy+.35,liq?2:10);if(liq&&e.vy>-2)e.vy-=.6;
      if(e.ground){e.vx*=.8;if(e.t>(e.ai==='hare'?70:75)+(e.id%5)*9){e.t=0;const h=e.ai==='hare';e.face=h?(Math.random()<.5?1:-1):dir;e.vy=h?-3.2:-(5.4+Math.random()*2);e.vx=e.face*(h?1.6:2+Math.random()*1.4);e.ground=false}}
      else if(e.hitX)e.vx=e.face*1.5;}
    else if(e.ai==='walk'){e.vy=Math.min(e.vy+.4,liq?2:10);if(P.dead||dist>900)e.vx*=.9;else{e.face=dir;e.vx=clamp(e.vx+dir*.09,-m.sp,m.sp)}
      if(e.ground&&(e.hitX||(dy<-50&&Math.abs(dx)<120&&e.t%50===0)))e.vy=-7.2}
    else if(e.ai==='cast'){e.vy=Math.min(e.vy+.4,10);e.vx*=.8;e.face=dir;if(!P.dead&&dist<560){
        if(e.t%85===0){shoot('soul',e.x+10,e.y+10,Math.atan2(dy,dx),3.4,e.dmg,{foe:1,ghost:1,home:.05,life:170});sfx('magic',.6)}
        if(e.t%340===200)for(let q=0;q<14;q++){const a=(pcx/TS|0)+(Math.random()*26|0)-13,b=(pcy/TS|0)+(Math.random()*12|0)-6;if(Math.abs(a*TS-pcx)>80&&solid(a,b+1)&&!solid(a,b)&&!solid(a,b-1)&&!solid(a,b-2)&&!solid(a+1,b)&&!solid(a+1,b-1)&&!solid(a+1,b-2)&&inCrypt(a,b)){burst(e.x+10,e.y+20,'#7fe0f4',16,3,1);e.x=e.ox=a*TS;e.y=e.oy=(b+1)*TS-42;e.vy=0;burst(e.x+10,e.y+20,'#7fe0f4',16,3,1);break}}}}
    else{const a=Math.atan2(dy+Math.sin(e.t*.05+e.id)*60-(e.ai==='imp'?90:0),dx+(e.ai==='imp'?-dir*130:0));e.vx+=Math.cos(a)*.1;e.vy+=Math.sin(a)*.1;const v=Math.hypot(e.vx,e.vy);if(v>m.sp){e.vx*=m.sp/v;e.vy*=m.sp/v}e.face=Math.sign(e.vx)||1;
      if(e.ai==='imp'&&e.t%130===0&&dist<480)shoot(e.k==='galewing'?'zap':'fire',e.x+13,e.y+9,Math.atan2(dy,dx),e.k==='galewing'?6.5:4.6,e.dmg,{foe:1,life:160})}
    const ox=e.vx,oy=e.vy;move(e);if(e.flying){if(e.hitX)e.vx=-ox*.7;if(e.hitY)e.vy=-oy*.7}
    if(e.vis)e.vis=e.vis<1?0:e.vis*.7;
    if(e.dmg&&!P.dead&&over(e,P.x,P.y,P.w,P.h))hurt(e.dmg,e.x+e.w/2);
  }
}
function damage(e,d,kb,crit){
  if(e.dead||e.invuln)return;crit=crit===undefined?Math.random()<.06+S.crit:crit;d=Math.max(1,Math.round((d*(.88+Math.random()*.24))-e.def/2))*(crit?2:1);
  e.hp-=d;e.flash=6;const b=e.boxes?e.boxes[0]:e;text(b.x+b.w/2+(Math.random()-.5)*20,b.y-4,d,crit?'#ff9a3d':'#fff3b0',crit);sfx('hit');
  if(!e.boss){if(kb){e.vx=kb;e.vy=Math.min(e.vy,-2.6);e.ground=false}burst(e.x+e.w/2,e.y+e.h/2,{slime:'#62d35f',husk:'#86a67e',bones:'#e0d9c2',knight:'#8b82c8'}[e.k]||'#b04a5a',5)}
  if(e.hp<=0)kill(e);
}
function kill(e){
  if(e.boss)return bossDown(e);e.dead=1;const m=MOB[e.k],x=e.x+e.w/2,y=e.y+e.h/2;sfx('die');burst(x,y,e.k==='gloam'?'#cfc2f2':'#d0d0d8',14,4);
  const c=Math.round(m.coin*(.7+Math.random()*.7));if(c){P.coins+=c;text(x,y-16,'+'+money(c),'#ffd34d');ui.stats=1}
  for(const[id,a,b,p]of m.loot)if(Math.random()<p)drop(id,a+(Math.random()*(b-a+1)|0),x,y);
  if(Math.random()<.02)drop('crystal',1,x,y);gainXp(m.xp);
}

const BNAME={volt:'Volthrane, the Storm-Father',auric:'Ser Auric, the Last Oathkeeper',bell:'Old Toll, the Bellwarden',gloamheart:'The Gloamheart',vesper:'Vesper, the Mourning Moth',wyrm:'Cindermaw, the Forge-Wyrm',king:'Orrec, the Hollow King'};
function spawnBoss(k){
  const x=P.x+10,y=P.y,e={k,boss:1,id:nextId++,t:0,st:0,n:0,vx:0,vy:0,flash:0,face:1,phase:1,boxes:[]};
  if(k==='vesper')Object.assign(e,{w:60,h:80,x:x-500,y:y-420,hp:1250,def:4,dmg:20});
  if(k==='volt')Object.assign(e,{w:100,h:110,x:x-50,y:y-420,hp:7000,def:14,dmg:42});
  if(k==='auric')Object.assign(e,{w:40,h:84,x:W.arena.x*TS+(x<W.arena.x*TS?220:-260),y:W.arena.y*TS-84,hp:18000,def:22,dmg:46,step:1,sw:0,pick:0});
  if(k==='bell')Object.assign(e,{w:96,h:104,x:x-48,y:y-420,hp:3400,def:11,dmg:33,lan:[]});
  if(k==='gloamheart')Object.assign(e,{w:76,h:76,x:x-38,y:y-300,hp:2300,def:6,dmg:26});
  if(k==='wyrm'){Object.assign(e,{w:44,h:44,x:x-420,y:y+420,hp:4400,def:10,dmg:39,ang:-1,seg:[]});for(let i=0;i<20;i++)e.seg.push({x:e.x-i*6,y:e.y+i*36,a:0})}
  if(k==='king')Object.assign(e,{w:80,h:110,x:x-40,y:y-520,hp:22000,def:18,dmg:42,hands:[-1,1].map(s=>({s,x:x+s*120,y:y-480,ox:0,oy:0,st:0,t:s>0?60:0}))});
  e.max=e.hp;e.ox=e.x;e.oy=e.y;ents=ents.filter(q=>q.calm);ents.push(e);boss=e;banner(BNAME[k]);log(BOSSLINES[k][0]);sfx('roar');shake=20;
}
const aimP=e=>Math.atan2(P.y+20-e.y-e.h/2,P.x+10-e.x-e.w/2);
const contact=(e)=>{if(!P.dead){const b=touch(e,P.x+3,P.y+3,P.w-6,P.h-6);if(b)hurt(b.dmg||e.dmg,b.x+b.w/2)}};
function steer(e,tx,ty,a,v){const dx=tx-e.x-e.w/2,dy=ty-e.y-e.h/2,d=Math.hypot(dx,dy)||1;e.vx+=dx/d*a;e.vy+=dy/d*a;const q=Math.hypot(e.vx,e.vy);if(q>v){e.vx*=v/q;e.vy*=v/q}}
const leave=e=>{e.vy-=.3;e.y+=e.vy;e.x+=e.vx;if((e.left=(e.left||0)+1)>110){e.gone=1;log(BNAME[e.k].split(',')[0]+' is gone, for now.')}};
const toll=(x,y,c,gap)=>{const g=Math.random()*c|0;for(let i=0;i<c;i++)if((i-g+c)%c>=gap)shoot('toll',x,y,i*TAU/c,3.4,22,{foe:1,ghost:1,life:150});sfx('toll');shake=Math.max(shake,6)};
function ringBell(){
  if(F.bell)return talk('The Crypt Bell',null,['It hangs still. Whoever kept it has gone off duty at last.']);if(boss)return;
  if(!isNight())return talk('The Crypt Bell',null,['A plaque under the bell reads: "The dead sleep by day. Ring only after dark, and only if you mean it."']);
  talk('The Crypt Bell',null,['The gate below is sealed with the King\'s own lock. The rope of the bell is worn smooth by many hands. Something very large is holding its breath.'],[['Ring the bell',()=>{closeTalk();spawnBoss('bell');sfx('toll')}]]);
}
function windTo(x,y){P.x=P.ox=x*TS-2;P.y=P.oy=(y+1)*TS-P.h;P.vx=P.vy=0;P.fallY=P.y;P.hook=null;P.inv=40}
function rideWind(x){if(boss)return;
  if(W.arena&&Math.abs(x-W.arena.x)<60)windTo(W.sky.altar[0]+10,W.sky.altar[1]);else if(W.arena)windTo(W.arena.x-31,W.arena.y-1);else return log('The wind only circles here. Something holds it back.');
  sfx('level');burst(P.x+10,P.y+20,'#bfe4ff',40,5,1)}
function stormAltar(){
  if(boss)return;if(F.volt)return talk('The Storm Altar',null,['The air is clear and smells of rain. You could call him back, if you miss the noise.'],[['Call Volthrane again',()=>{closeTalk();spawnBoss('volt')}]]);
  talk('The Storm Altar',null,['Words are burned into the marble: "I kept the sky when the Dawnheart broke. I will not hand it to a spark." The clouds lean in to listen.'],[['Challenge the Storm-Father',()=>{closeTalk();spawnBoss('volt')}]])}
function oathStone(){
  if(boss)return;talk('The Oathstone',null,[F.auric?'The stone is warm. He would be glad of another bout, if you would.':'A knight kneels behind a sword set in stone. "A hundred years I have kept this for whoever would carry the morning," he says, and stands. "Show me it is you."'],[[F.auric?'Spar with Ser Auric':'Draw your weapon',()=>{closeTalk();spawnBoss('auric')}]])}
function startHard(quiet){F.hard=1;if(!W.sky)genSky();if(!quiet){setTimeout(()=>{banner('The world grows harder');log('Stronger monsters wake, and islands rise above the storm clouds.');log('A Skyward Feather drifts into your hand. Use it to reach the Storm Isles.')},3400)}if(!count('feather')&&give('feather',1))drop('feather',1,P.x+10,P.y)}
const BOSSAI={
  volt(e){
    const px=P.x+10,py=P.y+20,cx=e.x+50,cy=e.y+50,half=e.hp<e.max*.55;if(half&&e.phase===1){e.phase=2;sfx('roar');shake=22;banner('"THEN DROWN IN MY SKY."')}
    for(const o of[-50,0,50])addLight(cx+o,cy,.95,1,1.15);e.boxes=[{x:e.x+14,y:e.y+6,w:72,h:94}];
    if(P.dead||Math.hypot(px-cx,py-cy)>1150)return leave(e);
    e.n++;e.tell=0;e.face=px>cx?1:-1;
    if(e.st===0){steer(e,px+Math.sin(e.n*.022)*230,py-205+Math.sin(e.n*.05)*18,.2,half?6.6:5.4);const q=half?58:78;if(e.n%q>q-16)e.tell=1;
      if(e.n%q===0){const a=aimP(e),c=half?2:1;for(let i=-c;i<=c;i++)shoot('zap',cx+e.face*36,cy-20,a+i*.17,half?9.2:8,33,{foe:1,ghost:1,life:110});sfx('bolt')}
      if(e.n%210===100){for(const s of half?[-1,1]:[0])shoot('ball',cx,cy-30,-Math.PI/2+s*.9,3,30,{foe:1,ghost:1,home:.07,life:170,r:13});sfx('charge')}
      if(half&&e.n%250===130&&ents.filter(m=>m.k==='galewing').length<2)for(const s of[-1,1])addMob('galewing',cx+s*90,cy);
      if(e.n>330){e.st=1;e.n=0;e.c=0}}
    else if(e.st===1){e.vx*=.92;e.vy*=.92;e.tell=1;steer(e,px,py-225,.1,3);if(e.n%(half?62:80)===20){const o=Math.random()*60-30,c=half?3:2;for(let i=-c;i<=c;i++)beams.push({x:px+i*(half?108:132)+o+P.vx*18,t:0,d:38,z:1,run:half&&i%2===0});sfx('charge')}if(e.n>(half?260:220)){e.st=2;e.n=0;e.c=0;e.dir=e.face}}
    else{if(e.n<46){e.tell=1;e.x+=(px-e.dir*430-50-e.x)*.1;e.y+=(py-62-e.y)*.1;e.vx=e.vy=0}else{e.vx=e.dir*(half?14.5:12.5);e.vy=0;if(e.n%9===0)shoot('zap',cx,cy,Math.PI/2*(e.n%18?1:-1),3.4,27,{foe:1,ghost:1,life:62});if(e.n===46)sfx('roar',.6);if(e.n>112){e.n=0;e.dir=-e.dir;e.vx=0;if(++e.c>=(half?3:2)){e.st=0}}}}
    e.x+=e.vx;e.y+=e.vy;contact(e);
  },
  auric(e){
    const px=P.x+10,py=P.y+20,cx=e.x+20,A=W.arena,f=e.hp/e.max,ph=f<.25?3:f<.6?2:1;if(ph>e.phase){e.phase=ph;sfx('level');shake=14;banner(ph===2?'"Good. Again, and mean it."':'"Yes. THAT is the morning."')}
    addLight(cx,e.y+30,1,.95,.75);if(P.dead||Math.hypot(px-cx,py-e.y-40)>1150){e.boxes=[];return leave(e)}
    const fast=ph-1,dx=px-cx,go=s=>{e.st=s;e.n=0;e.c=0};e.n++;if(e.sw>0)e.sw--;e.tell=0;e.guard=0;
    if(e.ground||e.st===0)if(e.st!==1&&e.st!==2)e.face=Math.sign(dx)||1;
    if(e.st===0){e.vx=clamp(e.vx+Math.sign(dx)*.3,-2.6-fast*.7,2.6+fast*.7);if(Math.abs(dx)<60)e.vx*=.8;if(e.ground&&py<e.y-70&&e.n%50===30)e.vy=-12;
      if(e.n>46-fast*10&&e.ground){const o=Math.abs(dx)<170?[1,6,4,2,7]:[2,3,8,7,6];go(o[(e.pick=(e.pick+1+(Math.random()*4|0))%5)])}}
    else if(e.st===6){if(e.n<26){e.tell=1;e.vx*=.7}else{const sp=4.2+fast;e.vx=clamp(e.vx+Math.sign(dx)*.35,-sp,sp);if(!P.dead&&Math.hypot(dx,py-e.y-44)<96)hurt(50,cx);
        if((e.n-26)%(ph===3?12:17)===0){const a=tick*.3;for(const s of[0,Math.PI])shoot('blade',cx,e.y+40,a+s,6.5,40,{foe:1,life:80,ghost:1,r:11});sfx('swing')}if(e.n>96+fast*16)go(5)}}
    else if(e.st===7){if(e.n<20){e.tell=1;e.vx*=.6}else if(e.n===20){burst(cx,e.y+42,'#fff3b0',26,5,1);e.x=e.ox=clamp(px-(Math.sign(P.vx)||P.face)*96-20,(A.x-40)*TS,(A.x+40)*TS-40);e.y=e.oy=Math.min(A.y*TS-84,Math.max(P.y-42,A.y*TS-300));e.vx=e.vy=0;e.face=Math.sign(px-e.x-20)||1;burst(e.x+20,e.y+42,'#fff3b0',26,5,1);sfx('magic')}
      else if(e.n<38-fast*3){e.tell=1;e.vy=Math.min(e.vy,1);e.face=Math.sign(dx)||1}else if(e.n===38-fast*3){e.vx=e.face*13;e.sw=15;e.cut=1;sfx('swing')}else{e.vx*=.9;if(e.n<50)e.cut=1;if(e.n>60){e.n=0;if(++e.c>=1+fast)go(5)}}}
    else if(e.st===8){e.vx*=.7;e.tell=1;const c=6+fast*2;if(e.n%5===0&&e.c<c){const q=(e.c-(c-1)/2)/c;shoot('lance',cx+q*330,e.y-70-Math.cos(q*3)*60,Math.PI/2,.01,42,{foe:1,ghost:1,life:170,wait:46+e.c*5,r:10});e.c++;sfx('charge',.5)}if(e.n>78+fast*8)go(5)}
    else if(e.st===1){const w=22-fast*4;if(e.n<w){e.tell=1;e.vx*=.7;e.face=Math.sign(dx)||1}else if(e.n===w){e.vx=e.face*(11.5+fast*1.7);e.sw=15;sfx('swing');if(py<e.y-40)e.vy=-9}
      else e.vx*=.94;if(e.n>=w&&e.n<w+14)e.cut=1;if(e.n>w+20){e.n=0;if(++e.c>=2+fast)go(5)}}
    else if(e.st===2){if(e.n<16){e.tell=1;e.vx*=.7}else if(e.n===16){e.vy=-14.5;e.vx=clamp(dx/52,-10,10);e.face=Math.sign(dx)||1;e.sw=60;sfx('jump')}
      else if(e.n>22&&e.ground){e.sw=0;shake=Math.max(shake,14);sfx('slam');burst(cx,e.y+82,'#ffe27a',26,6,1);for(const s of[-1,1])for(let i=0;i<=fast;i++)shoot('wave',cx+s*24,e.y+74,s>0?0:Math.PI,5+i*2,44,{foe:1,life:64,r:9});go(5)}}
    else if(e.st===3){e.vx*=.7;const g=18-fast*3;e.tell=e.n%g>g-8;if(e.n%g===0){const a=Math.atan2(py-e.y-34,dx);shoot('blade',cx,e.y+34,a,9+fast,42,{foe:1,life:100,ghost:1,r:12});if(ph===3)for(const s of[-.3,.3])shoot('blade',cx,e.y+34,a+s,9,40,{foe:1,life:100,ghost:1,r:12});e.sw=12;sfx('swing');if(++e.c>=3+fast)go(5)}}
    else if(e.st===4){e.guard=1;e.vx*=.6;if(e.lastHp>e.hp&&e.n>6){go(1);e.n=12;sfx('tink')}else if(e.n>70)go(0)}
    else{e.vx*=.8;if(e.n>44-fast*10)go(0)}
    e.lastHp=e.hp;if(ph>1&&(e.rain=(e.rain||0)+1)%(ph===3?210:290)===0){const o=Math.random()*50;for(let i=-2;i<=2;i++)beams.push({x:px+i*118+o,t:0,d:46});sfx('charge')}
    e.vy=Math.min(e.vy+.5,15);move(e);if(e.vis)e.vis=e.vis<1?0:e.vis*.7;e.x=clamp(e.x,(A.x-40)*TS,(A.x+40)*TS-40);if(e.y>A.y*TS+200){e.y=A.y*TS-300;e.vy=0}
    e.boxes=[{x:e.x+2,y:e.y+4,w:36,h:78,weak:e.guard?.12:1}];
    if(e.cut||(e.st===2&&e.n>16)){const bx=e.face>0?e.x+20:e.x-76;if(!P.dead&&over(P,bx,e.y-14,96,96))hurt(62,cx);e.cut=0}
    contact(e);
  },
  bell(e){
    const px=P.x+10,py=P.y+20,cx=e.x+48,cy=e.y+52,half=e.hp<e.max*.5;if(half&&e.phase===1){e.phase=2;sfx('roar');shake=18;banner('"ALL SOULS ACCOUNTED FOR. EXCEPT ONE."')}
    for(const o of[-50,0,50])addLight(cx+o,cy,1,.95,.8);
    if(P.dead||Math.hypot(px-cx,py-cy)>1600)return leave(e);
    e.n++;e.tell=0;
    if(e.st===0){steer(e,px+Math.sin(e.n*.03)*190,py-195,.17,half?6:4.8);e.x+=e.vx;e.y+=e.vy;if(e.n%(half?78:108)===50)toll(cx,cy,half?24:20,half?5:6);
      if(half&&e.n%260===120&&ents.length<4)for(const s of[-1,1])addMob('bones',P.x+s*210,P.y+20);if(e.n>320){e.st=1;e.n=0;e.c=0}}
    else if(e.st===1){if(e.n<42){e.tell=1;e.x+=(px+P.vx*8-48-e.x)*.14;e.y+=(py-235-e.y)*.14;e.vy=4}
      else{e.vy=Math.min(e.vy+1.4,18);e.y+=e.vy;const gx=cx/TS|0,gY=(e.y+104)/TS|0;if((solid(gx,gY)&&e.y+104>py)||e.n>95){e.st=2;e.n=0;shake=Math.max(shake,15);sfx('slam');sfx('toll');burst(cx,e.y+100,'#c79a4e',24,6);
          if(solid(gx,gY)){let w=gY;while(solid(gx,w-1)&&w>gY-6)w--;for(const s of[-1,1])for(const v of half?[4,6.5]:[5])shoot('wave',cx+s*30,w*TS-8,s>0?0:Math.PI,v,24,{foe:1,life:60,r:9})}if(half)toll(cx,cy,16,5)}}}
    else if(e.n>(half?34:56)){e.n=0;e.vx=e.vy=0;if(++e.c>=3)e.st=0;else e.st=1}
    e.boxes=[{x:e.x+14,y:e.y+10,w:68,h:88}];const m=half?3:2,R_=118+34*Math.sin(tick*.021);e.lan=[];
    for(let i=0;i<m;i++){const a=tick*.034+i*TAU/m,lx=e.x+48+Math.cos(a)*R_,ly=e.y+52+Math.sin(a)*R_*.8;e.lan.push([lx,ly]);e.boxes.push({x:lx-13,y:ly-13,w:26,h:26,dmg:23,weak:.35});addLight(lx,ly,.4,.8,.95)}
    contact(e);
  },
  gloamheart(e){
    const px=P.x+10,py=P.y+20,cx=e.x+38,cy=e.y+38,half=e.hp<e.max*.5;if(half&&e.phase===1){e.phase=2;sfx('roar');shake=16;banner('The heart beats faster')}
    const guards=ents.filter(q=>q.k==='gloam'&&!q.dead).length;e.guard=guards>0;
    for(const o of[-50,0,50])addLight(cx+o,cy,1,.75,1.05);e.boxes=[{x:e.x+6,y:e.y+6,w:64,h:66,weak:e.guard?.5:1}];
    if(P.dead||Math.hypot(px-cx,py-cy)>1500)return leave(e);
    e.n++;e.tell=0;if(e.t++%(half?34:52)===0)sfx('thud',.8);
    if(e.st===0){const s=px>cx?-1:1;steer(e,px+s*150,py-95+Math.sin(e.n*.04)*25,.09,half?3.4:2.6);
      if(e.n%(half?70:95)===60){const c=half?12:8,o=Math.random()*TAU;for(let i=0;i<c;i++)shoot('thorn',cx,cy,o+i*TAU/c,3.2,17,{foe:1,ghost:1,life:150});sfx('magic')}
      if(half&&e.n%70===25){const a=aimP(e);for(let i=-1;i<2;i++)shoot('thorn',cx,cy,a+i*.2,4.6,17,{foe:1,ghost:1,life:120});sfx('bow')}
      if(e.n%330===20&&guards<2){for(let i=0;i<(half?3:2);i++)addMob('gloam',cx+(i-1)*60,cy+40);log('Gloamlings shield the heart!')}
      if(e.n>340){e.st=1;e.n=0;e.c=0}}
    else{const w=half?34:46;if(e.n<w){e.vx*=.85;e.vy*=.85;e.tell=1;if(e.n===w-1){const a=aimP(e),v=half?9.5:8;e.vx=Math.cos(a)*v;e.vy=Math.sin(a)*v;sfx('swing')}}else if(e.n>w+34){e.n=0;if(++e.c>=(half?3:2)){e.st=0;e.n=0}}}
    e.x+=e.vx;e.y+=e.vy;contact(e);
  },
  vesper(e){
    const px=P.x+10,py=P.y+20,half=e.hp<e.max*.5;if(half&&e.phase===1){e.phase=2;sfx('roar');shake=14;banner('"It is so dark, Father."')}
    for(const o of[-60,0,60])addLight(e.x+30+o,e.y+34,1,.84,1.1);e.boxes=[{x:e.x+10,y:e.y+4,w:40,h:76}];
    if(P.dead||!isNight())return leave(e);
    e.face=px>e.x+30?1:-1;e.n++;e.tell=0;
    if(e.st===0){steer(e,px+Math.sin(e.n*.025)*230,py-200+Math.sin(e.n*.06)*30,.22,half?6:5);
      if(e.n%(half?42:60)===0){const a=aimP(e),c=half?2:1;for(let i=-c;i<=c;i++)shoot('dust',e.x+30,e.y+40,a+i*.26,4.4,15,{foe:1,ghost:1,life:170});sfx('magic')}
      if(half&&e.n%170===60&&ents.length<5)for(const s of[-1,1])addMob('gloam',e.x+30+s*50,e.y+40);
      if(e.n>230){e.st=1;e.n=0;e.c=0}}
    else if(e.st===1){const w=half?26:36;if(e.n<w){e.vx*=.88;e.vy*=.88;e.tell=1;if(e.n===w-1){const a=aimP(e),v=half?11.5:9.5;e.vx=Math.cos(a)*v;e.vy=Math.sin(a)*v;sfx('swing');e.dash=1}}
      else if(e.n>w+38){e.n=0;e.dash=0;if(++e.c>=3){e.st=half?2:3}}}
    else if(e.st===2){steer(e,px,py-230,.3,5);e.tell=1;if(e.n>50&&e.n%11===0){for(let i=0;i<3;i++)shoot('dust',e.x+30,e.y+40,e.n*.06+i*TAU/3,3.6,14,{foe:1,ghost:1,life:200});sfx('magic',.4)}if(e.n>170){e.st=3;e.n=0}}
    else{e.vx*=.93;e.vy=e.vy*.93+Math.sin(e.n*.1)*.06;if(e.n===1)e.vy=1;if(e.n>(half?55:85)){e.st=0;e.n=0}}
    e.x+=e.vx;e.y+=e.vy;contact(e);
  },
  wyrm(e){
    const px=P.x+10,py=P.y+20,half=e.hp<e.max*.5;if(half&&e.phase===1){e.phase=2;sfx('roar');shake=18;banner('The forge roars')}
    e.n++;const cx=e.x+22,cy=e.y+22,inS=solid(cx/TS|0,cy/TS|0)||cy/TS>396;
    if(P.dead||P.y/TS<250){e.vy+=.2;e.left=(e.left||0)+1;if(e.left>160){e.gone=1;log('Cindermaw sinks back into the fire.')}}
    else{const v=half?10:8;if(inS){steer(e,px,py-(e.n%300<150?60:0),.26,v);if(tick%5===0)sfx('rumble',.35)}else{if(cy-py>110)steer(e,px,py-30,.3,v+1);else{e.vy+=.12;steer(e,px,e.y+22,.07,v+2)}
        if(e.n%(half?34:55)===0&&Math.hypot(px-cx,py-cy)>90){const a=aimP(e);for(let i=-1;i<=1;i++)if(i===0||half)shoot('fire',cx,cy,a+i*.25,6,28,{foe:1,ghost:1,life:130});sfx('magic')}}}
    if(inS!==e.inS){e.inS=inS;burst(cx,cy,'#57474b',18,5);burst(cx,cy,'#ff7f24',10,4,1);if(Math.hypot(px-cx,py-cy)<600)shake=Math.max(shake,7)}
    e.x+=e.vx;e.y=Math.min(e.y+e.vy,(WH-4)*TS);e.ang=Math.atan2(e.vy,e.vx);
    let qx=e.x+22,qy=e.y+22,gap=38;e.boxes=[{x:e.x,y:e.y,w:44,h:44,dmg:e.dmg,weak:1.25}];addLight(qx,qy,1,.85,.7);
    e.seg.forEach((s,i)=>{s.ox=s.x;s.oy=s.y;const a=Math.atan2(qy-s.y,qx-s.x);s.a=a;s.x=qx-Math.cos(a)*gap;s.y=qy-Math.sin(a)*gap;qx=s.x;qy=s.y;gap=34;e.boxes.push({x:s.x-17,y:s.y-17,w:34,h:34,dmg:27,weak:.75});addLight(s.x,s.y,.85,.66,.52)});
    contact(e);
  },
  king(e){
    const px=P.x+10,py=P.y+20,f=e.hp/e.max,ph=f<.3?3:f<.62?2:1;if(ph>e.phase){e.phase=ph;sfx('roar');shake=20;banner(ph===2?'"You have her light. I can see it."':'"I only wanted ONE MORE MORNING."')}
    gloom=lerp(gloom,ph===3?.75:ph===2?.3:0,.01);addLight(e.x+40,e.y+40,1,1,1.1);
    if(P.dead||!isNight()){e.hands.forEach(h=>{h.ox=h.x;h.oy=h.y;h.y-=6});e.boxes=[];return leave(e)}
    e.n++;e.face=px>e.x+40?1:-1;steer(e,px+Math.sin(e.n*.012)*150,py-210+Math.sin(e.n*.04)*18,.12,ph===3?5:3.6);e.vx*=.985;e.vy*=.985;e.x+=e.vx;e.y+=e.vy;
    if(e.n%(ph===3?120:170)===80){for(let i=0;i<ph+1;i++)shoot('soul',e.x+40,e.y+50,-Math.PI/2+(i-ph/2)*.7,4.1,32,{foe:1,ghost:1,home:.075,life:230});sfx('magic')}
    if(ph>1&&e.n%(ph===3?190:260)===0){for(let i=-2;i<=2;i++)beams.push({x:px+i*(ph===3?105:135)+P.vx*20,t:0});sfx('charge')}
    if(ph===3&&e.n%150===20){const o=Math.random()*TAU;for(let i=0;i<12;i++)shoot('orb',e.x+40,e.y+50,o+i*TAU/12,3.5,32,{foe:1,ghost:1,life:200});sfx('roar',.4)}
    e.boxes=[{x:e.x+8,y:e.y,w:64,h:100}];
    for(const h of e.hands){h.ox=h.x;h.oy=h.y;h.t++;addLight(h.x,h.y,.8,.85,1);const rest=ph===3?55:ph===2?80:110;
      if(h.st===0){h.x+=(e.x+40+h.s*105-h.x)*.1;h.y+=(e.y+70+Math.sin(tick*.06+h.s)*12-h.y)*.1;if(h.t>rest){h.st=1;h.t=0}}
      else if(h.st===1){h.x+=(px+P.vx*10-h.x)*.16;h.y+=(py-165-h.y)*.16;if(h.t>38){h.st=2;h.t=0;h.vy=3}}
      else if(h.st===2){h.vy=Math.min(h.vy+1.5,17);h.y+=h.vy;const gx=h.x/TS|0,gy=(h.y+26)/TS|0;if((solid(gx,gy)&&h.y>py-26)||h.t>46){h.st=3;h.t=0;shake=Math.max(shake,11);sfx('slam');burst(h.x,h.y+24,'#b9b2cc',18,5);if(solid(gx,gy))for(const s of[-1,1])shoot('wave',h.x,gy*TS-8,s>0?0:Math.PI,5.4,34,{foe:1,life:42,r:9})}}
      else if(h.t>(ph===3?24:42)){h.st=0;h.t=0}
      e.boxes.push({x:h.x-20,y:h.y-24,w:40,h:50,dmg:h.st===2?e.dmg+8:24,weak:.6})}
    contact(e);
  }
};
function updBeams(){for(let i=beams.length-1;i>=0;i--){const b=beams[i];b.t++;if(b.t===48){sfx(b.z?'bolt':'beam');if(b.z){let y=Math.floor(P.y/TS)-2,k=0;const x=Math.floor(b.x/TS);while(k<14&&!solid(x,y)){y++;k++}if(k<14){burst(b.x,y*TS-4,'#8fc4ff',14,5,1);if(b.run)for(const s of[-1,1])shoot('jolt',b.x,y*TS-8,s>0?0:Math.PI,4.4,24,{foe:1,life:30,r:8})}}shake=Math.max(shake,8)}if(b.t>48&&b.t<66){if(!P.dead&&Math.abs(P.x+10-b.x)<24)hurt(b.d||38,b.x);addLight(b.x,P.y,1,1,.9)}if(b.t>70)beams.splice(i,1)}}
function bossDown(e){
  e.dead=1;e.gone=1;ents=ents.filter(q=>q!==e);boss=null;beams=[];gloom=0;for(const p of projs)if(p.foe)p.spent=1;const x=clamp(e.x+e.w/2,40,WW*TS-40);let y=e.y+e.h/2;if(solid(x/TS|0,y/TS|0)||e.k==='wyrm')y=P.y;const X=['wyrm','gloamheart','volt','auric'].includes(e.k)?P.x+10:x;if(e.k==='gloamheart')y=P.y;if(e.k==='bell'&&!F.bell){openCrypt();log('The gate in the gatehouse grinds open.')}if(e.k==='wyrm'&&!F.hard)startHard();if(e.k==='volt'){y=P.y;if(!W.arena){genArena();setTimeout(()=>log('The storm chests unseal. A rising wind now waits beside the altar.'),2500)}}if(e.k==='auric')y=P.y;if(e.k==='vesper'&&!F.vesper)log('Far away, at the edge of the world, a bell tolls once. (See the blue mark on your map.)');
  shake=30;sfx('bossdie');for(let i=0;i<5;i++)burst(x+(Math.random()-.5)*80,e.y+e.h/2+(Math.random()-.5)*80,['#ffd257','#ffffff','#ff8a3d'][i%3],28,7,1);
  const first=!F[e.k];F[e.k]=1;const g={volt:[['stormcore',34],['greatpot',6],['emberbar',10]],auric:[['oathkeeper',1],['greatpot',8],['stormcore',12]],bell:[['bellcharm',1],['goldkey',3],['greatpot',4],['goldbar',12]],gloamheart:[['heartwood',55],['locket',1],['healpot',5],['goldbar',8]],vesper:[['mothstaff',1],['wings',1],['shard1',1],['healpot',5],['goldore',18]],wyrm:[['cinderstaff',1],['charm',1],['shard2',1],['greatpot',5],['emberore',15]],king:[['kingsword',1],['crown',1],['shard3',1],['greatpot',8]]}[e.k];
  for(const[id,n]of g)if(!id.startsWith('shard')||first||(!count(id)&&!F.ending&&!F.made.sigil)){if(!id.startsWith('shard')||give(id,n))drop(id,n,X,y,undefined,roll(id));else log('You hold the '+I[id].n+'.')}
  P.coins+={volt:700,auric:1500,bell:240,gloamheart:180,vesper:120,wyrm:260,king:500}[e.k];gainXp({volt:1600,auric:2600,bell:560,gloamheart:420,vesper:260,wyrm:620,king:1300}[e.k]);banner(BNAME[e.k].split(',')[0]+(e.k==='wyrm'?' is slain':' is at rest'));log(BOSSLINES[e.k][1]);setTimeout(saveGame,1500);
}

const KEYLOOT={auric:['oathkeeper'],bell:['bellcharm'],gloamheart:['locket'],vesper:['mothstaff','wings','shard1'],wyrm:['cinderstaff','charm','shard2'],king:['kingsword','crown','shard3']};
function owedLoot(){
  F.paid=F.paid||{};const all=[inv,equip,...Object.values(W.chests)],own=id=>all.some(a=>a&&a.some(s=>s&&s.id===id)),got=[];
  for(const k in KEYLOOT)if(F[k]&&!F.paid[k]){F.paid[k]=1;for(const id of KEYLOOT[k]){if(own(id)||(id.startsWith('shard')&&(F.made.sigil||F.ending)))continue;if(give(id,1))drop(id,1,P.x+10,P.y);got.push(I[id].n)}}
  if(F.hard&&!own('feather')){if(give('feather',1))drop('feather',1,P.x+10,P.y);got.push(I.feather.n)}
  if(F.made.sigil&&!own('sigil')){if(give('sigil',1))drop('sigil',1,P.x+10,P.y);got.push(I.sigil.n)}
  if(got.length)log('Your boss rewards were returned: '+got.join(', ')+'.');
}

const BOSSPOW={gloamheart:1.04,bell:.87,wyrm:.97,volt:1.08,auric:1.6,king:1.12};
function hurt(d,fromX){
  if(P.inv>0||P.dead)return false;if(boss)d*=BOSSPOW[boss.k]||1;d=Math.max(1,Math.round(d*(.9+Math.random()*.2)-S.def/2));P.hp-=d;P.inv=42;P.regenT=300;shake=Math.max(shake,5);sfx('ouch');text(P.x+10,P.y-6,d,'#ff5a50',1);hurtFlash=1;
  if(S.bell)P.shock=1;
  if(fromX!==null&&!S.nokb){P.vx=(P.x+10<fromX?-1:1)*4;P.vy=Math.min(P.vy,-3.2)}burst(P.x+10,P.y+20,'#c4243a',8);ui.stats=1;if(P.hp<=0)die();return true;
}
let hurtFlash=0;
function die(){P.hp=0;P.dead=240;P.hook=null;const l=Math.floor(P.coins*.2);P.coins-=l;banner('The spark gutters');log(l?`You dropped ${money(l)}. You wake again soon.`:'You wake again soon.');burst(P.x+10,P.y+20,'#ff8427',50,6,1);sfx('bossdie')}
function updPlayer(){
  P.ox=P.x;P.oy=P.y;if(P.vis)P.vis=P.vis<1?0:P.vis*.7;
  if(P.dead){if(--P.dead===0){P.hp=S.hp;P.mp=S.mp;P.inv=120;placePlayer();ui.stats=1}return}
  if(P.shock){P.shock=0;sfx('toll',.7);burst(P.x+10,P.y+20,'#ffe9a8',30,6,1);for(const e of ents)if(!e.calm&&!e.dead&&touch(e,P.x-120,P.y-100,260,240))damage(e,45,Math.sign(e.x-P.x)*6)}
  if(get((P.x+10)/TS|0,(P.y+38)/TS|0)===SPIKE)hurt(34,null);
  if(P.inv>0)P.inv--;if(P.potCd>0)P.potCd--;if(P.manaT>0)P.manaT--;
  const liq=liquidAt(P.x+10,P.y+26)||liquidAt(P.x+10,P.y+40),L=keys.KeyA||keys.ArrowLeft,Rr=keys.KeyD||keys.ArrowRight,dn=keys.KeyS||keys.ArrowDown,up=keys.Space||keys.KeyW||keys.ArrowUp;
  const ac=P.ground?.28:.2,mx=S.speed*(liq?.65:1),dir=(Rr?1:0)-(L?1:0);
  if(dir){P.vx=Math.abs(P.vx)>mx&&Math.sign(P.vx)===dir?P.vx*.96:clamp(P.vx+dir*ac*(Math.sign(P.vx)===-dir?2:1),-mx,mx);if(P.use<=0)P.face=dir}else{P.vx*=P.ground?.78:.95;if(Math.abs(P.vx)<.1)P.vx=0}
  const press=up&&!P.upWas;P.upWas=up;if(P.ground){P.coy=7;P.fly=S.fly}else if(P.coy>0)P.coy--;if(press)P.buf=7;else if(P.buf>0)P.buf--;
  let g=.4;
  if(P.hook){const h=P.hook;if(!h.on){h.x+=h.vx;h.y+=h.vy;h.t++;const t=get(h.x/TS|0,h.y/TS|0);if(SOLID[t]||t===PLAT){h.on=1;sfx('tink')}else if(h.t>26)P.hook=null}
    else{const dx=h.x-P.x-10,dy=h.y-P.y-20,d=Math.hypot(dx,dy);if(d>20){P.vx=dx/d*Math.min(10,d*.3);P.vy=dy/d*Math.min(10,d*.3)}else{P.vx=0;P.vy=0}g=0;P.fallY=P.y;if(press){P.hook=null;P.vy=-6;P.jt=8;P.buf=0}}}
  if(P.buf>0&&P.coy>0&&!P.hook){P.buf=0;P.coy=0;P.jt=11;P.hitY=false;P.vy=-5.9;sfx('jump',.4)}
  else if(press&&S.dj&&P.dj&&!P.ground&&!P.hook&&!liq){P.dj=0;P.buf=0;P.jt=8;P.hitY=false;P.vy=-5.9;P.fallY=P.y;sfx('jump',.5);burst(P.x+10,P.y+42,'#bff6ff',12,2,1)}
  if(P.ground)P.dj=1;
  if(P.jt>0){if(up&&!P.hitY){P.vy=-5.9;P.jt--}else P.jt=0}
  else if(up&&liq){P.vy=Math.max(P.vy-.55,-3.6)}
  else if(up&&!P.ground&&P.fly>0&&S.fly&&!P.hook){P.fly--;P.vy=Math.max(P.vy-.75,-5.6);P.flap=1;if(tick%4===0)part(P.x+10-P.face*8,P.y+22,-P.face,1,'#c5a8e6',24,2,0,1)}
  else P.flap=0;
  P.vy=Math.min(P.vy+g,liq?(dn?4:2.4):S.fly&&up&&P.vy>0?2.5:10);
  if(liq||P.vy<0||S.fly)P.fallY=P.y;
  const wasG=P.ground;move(P,dn);
  P.x=clamp(P.x,TS*2,WW*TS-TS*3);
  if(P.ground&&!wasG){const f=(P.y-P.fallY)/TS;if(f>20&&!S.nofall)hurt((f-20)*6+S.def/2,null);else if(f>4)sfx('thud',.3)}if(P.ground)P.fallY=P.y;
  if(liq===2&&!S.lava)hurt(38,null);
  if(P.air===undefined)P.air=600;if(liquidAt(P.x+10,P.y+8)===1){if(P.air>0)P.air--;else if(tick%12===0){P.hp-=3;ui.stats=1;P.regenT=200;if(P.hp<=0)return die()}}else P.air=Math.min(600,P.air+8);
  P.walk=(P.walk||0)+Math.abs(P.vx)*.055;
  if(P.regenT>0)P.regenT--;if(tick%(P.regenT>0?(S.regen?40:90):(S.regen?10:22))===0&&P.hp<S.hp){P.hp++;ui.stats=1}
  if(!(P.manaT>(S.mreg?30:0))&&tick%(S.mreg?3:7)===0&&P.mp<S.mp){P.mp++;ui.stats=1}
  if(P.use>0)P.use--;if((mouse.l||mouse.tap)&&!mouse.ui&&P.use<=0){mouse.tap=false;useItem()}
  if(P.use>0&&P.anim===1){const it=P.useIt;if(it&&it.dmg){const r=(it.reach||46),q=1-P.use/P.useMax;if(q>.1){const bx=P.face>0?P.x+4:P.x+16-r,by=P.y-26;for(const e of ents)if(!P.hits.has(e)){const b=touch(e,bx,by,r,74);if(b){P.hits.add(e);damage(e,it.dmg*S.phys*(b.weak||1),P.face*(it.kb||3))}}
      const ty=(P.y+20)/TS|0;if(it.t==='sword')for(let k=1;k<4;k++)for(let j=-1;j<2;j++){const a=((P.x+10)/TS|0)+P.face*k;if([PLANT,POT,ORB].includes(get(a,ty+j)))breakTile(a,ty+j)}}}}
  const s=inv[sel];if(s&&I[s.id].light)addLight(P.x+10+P.face*14,P.y+12,1,.78,.48);else addLight(P.x+10,P.y+18,...(F.ending==='carry'?[.9,.65,.35]:[.34,.25,.16]));
  if(mining&&tick-mining.k>50)mining=null;
}
function throwHook(){if(!S.hook)return log('You need a Rootline Hook in an accessory slot.');if(P.dead)return;const x=P.x+10,y=P.y+18,a=Math.atan2(mouse.wy-y,mouse.wx-x);P.hook={x,y,vx:Math.cos(a)*14,vy:Math.sin(a)*14,t:0};sfx('bow')}
function updDrops(){
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.ox=d.x;d.oy=d.y;d.t++;if(d.wait>0)d.wait--;const dx=P.x+10-d.x-8,dy=P.y+20-d.y-8,q=Math.hypot(dx,dy);
    if(!P.dead&&!d.wait&&q<90&&!d.full){d.vx+=dx/q*.8;d.vy+=dy/q*.8;const v=Math.hypot(d.vx,d.vy);if(v>7){d.vx*=7/v;d.vy*=7/v}d.x+=d.vx;d.y+=d.vy;
      if(q<24){const left=give(d.id,d.n,d.p);if(left<d.n){text(P.x+10,P.y-10,`${I[d.id].n}${d.n-left>1?' ('+(d.n-left)+')':''}`,'#ffffff');sfx('pick')}d.n=left;if(left)d.full=120;else{drops.splice(i,1);continue}}}
    else{if(d.full)d.full--;d.vy=Math.min(d.vy+.25,liquidAt(d.x+8,d.y+8)===1?1.2:8);if(d.ground)d.vx*=.85;move(d)}
    if(d.t>60*300||(d.id==='star'&&!isNight())||(liquidAt(d.x+8,d.y+8)===2&&!/shard|ember|wings|staff|charm/.test(d.id)))drops.splice(i,1)}
}
function updParts(){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;if(--p.life<=0){parts[i]=parts[parts.length-1];parts.pop()}}for(let i=texts.length-1;i>=0;i--){const t=texts[i];t.t++;t.y-=Math.max(.1,1.4-t.t*.03);if(t.t>60)texts.splice(i,1)}}

function interact(wx,wy,near){
  if(P.dead)return false;const pcx=P.x+10,pcy=P.y+20;
  for(const n of npcs){const d=Math.hypot(n.x+10-pcx,n.y+20-pcy);if(d<120&&(near||over(n,wx-10,wy-10,20,20))){talkTo(n);return true}}
  const use=(x,y)=>{const t=get(x,y),k=y*WW+x;if(!reach(x,y))return false;
    if(t===CHEST){W.chests[k]=W.chests[k]||Array(20).fill(null);openChest(k);return true}
    if(t===TABLET){readTablet(W.tablets[k]);return true}
    if(t===SHRINE){touchShrine();return true}
    if(t===BELLT){ringBell();return true}
    if(t===SALTAR){stormAltar();return true}
    if(t===OATH){oathStone();return true}
    if(t===GUST){rideWind(x);return true}
    if(t===SKYCHEST){if(!F.volt){log('Lightning crawls over the lid. The Storm-Father guards this.');sfx('tink');return true}setT(x,y,CHEST);sfx('level');burst(x*TS+8,y*TS,'#8fc4ff',24,4,1);openChest(k);return true}
    if(t===LCHEST){if(!count('goldkey')){log('Locked. Golden Keys drop from the dead in the crypts.');sfx('tink');return true}take('goldkey',1);setT(x,y,CHEST);sfx('level');burst(x*TS+8,y*TS,'#ffe27a',24,4,1);openChest(k);return true}
    if(t===BED){P.spawn=[x,y];sfx('level');if(isNight()&&!boss&&!ents.some(e=>!e.calm&&Math.hypot(e.x-P.x,e.y-P.y)<500)){time=.99;banner('Morning')}log('You will wake here from now on.');return true}
    return false};
  if(!near){const x=Math.floor(wx/TS),y=Math.floor(wy/TS);for(const[a,b]of[[0,0],[0,1],[-1,0],[1,0],[-1,1],[1,1],[0,2],[0,3]])if(use(x+a,y+b))return true;return false}
  const x=pcx/TS|0,y=pcy/TS|0;let best=null,bd=99;for(let j=-3;j<4;j++)for(let i=-4;i<5;i++)if([CHEST,TABLET,SHRINE,BED,LCHEST,BELLT,...FIXED].includes(get(x+i,y+j))&&i*i+j*j<bd){bd=i*i+j*j;best=[x+i,y+j]}return best?use(...best):false;
}

function nature(){
  for(let q=0;q<3;q++){const x=(P.x/TS|0)+(Math.random()*240|0)-120;if(x<5||x>WW-5)continue;let y=40;while(y<WH&&!solid(x,y))y++;const g=get(x,y);
    if(get(x,y-1)===SAPLING){if(Math.random()<.12){T[(y-1)*WW+x]=AIR;if(!growTree(x,y-1,6+(Math.random()*7|0)))T[(y-1)*WW+x]=SAPLING;for(let k=1;k<14;k++)touched(x,y-k)}continue}
    if(g===DIRT&&!WL[(y-1)*WW+x]&&!LQ[(y-1)*WW+x]&&Math.random()<.3&&[[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]].some(([a,b])=>[GRASS,GGRASS].includes(get(x+a,y+b))))setT(x,y,biome(x)==='gloam'?GGRASS:GRASS);
    else if((g===GRASS||g===SNOW||g===GGRASS)&&Math.abs(x*TS-P.x)>view.w/2+200&&Math.abs(x-MIDX)>24&&Math.random()<.012&&!WL[(y-1)*WW+x]&&![-3,-2,-1,1,2,3].some(a=>[0,-1,-2,-3,1,2].some(b=>TD[get(x+a,y+b-1)].tree))){if(growTree(x,y-1,6+(Math.random()*7|0)))for(let k=1;k<14;k++)touched(x,y-k)}}
}
