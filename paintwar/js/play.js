/* 물감 대격돌 · 학생 화면 */
(function(){'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),QS=new URLSearchParams(location.search);
const SS={g(k){try{return sessionStorage.getItem(k)}catch(e){return null}},s(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const demo=window.name==='demo'&&parent!==window;let id=SS.g('pw-id');if(!id||demo){id='p'+Math.random().toString(36).slice(2,10);SS.s('pw-id',id)}
let net=null,info=null,tm=0,nm='',st=null,Q=null,tok=0,combo=0,ok=0,no=0,busy=false,frozen=0,out=[],joined=false,jt=0,ot=0,lastS=0,ph='';
let av=[0,0],ult=0,aim=null,RQ=[],cnt=0,redo=0,sgT=0;try{const v=JSON.parse(localStorage.getItem('pw-av'));if(Array.isArray(v))av=[v[0]%8|0,v[1]%4|0];else throw 0}catch(e){av=[Math.random()*8|0,Math.random()*4|0]}
const ULT=8,AV=(t,h)=>`<span class="av"${h?` style="height:${h}"`:''}><img src="art/b${' AB'[t||1]}.webp" alt=""><img src="art/f${av[1]}.webp" alt=""><img src="art/h${av[0]}.webp" alt=""></span>`;
const award=c=>c>=5?3:c>=3?2:1;
/* ---------- 들어가기 ---------- */
const er=t=>$('#er').textContent=t||'';
function connect(code){er('방을 찾는 중이에요…');if(net)net.close();let k=0;net=demo?PWNet.demoGuest(on,up):PWNet.guest(code,on,up);clearInterval(jt);jt=setInterval(()=>{if(info||demo&&k>20)return;if(++k>6){er(on1?'방을 찾지 못했어요. 코드를 다시 확인해 주세요.':'서버에 연결하지 못했어요. 인터넷을 확인하고 잠시 뒤 다시 눌러 주세요.');clearInterval(jt);net.close();net=null;return}net.send({t:'q',id})},1300)}
function up(s){if(s==='on')on1=true;$('#net').hidden=s==='on'||!joined;if(s==='on'){if(joined)net.send({t:'j',id,nm,tm,av});else net.send({t:'q',id})}}
function step2(){$('#bk').textContent='← 뒤로';$('#s1').hidden=true;$('#s2').hidden=false;er('');chr();if(info.mode==='one'){$('#tms').innerHTML='<p style="grid-column:1/-1">팀은 자동으로 정해져요</p>'}else{const fx=info.mode==='duel'&&(QS.get('t')==='1'||QS.get('t')==='2');$('#tms').innerHTML=info.names.map((n,i)=>`<button data-t="${i+1}" class="${tm===i+1?'on':''}"><img src="art/drop${'AB'[i]}.webp" alt="">${esc(n)}</button>`).filter((_,i)=>!fx||i+1===tm).join('');$('#tms').classList.toggle('one',!!fx);$('#tms').querySelectorAll('button').forEach(b=>b.onclick=()=>{tm=+b.dataset.t;SND.tap();step2()})}}
const HN=['새싹','왕관','마법사','야구모자','리본','헤드폰','고깔','별 안테나'],FN=['용감','방긋','윙크','메롱'];
function chr(){$('#chr').innerHTML=AV(tm||1)+`<div><div class="rw">${HN.map((n,i)=>`<button data-h="${i}" class="${av[0]===i?'on':''}" aria-label="${n}"><img src="art/h${i}.webp" alt=""></button>`).join('')}</div><div class="rw f">${FN.map((n,i)=>`<button data-f="${i}" class="${av[1]===i?'on':''}" aria-label="${n}"><img src="art/f${i}.webp" alt=""></button>`).join('')}</div></div>`;$('#chr').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.h)av[0]=+b.dataset.h;else av[1]=+b.dataset.f;try{localStorage.setItem('pw-av',JSON.stringify(av))}catch(e){}SND.tap();chr()})}
/* 뒤로: 이름 쓰는 화면 → 방 코드 화면 → 처음 화면 */
const exit=()=>{if(net)net.send({t:'o',id});setTimeout(()=>{location.href='index.html'},net?350:0)};
$('#bk').hidden=demo;$('#bk').onclick=()=>{SND.tap();if($('#s2').hidden)return exit();clearInterval(jt);clearInterval(ot);if(net)net.close();net=null;info=null;tm=0;$('#s2').hidden=true;$('#s1').hidden=false;$('#bk').textContent='← 처음 화면';er('')};
/* 대기실에서 반이나 캐릭터를 잘못 골랐을 때 */
function redoBtn(){if(demo)return;$('#ov').insertAdjacentHTML('beforeend','<div class="rb"><button class="btn sm" id="o1">반·캐릭터 다시 고르기</button><button class="btn sm" id="o2">나가기</button></div>');$('#o1').onclick=()=>{SND.tap();joined=false;ph='';st=null;$('#ov').hidden=true;$('#app').hidden=true;$('#join').hidden=false;step2()};$('#o2').onclick=exit}
$('#b1').onclick=()=>{const c=$('#cd').value.replace(/\D/g,'');if(c.length!==6)return er('숫자 6자리를 넣어 주세요.');SND.wake();SS.s('pw-code',c);connect(c)};$('#cd').onkeydown=e=>{if(e.key==='Enter')$('#b1').click()};
$('#b2').onclick=()=>{nm=$('#nm').value.trim();if(!nm)return er('이름이나 별명을 써 주세요.');if(info.mode!=='one'&&!tm)return er('우리 반을 골라 주세요.');SND.wake();SS.s('pw-nm',nm);er('들어가는 중이에요…');net.send({t:'j',id,nm,tm,av});let k=0;clearInterval(ot);ot=setInterval(()=>{if(joined||++k>4)return clearInterval(ot);net.send({t:'j',id,nm,tm,av})},2500)};
let ASK=null,askG=0,on1=false;
function setInfo(m){const g=+m.g>=1&&+m.g<=6?+m.g:6;info={mode:m.mode,g,names:m.names,subs:m.subs||['수학'],units:m.units||[]};if(askG!==g){ASK=ASKfor(g);askG=g}ASK.only(info.subs)}
/* ---------- 소식 받기 ---------- */
function on(m){if(m.t==='i'){const f=!info;setInfo(m);if(!joined){if(f&&demo&&!$('#nm').value)$('#nm').value='나';if(f&&info.mode!=='one'&&(QS.get('t')==='1'||QS.get('t')==='2'))tm=+QS.get('t');if(f||!$('#s2').hidden)step2()}}
  else if(m.t==='w'&&m.L){const e=m.L.find(x=>x[0]===id);if(!e)return;setInfo(m);tm=e[1];nm=e[2];av=[e[3],e[4]];joined=true;$('#join').hidden=true;$('#app').hidden=false;document.body.classList.toggle('t2',tm===2);$('#bi').innerHTML=AV(tm);$('#bn').textContent=nm;if(!ph){wait('곧 시작해요!','큰 화면을 봐 주세요');redoBtn()}fit()}
  else if(m.t==='x'&&m.id===id){if(m.full)er('지금은 들어갈 수 없어요.');else if(joined){if(st&&!m.kick){joined=false;leave('방에서 나왔어요')}}}
  else if(m.t==='bye'){joined=false;leave('선생님이 방을 닫았어요')}
  else if(m.t==='s'&&joined){lastS=Date.now();state(m)}}
function leave(t){$('#ov').hidden=false;$('#ov').innerHTML=`<b>${t}</b><button class="btn sun" id="re">처음으로</button>`;$('#re').onclick=()=>location.href='index.html'}
const wait=(a,b,im)=>{const o=$('#ov');o.hidden=false;o.innerHTML=`${AV(tm,'min(38vh,240px)')}<b>${esc(a)}</b><div>${b||''}</div>`};
let opt=new Map(),pop=new Map(),focus=-1,vis=null;
function state(s){const was=st;if(was&&was.W===s.W&&was.g.length===s.g.length)for(let i=0;i<s.g.length;i++)if(s.g[i]!==was.g[i]&&!opt.has(i))pop.set(i,performance.now()+Math.random()*180);
  st=s;const now=performance.now();for(const[i,t]of opt)if(+s.g[i]===tm||now-t>2600)opt.delete(i);
  for(const[p,n]of s.rj||[])if(p===id&&s.ph==='play'){tok+=n;spend(seq,-9)}
  for(const f of s.fx||[]){if(f.p===id){if(f.k==='praise'){ult=ULT;toast('선생님이 칭찬했어요! 필살기 충전!');SND.wrap()}else if(f.k==='bomb'){toast('선물 상자: 물감 폭탄!');SND.boom()}else if(f.k==='line'){toast('선물 상자: 한 줄 칠하기!');SND.line()}else if(f.k==='ice'){toast('선물 상자: 상대 팀 얼리기!');SND.ice()}else if(f.k==='dud'){toast('선물 상자: 꽝!');SND.dud()}else if(f.k==='rocket'){toast('물감 로켓 명중!');SND.boom()}else if(f.k==='rain'){toast('물감 비가 내려요!');SND.line()}else if(f.k==='wrap'){toast(`둘러싸기 성공! ${f.c}칸을 뒤집었어요`);SND.wrap()}}
    else if(f.k==='ch'&&f.w==='cheer'&&f.t===tm)toast('선생님 응원! 20초 동안 한 칸씩 더');else if(f.k==='tqok'&&f.t===tm)toast('선생님 문제 성공! 물감 대폭발');else if(f.k==='tqno'&&f.t===tm)toast('선생님 문제는 다음 기회에!');else if(f.k==='gold')toast('황금 땅 등장! 한 칸에 3점');else if(f.k==='last')toast('마지막 1분! 점수는 비밀');else if(f.k==='coop')toast(`미션! 우리 팀이 함께 ${f.go[tm]}문제를 맞혀요!`);else if(f.k==='boom'&&f.t===tm&&f.f)toast('우리 팀 물감 대폭발!')}
  if(s.ph!==ph){ph=s.ph;if(ph==='lobby'){reset();wait('곧 시작해요!','큰 화면을 봐 주세요');redoBtn()}else if(ph==='count'){reset();wait('준비!','문제를 맞히면 우리 땅이 저절로 칠해져요')}else if(ph==='play'){$('#ov').hidden=true;focus=-1;if(!Q)next();SND.go();fit()}else if(ph==='reveal'){Q=null;tok=0;wait('시간 끝!','큰 화면에서 땅을 세고 있어요')}else if(ph==='end'){const w=s.win;wait(w===0?'무승부!':w===tm?'우리 팀 승리!':'아쉬워요!',`<div class="st"><span>맞힌 문제 ${ok}개</span><span>정답률 ${ok+no?Math.round(100*ok/(ok+no)):0}%</span><span>최고 ${best}연속</span>${redo?`<span>다시 맞힌 문제 ${redo}개</span>`:''}</div>`,w===tm||w===0?'win':'drop');if(w===tm)SND.win();if(demo){$('#ov').insertAdjacentHTML('beforeend','')}}}
  $('#tm').textContent=ph==='play'?`${Math.ceil(s.tl)/60|0}:${String(Math.ceil(s.tl)%60).padStart(2,'0')}`:'-';$('#sc').innerHTML=s.sc?`<i>${s.sc[0]}</i> : <i>${s.sc[1]}</i>`:'점수 비밀';
  frozen=ph==='play'?s.fz[tm-1]:0;$('#icy').hidden=!(frozen>0||s.ps||s.tmo);$('#icy').firstElementChild.innerHTML=s.ps?'잠깐 멈춤':s.tmo?`작전 타임 ${s.tmo}<br><small style="font:400 1.5rem var(--rnd)">우리 반끼리 작전을 짜요</small>`:'꽁꽁!<br><small style="font:400 1.5rem var(--rnd)">상대가 우리 팀을 얼렸어요</small>';
  if(ph!=='play'){aim=null;$('#pick').hidden=true}else if((s.sg||[]).some(g=>g[0]===tm&&!(was&&was.sg||[]).some(h=>h[0]===g[0]&&h[1]===g[1]&&h[2]===g[2])))SND.tick();acts();teacherQ();dirty=true}
let best=0;function reset(){tok=combo=ok=no=best=ult=cnt=redo=0;RQ=[];aim=null;goal=-1;hadQ=null;tqs=new Set();Q=null;opt.clear();out=[];$('#cb').hidden=true;$('#tip').innerHTML=''}
let tt=0;function toast(t){const e=$('#tip');e.innerHTML=`<span>${esc(t)}</span>`;clearTimeout(tt);tt=setTimeout(()=>{tt=0;tip()},2200)}function tip(){if(!tt)$('#tip').innerHTML=''}
/* ---------- 필살기와 팀 신호 ---------- */
const KN={rocket:['물감 로켓','고른 곳에 3×3 칠하기'],shield:['방패','둘레 5×5 우리 땅을 10초 지키기'],rain:['물감 비','여기저기 7칸 칠하기']},SN={go:'여기 모여!',def:'막아 줘!',wrap:'둘러싸자!'};
function acts(){const u=$('#ul'),r=ult>=ULT;u.classList.toggle('rdy',r);u.disabled=!r;u.querySelector('i').style.width=100*ult/ULT+'%';u.querySelector('span').textContent=aim&&KN[aim]?'취소':r?'필살기 쓰기!':`필살기 ${ult}/${ULT}`;const w=Math.ceil((sgT-Date.now())/1000);$('#sg').disabled=w>0;$('#sg').textContent=aim&&SN[aim]?'취소':w>0?`신호 ${w}초`:'팀 신호'}
const shut=()=>{aim=null;$('#pick').hidden=true;clearTimeout(tt);tt=0;tip();acts();dirty=true};
$('#ul').onclick=()=>{if(aim&&KN[aim])return shut();if(ult<ULT||ph!=='play')return;const p=$('#pick');aim=null;p.hidden=false;p.innerHTML='<b>필살기를 골라요</b>'+Object.keys(KN).map(k=>`<button class="btn" data-k="${k}"><strong>${KN[k][0]}</strong>${KN[k][1]}</button>`).join('')+'<button class="btn sm" data-k="">닫기</button>';p.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;SND.tap();if(!k)return shut();p.hidden=true;if(k==='rain')return fire('rain');aim=k;hold(k==='rocket'?'로켓을 떨어뜨릴 곳을 눌러요':'방패로 지킬 우리 땅을 눌러요');acts();dirty=true})};
$('#sg').onclick=()=>{if(aim&&SN[aim])return shut();if(ph!=='play')return;const p=$('#pick');aim=null;p.hidden=false;p.innerHTML='<b>우리 팀에게만 보여요</b>'+Object.keys(SN).map(k=>`<button class="btn" data-k="${k}"><strong>${SN[k]}</strong></button>`).join('')+'<button class="btn sm" data-k="">닫기</button>';p.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;SND.tap();if(!k)return shut();p.hidden=true;aim=k;hold('깃발을 꽂을 곳을 눌러요');acts();dirty=true})};
function fire(k,i){if(frozen>0||st.ps||ph!=='play')return toast('지금은 쓸 수 없어요');ult=0;out.push(i==null?{u:k}:{u:k,i});flush();SND.wrap();shut();if(k==='shield')toast('방패! 10초 동안 지켜요')}
function hold(t){clearTimeout(tt);tt=1;$('#tip').innerHTML=`<span>${t}</span>`}
/* ---------- 문제 ---------- */
let hadQ=null,tqs=new Set();
/* 선생님 문제가 오면 바로 그 문제를 보여주고, 풀던 문제는 끝난 뒤 돌려줘요 */
function teacherQ(){const q=st&&st.tq;if(Q&&Q.z&&!busy&&(!q||q.n!==Q.z)){Q=null;return next()}if(q&&q.t===tm&&!tqs.has(q.n)&&!busy&&ph==='play'){tqs.add(q.n);if(Q)hadQ=Q;seq++;Q=Object.assign({},q.q,{z:q.n});ask();SND.event()}}
const ask=()=>{busy=false;const V=MATH.view(Q);const q=st&&st.tq;$('#qz').classList.toggle('tq',!!Q.z);$('#qq').innerHTML=(Q.z?'<span class="rt big">선생님 문제! 우리 반이 함께 맞혀요</span>':Q.re?'<span class="rt">다시 도전! 맞히면 한 칸 더</span>':'')+V.q;$('#qq').classList.toggle('fg',!!Q.fig);$('#ch').innerHTML=V.ch.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');$('#ch').querySelectorAll('button').forEach(b=>b.onclick=()=>answer(+b.dataset.i))};
let seq=0;function next(){if(ph!=='play')return;if(hadQ){seq++;Q=hadQ;hadQ=null;return ask()}const S=info.subs,m=S.includes('수학'),o=S.length-(m?1:0);seq++;const useM=m&&(!o||Math.random()<Math.max(.4,1/(o+1)));const rq=RQ.length&&RQ[0].due<=cnt?RQ.shift():null;if(rq){if(rq.u)Q=MATH.make([rq.u],1,rq.ty);else{const o=shuffle(rq.Q.ch.map((c,i)=>[c,rq.Q.str[i],i===rq.Q.ok]));Q=Object.assign({},rq.Q,{ch:o.map(x=>x[0]),str:o.map(x=>x[1]),ok:o.findIndex(x=>x[2])})}Q.re=1}else Q=useM?MATH.make(info.units.slice(),combo>=6?3:combo>=3?2:1):ASK.next();ask()}
function plus(n){const e=document.createElement('div');e.className='plus';e.textContent=`+${n}칸`;$('#qz').append(e);setTimeout(()=>e.remove(),900)}
function answer(i){if(busy||!Q||ph!=='play'||frozen>0||st.ps||st.tmo)return;busy=true;cnt++;const y=i===Q.ok,B=[...$('#ch').children];B.forEach((b,k)=>b.classList.add(k===Q.ok?'ok':k===i?'no':'dim'));
  if(y){ok++;combo++;best=Math.max(best,combo);const n=award(combo)*(st.ev&&st.ev.k==='x2'?2:1)+(Q.re?1:0)+(st.cr&&st.cr[tm-1]>0?1:0);if(Q.re)redo++;tok+=n;plus(n);ult=Math.min(ULT,ult+1);if(ult===ULT)toast('필살기가 준비됐어요!');acts();SND.good(combo);out.push(Object.assign({a:1},Q.re?{b:1}:null,Q.z?{z:Q.z}:null))}else{no++;combo=0;if(RQ.length<6&&!Q.z)RQ.push(Q.unit?{due:cnt+3,u:Q.unit,ty:Q.ty}:{due:cnt+3,Q});SND.bad();out.push({a:2,q:Q.plain,r:Q.str[Q.ok],s:Q.sub,z:Q.z||0});try{navigator.vibrate&&navigator.vibrate(80)}catch(e){}}
  $('#cb').hidden=combo<2;$('#cb').textContent=combo+'연속';flush();const k=seq;setTimeout(()=>{if(k!==seq||ph!=='play')return;if(y)spend(k,0);else next()},y?330:2100)}
/* 맞히면 바로 칠해져요. 지도를 눌러 두면 그쪽으로 뻗어 가요 */
let goal=-1;
function pickCell(){const W=st.W,T=[];for(let i=0;i<st.g.length;i++)if(can(i))T.push(i);if(!T.length)return-1;if(goal>=0&&own(goal)===tm){goal=-1;dirty=true}
  let b=null;for(const i of T){let v=Math.random()*1.4+(own(i)?1.2:0)+(st.au.includes(i)?5:0)+(st.b.includes(i)?8:nb(i).some(j=>st.b.includes(j))?2.5:0)+nb(i).filter(j=>own(j)===tm).length*.5;if(goal>=0)v-=Math.hypot(i%W-goal%W,(i/W|0)-(goal/W|0))*9;if(!b||v>b.v)b={v,i}}return b.i}
function spend(k,n){if(ph!=='play'||!st)return;if(tok>0&&!(frozen>0)&&!st.ps&&!st.tmo){const i=pickCell();if(i>=0)paint(i);else tok=0}if(tok>0&&n<16)return setTimeout(()=>spend(k,n+1),frozen>0?500:150);if(k===seq&&n>=0)setTimeout(()=>{if(k===seq)next()},220)}
let ft=0;function flush(){clearTimeout(ft);ft=setTimeout(()=>{if(out.length&&net){net.send({t:'m',id,e:out.splice(0,10)});if(out.length)flush()}},demo?60:450)}
/* ---------- 지도 ---------- */
const own=i=>opt.has(i)?tm:+st.g[i],isB=i=>{const W=st.W,m=st.H/2|0,x=i%W,y=i/W|0;return y>=m-1&&y<=m&&(x<2||x>=W-2)},foe=i=>isB(i)&&(i%st.W<2?1:2)!==tm;
const nb=i=>{const W=st.W,x=i%W,o=[];if(x)o.push(i-1);if(x<W-1)o.push(i+1);if(i>=W)o.push(i-W);if(i<W*(st.H-1))o.push(i+W);return o};
const held=i=>(st.sh||[]).some(([t,c])=>t!==tm&&+st.g[i]===t&&Math.abs(c%st.W-i%st.W)<=2&&Math.abs((c/st.W|0)-(i/st.W|0))<=2);
const seen=i=>{if(st.sc||ph!=='play')return true;if(focus<0)focus=home();const W=st.W;return Math.hypot(i%W-focus%W,(i/W|0)-(focus/W|0))<4.6};
const home=()=>{const a=[];for(let i=0;i<st.g.length;i++)if(can(i))a.push(i);return a.length?a[Math.floor(Math.random()*a.length)]:0};
const can=i=>own(i)!==tm&&!foe(i)&&!held(i)&&nb(i).some(j=>own(j)===tm);
const targets=()=>{const o=[];for(let i=0;i<st.g.length;i++)if(can(i)&&seen(i))o.push(i);if(!o.length&&!st.sc){focus=home();for(let i=0;i<st.g.length;i++)if(can(i)&&seen(i))o.push(i)}return o};
function paint(i){tok--;opt.set(i,performance.now());pop.set(i,performance.now());focus=i;out.push({p:[i]});flush();SND.paint();dirty=true;for(let k=0;k<8;k++){const a=Math.random()*6.28,v=1+Math.random()*3;drops.push({x:i%st.W+.5,y:(i/st.W|0)+.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,r:.1+Math.random()*.16})}}
const mc=$('#mc'),x=mc.getContext('2d');let mw=0,mh=0,cs=20,ox=0,oy=0,px=0,py=0,dirty=true,drops=[],R=1;const IM={};for(const n of['gift','crown','fortA','fortB']){IM[n]=new Image();IM[n].onload=()=>dirty=true;IM[n].src='art/'+n+'.webp'}
function fit(){const r=$('#mp');mw=r.clientWidth;mh=r.clientHeight;R=Math.min(2,devicePixelRatio||1);mc.width=mw*R;mc.height=mh*R;px=py=0;dirty=true}new ResizeObserver(fit).observe($('#mp'));
function lay(){const W=st.W,H=st.H,f=Math.min((mw-12)/W,(mh-12)/H);cs=f;const w=W*cs,h=H*cs;let bx=(mw-w)/2,by=(mh-h)/2;if(w>mw-10){const fx=focus>=0?focus%W:tm===1?3:W-4;bx=mw/2-(fx+.5)*cs}if(h>mh-10){const fy=focus>=0?focus/W|0:H/2;by=mh/2-(fy+.5)*cs}
  ox=bx+px;oy=by+py;if(w>mw-10)ox=Math.min(8,Math.max(mw-w-8,ox));else ox=(mw-w)/2;if(h>mh-10)oy=Math.min(8,Math.max(mh-h-8,oy));else oy=(mh-h)/2}
const CO=['#fff0d6','#2a7bff','#ff7f1c'],CD=['#e2cfa8','#0f4fc4','#d15500'],CL=['#fffaf0','#73adff','#ffb069'];
const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
function draw(t){if(!st||!mw)return;lay();x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,mw,mh);const W=st.W,g=cs*.05,T=null,pu=.5+.5*Math.sin(t/170);x.fillStyle='#fff';rr(ox-5,oy-5,W*cs+10,st.H*cs+10,cs*.35);x.fill();
  for(let i=0;i<st.g.length;i++){const a=ox+(i%W)*cs,b=oy+(i/W|0)*cs;if(a>mw||b>mh||a<-cs||b<-cs)continue;if(!seen(i)){x.fillStyle=(i%W+(i/W|0))%2?'#b9b1dc':'#c6bfe6';x.fillRect(a,b,cs+.5,cs+.5);continue}
    const o=own(i);let k=1;const p=pop.get(i);if(p!=null){const e=(t-p)/320;if(e>=1)pop.delete(i);else if(e>0)k=1+Math.sin(e*3.14)*.28}const s=(cs-g*2)*k,q=(cs-s)/2;x.fillStyle=CD[o];rr(a+q,b+q+cs*.05,s,s,cs*.2);x.fill();x.fillStyle=CO[o];rr(a+q,b+q-cs*.02,s,s*.94,cs*.2);x.fill();x.fillStyle=CL[o];x.globalAlpha=.65;rr(a+q+s*.12,b+q+s*.07,s*.5,s*.16,s*.08);x.fill();x.globalAlpha=1;
    if(st.au.includes(i)){x.strokeStyle='#ffd23a';x.lineWidth=cs*.13;rr(a+g+cs*.05,b+g+cs*.03,cs*.82,cs*.78,cs*.16);x.stroke()}
    if(T){if(T.has(i)){x.lineWidth=cs*(.08+.06*pu);x.strokeStyle='#fff';rr(a+g,b+g,cs-g*2,cs-g*2,cs*.2);x.stroke();x.fillStyle=`rgba(255,61,127,${.35+.35*pu})`;x.beginPath();x.arc(a+cs/2,b+cs/2,cs*(.15+.07*pu),0,6.3);x.fill()}else if(o!==tm){x.fillStyle='#241a4d1c';x.fillRect(a,b,cs,cs)}}}
  const im=(n,cx,cy,h)=>{const m=IM[n];if(m.naturalWidth){const w=h*m.naturalWidth/m.naturalHeight;x.drawImage(m,cx-w/2,cy-h,w,h)}};
  for(const i of st.b)if(seen(i)){const j=Math.sin(t/300+i)*.04;im('gift',ox+(i%W+.5)*cs,oy+((i/W|0)+.96+j)*cs,cs*1.02)}
  const m=st.H/2|0;if(seen((m)*W))im('fortA',ox+1*cs,oy+(m+.98)*cs,cs*2.5);if(seen(m*W+W-1))im('fortB',ox+(W-1)*cs,oy+(m+.98)*cs,cs*2.5);
  for(const[t2,c]of st.sh||[]){const X=c%W,Y=c/W|0,a=Math.max(0,X-2),b=Math.max(0,Y-2),e=Math.min(W,X+3),f=Math.min(st.H,Y+3);if(!seen(c))continue;x.fillStyle=t2===1?'#69b2ff33':'#ffb06233';x.strokeStyle=t2===1?'#0b49b8':'#c24a00';x.lineWidth=cs*.14;x.setLineDash([cs*.4,cs*.25]);rr(ox+a*cs,oy+b*cs,(e-a)*cs,(f-b)*cs,cs*.6);x.fill();x.stroke();x.setLineDash([])}
  if(aim&&SN[aim]==null){x.strokeStyle='#ff3d7f';x.lineWidth=5;rr(ox-3,oy-3,W*cs+6,st.H*cs+6,10);x.stroke()}
  if(goal>=0&&seen(goal)){const cx=ox+(goal%W+.5)*cs,cy=oy+((goal/W|0)+.5)*cs,r=cs*(.75+.2*pu);x.strokeStyle='#fff';x.lineWidth=cs*.34;x.beginPath();x.arc(cx,cy,r,0,6.3);x.stroke();x.strokeStyle='#ff3d7f';x.lineWidth=cs*.2;x.beginPath();x.arc(cx,cy,r,0,6.3);x.stroke();x.fillStyle='#ff3d7f';x.beginPath();x.arc(cx,cy,cs*.2,0,6.3);x.fill()}
  for(const[t2,c,k,n]of st.sg||[]){if(t2!==tm)continue;const h=Math.max(20,cs*.95),s=SN[k];x.font=`${h*.72}px Jua,sans-serif`;const w=x.measureText(s).width+h*.8,cx=ox+(c%W+.5)*cs,cy=oy+((c/W|0)+.5)*cs,up=Math.sin(t/160)*3,L=Math.min(mw-w-4,Math.max(4,cx-w/2)),y0=Math.max(4,cy-h*1.9)+up;x.strokeStyle='#ff3d7f';x.lineWidth=4;x.beginPath();x.arc(cx,cy,cs*(.6+.25*pu),0,6.3);x.stroke();x.fillStyle='#ff3d7f';x.beginPath();x.moveTo(cx-6,y0+h-2);x.lineTo(cx+6,y0+h-2);x.lineTo(cx,y0+h+9);x.fill();rr(L,y0,w,h,h/2);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.fillText(s,L+h*.4,y0+h*.54)}
  for(let k=drops.length;k--;){const d=drops[k];d.t+=.05;if(d.t>1){drops.splice(k,1);continue}x.fillStyle=CO[tm];x.beginPath();x.arc(ox+(d.x+d.vx*d.t*.5)*cs,oy+(d.y+d.vy*d.t*.5+d.t*d.t)*cs,d.r*cs*(1-d.t),0,6.3);x.fill()}}
const busyIce=()=>frozen>0;
let lt=0;function tick(t){requestAnimationFrame(tick);if(!st||$('#app').hidden)return;if(dirty||tok>0||aim||(st.sg&&st.sg.length)||pop.size||drops.length||t-lt>250){if(t-lt<24)return;lt=t;dirty=false;draw(t)}if(joined&&!demo&&lastS&&Date.now()-lastS>9000)$('#net').hidden=false;else if(lastS&&Date.now()-lastS<3000)$('#net').hidden=true}requestAnimationFrame(tick);
let dn=null;mc.onpointerdown=e=>{dn={x:e.clientX,y:e.clientY,px,py,m:0};try{mc.setPointerCapture(e.pointerId)}catch(z){}};mc.onpointermove=e=>{if(!dn)return;const a=e.clientX-dn.x,b=e.clientY-dn.y;if(Math.hypot(a,b)>10)dn.m=1;if(dn.m){px=dn.px+a;py=dn.py+b;dirty=true}};
mc.onpointerup=e=>{const d=dn;dn=null;if(!d||d.m||!st||ph!=='play')return;const r=mc.getBoundingClientRect(),a=(e.clientX-r.left-ox)/cs,b=(e.clientY-r.top-oy)/cs;if(aim){const X=Math.floor(a),Y=Math.floor(b);if(X<0||Y<0||X>=st.W||Y>=st.H)return;const i=Y*st.W+X;if(KN[aim]){if(aim==='shield'&&own(i)!==tm)return hold('우리 색 땅을 눌러야 해요');return fire(aim,i)}out.push({g:aim,i});flush();sgT=Date.now()+8500;toast('우리 팀에게 신호를 보냈어요');SND.tap();aim=null;acts();dirty=true;return}const X=Math.floor(a),Y=Math.floor(b);if(X<0||Y<0||X>=st.W||Y>=st.H)return;const i=Y*st.W+X;if(own(i)===tm){goal=-1;toast('우리 땅이에요. 다른 곳을 눌러요')}else{goal=i;toast('이쪽으로 뻗어 갈게요!')}SND.tap();dirty=true};
addEventListener('keydown',e=>{if($('#app').hidden||!Q)return;const n=+e.key;if(n>=1&&n<=4)answer(n-1)});
setInterval(()=>{if(joined)acts()},1000);setInterval(()=>{if(joined&&net&&!demo)net.send({t:'h',id})},18000);
/* ---------- 시작 ---------- */
if(demo){$('#s1').innerHTML='<p>학생 화면을 준비하고 있어요…</p>';connect('');er('');const k=setInterval(()=>{if(info)clearInterval(k);else net.send({t:'q',id})},400)}
else{$('#nm').value=SS.g('pw-nm')||'';const c=(QS.get('c')||'').replace(/\D/g,'');if(c)$('#cd').value=c;if(!PWNet.ready){er('검토용 화면에서는 방에 들어갈 수 없어요.');$('#b1').disabled=true}else if(c.length===6)$('#b1').click()}
window.PWplay={fire,get av(){return av},set ult(v){ult=v;acts()},get s(){return{st,Q,tok,combo,ph,tm,joined}},answer,targets,paint};
})();
