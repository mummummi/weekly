const $=s=>document.querySelector(s),home=$('#home'),play=$('#play'),stage=$('#stage'),ctl=$('#ctl'),veil=$('#veil'),sheet=$('#sheet');
const KEY='eolchu-ttak-v1';let S={best:{},lv:0,mode:'live',mute:false,limit:true,u:0,grade:0,tab:'g',isl:'rnd'};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(S.mode!=='duel')S.mode='live';
// 별: 한 판에서 통과한 문제 수(run). 예전 평균 점수 기록(best)은 받은 별만큼 옮긴다
if(!S.run){S.run={};for(const k in S.best){const b=S.best[k];if(!k.startsWith('live:')&&b>=60)S.run[k]=b>=95?15:b>=80?10:5}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const LV=['쉬움','보통','어려움'];
const cmPx=()=>S.u||(matchMedia('(pointer:coarse)').matches?(innerWidth<600?60:54):37.8);
const areaOf=g=>AREAS.find(a=>a.id===g.a);

// 소리
let AC;function tone(f,t,d,ty='square',v=.05){if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
function snd(k){if(k==='tick')tone(520,0,.06);if(k==='go')tone(880,0,.15);if(k==='bad'){tone(220,0,.18,'triangle',.12);tone(165,.14,.25,'triangle',.12)}if(k==='ok'){tone(523,0,.12);tone(659,.1,.18)}if(k==='great')[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.2))}

// 홈
const cart=new Set(),GC=['#ff6b57','#ff9a1f','#12c2a0','#2fa8ff','#8f6bff','#ff6fae'];
const starsOf=k=>{const b=S.run[k]||0;return b>=15?3:b>=10?2:b>=5?1:0};
const RANK=[[0,'어림 새싹'],[5,'눈대중 탐험가'],[15,'어림 고수'],[35,'어림 달인'],[60,'얼추 대마왕']];
const icon=g=>`<svg viewBox="-6 -6 68 68" fill="${INK}" stroke="${INK}" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${g.ico.replace(/<path d="([^"]*)" stroke-width="([^"]*)"\/>/g,'<path d="$1" stroke-width="$2" fill="none"/>').replace(/Black Han Sans/,'Jua')}</svg>`;
const card=(k,tags)=>{const x=QS[k],g=BY[x.id],n=starsOf(k);return `<div class="gc"><button class="go" data-go="${k}">${icon(g)}<span><h4>${g.n}</h4><small>${x.d}</small>${tags?g.at.map(U=>`<span class="tag">${U.g}-${U.s} ${U.n}</span>`).join('')+'<br>':''}<span class="st" role="img" aria-label="별 ${n}개"><b>${'★'.repeat(n)}</b>${'★'.repeat(3-n)}</span></span></button><button class="put" data-put="${k}" aria-pressed="${cart.has(k)}" aria-label="${g.n} 종합 테스트에 담기"><span>${cart.has(k)?'✓':'+'}</span></button></div>`};
function drawHome(){const tot=Object.keys(QS).reduce((a,k)=>a+starsOf(k),0),ri=RANK.filter(x=>tot>=x[0]).length-1,nx=RANK[ri+1];
 $('#topbar').innerHTML=`${location.hostname==='mummummi.github.io'?'<a class="pill" href="../">주간 멈뭄미</a>':''}<div class="pill" id="rank">★ ${tot} ${RANK[ri][1]}<i role="img" aria-label="다음 칭호까지"><b style="width:${nx?(tot-RANK[ri][0])/(nx[0]-RANK[ri][0])*100:100}%"></b></i></div><button class="pill" data-x="cal">화면 자 맞추기</button><button class="pill" data-x="mute" aria-pressed="${!S.mute}">소리 ${S.mute?'끔':'켬'}</button><button class="pill" data-x="limit" aria-pressed="${S.limit}">시간 제한 ${S.limit?'켬':'끔'}</button>`;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.tab));let h;
 if(S.tab==='g'){h=`<div id="grades">${GC.map((c,i)=>`<button class="gr" style="--c:${c}" data-gr="${i+1}" aria-pressed="${S.grade===i+1}">${i+1}<small>학년</small></button>`).join('')}</div>`;
  $('#say').textContent=S.grade?`${S.grade}학년이구나! 배우는 단원을 골라 봐.`:'재지 말고 느낌으로 맞혀 봐. 몇 학년이야?';
  (S.grade?[S.grade]:[1,2,3,4,5,6]).forEach(g=>[1,2].forEach(sm=>{const L=UNITS.filter(U=>U.g===g&&U.s===sm);if(L.length)h+=`<h2 class="sem">${g}학년 ${sm}학기</h2>`+L.map(U=>{const a=AREAS.find(a=>a.id===U.a);return `<section class="unit" style="--c:${a.c}"><div class="uh"><img src="img/${U.a}.webp" alt="" loading="lazy"><div><span class="no">${U.u}단원</span>${U.core?'<span class="core">어림 핵심 단원</span>':''}<h3>${U.n}</h3></div></div><div class="gs">${U.keys.map(k=>card(k)).join('')}</div>${U.keys.length>1?`<div class="ua"><button class="btn" data-unit="${U.k}">이 단원 한꺼번에 도전</button></div>`:''}</section>`}).join('')}))}
 else{$('#say').textContent='가고 싶은 섬을 눌러 봐!';const a=AREAS.find(a=>a.id===S.isl);h=`<div id="isls">${AREAS.map(a=>`<button class="isl" style="--c:${a.c}" data-isl="${a.id}" aria-pressed="${a.id===S.isl}"><img src="img/${a.id}.webp" alt=""><span>${a.name}</span></button>`).join('')}</div><h2 class="sem">${a.name}</h2><section class="unit" style="--c:${a.c}"><div class="gs">${GAMES.filter(g=>g.a===a.id).map(g=>card(g.id,1)).join('')}</div></section>`}
 $('#body').innerHTML=h;$('#cart').hidden=!cart.size;$('#cartn').textContent=`${cart.size}종목 담음`}
$('#std').innerHTML=`<p>2022 개정 교과서 차례를 기준으로 연결했어요. 1~2학년은 국정 교과서, 3~6학년은 비상교육과 아이스크림미디어 차례예요. 3~6학년은 학교에서 쓰는 교과서에 따라 단원 번호나 이름이 조금 다를 수 있어요. ‘어림 핵심 단원’은 성취기준에 어림이 직접 나오는 단원이고, 나머지는 어림을 함께 연습하기 좋은 단원이에요.</p><ul>${UNITS.map(U=>`<li>${U.g}-${U.s} ${U.u}단원 ${U.n}: ${U.q.map(x=>BY[x[0]].n).join(', ')}${U.core?' · '+U.core:''}</li>`).join('')}</ul>`;
$('#topbar').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x==='cal')return calib();S[b.dataset.x]=!S[b.dataset.x];save();drawHome()};
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){S.tab=t;save();snd('tick');drawHome()}};
$('#body').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;snd('tick');if(d.gr){S.grade=S.grade===+d.gr?0:+d.gr;save();drawHome()}else if(d.isl){S.isl=d.isl;save();drawHome();$('#body .sem').scrollIntoView({behavior:'smooth'})}else if(d.put){cart.has(d.put)?cart.delete(d.put):cart.add(d.put);drawHome()}else if(d.unit)setup(UNITS.find(U=>U.k===d.unit).keys);else if(d.go)setup([d.go])};
$('#cartx').onclick=()=>{cart.clear();drawHome()};$('#cartgo').onclick=()=>setup([...cart]);

// 시트
function open(h){sheet.innerHTML=h;veil.hidden=false;sheet.scrollTop=0;const b=sheet.querySelector('button');b&&b.focus({preventScroll:true})}
const shut=()=>{veil.hidden=true};
veil.onclick=e=>{if(e.target===veil&&play.hidden)shut()};
const where=x=>x.U?`${x.U.g}학년 ${x.U.s}학기 ${x.U.u}단원 ${x.U.n}`:'';const tipOf=x=>TIPS[typeof x.v==='string'?x.v:'']||BY[x.id].tip;
function setup(ids){const X=ids.map(i=>QS[i]),one=ids.length===1&&BY[X[0].id],same=X.every(x=>x.U&&x.U===X[0].U);
 const f=()=>{open(`${same?`<span class="no">${where(X[0])}</span>`:''}<h2>${one?one.n:same?'단원 도전':'종합 테스트'}</h2><p>${one?tipOf(X[0]):X.map(x=>BY[x.id].n).join(', ')}</p><h3>난이도</h3><div class="seg">${LV.map((l,i)=>`<button data-lv="${i}" aria-pressed="${S.lv===i}">${l}</button>`).join('')}</div><h3>놀이 방법</h3><div class="seg two">${[['live','하트 도전','하트 3개로 끝까지'],['duel','둘이 대결',Math.max(5,ids.length)+'문제 번갈아 어림']].map(m=>`<button data-m="${m[0]}" aria-pressed="${S.mode===m[0]}">${m[1]}<small>${m[2]}</small></button>`).join('')}</div>${S.mode==='live'?'<p class="bub">60점 이상이면 통과, 아니면 하트가 하나 줄어요. 다섯 문제마다 어려워져요. 한 종목을 5번 통과하면 별 1개, 10번이면 2개, 15번이면 3개!</p>':''}${X.some(x=>BY[x.id].cm)&&!S.u?'<p style="margin-top:14px">‘화면 자 맞추기’를 먼저 하면 진짜 cm로 놀 수 있어요.</p>':''}<div class="row" style="margin-top:18px"><button class="btn w" data-no>닫기</button><button class="btn sp" data-go>시작!</button></div>`);
  sheet.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('no'in d)return shut();if('go'in d){shut();return start(ids)}if(d.lv)S.lv=+d.lv;if(d.m)S.mode=d.m;save();f()}};f()}
function calib(){let u=cmPx();open(`<h2>화면 자 맞추기</h2><p>진짜 자를 화면에 대고, 빨간 막대가 딱 5 cm가 되게 움직이세요. 이 기기에 저장돼요.</p><div style="overflow:hidden;margin:18px 0"><div id="cb" style="height:44px;background:#ff6b57;border-radius:0"></div></div><input id="calr" type="range" min="24" max="90" step="0.2" style="width:100%;height:44px;accent-color:${INK}" aria-label="막대 길이"><div class="row"><button class="btn w" data-m="-.4">− 조금</button><button class="btn w" data-m=".4">+ 조금</button><button class="btn sp" data-ok>5 cm 맞아요</button></div>`);
 const d=()=>{$('#cb').style.width=u*5+'px';$('#calr').value=u};d();$('#calr').oninput=e=>{u=+e.target.value;d()};sheet.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){u=clamp(u+ +b.dataset.m,24,90);d()}else{S.u=u;save();shut()}}}

// 진행
let tok=0,ses=null;
function start(ids){const n=S.mode==='duel'?Math.max(5,ids.length):1e9;let order=[];const nx=()=>{if(!order.length)order=shuf(ids);return order.pop()};
 ses={ids,n,i:0,nx,mode:S.mode,lv:S.lv,used:new Set(),log:[],sum:[0,0],combo:0,maxc:0,hp:3};home.inert=true;play.hidden=false;next()}
function quit(){tok++;shut();play.hidden=true;home.inert=false;ses=null;drawHome()}
$('#quit').onclick=()=>ses&&ses.mode==='live'&&ses.log.length?finish():quit();
function hud(){const s=ses,l=s.mode==='live';$('#pips').hidden=l;$('#hearts').hidden=!l;if(l)$('#hearts').textContent='♥'.repeat(s.hp)+'♡'.repeat(3-s.hp)+`  ${s.i+1}번째`;else $('#pips').innerHTML=Array.from({length:s.n},(_,k)=>`<i class="${k<s.i?'done':k===s.i?'on':''}"></i>`).join('');$('#sum').textContent=s.mode==='duel'?`${s.sum[0]} : ${s.sum[1]}`:s.sum[0]+'점'}
function next(){const s=ses;if(s.i>=s.n||s.hp<=0)return finish();const x=QS[s.nx()],g=BY[x.id],lv=s.mode==='live'?Math.min(2,s.lv+(s.i/5|0)):s.lv;const a=areaOf(g);play.style.setProperty('--c',a.c);hud();$('#fx').innerHTML='';ctl.innerHTML='<div style="height:64px"></div>';
 const dims={W:stage.clientWidth,H:stage.clientHeight,u:cmPx()};const q=g.make(lv,s.used,dims,x.v);s.q=q;s.g=g;s.x=x;
 if(s.mode==='duel')pass(1,()=>ask(g,q,1,a1=>pass(2,()=>ask(g,q,2,(a2,c)=>result(g,q,[a1,a2],c)))));else ask(g,q,0,(a,c)=>result(g,q,[a],c))}
function pass(p,cb){open(`<img src="img/ruler.webp" alt=""><h2 class="c" style="font-size:44px">${p}번 친구 차례</h2><p class="c">다른 친구는 화면을 보지 말아요!</p><button class="btn" style="width:100%;margin-top:18px">준비됐어요</button><button class="btn w" data-q style="width:100%">그만하기</button>`);sheet.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('q'in b.dataset)return quit();shut();cb()}}

function ask(g,q,who,cb){const my=++tok;$('#who').textContent=(who?`${who}번 친구 · `:'')+(ses.x.U?`${ses.x.U.g}-${ses.x.U.s} ${ses.x.U.n} · `:'')+g.n;$('#qt').textContent=q.q;stage.innerHTML='<svg></svg>';ctl.innerHTML='';
 const lim=g.limit&&S.limit?q.lim||g.limit:0,tb=$('#tbar');tb.style.display=lim?'':'none';
 const isPad=!g.choice&&!g.set||q.l&&g.id==='life';
 // 조작부 높이를 먼저 확보해서 그림 영역이 도중에 바뀌지 않게 한다
 ctl.style.minHeight=(q.choice===false?'196px':g.choice?(g.id==='life'||g.id==='hill'?'88px':'160px'):'');if(g.id==='dots')ctl.style.minHeight='196px';
 const svg=stage.firstChild;let cur=null,okB,vEl,str='';const offs=[];
 const c={svg,ctl,u:cmPx(),done:false,alive:()=>my===tok&&!!ses,
  add(h){svg.insertAdjacentHTML('beforeend',h);return svg.lastElementChild},
  mid(h){let m=stage.querySelector('.mid');if(!m){m=document.createElement('div');m.className='mid';stage.append(m)}m.innerHTML=/^</.test(h)?h:`<div>${h}</div>`},
  after(ms,f){setTimeout(()=>c.alive()&&f(),ms)},
  anim(ms,f,end){const t0=performance.now();const st=t=>{if(!c.alive())return;const k=clamp((t-t0)/ms,0,1);f(k);k<1?requestAnimationFrame(st):end&&end()};requestAnimationFrame(st)},
  countdown(f){let n=3;const t=()=>{if(!c.alive())return;if(!n){c.mid('');stage.querySelector('.mid').remove();snd('go');return f()}c.mid(String(n--));snd('tick');setTimeout(t,600)};t()},
  set(v){cur=v;if(okB)okB.disabled=v==null},
  submit(v){if(c.done||!c.alive())return;c.done=true;clearTimeout(c.tm);offs.forEach(f=>f());svg.onpointerdown=svg.onpointermove=null;cb(v,c)},
  confirm(t='여기!'){ctl.insertAdjacentHTML('beforeend',`<button class="btn" disabled style="width:100%;min-height:64px;font-size:27px">${t}</button>`);okB=ctl.lastElementChild;okB.onclick=()=>c.submit(cur)},
  drag(f){const p=e=>{const m=svg.getScreenCTM().inverse(),o=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[o.x,o.y]};let on=false;svg.style.cursor='crosshair';
   stage.onpointerdown=e=>{if(c.done)return;on=true;try{stage.setPointerCapture(e.pointerId)}catch(_){ }f(...p(e),true)};stage.onpointermove=e=>{if(on&&!c.done)f(...p(e),false)};stage.onpointerup=stage.onpointercancel=()=>{on=false};offs.push(()=>{stage.onpointerdown=stage.onpointermove=null})},
  opts(L,fmt){ctl.insertAdjacentHTML('beforeend',`<div class="opts n${L.length}">${L.map((v,i)=>`<button data-i="${i}">${fmt(v)}</button>`).join('')}</div>`);const o=ctl.lastElementChild;o.onclick=e=>{const b=e.target.closest('button');if(b)c.submit(L[+b.dataset.i])};const k=e=>{const i=+e.key-1;if(L[i]!==undefined)c.submit(L[i])};addEventListener('keydown',k);offs.push(()=>removeEventListener('keydown',k))},
  pad(unit=g.unit||''){ctl.innerHTML=`<div class="row"><div id="val" class="empty">얼마쯤?</div><button class="btn" disabled style="min-height:56px">확인</button></div><div class="pad">${['1','2','3','4','5','⌫','6','7','8','9','0',g.dot?'.':'C'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`;vEl=$('#val');okB=ctl.querySelector('.btn');
   const put=k=>{if(k==='⌫')str=str.slice(0,-1);else if(k==='C')str='';else if(k==='.'){if(g.dot&&str&&!str.includes('.'))str+='.'}else if(str.length<7)str=(str==='0'?'':str)+k;snd('tick');vEl.className=str?'':'empty';vEl.textContent=str?str+' '+unit:'얼마쯤?';c.set(str?+str:null)};
   ctl.querySelector('.pad').onclick=e=>{const k=e.target.dataset.k;if(k)put(k)};okB.onclick=()=>c.submit(cur);const kd=e=>{if(/^[0-9.]$/.test(e.key))put(e.key);else if(e.key==='Backspace')put('⌫');else if(e.key==='Enter'&&cur!=null){e.preventDefault();c.submit(cur)}};addEventListener('keydown',kd);offs.push(()=>removeEventListener('keydown',kd))}};
 const killer=setInterval(()=>{if(!c.alive()){offs.forEach(f=>f());clearInterval(killer)}else if(c.done)clearInterval(killer)},400);
 // 숫자판 종목은 숫자판을 먼저 그려 크기를 확정한 뒤 그림을 그린다
 const probe=/^(calc|dec|lread|vread|aread|area)$/.test(g.id);if(probe)c.pad();else if(/^(line|ldraw|amake|roll|pct|back|time|pour)$/.test(g.id))ctl.innerHTML='<div style="height:88px"></div>';else if(g.id==='scale')ctl.innerHTML='<div style="height:190px"></div>';
 c.W=stage.clientWidth;c.H=stage.clientHeight;svg.setAttribute('viewBox',`0 0 ${c.W} ${c.H}`);svg.setAttribute('stroke-linecap','butt');if(!probe)ctl.innerHTML='';else c.pad=()=>{};
 if(/^(line|ldraw|amake|roll|pct|back|time|pour)$/.test(g.id))ctl.style.minHeight='88px';if(g.id==='scale')ctl.style.minHeight='';
 g.play(c,q);
 if(lim){const i=tb.firstChild;i.getAnimations().forEach(a=>a.cancel());const an=i.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:lim*1000,fill:'forwards'});c.tm=setTimeout(()=>c.submit(cur),lim*1000);offs.push(()=>an.pause())}
 }
function scoreOf(g,q,a){if(a==null)return 0;if(g.choice&&q.choice!==false||g.id==='life')return a===q.t?100:0;if(g.score)return g.score(q,a);const e=Math.abs(a-q.t)/(q.ref||q.t),f=g.free;return e<=f?100:Math.max(0,Math.round(100*(1-(e-f)/(g.zero-f))))}
const word=s=>s===100?'딱!':s>=90?'거의 딱!':s>=70?'얼추 맞았어요':s>=40?'조금 더 가까이':'다음엔 할 수 있어요';
function result(g,q,A,c){const s=ses,P=A.map(a=>scoreOf(g,q,a)),pt=P[P.length-1],exact=g.choice||g.id==='life',unit=q.unit||g.unit||'';
 $('#tbar').style.display='none';
 const fm=v=>v==null?'시간 끝':exact&&typeof v==='string'?v:(g.fmt?g.fmt(v,q):nf(v))+(unit&&!(typeof v==='object')?(unit==='°'||unit==='%'?unit:' '+unit):'');
 const T=g.say?g.say(q):fm(q.t);
 const sg=exact||g.set||A[0]==null||s.mode==='duel'?null:(A[0]-q.t)/(q.ref||q.t);
 // 결과 카드가 그림을 가리지 않도록 그림은 같은 좌표계 안에서 줄어든다
 if(A[A.length-1]!=null)g.reveal(c,A[A.length-1],q);else if(g.choice||/calc|dec/.test(g.id))g.reveal(c,0,q);
 P.forEach((p,k)=>s.sum[k]+=p);s.log.push({id:s.x.k,p:P,sg});
 if(s.mode!=='duel'){s.combo=pt>=80?s.combo+1:0;s.maxc=Math.max(s.maxc,s.combo);if(s.mode==='live'&&pt<60)s.hp--}
 ctl.style.minHeight='';const mine=P.length>1?P.map((p,k)=>`<p><b>${k+1}번</b> ${fm(A[k])} · <b>${p}점</b></p>`).join(''):`<p>내 답 ${fm(A[0])}${sg!=null&&pt<100&&!g.noDiff?` · ${fm(Math.abs(+(g.fmt?A[0]:A[0]).toFixed(2)-q.t))} ${sg>0?'크게':'작게'} 어림했어요`:''}</p>`;
 const win=P.length>1?(P[0]===P[1]?'비겼어요!':`${P[0]>P[1]?1:2}번이 더 가까워요!`):word(pt);
 const pose=top0=>top0>=90?'jump':top0>=60?'ruler':top0>=40?'think':'oops';ctl.innerHTML=`<div id="res"><div class="g"><img src="img/${pose(Math.max(...P))}.webp" alt="">${P.length>1?'':'<div class="pt">0</div>'}<div class="sp"><h3>${win}</h3><p>정답 <b>${T}</b></p>${mine}</div></div><p class="tip">${pt<90||P.length>1?tipOf(s.x):''}</p><button class="btn" style="width:100%">${s.i+1>=s.n||s.hp<=0?'결과 보기':'다음 문제'}</button></div>`;
 const b=ctl.querySelector('.btn'),e=ctl.querySelector('.pt');b.onclick=()=>{s.i++;next()};setTimeout(()=>b.isConnected&&b.focus({preventScroll:true}),250);
 if(e){const t0=performance.now(),f=t=>{const k=clamp((t-t0)/600,0,1);e.textContent=Math.round(pt*(1-(1-k)**3));k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
 hud();const top=Math.max(...P);snd(top>=90?'great':top>=60?'ok':'bad');if(top>=90)boom(top===100?34:18);
 if(s.combo>1){const d=document.createElement('div');d.id='combo';d.textContent=`${s.combo} 콤보!`;play.append(d);d.animate([{transform:'translateX(-50%) rotate(-5deg) scale(0)'},{transform:'translateX(-50%) rotate(-5deg) scale(1.15)',offset:.25},{transform:'translateX(-50%) rotate(-5deg) scale(1)',offset:.75},{transform:'translateX(-50%) rotate(-5deg) scale(1)',opacity:0}],1100).onfinish=()=>d.remove()}}
function boom(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const fx=$('#fx');for(let i=0;i<n;i++){const e=document.createElement('i');e.style.cssText=`left:50%;top:45%;background:${pick(['#fff','#ffcf24',RED,'#2fa8ff','#12c2a0'])};border-radius:${pick(['0','50%'])}`;fx.append(e);const x=rf(-.5,.5)*innerWidth,y=rf(-.45,.1)*innerHeight;e.animate([{transform:'none'},{transform:`translate(${x*.8}px,${y}px) rotate(300deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${x}px,${y+innerHeight*.7}px) rotate(800deg)`}],{duration:rf(900,1600),easing:'ease-out'}).onfinish=()=>e.remove()}}

function finish(){tok++;const s=ses,L=s.log,by={};L.forEach(l=>(by[l.id]=by[l.id]||[]).push(l.p[0]));const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
 const again=`<div class="row" style="margin-top:18px"><button class="btn w" data-h>다른 종목</button><button class="btn sp" data-a>한 번 더!</button></div>`;let h;
 if(s.mode==='duel'){const[a,b]=s.sum;h=`<h2 class="c">${a===b?'무승부!':`${a>b?1:2}번 친구 승리!`}</h2><div class="end">${a} : ${b}</div>`}
 else{const m=avg(L.map(l=>l.p[0]));let nw=false;
  const ok=L.filter(l=>l.p[0]>=60).length,cnt={};L.forEach(l=>{if(l.p[0]>=60)cnt[l.id]=(cnt[l.id]||0)+1});const st0=Object.keys(by).reduce((a,id)=>a+starsOf(id),0);
  for(const id in cnt)S.run[id]=Math.max(S.run[id]||0,cnt[id]);const up=Object.keys(by).reduce((a,id)=>a+starsOf(id),0)-st0;
  const k='run:'+[...s.ids].sort().join();if(ok>(S.best[k]||0)){S.best[k]=ok;nw=true}save();
  const g=L.filter(l=>l.sg!=null),t=g.length?g.reduce((x,l)=>x+l.sg,0)/g.length:0;const ten=g.length<3?'':Math.abs(t)<.03?'크게도 작게도 치우치지 않고 고르게 어림했어요.':`실제보다 ${t>0?'크게':'작게'} 어림하는 편이에요. 다음에는 처음 떠오른 값보다 조금 ${t>0?'작게':'크게'} 말해 보세요.`;
  h=`<h2 class="c">${ok>=15?'어림 달인!':ok>=10?'어림 고수!':ok>=5?'잘했어요!':'다시 도전!'}</h2><div class="end">${ok}문제</div><p class="c">통과! ${nw?'최고 기록이에요. ':''}${up?`별 ${up}개를 새로 얻었어요. `:''}평균 ${m}점 · 최대 ${s.maxc}콤보 · ${LV[s.lv]}</p>${ten?`<p class="bub">${ten}</p>`:''}${again}<h3>${s.ids.length>1?'종목별 점수':'문제별 점수'}</h3>${(s.ids.length>1?Object.entries(by).map(([id,a])=>[BY[QS[id].id].n,avg(a)]):L.slice(-10).map((l,i)=>[`${Math.max(0,L.length-10)+i+1}번`,l.p[0]])).map(([n,v])=>`<div class="bar"><span>${n}</span><i><b style="width:${v}%"></b></i><b>${v}</b></div>`).join('')}`;if(nw&&ok)snd('great')}
 open(`<img src="img/${s.mode==='duel'||L.filter(l=>l.p[0]>=60).length>=5?'trophy':'think'}.webp" alt="">`+h+(s.mode==='duel'?again:''));const ids=s.ids;sheet.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('h'in b.dataset)quit();else{shut();start(ids)}}}
drawHome();

['jump','think','ruler','oops','trophy'].forEach(n=>{new Image().src='img/'+n+'.webp'});
