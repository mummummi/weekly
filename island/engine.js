/* 너랑 나랑 섬 — 규칙. 방을 만든 기기에서만 돌아가요. 0 = 방 만든 사람(몽이), 1 = 들어온 사람(소라) */
const NIGHTS=10, HATS=[20,50,90];
const stageOf=s=>s<15?0:s<30?1:s<45?2:s<60?3:s<78?4:5;
function newState(){
  const mid=['chest','fog','double','double'].sort(()=>Math.random()-.5),ev={10:'last'};
  [3,5,7,8].forEach((d,i)=>ev[d]=mid[i]);
  return{day:1,ph:'gather',size:22,crack:0,store:0,pocket:[0,0],total:[0,0],hats:[-1,-1],got:[null,null],pick:[null,null],prom:[0,0],give:[null,null],evs:ev,streak:0,log:[],res:null,rep:null,st:null,ack:[0,0],seq:0};
}
class Engine{
  constructor(S,emit){this.S=S;this.emit=emit;this.T=null}
  /* 상대에게 보낼 때는 무엇을 골랐는지 숨겨요 */
  view(){const v={...this.S,lock:this.S.pick.map(x=>x!=null)};if(this.S.ph=='choose')delete v.pick;return v}
  put(ph,ms,fn){const S=this.S;S.ph=ph;clearTimeout(this.T);this.auto=ms?{fn,ms}:null;if(ms)this.T=setTimeout(()=>this[fn](),ms);this.out()}
  out(){this.S.seq++;this.emit()}
  resume(){const S=this.S,m={reveal:'afterReveal',repres:'afterRepair',stormres:'nextDay',gather:'closeGather'}[S.ph];if(m)this.T=setTimeout(()=>this[m](),S.ph=='gather'?16000:3000);this.out()}
  start(){this.put('gather',19000,'closeGather')}
  closeGather(){const S=this.S;S.got=S.got.map(g=>g==null?4:g);this.put('choose')}
  act(p,a){
    const S=this.S,o=1-p;
    if(a.d&&(a.d!=S.day))return this.out();
    if(a.k=='got'&&S.ph=='gather'&&S.got[p]==null){S.got[p]=Math.max(0,Math.min(8,a.v|0));if(S.got[o]!=null)return this.put('choose');return this.out()}
    if(S.ph=='choose'){
      if(a.k=='prom'&&S.pick[p]==null&&S.evs[S.day]!='fog'){S.prom[p]=1;return this.out()}
      if(a.k=='pick'&&S.pick[p]==null&&(a.v=='s'||a.v=='k')){S.pick[p]=a.v;if(S.pick[o]!=null)return this.reveal();return this.out()}
    }
    this.out();
  }
  /* 둘 다 나누면 반씩, 한 명만 챙기면 그 사람이 전부, 둘 다 챙기면 아무도 못 가져요 */
  reveal(){
    const S=this.S,[a,b]=S.pick,ev=S.evs[S.day],pr=S.prom[0]&&S.prom[1],mul=ev=='chest'?3:ev=='double'?2:1,pot=(S.got[0]+S.got[1])*mul,r={add:[0,0],pot};
    const pocket=(p,n)=>{S.pocket[p]+=n;S.total[p]+=n;r.add[p]=n;const h=HATS.filter(x=>S.total[p]>=x).length-1;if(h>S.hats[p]){S.hats[p]=h;(r.hat??=[])[p]=h}};
    if(a=='s'&&b=='s'){r.t='both';pocket(0,Math.ceil(pot/2));pocket(1,Math.ceil(pot/2));S.size=Math.min(100,S.size+8)}
    else if(a=='k'&&b=='k'){r.t='none';S.lost=(S.lost||0)+pot}
    else{const k=a=='k'?0:1;r.t='one';r.by=k;pocket(k,pot)}
    r.broke=!!pr&&r.t!='both';r.kept=!!pr&&r.t=='both';S.res=r;
    S.log.push({p:[a,b],pr:!!pr,ev:ev||'',add:r.add});
    this.put('reveal',6600,'nextDay');
  }
  nextDay(){const S=this.S;if(S.day>=NIGHTS)return this.put('end');S.day++;S.got=[null,null];S.pick=[null,null];S.prom=[0,0];S.give=[null,null];S.res=S.rep=S.st=null;this.put('gather',19000,'closeGather')}
}
/* 컴퓨터 친구: 성격이 셋이고, 끝나야 알 수 있어요 */
const BOTS={
  echo:{n:'따라쟁이',d:'네가 어제 한 대로 거의 따라 했어요. 나누면 나누고, 챙기면 챙겼어요.',s:.92,k:.12},
  kind:{n:'믿음이',d:'웬만하면 믿고 나누지만, 가끔은 욕심도 나요. 네가 두 번 이어서 챙기면 마음을 닫아요.',s:.96,k:.7},
  shy:{n:'조심이',d:'처음엔 겁이 나서 챙겼지만, 네가 나눌수록 마음을 열었어요.',s:.0,k:.05}};
class Bot{
  constructor(eng,p,say){this.e=eng;this.p=p;this.say=say;this.type=Object.keys(BOTS)[Math.random()*3|0];this.key=''}
  mine(l){return l.p[this.p]}  you(l){return l.p[1-this.p]}
  want(){
    const S=this.e.S,L=S.log,last=L.at(-1),pr=S.prom[0]&&S.prom[1];let c;
    if(this.type=='shy'){const n=L.filter(l=>this.you(l)=='s').length;c=.3+n*.2-(last&&this.you(last)=='k'?.35:0)}
    else if(!last)c=.92;
    else if(this.type=='echo')c=this.you(last)=='s'?.93:.12;
    else c=L.length>1&&this.you(last)=='k'&&this.you(L.at(-2))=='k'?.25:.95;
    if(pr)c+=.25;if(S.evs[S.day]=='chest')c-=.1;if(S.evs[S.day]=='last')c-=.08;
    return Math.random()<c?'s':'k';
  }
  tick(){
    const S=this.e.S,k=S.day+S.ph;if(k==this.key)return;this.key=k;const go=(ms,f)=>setTimeout(()=>{if(S.day+S.ph==k)f()},ms),R=n=>Math.random()*n;
    if(S.ph=='gather')go(6500+R(2500),()=>this.e.act(this.p,{k:'got',v:5+R(4)|0}));
    if(S.ph=='choose'){
      const w=this.want();if(S.evs[S.day]!='fog'&&w=='s')go(1500+R(1500),()=>this.say(S.log.length&&this.you(S.log.at(-1))=='k'?'믿어도 될까?':'오늘 같이 나누자!'));
      const wait=()=>go(900,()=>{if(S.pick[1-this.p]!=null||this.w>14)this.e.act(this.p,{k:'pick',v:(S.prom[0]&&S.prom[1])||w=='s'?this.want()=='s'||w=='s'?'s':'k':'k'});else{this.w++;wait()}});this.w=0;go(2500,wait)}
  }
  hear(t){const S=this.e.S;if(t=='prom'){setTimeout(()=>{if(S.ph=='choose'&&S.prom[1-this.p]&&!S.prom[this.p]&&S.pick[this.p]==null){this.e.act(this.p,{k:'prom'});this.say('좋아, 약속!')}},900)}
    else if(Math.random()<.7)setTimeout(()=>this.say({'고마워!':'나도 고마워!','미안해.':'말해 줘서 고마워.','믿을게!':'응, 나도 믿을게!'}[t]||'좋아!'),900)}
}
if(typeof module!='undefined')module.exports={Engine,Bot,newState,BOTS,stageOf};
