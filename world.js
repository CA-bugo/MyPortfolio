/* Original procedural racing circuit. Bundled Three.js; no external assets. */
(()=>{
'use strict';
const S=window.portfolioWorld,$=s=>document.querySelector(s),T=window.THREE;
function fail(){ $('#loading')?.remove();$('.intro p').textContent='3D is unavailable. Open the simple portfolio to view all content.';$('#ridenow').onclick=()=>location.href='simple.html';}
if(!T){fail();return;}let renderer;
try{renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:true});}catch{fail();return;}
renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new T.Scene();scene.background=new T.Color('#b5cee0');scene.fog=new T.Fog('#b5cee0',130,260);
const camera=new T.PerspectiveCamera(52,innerWidth/innerHeight,.1,350);
scene.add(new T.HemisphereLight('#ecf5ff','#58624b',2.2));const sun=new T.DirectionalLight('#fff0d7',2.8);sun.position.set(-45,65,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-95,right:95,top:85,bottom:-85,near:1,far:180});sun.shadow.bias=-.0007;scene.add(sun);
const materials={};function mat(c){return materials[c]||(materials[c]=new T.MeshStandardMaterial({color:c,roughness:.65}));}
function mesh(g,c,parent=scene){const m=new T.Mesh(g,typeof c==='string'?mat(c):c);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(x,y,z,w,h,d,c,parent=scene){const m=mesh(new T.BoxGeometry(w,h,d),c,parent);m.position.set(x,y,z);return m;}
function cyl(x,y,z,r,h,c,parent=scene){const m=mesh(new T.CylinderGeometry(r,r,h,16),c,parent);m.position.set(x,y,z);return m;}
function ball(x,y,z,r,c,parent=scene){const m=mesh(new T.SphereGeometry(r,16,12),c,parent);m.position.set(x,y,z);return m;}
function sign(text,x,y,z,w=10,bg='#141821',fg='#ffffff',parent=scene){const cv=document.createElement('canvas');cv.width=768;cv.height=192;const cx=cv.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,768,192);cx.fillStyle=fg;cx.font='bold 58px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(text,384,98,730);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));m.position.set(x,y,z);parent.add(m);return m;}
box(0,-.3,0,230,.5,180,'#54735a');box(5,.01,10,95,.1,31,'#8c9299');
const curve=new T.CatmullRomCurve3([[-54,-27],[-25,-39],[30,-39],[65,-28],[75,-7],[62,10],[52,36],[25,52],[-12,48],[-30,30],[-62,27],[-77,6],[-72,-14]].map(([x,z])=>new T.Vector3(x,0,z)),true,'catmullrom',.35);
const samples=360,center=[],normals=[];for(let i=0;i<=samples;i++){const t=i/samples,p=curve.getPointAt(t),v=curve.getTangentAt(t);center.push(p);normals.push(new T.Vector3(-v.z,0,v.x).normalize());}
function ribbon(inner,outer,y,color){const pos=[],indices=[];for(let i=0;i<=samples;i++)for(const offset of [inner,outer]){const p=center[i].clone().addScaledVector(normals[i],offset);pos.push(p.x,y,p.z);}for(let i=0;i<samples;i++){let a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals();const material=mat(color).clone();material.side=T.DoubleSide;return mesh(g,material);}
ribbon(-11,11,.07,'#9eab96');ribbon(-8.7,8.7,.09,'#3a9d92');ribbon(-6.5,6.5,.12,'#262b34');
const curbs=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.85}),samples*2),curbDummy=new T.Object3D();curbs.receiveShadow=true;scene.add(curbs);
for(let i=0;i<samples;i++){for(let side=0;side<2;side++){const p=center[i].clone().addScaledVector(normals[i],(side?1:-1)*6.85),v=curve.getTangentAt(i/samples);curbDummy.position.set(p.x,.14,p.z);curbDummy.scale.set(.75,.1,center[i].distanceTo(center[i+1])+.08);curbDummy.rotation.y=Math.atan2(v.x,v.z);curbDummy.updateMatrix();curbs.setMatrixAt(i*2+side,curbDummy.matrix);curbs.setColorAt(i*2+side,new T.Color(i%4<2?'#f6f7f5':'#ed263b'));}}
// Safety barriers follow the circuit perimeter; the paddock remains accessible inside.
for(let i=0;i<samples;i+=3){const p=center[i].clone().addScaledVector(normals[i],-11.5),next=center[Math.min(i+3,samples)].clone().addScaledVector(normals[Math.min(i+3,samples)],-11.5);const wall=box((p.x+next.x)/2,.7,(p.z+next.z)/2,.5,1.3,p.distanceTo(next)+.1,i%12?'#e5e7e8':'#e82740');wall.rotation.y=Math.atan2(next.x-p.x,next.z-p.z);}
// Pit lane, team garages, and six walk-in portfolio zones.
box(4,.12,0,93,.12,9,'#303641');box(4,.2,5,93,.12,.2,'#ffffff');box(4,.2,-5,93,.12,.2,'#ed263b');
const obstacles=[];function obstacle(x,z,w,d){obstacles.push({x,z,w,d});}
S.stops.forEach((s,i)=>{const x=s[3],z=s[4];box(x,2.9,z+4.5,11,5.8,.6,'#202632');box(x,5.9,z,12,.4,10,'#171c26');box(x-5.6,2.9,z,.35,5.8,9,'#c5c9cf');box(x+5.6,2.9,z,.35,5.8,9,'#c5c9cf');box(x,4.8,z-4.7,11,1.5,.3,i%2?'#252d3b':'#b52036');sign(s[2].toUpperCase(),x,4.8,z-4.9,10);sign(String(i+1).padStart(2,'0'),x,1.8,z+4.1,3,'#202632','#ed4659');obstacle(x,z+4.5,11,.6);obstacle(x-5.6,z,.35,9);obstacle(x+5.6,z,.35,9);
const ring=mesh(new T.RingGeometry(3,3.25,48),new T.MeshBasicMaterial({color:'#4df2d2',side:T.DoubleSide,transparent:true,opacity:.85}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.22,z);s.zoneRing=ring;box(x-4,1,z+2,1.2,2,1,'#323d4d');});
box(-40,5,15,12,.4,12,'#c9223b');sign('LAST LIGHT / FACTORY TEAM',-40,4.4,8.8,11);box(-40,.15,14,11,.1,10,'#333c49');
for(const x of [-45,-35]){box(x,2.4,17,.3,4.8,.3,'#bec6ce');}sign('BIKE SETUP',-40,2.6,18,6,'#c9223b');
// Grandstand tiers and sparse instanced spectators.
const detail=new T.Group();scene.add(detail);
for(const side of [-1,1]){const gx=side*33,gz=-58;for(let row=0;row<6;row++){box(gx,1+row*.65,gz-row*1.3,37,.6,1.3,row%2?'#39465b':'#d62c40');}box(gx,7,-62,40,.4,12,'#151e2b');for(const dx of [-18,18])box(gx+dx,3.5,-62,.4,7,.4,'#9ba6b2');for(let n=0;n<90;n++){const row=n%6,col=Math.floor(n/6);ball(gx-17+col*2.4,1.65+row*.65,gz-row*1.3,.28,['#c33446','#dfdacd','#3e78a9'][n%3],detail);}}
// Start gantry and grid on the main straight.
const start=curve.getPointAt(.15),tangent=curve.getTangentAt(.15),normal=new T.Vector3(-tangent.z,0,tangent.x);const gantry=new T.Group();gantry.position.copy(start);gantry.rotation.y=Math.atan2(tangent.x,tangent.z);scene.add(gantry);box(-8,4,0,.5,8,.6,'#d6dce2',gantry);box(8,4,0,.5,8,.6,'#d6dce2',gantry);box(0,7.6,0,17,2,.7,'#121722',gantry);sign('LAST LIGHT / GRAND PRIX',0,7.7,-.4,15,'#121722','#ffffff',gantry);for(let i=0;i<5;i++)ball(-2+i,6.2,0,.22,'#ed263b',gantry);
for(let row=0;row<2;row++)for(let col=0;col<16;col++){const p=start.clone().addScaledVector(normal,(col-7.5)*.75).addScaledVector(tangent,(row-.5)*.6);const m=box(p.x,.23,p.z,.75,.02,.6,(row+col)%2?'#f7f7f7':'#171b23');m.rotation.y=Math.atan2(tangent.x,tangent.z);}
for(let i=0;i<10;i++){const p=curve.getPointAt(.15-i*.007),n=new T.Vector3(-curve.getTangentAt(.15-i*.007).z,0,curve.getTangentAt(.15-i*.007).x);p.addScaledVector(n,i%2?3:-3);box(p.x,.22,p.z,1.5,.03,.15,'#ffffff');}
for(const x of [-95,95])for(const z of [-55,0,55]){cyl(x,8,z,.15,16,'#7d8794');box(x,16,z,4,.7,1,'#e8ebef');}
sign('BRAKE / APEX / EXIT',10,5,39,20,'#151b26');sign('INDEPENDENT RACING PORTFOLIO',-10,5,-47,29,'#ca203a');
// Bike: separate chassis and rider allow mounting and dismounting.
const bikeRoot=new T.Group(),lean=new T.Group(),pilot=new T.Group(),walker=new T.Group();scene.add(bikeRoot,walker);bikeRoot.add(lean);lean.add(pilot);
const paint=new T.MeshPhysicalMaterial({color:'#ed263b',metalness:.4,roughness:.25,clearcoat:1}),rimMat=new T.MeshStandardMaterial({color:'#e6b548',metalness:.75,roughness:.3}),carbon=mat('#141923');
const wheels=[];for(const z of [-1.15,1.15]){const wheel=new T.Group();wheel.position.set(0,.7,z);lean.add(wheel);const tire=mesh(new T.TorusGeometry(.52,.18,12,28),'#11151b',wheel);tire.rotation.y=Math.PI/2;const rim=mesh(new T.CylinderGeometry(.35,.35,.2,20),rimMat,wheel);rim.rotation.z=Math.PI/2;const disc=mesh(new T.CylinderGeometry(.43,.43,.04,24),'#a9b4c1',wheel);disc.rotation.z=Math.PI/2;disc.position.x=.15;wheels.push(wheel);}
box(0,1.05,0,.72,.5,1.2,'#404957',lean);const tank=ball(0,1.55,-.25,.55,paint,lean);tank.scale.set(.85,.65,1.2);const nose=ball(0,1.35,-.95,.65,paint,lean);nose.scale.set(.85,.85,.65);box(0,1.3,.85,.6,.25,.9,paint,lean);box(0,1.65,.55,.53,.12,.5,'#171b23',lean);box(0,1.85,-1.05,.6,.45,.15,new T.MeshPhysicalMaterial({color:'#7898ad',transparent:true,opacity:.7,roughness:.15}),lean);box(.5,.8,.8,.18,.2,1,'#acb8c4',lean);for(const x of [-.25,.25]){const fork=cyl(x,1.2,-1.1,.065,1,'#b5c1cc',lean);fork.rotation.x=-.18;}box(0,1.85,-.65,1,.07,.08,'#1e2530',lean);
const stripes=[];for(const x of [-.39,.39])stripes.push(box(x,1.27,-.45,.06,.18,1.1,'#fafafa',lean));
let numberSign=sign('27',0,1.4,-1.48, .58,'#ed263b','#ffffff',lean);numberSign.scale.y=1.8;
function person(parent){const body=box(0,2,.35,.62,.75,.4,'#ed263b',parent);const head=ball(0,2.65,.2,.36,'#eceff2',parent);box(0,2.65,-.12,.5,.15,.08,'#152436',parent);const limbs=[];for(const side of [-1,1]){const arm=box(side*.4,2,-.1,.18,.6,.2,'#e6e9ed',parent);arm.rotation.x=-.8;const leg=box(side*.33,1.35,.35,.23,.65,.25,'#1b2330',parent);limbs.push(arm,leg);}return {body,head,limbs};}
person(pilot);
// Walk joints pivot at shoulders, hips, and knees rather than mesh centers.
const walkBody=new T.Group();walker.add(walkBody);
box(0,1.3,0,.62,.7,.38,'#ed263b',walkBody);
box(0,.94,0,.5,.18,.34,'#1b2330',walkBody);
ball(0,1.98,0,.34,'#eceff2',walkBody);
box(0,1.98,-.31,.48,.14,.08,'#152436',walkBody);
const walkJoints=[];
for(const side of [-1,1]){
 const arm=new T.Group();arm.position.set(side*.39,1.6,0);walkBody.add(arm);
 box(0,-.22,0,.18,.44,.2,'#e6e9ed',arm);
 const elbow=new T.Group();elbow.position.y=-.42;arm.add(elbow);
 box(0,-.16,-.025,.16,.34,.18,'#ed263b',elbow);elbow.rotation.x=-.2;
 ball(0,-.36,-.025,.1,'#1b2330',elbow);
 const hip=new T.Group();hip.position.set(side*.19,.92,0);walkBody.add(hip);
 box(0,-.19,0,.23,.38,.25,'#1b2330',hip);
 const knee=new T.Group();knee.position.y=-.38;hip.add(knee);
 box(0,-.18,0,.21,.36,.23,'#273244',knee);
 box(0,-.43,-.07,.25,.16,.4,'#111721',knee);
 walkJoints.push({arm,elbow,hip,knee,side});
}
let stridePhase=0,walkBlend=0,walkDistance=0;
function animateWalk(dt,movingDistance){
 const active=!mounted&&S.mode==='ride'&&!S.paused&&!S.reduced;
 if(active)stridePhase+=movingDistance*4.5*(speed<0?-1:1);
 walkBlend=T.MathUtils.damp(walkBlend,active&&movingDistance>.0001?1:0,12,dt);
 if(S.reduced||mounted)walkBlend=0;
 for(const j of walkJoints){const phase=stridePhase+(j.side<0?0:Math.PI),swing=Math.sin(phase)*walkBlend;
  j.hip.rotation.x=swing*.55;
  j.knee.rotation.x=Math.max(0,-Math.cos(phase))*.85*walkBlend;
  j.arm.rotation.x=-swing*.45;
  j.elbow.rotation.x=-.2-Math.max(0,swing)*.2;
 }
 walkBody.position.y=Math.abs(Math.sin(stridePhase))*.045*walkBlend;
 walkBody.rotation.z=Math.sin(stridePhase)*.025*walkBlend;
 walkBody.rotation.x=active?-.035*walkBlend:0;
}
walker.visible=false;
let setup={paint:'#ed263b',rims:'#e6b548',number:27,livery:'factory'};try{const saved=JSON.parse(localStorage.getItem('lastlight-bike-v1')||'null');if(saved&&/^#[0-9a-f]{6}$/i.test(saved.paint)&&/^#[0-9a-f]{6}$/i.test(saved.rims)&&Number.isInteger(saved.number)&&saved.number>=1&&saved.number<=99&&['factory','stealth'].includes(saved.livery))setup=saved;}catch{}
function applySetup(save=true){paint.color.set(setup.livery==='stealth'?'#202631':setup.paint);rimMat.color.set(setup.rims);stripes.forEach(m=>m.material=mat(setup.livery==='stealth'?setup.paint:'#ffffff'));const old=numberSign;numberSign=sign(String(setup.number),0,1.4,-1.48,.58,setup.livery==='stealth'?'#202631':setup.paint,'#ffffff',lean);numberSign.scale.y=1.8;lean.remove(old);old.geometry.dispose();old.material.map.dispose();old.material.dispose();$('#paintcolor').value=setup.paint;$('#rimcolor').value=setup.rims;$('#racenumber').value=setup.number;$('#livery').value=setup.livery;if(save){try{localStorage.setItem('lastlight-bike-v1',JSON.stringify(setup));$('#setupstatus').textContent='Bike setup saved.';}catch{$('#setupstatus').textContent='Setup applied. Browser storage is unavailable.';}}}
applySetup(false);
for(const [id,key] of [['paintcolor','paint'],['rimcolor','rims'],['racenumber','number'],['livery','livery']])$( '#'+id).addEventListener('input',e=>{if(key==='number'){const n=Number(e.target.value);if(!Number.isInteger(n)||n<1||n>99)return;setup[key]=n;}else setup[key]=e.target.value;applySetup();});
$('#resetsetup').onclick=()=>{setup={paint:'#ed263b',rims:'#e6b548',number:27,livery:'factory'};applySetup();};
let mounted=true,speed=0,yaw=0,walkYaw=0,target=null,orbit=.45,pitch=.55,distance=12,last=performance.now(),elapsed=0,activeZone=null,zoneIndex=0,lap=1,lapTime=0,best=null,lapGate=0,oldProgress=null,validLap=true,progressTravel=0;
const parked={x:-40,z:14,a:0},pos=S.bike;pos.x=-40;pos.z=14;
function clearInput(){for(const k of Object.keys(S.keys))delete S.keys[k];target=null;speed=0;S.engine(0);}
function reset(){clearInput();mounted=true;pos.x=-40;pos.z=14;yaw=0;activeZone=null;pilot.visible=true;walker.visible=false;$('#mount').textContent='Get off bike · F';oldProgress=null;progressTravel=0;validLap=false;}
window.startRide=reset;window.prepareAssembly=reset;
function pitNear(){const p=mounted?pos:parked;return p.x>-48&&p.x<-32&&p.z>7&&p.z<21;}
function toggleMount(){if(S.mode!=='ride'||S.paused)return;if(mounted){if(Math.abs(speed)>1.5){S.toast('Brake to a stop before getting off.');return;}parked.x=pos.x;parked.z=pos.z;parked.a=yaw;mounted=false;pos.x+=1.7;walkYaw=yaw;pilot.visible=false;walker.visible=true;$('#mount').textContent='Mount bike · F';S.toast('On foot. WASD to walk; return to your bike and press F.');}else{if(Math.hypot(pos.x-parked.x,pos.z-parked.z)>3){S.toast('Walk back to your motorcycle to mount it.');return;}mounted=true;pos.x=parked.x;pos.z=parked.z;yaw=parked.a;pilot.visible=true;walker.visible=false;$('#mount').textContent='Get off bike · F';}clearInput();}
function customize(){if(S.mode!=='ride'||S.paused)return;if(!pitNear()||(!mounted&&Math.hypot(pos.x-parked.x,pos.z-parked.z)>4)){S.toast('Bring your motorcycle to the red BIKE SETUP pit box.');return;}if(Math.abs(speed)>1.5){S.toast('Stop in the pit box to customize.');return;}clearInput();$('#customizer').showModal();}
$('#mount').onclick=toggleMount;$('#customize').onclick=customize;
addEventListener('keydown',e=>{if(e.repeat||S.paused)return;if(e.key.toLowerCase()==='f'){e.preventDefault();toggleMount();}if(e.key.toLowerCase()==='c'){e.preventDefault();customize();}});
for(const d of document.querySelectorAll('dialog')){d.addEventListener('close',clearInput);new MutationObserver(()=>{if(d.open)clearInput();}).observe(d,{attributes:true,attributeFilter:['open']});}
// Travel is an explicit accessible shortcut. Panels still open only through zone entry.
window.travelTo=id=>{const s=S.stops.find(x=>x[0]===id);if(!s)return;clearInput();pos.x=s[3];pos.z=s[4];if(!mounted){parked.x=pos.x+2;parked.z=pos.z;parked.a=yaw;}activeZone=null;validLap=false;S.toast('Arrived at '+s[2]+'.');};
window.nextZone=()=>window.travelTo(S.stops[(zoneIndex++)%S.stops.length][0]);
$('#nearby').hidden=true;
const boundary=center.filter((_,i)=>i%3===0&&i<samples).map((p,i)=>p.clone().addScaledVector(normals[i*3],-10.8));
function insideCircuit(x,z){let inside=false;for(let i=0,j=boundary.length-1;i<boundary.length;j=i++){const a=boundary[i],b=boundary[j];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)inside=!inside;}return inside;}
function blocked(x,z){return !insideCircuit(x,z)||obstacles.some(o=>Math.abs(x-o.x)<o.w/2+.45&&Math.abs(z-o.z)<o.d/2+.45);}
const ray=new T.Raycaster(),pointer=new T.Vector2(),plane=new T.Plane(new T.Vector3(0,1,0),0);let drag=null;
$('#world').onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false};$('#world').setPointerCapture(e.pointerId);};
$('#world').onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;if(drag.moved){orbit-=(e.clientX-drag.lx)*.006;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.ly)*.004,.25,1);}drag.lx=e.clientX;drag.ly=e.clientY;};
$('#world').onpointerup=e=>{if(drag&&!drag.moved&&S.mode==='ride'&&!S.paused){pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pointer,camera);const p=new T.Vector3();if(ray.ray.intersectPlane(plane,p)&&!blocked(p.x,p.z))target=p;}drag=null;};$('#world').onpointercancel=()=>drag=null;
$('#world').addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance+e.deltaY*.015,6,23);},{passive:false});
$('#resetcamera').onclick=()=>{orbit=.45;pitch=.55;distance=12;};
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,S.low?1:1.6));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.shadowMap.enabled=!S.low;detail.visible=!S.low;}window.resizeWorld=resize;addEventListener('resize',resize);resize();
const mc=$('#minimap').getContext('2d');function map(){mc.fillStyle='#131b28';mc.fillRect(0,0,180,180);const mx=x=>90+x*.9,mz=z=>85+z*.9;mc.strokeStyle='#687586';mc.lineWidth=7;mc.beginPath();center.forEach((p,i)=>i?mc.lineTo(mx(p.x),mz(p.z)):mc.moveTo(mx(p.x),mz(p.z)));mc.stroke();S.stops.forEach(s=>{mc.fillStyle='#4df2d2';mc.fillRect(mx(s[3])-2,mz(s[4])-2,4,4);});mc.fillStyle='#ed3650';mc.fillRect(mx(-40)-3,mz(14)-3,6,6);if(!mounted){mc.fillStyle='#ffce66';mc.fillRect(mx(parked.x)-2,mz(parked.z)-2,4,4);}mc.save();mc.translate(mx(pos.x),mz(pos.z));mc.rotate(mounted?yaw:walkYaw);mc.fillStyle='#ffffff';mc.beginPath();mc.moveTo(0,-5);mc.lineTo(3,4);mc.lineTo(-3,4);mc.fill();mc.restore();}
function nearestTrack(){let best=Infinity,index=0;for(let i=0;i<samples;i++){const d=(pos.x-center[i].x)**2+(pos.z-center[i].z)**2;if(d<best){best=d;index=i;}}return {distance:Math.sqrt(best),progress:index/samples};}
const fmt=t=>`${String(Math.floor(t/60)).padStart(2,'0')}:${(t%60).toFixed(1).padStart(4,'0')}`;
const look=new T.Vector3(),desired=new T.Vector3();let frame=0;
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;walkDistance=0;frame++;elapsed+=S.reduced?0:dt;const riding=S.mode==='ride';
if(riding&&!S.paused){const k=S.keys;let throttle=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0),turn=(k.a||k.arrowleft?1:0)-(k.d||k.arrowright?1:0);if(throttle||turn)target=null;
if(target){const dx=target.x-pos.x,dz=target.z-pos.z,dist=Math.hypot(dx,dz);if(dist<.65){target=null;speed=0;}else{const heading=Math.atan2(-dx,-dz),a=mounted?yaw:walkYaw,diff=T.MathUtils.euclideanModulo(heading-a+Math.PI,Math.PI*2)-Math.PI;turn=T.MathUtils.clamp(diff*2,-1,1);throttle=Math.abs(diff)<1.1?1:0;}}
if(mounted){speed=T.MathUtils.clamp(speed+throttle*dt*12,-5,25);if(!throttle)speed*=Math.exp(-dt*1.5);const tr=nearestTrack();if(tr.distance>7)speed=T.MathUtils.clamp(speed,-4,8);yaw+=turn*dt*(.9+Math.min(Math.abs(speed),18)*.075)*(speed<-.1?-1:1);let x=pos.x-Math.sin(yaw)*speed*dt,z=pos.z-Math.cos(yaw)*speed*dt;if(!blocked(x,z)){pos.x=x;pos.z=z;}else{speed=0;target=null;}lean.rotation.z=T.MathUtils.lerp(lean.rotation.z,S.reduced?0:turn*Math.min(Math.abs(speed)*.02,.35),.12);
// Sequential forward progress prevents shortcut laps; leaving asphalt invalidates the lap.
if(tr.distance>7)validLap=false;if(oldProgress!==null){let delta=tr.progress-oldProgress;if(delta<-.5)delta+=1;if(delta>.5)delta-=1;if(Math.abs(delta)<.08)progressTravel+=delta;if(oldProgress<.15&&tr.progress>=.15&&delta>0){if(lapGate>5&&validLap&&progressTravel>.9){best=best===null?lapTime:Math.min(best,lapTime);lap++;S.toast('Lap complete: '+fmt(lapTime));}if(lapGate>5){lapTime=0;lapGate=0;progressTravel=0;validLap=true;}}}oldProgress=tr.progress;lapTime+=dt;lapGate+=dt;
}else{walkYaw+=turn*dt*2.6;speed=throttle*3.5;const x=pos.x-Math.sin(walkYaw)*speed*dt,z=pos.z-Math.cos(walkYaw)*speed*dt;if(!blocked(x,z)){walkDistance=Math.hypot(x-pos.x,z-pos.z);pos.x=x;pos.z=z;}validLap=false;}
S.engine(mounted?speed:0);
const zone=S.stops.find(s=>Math.hypot(pos.x-s[3],pos.z-s[4])<3.1);if(!zone){if(activeZone&&Math.hypot(pos.x-activeZone[3],pos.z-activeZone[4])>4.5)activeZone=null;}else if(activeZone!==zone){activeZone=zone;clearInput();S.openSection(zone[0]);}
}else{speed=0;S.engine(0);}
animateWalk(dt,walkDistance);
const bx=mounted?pos.x:parked.x,bz=mounted?pos.z:parked.z;bikeRoot.position.set(bx,.15,bz);bikeRoot.rotation.y=mounted?yaw:parked.a;walker.position.set(pos.x,.1,pos.z);walker.rotation.y=walkYaw;
wheels.forEach((w,i)=>{w.rotation.x-=mounted?speed*dt:0;w.visible=S.mode!=='assembly'||S.step>=1||i===1;});tank.position.y=T.MathUtils.lerp(tank.position.y,S.mode==='assembly'&&S.step<2?2.5:1.55,.12);pilot.visible=mounted&&(S.mode!=='assembly'||S.step>=3);
if(riding){look.set(pos.x,mounted?1.5:1.1,pos.z);const a=(mounted?yaw:walkYaw)+orbit;desired.set(pos.x+Math.sin(a)*distance,look.y+distance*Math.sin(pitch),pos.z+Math.cos(a)*distance);camera.clearViewOffset();$('#speedometer strong').textContent=mounted?Math.round(Math.abs(speed)*8):0;$('#speedometer small').textContent=mounted?'KM/H':'ON FOOT';$('#laptime').textContent=fmt(lapTime);$('#lapcount').textContent='LAP '+lap+' · BEST '+(best===null?'—':fmt(best));$('#location').textContent=pitNear()?'PIT BOX / CUSTOMIZATION':mounted?'FREE PRACTICE / CIRCUIT':'PADDOCK / ON FOOT';map();}
else{look.set(-40,1.5,14);desired.set(S.mode==='assembly'?-33:-18,S.mode==='assembly'?5:17,S.mode==='assembly'?23:39);if(innerWidth>760)camera.setViewOffset(innerWidth,innerHeight,-innerWidth*.15,0,innerWidth,innerHeight);}
camera.position.lerp(desired,S.reduced?1:1-Math.exp(-dt*5));camera.lookAt(look);S.stops.forEach(s=>{s.zoneRing.material.opacity=S.reduced?.85:.65+Math.sin(elapsed*2)*.2;});renderer.render(scene,camera);if(frame===2)$('#loading')?.remove();}
camera.position.set(-18,17,39);requestAnimationFrame(animate);
$('#world').addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
// Read-only diagnostics for local scene verification.
window.circuitDebug={scene,camera,curve,get mounted(){return mounted;},get position(){return {...pos};},get setup(){return {...setup};},toggleMount,customize,nearestTrack};
})();
