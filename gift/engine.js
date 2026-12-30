/* 수상한 선물 — 규칙. 방을 만든 기기에서만 돌아가요.
   카드 c = {v: 그림과 기본 점수(1~10, −1~−10), d: 두 배면 1} */
const NUMS=[1,2,3,4,5,6,7,8,9,10],DECK=[...NUMS,...NUMS.map(n=>-n)],TURNS=12,HAND=3,ITEMS=['double','trash','flip','peek','shield'],GIFT_AT=[5,9];
const val=c=>c.v*(c.d?2:1);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},pack=()=>shuffle([...DECK,...DECK].map(v=>({v})));
const newState=()=>({ver:2,t:1,giver:Math.random()*2|0,ph:'give',deck:pack(),hand:[[],[]],items:[0,1].map(()=>shuffle([...ITEMS]).slice(0,2)),sh:[0,0],peek:0,use:0,note:null,got:null,score:[0,0],box:null,log:[],ack:[0,0],seq:0});
class Engine{
  constructor(S,emit){this.S=S;this.emit=emit;S.deck||=pack();S.hand=S.hand.map(h=>Array.isArray(h)?h:[]);this.draw(0);this.draw(1)}
  draw(p){const S=this.S;while(S.hand[p].length<HAND&&S.deck.length)S.hand[p].push(S.deck.pop())}
  /* 상대의 손과 뽑을 카드, 열기 전 상자 속은 보내지 않아요. 돋보기를 쓴 사람에게만 좋고 나쁨을 알려요 */
  view(p){const S=this.S,v=JSON.parse(JSON.stringify(S));v.left=v.deck.length;delete v.deck;v.hand[1-p]=0;if(v.note&&v.note.p!=p)delete v.note.i;
    if(v.ph=='take'&&v.giver!=p){delete v.box.c;if(S.peek)v.box.see=val(S.box.c)>0?1:-1}return v}
  out(){this.S.seq++;this.emit()}
  start(){this.out()}
  resume(){if(this.S.ph=='open')this.T=setTimeout(()=>this.next(),3000);this.out()}
  can(p,it){const S=this.S;return it=='peek'?S.ph=='take'&&S.giver!=p&&!S.peek:it=='shield'?!S.sh[p]&&((S.ph=='give'&&S.giver==p)||(S.ph=='take'&&S.giver!=p)):S.ph=='give'&&S.giver==p}
  act(p,a){
    const S=this.S;if(a.t!=S.t)return this.out();
    if(a.k=='item'){
      const at=S.items[p].indexOf(a.it),c=S.hand[p][a.i];if(at<0||!this.can(p,a.it))return this.out();
      if(['double','trash','flip'].includes(a.it)&&!c||a.it=='double'&&c.d)return this.out();
      if(a.it=='double')c.d=1;if(a.it=='flip')c.v=-c.v;if(a.it=='trash'){if(!S.deck.length)return this.out();S.hand[p][a.i]=S.deck.pop()}
      if(a.it=='peek')S.peek=1;if(a.it=='shield')S.sh[p]=1;
      S.items[p].splice(at,1);S.use++;S.note={p,it:a.it,i:a.i}}
    else if(a.k=='give'&&S.ph=='give'&&p==S.giver&&S.hand[p][a.i]){const[c]=S.hand[p].splice(a.i,1);this.draw(p);S.box={c,good:!!a.good,face:['idle','happy','sly','sweat'].includes(a.face)?a.face:'idle'};S.ph='take'}
    else if(a.k=='take'&&S.ph=='take'&&p!=S.giver){
      const b=S.box,to=a.yes?p:S.giver,x=val(b.c);b.yes=!!a.yes;b.to=to;b.lie=(x>0)!=b.good;b.sh=!!S.sh[to]&&x<0;b.pt=b.sh?0:x;S.score[to]+=b.pt;S.log.push({g:S.giver,...b});S.ph='open';clearTimeout(this.T);this.T=setTimeout(()=>this.next(),7400)}
    this.out();
  }
  next(){const S=this.S;if(S.t>=TURNS)S.ph='end';else{S.t++;S.giver=1-S.giver;S.ph='give';S.box=null;S.sh=[0,0];S.peek=0;S.got=null;
    if(GIFT_AT.includes(S.t))S.got=[0,1].map(p=>{const n=ITEMS.filter(i=>!S.items[p].includes(i)),i=(n.length?n:ITEMS)[Math.random()*(n.length||ITEMS.length)|0];S.items[p].push(i);return i})}this.out()}
}
class Bot{
  constructor(e,p,say){this.e=e;this.p=p;this.say=say;this.key=''}
  item(it,i){if(this.e.S.items[this.p].includes(it)&&this.e.can(this.p,it)){this.e.act(this.p,{k:'item',it,i,t:this.e.S.t});return 1}return 0}
  tick(){
    const S=this.e.S,k=S.t+S.ph,R=Math.random,p=this.p;if(k==this.key)return;this.key=k;const go=(ms,f)=>setTimeout(()=>{if(S.t+S.ph==k&&this.e.S==S)f()},ms),pick=a=>a[R()*a.length|0];
    if(S.ph=='give'&&S.giver==p){let w=S.log.length?2600:7000;
      if(R()<.4)go(w-700,()=>{const H=S.hand[p],lo=H.reduce((m,c,i)=>val(c)<val(H[m])?i:m,0),hi=H.reduce((m,c,i)=>val(c)>val(H[m])?i:m,0),it=pick(S.items[p]);if(it=='double')this.item(it,R()<.5?lo:hi);if(it=='trash')this.item(it,R()*3|0);if(it=='flip')this.item(it,R()<.6?lo:hi);if(it=='shield')this.item(it)}),w+=2300;
      go(w+R()*1800,()=>{const i=R()*S.hand[p].length|0,x=val(S.hand[p][i]),lie=R()<.55,good=lie?x<0:x>0,face=R()<.45?pick(['idle','sly']):pick(['happy','sweat','idle']);this.e.act(p,{k:'give',i,good,face,t:S.t})})}
    if(S.ph=='give'&&S.giver!=p&&R()<.4)go(S.log.length?2500:7000,()=>this.say(pick(['뭐 줄 거야?','빨리 줘!'])));
    if(S.ph=='take'&&S.giver==p&&R()<.7)go(1800,()=>this.say(S.box.good?pick(['진짜야!','믿어 봐!']):pick(['받지 마!','후회할걸?'])));
    if(S.ph=='take'&&S.giver!=p){
      if(R()<.6)go(1500,()=>this.say(pick(['진짜야?','수상한데…','흠…'])));let w=3600;
      if(R()<.4){w+=2200;go(2900,()=>this.item('peek')||this.item('shield'))}
      go(w+R()*2400,()=>{const L=S.log.filter(l=>l.g!=p),tr=(L.filter(l=>!l.lie).length+1.2)/(L.length+2.4),q=S.box.good?tr:1-tr;this.e.act(p,{k:'take',yes:S.peek?val(S.box.c)>0:S.sh[p]?true:q+(R()-.5)*.5>.5,t:S.t})})}
  }
  hear(){if(Math.random()<.5)setTimeout(()=>this.say(['흠…','글쎄~','정말?'][Math.random()*3|0]),900)}
}
if(typeof module!='undefined')module.exports={Engine,Bot,newState,val,ITEMS};
