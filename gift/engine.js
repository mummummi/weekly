/* 수상한 선물 — 규칙. 방을 만든 기기에서만 돌아가요.
   카드 c = {v: 그림과 기본 점수(1~10, −1~−10), d: 두 배면 1} 또는 {it: 아이템 이름}
   번갈아 10번 준 뒤, 마지막에는 한 사람씩 손에 남은 3장을 연달아 줘요 (모두 16번) */
const NUMS=[1,2,3,4,5,6,7,8,9,10],DECK=[...NUMS,...NUMS.map(n=>-n)],ALT=10,HAND=3,TURNS=ALT+HAND*2,ITEMS=['double','trash','flip','swap','push'];
const val=c=>c.it?0:c.v*(c.d?2:1),isGood=c=>!!c.it||val(c)>0;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* 한 판에 쓰는 16장. 그중 아이템은 0~5장, 몇 장인지도 어디서 나올지도 그때그때 달라요 */
const pack=()=>{const k=Math.random()*(ITEMS.length+1)|0;return shuffle([...shuffle([...ITEMS]).slice(0,k).map(it=>({it})),...shuffle([...DECK]).slice(0,TURNS-k).map(v=>({v}))])};
const giverAt=(t,f)=>t<=ALT?(f+t-1)%2:t<=ALT+HAND?(f+ALT)%2:(f+ALT+1)%2;
const newState=()=>{const f=Math.random()*2|0;return{ver:4,t:1,first:f,giver:f,ph:'give',deck:pack(),hand:[[],[]],items:[[],[]],pile:[[],[]],n:0,fin:null,mid:null,use:0,note:null,drew:0,score:[0,0],box:null,log:[],ack:[0,0],seq:0}};
class Engine{
  constructor(S,emit){this.S=S;this.emit=emit;
    /* 친구 대신 컴퓨터가 이어받을 때는 모르는 카드를 새로 채워요 */
    if(!S.deck)S.deck=pack().slice(0,S.left||0);
    S.hand.forEach((h,p)=>{if(!Array.isArray(h)){let n=HAND;if(S.t>ALT){n=0;for(let t=S.t;t<=TURNS;t++)if(giverAt(t,S.first)==p&&!(t==S.t&&S.ph!='give'))n++}S.hand[p]=pack().slice(0,n)}});
    if(S.t==1&&!S.log.length&&!S.box&&!S.hand[0].length){this.draw(0,HAND);this.draw(1,HAND)}}
  draw(p,n=1){const S=this.S;S.drew=0;while(n--&&S.deck.length){S.hand[p].push(S.deck.pop());S.drew=1}}
  /* 상대의 손과 뽑을 카드, 열기 전 상자 속은 보내지 않아요. */
  view(p){const S=this.S,v=JSON.parse(JSON.stringify(S));v.left=v.deck.length;delete v.deck;v.hand[1-p]=0;
    if(v.ph=='take'&&v.giver!=p){delete v.box.c}return v}
  out(){this.S.seq++;this.emit()}
  start(){this.out()}
  resume(){if(this.S.ph=='open')this.T=setTimeout(()=>this.next(),3000);if(this.S.ph=='final'&&this.S.fin.over)this.T=setTimeout(()=>this.end(),3000);this.out()}
  /* 마지막 아이템 대결: 받은 카드(pile)에 번갈아 하나씩 써요 */
  can(p,it){const S=this.S;return S.pile[p].length>0&&(it!='swap'||S.pile[1-p].length>0)}
  sum(){const S=this.S;S.score=S.pile.map(l=>l.reduce((a,c)=>a+val(c),0))}
  final(){const S=this.S;S.mid=[...S.score];S.ph='final';S.box=null;S.note=null;S.fin={turn:S.score[0]==S.score[1]?Math.random()*2|0:S.score[0]<S.score[1]?0:1,done:[0,0],over:0};this.turn(S.fin.turn);this.out()}
  turn(p){const F=this.S.fin,ok=q=>!F.done[q]&&this.S.items[q].length>0;if(ok(p))F.turn=p;else if(ok(1-p))F.turn=1-p;else{F.over=1;clearTimeout(this.T);this.T=setTimeout(()=>this.end(),4200)}}
  end(){this.S.ph='end';this.out()}
  act(p,a){
    const S=this.S;if(a.t!=S.t)return this.out();
    if(S.ph=='final'){const F=S.fin,o=1-p;
      if(F.over||F.turn!=p)return this.out();
      if(a.k=='pass'){F.done[p]=1;this.turn(o);return this.out()}
      const at=S.items[p].indexOf(a.it),M=S.pile[p],i=M.findIndex(c=>c.id===a.id2),c=M[i];
      if(a.k!='use'||at<0||!c||!this.can(p,a.it)||a.it=='double'&&c.d)return this.out();
      const n={p,it:a.it,a:{...c},hl:[c.id]};
      if(a.it=='double')c.d=1;if(a.it=='flip')c.v=-c.v;if(a.it=='trash')M.splice(i,1);if(a.it=='push')S.pile[o].push(M.splice(i,1)[0]);
      if(a.it=='swap'){const j=Math.random()*S.pile[o].length|0,x=S.pile[o][j];S.pile[o][j]=c;M[i]=x;n.b={...x};n.hl.push(x.id)}
      if(a.it=='double'||a.it=='flip')n.b={...c};
      S.items[p].splice(at,1);S.use++;S.note=n;this.sum();this.turn(o);return this.out()}
    if(a.k=='give'&&S.ph=='give'&&p==S.giver&&S.hand[p][a.i]){const[c]=S.hand[p].splice(a.i,1);this.draw(p);S.box={c,good:!!a.good,face:['idle','happy','sly','sweat'].includes(a.face)?a.face:'idle'};S.ph='take'}
    else if(a.k=='take'&&S.ph=='take'&&p!=S.giver){
      const b=S.box,to=a.yes?p:S.giver,x=val(b.c);b.yes=!!a.yes;b.to=to;b.lie=isGood(b.c)!=b.good;b.pt=x;S.score[to]+=x;if(b.c.it)S.items[to].push(b.c.it);else S.pile[to].push({...b.c,id:++S.n});S.log.push({g:S.giver,...b,c:{...b.c}});S.ph='open';clearTimeout(this.T);this.T=setTimeout(()=>this.next(),7400)}
    this.out();
  }
  next(){const S=this.S;if(S.t>=TURNS){if(S.items[0].length+S.items[1].length)return this.final();return this.end()}S.t++;S.giver=giverAt(S.t,S.first);S.ph='give';S.box=null;this.out()}
}
class Bot{
  constructor(e,p,say){this.e=e;this.p=p;this.say=say;this.key=''}
  tick(){
    const S=this.e.S,k=S.t+S.ph+(S.fin?S.use+'-'+S.fin.turn+S.fin.over:''),R=Math.random,p=this.p;if(k==this.key)return;this.key=k;const go=(ms,f)=>setTimeout(()=>{if(this.key==k&&this.e.S==S)f()},ms),pick=a=>a[R()*a.length|0];
    if(S.ph=='final'&&!S.fin.over&&S.fin.turn==p)go((S.use?4300:5200)+R()*1500,()=>this.final());
    if(S.ph=='give'&&S.giver==p){const w=S.log.length?2600:7000;
      go(w+R()*1800,()=>{const i=R()*S.hand[p].length|0,g=isGood(S.hand[p][i]),lie=R()<.55,good=lie?!g:g,face=R()<.45?pick(['idle','sly']):pick(['happy','sweat','idle']);this.e.act(p,{k:'give',i,good,face,t:S.t})})}
    if(S.ph=='give'&&S.giver!=p&&R()<.4)go(S.log.length?2500:7000,()=>this.say(pick(['뭐 줄 거야?','빨리 줘!'])));
    if(S.ph=='take'&&S.giver==p&&R()<.7)go(1800,()=>this.say(S.box.good?pick(['진짜야!','믿어 봐!']):pick(['받지 마!','후회할걸?'])));
    if(S.ph=='take'&&S.giver!=p){
      if(R()<.6)go(1500,()=>this.say(pick(['진짜야?','수상한데…','흠…'])));const w=3600;
      go(w+R()*2400,()=>{const L=S.log.filter(l=>l.g!=p),tr=(L.filter(l=>!l.lie).length+1.2)/(L.length+2.4),q=S.box.good?tr:1-tr;this.e.act(p,{k:'take',yes:q+(R()-.5)*.5>.5,t:S.t})})}
  }
  final(){
    const S=this.e.S,p=this.p,M=S.pile[p],lo=M.reduce((m,c)=>!m||val(c)<val(m)?c:m,null),hi=M.filter(c=>!c.d).reduce((m,c)=>!m||val(c)>val(m)?c:m,null);
    for(const it of shuffle([...S.items[p]])){if(!this.e.can(p,it))continue;const c=it=='double'?hi:lo;if(!c||(it=='double'?val(c)<0:val(c)>(it=='swap'?2:0)))continue;return this.e.act(p,{k:'use',it,id2:c.id,t:S.t})}
    this.e.act(p,{k:'pass',t:S.t})
  }
  hear(){if(Math.random()<.5)setTimeout(()=>this.say(['흠…','글쎄~','정말?'][Math.random()*3|0]),900)}
}
if(typeof module!='undefined')module.exports={Engine,Bot,newState,val,ITEMS,TURNS};
