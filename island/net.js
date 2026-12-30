/* 두 기기 연결. wire: 실시간 서버 / duo: 한 화면에 두 창을 띄운 체험 */
const SB='uvikvcarmmgwfpozyiuc.supabase.co',KEY='sb_publishable_tDX54KOnJmTtVW1HaURZEA_5om8ZP8x';
class Wire{
  constructor(code,on,url){this.on=on;this.topic='realtime:isle-'+code;this.url=url||`wss://${SB}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`;this.n=0;this.dead=0;this.q=[];this.open()}
  open(){
    const w=this.w=new WebSocket(this.url);this.ok=0;
    w.onopen=()=>{this.seen=Date.now();this.raw('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''},private:false}});this.hb=setInterval(()=>w.readyState==1&&w.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:''+ ++this.n})),8000);this.wd=setInterval(()=>{if(Date.now()-this.seen>22000)this.w===w&&(w.onclose(),w.onclose=null,w.close())},4000)};
    w.onmessage=e=>{this.seen=Date.now();const m=JSON.parse(e.data);if(m.topic!=this.topic)return;
      if(m.event=='phx_reply'&&!this.ok&&m.payload.status=='ok'){this.ok=1;this.q.splice(0).forEach(x=>this.send(x));this.up?.()}
      if(m.event=='broadcast'&&m.payload.event=='m')this.on(m.payload.payload);
      if(m.event=='phx_error'||m.event=='phx_close')w.close()};
    w.onclose=()=>{clearInterval(this.hb);clearInterval(this.wd);this.ok=0;if(!this.dead)setTimeout(()=>this.dead||this.open(),1500)};
  }
  raw(event,payload){if(this.w.readyState==1)this.w.send(JSON.stringify({topic:this.topic,event,payload,ref:''+ ++this.n,join_ref:'1'}))}
  send(m){if(!this.ok){if(this.q.length<20)this.q.push(m);return}this.raw('broadcast',{type:'broadcast',event:'m',payload:m})}
  close(){this.dead=1;this.w.close()}
}
class Duo{
  constructor(on){this.h=e=>{if(e.source==parent&&e.data?.isle)on(e.data.isle)};addEventListener('message',this.h)}
  send(m){parent.postMessage({isle:m},'*')}
  close(){removeEventListener('message',this.h)}
}
