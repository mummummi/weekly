/* 물감 대격돌 · 큰 화면 3D 판 */
import * as T from 'three';
import {GLTFLoader} from './three/GLTFLoader.js';
import {RoundedBoxGeometry} from './three/RoundedBoxGeometry.js';
import {mergeGeometries} from './three/BufferGeometryUtils.js';
import {RoomEnvironment} from './three/RoomEnvironment.js';
const COL=[new T.Color('#ffe8c2'),new T.Color('#1f74ff'),new T.Color('#ff7a14')],GOLD=[new T.Color('#ffd23a'),new T.Color('#0b4fd6'),new T.Color('#e65300')],TINT=[0xffffff,0x4b93ff,0xff9440];
const rr=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
export async function createBoard(cv,base='art/'){
  const ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
  const sc=new T.Scene();sc.background=new T.Color('#8fe0f5');sc.fog=new T.Fog('#8fe0f5',46,95);
  const pm=new T.PMREMGenerator(ren);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.42;
  const cam=new T.PerspectiveCamera(32,1.6,.5,200);
  sc.add(new T.HemisphereLight('#ffffff','#ffe2b8',.95));const sun=new T.DirectionalLight('#fff3dc',1.55);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
  const L=new GLTFLoader(),MD={};await Promise.all(['bA','bB','f0','f1','f2','f3','h0','h1','h2','h3','h4','h5','h6','h7','fortA','fortB','gift','crown','tree','cloud','crayon0','crayon1','crayon2','crayon3','crayon4','tube0','tube1'].map(n=>L.loadAsync(base+n+'.glb').then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const m=o.material;m.envMapIntensity=1;if(m.isMeshPhysicalMaterial){const k=new T.MeshStandardMaterial({color:m.color,roughness:Math.max(.16,m.roughness*.8),metalness:Math.min(.5,m.metalness),emissive:m.emissive,emissiveIntensity:m.emissiveIntensity*.4});o.material=k}}});MD[n]=g.scene}).catch(e=>console.warn(n,e))));
  const mk=(n,s,x,y,z,ry)=>{const o=(MD[n]||new T.Group()).clone();o.scale.setScalar(s||1);o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;return o};
  /* 몸·표정·모자를 한 덩어리로 합쳐 두고, 같은 모습끼리 나눠 써요 */
  const GEO={},hm=new T.MeshStandardMaterial({vertexColors:true,roughness:.24});
  function heroGeo(t,h,f){const k=t+'-'+h+'-'+f;if(GEO[k])return GEO[k];const L=[];for(const n of['b'+' AB'[t],'f'+f,'h'+h]){const m=MD[n];if(!m)continue;m.updateMatrixWorld(true);m.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.clone().applyMatrix4(o.matrixWorld);for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal')g.deleteAttribute(a);if(g.index)g=g.toNonIndexed();const c=o.material.color,N=g.attributes.position.count,b=new Float32Array(N*3);for(let i=0;i<N;i++){b[i*3]=c.r;b[i*3+1]=c.g;b[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(b,3));L.push(g)})}return GEO[k]=mergeGeometries(L)}
  function tag(nm,t){const c=document.createElement('canvas');c.width=256;c.height=72;const x=c.getContext('2d');x.font='40px Jua,sans-serif';const w=Math.min(236,x.measureText(nm).width+34);x.fillStyle=t===1?'#0b49b8':'#c24a00';x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.roundRect(128-w/2,8,w,54,27);x.fill();x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(nm,128,37,210);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;const m=new T.Sprite(new T.SpriteMaterial({map:q,depthTest:false,transparent:true,fog:false}));m.scale.set(2.5,.7,1);m.renderOrder=9;return m}
  let W=0,H=0,G=null,root=new T.Group(),tiles,an=[],boxes=new Map(),crowns=[],clouds=[],sky=[],heroes=new Map(),list=[],domes=new Map(),forts=[],shake=0,fogOn=0,gold=new Set(),time=0,mode='game';sc.add(root);
  const X=i=>i%W-(W-1)/2,Z=i=>(i/W|0)-(H-1)/2;
  const water=new T.Mesh(new T.CircleGeometry(90,48),new T.MeshStandardMaterial({color:'#22a9c9',roughness:.35}));water.rotation.x=-Math.PI/2;water.position.y=-2.1;water.receiveShadow=true;sc.add(water);
  // 물감 방울
  const PN=520,pg=new T.InstancedMesh(new T.SphereGeometry(.16,8,6),new T.MeshStandardMaterial({roughness:.2}),PN),ps=[];pg.frustumCulled=false;for(let i=0;i<PN;i++){ps.push({l:0});pg.setColorAt(i,COL[1])}sc.add(pg);let pi=0;const M=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),S=new T.Vector3(),E=new T.Euler();
  const rings=[];
  function spark(x,y,z,t,n,p,col){for(let k=0;k<n;k++){const a=ps[pi],i=pi;pi=(pi+1)%PN;const an=rr(0,6.28),v=rr(1.5,4)*(p||1);Object.assign(a,{x,y,z,vx:Math.cos(an)*v,vz:Math.sin(an)*v,vy:rr(3,7)*(p||1),l:rr(.6,1.1),s:rr(.5,1.4)*(p>1?1.4:1)});pg.setColorAt(i,col||COL[t]||COL[0])}pg.instanceColor.needsUpdate=true}
  function ring(x,z,t,r){const m=new T.Mesh(new T.RingGeometry(.82,1,48),new T.MeshBasicMaterial({color:TINT[t]||0xffffff,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.75,z);sc.add(m);rings.push({m,t:0,r})}
  const color=i=>gold.has(i)?GOLD[G[i]]:COL[G[i]];
  function setup(w,h,g){W=w;H=h;G=Uint8Array.from(g);gold=new Set();mode='game';sc.remove(root);root=new T.Group();sc.add(root);boxes.clear();crowns=[];clouds=[];heroes=new Map();domes.clear();forts=[];
    tiles=new T.InstancedMesh(new RoundedBoxGeometry(.95,.5,.95,3,.12),new T.MeshStandardMaterial({roughness:.28,metalness:0}),W*H);tiles.castShadow=true;tiles.receiveShadow=true;tiles.frustumCulled=false;an=[];
    for(let i=0;i<W*H;i++){an.push({t:9,c:G[i],y:rr(-.03,.03),d:0});tiles.setColorAt(i,color(i));put(i,0,0)}root.add(tiles);
    const slab=(ww,hh,y,t,c,r)=>{const m=new T.Mesh(new RoundedBoxGeometry(ww,t,hh,4,Math.min(t/2.01,r||.5)),new T.MeshStandardMaterial({color:c,roughness:.6}));m.position.y=y;m.receiveShadow=true;m.castShadow=true;root.add(m)};
    slab(W+1.1,H+1.1,-.42,.7,'#ffffff');slab(W+6.4,H+6.2,-1.0,1.0,'#5fc552');slab(W+7.6,H+7.4,-1.75,1.1,'#ffe0a0');
    [['fortA',-1],['fortB',1]].forEach(([n,s],k)=>{const f=mk(n,1.12,s*((W-1)/2-.5),.2,(H%2?-.5:-.5),0);f.position.z=((H/2|0)-.5)-(H-1)/2;root.add(f);forts.push(f);});
    const by=-.5,bz=-(H/2+1.9);for(let k=0,n=Math.floor(W/2.2);k<n;k++){const x=(k-(n-1)/2)*2.2;root.add(mk('crayon'+k%5,.62+((k*7)%3)*.09,x,by,bz-.2+(k%2)*.4,k))}
    for(const s of[-1,1]){for(let k=0;k<Math.floor(H/2.6);k++)root.add(mk('tree',1.0+((k*5)%3)*.16,s*(W/2+2.0+(k%2)*.5),by,-H/2+.6+k*2.6,k*2));root.add(mk(s<0?'tube0':'tube1',1.15,s*(W/2+.8),by,H/2+2.0,s<0?.25:Math.PI-.25))}
    sky.forEach(o=>sc.remove(o));sky=[];for(let k=0;k<7;k++){const o=mk('cloud',rr(1.2,2),rr(-34,34),rr(4,8),-H/2-rr(12,24));sc.add(o);sky.push(o)}
    const d=Math.max(W,H)*.75;sun.position.set(-W*.35,W*.9,H*.7);Object.assign(sun.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:W*2.4});sun.shadow.camera.updateProjectionMatrix();view();roster(list)}
  function roster(L){list=L||[];if(!tiles)return;const see=new Set(),n=list.length,z=n>30?.55:n>16?.68:n>8?.8:.92;for(const[id,nm,t,h,f]of list){see.add(id);const key=[nm,t,h,f].join();let u=heroes.get(id);if(u&&u.key===key){u.z=z;continue}
      const m=new T.Mesh(heroGeo(t,h,f),hm);m.castShadow=true;let px=0,pz=0;if(u){px=u.o.position.x;pz=u.o.position.z;root.remove(u.o);root.remove(u.g)}else{const s=t===1?-1:1;px=s*((W-1)/2-rr(0,2.2));pz=rr(-2,2)}
      if(u&&u.k!==t)px=-px;m.position.set(px,.3,pz);const g=tag(nm,t);root.add(m,g);heroes.set(id,{o:m,g,key,k:t,z,x:px,z0:pz,fx:0,fz:0,t:9,ph:rr(0,6),wt:rr(2,5),vis:3})}
    for(const[id,u]of heroes)if(!see.has(id)){root.remove(u.o);root.remove(u.g);heroes.delete(id)}}
  const hop=(h,i)=>{h.fx=h.o.position.x;h.fz=h.o.position.z;h.x=X(i)+rr(-.2,.2);h.z0=Z(i)+rr(-.1,.25);h.t=0;h.wt=rr(3,6);h.vis=3};
  let drops=[],hideTag=false;let pad={t:.16,b:.10};
  function view(){if(!W)return;const a=cam.aspect,tl=cl(1.42-a*.24,.98,1.24),dir=new T.Vector3(0,Math.sin(tl),Math.cos(tl)),P=[];for(const x of[-W/2-1.6,W/2+1.6])for(const z of[-H/2-2.4,H/2+1.6])P.push(new T.Vector3(x,z<0?1.3:0,z));let lo=8,hi=120;const c=new T.Vector3();
    for(let k=0;k<26;k++){const d=(lo+hi)/2;let best=null;for(let s=-8;s<=8;s+=.5){c.set(0,0,s);cam.position.copy(dir).multiplyScalar(d).add(c);cam.lookAt(c);cam.updateMatrixWorld();cam.updateProjectionMatrix();let x=0,t=-9,b=9;for(const p of P){const q=p.clone().project(cam);x=Math.max(x,Math.abs(q.x));t=Math.max(t,q.y);b=Math.min(b,q.y)}const o=Math.max(x-.985,t-(1-pad.t*2),(-1+pad.b*2)-b);if(!best||o<best.o)best={o,s}}
      if(best.o<=0){hi=d;view.s=best.s;view.d=d}else lo=d}
    c.set(0,0,view.s||0);cam.position.copy(dir).multiplyScalar(view.d||40).add(c);cam.lookAt(c);view.p=cam.position.clone();sc.fog.near=(view.d||40)*1.25;sc.fog.far=(view.d||40)*2.6}
  function size(w,h,pt,pb){if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;if(pt!=null)pad={t:pt,b:pb};cam.updateProjectionMatrix();view()}
  function put(i,y,r,s){E.set(r||0,0,0);Q.setFromEuler(E);M.compose(V.set(X(i),y+(G[i]?.09:0)+an[i].y,Z(i)),Q,S.setScalar(s||1));tiles.setMatrixAt(i,M)}
  const api={ren,setup,size,get W(){return W},get heroN(){return heroes.size},
    /* 새 상태를 받아 달라진 칸만 뒤집기 */
    apply(s){if(s.W!==W||s.H!==H||!tiles)setup(s.W,s.H,[...s.g].map(Number));const n=s.g,o=[];
      const au=new Set(s.au||[]);if(au.size!==gold.size){crowns.forEach(c=>root.remove(c));crowns=[];gold=au;const L=[...gold];for(const i of L){tiles.setColorAt(i,color(i));an[i].t=0;an[i].c=G[i];an[i].d=0}for(let k=4;k<L.length;k+=9){const c=mk('crown',1.5,X(L[k]),.6,Z(L[k]));root.add(c);crowns.push(c);ring(X(L[k]),Z(L[k]),0,3)}tiles.instanceColor.needsUpdate=true}
      for(let i=0;i<n.length;i++){const v=+n[i];if(v!==G[i])o.push(i)}
      const cx=o.length?o.reduce((a,i)=>a+X(i),0)/o.length:0,cz=o.length?o.reduce((a,i)=>a+Z(i),0)/o.length:0;
      const late=new Map();for(const f of s.fx||[]){if(f.k==='rocket')for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)late.set(f.i+a+b*W,.82);if(f.k==='rain')f.c.forEach((i,k)=>late.set(i,.62+k*.09))}
      for(const i of o){G[i]=+n[i];an[i].t=0;an[i].c=G[i];an[i].d=late.has(i)?late.get(i):o.length>6?Math.min(.7,Math.hypot(X(i)-cx,Z(i)-cz)*.05):Math.random()*.25;if(!fogOn&&G[i])setTimeout(()=>spark(X(i),.6,Z(i),G[i],o.length>40?3:6),an[i].d*1000+120)}
      for(const[id,i]of s.mv||[]){const h=heroes.get(id);if(h&&i<W*H)hop(h,i)}
      const D=new Set();for(const[t,i]of s.sh||[]){const k=t+'-'+i;D.add(k);if(!domes.has(k)){const m=new T.Mesh(new T.SphereGeometry(2.6,28,14,0,6.2832,0,Math.PI/2),new T.MeshStandardMaterial({color:t===1?'#69b2ff':'#ffb062',transparent:true,opacity:.34,roughness:.1,depthWrite:false,side:T.DoubleSide}));m.position.set(X(i),.3,Z(i));m.scale.setScalar(.01);root.add(m);domes.set(k,m)}}for(const[k,m]of domes)if(!D.has(k)){root.remove(m);domes.delete(k)}
      const b=new Set(s.b);for(const[i,m]of boxes)if(!b.has(i)){root.remove(m);boxes.delete(i);if(!fogOn)spark(X(i),1,Z(i),0,14,1.1,GOLD[0])}for(const i of b)if(!boxes.has(i)){const m=mk('gift',.92,X(i),7,Z(i),rr(-.3,.3));m.userData={v:0,w:rr(0,6)};root.add(m);boxes.set(i,m)}},
    boom(i,t,big){ring(X(i),Z(i),t,big?5:3);spark(X(i),.8,Z(i),t,big?70:30,big?1.8:1.3);shake=Math.max(shake,big?.9:.4)},
    line(i,t,d){for(let k=0;k<(d?H:W);k+=1){const j=d?k*W+i%W:(i/W|0)*W+k;setTimeout(()=>spark(X(j),.7,Z(j),t,5),Math.abs(k-(d?i/W|0:i%W))*28)}shake=Math.max(shake,.3)},
    roster,
    rocket(i,t){const m=new T.Mesh(new T.SphereGeometry(.55,16,12),new T.MeshStandardMaterial({color:COL[t],roughness:.15}));m.scale.y=1.7;m.position.set(X(i),14,Z(i));root.add(m);drops.push({m,i,t,v:0})},
    rain(c,t){c.forEach((i,k)=>setTimeout(()=>{const m=new T.Mesh(new T.SphereGeometry(.24,10,8),new T.MeshStandardMaterial({color:COL[t],roughness:.15}));m.scale.y=1.6;m.position.set(X(i),10+k,Z(i));root.add(m);drops.push({m,i,t,v:0,s:1})},k*70))},
    quick(g){for(let i=0;i<g.length;i++){const v=+g[i];if(v!==G[i]){G[i]=v;an[i].t=0;an[i].hop=1;an[i].d=0;an[i].cd=0}}},
    names(on){hideTag=!on},
    fog(on){fogOn=on?1:0;if(on&&!clouds.length){const nx=Math.ceil(W/2.6),nz=Math.ceil(H/2.3);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const o=mk('cloud',1.8,(a-(nx-1)/2)*2.7+rr(-.3,.3),14+rr(0,8),(b-(nz-1)/2)*2.4+rr(-.3,.3),rr(-.4,.4));o.traverse(m=>{if(m.isMesh)m.castShadow=false});o.userData={y:2.1+rr(-.2,.3),w:rr(0,6),v:0};root.add(o);clouds.push(o)}}
      if(!on)clouds.forEach(o=>o.userData.go=rr(9,16)*(o.position.x<0?-1:1))},
    /* 결과 세기: 0~1 진행도에 따라 칸이 하나씩 통통 */
    count(i){an[i].t=0;an[i].c=G[i];an[i].d=0;an[i].hop=1},
    cells(){return Array.from(G)},gold(){return gold},
    party(t){mode='party';heroes.forEach(h=>{h.win=!t||h.k===t;h.vis=9e9});for(let k=0;k<9;k++)setTimeout(()=>{for(let q=0;q<2;q++)spark(rr(-W/2,W/2),3,rr(-H/2,H/2),t||1+q%2,26,1.7,Math.random()<.4?GOLD[0]:null)},k*420)},
    frame(dt){dt=Math.min(.05,dt);time+=dt;if(!tiles)return;let ch=0,cc=0;
      for(let i=0;i<an.length;i++){const a=an[i];if(a.t>=1)continue;if(a.d>0){a.d-=dt;continue}a.t=Math.min(1,a.t+dt*(a.hop?3.2:2.1));const e=a.t;if(!a.cd&&(e>.5||a.hop)){a.cd=1;tiles.setColorAt(i,color(i));cc=1}put(i,Math.sin(e*Math.PI)*(a.hop?.75:1.0),a.hop?0:Math.PI*(1-Math.pow(1-e,2.4)),1+Math.sin(e*Math.PI)*.12);ch=1;if(e>=1){a.t=9;a.cd=0;a.hop=0;put(i,0,0)}}
      if(ch)tiles.instanceMatrix.needsUpdate=true;if(cc)tiles.instanceColor.needsUpdate=true;
      for(const[i,m]of boxes){const u=m.userData;if(m.position.y>.34||u.v){u.v-=22*dt;m.position.y+=u.v*dt;if(m.position.y<.34){m.position.y=.34;u.v=Math.abs(u.v)>2?-u.v*.38:0}}else{const q=Math.sin(time*3+u.w);m.rotation.z=q>.8?Math.sin(time*40)*.06:0;m.scale.setScalar(.92+Math.sin(time*4+u.w)*.03)}}
      crowns.forEach(c=>{c.rotation.y+=dt*1.4;c.position.y=.75+Math.sin(time*2.4)*.16});
      forts.forEach((f,k)=>f.scale.setScalar(1.12+Math.sin(time*2+k)*.012));
      heroes.forEach(h=>{const p=h.o.position,z=h.z;if(h.t<1){h.t=Math.min(1,h.t+dt*2.1);const e=h.t;p.x=h.fx+(h.x-h.fx)*e;p.z=h.fz+(h.z0-h.fz)*e;p.y=.3+Math.sin(e*Math.PI)*1.9;const q=e>.88?1-(e-.88)*2.2:1;h.o.scale.set(z*(2-q),z*q,z*(2-q));h.o.rotation.y=cl(Math.atan2(h.x-h.fx,h.z0-h.fz),-1,1)*.6}
        else{h.o.scale.setScalar(z);p.y=.3+(mode==='party'&&h.win?Math.abs(Math.sin(time*6+h.ph))*1.5:Math.abs(Math.sin(time*3+h.ph))*.1);h.o.rotation.y=Math.sin(time*1.4+h.ph)*.3;if((h.wt-=dt)<0&&mode==='game'){h.wt=rr(2,4);const cx=Math.round(p.x+(W-1)/2),cy=Math.round(p.z+(H-1)/2),c=G[cy*W+cx];if(c!==h.k){let b=null;for(let i=0;i<G.length;i++)if(G[i]===h.k){const d=Math.hypot(X(i)-p.x,Z(i)-p.z)+Math.random()*2;if(!b||d<b.d)b={d,i}}if(b){const v=h.vis;hop(h,b.i);h.vis=v}}}}
        h.vis-=dt;h.g.visible=!fogOn&&!hideTag&&(heroes.size<=24||h.vis>0);h.g.position.set(p.x,p.y+z*2.75,p.z)});
      for(const m of domes.values()){m.scale.setScalar(m.scale.x+(1+Math.sin(time*5)*.02-m.scale.x)*Math.min(1,dt*8))}
      for(let k=drops.length;k--;){const d=drops[k];d.v+=38*dt;d.m.position.y-=d.v*dt;if(d.m.position.y<.6){root.remove(d.m);d.m.geometry.dispose();drops.splice(k,1);if(d.s)spark(X(d.i),.7,Z(d.i),d.t,8,1);else{ring(X(d.i),Z(d.i),d.t,4);spark(X(d.i),.8,Z(d.i),d.t,55,1.6);shake=Math.max(shake,.7)}}}
      clouds=clouds.filter(o=>{const u=o.userData;if(u.go){o.position.x+=u.go*dt;o.position.y+=dt*6;o.scale.multiplyScalar(1-dt*.6);if(Math.abs(o.position.x)>W){root.remove(o);return false}}else o.position.y+=(u.y+Math.sin(time*1.2+u.w)*.15-o.position.y)*Math.min(1,dt*2.6);return true});
      sky.forEach((o,k)=>{o.position.x+=dt*(.3+k*.05);if(o.position.x>42)o.position.x=-42});
      for(let i=0;i<PN;i++){const p=ps[i];if(p.l>0){p.l-=dt;p.vy-=17*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.45&&p.vy<0){p.vy*=-.3;p.vx*=.5;p.vz*=.5;p.y=.45}M.compose(V.set(p.x,p.y,p.z),Q.identity(),S.setScalar(Math.max(0,Math.min(1,p.l*2.5))*p.s))}else M.makeScale(0,0,0);pg.setMatrixAt(i,M)}pg.instanceMatrix.needsUpdate=true;
      for(let k=rings.length;k--;){const r=rings[k];r.t+=dt*1.7;if(r.t>=1){sc.remove(r.m);r.m.geometry.dispose();r.m.material.dispose();rings.splice(k,1);continue}r.m.scale.setScalar(.3+r.r*(1-Math.pow(1-r.t,3)));r.m.material.opacity=1-r.t}
      if(view.p){cam.position.copy(view.p);if(shake>0){shake=Math.max(0,shake-dt*1.6);const k=shake*shake*.9;cam.position.x+=rr(-k,k);cam.position.y+=rr(-k,k)}}
      ren.render(sc,cam)},
    quality(q){ren.setPixelRatio(Math.min(devicePixelRatio||1,q===2?2:q===1?1.25:.8));ren.shadowMap.enabled=q>0;sun.castShadow=q>0}
  };
  api.quality(1);return api}
