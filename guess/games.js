// 종목 정의. make(레벨)=문제, play(c)=조작 화면, reveal(c,내답)=정답 공개
const INK='#1c2a52',RED='#f0392b';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rf=(a,b)=>a+Math.random()*(b-a),pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),nf=(v,d=2)=>Number(v.toFixed(d)).toLocaleString('ko-KR',{maximumFractionDigits:d});
const R1=v=>Math.round(v*10)/10;
// 자릿수 어림: 부동소수 오차를 피하려고 정수(백분의 몇)로 계산
const rd=(v,p,how)=>{const V=Math.round(v*1000),P=Math.round(p*1000);const f=Math.floor(V/P);return (how==='올림'?Math.ceil(V/P):how==='버림'?f:(V-f*P)*2>=P?f+1:f)*P/1000};
const PL={0.1:'소수 첫째 자리',1:'일의 자리',10:'십의 자리',100:'백의 자리',1000:'천의 자리'};
const PCOL=['#fff',INK];

const AREAS=[
 {id:'num',name:'수와 계산',c:'#ffb800',d:'개수, 수의 위치, 계산 결과를 어림해요.'},
 {id:'rnd',name:'올림·버림·반올림',c:'#ff6b57',d:'어림값을 구하는 세 가지 방법을 써요.'},
 {id:'len',name:'길이와 시간',c:'#2fa8ff',d:'mm, cm, m, km와 초를 몸으로 느껴요.'},
 {id:'vol',name:'들이와 무게',c:'#12c2a0',d:'mL와 L, g과 kg의 크기를 어림해요.'},
 {id:'ang',name:'각도',c:'#8f6bff',d:'직각을 기준으로 몇 도인지 어림해요.'},
 {id:'are',name:'넓이·원·비율',c:'#ff6fae',d:'단위넓이, 원주, 백분율을 어림해요.'}];

// 공통 그림
function ruler(c,x,y,cm,u,cls=''){let s=`<g class="rul" ${cls}><rect x="${x-10}" y="${y}" width="${cm*u+20}" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
 for(let i=0;i<=cm*10;i++){const X=x+i*u/10;if(u<30&&i%5)continue;s+=`<path d="M${X} ${y}v${i%10?(i%5?6:10):15}" stroke="${INK}" stroke-width="${i%10?1:2.5}"/>`;if(i%10===0)s+=`<text x="${X}" y="${y+33}" font-size="15" text-anchor="middle">${i/10}</text>`}
 return s+'</g>'}
const unitBar=(c,u)=>`<g><rect x="16" y="${c.H-34}" width="${u}" height="14" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="${u+26}" y="${c.H-20}" font-size="19">1 cm</text></g>`;
function protractor(x,y,r,rot,a,mine){let s=`<g transform="translate(${x} ${y}) rotate(${-rot})"><path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z" fill="#fff" fill-opacity=".75" stroke="${INK}" stroke-width="3"/>`;
 for(let i=0;i<=180;i+=5){const k=i*Math.PI/180,L=i%10?7:13;s+=`<path d="M${r*Math.cos(k)} ${-r*Math.sin(k)}L${(r-L)*Math.cos(k)} ${-(r-L)*Math.sin(k)}" stroke="${INK}" stroke-width="2"/>`;if(i%30===0)s+=`<text x="${(r-28)*Math.cos(k)}" y="${-(r-28)*Math.sin(k)+(i%180?5:-6)}" font-size="15" text-anchor="middle">${i}</text>`}
 const k=a*Math.PI/180;return s+`<path d="M0 0L${(r+14)*Math.cos(k)} ${-(r+14)*Math.sin(k)}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/></g>`}
const ray=(x,y,r,deg,col=INK)=>{const k=deg*Math.PI/180;return `<path d="M${x} ${y}L${x+r*Math.cos(k)} ${y-r*Math.sin(k)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`};
const arc=(x,y,r,a,b)=>{const p=d=>[x+r*Math.cos(d*Math.PI/180),y-r*Math.sin(d*Math.PI/180)].join(' ');return `<path d="M${p(a)}A${r} ${r} 0 ${b-a>180?1:0} 0 ${p(b)}" fill="none" stroke="${INK}" stroke-width="5"/>`};
function beaker(c,cap,frac){const h=Math.min(c.H-50,340),w=Math.min(h*.72,c.W*.5),x=(c.W-w)/2,y=(c.H-h)/2+4;c.b={x,y,w,h};
 c.add(`<defs><clipPath id="bk"><path d="M${x} ${y}H${x+w}V${y+h-22}Q${x+w} ${y+h} ${x+w-22} ${y+h}H${x+22}Q${x} ${y+h} ${x} ${y+h-22}Z"/></clipPath></defs>
 <path d="M${x} ${y}H${x+w}V${y+h-22}Q${x+w} ${y+h} ${x+w-22} ${y+h}H${x+22}Q${x} ${y+h} ${x} ${y+h-22}Z" fill="#fff" fill-opacity=".55"/>
 <g clip-path="url(#bk)"><g id="wat"><rect x="${x}" y="0" width="${w}" height="${h+30}" fill="#1f7dff"/><rect x="${x}" y="0" width="${w}" height="7" fill="#9cc8ff"/></g></g>
 <path d="M${x-14} ${y-4}Q${x} ${y-2} ${x} ${y+14}V${y+h-22}Q${x} ${y+h} ${x+22} ${y+h}H${x+w-22}Q${x+w} ${y+h} ${x+w} ${y+h-22}V${y-4}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M${x+w+12} ${y}h16m-8 0V${y+h}m-8 0h16" stroke="${INK}" stroke-width="3" fill="none"/><text x="${x+w+28}" y="${y+h/2+8}" font-size="24">${cap>=1000?cap/1000+' L':cap+' mL'}</text>`);
 c.level=f=>{c.svg.querySelector('#wat').style.transform=`translateY(${y+h*(1-f)}px)`};c.level(frac);
 c.marks=(t,a)=>{let s='';for(let i=1;i<10;i++){const Y=y+h*(1-i/10);s+=`<path d="M${x+4} ${Y}h${i===5?w*.42:w*.24}" stroke="${INK}" stroke-width="3"/>`;if(Math.abs(i/10-t/cap)>.035)s+=`<text x="${x+(i===5?w*.42:w*.24)+10}" y="${Y+6}" font-size="17">${cap/10*i}</text>`}
  const Y=y+h*(1-t/cap);s+=`<path d="M${x-26} ${Y}H${x+w+8}" stroke="${RED}" stroke-width="5"/><text x="${x-32}" y="${Y+6}" font-size="20" text-anchor="end" style="fill:${RED}">${nf(t)}</text>`;c.add(s)}}

const LENF=[['🐜','개미 한 마리의 길이','약 5 mm',['약 5 cm','약 50 cm','약 5 m']],['✏️','새 연필의 길이','약 18 cm',['약 18 mm','약 180 cm','약 18 m']],['🚪','교실 문의 높이','약 2 m',['약 20 cm','약 20 m','약 2 km']],['🏀','농구 골대의 높이','약 3 m',['약 30 cm','약 30 m','약 3 km']],['🚌','시내버스의 길이','약 11 m',['약 11 cm','약 110 m','약 1 km']],['⚽','축구 경기장 긴 쪽의 길이','약 100 m',['약 10 m','약 1 km','약 10 km']],['🏃','마라톤 코스의 거리','약 42 km',['약 420 m','약 4 km','약 420 km']],['📄','A4 종이 긴 쪽의 길이','약 30 cm',['약 30 mm','약 3 cm','약 3 m']],['🪙','10원짜리 동전의 두께','약 1 mm',['약 1 cm','약 10 cm','약 1 m']],['🌋','한라산의 높이','약 1950 m',['약 195 m','약 19 km','약 195 km']],['🚄','서울에서 부산까지 찻길의 거리','약 400 km',['약 4 km','약 40 km','약 4000 km']],['💳','교통카드 긴 쪽의 길이','약 9 cm',['약 9 mm','약 90 cm','약 9 m']],['👣','어른의 한 걸음','약 70 cm',['약 7 cm','약 7 m','약 70 m']],['🏢','63빌딩의 높이','약 250 m',['약 25 m','약 2 km','약 25 km']]];
const VOLF=[['🥄','약숟가락 하나','약 5 mL',['약 50 mL','약 500 mL','약 5 L']],['🥛','급식 우유 한 갑','약 200 mL',['약 20 mL','약 2 L','약 20 L']],['🛁','욕조 하나','약 200 L',['약 200 mL','약 2 L','약 20 L']],['🪣','청소용 양동이','약 10 L',['약 10 mL','약 100 mL','약 100 L']],['🫖','큰 주전자','약 2 L',['약 20 mL','약 200 mL','약 200 L']],['🧴','작은 안약 한 병','약 10 mL',['약 100 mL','약 1 L','약 10 L']],['🥤','자판기 캔 음료','약 250 mL',['약 25 mL','약 2 L','약 25 L']],['🚰','작은 생수병','약 500 mL',['약 5 mL','약 50 mL','약 5 L']],['🍾','큰 음료수 페트병','약 1.5 L',['약 15 mL','약 150 mL','약 15 L']],['🐠','책상 위 어항','약 20 L',['약 20 mL','약 200 mL','약 2000 L']],['☕','종이컵 하나','약 180 mL',['약 18 mL','약 1.8 L','약 18 L']]];
const WT=[['🍊','귤 1개',100],['🍎','큰 사과 1개',300],['🥚','달걀 1개',60],['🏀','농구공',600],['⚽','축구공',430],['⚾','야구공',145],['🎾','테니스공',58],['🍉','수박 1통',6000],['🍈','멜론 1통',2000],['🥛','1 L 우유 한 갑',1000],['🐈','다 자란 고양이',4000],['🍍','파인애플 1개',1500],['🥔','큰 감자 1개',200],['🥬','배추 1포기',3000],['🍞','식빵 한 봉지',400]];
const LIFE=[
 ['올림',()=>{const n=rnd(11,39)*10+rnd(1,9);return[`귤 ${n}개를 한 상자에 10개씩 모두 담으려고 해요. 상자는 적어도 몇 개 필요할까요?`,Math.ceil(n/10),'개',`${n%10}개가 남아도 상자가 하나 더 필요해요.`]}],
 ['올림',()=>{const n=rnd(5,19)*10+rnd(1,9);return[`학생 ${n}명이 10명까지 타는 보트에 모두 타려고 해요. 보트는 적어도 몇 대 필요할까요?`,Math.ceil(n/10),'대','한 명이라도 남으면 보트가 한 대 더 있어야 해요.']}],
 ['올림',()=>{const n=rnd(1,8)*100+rnd(1,99);return[`색종이 ${n}장이 필요한데 가게에서는 100장 묶음으로만 팔아요. 적어도 몇 장을 사야 할까요?`,Math.ceil(n/100)*100,'장','모자라면 안 되니까 올려요.']}],
 ['올림',()=>{const n=rnd(2,8)*1000+rnd(1,9)*100;return[`${nf(n)}원짜리 책을 1000원짜리 지폐로만 사려고 해요. 적어도 얼마를 내야 할까요?`,Math.ceil(n/1000)*1000,'원','돈이 모자라면 살 수 없으니 올려요.']}],
 ['버림',()=>{const n=rnd(11,59)*10+rnd(1,9);return[`사탕 ${n}개를 한 봉지에 10개씩 담아 팔려고 해요. 팔 수 있는 봉지는 많아야 몇 개일까요?`,Math.floor(n/10),'개','10개가 안 되는 봉지는 팔 수 없어서 버려요.']}],
 ['버림',()=>{const n=rnd(11,69)*1000+rnd(1,99)*10;return[`저금통에서 동전 ${nf(n)}원이 나왔어요. 1000원짜리 지폐로 바꾸면 많아야 얼마까지 바꿀 수 있을까요?`,Math.floor(n/1000)*1000,'원','1000원이 안 되는 돈은 지폐로 바꿀 수 없어요.']}],
 ['버림',()=>{const n=rnd(2,9)*100+rnd(1,99);return[`리본 ${n} cm가 있어요. 상자 하나를 묶는 데 100 cm가 필요하면, 상자는 많아야 몇 개 묶을 수 있을까요?`,Math.floor(n/100),'개','100 cm가 안 되는 나머지로는 묶을 수 없어요.']}],
 ['버림',()=>{const n=rnd(5,30)*100+rnd(1,99);return[`밀가루 ${nf(n)} g이 있어요. 빵 하나에 100 g이 필요하면, 빵은 많아야 몇 개 만들 수 있을까요?`,Math.floor(n/100),'개','100 g이 안 되는 나머지로는 빵을 만들 수 없어요.']}],
 ['반올림',()=>{const n=rnd(1301,1589)/10;const m=n%1?n:n+.3;return[`키가 ${m.toFixed(1)} cm예요. 1 cm 단위로 말하면 어느 쪽에 더 가까운 몇 cm일까요?`,rd(m,1,'반올림'),'cm','더 가까운 쪽으로 말할 때는 반올림해요.']}],
 ['반올림',()=>{const n=rnd(11,29)*1000+rnd(1,999);return[`야구장 관람객이 ${nf(n)}명이에요. 가장 가까운 몇천 명으로 말하면 약 몇 명일까요?`,rd(n,1000,'반올림'),'명','실제 수에 가장 가깝게 말할 때는 반올림해요.']}],
 ['반올림',()=>{const n=rnd(2,9)*100+rnd(1,99);return[`집에서 학교까지 ${n} m예요. 가장 가까운 몇백 m로 말하면 약 몇 m일까요?`,rd(n,100,'반올림'),'m','더 가까운 백을 찾을 때는 반올림해요.']}],
 ['반올림',()=>{const n=rnd(21,89);const m=(n%10?n:n+4)/10;return[`상자의 무게가 ${m} kg이에요. 1 kg 단위로 말하면 어느 쪽에 더 가까운 몇 kg일까요?`,rd(m,1,'반올림'),'kg','더 가까운 쪽으로 말할 때는 반올림해요.']}]];

const LEN2=[['🚪','교실 문의 높이','약 2 m',['약 20 cm','약 50 cm','약 20 m']],['🏀','농구 골대의 높이','약 3 m',['약 30 cm','약 10 m','약 30 m']],['🚌','시내버스의 길이','약 11 m',['약 1 m','약 40 m','약 90 m']],['⚽','축구 경기장 긴 쪽의 길이','약 100 m',['약 1 m','약 5 m','약 10 m']],['✏️','새 연필의 길이','약 18 cm',['약 2 cm','약 90 cm','약 2 m']],['🪑','교실 의자의 전체 높이','약 70 cm',['약 7 cm','약 3 m','약 7 m']],['📄','A4 종이 긴 쪽의 길이','약 30 cm',['약 3 cm','약 1 m','약 3 m']],['🧍','어른의 키','약 1 m 70 cm',['약 70 cm','약 4 m','약 17 m']],['💳','교통카드 긴 쪽의 길이','약 9 cm',['약 1 cm','약 40 cm','약 1 m']],['👣','어른의 한 걸음','약 70 cm',['약 7 cm','약 3 m','약 7 m']]];
const big=v=>v>=1e5?nf(v/1e4)+'만':nf(v);
const lineCm=c=>(c.W-70)/c.u;
const GAMES=[
{id:'dots',a:'num',g:[1,2],n:'몇 개쯤?',d:'점이 휙! 몇 개였을까',s:'수 감각(교과서 활동 확장)',unit:'개',zero:.6,free:.03,
 tip:'10개가 얼마만큼인지 눈에 담고, 그런 묶음이 몇 개인지 세어 보세요.',
 ico:[[12,14],[24,10],[38,15],[17,27],[30,24],[44,29],[11,41],[25,40],[37,43]].map(p=>`<circle cx="${p[0]+2}" cy="${p[1]+2}" r="4"/>`).join(''),
 make:(l,_,__,v)=>({t:v?rnd(v.min||12,v.max):[()=>rnd(12,40),()=>rnd(40,110),()=>rnd(100,250)][l](),ms:[3500,2500,1800][l],q:'점은 모두 몇 개쯤?'}),
 play(c,q){c.wait=true;const A=(c.W-30)*(c.H-20)/q.t,r=clamp(Math.sqrt(A)*.2,3,11),gap=Math.sqrt(A)*.62;const P=[];
  while(P.length<q.t){let b;for(let k=0;k<40;k++){const p=[rf(18,c.W-18),rf(12,c.H-12)];b=p;if(P.every(o=>Math.hypot(o[0]-p[0],o[1]-p[1])>gap))break}P.push(b)}
  c.r=r;const g=c.add('<g></g>');g.innerHTML=P.map(p=>`<circle r="${r}" fill="${INK}" style="transform:translate(${p[0]}px,${p[1]}px);transition:transform .8s"/>`).join('');g.style.visibility='hidden';c.g=g;
  c.countdown(()=>{g.style.visibility='';c.after(q.ms,()=>{g.style.visibility='hidden';c.pad()})})},
 reveal(c,a,q){const g=c.g;g.style.visibility='';const B=Math.ceil(q.t/10);let cols=1,best=0;for(let k=1;k<=B;k++){const s=Math.min((c.W-24)/(k*5.8),(c.H-16)/(Math.ceil(B/k)*2.8));if(s>best){best=s;cols=k}}
  const s=Math.min(best,30),x0=(c.W-cols*5.8*s)/2+s,y0=(c.H-Math.ceil(B/cols)*2.8*s)/2+s;
  requestAnimationFrame(()=>[...g.children].forEach((e,i)=>{const b=i/10|0,k=i%10;e.setAttribute('r',Math.min(c.r,s*.42));if(b%2)e.setAttribute('fill',RED);e.style.transform=`translate(${x0+(b%cols)*5.8*s+(k%5)*s}px,${y0+(b/cols|0)*2.8*s+(k/5|0)*s}px)`}))}},

{id:'line',a:'num',g:[1,2,3,4],n:'수직선 어디쯤?',d:'수가 있을 자리를 콕',s:'수 감각(교과서 활동 확장)',zero:.3,free:.012,noDiff:1,
 tip:'가운데가 얼마인지 먼저 생각하고, 그보다 큰지 작은지 따져 보세요.',ico:`<path d="M8 32h40M8 24v16M48 24v16" stroke-width="4"/><path d="M34 28l-6-12h12z"/>`,
 make:(l,_,__,v)=>{const m=v?v.m:[100,1000,10000][l],t=m===1?rnd(1,9)/10:m===50?rnd(3,47):m===1e6?rnd(4,96)*1e4:rnd(4,96)*(m/100)+(m>100?rnd(0,9)*(m/1000):0);return{t,ref:m,m,l,q:`${big(t)}의 자리는 어디일까요?`}},
 play(c,q){const x=36,w=c.W-72,y=c.H*.55;c.L={x,w,y};c.add(`<path d="M${x} ${y}h${w}M${x} ${y-24}v48M${x+w} ${y-24}v48" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><text x="${x}" y="${y+58}" font-size="28" text-anchor="middle">0</text><text x="${x+w}" y="${y+58}" font-size="28" text-anchor="${q.m>999?'end':'middle'}" dx="${q.m>999?26:0}">${big(q.m)}</text>`+(q.l?'':`<path d="M${x+w/2} ${y-14}v28" stroke="${INK}" stroke-width="5"/>`));
  const m=c.add(`<g visibility="hidden"><path d="M0 -6l-20-40h40z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`);
  c.drag((X)=>{X=clamp(X,x,x+w);m.setAttribute('visibility','visible');m.setAttribute('transform',`translate(${X} ${y})`);c.set((X-x)/w*q.m)});c.confirm()},
 reveal(c,a,q){const{x,w,y}=c.L;let s='';for(let i=1;i<10;i++)s+=`<path d="M${x+w*i/10} ${y-9}v18" stroke="${INK}" stroke-width="3"/>`;c.add(s+`<g><path d="M${x+w*q.t/q.m} ${y+6}l-13 26h26z" fill="${RED}"/></g>`)},fmt:(v,q)=>q.m===1?nf(v,2):q.m===1e6?nf(v/1e4,0)+'만':nf(v,0)},

{id:'calc',a:'num',g:[3,4],n:'계산 어림',d:'세 자리 수 계산, 얼추 얼마?',s:'3~4학년군 고려 사항: 자연수의 사칙계산 전에 결과 어림하기',zero:.35,free:.02,limit:20,
 tip:'298은 300, 41은 40처럼 계산하기 쉬운 수로 바꾸어 어림해요.',ico:`<path d="M28 12v32M12 28h32" stroke-width="7"/>`,
 make(l,_,__,k){let a,b,o,t;const lim=[30,20,12][l];if(k){if(k==='as21'){o=pick('+−');a=rnd(o==='+'?23:51,98);b=rnd(12,o==='+'?89:a-15);t=o==='+'?a+b:a-b}else if(k==='m31'){o='×';a=rnd(12,98);b=rnd(3,9);t=a*b}else if(k==='m32'){o='×';if(Math.random()<.5){a=rnd(112,890);b=rnd(3,9)}else{a=rnd(12,89);b=rnd(12,69)}t=a*b}else if(k==='d32'){o='÷';b=rnd(3,9);t=rnd(12,98);a=b*t}else if(k==='md41'){if(Math.random()<.5){o='×';a=rnd(112,690);b=rnd(12,78);t=a*b}else{o='÷';b=rnd(12,48);t=rnd(6,Math.floor(980/b));a=b*t}}else{o=pick('+−');a=rnd(310,890);b=rnd(110,o==='+'?690:a-120);t=o==='+'?a+b:a-b}return{t,lim,e:`${a} ${o} ${b}`,q:'얼마쯤 될까요?'}}if(l===0){o=pick('+−');a=rnd(310,890);b=rnd(110,o==='+'?690:a-120);t=o==='+'?a+b:a-b}else if(l===1){a=rnd(112,690);b=rnd(3,9);o='×';t=a*b}else if(Math.random()<.5){a=rnd(112,690);b=rnd(19,78);o='×';t=a*b}else{b=rnd(19,48);t=rnd(6,29);a=b*t;o='÷'}return{t,e:`${a} ${o} ${b}`,q:'얼마쯤 될까요?'}},
 play(c,q){c.mid(q.e);c.pad()},reveal(c,a,q){c.mid(`${q.e}<br>= ${nf(q.t)}`)}},

{id:'dec',a:'num',g:[5,6],n:'소수 계산 어림',d:'소수점 위치까지 한눈에',s:'5~6학년군 고려 사항: 소수의 곱셈과 나눗셈 결과 어림하기',zero:.35,free:.025,limit:20,dot:1,
 tip:'3.9는 4, 2.1은 2처럼 가까운 자연수로 바꾸면 소수점 위치를 틀리지 않아요.',ico:`<text x="28" y="38" font-size="25" text-anchor="middle" font-family="Jua">0.9</text>`,
 make(l,_,__,k){let a,b,t,o='×';const lim=[30,20,12][l],d=(x,y)=>{let v=rnd(x*10,y*10);if(v%10===0)v++;return v/10};if(k==='as42'){o=pick('+−');a=d(o==='+'?1.2:4.5,9.8);b=d(1.1,o==='+'?9.7:a-1);t=o==='+'?a+b:a-b}else if(k==='d61'){o='÷';b=rnd(2,9);t=d(1.2,9.8);a=R1(t*b)}else if(k==='d62'){o='÷';b=d(1.2,8.9);t=rnd(3,l?24:9);a=R1(b*t)}else if(l===0){a=d(1.2,9.8);b=rnd(3,9);t=a*b}else if(l===1){a=d(2.2,19.8);b=d(1.1,8.9);t=a*b}else{b=d(1.2,8.9);const k=rnd(3,24);a=R1(b*k);t=k;o='÷'}return{lim,t:Math.round(t*100)/100,e:`${a} ${o} ${b}`,q:'얼마쯤 될까요?'}},
 play(c,q){c.mid(q.e);c.pad()},reveal(c,a,q){c.mid(`${q.e}<br>= ${nf(q.t)}`)}},

{id:'hill',a:'rnd',g:[5,6],n:'반올림 언덕',d:'공은 어느 쪽으로 구를까',s:'[6수01-03]',choice:1,
 tip:'바로 아래 자리 숫자가 0~4면 버리고, 5~9면 올려요. 한가운데 5는 올려요!',ico:`<path d="M6 42q12 0 22-20 10 20 22 20" stroke-width="5"/><circle cx="28" cy="13" r="7"/>`,
 make(l){const p=[10,pick([100,1000]),pick([.1,1])][l];let k,v;do{k=rnd(l===2?11:3,l===2?98:97);const u=pick([rnd(1,9),4,5,6]);v=l===2?Math.round((k*p+u*p/10)*1000)/1000:k*p+u*p/10+(p>10?rnd(0,p/10-1):0)}while(v%p===0);const lo=rd(v,p,'버림'),hi=rd(v,p,'올림');return{v,p,lo,hi,t:rd(v,p,'반올림'),q:`반올림하여 ${PL[p]}까지`}},
 play(c,q){const w=Math.min(c.W-40,760),x=(c.W-w)/2,b=c.H*.8,h=Math.min(c.H*.38,200);c.add(`<path d="M${x-3000} ${c.H+300}V${b}H${x}C${x+w*.25} ${b} ${x+w*.35} ${b-h} ${x+w/2} ${b-h}S${x+w*.75} ${b} ${x+w} ${b}H${x+w+3000}V${c.H+300}Z" fill="#fff"/>`);
  c.pt=c.add(`<path d="M${x+20} ${b}C${x+w*.25} ${b} ${x+w*.35} ${b-h} ${x+w/2} ${b-h}S${x+w*.75} ${b} ${x+w-20} ${b}" fill="none" stroke="${INK}" stroke-width="7"/>`);
  c.add(`<text x="${x+20}" y="${b+36}" font-size="27">${nf(q.lo)}</text><text x="${x+w-20}" y="${b+36}" font-size="27" text-anchor="end">${nf(q.hi)}</text>`);
  c.R=clamp(h*.24,18,40);c.ball=c.add(`<g transform="translate(${x+w/2} ${b-h-c.R-4})"><circle r="${c.R}" fill="${RED}" stroke="${INK}" stroke-width="5"/></g><g></g>`);c.ball=c.svg.querySelector('circle').parentNode;c.lab=c.add(`<text x="${c.W/2}" y="${Math.max(30,b-h-c.R*2-16)}" font-size="38" text-anchor="middle">${nf(q.v)}</text>`);
  c.opts([q.lo,q.hi],v=>'↙↘'[v===q.lo?0:1]+' '+nf(v))},
 reveal(c,a,q){const L=c.pt.getTotalLength(),f0=(q.v-q.lo)/(q.hi-q.lo),end=q.t===q.lo?.02:.98;const put=f=>{const p=c.pt.getPointAtLength(L*f),e=c.pt.getPointAtLength(clamp(L*f+2,0,L)),d=c.pt.getPointAtLength(clamp(L*f-2,0,L));let nx=e.y-d.y,ny=-(e.x-d.x),n=Math.hypot(nx,ny)||1;c.ball.setAttribute('transform',`translate(${p.x+nx/n*(c.R+3)} ${p.y+ny/n*(c.R+3)})`)};
  const st=clamp(f0,.12,.88);c.anim(500,k=>put(.5+(st-.5)*k),()=>c.anim(750,k=>put(st+(end-st)*k*k)))}},

{id:'ops',a:'rnd',g:[5,6],n:'올려? 버려?',d:'세 방법으로 어림값 구하기',s:'[6수01-03]',choice:1,
 tip:'구하려는 자리 아래를 가리고 보세요. 올림은 1 크게, 버림은 그대로, 반올림은 바로 아래 숫자를 확인!',ico:`<path d="M18 44V14m-9 9l9-9 9 9M38 12v30m-9-9l9 9 9-9" stroke-width="5"/>`,
 make(l){for(;;){const how=pick(['올림','버림','반올림']);let v,p;if(l===0){v=rnd(112,989);p=pick([10,100])}else if(l===1){v=rnd(1101,98999);p=pick([10,100,1000])}else if(Math.random()<.35){p=pick([100,1000]);v=rnd(2,60)*p}else{v=rnd(1011,9899)/1000;p=pick([.1,1]);v=Math.round(v*100)/100}
   const t=rd(v,p,how),o=[rd(v,p,'올림'),rd(v,p,'버림'),rd(v,p,'반올림'),rd(v,p*10,how),rd(v,p>1?p/10:p*10,'올림'),t+p,t-p].map(x=>Math.round(x*100)/100).filter(x=>x>0);const u=[...new Set([t,...o])].slice(0,4);if(u.length===4)return{v,p,how,t,o:shuf(u),q:`${how}하여 ${PL[p]}까지`}}},
 play(c,q){c.mid(nf(q.v));c.opts(q.o,v=>nf(v))},
 reveal(c,a,q){const s=nf(q.v),t=nf(q.t);c.mid(`${s} → <span style="color:#fff;background:${INK};border-radius:14px;padding:0 .2em">${t}</span>`)}},

{id:'life',a:'rnd',g:[5,6],n:'생활 속 어림',d:'이럴 땐 어떤 방법을 쓸까',s:'[6수01-03]',choice:1,
 tip:'모자라면 안 될 때는 올림, 남는 것을 못 쓸 때는 버림, 가장 가깝게 말할 때는 반올림!',ico:`<path d="M10 20h36l-4 26H14zM18 20c0-14 20-14 20 0" stroke-width="5"/>`,
 make(l,used){const k=c=>used.has('life'+c);let i=rnd(0,LIFE.length-1),n=0;while(k(i)&&n++<60)i=rnd(0,LIFE.length-1);used.add('life'+i);const[h,f]=LIFE[i],[txt,ans,unit,why]=f();return{h,txt,ans,unit,why,l,t:l?ans:h,choice:!l,q:l?'어림해서 답을 구해 보세요':'어떤 방법으로 어림할까요?'}},
 play(c,q){c.mid(`<p>${q.txt}</p>`);q.l?c.pad(q.unit):c.opts(['올림','버림','반올림'],v=>v)},
 reveal(c,a,q){c.mid(`<p>${q.h}하면 ${nf(q.ans)} ${q.unit}<br>${q.why}</p>`)}},

{id:'back',a:'rnd',g:[5,6],n:'처음 수 찾기',d:'어림하기 전 수를 모두 색칠',s:'[6수01-02], [6수01-03]',set:1,
 tip:'올림은 바로 앞 십보다 1 큰 수부터, 버림은 그 십부터 9까지, 반올림은 5부터 다음 4까지예요.',ico:[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${8+i%3*14}" y="${8+(i/3|0)*14}" width="11" height="11" ${i>2&&i<7?'':'fill="none" stroke-width="2"'}/>`).join(''),
 make(l){const T=rnd(12,97)*10;const rg={올림:[T-9,T],버림:[T,T+9],반올림:[T-5,T+4]};let h=l===0?'반올림':pick(['올림','버림','반올림']),r=rg[h],q=`${h}하여 십의 자리까지 나타내면 ${T}`;if(l===2){if(Math.random()<.5){r=[T+1,T+4];q=`올림하면 ${T+10}, 반올림하면 ${T}`}else{r=[T-5,T-1];q=`버림하면 ${T-10}, 반올림하면 ${T}`}}return{T,lo:r[0],hi:r[1],t:r[1]-r[0]+1,q}},
 play(c,q){const s=Math.min((c.W-20)/10,(c.H-34)/3,74),x=(c.W-s*10)/2,y=(c.H-34-s*3)/2+30;c.add(`<text x="${c.W/2}" y="${y-10}" font-size="${Math.min(19,c.W/21)}" text-anchor="middle">처음 수가 될 수 있는 자연수를 쭉 끌어서 색칠해요</text>`);
  c.cells=[];for(let i=0;i<30;i++){const X=x+i%10*s,Y=y+(i/10|0)*s;c.cells.push(c.add(`<g><rect x="${X+2}" y="${Y+2}" width="${s-4}" height="${s-4}" rx="${s*.15}" fill="#fff"/><text x="${X+s/2}" y="${Y+s*.6}" font-size="${s*.4}" text-anchor="middle">${q.T-10+i}</text></g>`))}
  let an;const at=(X,Y)=>clamp(Math.floor((X-x)/s),0,9)+10*clamp(Math.floor((Y-y)/s),0,2);
  c.drag((X,Y,down)=>{const i=at(X,Y);if(down)an=i;const a=Math.min(an,i),b=Math.max(an,i);c.cells.forEach((e,k)=>{const on=k>=a&&k<=b;e.firstChild.setAttribute('fill',on?INK:'#fff');e.lastChild.style.fill=on?'#fff':INK});c.set([q.T-10+a,q.T-10+b])});c.confirm()},
 reveal(c,a,q){c.cells.forEach((e,k)=>{const v=q.T-10+k;if(v>=q.lo&&v<=q.hi){e.firstChild.setAttribute('stroke',RED);e.firstChild.setAttribute('stroke-width',6)}})},
 score:(q,a)=>{const i=Math.max(0,Math.min(a[1],q.hi)-Math.max(a[0],q.lo)+1);return Math.round(100*i/(a[1]-a[0]+1+q.t-i))},say:q=>`${q.lo} 이상 ${q.hi} 이하`,fmt:a=>`${a[0]} ~ ${a[1]}`},

{id:'lread',a:'len',g:[1,2,3,4],n:'몇 cm일까?',d:'막대의 길이를 눈으로',s:'[2수03-12], [4수03-15]',unit:'cm',zero:.6,free:.04,dot:1,cm:1,
 tip:'1 cm가 몇 번 들어갈지 머릿속으로 옮겨 가며 재어 보세요.',ico:`<rect x="6" y="22" width="44" height="13"/>`,
 make:(l,u,c,v)=>{if(v==='cm'&&l===2)l=1;const M=lineCm(c);const t=l===0||v==='cm'?rnd(2,Math.min(12,M|0)):R1(rf(2,Math.min(16,M)));return{t,l,k:rf(.35,.65),an:rnd(25,75)*pick([1,-1]),rot:l===1?rnd(-12,12):0,q:l===2?'구부러진 철사의 길이는 몇 cm쯤?':'막대의 길이는 몇 cm쯤?'}},
 play(c,q){const L=q.t*c.u,x=(c.W-L)/2;let y=c.H*.4;if(q.l===2){const b=L*(1-q.k),m=Math.asin(Math.min(1,(c.H-80)/b))*180/Math.PI;q.an=clamp(q.an,-m,m);const v=b*Math.sin(q.an*Math.PI/180);y=(c.H-24-v)/2}c.P=[x,y];if(q.l===2){const a=L*q.k;c.add(`<g fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="butt"><path d="M${x} ${y}h${a}"/><g class="j" style="transition:transform .8s;transform:translate(${x+a}px,${y}px) rotate(${q.an}deg)"><path d="M-3 0H${L-a}"/></g></g>`)}
  else c.G=c.add(`<g style="transition:transform .6s;transform:translate(${c.W/2}px,${y}px) rotate(${q.rot}deg)"><rect x="${-L/2}" y="-15" width="${L}" height="30" fill="${INK}"/></g>`);c.add(unitBar(c,c.u));c.pad()},
 reveal(c,a,q){const[x,y]=c.P;if(q.l===2){const j=c.svg.querySelector('.j');j.style.transform=`translate(${x+q.t*q.k*c.u}px,${y}px)`}else c.G.style.transform=`translate(${c.W/2}px,${y}px)`;c.after(600,()=>c.add(ruler(c,x,y+18,Math.ceil(q.t),c.u)))}},

{id:'ldraw',a:'len',g:[1,2,3,4],n:'선 긋기',d:'말한 길이만큼 손으로 쭉',s:'[2수03-12], [4수03-15]',unit:'cm',zero:.6,free:.03,cm:1,
 tip:'엄지손톱 너비처럼 내 몸에서 1 cm쯤 되는 곳을 찾아 기준으로 삼아 보세요.',ico:`<path d="M12 42L42 14" stroke-width="5"/><circle cx="12" cy="42" r="6"/><circle cx="42" cy="14" r="6"/>`,
 make:(l,u,c,v)=>{if(v==='cm')l=0;if(v==='mm'&&l===0)l=1;const M=Math.min(14,lineCm(c));const t=l===0?rnd(2,M|0):l===1?Math.min(M,rnd(2,(M|0)-1)+.5):rnd(15,M*10|0)/10;return{t,q:l===2?`${Math.round(t*10)} mm만큼 선을 그어 보세요`:`${t} cm만큼 선을 그어 보세요`}},
 play(c,q){let s;const p=c.add(`<path stroke="${INK}" stroke-width="10" stroke-linecap="butt"/>`);const h=c.add(`<text x="${c.W/2}" y="${c.H/2}" font-size="22" text-anchor="middle">화면을 누른 채 끌어서 그어요</text>`);c.add(unitBar(c,c.u));c.ln=p;
  c.drag((X,Y,d)=>{h.setAttribute('visibility','hidden');X=clamp(X,4,c.W-4);Y=clamp(Y,4,c.H-4);if(d)s=[X,Y];p.setAttribute('d',`M${s[0]} ${s[1]}L${X} ${Y}`);const v=Math.hypot(X-s[0],Y-s[1])/c.u;c.set(v>.2?v:null)});c.confirm()},
 reveal(c,a,q){const n=Math.ceil(Math.max(q.t,Math.min(a,lineCm(c)))),x=(c.W-n*c.u)/2,y=c.H/2;c.svg.innerHTML='';c.add(`<rect x="${x}" y="${y-62}" width="${Math.min(a*c.u,c.W-x)}" height="20" fill="${INK}"/><text x="${x}" y="${y-70}" font-size="17">내가 그은 선</text><rect x="${x}" y="${y-22}" width="${q.t*c.u}" height="20" fill="${RED}"/>`+ruler(c,x,y,n,c.u))},fmt:v=>nf(v,1)},

{id:'lfact',a:'len',g:[3,4],n:'생활 속 길이',d:'mm, cm, m, km 양감',s:'[4수03-15]',choice:1,bank:LENF,qq:'에 가장 가까운 것은?',tip:'내가 잘 아는 길이와 비교해요. 한 뼘은 약 15 cm, 두 팔을 벌리면 내 키쯤이에요.',ico:`<path d="M6 46L22 18l10 16 6-8 12 20z"/>`},

{id:'time',a:'len',g:[3,4],n:'마음속 시계',d:'눈 감고 초 세기',s:'시간과 초(교과서 활동 확장)',unit:'초',zero:.5,free:.02,
 tip:'"하나아, 두울"처럼 일정한 빠르기로 말하면 1초를 고르게 셀 수 있어요.',ico:`<circle cx="28" cy="30" r="19" fill="none" stroke-width="5"/><path d="M28 30V18M28 30l8 5M23 6h10" stroke-width="5"/>`,
 make:l=>{const t=[rnd(4,8),rnd(9,15),rnd(18,30)][l];return{t,q:`${t}초가 되면 멈추세요`}},
 play(c,q){let t0=0;const b=document.createElement('button');b.className='btn';b.style.cssText='width:100%;min-height:84px;font:400 32px var(--big)';b.textContent='시작';const ci=c.add(`<circle cx="${c.W/2}" cy="${c.H/2}" r="${Math.min(c.W,c.H)*.36}" fill="#fff"/>`),tx=c.add(`<text x="${c.W/2}" y="${c.H/2+24}" font-size="66" text-anchor="middle">${q.t}초</text>`);c.ctl.append(b);
  b.onclick=()=>{if(!t0){t0=performance.now();b.textContent='멈춰!';snd('tick');const f=()=>{if(!c.alive()||c.done)return;const s=(performance.now()-t0)/1000;tx.textContent=s<2?s.toFixed(1):'?';if(s>q.t*3){c.submit(s);return}requestAnimationFrame(f)};f()}else{c.submit((performance.now()-t0)/1000)}}},
 reveal(c,a,q){c.svg.innerHTML='';const m=Math.max(a,q.t)*1.05,w=c.W-60;[['진짜',q.t,RED],['나',a,INK]].forEach(([n,v,f],i)=>{const y=c.H/2-54+i*88;c.add(`<g><rect x="30" y="${y}" width="${w*v/m}" height="42" rx="8" fill="${f}"/><text x="42" y="${y-8}" font-size="22">${n} ${nf(v,1)}초</text></g>`)})},fmt:v=>nf(v,1)},

{id:'pour',a:'vol',g:[3,4],n:'물 붓기',d:'꾹 눌러 딱 그만큼',s:'[4수03-17]',unit:'mL',zero:.6,free:.03,
 tip:'가득 찼을 때의 반을 먼저 떠올리고, 그 반의 반을 나누어 보세요.',ico:`<path d="M14 10v32q0 6 6 6h16q6 0 6-6V10" fill="none" stroke-width="5"/><rect x="17" y="28" width="22" height="17"/>`,
 make:l=>{const cap=[1000,1000,2000][l],t=[rnd(2,8)*100,rnd(3,18)*50,rnd(5,37)*50][l];return{t,cap,q:`${t>=1000&&l===2?`1 L ${t-1000?t-1000+' mL':''}`:t+' mL'}만큼 부어 보세요`}},
 play(c,q){beaker(c,q.cap,0);let v=0,on=false,last=0;const{x,y,w,h}=c.b;const st=c.add(`<rect x="${x+w/2-7}" y="-60" width="14" height="${h+y+50}" fill="#1f7dff" visibility="hidden"/>`);c.svg.prepend(st);
  const row=document.createElement('div');row.className='row';row.innerHTML=`<button class="btn w">비우기</button><button class="btn sp" style="min-height:64px;touch-action:none">꾹 누르면 물이 나와요</button><button class="btn" disabled>확인</button>`;c.ctl.append(row);const[e,p,k]=row.children;
  const f=t=>{if(!on||!c.alive()||c.done)return;v=Math.min(1,v+(t-last)/1000*.24);last=t;c.level(v);k.disabled=false;requestAnimationFrame(f)};const off=()=>{on=false;st.setAttribute('visibility','hidden')};
  p.onpointerdown=E=>{if(on||c.done)return;try{p.setPointerCapture(E.pointerId)}catch(_){ }on=true;last=performance.now();st.setAttribute('visibility','visible');requestAnimationFrame(f)};p.onpointerup=p.onpointercancel=p.onlostpointercapture=off;p.oncontextmenu=E=>E.preventDefault();
  p.onkeydown=E=>{if(E.key===' '&&!E.repeat){on=true;last=performance.now();requestAnimationFrame(f)}};p.onkeyup=off;
  e.onclick=()=>{v=0;c.level(0);k.disabled=true};k.onclick=()=>{off();c.submit(v*q.cap)}},
 reveal(c,a,q){c.marks(q.t)},fmt:v=>nf(v,0)},

{id:'vread',a:'vol',g:[3,4],n:'몇 mL일까?',d:'눈금 없는 그릇 읽기',s:'[4수03-17]',unit:'mL',zero:.6,free:.04,
 tip:'그릇 전체의 들이를 보고, 물이 반보다 많은지 적은지부터 판단해요.',ico:`<path d="M14 10v32q0 6 6 6h16q6 0 6-6V10" fill="none" stroke-width="5"/><path d="M28 14v16m0 5v3" stroke-width="5"/>`,
 make:l=>{const cap=[1000,pick([500,1000]),pick([300,2000,1500])][l];return{cap,t:l?Math.round(cap*rf(.12,.93)/10)*10:rnd(1,9)*100,q:'물은 몇 mL쯤 들어 있을까요?'}},
 play(c,q){beaker(c,q.cap,q.t/q.cap);c.pad()},reveal(c,a,q){c.marks(q.t)}},

{id:'vfact',a:'vol',g:[3,4],n:'생활 속 들이',d:'mL일까 L일까',s:'[4수03-17]',choice:1,bank:VOLF,qq:'의 들이에 가장 가까운 것은?',tip:'급식 우유 한 갑이 200 mL예요. 다섯 갑이면 1 L!',ico:`<path d="M18 8h20v8l5 8v24H13V24l5-8z"/>`},

{id:'scale',a:'vol',g:[3,4],n:'저울 맞추기',d:'추를 올려 수평 만들기',s:'[4수03-20]',unit:'g',lg:1,
 tip:'귤 1개는 약 100 g, 1 L 우유 한 갑은 약 1 kg. 이것의 몇 배인지 생각해요.',ico:`<path d="M28 10v36M16 47h24M8 18h40M4 32q6 8 12 0zM40 32q6 8 12 0zM10 18v14M46 18v14" stroke-width="4"/>`,
 make(l,used){const B=l===0?WT.filter(x=>x[2]>=200&&x[2]%100===0):WT;let o,n=0;do o=pick(B);while(used.has(o[1])&&n++<60);used.add(o[1]);return{t:o[2],o,q:`${o[1]}의 무게만큼 추를 올려요`}},
 play(c,q){let v=0;const x=c.W/2,s=Math.min(c.W*.3,190),y=Math.max(48,c.H*.18),d=Math.min(c.H*.42,170);c.D={x,y,s,d};c.add(`<path d="M${x} ${y}V${c.H-16}M${x-60} ${c.H-14}h120" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`);
  c.beam=c.add(`<path d="M${-s} 0H${s}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`);c.pl=c.add(`<g><path d="M0 0L-46 ${d}M0 0L46 ${d}" stroke="${INK}" stroke-width="3"/><path d="M-60 ${d}H60Q50 ${d+24} 0 ${d+24}T-60 ${d}" fill="${INK}"/><text y="${d-8}" font-size="${Math.min(76,d*.55)}" text-anchor="middle" style="font-family:'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji'">${q.o[0]}</text></g>`);
  c.pr=c.add(`<g><path d="M0 0L-46 ${d}M0 0L46 ${d}" stroke="${INK}" stroke-width="3"/><path d="M-60 ${d}H60Q50 ${d+24} 0 ${d+24}T-60 ${d}" fill="${INK}"/><g></g></g>`);c.add(`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>`);
  c.tilt=a=>{const k=a*Math.PI/180;c.beam.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);c.pl.setAttribute('transform',`translate(${x-s*Math.cos(k)} ${y-s*Math.sin(k)})`);c.pr.setAttribute('transform',`translate(${x+s*Math.cos(k)} ${y+s*Math.sin(k)})`)};c.tilt(0);
  const drawW=()=>{const g=c.pr.lastChild,A=[];let r=v;for(const[u,w,h]of[[1000,26,30],[100,18,20],[10,11,12]]){const n=r/u|0;r%=u;for(let i=0;i<n;i++)A.push([w,h])}let X=-44,Y=d,m=0,s='';for(const[w,h]of A){if(X+w>46){X=-44;Y-=m;m=0}m=Math.max(m,h);s+=`<rect x="${X}" y="${Y-h}" width="${w-2}" height="${h-2}" rx="3" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;X+=w}g.innerHTML=s;b.textContent=(v>=1000?`${v/1000|0} kg ${v%1000?v%1000+' g':''}`:v+' g');k.disabled=!v};
  c.ctl.innerHTML=`<div class="row"><div id="val">0 g</div><button class="btn" disabled>확인</button></div><div class="pad">${[10,100,1000].map(u=>`<button data-v="${u}">+${u>999?'1kg':u}</button>`).join('')}${[10,100,1000].map(u=>`<button data-v="-${u}">−${u>999?'1kg':u}</button>`).join('')}</div>`;const b=c.ctl.querySelector('#val'),k=c.ctl.querySelector('.btn');
  c.ctl.querySelector('.pad').onclick=e=>{const u=+e.target.dataset.v;if(!u||c.done)return;v=clamp(v+u,0,9990);snd('tick');drawW()};k.onclick=()=>c.submit(v)},
 reveal(c,a,q){const r=Math.log(a/q.t),to=Math.abs(r)<.1?0:clamp(r*9,-11,11);c.anim(900,k=>c.tilt(to*(1-Math.cos(k*9)*Math.exp(-k*4))*1),()=>c.tilt(to))},
 score:(q,a)=>{const e=Math.abs(Math.log(a/q.t));return e<.1?100:Math.max(0,Math.round(100*(1-(e-.1)/1.3)))},say:q=>'약 '+(q.t>999?nf(q.t/1000)+' kg':q.t+' g'),fmt:v=>nf(v,0)},

{id:'aread',a:'ang',g:[3,4],n:'몇 도일까?',d:'각도기 없이 각 읽기',s:'[4수03-24]',unit:'°',ref:90,zero:.6,free:.02,
 tip:'직각 90°를 먼저 떠올려요. 그 반은 45°, 직각을 셋으로 나누면 30°예요.',ico:`<path d="M10 44h38M10 44L36 12" stroke-width="5"/><path d="M24 44a14 14 0 0 0-5-11" stroke-width="4"/>`,
 make:l=>({t:l?rnd(l===1?12:5,l===1?170:176):rnd(2,16)*10,rot:l===2?rnd(0,179):0,ref:90,q:'이 각은 몇 도쯤 될까요?'}),
 play(c,q){angBase(c,q);c.add(ray(c.X,c.Y,c.r,q.rot)+ray(c.X,c.Y,c.r,q.rot+q.t)+arc(c.X,c.Y,c.r*.28,q.rot,q.rot+q.t));c.pad()},
 reveal(c,a,q){c.add(protractor(c.X,c.Y,c.r*.86,q.rot,q.t))}},

{id:'amake',a:'ang',g:[3,4],n:'각 만들기',d:'팔을 돌려 말한 각도로',s:'[4수03-24]',unit:'°',zero:.6,free:.02,
 tip:'90°와 180° 자리를 먼저 찍고, 그 사이를 나누어 보세요.',ico:`<path d="M8 42h42M28 42L42 14" stroke-width="5"/><circle cx="42" cy="13" r="7"/>`,
 make:l=>({t:l?rnd(8,172):rnd(2,16)*10,rot:l===2?rnd(0,179):0,ref:90,q:''}),
 play(c,q){angBase(c,q);c.add(ray(c.X,c.Y,c.r,q.rot));c.add(`<g></g>`);const g=c.svg.lastChild;let cur=8;const draw=a=>{const k=(q.rot+a)*Math.PI/180;g.innerHTML=ray(c.X,c.Y,c.r*.9,q.rot+a)+arc(c.X,c.Y,c.r*.28,q.rot,q.rot+a)+`<circle cx="${c.X+c.r*.9*Math.cos(k)}" cy="${c.Y-c.r*.9*Math.sin(k)}" r="17" fill="#fff" stroke="${INK}" stroke-width="6"/>`};draw(cur);
  c.drag((X,Y)=>{let a=Math.atan2(c.Y-Y,X-c.X)*180/Math.PI-q.rot;a=((a%360)+360)%360;if(a>180)a=a>270?0:180;draw(a);c.set(a)});c.confirm()},
 reveal(c,a,q){c.add(protractor(c.X,c.Y,c.r*.78,q.rot,q.t))},fmt:v=>nf(v,0)},

{id:'area',a:'are',g:[5,6],n:'넓이 어림',d:'1 cm²가 몇 번 들어갈까',s:'넓이(교과서 활동 확장)',unit:'cm²',zero:.6,free:.04,dot:1,
 tip:'가로에 몇 개, 세로에 몇 줄 들어갈지 어림해서 곱해 보세요. 울퉁불퉁하면 튀어나온 곳을 빈 곳에 옮겨요.',ico:`<path d="M10 16q18-12 32 0t2 24q-20 14-32 2T10 16z"/>`,
 make:(l,_,c,v)=>({v,l,k:[rf(.45,1),rf(.4,1)],o:rf(0,6),s:[rf(.08,.2),rf(.05,.12)],y:rnd(0,1),q:'넓이는 몇 cm²쯤 될까요?'}),
 play(c,q){const u=c.uu=Math.min(c.u,(c.W-40)/8,(c.H-60)/6),mw=Math.min(12,(c.W-40)/u),mh=Math.min(8,(c.H-60)/u);let P;if(q.v==='circle'){const r=Math.max(1.2,Math.min(mw,mh)/2*(.55+.42*q.k[0])),z=q.l?Math.round(r*10)/10:Math.max(1.5,Math.round(r*2)/2);P=Array.from({length:120},(_,i)=>[z*Math.cos(i*Math.PI/60),z*Math.sin(i*Math.PI/60)])}else if(q.v==='poly'&&q.l===2){const w=clamp(Math.round(mw*q.k[0]),4,10),h=clamp(Math.round(mh*q.k[1]),2,7);P=q.y?[[w*.3,0],[w,h],[0,h]]:[[0,h],[w*.75,h],[w,0],[w*.25,0]]}else if(q.l===0){const w=clamp(Math.round(mw*q.k[0]),2,12),h=clamp(Math.round(mh*q.k[1]),2,8);P=[[0,0],[w,0],[w,h],[0,h]]}else if(q.l===1){const w=clamp(Math.round(mw*q.k[0]),4,12),h=clamp(Math.round(mh*q.k[1]),3,8);P=q.y?[[0,h],[w,h],[w*.7,0],[w*.25,0]]:[[0,0],[w/2|0,0],[w/2|0,h/2|0],[w,h/2|0],[w,h],[0,h]]}else{const r=Math.min(mw,mh)/2*.78*(.7+.3*q.k[0]);P=Array.from({length:72},(_,i)=>{const a=i*Math.PI/36,R=r*(1+q.s[0]*Math.sin(2*a+q.o)+q.s[1]*Math.sin(3*a));return[R*Math.cos(a),R*Math.sin(a)]})}
  let A=0;P.forEach((p,i)=>{const n=P[(i+1)%P.length];A+=p[0]*n[1]-n[0]*p[1]});q.t=R1(Math.abs(A)/2);const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,X=(c.W-w*u)/2,Y=Math.max(4,(c.H-44-h*u)/2);c.box=[X,Y,w,h];const d='M'+P.map(p=>`${X+(p[0]-x0)*u} ${Y+(p[1]-y0)*u}`).join('L')+'Z';
  c.add(`<defs><clipPath id="ac"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${INK}"/><rect x="14" y="${c.H-u-8}" width="${u}" height="${u}" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="${u+24}" y="${c.H-18}" font-size="20">1 cm²</text>`);c.pad()},
 reveal(c,a,q){const u=c.uu,[X,Y,w,h]=c.box;let s='<g clip-path="url(#ac)" stroke="#fff" stroke-width="2.5">';for(let i=0;i<=w;i++)s+=`<path d="M${X+i*u} ${Y}v${h*u}"/>`;for(let i=0;i<=h;i++)s+=`<path d="M${X} ${Y+i*u}h${w*u}"/>`;c.add(s+'</g>')}},

{id:'roll',a:'are',g:[5,6],n:'굴러라 원',d:'한 바퀴 굴러 어디까지?',s:'원주율(교과서 활동 확장)',zero:.6,free:.02,noDiff:1,
 tip:'원주는 지름의 약 3.14배! 지름을 세 번 놓고 조금 더 간 곳이에요.',ico:`<circle cx="18" cy="28" r="12" fill="none" stroke-width="5"/><path d="M4 43h48M44 40V18l-9 5 9 5" stroke-width="4"/>`,
 make:(l,_,c)=>{const n=l===2?pick([.5,1.5]):1;return{n,l,f:rf(.62,1),t:0,q:`${n===.5?'반 바퀴':n===1.5?'한 바퀴 반':'한 바퀴'} 구르면 어디에 닿을까요?`}},
 play(c,q){const D=Math.min((c.W-50)/(Math.PI*q.n+.75),c.H*.62)*q.f,r=D/2,x=20+r,y=c.H*.74;q.t=q.n*Math.PI;c.O={D,r,x,y};c.add(`<path d="M0 ${y}H${c.W}" stroke="${INK}" stroke-width="7"/><path d="M${x} ${y-10}v24" stroke="${INK}" stroke-width="5"/>`);
  c.wh=c.add(`<g><circle r="${r-3}" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M0 0V${r-6}" stroke="${RED}" stroke-width="6"/><circle cy="${r-8}" r="7" fill="${RED}"/></g>`);c.wh.setAttribute('transform',`translate(${x} ${y-r})`);
  const f=c.add(`<g visibility="hidden"><path d="M0 0V-58" stroke="${INK}" stroke-width="6"/><path d="M0 -60L34 -46 0 -32Z" fill="${INK}"/></g>`);c.drag(X=>{X=clamp(X,x+4,c.W-4);f.setAttribute('visibility','visible');f.setAttribute('transform',`translate(${X} ${y})`);c.set((X-x)/D)});c.confirm('깃발 꽂기')},
 reveal(c,a,q){const{D,r,x,y}=c.O,L=q.t*D,p=c.add(`<path stroke="${RED}" stroke-width="7"/>`);c.anim(1400,k=>{c.wh.setAttribute('transform',`translate(${x+L*k} ${y-r}) rotate(${360*q.n*k})`);p.setAttribute('d',`M${x} ${y}h${L*k}`)},()=>{let s='';for(let i=1;i<=q.t;i++)s+=`<path d="M${x+D*(i-1)} ${y+24}h${D-4}" stroke="${INK}" stroke-width="6"/><text x="${x+D*(i-.5)}" y="${y+50}" font-size="17" text-anchor="middle">지름</text>`;c.add(s)})},
 say:q=>`지름의 약 ${nf(q.t)}배`,fmt:v=>`지름의 ${nf(v,2)}배`},

{id:'pct',a:'are',g:[5,6],n:'몇 퍼센트?',d:'말한 비율만큼 채우기',s:'비율과 띠·원그래프(교과서 활동 확장)',unit:'%',ref:100,zero:.35,free:.01,
 tip:'50%, 25%, 75% 자리를 먼저 찍어 두면 나머지는 그 사이에서 찾을 수 있어요.',ico:`<circle cx="28" cy="28" r="19" fill="none" stroke-width="5"/><path d="M28 28V9a19 19 0 0 1 17 27z"/>`,
 make:(l,_,__,v)=>{const t=l&&!(v==='graph'&&l===1)?rnd(4,96):rnd(1,9)*10,k=v==='graph'?(l?2:0):v==='ratio'?0:l;return{t,l:k,ref:100,q:v==='ratio'&&l===2?`비율 ${t/100}만큼 채워 보세요`:`${t}%만큼 채워 보세요`}},
 play(c,q){if(q.l<2){const x=20,w=c.W-40,h=Math.min(110,c.H*.45),y=(c.H-h)/2;c.B=[x,y,w,h];c.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`);const f=c.add(`<rect x="${x}" y="${y}" width="0" height="${h}" fill="${INK}"/>`);c.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="6"/>`);c.drag(X=>{const v=clamp((X-x)/w,0,1);f.setAttribute('width',v*w);c.set(v*100)})}
  else{const r=Math.min(c.W,c.H)*.43,x=c.W/2,y=c.H/2;c.B=[x,y,r];c.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`);const f=c.add(`<path fill="${INK}"/>`);c.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="6"/>`+`<path d="M${x} ${y}V${y-r}" stroke="${INK}" stroke-width="5"/>`);c.drag((X,Y)=>{let k=Math.atan2(X-x,y-Y);if(k<0)k+=Math.PI*2;f.setAttribute('d',`M${x} ${y}V${y-r}A${r} ${r} 0 ${k>Math.PI?1:0} 1 ${x+r*Math.sin(k)} ${y-r*Math.cos(k)}Z`);c.set(k/Math.PI*50)})}c.confirm()},
 reveal(c,a,q){let s='';if(q.l<2){const[x,y,w,h]=c.B;for(let i=1;i<10;i++)s+=`<path d="M${x+w*i/10} ${y+h}v-${i===5?26:14}" stroke="#8b847a" stroke-width="3"/>`;const X=x+w*q.t/100;s+=`<path d="M${X} ${y-16}V${y+h+12}" stroke="${RED}" stroke-width="7"/><text x="${clamp(X,30,c.W-30)}" y="${y+h+40}" font-size="26" text-anchor="middle" style="fill:${INK}">${q.t}%</text>`}else{const[x,y,r]=c.B,k=q.t/50*Math.PI;s=`<path d="M${x} ${y}L${x+(r+14)*Math.sin(k)} ${y-(r+14)*Math.cos(k)}" stroke="${RED}" stroke-width="8"/>`}c.add(s)},fmt:v=>nf(v,0)}
];
function angBase(c,q){const f=q.rot?.44:.88;c.r=q.rot?Math.min(c.W*.45,c.H*.47):Math.min(c.W/2-30,c.H*.86,360);c.X=c.W/2;c.Y=q.rot?c.H/2:c.H-Math.max(14,(c.H-c.r)/2)}
GAMES.forEach(g=>{if(g.id==='amake'){const m=g.make;g.make=(...x)=>{const q=m(...x);q.q=`${q.t}°가 되게 돌려 보세요`;return q}}
 if(g.bank){g.make=(l,used,_,v)=>{let f,n=0;const K=v==='m'?LEN2:g.bank;do f=pick(K);while(used.has(f[1])&&n++<60);used.add(f[1]);return{f,t:f[2],o:shuf([f[2],...f[3]]),q:f[1]+(g.id==='lfact'&&!/길이|높이|거리|두께|걸음|키/.test(f[1])?'의 길이':'')+g.qq}};
  g.play=(c,q)=>{c.mid(`<span class="emo">${q.f[0]}</span>`);c.opts(q.o,v=>v)};g.reveal=(c,a,q)=>c.mid(`<span class="emo">${q.f[0]}</span>${q.t}`)}});
const BY=Object.fromEntries(GAMES.map(g=>[g.id,g]));

// 학년·학기·단원 연결. 1~2학년은 국정, 3~6학년은 검정(비상교육·아이스크림미디어 차례 기준)
// q: [종목, 단원에 맞춘 문제 종류, 카드 설명], core: 성취기준이나 차시에 어림이 직접 나오는 단원
const UNITS=[
{g:1,s:1,u:'5',n:'50까지의 수',a:'num',q:[['dots',{min:10,max:50},'50까지의 점, 몇 개쯤?'],['line',{m:50},'0부터 50 사이에서 콕']]},
{g:1,s:2,u:'1',n:'100까지의 수',a:'num',q:[['dots',{min:30,max:99},'100까지의 점, 몇 개쯤?'],['line',{m:100},'0부터 100 사이에서 콕']]},
{g:2,s:1,u:'1',n:'세 자리 수',a:'num',q:[['dots',{min:100,max:250},'백 개가 넘는 점 어림하기'],['line',{m:1000},'0부터 1000 사이에서 콕']]},
{g:2,s:1,u:'3',n:'덧셈과 뺄셈',a:'num',q:[['calc','as21','두 자리 수 덧셈과 뺄셈']]},
{g:2,s:1,u:'4',n:'길이 재기',a:'len',core:'[2수03-12]',q:[['lread','cm','약 몇 cm일까?'],['ldraw','cm','말한 cm만큼 선 긋기']]},
{g:2,s:2,u:'1',n:'네 자리 수',a:'num',q:[['line',{m:10000},'0부터 10000 사이에서 콕']]},
{g:2,s:2,u:'3',n:'길이 재기',a:'len',core:'[2수03-12]',q:[['lfact','m','cm와 m 양감 기르기']]},
{g:3,s:1,u:'1',n:'덧셈과 뺄셈',a:'num',q:[['calc','as31','세 자리 수 덧셈과 뺄셈']]},
{g:3,s:1,u:'4',n:'곱셈',a:'num',q:[['calc','m31','두 자리 수 × 한 자리 수']]},
{g:3,s:1,u:'5',n:'길이와 시간',a:'len',core:'[4수03-15]',q:[['lread','mm','cm와 mm로 어림하기'],['ldraw','mm','mm까지 맞춰 선 긋기'],['lfact',null,'mm부터 km까지 양감'],['time',null,'속으로 초 세기']]},
{g:3,s:1,u:'6',n:'분수와 소수',a:'num',q:[['line',{m:1},'0과 1 사이 소수의 자리']]},
{g:3,s:2,u:'1',n:'곱셈',a:'num',q:[['calc','m32','세 자리 × 한 자리, 두 자리 × 두 자리']]},
{g:3,s:2,u:'2',n:'나눗셈',a:'num',q:[['calc','d32','한 자리 수로 나누기']]},
{g:3,s:2,u:'5',n:'들이와 무게',a:'vol',core:'[4수03-17], [4수03-20]',q:[['pour'],['vread'],['vfact'],['scale']]},
{g:4,s:1,u:'1',n:'큰 수',a:'num',q:[['line',{m:1e6},'0부터 100만 사이에서 콕']]},
{g:4,s:1,u:'2',n:'각도',a:'ang',core:'[4수03-24]',q:[['aread'],['amake']]},
{g:4,s:1,u:'3',n:'곱셈과 나눗셈',a:'num',q:[['calc','md41','두 자리 수를 곱하고 나누기']]},
{g:4,s:2,u:'3',n:'소수의 덧셈과 뺄셈',a:'num',q:[['dec','as42','소수 덧셈과 뺄셈']]},
{g:5,s:1,u:'6',n:'다각형의 둘레와 넓이',a:'are',q:[['area','poly','다각형의 넓이는 몇 cm²?']]},
{g:5,s:2,u:'1',n:'수의 범위와 올림, 버림, 반올림',a:'rnd',core:'[6수01-02], [6수01-03]',q:[['hill'],['ops'],['life'],['back']]},
{g:5,s:2,u:'4',n:'소수의 곱셈',a:'num',q:[['dec','m52','소수점 위치까지 한눈에']]},
{g:6,s:1,u:'3',n:'소수의 나눗셈',a:'num',q:[['dec','d61','소수 ÷ 자연수']]},
{g:6,s:1,u:'4',n:'비와 비율',a:'are',q:[['pct','ratio','비율과 백분율만큼 채우기']]},
{g:6,s:1,u:'5',n:'여러 가지 그래프',a:'are',q:[['pct','graph','띠그래프와 원그래프 채우기']]},
{g:6,s:2,u:'2·3',n:'소수의 나눗셈',a:'num',q:[['dec','d62','소수 ÷ 소수']]},
{g:6,s:2,u:'5',n:'원의 둘레와 넓이',a:'are',q:[['roll'],['area','circle','원의 넓이는 몇 cm²?']]}];
const TIPS={as21:'39는 40, 52는 50처럼 가까운 몇십으로 바꾸어 어림해요.',m31:'48은 50처럼 가까운 몇십으로 바꾸어 곱해요.',m32:'298은 300, 41은 40처럼 바꾸어 곱해요.',d32:'나누는 수의 곱셈구구를 떠올려 몇십쯤인지 먼저 찾아요.',as42:'3.9는 4, 2.1은 2처럼 가까운 자연수로 바꾸어 어림해요.',d61:'나누어지는 소수를 가까운 자연수로 바꾸어 나누어 보세요.',d62:'나누는 소수와 나누어지는 소수를 모두 가까운 자연수로 바꾸어 보세요.',circle:'원의 넓이는 반지름 × 반지름의 약 3배예요. 반지름이 몇 cm인지 먼저 어림해요.',m:'내 키나 양팔을 벌린 길이와 비교해 보세요.',graph:'원의 반은 50%, 반의 반은 25%예요.'};
const QS={};
UNITS.forEach(U=>{U.k=`${U.g}-${U.s}-${U.u}`;U.keys=U.q.map(([id,v,d])=>{const k=U.k+':'+id;QS[k]={k,id,v,U,d:d||BY[id].d};return k})});
GAMES.forEach(g=>{g.at=UNITS.filter(U=>U.q.some(x=>x[0]===g.id));QS[g.id]={k:g.id,id:g.id,d:g.d}});
