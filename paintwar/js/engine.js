/* 물감 대격돌 · 게임 규칙 (큰 화면 한 곳에서만 계산해요) */
(function(){'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
const ULT=8;const LAST=60; // 마지막 1분은 점수 가리기
const award=c=>c>=5?3:c>=3?2:1;
class Game{
  constructor(o){this.o=Object.assign({mode:'vs',names:['1반','2반'],mins:10,even:true,events:true,lastHide:true},o);this.pl={};this.ph='lobby';this.fx=[];this.rj=[];this.ids=0;this.num=0;this.sh=[];this.sg=[];this.mv=new Map();this.miss={};this.W=20;this.H=12;this.board()}
  size(){const n=Object.keys(this.pl).length;[this.W,this.H]=n<=16?[20,12]:n<=34?[24,14]:[30,17]}
  board(){const{W,H}=this;this.g=new Uint8Array(W*H);this.gold=new Set();this.box=new Set();this.base=[new Set(),new Set()];const m=H/2|0;
    for(let y=m-2;y<=m+1;y++)for(let x=0;x<3;x++){this.g[y*W+x]=1;this.g[y*W+W-1-x]=2;if(y>=m-1&&y<=m&&x<2){this.base[0].add(y*W+x);this.base[1].add(y*W+W-1-x)}}}
  nb(i){const W=this.W,x=i%W,o=[];if(x)o.push(i-1);if(x<W-1)o.push(i+1);if(i>=W)o.push(i-W);if(i<W*(this.H-1))o.push(i+W);return o}
  /* 방패: 가운데에서 2칸 안쪽의 우리 땅은 상대가 칠할 수 없어요 */
  held(t,i){if(!this.sh.length||this.g[i]!==3-t)return false;const W=this.W;return this.sh.some(s=>s.t===3-t&&Math.abs(s.i%W-i%W)<=2&&Math.abs((s.i/W|0)-(i/W|0))<=2)}
  can(t,i){return i>=0&&i<this.g.length&&this.g[i]!==t&&!this.held(t,i)&&!this.base[2-t].has(i)&&this.nb(i).some(j=>this.g[j]===t)}
  front(t){const o=[];for(let i=0;i<this.g.length;i++)if(this.can(t,i))o.push(i);return o}
  size_(t){return Object.values(this.pl).filter(p=>p.tm===t&&p.on).length}
  join(id,nm,tm,av){const hf=Array.isArray(av)?[Math.abs(av[0]|0)%8,Math.abs(av[1]|0)%4]:null;let p=this.pl[id];nm=String(nm||'').replace(/[<>&"]/g,'').trim().slice(0,8)||'물감이';
    if(!p){if(this.ph==='reveal'||this.ph==='end')return null;const a=Object.values(this.pl).filter(x=>x.tm===1).length,b=Object.values(this.pl).filter(x=>x.tm===2).length;
      if(Object.keys(this.pl).length>=90)return null;if(this.o.mode==='one'||(tm!==1&&tm!==2))tm=a<=b?1:2;p=this.pl[id]={id,num:++this.num,av:hf||[R(0,7),R(0,3)],ul:0,rd:0,ws:0,sgAt:0,nm,tm,ok:0,no:0,cb:0,mx:0,cells:0,wrap:0,box:0,bud:0,last:0,seen:Date.now(),on:true}}
    else{p.nm=nm;if(hf)p.av=hf;if(this.ph==='lobby'&&this.o.mode!=='one'&&(tm===1||tm===2))p.tm=tm}
    p.on=true;p.seen=Date.now();return p}
  move(id){const p=this.pl[id];if(p)p.tm=3-p.tm}
  kick(id){delete this.pl[id]}
  start(){this.size();this.board();this.ph='count';this.tl=3.6;this.dur=this.o.mins*60;this.t=0;this.ev=null;this.nextEv=Math.min(70,this.dur*.16);this.bag=[];this.nextBox=5;this.acc=[0,0,0];this.fz=[0,0,0];this.sh=[];this.sg=[];this.mv.clear();for(const p of Object.values(this.pl)){p.ul=0;p.ws=0;p.last=Date.now()}this.ch=[0,2,2];this.cheer=[0,0,0];this.tmo=0;this.tq=null;this.fx.push({k:'ready'})}
  score(){let a=0,b=0;for(let i=0;i<this.g.length;i++){const v=this.gold.has(i)?3:1;if(this.g[i]===1)a+=v;else if(this.g[i]===2)b+=v}return[a,b]}
  hidden(){return this.o.lastHide&&this.ph==='play'&&this.tl<=LAST}
  set(t,i,p){if(this.g[i]===t||this.base[2-t].has(i)||this.held(t,i))return 0;this.g[i]=t;if(p){p.cells++}if(this.box.has(i)){this.box.delete(i);this.q.push(i)}return 1}
  paint(t,cells,p){this.q=[];if(p&&cells.length)this.mv.set(p.num,cells[0]);let n=0;for(const i of cells)n+=this.set(t,i,p);let depth=0;
    while(this.q.length&&depth++<4){const i=this.q.shift();this.open(t,i,p)}this.q=[];this.wrap(t,p);return n}
  open(t,i,p){const W=this.W,H=this.H,x=i%W,y=i/W|0,r=Math.random();let k=r<.38?'bomb':r<.60?'line':r<.82?'ice':'dud';if(p)p.box++;const c=[];
    if(k==='bomb'){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(x+a>=0&&x+a<W&&y+b>=0&&y+b<H)c.push((y+b)*W+x+a)}
    let d=0;if(k==='line'){d=R(0,1);for(let a=0;a<(d?H:W);a++)c.push(d?a*W+x:y*W+a)}
    if(k==='ice')this.fz[3-t]=Math.max(this.fz[3-t],3);
    this.fx.push({k,t,i,d,p:p&&p.id,n:p&&p.nm});for(const j of c)this.set(t,j,p)}
  wrap(t,p){const W=this.W,H=this.H,N=W*H,see=new Uint8Array(N),st=[];const add=i=>{if(!see[i]&&this.g[i]!==t){see[i]=1;st.push(i)}};
    for(let x=0;x<W;x++){add(x);add(N-1-x)}for(let y=0;y<H;y++){add(y*W);add(y*W+W-1)}for(const b of this.base[2-t])add(b);
    while(st.length)for(const j of this.nb(st.pop()))add(j);
    const c=[];for(let i=0;i<N;i++)if(!see[i]&&this.g[i]!==t&&!this.held(t,i))c.push(i);if(!c.length)return;
    for(const i of c){this.g[i]=t;if(this.box.has(i)){this.box.delete(i);if(p)p.box++;this.q.push(i)}}
    if(p){p.cells+=c.length;p.wrap+=c.length}if(c.length>=2)this.fx.push({k:'wrap',t,c:c.length,i:c[c.length>>1],p:p&&p.id,n:p&&p.nm});
    let d=0;while(this.q.length&&d++<3)this.open(t,this.q.shift(),p)}
  answer(id,ok,m,again,z){const p=this.pl[id];if(!p||this.ph!=='play'||this.paused||this.tmo>0)return;const now=Date.now();if(now-p.last<700)return;p.last=p.seen=now;p.on=true;
    if(z&&this.tq&&this.tq.n===z&&this.tq.t===p.tm&&!this.tq.dn.includes(id)){const q=this.tq;q.dn.push(id);if(ok&&++q.pr>=q.go){this.fx.push({k:'tqok',t:q.t});this.blast(q.t);this.tq=null}}
    if(ok){p.ok++;p.ws=0;p.cb++;p.mx=Math.max(p.mx,p.cb);p.ul=Math.min(ULT,p.ul+1);const re=again&&p.rd<p.no;if(re)p.rd++;p.bud=Math.min(14,p.bud+award(p.cb)*(this.ev&&this.ev.k==='x2'?2:1)+(re?1:0)+(this.cheer[p.tm]>0?1:0));if(p.cb===3||p.cb===5||p.cb===10||p.cb===15||p.cb===20)this.fx.push({k:'combo',t:p.tm,c:p.cb,n:p.nm,p:p.id});
      if(this.ev&&this.ev.k==='coop'&&!this.ev.dn[p.tm]&&++this.ev.pr[p.tm]>=this.ev.go[p.tm]){this.ev.dn[p.tm]=1;this.blast(p.tm)}}
    else{p.no++;p.cb=0;p.ws++}
    if(m&&m.q){const q=String(m.q).slice(0,70),k=p.tm+'|'+q,e=this.miss[k]=this.miss[k]||{q,t:p.tm,a:String(m.a||'').slice(0,30),s:String(m.s||'').slice(0,10),n:0};e.n++}}
  brush(id,cells){const p=this.pl[id];if(!p||this.ph!=='play'||this.paused||this.tmo>0||!Array.isArray(cells))return;p.seen=Date.now();let bad=0;
    for(const i of cells.slice(0,8)){if(p.bud<=0)break;if(!Number.isInteger(i)||!this.can(p.tm,i)){if(this.g[i]!==p.tm||true)bad++;continue}p.bud--;this.paint(p.tm,[i],p);this.even(p.tm)}
    if(bad)this.rj.push([id,bad])}
  /* 균형 맞추기: 인원이 적거나 많이 지고 있는 팀은 가끔 한 칸 더 칠해져요 */
  even(t){if(!this.o.even)return;const a=this.size_(t),b=this.size_(3-t);let k=a&&b>a?Math.min(1.5,b/a-1):0;const s=this.score(),me=s[t-1]/(s[0]+s[1]||1);k+=Math.max(0,Math.min(1.6,(.47-me)*7));this.acc[t]+=k;
    while(this.acc[t]>=1){this.acc[t]--;const f=this.front(t);if(!f.length)break;const e=f.filter(i=>this.g[i]);this.paint(t,[P(e.length?e:f)],null)}}
  /* 필살기: 정답 8개를 모으면 한 번 */
  ult(id,k,i){const p=this.pl[id];if(!p||this.ph!=='play'||this.paused||this.tmo>0||p.ul<ULT||this.fz[p.tm]>0)return;const t=p.tm,W=this.W,H=this.H,N=W*H;if(k!=='rain'&&!(Number.isInteger(i)&&i>=0&&i<N))return;p.ul=0;p.seen=Date.now();
    if(k==='rocket'){const x=i%W,y=i/W|0,c=[i];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if((a||b)&&x+a>=0&&x+a<W&&y+b>=0&&y+b<H)c.push((y+b)*W+x+a);this.fx.push({k,t,i,p:id,n:p.nm});this.paint(t,c,p)}
    else if(k==='shield'){this.sh.push({t,i,tl:10});this.fx.push({k,t,i,p:id,n:p.nm})}
    else if(k==='rain'){const f=[];for(let j=0;j<N;j++)if(this.g[j]!==t&&!this.base[2-t].has(j)&&!this.held(t,j))f.push(j);const c=[];while(c.length<7&&f.length)c.push(f.splice(R(0,f.length-1),1)[0]);this.fx.push({k,t,c,p:id,n:p.nm});if(c.length)this.paint(t,c,p)}
    else p.ul=ULT}
  /* 담임 찬스: 팀마다 두 번 */
  chance(t,k,q){if(this.ph!=='play'||this.paused||this.tmo>0||!(this.ch[t]>0)||(k==='tq'&&(this.tq||!q)))return false;this.ch[t]--;
    if(k==='cheer')this.cheer[t]=20;else if(k==='time')this.tmo=30;else{this.tqn=(this.tqn||0)+1;this.tq={n:this.tqn,t,q,tl:45,mx:45,pr:0,go:Math.max(1,Math.ceil(this.size_(t)*.7)),dn:[]}}this.fx.push({k:'ch',w:k,t});return true}
  /* 칭찬 한 방: 필살기를 바로 채워 줘요 */
  praise(id){const p=this.pl[id];if(!p||this.ph!=='play')return;p.ul=ULT;this.fx.push({k:'praise',t:p.tm,n:p.nm,p:id})}
  /* 도움이 필요한 학생 (선생님 화면에서만 써요) */
  help(p){if(this.ph!=='play'||!p.on||this.paused||this.tmo>0)return'';const s=Math.round((Date.now()-Math.max(p.last,this.go||0))/1000);return p.ws>=3?`${p.ws}번 연속 틀렸어요`:s>=45?`${s}초째 답이 없어요`:''}
  /* 팀 신호: 같은 팀 학생 화면에만 보여요 */
  sign(id,k,i){const p=this.pl[id],n=Date.now();if(!p||this.ph!=='play'||n-p.sgAt<8000||!['go','def','wrap'].includes(k)||!(Number.isInteger(i)&&i>=0&&i<this.g.length))return;p.sgAt=p.seen=n;const L=this.sg.filter(s=>s.t===p.tm);if(L.length>=3)this.sg.splice(this.sg.indexOf(L[0]),1);this.sg.push({t:p.tm,i,k,n:p.nm,tl:9})}
  blast(t){const W=this.W,H=this.H;for(let k=0;k<3;k++){const f=this.front(t),e=f.filter(i=>this.g[i]===3-t);const i=P(e.length&&Math.random()<.7?e:f);if(i==null)return;const x=i%W,y=i/W|0,c=[];
      for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)+Math.abs(b)<4&&x+a>=0&&x+a<W&&y+b>=0&&y+b<H)c.push((y+b)*W+x+a);this.fx.push({k:'boom',t,i,f:k===0?1:0});this.paint(t,c,null)}}
  spawnBox(){const lim=this.W*this.H>300?8:6;if(this.box.size>=lim)return;const[a,b]=this.score();let c=[];const lose=a<b?1:2;if(Math.random()<.55)for(const i of this.front(lose))for(const j of this.nb(i))if(this.g[j]!==lose&&!this.box.has(j)&&!this.base[2-lose].has(j))c.push(j);
    if(!c.length)for(let i=0;i<this.g.length;i++)if(!this.g[i]&&!this.box.has(i))c.push(i);if(!c.length)for(let i=0;i<this.g.length;i++)if(!this.base[0].has(i)&&!this.base[1].has(i)&&!this.box.has(i))c.push(i);
    // 이미 누군가의 땅이면 상대만 열 수 있어요
    this.box.add(P(c))}
  event(force){if(!this.bag.length){this.bag=['gold','x2','coop'].sort(()=>Math.random()-.5)}const k=force||this.bag.shift(),W=this.W,H=this.H;
    if(k==='gold'){let b=null;for(let q=0;q<40;q++){const x=R(W*.3|0,(W*.7|0)-3),y=R(0,H-3),c=[];let v=[0,0,0];for(let a=0;a<3;a++)for(let d=0;d<3;d++){const i=(y+d)*W+x+a;c.push(i);v[this.g[i]]++}if(c.some(i=>this.gold.has(i)))continue;const s=-Math.abs(v[1]-v[2])*2+v[0]*.3+Math.random();if(!b||s>b.s)b={s,c}}
      if(!b)return;b.c.forEach(i=>this.gold.add(i));this.ev={k,tl:14,mx:14};this.fx.push({k:'gold',i:b.c[4]})}
    else if(k==='x2'){this.ev={k,tl:30,mx:30};this.fx.push({k})}
    else{const go=[0,1,2].map(t=>t&&Math.max(5,Math.min(40,Math.round(this.size_(t)*1.8))));this.ev={k,tl:45,mx:45,go,pr:[0,0,0],dn:[0,0,0]};this.fx.push({k,go})}}
  step(dt){if(this.paused)return;if(this.tmo>0){this.tmo=Math.max(0,this.tmo-dt);if(!this.tmo){this.go=Date.now();this.fx.push({k:'go2'})}return}
    if(this.ph==='count'){this.tl-=dt;if(this.tl<=0){this.ph='play';this.tl=this.dur;this.go=Date.now();this.fx.push({k:'go'})}return}
    if(this.ph!=='play')return;for(const t of[1,2])this.cheer[t]=Math.max(0,this.cheer[t]-dt);if(this.tq&&(this.tq.tl-=dt)<=0){this.fx.push({k:'tqno',t:this.tq.t});this.tq=null}const was=this.tl;this.tl-=dt;this.t+=dt;for(const t of[1,2])this.fz[t]=Math.max(0,this.fz[t]-dt);for(const L of[this.sh,this.sg])for(let k=L.length;k--;)if((L[k].tl-=dt)<=0)L.splice(k,1);
    if(this.o.lastHide&&was>LAST&&this.tl<=LAST)this.fx.push({k:'last'});
    if((this.nextBox-=dt)<=0){this.spawnBox();this.nextBox=R(7,13)}
    if(this.ev){if((this.ev.tl-=dt)<=0||(this.ev.k==='coop'&&this.ev.dn[1]&&this.ev.dn[2])){this.ev=null}}
    else if(this.o.events&&(this.nextEv-=dt)<=0&&this.tl>LAST+32){this.event();this.nextEv=this.dur<400?55:R(80,105)}
    for(const p of Object.values(this.pl))if(p.bot)this.bot(p,dt);else if(p.on&&Date.now()-p.seen>45000)p.on=false;
    if(this.tl<=0){this.tl=0;this.finish()}}
  finish(){this.ph='reveal';this.ev=null;this.tq=null;this.sc=this.score();this.win=this.sc[0]===this.sc[1]?0:this.sc[0]>this.sc[1]?1:2;this.fx.push({k:'over'})}
  /* AI 봇 */
  addBots(a,b){const N=['초코','구름','하늘','보리','땅콩','모카','별이','감자','콩이','달이','호두','라떼','젤리','밤톨','솜이','두부','망고','버찌','자두','포도'];let k=0;[a,b].forEach((n,t)=>{for(let i=0;i<n;i++){const id='bot'+(this.ids++),p=this.join(id,N[k++%N.length]);p.tm=t+1;p.bot={w:R(3,9),sk:.72+Math.random()*.2,sp:.8+Math.random()*.5}}})}
  bot(p,dt){if(this.fz[p.tm]>0)return;if((p.bot.w-=dt)>0)return;p.bot.w=(5+Math.random()*7)*p.bot.sp;p.last=0;const ok=Math.random()<p.bot.sk;this.answer(p.id,ok,null,false,this.tq&&this.tq.t===p.tm&&!this.tq.dn.includes(p.id)?this.tq.n:0);if(!ok)return;let n=p.bud;const c=[];
    while(n-->0){const f=this.front(p.tm);if(!f.length)break;let b=null;for(let k=0;k<9;k++){const i=P(f),x=i%this.W,own=this.nb(i).filter(j=>this.g[j]===p.tm).length;let s=Math.random()*2+(this.g[i]?1.3:0)+(this.gold.has(i)?5:0)+own*.35+(p.tm===1?x:this.W-1-x)/this.W*1.5;if(this.box.has(i))s+=8;else if(this.nb(i).some(j=>this.box.has(j)))s+=3;if(!b||s>b.s)b={s,i}}p.bud=Math.max(p.bud,1);this.brush(p.id,[b.i])}p.bud=0;p.seen=Date.now();if(p.ul>=ULT&&Math.random()<.4){const f=this.front(p.tm),k=P(['rocket','shield','rain']);if(f.length)this.ult(p.id,k,k==='rocket'?P(f):this.nb(P(f)).find(j=>this.g[j]===p.tm)??f[0])}}
  /* 모두에게 보내는 지금 상태 */
  snap(){const h=this.hidden(),e=this.ev;const o={t:'s',ph:this.ph,tl:Math.max(0,Math.round((this.tl||0)*10)/10),W:this.W,H:this.H,g:String.fromCharCode(...Array.from(this.g,v=>48+v)),b:[...this.box],au:[...this.gold],n:[this.size_(1),this.size_(2)],sc:h?null:this.score(),fz:[+(this.fz?.[1]||0).toFixed(1),+(this.fz?.[2]||0).toFixed(1)],ps:this.paused?1:0};if(this.tmo>0)o.tmo=Math.ceil(this.tmo);if(this.cheer&&(this.cheer[1]>0||this.cheer[2]>0))o.cr=[Math.ceil(this.cheer[1]),Math.ceil(this.cheer[2])];if(this.tq)o.tq={n:this.tq.n,t:this.tq.t,q:this.tq.q,tl:Math.ceil(this.tq.tl),mx:this.tq.mx,pr:this.tq.pr,go:this.tq.go};if(this.sh.length)o.sh=this.sh.map(s=>[s.t,s.i]);if(this.sg.length)o.sg=this.sg.map(s=>[s.t,s.i,s.k,s.n]);if(this.mv.size){o.mv=[...this.mv];this.mv.clear()}
    if(e)o.ev={k:e.k,tl:Math.ceil(e.tl),mx:e.mx,go:e.go,pr:e.pr,dn:e.dn};if(this.fx.length)o.fx=this.fx.splice(0).slice(-14);if(this.rj.length)o.rj=this.rj.splice(0);if(this.ph==='end'){o.win=this.win;o.sc=this.sc}return o}
  roster(){return Object.values(this.pl).map(p=>[p.num,p.nm,p.tm,p.av[0],p.av[1]])}
  awards(){const L=Object.values(this.pl).filter(p=>p.ok+p.no>0),top=(f,min)=>{const s=L.slice().sort((a,b)=>f(b)-f(a))[0];return s&&f(s)>=min?s:null};const used=new Set(),o=[];
    for(const[n,d,f,min,u]of[['땅 부자','칠한 칸',p=>p.cells,1,'칸'],['콤보왕','최고 연속 정답',p=>p.mx,2,'연속'],['포위왕','둘러싸서 뒤집은 칸',p=>p.wrap,2,'칸'],['상자왕','연 상자',p=>p.box,1,'개'],['다시 도전왕','다시 풀어 맞힌 문제',p=>p.rd,1,'문제'],['꾸준왕','푼 문제',p=>p.ok+p.no,3,'문제']]){const S=L.filter(p=>!used.has(p.id)).sort((a,b)=>f(b)-f(a))[0]||top(f,min);if(S&&f(S)>=min){used.add(S.id);o.push({n,d,nm:S.nm,tm:S.tm,v:f(S)+u})}}return o}
  save(){return JSON.stringify({o:this.o,pl:this.pl,num:this.num,ph:this.ph,W:this.W,H:this.H,g:[...this.g],au:[...this.gold],bx:[...this.box],tl:this.tl,ch:this.ch,dur:this.dur,t:this.t,nextEv:this.nextEv,miss:this.miss,sc:this.sc,win:this.win,at:Date.now()})}
  static load(s){const d=JSON.parse(s),G=new Game(d.o);G.W=d.W;G.H=d.H;G.board();Object.assign(G,{pl:d.pl,num:d.num||0,ph:d.ph,tl:d.tl,dur:d.dur,t:d.t,nextEv:d.nextEv,miss:d.miss||{},sc:d.sc,win:d.win,bag:[],nextBox:5,acc:[0,0,0],fz:[0,0,0],ev:null,ch:d.ch||[0,2,2],cheer:[0,0,0],tmo:0,tq:null,go:Date.now()});G.g=Uint8Array.from(d.g);G.gold=new Set(d.au);G.box=new Set(d.bx);return G}
}
window.PWGame=Game;window.PWULT=ULT;window.PWaward=award;window.PWLAST=LAST;
})();
