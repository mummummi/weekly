/* 물감 대격돌 · 실시간 연결
   큰 화면(host) → 모두: pw-코드-dn / 학생 → 큰 화면: pw-코드-up / 상대 반 선생님에게만: pw-코드-t2
   학생은 자기에게 필요한 소식만 받아서 무료 요금제로도 넉넉해요. */
(function(){'use strict';
const clean=(k,v)=>typeof v==='string'?v.replace(/[<>"&]/g,''):v; // 다른 기기에서 온 글자는 화면 코드로 쓰이지 않게 걸러요
const C=window.PW_NET||null; // {url,key} 는 js/net-config.js
class Sock{
  constructor(join,onmsg,onst){this.j=join;this.f=onmsg;this.s=onst||(()=>{});this.n=1;this.q=[];this.tr=0;this.open()}
  open(){if(this.dead)return;const u=C.url.replace(/^http/,'ws')+'/realtime/v1/websocket?apikey='+encodeURIComponent(C.key)+'&vsn=1.0.0';let w;try{w=this.w=new WebSocket(u)}catch(e){return this.again()}
    this.ok=0;w.onopen=()=>{this.beat=Date.now();for(const t of this.j)this.raw({topic:'realtime:'+t,event:'phx_join',payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}},ref:String(this.n++)});clearInterval(this.hb);this.hb=setInterval(()=>{if(Date.now()-this.beat>50000){try{w.close()}catch(e){}return}this.raw({topic:'phoenix',event:'heartbeat',payload:{},ref:String(this.n++)})},20000)};
    w.onmessage=e=>{let m;try{m=JSON.parse(e.data,clean)}catch(x){return}this.beat=Date.now();if(m.event==='phx_reply'&&m.topic!=='phoenix'){if(m.payload&&m.payload.status==='ok'){if(++this.ok===this.j.length){this.tr=0;this.s('on')}}else if(m.payload&&m.payload.status==='error'){try{w.close()}catch(x){}}}else if(m.event==='broadcast'&&m.payload&&m.payload.payload)this.f(m.payload.payload);else if(m.event==='phx_error'||m.event==='phx_close'){try{w.close()}catch(x){}}};
    w.onclose=()=>{if(this.w!==w)return;clearInterval(this.hb);this.s('off');this.again()};w.onerror=()=>{try{w.close()}catch(e){}}}
  again(){if(this.dead)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.open(),Math.min(8000,600*Math.pow(1.7,this.tr++))+Math.random()*500)}
  raw(o){if(this.w&&this.w.readyState===1)this.w.send(JSON.stringify(o))}
  cast(t,p){this.raw({topic:'realtime:'+t,event:'broadcast',payload:{type:'broadcast',event:'m',payload:p},ref:String(this.n++)})}
  close(){this.dead=1;clearInterval(this.hb);clearTimeout(this.rt);try{this.w.close()}catch(e){}}
}
window.PWNet={ready:!!C,
  host(code,on,st,two){const s=new Sock(['pw-'+code+'-up','pw-'+code+'-dn'].concat(two?['pw-'+code+'-t2']:[]),on,st);return{side:p=>two&&s.cast('pw-'+code+'-t2',p),send:p=>s.cast('pw-'+code+'-dn',p),close:()=>s.close()}},
  guest(code,on,st,two){const s=new Sock(['pw-'+code+'-dn'].concat(two?['pw-'+code+'-t2']:[]),on,st);let tail=Promise.resolve();
    const post=(p,k)=>fetch(C.url+'/realtime/v1/api/broadcast',{method:'POST',headers:{'Content-Type':'application/json',apikey:C.key},body:JSON.stringify({messages:[{topic:'pw-'+code+'-up',event:'m',payload:p,private:false}]})}).then(r=>{if(!r.ok&&k<3)throw 0}).catch(()=>k<3?new Promise(r=>setTimeout(r,500*(k+1))).then(()=>post(p,k+1)):0);
    return{send:p=>{tail=tail.then(()=>post(p,0))},close:()=>s.close()}},
  /* 혼자 체험하기: 큰 화면 안에 학생 화면을 넣어 창끼리 주고받아요 */
  demoHost(frame,on){const h=e=>{if(e.source===frame.contentWindow&&e.data&&e.data.pw)on(e.data.pw)};addEventListener('message',h);return{send:p=>{try{frame.contentWindow.postMessage({pw:p},'*')}catch(e){}},close:()=>removeEventListener('message',h)}},
  demoGuest(on,st){addEventListener('message',e=>{if(e.source===parent&&e.data&&e.data.pw)on(e.data.pw)});setTimeout(()=>st('on'),0);return{send:p=>parent.postMessage({pw:p},'*'),close(){}}}
};
})();
