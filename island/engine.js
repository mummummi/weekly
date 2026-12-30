/* 너랑 나랑 섬 — 규칙. 방을 만든 기기에서만 돌아가요. 0 = 방 만든 사람(몽이), 1 = 들어온 사람(소라) */
const NIGHTS=10, NEED={4:26,8:34}, HATS=[20,50,90];
const EVS={chest:'보물 상자',storm:'태풍',fog:'안개',guest:'손님 배',star:'별똥별',last:'마지막 밤'};
const stageOf=s=>s<15?0:s<30?1:s<45?2:s<60?3:s<78?4:5;
function newState(){
  const mid=['chest','fog','guest','star','chest'].sort(()=>Math.random()-.5),ev={4:'storm',8:'storm',10:'last'};
  [3,5,6,7,9].forEach((d,i)=>ev[d]=mid[i]);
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
    if(a.k=='sorry'&&S.ph=='sorry'&&S.rep.by==p){if(!a.v){S.rep.r='skip';return this.put('repres',3200,'afterRepair')}const c=Math.min(5,S.pocket[p]);S.pocket[p]-=c;S.rep.cost=c;return this.put('forg')}
    if(a.k=='forg'&&S.ph=='forg'&&S.rep.by==o){
      if(a.v){S.rep.r='ok';S.crack=Math.max(0,S.crack-S.rep.n);S.size=Math.min(100,S.size+4);S.log.at(-1).fix=1}
      else{S.rep.r='wait';S.pend=S.rep.n;S.log.at(-1).fix=2}
      return this.put('repres',3600,'afterRepair')}
    if(a.k=='give'&&S.ph=='give'&&S.give[p]==null){S.give[p]=a.v?1:0;if(S.give[o]!=null)return this.stormEnd();return this.out()}
    this.out();
  }
  reveal(){
    const S=this.S,[a,b]=S.pick,ev=S.evs[S.day],pr=S.prom[0]&&S.prom[1],r={d0:S.size,add:[0,0],heal:0},pot=(S.got[0]+S.got[1]),mul=ev=='chest'?3:1;
    const pocket=(p,n)=>{S.pocket[p]+=n;S.total[p]+=n;r.add[p]=n;const h=HATS.filter(x=>S.total[p]>=x).length-1;if(h>S.hats[p]){S.hats[p]=h;(r.hat??=[])[p]=h}};
    if(a=='s'&&b=='s'){
      r.t='both';S.streak++;S.store+=pot;pocket(0,Math.ceil(pot*mul/2));pocket(1,Math.ceil(pot*mul/2));
      let g=8+Math.min(2,S.streak-1)+(pr?2:0)+(ev=='chest'?6:0)+(ev=='guest'?7:0)-S.crack*2;S.size+=Math.max(3,g);
      if(S.pend){r.heal=S.pend;S.crack=Math.max(0,S.crack-S.pend);S.pend=0;r.late=1}
      else if(S.crack&&(ev=='star'||S.streak%3==0)){r.heal=1;S.crack--}
    }else if(a=='k'&&b=='k'){r.t='none';S.streak=0;S.size-=12;S.crack+=1+(pr?1:0);}
    else{const k=a=='k'?0:1;r.t='one';r.by=k;S.streak=0;S.size-=5;const n=pr?2:1;S.crack+=n;r.n=n;pocket(k,pot*mul)}
    r.broke=!!pr&&r.t!='both';r.kept=!!pr&&r.t=='both';
    S.crack=Math.min(3,S.crack);S.size=Math.max(4,Math.min(100,S.size));S.res=r;
    S.log.push({p:[a,b],pr:!!pr,ev:ev||'',size:S.size});
    this.put('reveal',6800,'afterReveal');
  }
  afterReveal(){const S=this.S;if(S.res.t=='one'){S.rep={by:S.res.by,n:S.res.n,r:''};this.put('sorry')}else this.afterRepair()}
  afterRepair(){
    const S=this.S,n=NEED[S.day];if(!n)return this.nextDay();
    if(S.store>=n){S.st={ok:1,need:n,gave:[0,0]};S.store-=n;S.size=Math.min(100,S.size+4);return this.put('stormres',5200,'nextDay')}
    S.give=S.pocket.map(x=>x>0?null:0);S.st={need:n,lack:n-S.store};
    if(S.give[0]!=null&&S.give[1]!=null)return this.stormEnd();this.put('give');
  }
  stormEnd(){
    const S=this.S,n=S.st.need;let lack=n-S.store;const gave=[0,0],w=[0,1].filter(p=>S.give[p]);
    for(let i=0;lack>0&&i<200;i++){const p=w[i%w.length];if(p==null||w.every(q=>S.pocket[q]<=0))break;if(S.pocket[p]>0){S.pocket[p]--;gave[p]++;lack--}}
    const ok=lack<=0;S.st={ok:ok?1:0,need:n,gave};S.store=0;S.size=Math.max(4,Math.min(100,S.size+(ok?6:-12)));if(ok&&(gave[0]||gave[1]))S.log.at(-1).help=gave.map(x=>x>0);
    this.put('stormres',5200,'nextDay');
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
    else if(this.type=='echo')c=this.you(last)=='s'||last.fix==1?.93:.12;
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
    if(S.ph=='sorry'&&S.rep.by==this.p)go(2600,()=>{const v=this.type!='echo'||Math.random()<.6;this.say(v?'미안해, 욕심이 났어.':'음… 나도 필요했어.');this.e.act(this.p,{k:'sorry',v})});
    if(S.ph=='forg'&&S.rep.by!=this.p)go(2200,()=>{const v=S.log.filter(l=>this.you(l)=='k').length<4;this.say(v?'괜찮아, 다시 해 보자!':'아직은 조금 속상해.');this.e.act(this.p,{k:'forg',v})});
    if(S.ph=='give'&&S.give[this.p]==null)go(2000+R(1200),()=>this.e.act(this.p,{k:'give',v:1}));
  }
  hear(t){const S=this.e.S;if(t=='prom'){setTimeout(()=>{if(S.ph=='choose'&&S.prom[1-this.p]&&!S.prom[this.p]&&S.pick[this.p]==null){this.e.act(this.p,{k:'prom'});this.say('좋아, 약속!')}},900)}
    else if(Math.random()<.7)setTimeout(()=>this.say({'고마워!':'나도 고마워!','미안해.':'말해 줘서 고마워.','믿을게!':'응, 나도 믿을게!'}[t]||'좋아!'),900)}
}
if(typeof module!='undefined')module.exports={Engine,Bot,newState,BOTS,stageOf,NEED};
