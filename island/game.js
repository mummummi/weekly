let resume=null;try{resume=sessionStorage.isle}catch{}
const $=q=>document.querySelector(q),A=n=>`art/${n}.webp`,pic=n=>`<img src="${A(n)}" alt="">`;
const app=$('#app'),HOSTED=/github\.io$|^localhost$|^127\./.test(location.hostname),MODE=location.hash.slice(1);
const CH=['dog','bun'],NM=['몽이','소라'],EVI={chest:'it_chest',storm:'it_crate',fog:'it_star',guest:'it_heart',star:'it_star',last:'it_heart'};
const EVT={chest:['보물 상자가 떠내려왔어요!','오늘은 조개가 세 배! 둘 다 나누면 섬도 더 크게 자라요.'],storm:['태풍이 와요!',''],fog:['안개가 짙어요','오늘은 서로 말을 걸 수 없어요.'],guest:['손님 배가 지나가요','둘 다 나누면 이웃이 찾아와 섬이 크게 자라요.'],star:['별똥별이 떨어져요','둘 다 나누면 갈라진 금 하나가 아물어요.'],last:['마지막 밤이에요','내일은 없어요. 그래도 나눌까요?']};
let me=0,V=null,eng=null,bot=null,net=null,code='',key='',shown={},lastHeard=0,solo=false,timers=[],actId=0,pendAct=null,sayT={},peerIn=false;
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t},clr=()=>{timers.splice(0).forEach(clearTimeout)};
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
const mid=(fy=.44)=>[app.clientWidth/2,app.clientHeight*fy];
/* ───── 섬 ───── */
let front=0;
function sky(b){const pan=app.classList.contains('pan');app.className=b+(pan?' pan':'');document.querySelectorAll('.bg').forEach(e=>e.classList.toggle('on',e.dataset.b==b))}
document.querySelectorAll('.bg').forEach(e=>e.style.backgroundImage=`url(${A('bg_'+e.dataset.b)})`);
function isle(size,crack,anim=true){
  const st=stageOf(size),n=`isl${st}_${Math.min(2,crack)}`;if(shown.i==n)return;const up=shown.st==null||st>shown.st,ck=(shown.ck??0)<crack;shown.i=n;shown.st=st;shown.ck=crack;
  const a=$('#i'+front),b=$('#i'+(1-front));front=1-front;b.onload=()=>{b.style.opacity=1;a.style.opacity=0};b.src=A(n);
  if(anim){const e=$('#isle').firstElementChild.parentElement;e.classList.remove('quake');$('#i'+front).classList.remove('pop');void e.offsetWidth;if(ck){e.style.setProperty('animation','quake .6s linear');later(()=>e.style.animation='',650);SFX.bad()}else if(up){$('#i'+front).classList.add('pop');SFX.good();burst(...mid(),34);burst(...mid(),8,'it_star',7)}}
}
/* ───── 등장인물 ───── */
function who(p,pose){const el=p==me?$('#me'):$('#fr');if(!el.firstChild)el.innerHTML='<div class="bd"></div><div class="nm"></div>';
  const h=V.hats[p],k=pose+h+'';if(el.dataset.k!=k){el.dataset.k=k;el.querySelector('.bd').innerHTML=pic(CH[p]+'_'+pose)+(h>=0?pic('hat'+h):'')}
  const lk=V.ph=='choose'&&V.lock[p];el.classList.toggle('ok',!!lk);el.querySelector('.nm').innerHTML=(p==me?`나 (${NM[p]})`:solo?`${NM[p]}`:`친구 (${NM[p]})`)+(lk?' 골랐어요!':`${pic('it_shell')}${V.pocket[p]}`)}
function say(p,t){const el=p==me?$('#me'):$('#fr');el.querySelector('.say')?.remove();const s=document.createElement('div');s.className='say';s.textContent=t;el.append(s);clearTimeout(sayT[p]);sayT[p]=setTimeout(()=>s.remove(),3600);SFX.msg()}
function hud(sz=V.size,st=V.store){const n=Object.keys(NEED).map(Number).find(d=>d>=V.day),h=$('#hud');h.hidden=false;
  h.innerHTML=`<div class="chip">${V.day}일째 <span style="opacity:.55">/ ${NIGHTS}</span></div><div class="chip">섬<div class="bar"><i style="width:${shown.sz??sz}%"></i></div></div><div class="chip">${pic('it_crate')}창고 ${st}</div>${n?`<div class="chip" style="background:${n==V.day?'#ffd0c9':'#dfe7f5'}">${n==V.day?'오늘 밤':n-V.day+'일 뒤'} 태풍 · ${NEED[n]} 필요</div>`:''}`;
  shown.sz=sz;requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=h.querySelector('.bar i');if(i)i.style.width=sz+'%'}))}
function big(t,s){document.querySelectorAll('.big').forEach(e=>e.remove());const d=document.createElement('div');d.className='big';d.innerHTML=t+(s?`<small>${s}</small>`:'');$('#play').append(d);later(()=>d.remove(),1700)}
const panel=h=>{app.classList.toggle('pan',!!h);$('#mid').innerHTML=h?`<div class="panel">${h}</div>`:''};
const wait=t=>panel(`<h2>${t}<span class="dots"></span></h2><div class="talk">${talkBtns()}</div>`);
const TALK=['오늘 같이 나누자!','믿을게!','고마워!','미안해.','다음엔 꼭 나눌게.','속상했어.'];
let talkAt=0;
const talkBtns=()=>TALK.map(t=>`<button data-say="${t}">${t}</button>`).join('');
/* ───── 보내기 ───── */
const other=()=>1-me;
function act(a){a={...a,d:V.day,id:++actId};if(eng){eng.act(me,a);return}pendAct=a;net.send({t:'a',a});}
setInterval(()=>{if(pendAct&&net&&!eng)net.send({t:'a',a:pendAct})},1600);
app.addEventListener('click',e=>{const b=e.target.closest('[data-say],[data-a]');if(!b||!V)return;
  if(b.dataset.say){if(Date.now()-talkAt<1200)return;talkAt=Date.now();say(me,b.dataset.say);if(bot)bot.hear(b.dataset.say);else net?.send({t:'s',p:me,s:b.dataset.say});return}
  const [k,v]=b.dataset.a.split(':');document.querySelectorAll('#mid [data-a]').forEach(x=>x.disabled=true);SFX.lock();act({k,v:v==null?undefined:/^\d$/.test(v)?+v:v});if(k=='prom'&&bot)bot.hear('prom')});
/* ───── 단계별 화면 ───── */
function render(){
  const S=V,k=S.day+S.ph,fresh=k!=key;$('#dock').hidden=S.ph=='gather'||S.ph=='end';$('#out').hidden=!!MODE;
  if(fresh){key=k;clr();$('#play').innerHTML='';document.querySelectorAll('.say').forEach(x=>x.remove());$('#home').hidden=true;$('#end').hidden=true}
  app.classList.toggle('fog',S.evs[S.day]=='fog'&&S.ph!='reveal'&&S.ph!='end');
  ({gather:rGather,choose:rChoose,reveal:rReveal,sorry:rSorry,forg:rForg,repres:rRep,give:rGive,stormres:rStorm,end:rEnd})[S.ph](S,fresh);
}
function rGather(S,fresh){
  if(!fresh){if(S.got[me]!=null&&!$('#gw'))waitGather();return}
  panel('');sky('day');app.classList.toggle('fog',S.evs[S.day]=='fog');isle(S.size,S.crack,false);hud();
  if(S.got[me]!=null)return waitGather();
  big(S.day+'일째 아침',S.day==1?'떠다니는 재료를 눌러 모아요!':'재료를 모아요!');SFX.good();
  later(()=>{
    const f=document.createElement('div');f.id='field';f.innerHTML='<div id="tm"><i></i></div>';const bag=document.createElement('div');bag.id='bag';bag.innerHTML='<i></i>'.repeat(8);$('#play').append(f,bag);
    let n=0,end=false;const kinds=['apple','log','fish'],T=8500,t0=performance.now();
    const add=(kd)=>{n=Math.min(8,n+1);const s=bag.children[n-1];s.className='f';s.style.backgroundImage=`url(${A('it_'+kd)})`;SFX.get(n);if(n>=8)fin()};
    const drop=()=>{if(!n)return;const s=bag.children[n-1];s.className='';s.style.backgroundImage='';n--};
    const fin=()=>{if(end)return;end=true;f.remove();bag.remove();big(n>=8?'가득 모았어요!':n+'개 모았어요!');later(()=>act({k:'got',v:n}),700)};
    let last=[0,0];
    const spawn=()=>{if(end)return;const r=Math.random(),kd=r<.17?'crab':r<.24?'star':kinds[Math.random()*3|0],d=document.createElement('button');d.className='it';d.setAttribute('aria-label',{apple:'열매',log:'나무',fish:'물고기',crab:'꽃게',star:'별'}[kd]);
      const W=f.clientWidth,H=f.clientHeight;let x,y,g=0;do{x=70+Math.random()*(W-140);y=70+Math.random()*(H-220)}while(Math.hypot(x-last[0],y-last[1])<Math.min(W,H)*.25&&g++<9);last=[x,y];d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=pic('it_'+kd);
      const rm=()=>{d.classList.add('out');setTimeout(()=>d.remove(),240)};
      d.onpointerdown=e=>{e.preventDefault();if(d.done||end)return;d.done=1;rm();const b=app.getBoundingClientRect();if(kd=='crab'){SFX.bad();drop();d.style.filter='brightness(2)'}else{burst(e.clientX-b.left,e.clientY-b.top,8);if(kd=='star'){add('star')}add(kd)}};
      f.append(d);later(()=>{if(!d.done){d.done=1;rm()}},1750);later(spawn,470+Math.random()*160)};
    spawn();later(spawn,250);
    const bar=f.querySelector('#tm i');const tick=()=>{if(end)return;const p=(performance.now()-t0)/T;bar.style.transform=`scaleX(${Math.max(0,1-p)})`;if(p>=1)fin();else requestAnimationFrame(tick)};tick();later(fin,T+300);
  },1500);
}
function waitGather(){if(!$('#gw'))$('#play').insertAdjacentHTML('beforeend','<div class="big" id="gw" style="animation:none;font-size:34px">친구가 아직 모으는 중<span class="dots"></span></div>')}
function rChoose(S,fresh){
  const ev=S.evs[S.day],mine=S.lock[me],pr=S.prom[me],po=S.prom[other()],both=pr&&po;
  if(fresh){sky(ev=='storm'?'storm':'eve');app.classList.toggle('fog',ev=='fog');isle(S.size,S.crack,false);hud()}
  who(me,'idle');who(other(),'idle');
  if(mine){const s='w'+pr+po;if($('#mid').dataset.s!=s||fresh){$('#mid').dataset.s=s;panel(`<h2>친구가 고르는 중<span class="dots"></span></h2><p>둘 다 골라야 한꺼번에 공개돼요.</p>`)}return}
  const s=S.day+'c'+pr+po;if(!fresh&&$('#mid').dataset.s==s)return;$('#mid').dataset.s=s;
  const mul=ev=='chest'?3:1,pot=(S.got[0]+S.got[1]),half=Math.ceil(pot*mul/2);let e=ev?EVT[ev].slice():null;if(ev=='storm')e[1]=`밤에 창고가 ${NEED[S.day]}개는 있어야 버텨요. 지금은 ${S.store}개예요.`;
  const nm=NM[other()];
  panel(`${e?`<div class="ev ${ev=='storm'||ev=='fog'?'bad':''}">${pic(EVI[ev])}<div><b style="font-weight:400;font-size:1.12em">${e[0]}</b><br>${e[1]}</div></div>`:''}
  <h2>오늘 둘이 모은 ${pot}개, 어떻게 할까요?</h2>${both?'<p>🤙 둘이 약속했어요. 지키는 건 내 마음에 달렸어요.</p>':S.day==1&&!pr&&!po?'<p>친구는 내가 고른 것을 나중에야 알아요.</p>':''}
  <div class="two"><button class="card" data-a="pick:s">${pic('it_crate')}나눌래요<small>둘 다 나누면 조개 ${half}개씩</small></button><button class="card k" data-a="pick:k">${pic('it_shell')}챙길래요<small>나만 챙기면 ${pot*mul}개 전부, 둘 다면 0개</small></button></div>
  ${ev=='fog'?'':`<div class="talk">${both?'':`<button class="pr ${pr?'on':''}" ${pr?'disabled':''} data-a="prom">🤙 ${pr?'약속 기다리는 중':po?nm+'의 약속 받기':'나누기로 약속하자'}</button>`}${['오늘 같이 나누자!','믿을게!','고마워!'].map(t=>`<button data-say="${t}">${t}</button>`).join('')}</div>`}`);
  if(po&&!pr&&!fresh)say(other(),'나누기로 약속하자!');
}
function rReveal(S,fresh){
  if(!fresh)return;const r=S.res,o=other(),nm=NM[o];panel('');sky('night');hud(r.d0);
  who(me,'idle');who(o,'idle');
  const card=p=>`<div class="fc"><div><b class="q">?</b><b class="a ${S.pick[p]=='k'?'k':''}">${pic(CH[p]+'_'+(S.pick[p]=='k'?'keep':'give'))}${S.pick[p]=='k'?'챙겼어요':'나눴어요'}<small>${p==me?'나':nm}</small></b></div></div>`;
  let m;
  if(r.t=='both')m=r.kept?['둘 다 약속을 지켰어요!',`조개 ${r.add[me]}개씩! 믿음만큼 섬이 더 자라요.`]:['둘 다 나눴어요!',`조개를 ${r.add[me]}개씩 얻고, 섬도 자라요.`];
  else if(r.t=='none')m=[r.broke?'둘 다 약속을 어겼어요…':'둘 다 챙겼어요…','서로 가지려다 모두 바다에 빠졌어요. 아무도 못 얻고 섬에 금이 갔어요.'];
  else if(r.by==me)m=[r.broke?'약속했는데, 나만 챙겼어요.':'나만 챙겼어요.',`조개 ${r.add[me]}개를 혼자 다 가졌어요. 그런데 섬에 금이 갔어요.`];
  else m=[r.broke?`${nm}가 약속을 어기고 챙겼어요.`:`${nm}만 챙겼어요.`,`${nm}가 다 가져가서 나는 하나도 못 얻었어요. 섬에 금이 갔어요.`];
  $('#play').innerHTML=`<div id="rev"><div class="fl">${card(me)}${card(o)}</div><div id="rmsg">${m[0]}<small>${m[1]}</small></div></div>`;
  const F=document.querySelectorAll('.fc');later(()=>{F[0].classList.add('on');SFX.flip()},500);later(()=>{F[1].classList.add('on');SFX.flip()},1300);
  later(()=>{$('#rmsg').classList.add('on');r.t=='both'?SFX.good():SFX.sad();if(r.t=='both')burst(...mid(.4),16,'it_heart',8)},2000);
  later(()=>$('#rev').classList.add('off'),4000);
  later(()=>{$('#rev')?.remove();isle(S.size,S.crack);hud();const hp=r.t=='both'?'happy':'sad';who(me,r.by==me?'keep':hp);who(o,r.by==o?'keep':hp);
    if(r.heal)big('금이 아물었어요!',r.late?'시간이 지나 마음이 풀렸어요.':'함께 나눈 덕분이에요.');
    else if(r.hat?.[me]!=null)big('새 모자를 샀어요!','모은 조개로 바꿨어요.');else if(r.hat?.[o]!=null)big(`${nm}가 새 모자를 썼어요`,'조개를 많이 모았나 봐요.')},4400);
}
function rSorry(S,fresh){if(!fresh)return;sky('night');isle(S.size,S.crack,false);hud();const by=S.rep.by;who(by,'idle');who(1-by,'sad');
  if(by==me){const c=Math.min(5,S.pocket[me]);panel(`<h2>${NM[other()]}가 속상해 보여요.</h2><p>어떻게 할까요?</p><div class="two"><button class="card" data-a="sorry:1">${pic('it_heart')}사과할래요<small>${c?`내 조개 ${c}개로 금을 고쳐요`:'마음을 담아 말해요'}</small></button><button class="card k" data-a="sorry:0">${pic('it_shell')}그냥 넘어갈래요<small>금은 그대로 남아요</small></button></div>`)}
  else wait(`${NM[by]}가 생각하는 중`)}
function rForg(S,fresh){if(!fresh)return;sky('night');hud();const by=S.rep.by;who(by,'give');who(1-by,'idle');if(fresh)say(by,'미안해. 내가 욕심냈어.');
  if(by!=me)panel(`<h2>${NM[by]}가 사과했어요.</h2><p>지금 내 마음은 어때요? 어느 쪽도 괜찮아요.</p><div class="two"><button class="card" data-a="forg:1">${pic('it_heart')}용서할래요<small>금을 바로 고쳐요</small></button><button class="card k" style="background:#dfe3ff;box-shadow:inset 0 -7px 0 #aab3ee" data-a="forg:0">${pic('it_star')}시간이 필요해요<small>다음에 둘 다 나누면 아물어요</small></button></div>`);
  else wait('사과를 전했어요. 기다리는 중')}
function rRep(S,fresh){if(!fresh)return;sky('night');panel('');const r=S.rep.r,by=S.rep.by;who(by,r=='ok'?'happy':r=='skip'?'keep':'sad');who(1-by,r=='ok'?'happy':'sad');isle(S.size,S.crack);hud();
  if(r=='ok'){big('화해했어요!','금이 아물고 섬이 단단해졌어요.');burst(...mid(),18,'it_heart',8);SFX.win()}else if(r=='wait'){big('시간이 필요해요','마음이 풀리는 데는 시간이 걸리기도 해요.')}else{big('그냥 넘어갔어요','금은 그대로 남았어요.');SFX.sad()}}
function rGive(S,fresh){const g=S.give[me];if(fresh){sky('storm');SFX.storm();hud();big('태풍이 왔어요!')}who(me,'sad');who(other(),'sad');
  const s='g'+S.day+g;if($('#mid').dataset.s==s&&!fresh)return;$('#mid').dataset.s=s;
  if(g!=null)return panel(`<h2>${S.pocket[me]?'친구가 고르는 중':'창고가 모자라요. 친구를 기다려요'}<span class="dots"></span></h2>`);
  panel(`<h2>창고가 ${S.st.lack}개 모자라요!</h2><p>내 조개 ${S.pocket[me]}개를 보태면 막을 수 있을지도 몰라요.</p><div class="two"><button class="card" data-a="give:1">${pic('it_crate')}보탤래요<small>모자란 만큼 나눠 내요</small></button><button class="card k" data-a="give:0">${pic('it_shell')}안 보탤래요<small>조개를 지켜요</small></button></div>`)}
function rStorm(S,fresh){if(!fresh)return;const t=S.st,o=other();sky('storm');SFX.storm();panel('');who(me,'sad');who(o,'sad');
  if(!$('.big'))big('태풍이 섬을 흔들어요!');$('#isle').style.animation='quake .5s linear 3';
  later(()=>{$('#isle').style.animation='';isle(S.size,S.crack);hud();if(t.ok){sky('night');who(me,'happy');who(o,'happy');SFX.win();burst(...mid(),40);big('태풍을 이겨 냈어요!',t.gave[0]+t.gave[1]?`${t.gave[me]&&t.gave[o]?'둘이':t.gave[me]?'내가':NM[o]+'가'} 조개를 보탠 덕분이에요.`:'창고를 채워 둔 덕분이에요.')}else{SFX.sad();big('섬이 많이 부서졌어요','창고가 비어 있었어요.')}},1900)}
function ending(S){return S.size>=88&&!S.crack?['하늘섬','sky','isl6_0','믿음이 쌓여 섬이 하늘로 떠올랐어요!']:S.size>=60?[S.crack?'금 간 큰 섬':'북적북적 마을섬','day','',S.crack?'섬은 크지만 아직 아물지 않은 금이 있어요.':'이웃이 찾아오는 따뜻한 섬이 되었어요.']:S.size>=30?['작은 쉼터 섬','eve','','흔들렸지만, 둘이 함께 지켜 낸 섬이에요.']:['가라앉는 모래섬','storm','','조개는 남았지만, 함께 설 땅이 줄어들었어요.']}
function questions(S){
  const L=S.log,q=[],o=other(),f=fn=>L.findIndex(fn)+1,nm=solo?NM[o]:'친구';let d;
  if(d=f(l=>l.pr&&l.p[me]=='k'))q.push(`${d}일째, 약속했는데 챙겼어요. 그때 어떤 마음이었나요?`);
  if(d=f(l=>l.pr&&l.p[o]=='k'&&l.p[me]=='s'))q.push(`${d}일째, ${nm}가 약속을 어겼을 때 기분이 어땠나요?`);
  if(d=f(l=>l.fix==1))q.push(`${d}일째, 사과와 용서가 오갔어요. 그 뒤로 무엇이 달라졌나요?`);
  if(d=f(l=>l.fix==2))q.push(`${d}일째, 바로 용서하지 않아도 괜찮을까요? 어떤 말이나 행동이 있으면 마음이 풀릴까요?`);
  if(d=f((l,i)=>i&&l.p[me]=='s'&&L[i-1].p[o]=='k'))q.push(`${d}일째, ${nm}가 챙긴 다음 날인데도 나눴어요. 다시 믿은 까닭은 무엇인가요?`);
  if(L.at(-1).p[me]=='k')q.push('마지막 밤에는 챙겼어요. 내일이 없으면 약속을 안 지켜도 될까요?');else q.push('마지막 밤, 챙겨도 뒷일이 없는데 나눈 까닭은 무엇인가요?');
  q.push('우리 반에서 나만 챙기면 모두가 힘들어지는 일에는 무엇이 있을까요?','믿음을 쌓는 데 가장 도움이 된 말이나 행동은 무엇이었나요?');return q.slice(0,3)}
function rEnd(S,fresh){if(!fresh)return;$('#hud').hidden=true;panel('');const [t,b,im6,d]=ending(S),o=other(),kept=S.log.filter(l=>l.pr&&l.p[0]=='s'&&l.p[1]=='s').length,pr=S.log.filter(l=>l.pr).length,bth=S.log.filter(l=>l.p[0]=='s'&&l.p[1]=='s').length;
  sky(b);const h=p=>`<div class="h" style="${p==me?'left:3%':'right:3%'}">${pic(CH[p]+'_'+(S.size>=30?'happy':'sad'))}${S.hats[p]>=0?pic('hat'+S.hats[p]):''}</div>`;
  const row=p=>`<span>${p==me?'나':NM[p]}</span>`+S.log.map((l,i)=>`<b class="${l.p[p]}" title="${i+1}일째 ${l.p[p]=='s'?'나눔':'챙김'}">${pic(l.p[p]=='s'?'it_crate':'it_shell')}</b>`).join('');
  const e=$('#end');e.hidden=false;e.scrollTop=0;
  e.innerHTML=`<div class="panel"><div class="pic" style="background-image:url(${A('bg_'+b)})">${pic(im6||`isl${stageOf(S.size)}_${Math.min(2,S.crack)}`)}${h(me)}${h(o)}</div><h1>${t}</h1><p style="font-size:20px">${d}</p>
  <div class="logt"><span></span>${S.log.map((_,i)=>`<span style="text-align:center">${i+1}일</span>`).join('')}${row(me)}${row(o)}</div>
  <p>둘 다 나눈 밤 ${bth}번${pr?` · 약속 ${pr}번 중 ${kept}번 지킴`:''}</p>
  ${bot?`<div class="ev" style="margin:12px 0 0">${pic(CH[o]+'_idle')}<div>${NM[o]}의 성격은 <b style="font-weight:400;color:#b8323e">${BOTS[bot.type].n}</b>였어요.<br>${BOTS[bot.type].d}</div></div>`:''}
  <div class="qs">${questions(S).map(q=>`<p>${q}</p>`).join('')}</div>
  <div class="row">${eng?'<button class="btn" id="again">한 판 더</button>':'<p style="flex:1 1 100%">한 판 더 하려면 방을 만든 친구가 눌러 주세요.</p>'}${MODE?'':'<button class="btn w" id="bye">처음으로</button>'}</div></div>`;
  if($('#again'))$('#again').onclick=()=>{shown={};if(solo)startSolo();else{eng=null;hostStart()}};if($('#bye'))$('#bye').onclick=home;
  if(S.size>=60){SFX.win();burst(...mid(.3),60);later(()=>burst(...mid(.3),16,'it_heart',9),500)}else SFX.sad()}
/* ───── 연결 ───── */
const save=o=>{try{o?sessionStorage.isle=JSON.stringify({...o,at:Date.now()}):sessionStorage.removeItem('isle')}catch{}};
function emit(){V=JSON.parse(JSON.stringify(eng.view()));V.pick??=[null,null];if(net){net.send({t:'v',v:eng.view()});if(!MODE)save({code,S:eng.S,ack:eng.S.ack})}render();bot?.tick()}
function startSolo(){solo=true;me=Math.random()<.5?0:1;if(net){net.close();net=null}eng=new Engine(newState(),emit);bot=new Bot(eng,1-me,t=>V&&V.ph!='end'&&!$('#dock').hidden&&say(1-me,t));eng.start()}
function hostStart(S){solo=false;me=0;bot=null;const old=eng;if(old)clearTimeout(old.T);eng=new Engine(S||newState(),emit);S?eng.resume():eng.start()}
function onMsg(m){
  lastHeard=Date.now();if($('#lost').hidden==false){$('#lost').hidden=true}
  if(me==0){
    if(m.t=='probe')return net.send({t:'busy',x:m.x});
    if(m.t=='hi'){if(peerIn&&peerIn!=m.id)return net.send({t:'full',id:m.id});if(!peerIn){peerIn=m.id;SFX.good();if(!eng)hostStart()}else if(eng)net.send({t:'v',v:eng.view()});return}
    if(m.t=='a'&&eng){const S=eng.S;if(m.a.id<=S.ack[1])return net.send({t:'v',v:eng.view()});S.ack[1]=m.a.id;eng.act(1,m.a);return}
  }else{
    if(m.t=='full'&&m.id==myId){net.close();net=null;joinUI('이미 두 명이 들어간 방이에요.');return}
    if(m.t=='v'){if(V&&m.v.seq<V.seq&&m.v.day>=V.day&&m.v.ph!='gather')return;actId=Math.max(actId,m.v.ack[1]);if(pendAct&&m.v.ack[1]>=pendAct.id)pendAct=null;V=m.v;V.pick??=[null,null];render();return}
  }
  if(m.t=='s'&&V&&!$('#dock').hidden)say(m.p,String(m.s).slice(0,20));
}
let myId;try{myId=sessionStorage.isleId||=Math.random().toString(36).slice(2,8)}catch{myId=Math.random().toString(36).slice(2,8)}
setInterval(()=>{if(!net||(me==0&&!eng))return;net.send(me==1&&!V?{t:'hi',id:myId}:{t:'p'});
  if(V&&V.ph!='end'&&Date.now()-lastHeard>13000&&$('#lost').hidden){const L=$('#lost');L.hidden=false;L.innerHTML=`<h2>친구 연결을 기다려요<span class="dots"></span></h2><p>친구가 새로고침하면 이어서 할 수 있어요.</p><div class="row"><button class="btn" id="tobot">컴퓨터 친구와 이어 하기</button></div>`;
    $('#tobot').onclick=()=>{L.hidden=true;net.close();net=null;save();const S=JSON.parse(JSON.stringify(V));delete S.lock;S.pick??=[null,null];if(S.ph=='choose')S.pick=[null,null];solo=true;if(eng)clearTimeout(eng.T);eng=new Engine(S,emit);bot=new Bot(eng,1-me,t=>say(1-me,t));key='';eng.resume()}}},3000);
/* 태블릿이 잠들었다 깨면 바로 다시 맞춰요 */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&net&&me==1)net.send({t:'hi',id:myId})});
const mkNet=c=>new Wire(c,onMsg,window.WIRE_URL);
async function makeRoom(){me=0;eng=null;peerIn=false;V=null;hp('<h2>방을 만드는 중<span class="dots"></span></h2>');
  for(let i=0;i<5;i++){code=''+(1000+Math.random()*9000|0);let busy=false;const x=Math.random();const probe=new Wire(code,m=>{if(m.t=='busy'&&m.x==x)busy=true},window.WIRE_URL);
    const ok=await new Promise(r=>{probe.up=()=>{probe.send({t:'probe',x});setTimeout(()=>r(1),700)};setTimeout(()=>r(0),7000)});probe.close();if(!ok)return hp('<h2>연결이 안 돼요</h2><p>와이파이를 확인하고 다시 눌러 주세요.</p>',1);if(!busy)break}
  net=mkNet(code);lastHeard=Date.now();hp(`<h2>친구에게 이 번호를 알려 주세요</h2><div class="code">${code}</div><p>친구가 들어오면 바로 시작해요<span class="dots"></span></p>`,1)}
function joinUI(msg){me=1;let c='';hp(`<h2>방 번호 네 자리</h2><div class="code" id="cd">····</div><p id="jm">${msg||'친구 화면에 나온 번호를 눌러요.'}</p><div class="pad">${[1,2,3,4,5,6,7,8,9,'←',0].map(n=>`<button class="btn w" data-n="${n}">${n}</button>`).join('')}</div>`,1);
  $('.pad').onclick=e=>{const n=e.target.dataset.n;if(n==null||c.length==4)return;SFX.tap();c=n=='←'?c.slice(0,-1):c+n;$('#cd').textContent=c.padEnd(4,'·');if(c.length==4){code=c;join();$('#jm').innerHTML='들어가는 중<span class="dots"></span>';setTimeout(()=>{if(!V&&net&&me==1&&code==c){net.close();net=null;joinUI('방을 찾지 못했어요. 번호를 다시 확인해 주세요.')}},8000)}}}
function join(){me=1;eng=bot=null;solo=false;V=null;pendAct=null;net?.close();net=mkNet(code);lastHeard=Date.now();save({code,g:1});net.send({t:'hi',id:myId})}
/* ───── 첫 화면 ───── */
function hp(h,back){$('#hpn').innerHTML=h+(back?'<div class="row"><button class="btn w" id="bk">뒤로</button></div>':'');if(back)$('#bk').onclick=home}
function home(){
  clr();net?.close();net=null;if(eng)clearTimeout(eng.T);eng=bot=null;V=null;key='';shown={};solo=false;peerIn=false;pendAct=null;save();$('#play').innerHTML='';$('#hud').hidden=$('#dock').hidden=$('#end').hidden=$('#lost').hidden=$('#out').hidden=true;$('#home').hidden=false;panel('');sky('day');isle(80,0,false);
  $('#home').innerHTML=`<h1>너랑 <span>나랑</span> 섬</h1><div class="hs">${pic('dog_happy')}${pic('bun_happy')}</div><div class="panel" id="hpn"></div>`;
  hp(`<h2>둘이서 열흘 동안 섬 하나를 키워요</h2><p>나눌까, 챙길까? 친구의 선택은 둘 다 골라야 알 수 있어요.</p><div class="row"><button class="btn g" id="h1">혼자 하기</button>${HOSTED?'<button class="btn" id="h2">방 만들기</button><button class="btn" id="h3">방 들어가기</button>':'<button class="btn" id="h4">두 명 화면 나란히 체험</button>'}</div><div class="row"><button class="btn w" id="h5">하는 방법</button><button class="btn w" id="h6">선생님께</button></div>`);
  $('#h1').onclick=startSolo;if($('#h2')){$('#h2').onclick=makeRoom;$('#h3').onclick=()=>joinUI()}if($('#h4'))$('#h4').onclick=duo;
  $('#h5').onclick=()=>dlg(`<h2>하는 방법</h2><div class="st"><div>${pic('it_apple')}<span><b>아침</b> 떠다니는 재료를 눌러 모아요. 꽃게를 누르면 하나를 놓쳐요.</span></div><div>${pic('it_crate')}<span><b>저녁</b> 둘이 모은 것을 나눌지, 혼자 챙길지 몰래 골라요.</span></div><div>${pic('it_heart')}<span><b>밤</b> 둘의 선택이 한꺼번에 나와요. 둘 다 나누면 반씩 얻고 창고와 섬도 커져요. 누군가 챙기면 금이 가요.</span></div><div>${pic('it_shell')}<span>나만 챙기면 내가 다 가져요. 하지만 둘 다 챙기면 아무도 못 얻어요. 조개가 많이 모이면 모자가 생겨요.</span></div><div>${pic('it_star')}<span>4일째와 8일째 밤에는 태풍이 와요. 창고가 차 있어야 버텨요.</span></div></div>`);
  $('#h6').onclick=()=>dlg(`<h2>선생님께</h2><h3>수업 흐름 (40분)</h3><ul><li>짝과 한 판 (6분 안팎)</li><li>끝 화면의 10일 기록을 보며 질문 3개로 짝 대화 (10분)</li><li>전체 나눔: 약속이 깨졌을 때와 다시 믿게 된 때 (10분)</li><li>깨달은 점을 살려 한 판 더 하고 첫 판과 비교 (10분)</li></ul><h3>알아 두세요</h3><ul><li>누가 이겼는지는 나오지 않아요. 섬의 모습만 남아요.</li><li>“시간이 필요해요”도 괜찮은 선택이에요. 용서를 억지로 시키지 않아요.</li><li>짝과 하기 전에 “게임 속 선택으로 친구를 놀리지 않기”를 먼저 약속해 주세요.</li><li>대화는 정해진 말만 보낼 수 있고, 이름이나 기록은 서버에 저장하지 않아요.</li></ul>`);
}
function dlg(h){const d=$('#dlg');d.innerHTML=h+'<div class="row"><button class="btn">닫기</button></div>';d.querySelector('.row .btn').onclick=()=>d.close();d.showModal()}
function duo(){const d=document.createElement('div');d.id='duo';d.innerHTML='<header><span>왼쪽은 몽이, 오른쪽은 소라의 기기예요. 번갈아 눌러 보세요.</span><button class="btn w">닫기</button></header><iframe src="play.html#h" title="몽이의 화면"></iframe><iframe src="play.html#g" title="소라의 화면"></iframe>';app.append(d);
  const [a,b]=d.querySelectorAll('iframe'),rl=e=>{if(!e.data?.isle)return;if(e.source==a.contentWindow)b.contentWindow.postMessage(e.data,'*');else if(e.source==b.contentWindow)a.contentWindow.postMessage(e.data,'*')};addEventListener('message',rl);d.querySelector('button').onclick=()=>{removeEventListener('message',rl);d.remove()}}
let outAt=0;$('#out').onclick=()=>{if(V?.ph=='end'||Date.now()-outAt<3000){home();return}outAt=Date.now();big('한 번 더 누르면 나가요')};
['it_apple','it_log','it_fish','it_crab','it_star','it_shell','it_heart','it_crate',...CH.flatMap(c=>['idle','happy','sad','give','keep'].map(p=>c+'_'+p))].forEach(im);
home();
if(MODE=='h'||MODE=='g'){me=MODE=='h'?0:1;$('#hpn').innerHTML='<h2>연결하는 중<span class="dots"></span></h2>';net=new Duo(onMsg);lastHeard=Date.now()+9e3;if(me)net.send({t:'hi',id:myId})}
else if(HOSTED)try{const s=JSON.parse(resume||'null');if(s&&Date.now()-s.at<12e5){code=s.code;if(s.g)join();else{me=0;net=mkNet(code);peerIn='';lastHeard=Date.now();if(s.S.ph!='end')hostStart(s.S)}}}catch{}
