'use strict';

const TS=16,WW=1400,WH=420,MIDX=WW>>1;
const T=new Uint8Array(WW*WH),WL=new Uint8Array(WW*WH),LQ=new Uint8Array(WW*WH),LT=new Uint8Array(WW*WH),SEEN=new Uint8Array(WW*WH);
const AIR=0,DIRT=1,GRASS=2,STONE=3,PLANK=4,TRUNKT=5,TOPT=6,SAND=7,COPPER=8,IRON=9,GOLDT=10,EMBER=11,TORCH=12,BENCH=13,FURN=14,ANVIL=15,PLAT=16,SNOW=17,ICE=18,ASH=19,BRICK=20,GLOWCAP=21,PLANT=22,CHEST=23,TABLET=24,CRYSTAL=25,MOSS=26,CACTUS=27,DOOR=28,BED=29,SHRINE=30,POT=31,SAPLING=32,GGRASS=33,EBON=34,CLOUDT=35,ORB=36,DBRICK=37,SPIKE=38,LCHEST=39,GATE=40,BELLT=41,BANNER=42,MARBLE=43,SKYCHEST=44,SALTAR=45,GUST=46,OATH=47,FIXED=[SKYCHEST,SALTAR,GUST,OATH];

const TD=[];
const dt=(i,o)=>TD[i]=o;
dt(AIR,{n:'Air'});
dt(DIRT,{n:'Dirt',s:1,hp:30,drop:'dirt',sheet:['dirt'],col:'#8f6445'});
dt(GRASS,{n:'Grass',s:1,hp:30,drop:'dirt',sheet:['dirt',0,'grass'],col:'#2dbb4e'});
dt(STONE,{n:'Stone',s:1,hp:60,drop:'stone',sheet:['stone'],col:'#74777f'});
dt(PLANK,{n:'Wood',s:1,hp:40,drop:'wood',sheet:['wood'],col:'#b98653'});
dt(TRUNKT,{n:'Tree',hp:150,tree:1,col:'#69452b'});dt(TOPT,{n:'Tree',hp:150,tree:1,col:'#1a9140'});
dt(SAND,{n:'Sand',s:1,hp:26,drop:'sand',sheet:['sand'],col:'#e0c274'});
dt(COPPER,{n:'Copper Ore',s:1,hp:75,pow:1,drop:'copperore',sheet:['stone','copper'],col:'#dc7f43'});
dt(IRON,{n:'Iron Ore',s:1,hp:95,pow:1,drop:'ironore',sheet:['stone','iron'],col:'#d8c9be'});
dt(GOLDT,{n:'Gold Ore',s:1,hp:120,pow:2,drop:'goldore',sheet:['stone','gold'],col:'#f3c93a'});
dt(EMBER,{n:'Emberite',s:1,hp:170,pow:3,drop:'emberore',sheet:['ash','ember'],col:'#ff5a1c',light:[.5,.2,.05]});
dt(TORCH,{n:'Torch',hp:1,drop:'torch',col:'#ffd257',light:[1.05,.82,.5]});
dt(BENCH,{n:'Workbench',hp:30,drop:'bench',floor:1,col:'#b98653',spr:'bench'});
dt(FURN,{n:'Furnace',hp:30,drop:'furnace',floor:1,col:'#ff7f24',spr:'furn',light:[.8,.45,.2]});
dt(ANVIL,{n:'Anvil',hp:30,drop:'anvil',floor:1,col:'#a1a9c2',spr:'anvil'});
dt(PLAT,{n:'Platform',hp:15,drop:'platform',col:'#9c6c40'});
dt(SNOW,{n:'Snow',s:1,hp:26,drop:'snow',sheet:['snow'],col:'#e0ecf8'});
dt(ICE,{n:'Ice',s:1,hp:45,drop:'ice',sheet:['ice'],col:'#a2d0f6'});
dt(ASH,{n:'Ash',s:1,hp:35,drop:'ash',sheet:['ash'],col:'#4d3c42'});
dt(BRICK,{n:'Royal Brick',s:1,hp:130,pow:2,drop:'brick',sheet:['brick'],col:'#6c63a4'});
dt(GLOWCAP,{n:'Glowcap',hp:1,drop:'glowcap',floor:1,col:'#25c6bd',spr:'glowcap',light:[.1,.55,.5]});
dt(PLANT,{n:'Plant',hp:1,floor:1,soft:1,col:'#2dbb4e'});
dt(CHEST,{n:'Chest',hp:40,drop:'chest',floor:1,col:'#f3c93a',spr:'chest'});
dt(TABLET,{n:'Story tablet',hp:1e9,floor:1,col:'#58e6ff',spr:'tablet',light:[.1,.4,.5]});
dt(CRYSTAL,{n:'Life Crystal',hp:90,drop:'crystal',floor:1,col:'#ff8a3d',spr:'crystal',light:[.7,.35,.12]});
dt(MOSS,{n:'Glowmoss',s:1,hp:60,drop:'stone',sheet:['stone',0,'moss'],col:'#25c6bd',light:[.04,.3,.28]});
dt(CACTUS,{n:'Cactus',hp:60,drop:'wood',floor:1,col:'#3f9148'});
dt(DOOR,{n:'Door',hp:30,drop:'door',col:'#7c5230'});
dt(BED,{n:'Bedroll',hp:30,drop:'bed',floor:1,col:'#b83a34',spr:'bed'});
dt(SHRINE,{n:'The Dawnheart',hp:1e9,floor:1,col:'#ffb52e',light:[.35,.18,.08]});
dt(GGRASS,{n:'Gloam Grass',s:1,hp:30,drop:'dirt',sheet:['dirt',0,'gloam'],col:'#9457c9'});
dt(EBON,{n:'Gloamstone',s:1,hp:80,drop:'stone',sheet:['ebon'],col:'#5a4b7c'});
dt(CLOUDT,{n:'Cloud',s:1,hp:20,drop:'cloud',sheet:['cloud'],col:'#f1f6ff',light:[.6,.64,.74]});
dt(ORB,{n:'Gloam Heart',hp:60,floor:1,col:'#b56cf0',spr:'orb',light:[.5,.2,.75]});
dt(DBRICK,{n:'Crypt Brick',s:1,hp:190,pow:3,drop:'dbrick',sheet:['dbrick'],col:'#3a5a9e'});
dt(SPIKE,{n:'Spikes',hp:80,pow:3,floor:1,col:'#a1a9c2',spr:'spike'});
dt(LCHEST,{n:'Locked Chest',hp:1e9,floor:1,col:'#ffe27a',spr:'lchest',light:[.2,.16,.06]});
dt(GATE,{n:'Sealed Gate',s:1,hp:1e9,pow:9,sheet:['gate'],col:'#b08a3c',light:[.25,.18,.06]});
dt(BELLT,{n:'The Crypt Bell',hp:1e9,floor:1,col:'#f0cf86',spr:'bellobj',light:[.3,.24,.12]});
dt(BANNER,{n:'Royal Banner',hp:20,col:'#8c2450',light:[.5,.62,1]});
dt(MARBLE,{n:'Sky Marble',s:1,hp:170,pow:3,drop:'marble',sheet:['marble'],col:'#e4e8f4'});
dt(SKYCHEST,{n:'Storm Chest',hp:1e9,pow:9,floor:1,col:'#ffe27a',spr:'skychest',light:[.5,.6,.9]});
dt(SALTAR,{n:'Storm Altar',hp:1e9,pow:9,floor:1,col:'#fff08a',spr:'saltar',light:[.8,.75,.5]});
dt(GUST,{n:'Rising Wind',hp:1e9,pow:9,floor:1,col:'#bfe4ff',spr:'gust',light:[.5,.7,.9]});
dt(OATH,{n:'The Oathstone',hp:1e9,pow:9,floor:1,col:'#ffe27a',spr:'oath',light:[.9,.8,.5]});
dt(POT,{n:'Pot',hp:1,floor:1,col:'#b97c4c'});
dt(SAPLING,{n:'Sapling',hp:1,drop:'acorn',floor:1,col:'#2dbb4e',spr:'sapling'});
const SOLID=new Uint8Array(64);TD.forEach((d,i)=>{if(d.s)SOLID[i]=1});
const WALLS=[null,'dirt','stone','ash','snow','brick','wood','sand','dbrick','marble'],WALLCOL=['','#4a3428','#3a3c44','#271f24','#6a7c96','#2c2848','#5a3c24','#7d6638','#17223f','#6e7690'];
let SHEET=[],WSHEET=[],MERGE=null;
function buildSheets(){TD.forEach((d,i)=>{if(d.sheet)SHEET[i]=tileSheet(...d.sheet)});WSHEET=WALLS.map(w=>w&&wallSheet(w));MERGE=mergeSheet()}

const inW=(x,y)=>x>=0&&y>=0&&x<WW&&y<WH;
const get=(x,y)=>y<0?0:(x<0||x>=WW||y>=WH)?STONE:T[y*WW+x];
const solid=(x,y)=>SOLID[get(x,y)];
let W={};
const biome=x=>W.gloam&&x>=W.gloam[0]&&x<W.gloam[1]?'gloam':x>=W.snow[0]&&x<W.snow[1]?'snow':x>=W.desert[0]&&x<W.desert[1]?'desert':'forest';

function rngOf(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function genWorld(seed){
  const r=rngOf(seed),ri=(a,b)=>a+Math.floor(r()*(b-a+1)),s=ri(1,9999);
  T.fill(0);WL.fill(0);LQ.fill(0);LT.fill(0);SEEN.fill(0);
  const vn=(x,y,k)=>{const a=Math.floor(x),b=Math.floor(y);let f=x-a,g=y-b;f=f*f*(3-2*f);g=g*g*(3-2*g);const p=hash(a+k,b+s),q=hash(a+1+k,b+s),u=hash(a+k,b+1+s),v=hash(a+1+k,b+1+s);return p+(q-p)*f+(u-p)*g+(p-q-u+v)*f*g};
  const fb=(x,y,k)=>vn(x,y,k)*.65+vn(x*2.1,y*2.1,k+77)*.35;
  const flip=r()<.5,left=[ri(130,170),ri(370,430)],right=[ri(960,1010),ri(1220,1270)];
  const gl=r()<.5?[ri(478,500),ri(580,604)]:[ri(800,818),ri(912,932)];
  W={seed,snow:flip?left:right,desert:flip?right:left,gloam:gl,chests:{},tablets:{},surf:new Int16Array(WW)};
  const surf=W.surf;
  for(let x=0;x<WW;x++)surf[x]=Math.round(96+fb(x*.011,1,5)*52+vn(x*.06,3,9)*6);
  const mid=surf[MIDX];
  for(let x=MIDX-60;x<=MIDX+60;x++){const d=Math.abs(x-MIDX),t=clamp((d-26)/34,0,1);surf[x]=Math.round(lerp(mid,surf[x],t*t*(3-2*t)))}
  const set=(x,y,t)=>{if(inW(x,y))T[y*WW+x]=t};
  for(let x=0;x<WW;x++){const b=biome(x+Math.round(vn(x*.2,1,50)*6-3)),top=surf[x],dd=12+vn(x*.08,2,11)*12;
    for(let y=top;y<WH;y++){
      const d=y-top,i=y*WW+x,ashLine=346+vn(x*.05,9,31)*12;let t;
      if(y>ashLine)t=ASH;
      else if(d<dd)t=b==='snow'?SNOW:b==='desert'?SAND:DIRT;
      else{const n=fb(x*.07,y*.07,200);t=b==='snow'&&n>.56&&y<270?ICE:b==='desert'&&d<42?(n>.45?SAND:STONE):n>.66?DIRT:STONE}
      T[i]=t;
      if(d>1)WL[i]=y>ashLine?3:d<dd?(b==='snow'?4:b==='desert'?7:1):b==='desert'&&d<42?7:2;
    }}

  for(let x=0;x<WW;x++)for(let y=surf[x]+7;y<WH-6;y++){
    const d=y-surf[x],k=Math.min(1,d/90);
    const a=Math.abs(fb(x*.026,y*.042,300)-.5),b=fb(x*.04,y*.062,400);
    if(a<.016+.022*k||b>.73-.085*k)T[y*WW+x]=0;
    if(y>362&&y<402&&fb(x*.03,y*.07,500)>.45)T[y*WW+x]=0;
  }

  for(let n=0;n<18;n++){let x=ri(40,WW-40);if(Math.abs(x-MIDX)<45)continue;let y=surf[x]-2,a=Math.PI/2+(r()-.5);
    for(let k=0;k<ri(60,130);k++){const q=1.6+r()*1.6;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=q*q)set(x+i|0,y+j|0,0);a+=(r()-.5)*.7;a=clamp(a,.25,2.9);x+=Math.cos(a)*1.6;y+=Math.sin(a)*1.3}}

  for(let y=80;y<235;y++)for(let x=gl[0];x<gl[1];x++){const n=vn(y*.1,x*.1,71)*10;if(x>gl[0]+n&&x<gl[1]-n&&get(x,y)===STONE)set(x,y,EBON)}
  for(let n=0;n<3;n++){let x=gl[0]+18+n*((gl[1]-gl[0]-34)/2),y=surf[x|0]-3;const dp=ri(62,88);for(let k=0;k<dp;k++){const q=2.4+vn(k*.2,n,81)*1.8;for(let i=-5;i<=5;i++)if(Math.abs(i)<=q)set((x+i)|0,y+k,0);else if(get((x+i)|0,y+k)===DIRT&&k>8)set((x+i)|0,y+k,EBON);x+=(vn(k*.12,n+5,82)-.5)*1.4}
    const bx=x|0,by=y+dp;for(let j=-4;j<=1;j++)for(let i=-8;i<=8;i++)if((i/8)**2+(j/5)**2<=1)set(bx+i,by+j,0);for(let i=-9;i<=9;i++)for(let j=2;j<5;j++)set(bx+i,by+j,EBON);for(const i of[-4,0,4])set(bx+i,by+1,ORB)}

  const vein=(t,count,y0,y1,size)=>{for(let n=0;n<count;n++){let x=ri(5,WW-6),y=ri(y0,y1);for(let k=0;k<size;k++){const c=get(x,y);if(c&&inW(x,y)&&[DIRT,STONE,ASH,SAND,ICE,SNOW].includes(c)&&y>surf[x]+4)set(x,y,t);x+=ri(-1,1);y+=ri(-1,1)}}};
  vein(COPPER,420,105,320,16);vein(IRON,400,135,350,15);vein(GOLDT,300,215,385,14);vein(EMBER,230,352,412,15);

  for(let y=190;y<345;y++)for(let x=2;x<WW-2;x++)if(get(x,y)===STONE&&fb(x*.02,y*.03,600)>.6&&(!get(x,y-1)||!get(x,y+1)||!get(x-1,y)||!get(x+1,y)))set(x,y,MOSS);

  const rooms=[];
  for(let n=0;n<18;n++){
    const w=ri(13,21),h=ri(8,10),x=clamp(Math.floor(40+(WW-100)*((n*7%18)+r()*.7)/18),20,WW-50),y=n<7?[150,185,215,245,275,305,330][n]+ri(0,12):ri(160,335);
    rooms.push([x,y]);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const e=!i||!j||i===w-1||j===h-1,k=(y+j)*WW+x+i;T[k]=e?BRICK:0;WL[k]=r()<.06?0:5;if(WL[k]===0)WL[k]=2}
    for(const[a,d]of[[x,-1],[x+w-1,1]])for(let k=0;k<8;k++)for(let j=0;j<4;j++)set(a+d*k,y+h-5+j,0);
    set(x+3,y+3,TORCH);set(x+w-4,y+3,TORCH);
    if(n<7){set(x+(w>>1),y+h-2,TABLET);W.tablets[(y+h-2)*WW+x+(w>>1)]=n}
    putChest(x+(n%2?4:w-5),y+h-2,r,1+(y>240?1:0)+(y>310?1:0),n);
  }

  const pool=(x,y,rows,type)=>{while(y<WH-8&&!solid(x,y+1))y++;for(let k=0;k<rows;k++){let a=x,b=x;if(solid(x,y))return;while(!solid(a-1,y)&&x-a<40)a--;while(!solid(b+1,y)&&b-x<40)b++;if(b-a>36||x-a>=40)return;
    for(let i=a;i<=b;i++)if(!solid(i,y+1)&&LQ[(y+1)*WW+i]<64)return;for(let i=a;i<=b;i++){if(WL[y*WW+i]===5)return}for(let i=a;i<=b;i++){LQ[y*WW+i]=64;LT[y*WW+i]=type}y--}};
  for(let n=0;n<700;n++){const x=ri(10,WW-10),y=ri(130,340);if(!get(x,y)&&y>surf[x]+8)pool(x,y,ri(1,5),0)}

  for(let n=0;n<7;n++){const x=Math.floor(60+(WW-120)*(n+.2+r()*.6)/7),rad=ri(10,17);if(Math.abs(x-MIDX)<75)continue;let lv=0;for(let i=-rad;i<=rad;i++)lv=Math.max(lv,surf[clamp(x+i,0,WW-1)]);
    for(let i=-rad;i<=rad;i++){const dp=Math.round(Math.sqrt(1-(i/rad)**2)*8),X=x+i;for(let y=surf[X]-1;y<lv;y++)set(X,y,0),WL[y*WW+X]=0;for(let y=lv;y<lv+dp;y++){set(X,y,0);WL[y*WW+X]=0;LQ[y*WW+X]=64;LT[y*WW+X]=0}
      for(let y=lv+dp;y<lv+dp+4;y++)if(!get(X,y))set(X,y,DIRT);surf[X]=lv+dp}
    for(const X of[x-rad-1,x+rad+1])for(let y=lv;y<lv+10;y++)if(!get(X,y))set(X,y,DIRT)}
  for(let x=0;x<WW;x++)for(let y=397;y<WH;y++)if(!get(x,y)){LQ[y*WW+x]=64;LT[y*WW+x]=1}

  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if(y>WH-4&&!T[y*WW+x])T[y*WW+x]=ASH;

  for(let n=0;n<4;n++){const cx=Math.floor(110+n*390+r()*60),cy=ri(22,27),w=ri(17,23);if(Math.abs(cx-MIDX)<50)continue;
    for(let i=-w;i<=w;i++){const d=Math.sqrt(1-(i/w)**2),h=Math.round(d*6+vn(i*.3,n,91)*2);for(let j=0;j<=h;j++)set(cx+i,cy+j,j>h-3||Math.abs(i)>w-4?CLOUDT:DIRT);if(Math.abs(i)<w-3)set(cx+i,cy,GRASS)}
    for(let i=-5;i<=5;i++)for(let j=-7;j<=0;j++){const e=Math.abs(i)===5||j===-7||j===0;set(cx+i,cy+j,e&&!(Math.abs(i)===5&&j>-4&&j<0)?BRICK:j===0?BRICK:0);WL[(cy+j)*WW+cx+i]=5}
    set(cx-2,cy-4,TORCH);putChest(cx+2,cy-1,r,3,99);W.chests[(cy-1)*WW+cx+2][10]={id:n%2?'mirror':'shoe',n:1};growTree(cx-9,cy-1,7);growTree(cx+9,cy-1,8)}

  for(let x=0;x<WW;x++){let y=40;while(y<WH&&!solid(x,y))y++;surf[x]=y;if(get(x,y)===DIRT&&!LQ[(y-1)*WW+x])set(x,y,biome(x)==='gloam'?GGRASS:GRASS)}
  for(let x=1;x<WW-1;x++)for(let y=surf[x];y<surf[x]+9;y++)if(get(x,y)===DIRT&&(!solid(x-1,y)&&!WL[y*WW+x-1]||!solid(x+1,y)&&!WL[y*WW+x+1]))set(x,y,biome(x)==='gloam'?GGRASS:GRASS);
  let next=12;
  for(let x=6;x<WW-6;x++){const y=surf[x]-1,g=get(x,y+1);if(Math.abs(x-MIDX)<20||get(x,y)||LQ[y*WW+x])continue;
    if(x>=next&&(g===GRASS||g===SNOW||g===GGRASS)){growTree(x,y,ri(6,13));next=x+ri(4,9)}
    else if(x>=next&&g===SAND){const h=ri(2,5);for(let k=0;k<h;k++)set(x,y-k,CACTUS);next=x+ri(7,16)}
    else if(g===GRASS&&r()<.7)set(x,y,PLANT)}

  const floorSpot=(y0,y1)=>{for(let k=0;k<400;k++){const x=ri(10,WW-10),y=ri(y0,y1);if(!get(x,y)&&!get(x,y-1)&&solid(x,y+1)&&!LQ[y*WW+x]&&y>surf[x]+10)return[x,y]}return null};
  for(let n=0;n<55;n++){const p=floorSpot(165,375);if(p)set(p[0],p[1],CRYSTAL)}
  for(let n=0;n<34;n++){const p=floorSpot(125,385);if(p)putChest(p[0],p[1],r,p[1]>320?3:p[1]>225?2:1,99)}
  for(let y=150;y<345;y++)for(let x=3;x<WW-3;x++)if(!get(x,y)&&get(x,y+1)===MOSS&&!LQ[y*WW+x]&&r()<.4)set(x,y,GLOWCAP);
  for(let n=0;n<160;n++){const p=floorSpot(125,340);if(p)set(p[0],p[1],GLOWCAP)}
  for(let n=0;n<460;n++){const p=floorSpot(112,392);if(p)set(p[0],p[1],POT)}

  const sy=surf[MIDX];
  for(let x=MIDX-11;x<=MIDX+11;x++){set(x,sy,BRICK);set(x,sy+1,BRICK);for(let y=sy-14;y<sy;y++)set(x,y,0)}
  for(const[dx,h]of[[-9,7],[-5,4],[5,6],[9,7]])for(let k=1;k<=h;k++)set(MIDX+dx,sy-k,BRICK);
  for(let x=5;x<=10;x++)set(MIDX+x,sy-8,BRICK);for(const x of[-10,-9,-8])set(MIDX+x,sy-8,BRICK);
  set(MIDX,sy-1,SHRINE);set(MIDX-7,sy-1,TORCH);set(MIDX+7,sy-1,TORCH);
  W.shrineY=sy;W.spawn=[MIDX-3,sy-1];genDungeon(r);
}

const CRYPTLOOT=['tollblade','flail','psalter','crossbow','treads','bulwark','monocle','candle'];
function genDungeon(r){
  const ri=(a,b)=>a+Math.floor(r()*(b-a+1)),cw=26,ch=24,w=cw*3+2,put=(x,y,t)=>{if(inW(x,y)){const k=y*WW+x;T[k]=t;LQ[k]=0}};
  const built=x0=>{let n=0;for(let y=40;y<345;y++)for(let x=x0-12;x<x0+w+12;x++)if(inW(x,y)){const k=y*WW+x;if([PLANK,BENCH,FURN,ANVIL,BED,DOOR].includes(T[k])||WL[k]===6)n++}return n};
  const A=18,B=WW-18-w,na=built(A),nb=built(B),x0=na<nb?A:nb<na?B:r()<.5?A:B,sx=x0+1+cw+13;
  const ground=x=>{let y=40;while(y<WH-20&&!solid(x,y)&&!LQ[y*WW+x])y++;return y};
  const gy=clamp(ground(sx),70,165),top=gy+10,rows=Math.min(7,Math.floor((338-top)/ch)),h=rows*ch+2;
  const inside=(x,y)=>(x>=x0&&x<x0+w&&y>=top&&y<top+h)||(Math.abs(x-sx)<=24&&y>gy-16&&y<=top);

  const tabs=[],boxes=[];
  for(const k of Object.keys(W.tablets))if(inside(k%WW,k/WW|0)){tabs.push(W.tablets[k]);T[k]=AIR;delete W.tablets[k]}
  for(const k of Object.keys(W.chests))if(inside(k%WW,k/WW|0)){boxes.push(W.chests[k]);T[k]=AIR;delete W.chests[k]}

  for(let x=Math.max(3,sx-24);x<=Math.min(WW-4,sx+24);x++){const s=ground(x),t=clamp((Math.abs(x-sx)-14)/10,0,1),g=Math.round(lerp(gy,s,t));
    for(let y=Math.max(36,Math.min(s,g)-30);y<g;y++){put(x,y,AIR);WL[y*WW+x]=0}
    for(let y=g;y<=Math.max(s,g)+2;y++)if(!solid(x,y)||y===g)put(x,y,y===g?GRASS:DIRT);W.surf[x]=g}
  for(let y=top;y<top+h;y++)for(let x=x0;x<x0+w;x++){put(x,y,DBRICK);WL[y*WW+x]=8}
  const cx=c=>x0+1+c*cw+13,cy=q=>top+1+q*ch+11,rooms=[];
  const carve=(a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)put(x,y,AIR)};
  for(let q=0;q<rows;q++)for(let c=0;c<3;c++){const hw=ri(8,10);carve(cx(c)-hw,cy(q)-ri(4,6),cx(c)+hw,cy(q)+5);rooms.push([c,q])}

  const seen=new Set(['1,0']),path=[[1,0]],shaft=(x,a,b)=>{carve(x-2,a,x+2,b);for(let y=a;y<b-1;y+=5)for(let i=-2;i<=2;i++)put(x+i,y,PLAT)};
  const join=(c,q,C,Q)=>{if(q===Q)carve(Math.min(cx(c),cx(C)),cy(q)+1,Math.max(cx(c),cx(C)),cy(q)+5);else shaft(cx(c),cy(Math.min(q,Q))+6,cy(Math.max(q,Q))+5)};
  while(path.length){const[c,q]=path[path.length-1],o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[c+a,q+b]).filter(([a,b])=>a>=0&&a<3&&b>=0&&b<rows&&!seen.has(a+','+b));
    if(!o.length){path.pop();continue}const n=o[ri(0,o.length-1)];seen.add(n+'');join(c,q,...n);path.push(n)}
  for(let k=0;k<3;k++){const c=ri(0,1),q=ri(1,rows-1);join(c,q,c+1,q)}

  const order=rooms.filter(([c,q])=>!(c===1&&q===0));for(let i=order.length-1;i>0;i--){const j=ri(0,i);[order[i],order[j]]=[order[j],order[i]]}
  const floor=(x,y,t)=>{if(!get(x,y)&&get(x,y+1)===DBRICK){put(x,y,t);return true}return false};
  rooms.forEach(([c,q])=>{const X=cx(c),Y=cy(q);for(const s of[-5,5])put(X+s,Y-1,TORCH);if(!get(X-3,Y-3))put(X-3,Y-3,BANNER);if(!get(X+3,Y-3))put(X+3,Y-3,BANNER);
    if(r()<.45)for(const i of[3,4,5])floor(X+i,Y+5,SPIKE);else if(r()<.8)floor(X+4,Y+5,POT);if(r()<.6)floor(X+8,Y+5,POT);if(r()<.5)floor(X-4,Y+5,POT)});
  CRYPTLOOT.forEach((id,i)=>{const[c,q]=order[i%order.length],x=cx(c)+(i<order.length?-7:7),y=cy(q)+5;put(x,y+1,DBRICK);put(x,y,LCHEST);
    W.chests[y*WW+x]=Object.assign(Array(20).fill(null),[{id,n:1,p:CRYPTLOOT.indexOf(id)<4?ri(1,7):0},{id:'healpot',n:ri(2,5)},{id:'goldbar',n:ri(4,10)},{id:r()<.5?'arrow':'manapot',n:ri(5,30)}])});
  tabs.forEach((n,i)=>{const[c,q]=order[(i+8)%order.length],x=cx(c)-5,y=cy(q)+5;put(x,y+1,DBRICK);put(x,y,TABLET);W.tablets[y*WW+x]=n});
  boxes.forEach((b,i)=>{const[c,q]=order[(i+10)%order.length],x=cx(c)+7,y=cy(q)+5;put(x,y+1,DBRICK);put(x,y,CHEST);W.chests[y*WW+x]=b});

  for(let y=gy+2;y<top;y++)for(let x=sx-5;x<=sx+5;x++){put(x,y,DBRICK);WL[y*WW+x]=8}
  shaft(sx,gy+2,cy(0)+5);
  for(let y=gy-13;y<=gy+1;y++)for(let x=sx-12;x<=sx+12;x++){const a=Math.abs(x-sx),e=a>10||y<gy-11||y>=gy;WL[y*WW+x]=8;put(x,y,a<=2&&y>=gy?GATE:e&&!(a>10&&y>gy-5&&y<gy)?DBRICK:AIR)}
  for(let x=sx-12;x<=sx+12;x+=1)if((x-sx+12)%4<2){put(x,gy-14,DBRICK);put(x,gy-15,DBRICK)}
  for(const s of[-1,1]){put(sx+s*8,gy-5,TORCH);put(sx+s*5,gy-9,BANNER)}put(sx-6,gy-1,BELLT);
  W.dungeon={x:sx,y:gy,x0,top,w,h};
}

const SKYLOOT=['galeblade','stormbow','stormrod','stormwings','cloak','halo'];
function isle(cx,top,half,depth,floor){const put=(x,y,t)=>{if(inW(x,y)&&!T[y*WW+x])T[y*WW+x]=t};
  for(let i=-half;i<=half;i++){const h=Math.round(Math.sqrt(1-(i/(half+.5))**2)*depth+hash(cx+i,7)*1.6);for(let j=0;j<=h;j++)put(cx+i,top+j,j===0||(floor===MARBLE&&j===1&&Math.abs(i)<half-2)?floor:CLOUDT)}}
function columns(cx,top,half,gap){for(let c=-half;c<=half;c+=gap)for(let y=1;y<=11;y++)for(let i=y>9||y===1?-1:0;i<=(y>9||y===1?2:1);i++){const k=(top-y)*WW+cx+c+i;if(!T[k])WL[k]=9}}
function genSky(){
  const t=33,object=(x,y,o)=>{T[y*WW+x]=o};
  isle(225,t,9,4,CLOUDT);isle(264,30,11,5,CLOUDT);isle(330,t,42,8,MARBLE);isle(402,29,12,5,CLOUDT);isle(444,t,12,5,CLOUDT);
  for(const[x,y]of[[243,31],[280,32],[382,32],[423,31]])isle(x,y,3,1,CLOUDT);
  columns(330,t,35,14);object(225,t-1,GUST);object(330,t-1,SALTAR);
  const r=Math.random,spots=[[264,29],[402,28],[444,t-1],[300,t-1],[314,t-1],[362,t-1]];
  SKYLOOT.forEach((id,i)=>{const[x,y]=spots[i];object(x,y,SKYCHEST);W.chests[y*WW+x]=Object.assign(Array(20).fill(null),[{id,n:1,p:i<3?1+(r()*7|0):0},{id:'stormcore',n:4+(r()*5|0)},{id:'greatpot',n:2+(r()*3|0)},{id:'emberbar',n:4+(r()*6|0)}])});
  for(const x of[-40,-39,40,39])for(let y=1;y<3;y++)object(330+x,t-y,MARBLE);
  W.sky={land:[223,t-1],altar:[330,t-1]};chunks.clear();
}
function genArena(){
  const t=33,x=1110;isle(x,t,44,9,MARBLE);columns(x,t,36,12);for(const s of[-1,1])for(let i=41;i<44;i++)for(let y=1;y<=i-39;y++)T[(t-y)*WW+x+s*i]=MARBLE;
  T[(t-1)*WW+x]=OATH;T[(t-1)*WW+x-34]=GUST;if(W.sky)T[(W.sky.altar[1])*WW+W.sky.altar[0]+8]=GUST;
  W.arena={x,y:t};chunks.clear();
}
function openCrypt(){const d=W.dungeon;for(let x=d.x-2;x<=d.x+2;x++){setT(x,d.y,PLAT);setT(x,d.y+1,AIR)}}
const inCrypt=(x,y)=>W.dungeon&&inW(x,y)&&WL[y*WW+x]===8&&y>W.dungeon.y+1;
function putChest(x,y,r,tier,n){
  const o=[],ri=(a,b)=>a+Math.floor(r()*(b-a+1)),add=(id,a,b)=>o.push({id,n:ri(a,b||a)});
  if(!solid(x,y+1))T[(y+1)*WW+x]=STONE;T[y*WW+x]=CHEST;
  const special=['hook','boots','regen','sparkwand','mirror','regen','boots'];
  if(n<7)add(special[n],1);else if(r()<.3)add(special[ri(0,6)],1);
  add('torch',5,14);add('healpot',1,2+tier);add('arrow',15,40);
  if(tier===1)add(r()<.5?'copperbar':'ironbar',3,7);if(tier===2)add(r()<.5?'ironbar':'goldbar',4,9);if(tier===3)add('goldbar',6,12);
  if(r()<.5)add('platform',15,30);if(r()<.4)add('manapot',2,4);
  W.chests[y*WW+x]=Object.assign(Array(20).fill(null),o);
}
function growTree(x,y,h){for(let k=0;k<h;k++)if(get(x,y-k)!==AIR&&get(x,y-k)!==PLANT)return false;for(let k=0;k<h;k++)T[(y-k)*WW+x]=k===h-1?TOPT:TRUNKT;return true}

function setT(x,y,t){if(!inW(x,y))return;T[y*WW+x]=t;touched(x,y);loosen(x,y);loosen(x,y-1)}

let sands=[];
function loosen(x,y){if(get(x,y)!==SAND||solid(x,y+1)||get(x,y+1)===PLAT||y>=WH-2)return;T[y*WW+x]=AIR;sands.push({x,y:y*TS,vy:0});touched(x,y);loosen(x,y-1)}
function stepSand(){for(let i=sands.length-1;i>=0;i--){const s=sands[i];s.vy=Math.min(s.vy+.4,9);s.y+=s.vy;const b=Math.floor(s.y/TS)+1;if(solid(s.x,b)||get(s.x,b)===PLAT){sands.splice(i,1);let y=b-1;while(y>1&&solid(s.x,y))y--;const t=get(s.x,y);if(t===AIR||t===PLANT)setT(s.x,y,SAND);else drop('sand',1,s.x*TS+8,y*TS)}}}
function setWall(x,y,w){if(inW(x,y)){WL[y*WW+x]=w;touched(x,y)}}
function touched(x,y){for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const c=chunks.get(((y+j)>>4)*1000+((x+i)>>4));if(c)c.dirty=true}wake(x,y);paintMap(x,y,x,y)}

let lqA=[],lqIn=new Uint8Array(WW*WH);
function wake(x,y){for(const[a,b]of[[x,y],[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(inW(a,b)){const i=b*WW+a;if(LQ[i]&&!lqIn[i]){lqIn[i]=1;lqA.push(i)}}}
function flow(i,j,amt){
  if(LQ[j]&&LT[j]!==LT[i]){LQ[j]=0;setT(j%WW,j/WW|0,STONE);return 0}
  LT[j]=LT[i];LQ[j]+=amt;LQ[i]-=amt;wake(j%WW,j/WW|0);wake(i%WW,i/WW|0);return amt;
}
function stepLiquid(){
  if(!lqA.length)return;const cur=lqA.splice(0,500);for(const i of cur)lqIn[i]=0;
  for(const i of cur){
    if(!LQ[i])continue;if(SOLID[T[i]]){LQ[i]=0;continue}
    const x=i%WW,y=i/WW|0;if(y>=WH-1||x<1||x>WW-2)continue;const b=i+WW;
    if(!SOLID[T[b]]&&(LQ[b]<64||LT[b]!==LT[i])){flow(i,b,Math.min(LQ[i],LT[b]===LT[i]||!LQ[b]?64-LQ[b]:LQ[i]))}
    if(!LQ[i])continue;
    const L=x&1?[i-1,i+1]:[i+1,i-1];
    for(const j of L)if(!SOLID[T[j]]){const d=LQ[i]-(LT[j]===LT[i]||!LQ[j]?LQ[j]:0);if(d>1)flow(i,j,d>>1)}
    if(LQ[i]===1&&SOLID[T[b]]){LQ[i]=0}
  }
}

const LMAX=260*170,lr=new Float32Array(LMAX),lg=new Float32Array(LMAX),lb=new Float32Array(LMAX),ld=new Float32Array(LMAX);
const L={x:0,y:0,w:0,h:0,c:null,img:null};
let dynLights=[];
const addLight=(px,py,r,g,b)=>dynLights.push(px,py,r,g,b);
function computeLight(x0,y0,w,h,sky,ambient){
  if(w*h>LMAX)h=Math.floor(LMAX/w);
  L.x=x0;L.y=y0;
  if(L.w!==w||L.h!==h||!L.c){L.w=w;L.h=h;L.c=cv(w,h);L.img=L.c.g.createImageData(w,h);L.img.data.fill(255)}
  const [sr,sg,sb]=sky,am=ambient;
  for(let y=0,i=0;y<h;y++){const wy=y0+y;for(let x=0;x<w;x++,i++){
    const wx=x0+x;let r=am,g=am,b=am*1.2,d=.91;
    if(wy<0||wx<0||wx>=WW){r=sr;g=sg;b=sb}
    else if(wy<WH){const k=wy*WW+wx,t=T[k];
      if(SOLID[t])d=.64;else{if(!WL[k]&&wy<200){r=sr;g=sg;b=sb}
        if(LQ[k]){if(LT[k]){r=Math.max(r,1);g=Math.max(g,.45);b=Math.max(b,.12)}else d=.82}}
      const e=TD[t].light;if(e){if(e[0]>r)r=e[0];if(e[1]>g)g=e[1];if(e[2]>b)b=e[2]}}
    lr[i]=r;lg[i]=g;lb[i]=b;ld[i]=d}}
  for(let k=0;k<dynLights.length;k+=5){const x=Math.floor(dynLights[k]/TS)-x0,y=Math.floor(dynLights[k+1]/TS)-y0;if(x>=0&&y>=0&&x<w&&y<h){const i=y*w+x;lr[i]=Math.max(lr[i],dynLights[k+2]);lg[i]=Math.max(lg[i],dynLights[k+3]);lb[i]=Math.max(lb[i],dynLights[k+4])}}
  dynLights.length=0;
  for(const a of[lr,lg,lb])for(let p=0;p<2;p++){
    for(let y=0;y<h;y++){let i=y*w,v=0;for(let x=0;x<w;x++,i++){if(v>a[i])a[i]=v;else v=a[i];v*=ld[i]}i=y*w+w-1;v=0;for(let x=0;x<w;x++,i--){if(v>a[i])a[i]=v;else v=a[i];v*=ld[i]}}
    for(let y=1;y<h;y++){let i=y*w;for(let x=0;x<w;x++,i++){const v=a[i-w]*ld[i-w];if(v>a[i])a[i]=v}}
    for(let y=h-2;y>=0;y--){let i=y*w;for(let x=0;x<w;x++,i++){const v=a[i+w]*ld[i+w];if(v>a[i])a[i]=v}}
  }
  const o=L.img.data;for(let i=0,j=0,n=w*h;i<n;i++,j+=4){o[j]=lr[i]*255;o[j+1]=lg[i]*255;o[j+2]=lb[i]*255}
  L.c.g.putImageData(L.img,0,0);
}
const lightAt=(x,y)=>{const a=x-L.x,b=y-L.y;return a<0||b<0||a>=L.w||b>=L.h?0:Math.max(lr[b*L.w+a],lg[b*L.w+a],lb[b*L.w+a])};

const chunks=new Map();let frameNo=0;
function chunk(cx,cy){
  const k=cy*1000+cx;let c=chunks.get(k);
  if(!c){if(chunks.size>170){let old=null,ok=0;for(const[q,v]of chunks)if(!old||v.last<old.last){old=v;ok=q}chunks.delete(ok);c=old;c.g.g.clearRect(0,0,256,256)}else c={g:cv(256,256)};c.dirty=true;chunks.set(k,c)}
  c.last=frameNo;if(c.dirty){c.dirty=false;paintChunk(c.g.g,cx*16,cy*16)}return c.g;
}
function paintChunk(g,x0,y0){
  g.clearRect(0,0,256,256);
  for(let j=0;j<16;j++)for(let i=0;i<16;i++){
    const x=x0+i,y=y0+j;if(!inW(x,y))continue;const k=y*WW+x,t=T[k],w=WL[k],s=SOLID[t],px=i*16,py=j*16;
    const m=s?solid(x,y-1)|solid(x+1,y)<<1|solid(x,y+1)<<2|solid(x-1,y)<<3:0,v=hash(x,y)*4|0;
    if(w&&m!==15){g.drawImage(WSHEET[w],(x&3)*16,(y&3)*16,16,16,px,py,16,16);
      g.fillStyle='#0c0916';if(y&&!WL[k-WW])g.fillRect(px,py,16,2);if(!WL[k+WW]&&y<WH-1)g.fillRect(px,py+14,16,2);if(x&&!WL[k-1])g.fillRect(px,py,2,16);if(x<WW-1&&!WL[k+1])g.fillRect(px+14,py,2,16)}
    if(s){g.drawImage(SHEET[t],m*16,((y&3)*4+(x&3))*16,16,16,px,py,16,16);
      if(t!==DIRT&&t!==GRASS&&t!==PLANK&&t!==BRICK&&t!==DBRICK&&t!==GATE){const q=[get(x,y-1),get(x+1,y),get(x,y+1),get(x-1,y)];for(let e=0;e<4;e++)if(q[e]===DIRT||q[e]===GRASS||q[e]===GGRASS)g.drawImage(MERGE,e*16,v*16,16,16,px,py,16,16)}}
    else if(t===PLAT){g.fillStyle='#2b1a10';g.fillRect(px,py,16,8);g.fillStyle=R.wood[2];g.fillRect(px,py+2,16,4);g.fillStyle=R.wood[3];g.fillRect(px,py+2,16,2);g.fillStyle=R.wood[0];g.fillRect(px+(v*4),py+2,2,4)}
  }
}

let mapC=null,mapImg=null;const COL32=[];
function initMap(){mapC=mapC||cv(WW,WH);mapImg=mapC.g.createImageData(WW,WH);for(let i=0;i<TD.length;i++)COL32[i]=TD[i].col?rgb(TD[i].col):null;paintMap(0,0,WW-1,WH-1)}
const WC=WALLCOL.map(c=>c?rgb(c):[120,170,235]);
function paintMap(x0,y0,x1,y1){
  if(!mapImg)return;x0=clamp(x0,0,WW-1);x1=clamp(x1,0,WW-1);y0=clamp(y0,0,WH-1);y1=clamp(y1,0,WH-1);const d=mapImg.data;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=y*WW+x,j=k*4;if(!SEEN[k]){d[j+3]=0;continue}const c=LQ[k]>20&&!SOLID[T[k]]?(LT[k]?[255,110,30]:[50,100,230]):COL32[T[k]]||WC[WL[k]];d[j]=c[0];d[j+1]=c[1];d[j+2]=c[2];d[j+3]=255}
  mapC.g.putImageData(mapImg,0,0,x0,y0,x1-x0+1,y1-y0+1);
}
function reveal(x0,y0,x1,y1){let any=false;for(let y=Math.max(0,y0);y<=Math.min(WH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(WW-1,x1);x++){const k=y*WW+x;if(!SEEN[k]&&lightAt(x,y)>.14){SEEN[k]=1;any=true}}if(any)paintMap(x0,y0,x1,y1)}

function pack(a){const out=[];for(let i=0;i<a.length;){const v=a[i];let n=1;while(n<255&&i+n<a.length&&a[i+n]===v)n++;out.push(v,n);i+=n}let s='';for(let i=0;i<out.length;i+=8000)s+=String.fromCharCode.apply(null,out.slice(i,i+8000));return btoa(s)}
function unpack(s,a){const b=atob(s);let k=0;for(let i=0;i<b.length;i+=2){const v=b.charCodeAt(i),n=b.charCodeAt(i+1);a.fill(v,k,k+n);k+=n}}
