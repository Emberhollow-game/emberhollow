'use strict';

const TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.g=c.getContext('2d');c.g.imageSmoothingEnabled=false;return c}
function rgb(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function mix(a,b,t){const p=rgb(a),q=rgb(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')}

function art(w,h,fn,ol='#1c1424'){
  const c=cv(w*2,h*2),a=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)a.push(fn(x,y)||null);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let k=a[y*w+x];
    if(!k&&ol&&((x&&a[y*w+x-1])||(x<w-1&&a[y*w+x+1])||(y&&a[y*w-w+x])||(y<h-1&&a[y*w+w+x])))k=ol;
    if(k){c.g.fillStyle=k;c.g.fillRect(x*2,y*2,2,2)}
  }
  return c;
}
const stack=(...f)=>(x,y)=>{for(let i=f.length-1;i>=0;i--){const c=f[i](x,y);if(c)return c}return null};
const ball=(cx,cy,rx,ry,r)=>(x,y)=>{const a=(x-cx)/rx,b=(y-cy)/ry,d=a*a+b*b;if(d>1)return null;
  const l=-a*.45-b*.65+Math.sqrt(1-d)*.6+((x+y)&1)*.09;return r[clamp(Math.floor((l+.55)/1.5*r.length),0,r.length-1)]};
const box=(x0,y0,w,h,k)=>(x,y)=>x>=x0&&x<x0+w&&y>=y0&&y<y0+h?k:null;
const rowsFn=(rows,pal,ox=0,oy=0)=>(x,y)=>{const r=rows[y-oy];return r&&pal[r[x-ox]]||null};

const whites=new WeakMap();
function white(s){let w=whites.get(s);if(!w){w=cv(s.width,s.height);w.g.drawImage(s,0,0);w.g.globalCompositeOperation='source-in';w.g.fillStyle='#fff';w.g.fillRect(0,0,w.width,w.height);whites.set(s,w)}return w}

const R={
  dirt:['#5a3a29','#744e37','#8f6445','#a67a56'],stone:['#4e5058','#676a73','#80838c','#9a9da6'],
  grass:['#12672f','#1a9140','#2dbb4e','#62e070'],sand:['#a98748','#c8a559','#e0c274','#f3dc97'],
  snow:['#9db4d6','#c3d6ec','#e0ecf8','#ffffff'],ice:['#5a8fd0','#7db2e8','#a2d0f6','#d3eeff'],
  ash:['#2f272d','#42363c','#57474b','#6b5859'],brick:['#2e2a4a','#433d68','#585188','#7169a6'],
  wood:['#5c3a20','#7c5230','#9c6c40','#b98653'],trunk:['#4a301f','#69452b','#86593a','#a1734c'],
  copper:['#7d3a1c','#b25c2c','#dc7f43','#f7b077'],iron:['#6b5a50','#94837a','#bcada4','#e4dad3'],
  gold:['#96690f','#cf9a1c','#f3c93a','#fff08a'],ember:['#8c1c12','#d9401a','#ff7f24','#ffd257'],
  gloam:['#3d1f5e','#6a3a96','#9457c9','#c78cf0'],ebon:['#2c2440','#42365e','#5a4b7c','#7a6a9e'],cloud:['#b9cdec','#dbe7f8','#f1f6ff','#ffffff'],
  dbrick:['#1b2a4e','#2b427a','#3a5a9e','#5a80c4'],gate:['#3a2a14','#7a5a24','#b08a3c','#e8c870'],bronze:['#2e2216','#5c4426','#8f6c36','#c79a4e','#f0cf86'],ghost:['#1c5a78','#2f9cc0','#7fe0f4','#e6fdff'],
  marble:['#8d93ad','#c2c8dc','#e4e8f4','#ffffff'],storm:['#2a3f7a','#4a78c8','#8fc4ff','#fff3a0'],volt:['#3d4c7a','#6478ac','#94a9d8','#d3e1ff'],
  moss:['#0d5566','#128b96','#25c6bd','#8ff5dc'],bone:['#7a7160','#a89f88','#d3cbb2','#f3eedb'],
  steel:['#4a4f63','#6f7690','#a1a9c2','#dfe5f5'],gel:['#1c6fb0','#2d9be0','#5cc4fa','#b8ecff']
};

const PX=32,wrap=(v,n)=>((v%n)+n)%n;
const wnoise=(x,y,s,k)=>{const n=PX/s,a=Math.floor(x/s),b=Math.floor(y/s);let f=x/s-a,g=y/s-b;f=f*f*(3-2*f);g=g*g*(3-2*g);const h=(i,j)=>hash(wrap(i,n)+k,wrap(j,n)+k*3);return lerp(lerp(h(a,b),h(a+1,b),f),lerp(h(a,b+1),h(a+1,b+1),f),g)};
const CELLS={};
function cell(x,y,n,k){
  const q=CELLS[k]||(CELLS[k]=Array.from({length:n*n},(_,i)=>[((i%n)+.12+hash(i,k)*.76)*PX/n,((i/n|0)+.12+hash(i,k+9)*.76)*PX/n]));
  let a=99,b=99,u=0,v=0;for(const p of q){let dx=x-p[0],dy=y-p[1];dx-=Math.round(dx/PX)*PX;dy-=Math.round(dy/PX)*PX;const d=Math.hypot(dx,dy*1.2);if(d<a){b=a;a=d;u=dx;v=dy}else if(d<b)b=d}
  return{a,e:b-a,l:-u*.5-v*.85};
}
function pattern(kind,x,y){
  const k=kind.length*7+kind.charCodeAt(0),p=hash(x+k,y*3),n=wnoise(x,y,4,k)*.62+wnoise(x,y,2,k+50)*.38,r=R[kind];
  switch(kind){
    case'wood':{const w=y%4,s=(x+(y>>2)*11)%16;if(w===3||s===0)return r[0];return r[w===0?3:hash((x>>2)+(y>>2)*9,y)>.7?1:2]}
    case'dbrick':case'gate':case'brick':{const w=y%4,s=(x+(y>>2&1)*4)%8;if(w===3||s===7)return r[0];return r[w===0||s===0?3:hash((x+(y>>2&1)*4)>>3,y>>2)>.6?1:2]}
    case'ice':return r[(x+y)%11===0||(x+y*2)%23===0?3:n>.55?2:n>.36?1:0];
    case'marble':{const w=y%8,s=(x+(y>>3&1)*8)%16;if(w===7||s===15)return r[0];return r[w===0||s===0?3:hash(x>>1,y+k)>.9?1:2]}
    case'cloud':return r[n<.32?1:n>.6?3:2];
    case'ebon':case'stone':{const c=cell(x,y,6,k);return c.e<.8?r[0]:r[c.l>1.3?3:c.l>-.7?2:1]}
    case'ash':{const c=cell(x,y,7,k);return c.e<.6?r[0]:r[c.l>1.2?3:c.l>-.3?2:1]}
    case'sand':case'snow':return r[n<.3?1:n>.66||p>.95?3:2];
  }
  return r[n<.3?0:n<.47?1:p>.94?3:n>.74?3:2];
}
const PATS={},base=(kind,x,y)=>{const q=PATS[kind]||(PATS[kind]=Array.from({length:PX*PX},(_,i)=>pattern(kind,i%PX,i/PX|0)));return q[y*PX+x]};
function tileSheet(kind,ore,fringe){
  const s=cv(256,256),rough=!['wood','brick','dbrick','gate','marble'].includes(kind);
  for(let v=0;v<16;v++)for(let y=0;y<8;y++)for(let x=0;x<8;x++){
    const X=(v&3)*8+x,Y=(v>>2)*8+y;let b=base(kind,X,Y);
    if(ore){const c=cell(X,Y,5,400+ore.charCodeAt(0));if(c.a<2.1)b=R[ore][c.l>.9?3:c.l>-.5?2:1];else if(c.a<2.9)b=R[ore][0]}
    for(let m=0;m<16;m++){
      const u=m&1?9:y,r=m&2?9:7-x,d=m&4?9:7-y,l=m&8?9:x,e=Math.min(u,r,d,l);
      if((u===0&&l===0)||(u===0&&r===0)||(d===0&&l===0)||(d===0&&r===0))continue;
      if(rough&&!fringe&&e===0&&hash(X*5+m,Y*7)>.84)continue;
      let c=b;
      if(fringe){const g=R[fringe],jag=2+(hash(X,3)>.45?1:0)+(hash(X,8)>.75?1:0),side=1+(hash(Y,5)>.5?1:0);
        if(u<jag)c=g[u===0?3:u===1?2:1];else if(u===jag)c=mix(b,'#1c1424',.45);
        else if(Math.min(l,r)<side)c=g[Math.min(l,r)===0?1:2];else if(d<side)c=g[d===0?0:1];
        else if(Math.min(l,r)===side||d===side)c=mix(b,'#1c1424',.35)}
      else if(e===0)c=mix(R[kind][0],'#140f1e',.5);
      else if(u===1||l===1)c=mix(c,'#ffffff',.16);else if(d===1||r===1)c=mix(c,'#140f1e',.22);
      s.g.fillStyle=c;s.g.fillRect(m*16+x*2,v*16+y*2,2,2);
    }
  }
  return s;
}

function mergeSheet(){const s=cv(64,64);for(let q=0;q<4;q++)for(let v=0;v<4;v++)for(let i=0;i<8;i++){const n=1+(hash(i+v*8,q+70)*2.6|0);for(let j=0;j<n;j++){const x=q===1?7-j:q===3?j:i,y=q===0?j:q===2?7-j:i;s.g.fillStyle=base('dirt',(v*8+x)%PX,(q*8+y)%PX);s.g.fillRect(q*16+x*2,v*16+y*2,2,2)}}return s}
function wallSheet(kind){
  const s=cv(64,64);
  for(let y=0;y<PX;y++)for(let x=0;x<PX;x++){s.g.fillStyle=mix(base(kind,x,y),'#110d1c',kind==='marble'?.24:.6);s.g.fillRect(x*2,y*2,2,2)}
  return s;
}

function human(p){
  const make=(f,arm)=>{
    const g=[];const set=(x,y,w,h,c)=>{if(c)for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[(y+j)*22+x+i]=c};
    const walk=f>1,ph=walk?(f-2)/6*TAU:0,bob=walk&&(f===3||f===6)?-1:0,o=bob;
    const leg=(a,lift,c,b)=>{for(let i=0;i<7;i++){const x=Math.round(9+a*i/6);if(18+i-lift<25)set(x,18+i-(i>3?lift:0),3,1,i>4?b:c)}set(Math.round(9+a)+3,24-lift,1,1,b)};
    const s1=walk?Math.sin(ph)*3.4:f===1?2:1,s2=walk?-Math.sin(ph)*3.4:f===1?-2:-1;
    const l1=walk?Math.max(0,Math.round(Math.cos(ph)*2)):f===1?1:0,l2=walk?Math.max(0,Math.round(-Math.cos(ph)*2)):f===1?2:0;
    const swing=walk?Math.sin(ph)*2.4:f===1?1:0;
    const armAt=(a,c,h,up)=>{for(let i=0;i<6;i++)set(Math.round(9+(p.reach?i*1.1+1:a*i/5)),p.reach?13+o+(up?0:1):12+o+i,2,p.reach?2:1,i>3?h:c)};
    armAt(swing,mix(p.shirt[0],'#000000',.15),p.skin[0],1);
    if(!p.robe){leg(s2,l2,p.pants[0],p.boot[0]);leg(s1,l1,p.pants[1],p.boot[1])}
    else for(let i=0;i<8;i++)set(7-(i>>2),17+i,8+(i>>2)*2,1,i===7?p.shirt[0]:p.shirt[1]);
    set(7,11+o,8,7,p.shirt[1]);set(7,11+o,2,7,p.shirt[0]);set(13,12+o,1,4,p.shirt[2]);set(8,11+o,6,1,p.shirt[2]);set(7,16+o,8,1,p.belt);
    if(p.ribs)for(let i=0;i<3;i++)set(9,12+o+i*2,5,1,'#2b2433');
    set(7,4+o,9,7,p.skin[1]);set(7,9+o,9,2,p.skin[0]);set(10,10+o,6,1,p.skin[1]);
    set(12,6+o,1,2,p.eyeW);set(13,6+o,1,2,p.eye);set(15,6+o,1,2,p.eye);set(16,7+o,1,2,p.skin[1]);
    if(p.hair){set(6,2+o,10,3,p.hair[1]);set(5,3+o,4,6,p.hair[1]);set(5,4+o,2,6,p.hair[0]);set(8,1+o,7,1,p.hair[2]);set(9,2+o,5,1,p.hair[2]);set(14,5+o,2,1,p.hair[1]);if(p.long)set(4,6+o,4,9,p.hair[1]),set(4,6+o,1,9,p.hair[0])}
    if(p.helm){set(6,1+o,10,5,p.helm[1]);set(5,3+o,5,7,p.helm[1]);set(5,3+o,1,7,p.helm[0]);set(7,1+o,7,1,p.helm[2]);set(10,5+o,7,1,p.helm[2]);set(9,0,2,2+o,p.helm[2])}
    if(p.hat){set(3,3+o,16,1,p.hat[0]);set(7,0,8,3+o,p.hat[1])}
    if(p.scarf){set(6,10+o,10,2,p.scarf[1]);set(6,11+o,9,1,p.scarf[0]);const k=walk||f===1?1:0;set(2+(k?0:2),11+o-k,4,2,p.scarf[1]);set(k?0:4,12+o-k,3,k?1:4,p.scarf[0])}
    if(p.crownless)set(8,5+o,3,2,'#2b2433');
    if(arm)armAt(-swing,p.shirt[1],p.skin[1],0);
    return art(22,27,(x,y)=>y>0?g[(y-1)*22+x]:null);
  };
  const A=[],B=[];for(let f=0;f<8;f++){A.push(make(f,1));B.push(make(f,0))}
  return{full:A,bare:B,arm:art(11,5,stack(box(1,1,6,3,p.shirt[1]),box(1,1,6,1,p.shirt[2]),box(7,1,3,3,p.skin[1])))};
}
const PAL={
  hero:{skin:['#c98a64','#f0b48a'],hair:['#5b2a1c','#8a4426','#b96535'],eye:'#3b2413',eyeW:'#fff',shirt:['#27456b','#35629a','#5688c4'],belt:'#6b4423',pants:['#4a3a2c','#63503d'],boot:['#3a2618','#573a24'],scarf:['#c2401c','#ff8427']},
  maren:{skin:['#a87656','#d6a27c'],hair:['#a9a6b8','#d8d6e2','#ffffff'],long:1,eye:'#2a4b66',eyeW:'#fff',shirt:['#4b2f63','#6d4690','#9266b8'],belt:'#ffd257',robe:1,pants:['#333','#444'],boot:['#222','#333']},
  pell:{skin:['#8a5636','#b37a52'],hair:['#241a16','#3d2b22','#5a4232'],hat:['#7a4a1c','#a86b2c'],eye:'#1c1410',eyeW:'#fff',shirt:['#2e5a34','#42804a','#68a96c'],belt:'#d9a441',pants:['#4f3b2a','#6b5139'],boot:['#2b1e14','#45301f']},
  sentinel:{skin:['#a89f88','#e0d9c2'],helm:['#1b2a4e','#3a5a9e','#e8c870'],eye:'#58e6ff',eyeW:'#2b2433',shirt:['#1b2a4e','#2b427a','#5a80c4'],belt:'#e8c870',pants:['#8c8370','#c9c0a6'],boot:['#1b2a4e','#3a5a9e']},
  acolyte:{skin:['#a89f88','#e0d9c2'],hair:['#1a2140','#263060','#3a4888'],eye:'#58e6ff',eyeW:'#2b2433',shirt:['#1a2140','#263060','#e8c870'],belt:'#e8c870',robe:1,pants:['#333','#444'],boot:['#222','#333']},
  dire:{skin:['#6a2a34','#a8444e'],hair:['#1a1218','#2c1e28','#44303e'],eye:'#fff08a',eyeW:'#4a0e14',shirt:['#2a1a2c','#402840','#5c3c5a'],belt:'#8c2430',pants:['#241c2c','#382c42'],boot:['#241c2c','#a8444e'],reach:1},
  molten:{skin:['#8c1c12','#ff7f24'],helm:['#231419','#43262a','#ff9a3d'],eye:'#fff2a0',eyeW:'#fff2a0',shirt:['#231419','#43262a','#96594c'],belt:'#ff7f24',pants:['#231419','#43262a'],boot:['#8c1c12','#d9401a']},
  auric:{skin:['#c98a64','#f0b48a'],helm:['#b08a3c','#e8e2d0','#ffe27a'],eye:'#5ab4ff',eyeW:'#1c2440',shirt:['#b0a890','#e8e2d0','#ffffff'],belt:'#e8b23c',pants:['#8d93ad','#c2c8dc'],boot:['#b08a3c','#e8c870'],scarf:['#1f4a9c','#3a78e0']},
  wren:{skin:['#b98060','#e8b594'],hair:['#8c2f1c','#b94a2a','#dd7446'],long:1,eye:'#2c5a3a',eyeW:'#fff',shirt:['#b9c2d6','#e2e8f5','#ffffff'],belt:'#d8304a',robe:1,pants:['#333','#444'],boot:['#222','#333']},
  husk:{skin:['#5d7a5a','#86a67e'],hair:['#262a2e','#3a4044','#52595e'],eye:'#ffb52e',eyeW:'#5a2410',shirt:['#463a52','#5f5070','#7a6a8c'],belt:'#332838',pants:['#39404a','#4e5763'],boot:['#39404a','#86a67e'],reach:1},
  bones:{skin:['#a89f88','#e0d9c2'],eye:'#e0312b',eyeW:'#2b2433',shirt:['#8c8370','#c9c0a6','#f3eedb'],belt:'#8c8370',ribs:1,pants:['#8c8370','#c9c0a6'],boot:['#8c8370','#d8d0b8'],crownless:1},
  knight:{skin:['#33294e','#4a3d70'],helm:['#2b2746','#4c4678','#8b82c8'],eye:'#58e6ff',eyeW:'#58e6ff',shirt:['#2b2746','#453f6e','#8b82c8'],belt:'#d9a441',pants:['#2b2746','#3b3560'],boot:['#1f1b36','#4c4678'],scarf:['#5a1636','#8c2450']}
};

const SPR={};
function slimeArt(r,face){return art(18,14,stack((x,y)=>{const a=(x-8.5)/7.6,b=(y-12.6)/10.6;if(y>12||a*a*(y>9?.85:1)+b*b>1)return null;
  const l=-a*.35-b*.7+((x*3+y)%5===0?.08:0);return r[l>.62?3:l>.36?2:l>.12?1:0]},box(5,4,3,1,'#ffffff'),box(4,5,1,2,'#ffffff'),box(10,7,1,2,face),box(13,7,1,2,face)))}
function flapper(body,wing,eye,up){return art(22,16,stack((x,y)=>{const a=Math.abs(x-10.5);if(a<3)return null;const top=up?9-a*.75:6+a*.35,bot=up?11-a*.35+Math.sin(a*1.5):9+a*.4+Math.sin(a*1.5);return y>=top&&y<=bot?wing[a>7?0:y-top<1?2:1]:null},
  ball(10.5,8,3.6,4.2,body),box(8,3,1,2,body[1]),box(12,3,1,2,body[1]),box(8,7,2,2,eye),box(12,7,2,2,eye)))}
function mothWing(r){
  const el=(x,y,cx,cy,rx,ry,t)=>{const c=Math.cos(t),s=Math.sin(t),a=((x-cx)*c+(y-cy)*s)/rx,b=(-(x-cx)*s+(y-cy)*c)/ry;return a*a+b*b};
  return art(52,52,(x,y)=>{
    const u=el(x,y,25,18,25,12.5,-.5),l=el(x,y,17,37,17,9.5,.65);if(u>1&&l>1)return null;
    const top=u<=1,d=top?u:l,ex=top?33:20,ey=top?14:39,q=Math.hypot(x-ex,y-ey)+hash(x,y)*.6;
    if(q<1.6)return'#fff6d0';if(q<3.2)return'#2a1538';if(q<4.8)return r[4];if(q<6)return'#2a1538';
    if(d>.86)return r[0];if(d>.7)return r[(x+y)%5<2?4:1];
    const a=Math.atan2(y-26,x);return(Math.abs((a*9+20)%1)<.12)?r[0]:r[hash(x>>1,y>>1)>.55?3:2]});
}
function buildArt(){
  for(const[n,r,f]of[['slime',['#1f7a2e','#36a846','#62d35f','#b4f59a'],'#143d1c'],['iceslime',R.ice,'#24457a'],['sandslime',R.sand,'#6b4a1a'],['caveslime',['#26348f','#3c54cf','#6888f5','#b9ccff'],'#141b4a'],['lavaslime',R.ember,'#3a0a06']])SPR[n]=[slimeArt(r,f)];
  SPR.bat=[0,1].map(u=>flapper(['#3a2838','#5c4258','#7f5f78'],['#2e2030','#4c3548','#6e5068'],'#ffcf3d',u));
  SPR.gloam=[0,1].map(u=>flapper(['#44305f','#6b4d92','#a184c9'],['#5a4a86','#8c78c4','#cfc2f2'],'#ffe98a',u));
  SPR.imp=[0,1].map(u=>flapper(['#8c1c12','#d9401a','#ff9a3d'],['#4a1410','#7d2416','#b8401e'],'#fff3a0',u));
  SPR.hare=[art(14,12,stack(ball(5,8,4.4,3.2,['#8a6a52','#b08d70','#d4b596']),ball(10,6,2.8,2.6,['#b08d70','#d4b596','#ecd6bd']),box(9,1,1,4,'#d4b596'),box(11,1,1,4,'#b08d70'),box(11,5,1,1,'#1c1424'),box(1,7,2,2,'#fff')))];
  for(const k in PAL)SPR[k]=human(PAL[k]);

  SPR.wing=mothWing(['#3a2056','#5d3a85','#8258b0','#a67fd0','#ffcf6b']);
  SPR.vbody=art(30,48,stack(
    (x,y)=>{const a=Math.abs(x-14.5);return y<11&&Math.abs(a-(3+(10-y)*.8))<.8||(y<9&&a>3+(10-y)*.8&&a<6.5+(10-y)*.8&&y%2)?'#ffcf6b':null},
    ball(14.5,36,6,11,['#3a2056','#6b4a94','#a88bd0','#ddc9f5']),(x,y)=>y>28&&y<46&&y%4===0&&Math.abs(x-14.5)<5-Math.abs(y-36)*.25?'#4a2d6b':null,
    ball(14.5,24,8.4,7,['#8d7ab0','#bba9d6','#e6dbf5','#ffffff']),ball(14.5,14,6,5.2,['#5d3a85','#8d6bb8','#c5a8e6']),
    ball(11,14,2.4,2.9,['#b3261e','#ff5a36','#ffd08a']),ball(18,14,2.4,2.9,['#b3261e','#ff5a36','#ffd08a'])));

  SPR.whead=art(36,30,stack(ball(15,14.5,14,12,['#231419','#43262a','#6b3d3a','#96594c']),
    (x,y)=>{const d=Math.abs(y-14.5);return x>19&&x<34&&Math.abs(d-(9.5-Math.abs(x-26)*.55+(x>29?-(x-29)*.6:0)))<1.8?(x>30?'#fff2c0':'#e8c79a'):null},
    (x,y)=>{const d=Math.hypot(x-24,(y-14.5)*1.1);return d<5.6?(d<2.6?'#fff2a0':d<4.2?'#ff8a24':'#a8220f'):null},
    ball(16,7.5,2.3,2,['#ff7f24','#ffe27a']),ball(16,21.5,2.3,2,['#ff7f24','#ffe27a']),
    (x,y)=>x<12&&x>3&&(x*2+y)%9===0?'#ff7f24':null));
  SPR.wbody=art(26,28,stack((x,y)=>Math.abs(x-9+Math.abs(y-13.5)*.2)<2.2-(Math.abs(y-13.5)-9)*.5&&Math.abs(y-13.5)<13?'#caa888':null,
    ball(12.5,13.5,11,10.4,['#231419','#43262a','#6b3d3a','#96594c']),(x,y)=>{const d=Math.hypot(x-12.5,y-13.5);return d<9&&Math.abs(((x*1.3+Math.sin(y*.9)*2)%8)-4)<.7?(d<5?'#ffd257':'#ff6a1c'):null}));
  SPR.wtail=art(26,20,stack(ball(17,9.5,8,8,['#231419','#43262a','#6b3d3a']),(x,y)=>x<14&&Math.abs(y-9.5)<x*.42?(x<5?'#f2dcc0':'#6b3d3a'):null));
  SPR.wisp=[0,1].map(u=>art(22,16,stack((x,y)=>y>8&&y<15&&Math.abs(x-10.5+Math.sin(y*1.2+u*2)*1.6)<(15-y)*.6?R.ghost[1]:null,ball(10.5,6.5,5,5,R.ghost),box(8,6,2,2,'#123'),box(12,6,2,2,'#123'))));
  SPR.duskeye=[0,1].map(u=>flapper(['#0d3a44','#1a6a72','#3fb0a8'],['#0a2830','#14505a','#2a8a8c'],'#ff5a6a',u));
  SPR.galewing=[0,1].map(u=>flapper(['#8d93ad','#d0d8ec','#ffffff'],['#4a78c8','#8fc4ff','#e6f3ff'],'#ffb52e',u));

  {const V=R.volt,hair=['#8fa4cc','#c4d4f0','#ffffff'],puff=[];for(let i=0;i<9;i++)puff.push(ball(8+i*6.6,56+Math.abs(i-4)*-.9+hash(i,3)*3,8+hash(i,5)*3,7,['#4a5484','#6f7cae','#a0aed6','#dbe4fa']));
  SPR.volt=art(70,72,stack(ball(9,36,6,11,V),ball(60,36,6,11,V),ball(6,47,5,6,V),ball(63,25,5,6,V),ball(34.5,42,19,16,V),
    (x,y)=>{const q=(x-34.5)+(y-42)*.9;return Math.abs(q)<6&&y>29&&y<57&&Math.abs(x-34.5)<18?(Math.abs(q)>4.6?R.gold[2]:(x+y)%6===0?'#c2c8dc':'#f4f6ff'):null},
    ...puff,ball(34.5,17,12,11,hair),ball(34.5,19,8,8.4,V),(x,y)=>{const a=Math.abs(x-34.5),l=39-a*1.1+Math.sin(x*1.3)*1.6;return y>22&&y<l&&a<11.5&&!(a<3&&y===25)?hair[(x*3+y)%5===0?0:a<5?2:1]:null},
    box(28,16,5,1,hair[2]),box(37,16,5,1,hair[2]),box(29,18,4,2,'#fff6b0'),box(37,18,4,2,'#fff6b0'),
    (x,y)=>{const a=Math.abs(x-34.5),b=11-Math.sqrt(Math.max(0,1-(a/12)**2))*4;return a<12&&y>=b&&y<b+2.2?R.gold[(x%3)+1]:a<12.5&&y<b&&y>b-5+Math.abs((x%6)-3)*1.6?R.gold[3]:null}))}
  SPR.skychest=art(18,14,stack(box(1,3,16,10,R.marble[2]),box(1,3,16,1,R.marble[3]),box(1,7,16,1,R.marble[0]),box(2,3,2,10,R.storm[1]),box(14,3,2,10,R.storm[1]),box(6,5,6,6,R.gold[2]),box(8,6,2,1,'#2a3f7a'),box(7,7,3,1,'#2a3f7a'),box(8,8,1,2,'#2a3f7a')));
  SPR.saltar=art(26,24,stack(box(2,19,22,4,R.marble[1]),box(2,19,22,1,R.marble[3]),box(6,11,14,8,R.marble[2]),box(4,9,18,2,R.gold[2]),(x,y)=>{const q=y<5?14-y:y<6?15-(y-5)*3:13-(y-6);return y<9&&Math.abs(x-q)<1.6?'#fff08a':null}));
  SPR.gust=art(18,24,(x,y)=>{const a=x-8.5-Math.sin(y*.75)*(1+y*.18),w=1.5+(23-y)*.3;return y>1&&y<23&&Math.abs(Math.abs(a)-w*.6)<1?(y%3?'#bfe4ff':'#ffffff'):null},null);
  SPR.oath=art(22,28,stack(box(2,23,18,4,R.marble[1]),box(2,23,18,1,R.marble[3]),box(5,19,12,4,R.marble[2]),box(9,6,4,14,'#e8e2d0'),box(9,6,1,14,'#ffffff'),box(12,6,1,14,'#b08a3c'),box(5,4,12,2,R.gold[2]),box(10,1,2,3,'#3a78e0')));

  SPR.bell=art(62,64,(x,y)=>{const a=x-30.5,t=(y-9)/44,A=Math.abs(a);
    if(y<10){const d=Math.hypot(a,y-6);return d<5.4&&d>2.6?R.bronze[y<5?4:2]:null}
    if(y>=53)return Math.hypot(a,y-55)<5.4?R.bronze[a<0?3:1]:null;
    const w=10+Math.pow(t,2.3)*15+(t>.88?3.5:0);if(A>w)return null;
    if(Math.hypot(a*.8,y-30)<3.2)return'#ffffff';const e=Math.hypot(a*.72,y-30);if(e<5.6)return'#7fe0f4';if(e<7.6)return'#123a5c';if(e<9)return R.bronze[4];
    if(Math.abs(a-13-Math.sin(y*.9)*1.6+(y-30)*.22)<.9&&y>14)return'#140d08';
    if(y===14||y===15||y===46||y===47)return R.bronze[4];if(y===16||y===48)return R.bronze[0];
    if(y>38&&y<45&&(x+y)%7<2)return R.bronze[1];
    const l=-a/w*.6+.5+hash(x>>1,y>>1)*.16;return R.bronze[clamp(Math.floor(l*4),0,4)]});
  SPR.bellobj=art(24,26,(x,y)=>{const a=Math.abs(x-11.5);if(y<3)return a<11?R.wood[2]:null;if(a>9&&a<11)return R.wood[x<12?3:1];const t=(y-4)/14,w=3+t*t*4.5;if(y>3&&y<19&&a<w)return R.bronze[x<10?4:x<13?3:2];return y>=19&&y<21&&a<1.6?R.bronze[1]:null});
  SPR.spike=art(8,8,(x,y)=>{const q=x%4;return y>=(q===1||q===2?2:5)?R.steel[q===1?3:q===2?2:1]:null});
  SPR.lchest=art(18,14,stack(box(1,3,16,10,R.dbrick[2]),box(1,3,16,1,R.dbrick[3]),box(1,7,16,1,R.dbrick[0]),box(2,3,2,10,R.gold[2]),box(14,3,2,10,R.gold[2]),box(6,5,6,6,R.gold[2]),box(8,7,2,3,'#1c1424')));
  SPR.ban=art(12,22,(x,y)=>{if(y<3)return x>0&&x<11?R.gold[2]:null;if(x<2||x>9||y>20-Math.abs(x-5.5))return null;return Math.hypot(x-5.5,y-9)<2.6?R.gold[3]:x===2||x===9?R.gold[1]:x<6?'#8c2450':'#6a1840'});

  const hr=['#2a0f3c','#57206e','#8f34a0','#c850c4','#f29af0'];
  SPR.heart=art(50,50,(x,y)=>{const a=(x-24.5)/17.5,b=.28-(y-23)/17.5,q=a*a+b*b-1,f=q*q*q-a*a*b*b*b;if(y<9&&y>2&&Math.abs(x-19-(y-6)*.3)<2.4)return y<4?hr[1]:hr[2];if(y<11&&y>4&&Math.abs(x-30+(y-8)*.4)<2)return hr[2];if(f>0)return null;
    const v=Math.abs(Math.sin(x*.32+Math.sin(y*.28)*1.9));if(v<.13)return y%3?'#ff8af0':'#ffd0fa';
    if(Math.abs(y-24-Math.sin(x*.33)*5)<1.3||Math.abs(y-33+Math.sin(x*.4)*3)<1.1)return (x%5===0)?'#b9a0d8':'#3a2458';
    const l=-a*.5+b*.55+.45+hash(x>>1,y>>1)*.22;return hr[clamp(Math.floor(l*4.2),0,4)]},'#190824');

  const sk=['#4b4468','#7d7599','#b9b2cc','#efeaf8'];
  SPR.king=art(58,74,stack(
    (x,y)=>{if(y<40)return null;const w=24-(y-40)*.32+Math.sin(x*.9+y*.15)*2,a=Math.abs(x-28.5);if(a>w||y>66+Math.sin(x*1.1)*6)return null;return a<4?'#1a1230':(x+((y/5)|0))%7===0?'#3d1a4c':a>w-3?'#8c2450':y%9===0?'#4a2260':'#572a70'},
    (x,y)=>y>=38&&y<46&&Math.abs(x-28.5)<26-(y-38)*.5?((x>>1)+y)%4===0?'#b9b2cc':'#efeaf8':null,
    ball(28.5,24,16,15,sk),box(20,34,18,7,'#b9b2cc'),(x,y)=>y>35&&y<41&&x>=20&&x<38&&x%3===1?'#2a1f42':null,
    ball(21.5,24,5,5.4,['#120c20','#1c1430']),ball(35.5,24,5,5.4,['#120c20','#1c1430']),
    (x,y)=>y>28&&y<33&&Math.abs(x-28.5)<(y-28)*.6?'#1c1430':null,
    (x,y)=>{const a=Math.abs(x-28.5);if(a>17||y>13||y<1)return null;if(y>8)return y===9||y===13?R.gold[3]:(x%7===4&&y===11)?'#58e6ff':R.gold[2];const t=(x-11.5)%7,k=Math.abs(t-3.5);return k<(y-1)*.5?R.gold[k<1?3:1]:null}));
  SPR.hand=art(26,30,stack(ball(12.5,11,8,8,sk),...[0,1,2,3].map(i=>(x,y)=>{const c=5+i*5;return y>14&&y<28-Math.abs(i-1.5)*1.6&&Math.abs(x-c+.5)<1.8?(y%5===0?'#7d7599':x<c?'#efeaf8':'#b9b2cc'):null}),box(6,2,14,4,R.gold[1]),box(6,2,14,1,R.gold[3])));
  buildObjects();buildTrees();buildHills();buildGlows();
}

const OBJ={};
function buildObjects(){
  const W=R.wood;
  SPR.torch=[0,1].map(f=>art(8,14,stack(box(3,6,2,7,W[1]),box(3,6,1,7,W[2]),ball(3.6,4,1.8+f*.2,2.8,['#ff6a1c','#ffb52e','#fff3a0'])),null));
  SPR.bench=art(18,11,stack(box(1,2,16,3,W[2]),box(1,2,16,1,W[3]),box(2,5,2,5,W[1]),box(14,5,2,5,W[1]),box(4,7,10,1,W[0]),box(5,0,4,2,R.steel[2]),box(10,1,4,1,R.copper[2])));
  SPR.furn=art(18,17,stack(box(1,3,16,13,R.stone[1]),(x,y)=>x>0&&x<17&&y>2&&y<16&&(y%4===2||(x+(y>>2&1)*3)%6===0)?R.stone[0]:null,box(4,1,10,3,R.stone[2]),ball(8.5,12,4.6,4.2,['#8c1c12','#ff6a1c','#ffd257'])));
  SPR.anvil=art(18,11,stack(box(1,1,15,3,R.steel[2]),box(1,1,15,1,R.steel[3]),box(6,4,6,3,R.steel[1]),box(4,7,10,3,R.steel[0])));
  SPR.chest=art(18,14,stack(box(1,3,16,10,W[2]),box(1,3,16,1,W[3]),box(1,7,16,1,W[0]),box(2,3,2,10,R.gold[1]),box(14,3,2,10,R.gold[1]),box(7,6,4,4,R.gold[2]),box(8,7,2,2,'#1c1424')));
  SPR.tablet=art(16,20,stack((x,y)=>x>1&&x<14&&y>1+Math.abs(x-7.5)*.35&&y<19?R.brick[x<4?3:2]:null,(x,y)=>x>3&&x<12&&y>5&&y<17&&y%2&&hash(x,y)>.35?'#58e6ff':null));
  SPR.crystal=art(14,18,stack((x,y)=>{const a=Math.abs(x-6.5);return y>1&&y<17&&a<Math.min((y-1)*.55,(17-y)*1.3,5)?(x<5?'#ffd08a':x<8?'#ff8a3d':'#d9401a'):null},box(5,5,1,5,'#ffffff')));
  SPR.glowcap=art(10,10,stack(box(4,4,2,5,'#c9f2e6'),ball(4.5,3.6,4.2,3,R.moss)));
  SPR.plants=[0,1,2,3,4,5].map(i=>art(10,10,(x,y)=>{
    if(i>3){const c=i===4?['#d8304a','#ff7a86']:['#e8b21e','#fff08a'];if(Math.hypot(x-4.5,y-3)<2.5)return Math.hypot(x-4.5,y-3)<1.2?c[1]:c[0];return x===4&&y>4?R.grass[1]:(y>7&&x>2&&x<7)?R.grass[2]:null}
    const h=hash(x,i*7)*6+2;return x>0&&x<9&&(x+i)%2===0&&y>9-h?R.grass[y<11-h?3:2]:null},null));
  SPR.door=art(8,8,(x,y)=>x>1&&x<6?R.wood[(y+1)%4===0?0:x===2?3:2]:null,null);
  SPR.bed=art(20,11,stack(box(1,5,18,4,'#b83a34'),box(1,5,18,1,'#e8685a'),box(1,9,18,1,W[0]),box(2,3,5,3,'#f4f0e6')));
  SPR.shrine=art(30,32,stack(box(3,27,24,4,R.stone[2]),box(3,27,24,1,R.stone[3]),box(6,23,18,4,R.stone[1]),box(11,17,8,6,R.stone[2]),
    (x,y)=>{const a=Math.abs(x-14.5);return y>1&&y<18&&a<Math.min((y-1)*.8,(18-y)*.8,6)&&Math.abs((x-14.5)-(Math.sin(y)*1.4))>.8?(x<12?'#8a6a5a':x<17?'#6b4a44':'#4c3238'):null}));
  SPR.shrineLit=art(30,32,stack(box(3,27,24,4,R.stone[2]),box(3,27,24,1,R.stone[3]),box(6,23,18,4,R.stone[1]),box(11,17,8,6,R.stone[2]),(x,y)=>{const a=Math.abs(x-14.5);return y>1&&y<18&&a<Math.min((y-1)*.8,(18-y)*.8,6)?(x<12?'#fff3b0':x<17?'#ffb52e':'#ff7f24'):null}));
  SPR.cactus=art(12,8,(x,y)=>x>2&&x<9?['#2c6b34','#3f9148','#5cb85c'][x<4?0:x<7?(x===5?0:1):2]:null);
}
let TRUNK=[],CANOPY=[],SNOWTOP=[],BRANCH=[],ROOT=null,CLOUD=[],GLOAMTOP=[];
function buildTrees(){
  const bark=(x,y,v)=>{const q=x-3;return R.trunk[q===0||q===7?0:(q===2||q===5)&&hash(q,(y>>1)+v*5)>.35?0:q===1?3:q<5?2:1]};
  TRUNK=[0,1,2].map(v=>art(14,8,(x,y)=>x>2&&x<11?bark(x,y,v):null,null));
  ROOT=art(22,8,(x,y)=>{const a=Math.abs(x-10.5),w=4+(y>3?(y-3)*1.1+hash(x,2):0);return a<w?a>w-1.2?R.trunk[0]:R.trunk[x<9?3:x<13?2:1]:null},null);

  const puffs=(g,list)=>(x,y)=>{for(let i=list.length-1;i>=0;i--){const[cx,cy,r]=list[i],a=(x-cx)/r,b=(y-cy)/r*1.12,d=a*a+b*b;if(d>1)continue;
    const l=-a*.45-b*.75+(1-d)*.35+(hash(x>>1,(y>>1)+i)-.5)*.55+(i/list.length-.5)*.5;return g[d>.8&&b>0?0:l>.62?3:l>.1?2:l>-.45?1:0]}return null};
  const top=(g,s)=>{const l=[];for(let i=0;i<9;i++){const a=i/9*TAU+hash(i,s);l.push([24+Math.cos(a)*14,23+Math.sin(a)*12,7+hash(i,s+3)*2.6])}for(let i=0;i<6;i++){const a=i/6*TAU+hash(i,s+6);l.push([24+Math.cos(a)*7,21+Math.sin(a)*6,7+hash(i,s+8)*2])}l.push([22,18,8]);l.sort((p,q)=>q[1]-p[1]);return art(48,46,puffs(g,l),'#0c331b')};
  const G1=['#14602c','#1f8c3e','#36b350','#7cdd66'],G2=['#1a6a2a','#2c9639','#4ebb48','#9be262'],G3=['#0f5a36','#16824b','#2da963','#71d68a'];
  CANOPY=[top(G1,1),top(G2,5),top(G3,8)];GLOAMTOP=[top(['#341a52','#5b3184','#8450b4','#b586e0'],3),top(['#2c1b54','#4b338a','#7154b8','#a58ce4'],7)];
  SPR.orb=art(14,15,stack(ball(6.5,7,5.6,5.8,['#3d1f5e','#7a3fb4','#b56cf0','#f0d0ff']),box(4,12,6,2,'#2c2440')));
  BRANCH=[G1,G2,G3].map((g,i)=>art(22,18,stack((x,y)=>x<12&&Math.abs(y-12+x*.3)<1.1?R.trunk[y%2?1:2]:null,puffs(g,[[15,10,5],[11,7,5],[17,6,4.4],[13,4.5,3.6+i*.2]])),'#0c331b'));
  SNOWTOP=[0,1].map(s=>art(36,48,(x,y)=>{const a=Math.abs(x-17.5);if(y<2||y>44)return null;const t=(y-2)%11,w=2+(y-2)*.28+t*.5;if(a>w)return null;return t<3+hash(x,s)*2&&y>3||y<6?(x>18?'#c3d6ec':'#ffffff'):['#123f3c','#1b5a50','#2a7a66'][a>w-2?0:hash(x>>1,y>>1)>.5?2:1]},'#0c2a2c'));
  CLOUD=[0,1,2].map(s=>{const l=[];for(let i=0;i<9;i++){const t=i/8;l.push(ball(6+t*38,15-Math.sin(t*Math.PI)*(4+hash(i,s)*5),4+Math.sin(t*Math.PI)*(3+hash(i,s+4)*3),4+Math.sin(t*Math.PI)*3,['#b9cdec','#d8e5f8','#f1f6ff','#ffffff']))}const f=stack(...l);return art(50,22,(x,y)=>y<18?f(x,y):null,null)});
  SPR.pots=[0,1,2].map(i=>{const r=[['#5c3a24','#8f5c38','#b97c4c','#dca878'],['#3f4658','#626c86','#8b96b4','#bcc6de'],['#5a2c2c','#8c4640','#b8665a','#e0988a']][i];return art(11,12,stack(ball(5,7,4.4,4,r),box(3,1,5,2,r[2]),box(3,1,5,1,r[3]),(x,y)=>y===7&&x>1&&x<9&&x%2?r[0]:null))});
  SPR.sapling=art(8,12,stack(box(3,5,1,6,R.trunk[2]),ball(3.5,4,2.8,3,R.grass)));
  SPR.star=art(13,13,(x,y)=>{const a=Math.atan2(y-6,x-6)+Math.PI/2,d=Math.hypot(x-6,y-6);return d<2.6+2.8*Math.abs(Math.cos(a*2.5))**1.5?(d<2?'#ffffff':d<4?'#fff08a':'#f3c93a'):null},'#7a5a10');
}

const HILLS={};
function buildHills(){
  const set=(name,cols,kind)=>HILLS[name]=[0,1,2].map(L=>{
    const w=512,h=200,c=cv(w,h),col=cols[L],H=[];
    for(let x=0;x<w/2;x++){const a=x/(w/2)*TAU;H[x]=L===0?60+Math.abs(Math.sin(a*2+1))*-34+Math.sin(a*5)*9+Math.sin(a*13)*4:L===1?74+Math.sin(a*2+2)*13+Math.sin(a*5+1)*6:88+Math.sin(a*3)*9+Math.sin(a*7)*4}
    for(let x=0;x<w/2;x++){let top=H[x];if(L&&kind==='tree'){const p=L===1?5:9,k=(x%p)-p/2,r=hash((x/p)|0,L);top-=Math.max(0,(L===1?9:17)*(.6+r*.5)-Math.abs(k)*(L===1?3:3.4)-((H[x]|0)%2))}
      top=Math.round(top);
      for(let y=top;y<h/2;y++){const d=y-top;let k=col[d<2?2:d<9&&hash(x,y)>.6?1:(d<24?1:0)];if(L===0&&kind!=='dune'&&d<7+hash(x,3)*7)k=kind==='snow'?'#f4f8ff':mix(col[2],'#ffffff',.35);c.g.fillStyle=k;c.g.fillRect(x*2,y*2,2,2)}}
    return c});
  set('forest',[['#7d9fd6','#8badde','#9dbce8'],['#3f8f7c','#4ba288','#5cb696'],['#256b45','#2f8050','#3f9a5c']],'tree');
  set('gloam',[['#6d62a8','#7c70b8','#9488cc'],['#4e3a7c','#5c478e','#7259a8'],['#332452','#402e66','#553f82']],'tree');
  set('snow',[['#8fa8d8','#a3b9e2','#c4d4f0'],['#6f93bf','#8fb0d4','#dcebfa'],['#47708f','#5b88a6','#e8f3fd']],'snow');
  set('desert',[['#c99a78','#d6aa84','#e6bf98'],['#c88f52','#d6a262','#e8bb78'],['#b87a3c','#c88c48','#dfa860']],'dune');
}
const GLOW={};
function buildGlows(){for(const[k,c]of Object.entries({fire:'255,150,50',cyan:'80,220,255',violet:'180,120,255',gold:'255,220,110',red:'255,70,50',green:'110,255,200'})){const g=cv(64,64),r=g.g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${c},.75)`);r.addColorStop(.35,`rgba(${c},.28)`);r.addColorStop(1,`rgba(${c},0)`);g.g.fillStyle=r;g.g.fillRect(0,0,64,64);GLOW[k]=g}}

const diag=f=>(x,y)=>f((x+15-y)/2,(x-15+y)/2);
const IC={
  sword:(r,h='#8a5a2c')=>art(16,16,diag((a,b)=>{const c=Math.abs(b);if(a>=5&&a<=14.5&&c<=1.1-Math.max(0,a-13)*.6)return r[b<-.3?3:b>.3?1:2];if(a>=3.6&&a<5&&c<3.2)return r[0];if(a>=.8&&a<4&&c<.8)return h;return null})),
  pick:r=>art(16,16,diag((a,b)=>{const c=Math.abs(b),m=12-b*b*.09;if(c<7&&Math.abs(a-m)<1.25)return r[a>m+.4?3:a>m-.5?2:1];return a>.6&&a<12&&c<.8?R.wood[a%3<1?1:3]:null})),
  axe:r=>art(16,16,diag((a,b)=>{if(a>8.4&&a<13.8&&b<.4&&b>-5.6&&Math.abs(a-11)<1.4-b*.36)return r[b<-4?3:b<-2?2:1];return a>.6&&a<13.6&&Math.abs(b)<.8?R.wood[a%3<1?1:3]:null})),
  bomb:()=>art(16,16,stack(ball(7,9.5,4.8,4.8,['#17181f','#2a2d3a','#4a4f63','#8b93b0']),box(9,3,2,3,'#8b6a3c'),box(11,1,2,2,'#ffb52e'))),
  acorn:()=>art(16,16,stack(ball(7.5,10,3.2,4,R.wood),ball(7.5,6.6,4.2,2.4,['#4a301f','#69452b','#86593a']),box(7,2,1,3,'#4a301f'))),
  hammer:r=>art(16,16,diag((a,b)=>{const c=Math.abs(b);if(a>9&&a<13.4&&c<4.3)return r[a>12.3?3:c>3?1:2];return a>.6&&a<10&&c<.8?R.wood[2]:null})),
  bow:r=>art(16,16,diag((a,b)=>{const c=Math.abs(b),m=11.5-b*b*.11;if(c<7.6&&Math.abs(a-m)<1)return r[c>6?3:c<2?1:2];return c<7&&Math.abs(a-5.6)<.45?'#eee8d8':null})),
  staff:(r,g)=>art(16,16,diag((a,b)=>{const d=Math.hypot(a-12,b);if(d<2.6)return g[d<1?3:b<0?2:1];if(d<3.6&&a<12.6)return r[2];return a>.6&&a<10&&Math.abs(b)<.8?r[1]:null})),
  bar:r=>art(16,16,(x,y)=>{const t=y-5;if(t<0||t>6)return null;const l=3.5-t*.35,w=9+t*.7;return x>=l&&x<=l+w?r[t<2?3:t<5?2:1]:null}),
  ore:r=>art(16,16,stack(ball(5.5,9.5,4,3.6,r),ball(10.5,10,3.8,3.4,r),ball(8,6,3.8,3.6,r))),
  blob:r=>art(16,16,ball(7.5,9,5.6,4.8,r)),
  potion:r=>art(16,16,stack(ball(7.5,9.5,4.8,4.6,['#8fb5d8','#cfe6f8']),(x,y)=>y>8&&Math.hypot(x-7.5,(y-9.5)*1.05)<4?r[x<6?3:y>11?1:2]:null,box(6,2,3,4,'#cfe6f8'),box(6,1,3,2,R.wood[2]))),
  helm:r=>art(16,16,stack(ball(7.5,8,5.6,5.6,r),(x,y)=>y>8&&x>7&&x<12?'#1c1424':y===7&&x>2&&x<13?r[3]:null)),
  body:r=>art(16,16,stack(box(4,3,8,10,r[2]),box(2,3,3,4,r[1]),box(11,3,3,4,r[1]),box(4,3,8,1,r[3]),box(7,5,1,7,r[0]),box(6,3,4,2,'#1c1424'))),
  legs:r=>art(16,16,stack(box(4,2,8,4,r[2]),box(4,6,3,8,r[2]),box(9,6,3,8,r[1]),box(4,2,8,1,r[3]),box(3,12,4,2,r[0]),box(9,12,4,2,r[0]))),
  arrow:(h='#dfe5f5')=>art(16,16,diag((a,b)=>{const c=Math.abs(b);if(a>11&&c<(14.5-a)*.8)return h;if(a<4&&a>1&&c<1.8&&c>.2)return'#e8574a';return a>1&&a<12&&c<.6?R.wood[3]:null})),
  gem:r=>art(16,16,(x,y)=>{const a=Math.abs(x-7.5);return y>1&&y<14&&a<Math.min((y-1)*.9,(14-y)*.9,5)?r[x<6?3:x<9?2:1]:null}),
  wings:r=>art(16,16,(x,y)=>{const a=Math.abs(x-7.5);return a>.6&&a<7&&y>3+(7-a)*.3&&y<9+(7-a)*.6-((a|0)%2)*2?r[a>5?3:a>2?2:1]:null}),
  boots:r=>art(16,16,stack(box(3,3,4,9,r[2]),box(3,9,7,4,r[1]),box(3,3,4,1,r[3]),box(8,5,3,5,r[3]))),
  ring:r=>art(16,16,(x,y)=>{const d=Math.hypot(x-7.5,y-9);if(Math.hypot(x-7.5,y-3.5)<2.2)return'#62e070';return d<5&&d>3?r[x<7?3:1]:null}),
  lantern:r=>art(16,16,stack(box(5,1,6,1,R.steel[1]),box(4,3,8,2,R.steel[2]),box(5,5,6,7,r[2]),box(7,6,2,4,r[3]),box(4,12,8,2,R.steel[1]))),
  hook:()=>art(16,16,stack(diag((a,b)=>a>1&&a<10&&Math.abs(b+Math.sin(a*1.4)*.8)<.7?R.grass[1]:null),(x,y)=>{const d=Math.hypot(x-10,y-5);return d<4.4&&d>2.6&&!(x<9&&y>5)?R.steel[2]:null})),
  mirror:()=>art(16,16,stack(diag((a,b)=>a>.6&&a<7&&Math.abs(b)<1?R.gold[1]:null),ball(9.5,5.5,5,5,R.gold),ball(9.5,5.5,3.4,3.4,['#2a55d6','#5aa0ff','#a8e0ff','#ffffff']))),
  shoe:()=>art(16,16,(x,y)=>{const d=Math.hypot(x-7.5,(y-8)*.95);return d<6&&d>3&&!(y>9&&Math.abs(x-7.5)<3)?R.gold[x<7?3:(x+y)%5===0?0:2]:null}),
  key:()=>art(16,16,diag((a,b)=>{const d=Math.hypot(a-11.5,b);if(d<3.4&&d>1.4)return R.gold[b<0?3:2];if(a>2&&a<9&&Math.abs(b)<.9)return R.gold[2];return a>2&&a<5&&b>0&&b<3&&(a|0)%2===0?R.gold[1]:null})),
  flail:()=>art(16,16,stack(diag((a,b)=>a>.6&&a<6&&Math.abs(b)<.9?R.wood[2]:a>=6&&a<9&&Math.abs(b)<.8?((a*2|0)%2?R.steel[3]:R.steel[1]):null),ball(11,4.5,3.8,3.8,R.bronze.slice(1)))),
  book:()=>art(16,16,stack(box(3,2,10,12,'#1b2a4e'),box(4,2,9,11,'#2b427a'),box(4,13,9,1,'#f3eedb'),ball(8,7,2.6,2.6,R.ghost),box(3,2,1,12,'#e8c870'))),
  shield:()=>art(16,16,(x,y)=>{const a=Math.abs(x-7.5);if(y<2||a>5.5-Math.max(0,y-8)*.9)return null;return a<1||y===6?R.gold[2]:a>4.4-Math.max(0,y-8)*.9?R.steel[3]:R.dbrick[x<8?3:2]}),
  candle:()=>art(16,16,stack(box(5,7,6,7,'#f3eedb'),box(5,7,2,7,'#ffffff'),box(4,13,8,2,R.gold[1]),ball(7.5,4,2,3,R.ghost))),
  monocle:()=>art(16,16,stack((x,y)=>{const d=Math.hypot(x-7,y-6.5);return d<5&&d>3.4?R.gold[2]:d<=3.4?(x+y<11?'#e6fdff':'#7fb4d8'):null},(x,y)=>y>10&&Math.abs(x-11-Math.sin(y)*.8)<.8?R.gold[1]:null)),
  feather:()=>art(16,16,diag((a,b)=>{const w=Math.sin(clamp((a-2)/12,0,1)*Math.PI)*3.2;if(a<15&&a>0&&Math.abs(b)<.5)return R.gold[2];return a>2&&a<14&&Math.abs(b)<w?(Math.floor(a*1.5+Math.abs(b))%4===0?'#8fc4ff':b<0?'#ffffff':'#d0e4ff'):null})),
  bolt:()=>art(16,16,(x,y)=>{const q=y<7?10-y*.6:y<9?11.5-(y-7)*4:8-(y-9)*.8;return y>0&&y<15&&Math.abs(x-q)<(y>6&&y<9?3:1.8)?(x<q?'#ffffff':'#ffe27a'):null}),
  coin:()=>art(16,16,stack(ball(7.5,8,5,5,R.gold),box(7,5,2,6,R.gold[0]))),
  bone:()=>art(16,16,diag((a,b)=>{const c=Math.abs(b);return(a>3&&a<12&&c<1.1)||((Math.abs(a-3)<1.6||Math.abs(a-12)<1.6)&&Math.abs(c-1.6)<1.5)?R.bone[b<0?3:2]:null}))
};
