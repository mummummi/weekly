/* 수상한 선물 — 규칙. 방을 만든 기기에서만 돌아가요. */
const DECK=[5,3,2,1,-1,-2,-3,-5],TURNS=12;
/* 여덟 가지 카드가 세 장씩, 모두 24장을 섞어요. 손에는 늘 3장, 한 장을 건네면 한 장을 새로 뽑아요 */
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},HAND=3;
const newState=()=>({t:1,giver:Math.random()*2|0,ph:'give',deck:shuffle([...DECK,...DECK,...DECK]),hand:[[],[]],score:[0,0],box:null,log:[],ack:[0,0],seq:0});
class Engine{
  constructor(S,emit){this.S=S;this.emit=emit;if(!S.deck)S.deck=shuffle([...DECK,...DECK,...DECK]);S.hand=S.hand.map(h=>Array.isArray(h)?h:[]);this.draw(0);this.draw(1)}
  draw(p){const S=this.S;while(S.hand[p].length<HAND&&S.deck.length)S.hand[p].push(S.deck.pop())}
  /* 상대의 손과 뽑을 카드, 열기 전 상자 속은 보내지 않아요 */
  view(p){const v=JSON.parse(JSON.stringify(this.S));v.left=v.deck.length;delete v.deck;v.hand[1-p]=0;if(v.ph=='take'&&v.giver!=p)delete v.box.v;return v}
  out(){this.S.seq++;this.emit()}
  start(){this.out()}
  resume(){if(this.S.ph=='open')this.T=setTimeout(()=>this.next(),3000);this.out()}
  act(p,a){
    const S=this.S;if(a.t!=S.t)return this.out();
    if(a.k=='give'&&S.ph=='give'&&p==S.giver&&S.hand[p].includes(a.v)){S.hand[p].splice(S.hand[p].indexOf(a.v),1);this.draw(p);S.box={v:a.v,good:!!a.good,face:['idle','happy','sly','sweat'].includes(a.face)?a.face:'idle'};S.ph='take'}
    else if(a.k=='take'&&S.ph=='take'&&p!=S.giver){
      const b=S.box,to=a.yes?p:S.giver;b.yes=!!a.yes;b.to=to;b.lie=(b.v>0)!=b.good;S.score[to]+=b.v;S.log.push({g:S.giver,...b});S.ph='open';clearTimeout(this.T);this.T=setTimeout(()=>this.next(),7200)}
    this.out();
  }
  next(){const S=this.S;if(S.t>=TURNS)S.ph='end';else{S.t++;S.giver=1-S.giver;S.ph='give';S.box=null}this.out()}
}
class Bot{
  constructor(e,p,say){this.e=e;this.p=p;this.say=say;this.key=''}
  tick(){
    const S=this.e.S,k=S.t+S.ph,R=Math.random;if(k==this.key)return;this.key=k;const go=(ms,f)=>setTimeout(()=>{if(S.t+S.ph==k&&this.e.S==S)f()},ms),pick=a=>a[R()*a.length|0];
    if(S.ph=='give'&&S.giver==this.p)go((S.log.length?2600:7000)+R()*1800,()=>{const v=pick(S.hand[this.p]),lie=R()<.55,good=lie?v<0:v>0,face=R()<.45?pick(['idle','sly']):pick(['happy','sweat','idle']);this.e.act(this.p,{k:'give',v,good,face,t:S.t})});
    if(S.ph=='give'&&S.giver!=this.p&&R()<.4)go(S.log.length?2500:7000,()=>this.say(pick(['뭐 줄 거야?','빨리 줘!'])));
    if(S.ph=='take'&&S.giver==this.p&&R()<.7)go(1800,()=>this.say(S.box.good?pick(['진짜야!','믿어 봐!']):pick(['받지 마!','후회할걸?'])));
    if(S.ph=='take'&&S.giver!=this.p){
      if(R()<.6)go(1500,()=>this.say(pick(['진짜야?','수상한데…','흠…'])));
      go(3600+R()*2400,()=>{const L=S.log.filter(l=>l.g!=this.p),tr=(L.filter(l=>!l.lie).length+1.2)/(L.length+2.4),pg=.5,a=S.box.good?tr*pg:(1-tr)*pg,b=S.box.good?(1-tr)*(1-pg):tr*(1-pg),q=a/(a+b||1);this.e.act(this.p,{k:'take',yes:q+(R()-.5)*.5>.5,t:S.t})})}
  }
  hear(){if(Math.random()<.5)setTimeout(()=>this.say(['흠…','글쎄~','정말?'][Math.random()*3|0]),900)}
}
if(typeof module!='undefined')module.exports={Engine,Bot,newState};
