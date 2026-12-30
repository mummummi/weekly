let resume=null;try{resume=sessionStorage.giftG}catch{}
const $=q=>document.querySelector(q),A=n=>`art/${n}.webp`,pic=n=>`<img src="${A(n)}" alt="">`,app=$('#app');
/* 캐릭터 여섯. 고른 캐릭터와 이름은 V.who에 들어 있어요 */
const PET={dog:'몽이',bun:'소라',cat:'치즈',bear:'곰곰',panda:'두부',peng:'퐁퐁'};
const whoOf=p=>V?.who?.[p]||{c:p?'bun':'dog',n:p?'소라':'몽이'},CH={get 0(){return whoOf(0).c},get 1(){return whoOf(1).c}},NM={get 0(){return whoOf(0).n},get 1(){return whoOf(1).n}};
const clean=w=>{const c=Object.hasOwn(PET,w?.c)?w.c:'dog';return{c,n:String(w?.n||'').replace(/[<>&"'`\\]/g,'').trim().slice(0,6)||PET[c]}};
const ga=p=>{const n=NM[p],k=n.charCodeAt(n.length-1)-0xAC00;return n+(k>=0&&k<11172&&k%28?'이':'가')};
let mine={c:'dog',n:''};try{const m=JSON.parse(localStorage.giftWho||'null');if(m&&Object.hasOwn(PET,m.c))mine={c:m.c,n:String(m.n||'').slice(0,6)}}catch{}
const keep=()=>{try{localStorage.giftWho=JSON.stringify(mine)}catch{}};
const CARD=v=>(v>0?'p':'m')+Math.abs(v),CN={1:'사탕',2:'아이스크림',3:'케이크',4:'도넛',5:'보석',6:'게임기',7:'트로피',8:'왕관',9:'로켓',10:'보물 상자','-1':'냄새 양말','-2':'거미','-3':'똥','-4':'생선 가시','-5':'폭탄','-6':'유령','-7':'번개 구름','-8':'선인장','-9':'독버섯','-10':'블랙홀'},sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
const ITEM={double:['두 배 요술봉','내 카드 한 장의 점수를 두 배로 만들어요.','두 배로 만들 내 카드를 눌러요!'],trash:['쓰레기통','내 카드 한 장을 없애요.','없앨 내 카드를 눌러요!'],flip:['뒤집기','내 카드 한 장의 +와 −를 바꿔요.','뒤집을 내 카드를 눌러요!'],swap:['바꿔치기','내 카드 한 장을 상대 카드 한 장과 바꿔요. 상대 카드는 랜덤이에요.','상대에게 줄 내 카드를 눌러요!'],push:['떠넘기기','내 카드 한 장을 상대에게 줘 버려요.','떠넘길 내 카드를 눌러요!']};
const IMG=c=>c.it?'i_'+c.it:CARD(c.v),NMC=c=>c.it?ITEM[c.it][0]:CN[c.v],PT=c=>c.it?'아이템':sg(val(c)),face3=c=>`${pic(IMG(c))}<span>${NMC(c)}</span><b>${PT(c)}</b>${c.d?'<u>×2</u>':''}`,gb=c=>c.it?'it':val(c)>0?'g':'b',nm3=c=>`${NMC(c)} (${PT(c)})`;
const FACE={idle:'무표정',happy:'싱글벙글',sly:'씨익',sweat:'땀 뻘뻘'};
let me=0,V=null,eng=null,bot=null,net=null,code='',key='',lastHeard=0,solo=false,timers=[],actId=0,pend=null,sayT={},peerIn=false,guest=null,sel=null,face='idle',aim=null,useKey=0;
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t},clr=()=>timers.splice(0).forEach(clearTimeout),opp=()=>1-me;
/* ───── 소리 ───── */
let AC,mute=false;try{mute=localStorage.isleMute=='1'}catch{}
function tone(f,t=0,d=.16,type='triangle',v=.16,to){if(mute||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d+.02)}
const seq=(a,g=.09,d=.2,ty)=>a.forEach((f,i)=>tone(f,i*g,d,ty));
const SFX={tap:()=>tone(520,0,.08),get:n=>tone(520*Math.pow(1.0595,n*2),0,.13,'triangle',.2),bad:()=>tone(200,0,.25,'sawtooth',.1,90),good:()=>seq([523,659,784,1047]),sad:()=>seq([392,349,294],.16,.3),flip:()=>tone(300,0,.18,'sine',.2,700),storm:()=>{for(let i=0;i<6;i++)tone(70+Math.random()*40,i*.12,.4,'sawtooth',.09,45)},win:()=>seq([523,659,784,1047,784,1047,1319],.12,.35),msg:()=>seq([700,900],.06,.09),lock:()=>seq([440,660],.07,.12)};
addEventListener('pointerdown',()=>{try{AC??=new(window.AudioContext||webkitAudioContext)();AC.resume()}catch{}},true);
const sndIcon=()=>$('#snd').innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>${mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8c2 2 2 6 0 8M20 5c3 4 3 10 0 14"/>'}</svg>`;
$('#snd').onclick=()=>{mute=!mute;try{localStorage.isleMute=mute?'1':'0'}catch{}sndIcon()};sndIcon();
/* ───── 반짝이 ───── */
const cv=$('#fx'),cx=cv.getContext('2d');let P=[],raf=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,imgs={};
const im=n=>{if(!imgs[n]){imgs[n]=new Image;imgs[n].src=A(n)}return imgs[n]};
function burst(x,y,n,kind,sp=6){if(calm)return;const col=['#ffcf24','#ff6b57','#5fd07a','#7a8cff','#ffffff','#ff8fc0'];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.35+Math.random());P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.6,r:Math.random()*6,s:kind?26+Math.random()*22:6+Math.random()*8,l:1,k:kind,c:col[i%6]})}if(!raf)raf=requestAnimationFrame(step)}
function step(){if(cv.width!=app.clientWidth||cv.height!=app.clientHeight){cv.width=app.clientWidth;cv.height=app.clientHeight}cx.clearRect(0,0,cv.width,cv.height);
  P=P.filter(p=>(p.l-=.016)>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.985;p.r+=.08;cx.globalAlpha=Math.min(1,p.l*2);cx.save();cx.translate(p.x,p.y);cx.rotate(p.k?Math.sin(p.r)*.4:p.r);if(p.k)cx.drawImage(im(p.k),-p.s/2,-p.s/2,p.s,p.s);else{cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66)}cx.restore()}
  raf=P.length?requestAnimationFrame(step):0;if(!raf)cx.clearRect(0,0,cv.width,cv.height)}
const mid=(fy=.5)=>[app.clientWidth/2,app.clientHeight*fy];
/* ───── 화면 ───── */
function pose(p,k){const e=p==me?$('#me .bd'):$('#opp .bd');if(e.dataset.k==k+p)return;e.dataset.k=k+p;e.innerHTML=pic(CH[p]+'_'+k);e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function say(p,t){const e=p==me?$('#me'):$('#opp');e.querySelector('.say')?.remove();const s=document.createElement('div');s.className='say';s.textContent=t;e.append(s);clearTimeout(sayT[p]);sayT[p]=setTimeout(()=>s.remove(),3200);SFX.msg()}
function hud(b=[0,0]){$('#hud').hidden=false;$('#hud').innerHTML=`<div class="chip">${V.t} / ${TURNS}</div><div class="chip y">나 ${sg(V.score[me]-b[me])||0} : ${sg(V.score[opp()]-b[opp()])||0} ${NM[opp()]}</div>`;$('#me .nm').textContent=`나 (${NM[me]})`;$('#opp .nm').textContent=(solo?'':'친구 ')+NM[opp()]}
function big(t,s,c=''){document.querySelectorAll('.big').forEach(e=>e.remove());const d=document.createElement('div');d.className='big '+c;d.style.animationDuration=c.includes('res')?'2.7s':'';d.innerHTML=t+(s?`<small>${s}</small>`:'');$('#play').append(d);later(()=>d.remove(),c.includes('res')?2700:1900)}
const panel=h=>$('#mid').innerHTML=h?`<div class="panel">${h}</div>`:'';
const talk=a=>`<div class="talk">${a.map(t=>`<button data-say="${t}">${t}</button>`).join('')}</div>`;
/* ───── 카드 나누기·뽑기 모션 ───── */
const spot=e=>{const a=app.getBoundingClientRect(),b=e.getBoundingClientRect();return{x:b.left-a.left+b.width/2,y:b.top-a.top+b.height/2,w:b.width}};
const EASE='cubic-bezier(.25,.9,.35,1)';
/* 카드 한 장이 from에서 to로 휘어 날아가요. v가 있으면 뒤집을 수 있는 앞면이 붙어요 */
function flyCard(from,to,v,ms=520){
  const e=document.createElement('div');e.className='card3';e.style.cssText=`left:${to.x}px;top:${to.y}px;width:${to.w}px`;
  e.innerHTML=`<div><img src="${A('back')}" alt="">${v==null?'':`<div class="face ${gb(v)}">${face3(v)}</div>`}</div>`;$('#play').append(e);
  const dx=from.x-to.x,dy=from.y-to.y,s=from.w/to.w,t=(x,y,k,d)=>`translate(-50%,-50%) translate(${x}px,${y}px) scale(${k}) rotate(${d}deg)`;
  e.animate([{transform:t(dx,dy,s,-12)},{transform:t(dx*.45,dy*.45-60,(s+1)/2*1.12,190),offset:.5},{transform:t(0,0,1,360)}],{duration:ms,easing:EASE,fill:'both'});SFX.flip();return e}
const count=n=>{$('#deck span').textContent=n+'장';$('#deck').style.visibility=n>0?'':'hidden'};
function deal(S,done){
  const D=spot($('#deck img')),W=app.clientWidth,H=app.clientHeight,w=bigW(),O=spot($('#opp .bd')),mineC=[],all=[];panel('');count(S.left+6);big('카드를 나눠요!','이번 판 아이템은 몇 장일까?');
  for(let i=0;i<6;i++)later(()=>{count(S.left+5-i);const k=i>>1;
    if(i%2==0){const e=flyCard(D,{x:W/2+(k-1)*(w+14),y:H*.77,w},S.hand[me][k]);mineC.push(e);all.push(e)}
    else{const e=flyCard(D,{x:O.x+(k-1)*w*.36,y:O.y+O.w*.42,w:w*.42},null);e.classList.add('op');e.style.rotate=(k-1)*12+'deg';all.push(e)}},900+i*330);
  for(let k=0;k<3;k++)later(()=>{mineC[k].classList.add('on');isGood(S.hand[me][k])?SFX.get(3+k*2):tone(210,0,.2,'sawtooth',.09,120)},3350+k*420);
  later(()=>all.filter(e=>S.giver!=me||e.classList.contains('op')).forEach(e=>e.animate([{opacity:1},{opacity:0,scale:.7}],{duration:280,fill:'forwards'})),5700);
  later(()=>{all.forEach(e=>e.remove());done()},6000);
}
/* 한 장을 건넨 사람이 더미에서 한 장 뽑아요 */
function drawOne(S){
  if(calm||!S.drew)return;const D=spot($('#deck img'));
  if(S.giver==me){const c=$('#mid .hand.small .cd:last-child');if(!c)return;c.style.visibility='hidden';count(S.left+1);
    later(()=>{if(!c.isConnected)return;count(S.left);const T=spot(c),W=app.clientWidth,e=flyCard(D,{x:W/2,y:app.clientHeight*.62,w:Math.min(120,W*.25)},S.hand[me].at(-1),620);
      later(()=>{e.classList.add('on');isGood(S.hand[me].at(-1))?SFX.get(6):tone(210,0,.2,'sawtooth',.09,120)},700);
      later(()=>{const B=spot(e);e.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(-50%,-50%) translate(${T.x-B.x}px,${T.y-B.y}px) scale(.3)`,opacity:.6}],{duration:380,easing:'ease-in',fill:'both'})},1900);
      later(()=>{e.remove();c.style.visibility='';c.classList.add('newc')},2260)},1500)}
  else{const O=spot($('#opp .bd'));count(S.left+1);later(()=>{count(S.left);const e=flyCard(D,{x:O.x,y:O.y+O.w*.3,w:46},null,620);later(()=>e.animate([{opacity:1},{opacity:0}],{duration:250,fill:'both'}),640);later(()=>e.remove(),920)},1500)}
}
const mine3=()=>`<div class="hand small"><em>내 카드</em>${V.hand[me].map(c=>`<div class="cd ${gb(c)}" aria-label="${nm3(c)}">${pic(IMG(c))}<b>${c.it?'':sg(val(c))}</b></div>`).join('')}</div>`;
let talkAt=0;
function act(a){a={...a,t:V.t,id:++actId};if(eng)return eng.act(me,a);pend=a;net.send({t:'a',a})}
setInterval(()=>{if(pend&&net&&!eng)net.send({t:'a',a:pend})},1500);
app.addEventListener('click',e=>{const b=e.target.closest('[data-say],[data-c],[data-it],[data-fi],[data-k],[data-pass],[data-close],[data-back],[data-f],[data-good],[data-yes]');if(!b||!V)return;const D=b.dataset;
  if(D.say){if(Date.now()-talkAt<1200)return;talkAt=Date.now();say(me,D.say);if(bot)bot.hear();else net?.send({t:'s',p:me,s:D.say});return}
  if(D.c){if(b.closest('.pick'))putIn(b);return}
  if(D.it){askItem(D.it);return}
  if(D.fi||D.k||D.pass){finTap(D);return}
  if(D.close){$('#ask')?.remove();return}
  if(D.back){sel=null;SFX.tap();rGive(V);return}
  if(D.f){face=D.f;SFX.tap();pose(me,face);rGive(V);return}
  document.querySelectorAll('#mid button').forEach(x=>x.disabled=true);SFX.lock();
  if(D.good!=null)act({k:'give',i:sel,good:D.good=='1',face});else act({k:'take',yes:D.yes=='1'})});
function render(){
  const S=V,k=S.t+S.ph,fresh=k!=key;
  if(fresh){key=k;clr();$('#play').innerHTML='';document.querySelectorAll('.say').forEach(x=>x.remove());$('#home').hidden=$('#end').hidden=true;$('#tbl').hidden=false;sel=null;aim=null;useKey=S.use;$('#fin').hidden=true;$('#ask')?.remove();tray()}
  if(S.ph=='final')return rFinal(S,fresh);if(!fresh){if(!pend&&(S.ph=='take'||S.ph=='give'))document.querySelectorAll('#mid button:not([data-need])').forEach(b=>b.disabled=false);return}
  if(S.ph=='give'){hud();face='idle';pose(me,'idle');pose(opp(),'idle');$('#box').className='';count(S.left);
    const go=()=>{const mine=S.giver==me,w=mine?'내가':ga(opp()),k=S.t-ALT;if(!mine||S.log.length){if(k<=0)big(w+' 줄 차례!',S.t==1?'총 '+TURNS+'번 주고받아요':'');else{const n=(k-1)%HAND;big(n?`${mine?'내':NM[opp()]+'의'} ${['','두','세'][n]} 번째 선물!`:`${w} 3장을 연달아 줘요!`,n?'':'마지막이에요. 손에 든 카드를 모두 줘요')}};mine?rGive(S):panel(`<h2>${ga(opp())} 선물을 고르는 중<span class="dots"></span></h2>${mine3()}${talk(['뭐 줄 거야?','빨리 줘!','떨린다…'])}`)};S.log.length||calm?go():deal(S,go)}
  if(S.ph=='take')rTake(S);if(S.ph=='open')rOpen(S);if(S.ph=='end')rEnd(S);
}
/* ───── 아이템: 게임 중에는 모아 두고, 다 주고받으면 받은 카드에 써요 ───── */
function tray(){const it=p=>V.items[p].map(i=>pic('i_'+i)).join('');$('#tray').innerHTML=(V.items[me].length?'<em>마지막에 써요</em>':'')+V.items[me].map(i=>`<button data-it="${i}" aria-label="${ITEM[i][0]}">${pic('i_'+i)}<span>${ITEM[i][0]}</span></button>`).join('');$('#opi').innerHTML=it(opp())}
function askItem(it){$('#ask')?.remove();const d=document.createElement('div');d.id='ask';d.className='panel';d.innerHTML=`${pic('i_'+it)}<h2>${ITEM[it][0]}</h2><p>${ITEM[it][1]}</p><p class="nt">선물을 모두 주고받은 뒤, 받은 카드에 쓸 수 있어요.</p><div class="row"><button class="btn w" data-close="1">닫기</button></div>`;app.append(d);SFX.tap()}
const nmv=c=>`${CN[c.v]} ${sg(val(c))}`;
function noteText(n){const w=n.p==me?'내가':ga(n.p),I=ITEM[n.it][0],o=n.p==me?NM[opp()]:'나';return[`${w} ${I}!`,n.it=='trash'?`${nmv(n.a)} 없애기`:n.it=='push'?`${nmv(n.a)} → ${o}에게`:n.it=='swap'?`${nmv(n.a)} ↔ ${nmv(n.b)}`:`${nmv(n.a)} → ${nmv(n.b)}`]}
let finK='';
function rFinal(S,fresh){
  const F=S.fin,k=S.use+'/'+F.turn+F.done+F.over+aim;if(!fresh&&finK==k)return;const nu=!fresh&&S.use!=useKey;finK=k;useKey=S.use;
  $('#tbl').hidden=$('#hud').hidden=true;const E=$('#fin'),old={};E.querySelectorAll('[data-k]').forEach(e=>old[e.dataset.k]=spot(e));E.hidden=false;
  const o=opp(),my=!F.over&&F.turn==me,row=p=>`<div class="pl ${p==me?'mine':''}"><div class="pw">${pic(CH[p]+'_'+(S.score[p]>=S.score[1-p]?'happy':'sad'))}<span>${p==me?'나':NM[p]}</span><strong>${sg(S.score[p])||0}</strong></div><div class="pc">${S.pile[p].map(c=>`<button data-k="${c.id}" class="mc ${gb(c)} ${p==me&&aim&&!(aim=='double'&&c.d)?'aim':''} ${nu&&S.note.hl.includes(c.id)?'magic':''}" ${p==me&&aim?'':'disabled'} aria-label="${nm3(c)}">${pic(CARD(c.v))}<b>${sg(val(c))}</b>${c.d?'<u>×2</u>':''}</button>`).join('')||'<p>받은 카드가 없어요</p>'}</div></div>`;
  E.innerHTML=`<div class="panel"><h1>아이템 대결!</h1><p class="fh ${my?'my':''}">${F.over?'점수를 정리하고 있어요':my?(aim?ITEM[aim][2]:'내 차례! 쓸 아이템을 눌러요'):ga(o)+' 고르는 중'}${my?'':'<span class="dots"></span>'}</p>${row(o)}${row(me)}
  <div class="fi">${S.items[me].map(i=>`<button data-fi="${i}" class="${aim==i?'on':''}" ${my?'':'disabled'}>${pic('i_'+i)}<span>${ITEM[i][0]}</span><small>${ITEM[i][1]}</small></button>`).join('')||'<p>아이템을 다 썼어요</p>'}</div>
  ${my?'<div class="talk"><button data-pass="1">아이템 그만 쓰기</button></div>':''}<div class="oi">${NM[o]}의 남은 아이템 ${S.items[o].map(i=>pic('i_'+i)).join('')||'없음'}</div></div>`;
  if(!calm)E.querySelectorAll('[data-k]').forEach(e=>{const a=old[e.dataset.k];if(!a)return;const b=spot(e),x=a.x-b.x,y=a.y-b.y;if(Math.hypot(x,y)>4)e.animate([{transform:`translate(${x}px,${y}px) scale(1.25)`,zIndex:5},{transform:'none'}],{duration:800,easing:EASE})});
  if(fresh){big('아이템 대결!','받은 카드에 아이템을 써요');SFX.win()}
  if(nu){const n=S.note,[t,s]=noteText(n),w=S.score[me]>S.score[o];big(t,s,'mid');SFX.good();const h=E.querySelector('.magic');if(h){const q=spot(h);burst(q.x,q.y,24)}burst(...mid(.4),6,'i_'+n.it,7)}
}
function finTap(D){if(pend)return;if(D.pass){aim=null;act({k:'pass'});return}
  if(D.fi){aim=aim==D.fi?null:D.fi;SFX.tap();rFinal(V);return}
  if(D.k&&aim){if(aim=='swap'&&!V.pile[opp()].length)return big('바꿀 상대 카드가 없어요');const it=aim;aim=null;act({k:'use',it,id2:+D.k})}}
/* 내 차례: 테이블 위 큰 카드를 눌러 상자에 넣고 → 표정과 말을 골라요 */
const bigW=()=>Math.min(136,app.clientWidth*.26);
function rGive(S){
  $('#play .pick')?.remove();const bx=$('#box');
  if(sel==null){bx.className='';bx.innerHTML='';panel('');const w=bigW(),d=document.createElement('div');d.className='pick';
    d.innerHTML=`<p>낼 카드를 눌러요!</p>`+S.hand[me].map((v,i)=>`<button data-c="${i}" class="tc ${gb(v)} " style="width:${w}px;left:calc(50% + ${(i-(S.hand[me].length-1)/2)*(w+14)}px);animation-delay:${i*.25}s" aria-label="${nm3(v)}">${face3(v)}</button>`).join('');$('#play').append(d);return}
  const v=S.hand[me][sel];bx.className='sit';if(!bx.firstChild)bx.innerHTML=pic('box');
  panel(`<h2>${nm3(v)}, 뭐라고 말하며 줄까요?</h2><div class="faces">${Object.keys(FACE).map(f=>`<button data-f="${f}" class="${face==f?'on':''}">${pic(CH[me]+'_'+f)}<span>${FACE[f]}</span></button>`).join('')}</div><div class="two"><button class="btn g" data-good="1">“좋은 거야!”</button><button class="btn r" data-good="0">“안 좋은 거야…”</button></div><div class="talk"><button data-back="1">다른 카드로 바꾸기</button></div>`)}
function putIn(b){
  if(sel!=null)return;sel=+b.dataset.c;SFX.flip();const bx=$('#box'),T0=spot(b);document.querySelectorAll('.pick .tc').forEach(x=>x!=b&&x.classList.add('away'));$('.pick p').remove();
  bx.className='sit';bx.innerHTML=pic('boxo');const T=spot(bx);b.style.animation='none';
  if(!calm)b.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(-50%,-50%) translate(${T.x-T0.x}px,${T.y-T0.y-T.w*.95}px) scale(.62) rotate(-6deg)`,offset:.55,easing:'ease-in'},{transform:`translate(-50%,-50%) translate(${T.x-T0.x}px,${T.y-T0.y+T.w*.05}px) scale(.16)`,opacity:.3}],{duration:760,fill:'forwards'});
  later(()=>{b.remove();bx.innerHTML=pic('box');bx.firstChild.classList.add('thud');SFX.lock();rGive(V)},calm?0:780)}
function rTake(S){
  hud();const b=S.box,mine=S.giver==me,bx=$('#box');pose(S.giver,b.face);pose(1-S.giver,'idle');bx.className=mine?'fly up':'fly down';bx.innerHTML=pic('box');SFX.get(4);
  later(()=>{const s=document.createElement('div');s.className='claim '+(b.good?'g':'b');s.textContent=b.good?'좋은 거야!':'안 좋은 거야…';bx.append(s);SFX.msg()},650);
  if(mine)panel(`<h2>${ga(opp())} 고민하는 중<span class="dots"></span></h2><p>상자 속에는 ${nm3(b.c)}</p>${mine3()}${talk(['진짜야!','믿어 봐!','받지 마!','글쎄~','후회할걸?'])}`);
  else takePanel(S);drawOne(S)}
function takePanel(S){panel(`<h2>받을까요, 말까요?</h2><div class="two"><button class="btn g" data-yes="1">받을래!</button><button class="btn w" data-yes="0">안 받을래!</button></div>${talk(['진짜야?','수상한데…','눈을 보고 말해!'])}`)}
function rOpen(S){
  const b=S.box,x=isGood(b.c)?1:-1,d=[0,0],o=opp(),mine=S.giver==me,rc=1-S.giver;d[b.to]=b.pt;hud(d);panel('');pose(S.giver,b.face);const bx=$('#box');bx.className='shake';bx.innerHTML=pic('box');
  big(rc==me?(b.yes?'받을래!':'안 받을래!'):`${NM[rc]}: ${b.yes?'받을래!':'안 받을래!'}`);SFX.lock();
  later(()=>{bx.className='open';bx.innerHTML=pic('boxo')+`<div class="out">${pic(IMG(b.c))}<b class="${gb(b.c)}">${PT(b.c)}</b></div>`;const [mx,y]=mid(.5);if(x>0){SFX.good();burst(mx,y,36);burst(mx,y,8,IMG(b.c),7)}else{SFX.bad();burst(mx,y,14,IMG(b.c),8);if(val(b.c)<=-5){app.classList.add('boom');SFX.storm();later(()=>app.classList.remove('boom'),700)}}},1900);
  later(()=>{const s=document.createElement('div');s.className='stamp '+(b.lie?'lie':'');s.textContent=b.lie?'거짓말!':'진짜!';$('#play').append(s);SFX.flip()},2900);
  later(()=>{hud();const good=b.to==me?x>0:x<0;pose(me,good?'happy':'sad');pose(o,(b.to==o)==(x>0)?'happy':'sad');
    const who=b.to==me?'내가':ga(o),t=rc==me?(b.yes?(x>0?'잘 받았어요!':'속았어요!'):(x>0?'아까워요!':'안 받길 잘했어요!')):(b.yes?(x>0?'좋은 걸 줘 버렸어요!':'속였어요!'):(x>0?'내가 가져요!':'들켰어요!'));
    big(t,b.c.it?`${who} ${NMC(b.c)} 아이템을 모았어요`:`${who} ${CN[b.c.v]} ${sg(val(b.c))}점`,good?'res':'res sad');good?SFX.win():SFX.sad()},4300);
}
function rEnd(S){
  $('#hud').hidden=$('#tbl').hidden=$('#fin').hidden=true;panel('');const o=opp(),a=S.score[me],c=S.score[o],w=a>c?me:a<c?o:-1,L=S.log,st=p=>({lie:L.filter(l=>l.g==p&&l.lie).length,win:L.filter(l=>l.g==p&&(l.to==p)==isGood(l.c)).length,n:L.filter(l=>l.g==p).length});
  const M=st(me),O=st(o),h=p=>`<div class="ps ${w==p||w<0?'w':''}"><div class="bd">${pic(CH[p]+'_'+(w==p||w<0?'happy':'sad'))}</div><span>${p==me?`나 (${NM[p]})`:NM[p]}</span><strong>${sg(S.score[p])||0}점</strong></div>`;
  const q=[];if(M.lie)q.push(`나는 ${M.lie}번 거짓말을 했어요. 거짓말할 때 마음이 어땠나요?`);else q.push('한 번도 거짓말하지 않았어요. 진실만 말한 까닭은 무엇인가요?');
  q.push(solo?'상대의 말이 거짓말인지 어떻게 알아챘나요?':'짝의 말을 믿거나 의심하게 된 까닭은 무엇인가요?','게임에서 하는 거짓말과 생활에서 하는 거짓말은 무엇이 다를까요?');
  const e=$('#end');e.hidden=false;e.scrollTop=0;e.innerHTML=`<div class="panel"><h1>${w<0?'비겼어요!':w==me?'내가 이겼어요!':ga(o)+' 이겼어요!'}</h1><div class="pod">${h(me)}${h(o)}</div>${S.mid?`<p>아이템 쓰기 전 ${sg(S.mid[me])||0} : ${sg(S.mid[o])||0} → 쓴 뒤 ${sg(a)||0} : ${sg(c)||0}</p>`:''}
  <div class="log">${L.map((l,i)=>`<div class="${gb(l.c)}"><small>${l.g==me?'내가':ga(l.g)+''} 줌</small>${pic(IMG(l.c))}<b>${l.c.it?'':sg(val(l.c))}</b><em class="${l.lie?'l':''}">${l.lie?'거짓':'진실'}</em><small>→ ${l.to==me?'나':NM[l.to]}</small></div>`).join('')}</div>
  <p>이번 판에 나온 아이템 ${L.filter(l=>l.c.it).length}장 · 거짓말: 나 ${M.n}번 중 ${M.lie}번, ${NM[o]} ${O.n}번 중 ${O.lie}번</p><div class="qs">${q.map(x=>`<p>${x}</p>`).join('')}</div>
  <div class="row">${eng?'<button class="btn" id="again">한 판 더</button>':'<p style="flex:1 1 100%">한 판 더 하려면 방을 만든 친구가 눌러 주세요.</p>'}<button class="btn w" id="bye">처음으로</button></div></div>`;
  if($('#again'))$('#again').onclick=()=>solo?startSolo():hostStart();$('#bye').onclick=home;if(w!=o){SFX.win();burst(...mid(.3),60)}else SFX.sad()}
/* ───── 연결 ───── */
const save=o=>{try{o?sessionStorage.giftG=JSON.stringify({...o,at:Date.now()}):sessionStorage.removeItem('giftG')}catch{}};
function emit(){V=eng.view(me);if(net){net.send({t:'v',v:eng.view(1)});save({code,S:eng.S})}render();bot?.tick()}
function startSolo(S,m){solo=true;me=m??(Math.random()*2|0);net?.close();net=null;save();if(eng)clearTimeout(eng.T);key='';const st=S||newState();if(!st.who){const o=Object.keys(PET).filter(c=>c!=mine.c),c=o[Math.random()*o.length|0];st.who=[];st.who[me]=clean(mine);st.who[1-me]={c,n:PET[c]}}eng=new Engine(st,emit);bot=new Bot(eng,1-me,t=>V&&V.ph!='end'&&say(1-me,t));S?eng.resume():eng.start()}
function hostStart(S){solo=false;me=0;bot=null;if(eng)clearTimeout(eng.T);key='';const n=S||newState();if(!S&&eng)n.seq=eng.S.seq;if(!S)n.who=[clean(mine),guest];eng=new Engine(n,emit);S?eng.resume():eng.start()}
function onMsg(m){
  lastHeard=Date.now();$('#lost').hidden=true;
  if(me==0){
    if(m.t=='probe')return net.send({t:'busy',x:m.x});
    if(m.t=='hi'){if(peerIn&&peerIn!=m.id)return net.send({t:'full',id:m.id});if(m.w)guest=clean(m.w);if(!peerIn){peerIn=m.id;SFX.good();if(!eng)return hostStart()}if(eng)net.send({t:'v',v:eng.view(1)});return}
    if(m.t=='a'&&eng){const S=eng.S;if(m.a.id<=S.ack[1])return net.send({t:'v',v:eng.view(1)});S.ack[1]=m.a.id;eng.act(1,m.a);return}
  }else{
    if(m.t=='full'&&m.id==myId){net.close();net=null;joinUI('이미 두 명이 들어간 방이에요.');return}
    if(m.t=='v'){if(V&&m.v.seq<V.seq)return;actId=Math.max(actId,m.v.ack[1]);if(pend&&m.v.ack[1]>=pend.id)pend=null;V=m.v;render();return}
  }
  if(m.t=='s'&&V&&V.ph!='end')say(m.p,String(m.s).slice(0,20));
}
let myId;try{myId=sessionStorage.giftId||=Math.random().toString(36).slice(2,8)}catch{myId=Math.random().toString(36).slice(2,8)}
/* 들어온 쪽은 3초마다 지금 상태를 다시 받아 와요: 신호를 놓쳐도 저절로 이어져요 */
setInterval(()=>{if(!net||(me==0&&!eng))return;net.send(me==1?{t:'hi',id:myId,w:mine}:{t:'p'});
  if(V&&V.ph!='end'&&Date.now()-lastHeard>13000&&$('#lost').hidden){const L=$('#lost');L.hidden=false;L.innerHTML='<h2>친구 연결을 기다려요<span class="dots"></span></h2><p>친구가 새로고침하면 이어서 할 수 있어요.</p><div class="row"><button class="btn" id="tobot">컴퓨터 친구와 이어 하기</button></div>';
    $('#tobot').onclick=()=>{L.hidden=true;const S=JSON.parse(JSON.stringify(V));if(S.box&&!S.box.c){S.box=null;S.ph='give'}delete S.deck;startSolo(S,me)}}},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&net&&me==1)net.send({t:'hi',id:myId,w:mine})});
const mk=(c,f)=>new Wire(c,f,window.WIRE_URL);
async function makeRoom(){me=0;eng=null;peerIn=false;V=null;hp('<h2>방을 만드는 중<span class="dots"></span></h2>');
  for(let i=0;i<5;i++){code=''+(1000+Math.random()*9000|0);let busy=false;const x=Math.random(),pr=mk(code,m=>{if(m.t=='busy'&&m.x==x)busy=true});
    const ok=await new Promise(r=>{pr.up=()=>{pr.send({t:'probe',x});setTimeout(()=>r(1),700)};setTimeout(()=>r(0),7000)});pr.close();if(!ok)return hp('<h2>연결이 안 돼요</h2><p>와이파이를 확인하고 다시 눌러 주세요.</p>',1);if(!busy)break}
  net=mk(code,onMsg);lastHeard=Date.now();hp(`<h2>친구에게 이 번호를 알려 주세요</h2><div class="code">${code}</div><p>친구가 들어오면 바로 시작해요<span class="dots"></span></p>`,1)}
function joinUI(msg){me=1;let c='';hp(`<h2>방 번호 네 자리</h2><div class="code" id="cd">····</div><p id="jm">${msg||'친구 화면에 나온 번호를 눌러요.'}</p><div class="pad">${[1,2,3,4,5,6,7,8,9,'←',0].map(n=>`<button class="btn w" data-n="${n}">${n}</button>`).join('')}</div>`,1);
  $('.pad').onclick=e=>{const n=e.target.dataset.n;if(n==null||(c.length==4&&n!='←'))return;SFX.tap();c=n=='←'?c.slice(0,-1):c+n;$('#cd').textContent=c.padEnd(4,'·');if(c.length==4){code=c;join();$('#jm').innerHTML='들어가는 중<span class="dots"></span>';const k=code;setTimeout(()=>{if(!V&&net&&me==1&&code==k){net.close();net=null;joinUI('방을 찾지 못했어요. 번호를 다시 확인해 주세요.')}},9000)}}}
function join(){me=1;eng=bot=null;solo=false;V=null;pend=null;net?.close();net=mk(code,onMsg);lastHeard=Date.now();save({code,g:1});net.send({t:'hi',id:myId,w:mine})}
/* ───── 첫 화면 ───── */
function hp(h,back){$('#hpn').innerHTML=h+(back?'<div class="row"><button class="btn w" id="bk">뒤로</button></div>':'');if(back)$('#bk').onclick=home}
function home(){
  clr();net?.close();net=null;if(eng)clearTimeout(eng.T);eng=bot=null;V=null;key='';solo=false;peerIn=false;pend=null;save();$('#play').innerHTML='';panel('');for(const q of['#hud','#tbl','#end','#lost','#fin'])$(q).hidden=true;$('#home').hidden=false;
  $('#home').innerHTML=`<h1>수상한 <span>선물</span></h1><div class="hs">${pic(mine.c+'_sly')}${pic('box')}${pic((mine.c=='bun'?'dog':'bun')+'_sweat')}</div><div class="panel" id="hpn"></div>`;
  hp('<p>좋은 선물일까, 나쁜 선물일까? 속마음을 숨기고 건네요.</p><div class="pets">'+Object.keys(PET).map(c=>`<button data-pet="${c}" class="${c==mine.c?'on':''}" aria-label="${PET[c]}">${pic(c+'_idle')}</button>`).join('')+'</div><label class="nmi">내 이름 <input id="myname" maxlength="6" autocomplete="off" enterkeyhint="done"></label>'+'<div class="row"><button class="btn g" id="h1">혼자 하기</button><button class="btn" id="h2">방 만들기</button><button class="btn" id="h3">방 들어가기</button></div><div class="row"><button class="btn w" id="h5">하는 방법</button><button class="btn w" id="h6">선생님께</button></div>');
  const nm=$('#myname');nm.value=mine.n;nm.placeholder=PET[mine.c];nm.oninput=()=>{mine.n=nm.value;keep()};nm.onkeydown=e=>{if(e.key=='Enter')nm.blur()};
  $('.pets').onclick=e=>{const b=e.target.closest('[data-pet]');if(!b)return;mine.c=b.dataset.pet;keep();SFX.tap();document.querySelectorAll('.pets button').forEach(x=>x.classList.toggle('on',x==b));nm.placeholder=PET[mine.c];const H=document.querySelectorAll('#home .hs img');H[0].src=A(mine.c+'_sly');H[2].src=A((mine.c=='bun'?'dog':'bun')+'_sweat')};
  $('#h1').onclick=()=>startSolo();$('#h2').onclick=makeRoom;$('#h3').onclick=()=>joinUI();
  $('#h5').onclick=()=>dlg(`<h2>하는 방법</h2><div class="st"><div>${pic('p10')}${pic('m10')}<span>손에 카드 3장을 무작위로 받아요. 좋은 카드는 +1~+10점, 나쁜 카드는 −1~−10점이에요.</span></div><div>${pic('box')}<span><b>주는 사람</b>은 카드를 눌러 상자에 넣고 “좋은 거야!” 또는 “안 좋은 거야…” 하고 말해요. 거짓말해도 돼요!</span></div><div>${pic('bun_idle')}<span><b>받는 사람</b>은 받을지 말지 골라요. 받으면 받은 사람 점수, 안 받으면 준 사람 점수가 돼요.</span></div><div>${pic('dog_happy')}<span>번갈아 10번 주고받아요. 마지막에는 한 사람씩 <b>손에 남은 3장을 연달아</b> 줘요. <b>점수가 높은 사람이 이겨요!</b></span></div></div><h3>아이템</h3><div class="st">${ITEMS.map(i=>`<div>${pic('i_'+i)}<span><b>${ITEM[i][0]}</b> ${ITEM[i][1]}</span></div>`).join('')}</div><p>아이템은 카드 더미에 섞여 있어요. 5장 모두 나올 때도, 하나도 안 나올 때도 있어요. 아이템도 선물로 주고받고, <b>가진 사람이 모아 뒀다가</b> 마지막에 받은 카드에 번갈아 써요. 점수가 낮은 사람이 먼저!</p>`);
  $('#h6').onclick=()=>dlg('<h2>선생님께</h2><ul><li>한 판에 6~7분쯤 걸려요. 짝끼리 각자 태블릿으로 해요.</li><li>시작 전에 “거짓말은 게임 규칙 안에서만”이라고 약속해 주세요.</li><li>끝나면 기록과 질문 3개가 나와요. 게임 속 거짓말과 생활 속 거짓말이 어떻게 다른지, 믿음이 왜 필요한지 이야기해 보세요.</li><li>대화는 정해진 말만 보낼 수 있고, 이름과 기록은 서버에 저장하지 않아요. 이름은 짝 화면에만 보여요. 실명 대신 별명을 쓰게 해 주세요.</li></ul>')}
function dlg(h){const d=$('#dlg');d.innerHTML=h+'<div class="row"><button class="btn">닫기</button></div>';d.querySelector('.row .btn').onclick=()=>d.close();d.showModal()}
let outAt=0;$('#out').onclick=()=>{if(!V||V.ph=='end'||Date.now()-outAt<3000)return home();outAt=Date.now();big('한 번 더 누르면 나가요')};
[...DECK.map(CARD),...ITEMS.map(i=>'i_'+i),'back','deck','boxo','box',...Object.keys(PET).flatMap(c=>['idle','happy','sad','sly','sweat'].map(p=>c+'_'+p))].forEach(im);
home();
try{const s=JSON.parse(resume||'null');if(s&&Date.now()-s.at<12e5){code=s.code;if(s.g)join();else if(s.S.ver==4&&s.S.ph!='end'){me=0;net=mk(code,onMsg);lastHeard=Date.now();hostStart(s.S)}}}catch{}
