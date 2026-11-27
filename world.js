/* Real WebGL world. All models are original procedural Three.js geometry. */
(()=>{
const state=window.portfolioWorld, canvas=document.querySelector('#world');
function fail(message){document.querySelector('#loading')?.remove();state.toast(message);document.querySelector('.intro p').textContent='3D is unavailable on this device. All portfolio sections are available in Destinations.';}
if(!window.THREE){fail('Three.js could not load. Please check vendor/three.min.js.');return;}
const T=THREE;let renderer;try{renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});}catch(e){fail('WebGL is unavailable. Use Destinations to view the portfolio.');return;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
const scene=new T.Scene();scene.background=new T.Color('#d4c5ae');scene.fog=new T.Fog('#d4c5ae',60,155);const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,300);
scene.add(new T.HemisphereLight('#fff1cf','#496f58',2.2));const sun=new T.DirectionalLight('#ffe3ad',3.2);sun.position.set(-42,32,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:1,far:150});sun.shadow.bias=-.0005;scene.add(sun);scene.add(sun.target);
const mats={};function mat(c){return mats[c]||(mats[c]=new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true}));}
const colliders=[],flags=[],clouds=[],wheels=[],labels=[],pickables=[],particles=[];const groundY=.1;
function mesh(geo,color,parent=scene){const m=new T.Mesh(geo,mat(color));m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(x,y,z,w,h,d,color,parent=scene){const m=mesh(new T.BoxGeometry(w,h,d),color,parent);m.position.set(x,y,z);return m;}
function cylinder(x,y,z,r,h,color,parent=scene,segments=10){const m=mesh(new T.CylinderGeometry(r,r,h,segments),color,parent);m.position.set(x,y,z);return m;}
function sphere(x,y,z,r,color,parent=scene){const m=mesh(new T.IcosahedronGeometry(r,2),color,parent);m.position.set(x,y,z);return m;}
function beam(a,b,r,color,parent=scene){const v1=new T.Vector3(...a),v2=new T.Vector3(...b),m=mesh(new T.CylinderGeometry(r,r,v1.distanceTo(v2),7),color,parent);m.position.copy(v1).add(v2).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v2.sub(v1).normalize());return m;}
function textSprite(text,x,y,z,size=8,color='#f8eed5',bg='#244335'){const cv=document.createElement('canvas');cv.width=512;cv.height=128;const cx=cv.getContext('2d');cx.fillStyle=bg;cx.beginPath();cx.roundRect(0,0,512,128,20);cx.fill();cx.fillStyle=color;cx.font='bold 37px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(text,256,65);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:true}));s.position.set(x,y,z);s.scale.set(size,size/4,1);scene.add(s);return s;}
function tree(x,z,h=5){if(state.stops.some(s=>Math.hypot(x-s[3],z-s[4])<10))return;cylinder(x,h*.25,z,.23,h*.5,'#785b3e');for(let i=0;i<3;i++){const m=mesh(new T.ConeGeometry(h*(.35-i*.065),h*.65,7),i%2?'#6e9260':'#47765a');m.position.set(x,h*.55+i*h*.2,z);}colliders.push({x,z,r:.8});}
function rock(x,z,s){const m=sphere(x,s*.32,z,s,'#88947b');m.scale.set(1,.65,.8);m.rotation.y=x;}
// Ground island, rolling outskirts and an actual drivable road loop.
cylinder(0,-1.4,0,58,2.6,'#6c8960',scene,96);cylinder(0,-3.1,0,57,1,'#927a56',scene,96);const ground=cylinder(0,-.08,0,57.8,.2,'#a3b67a',scene,96);
const roadGeo=new T.RingGeometry(29,36,100);roadGeo.rotateX(-Math.PI/2);const road=mesh(roadGeo,'#4f625b');road.position.y=.07;
for(let i=0;i<60;i++){const a=i/60*Math.PI*2,r=32.5,m=box(Math.sin(a)*r,.095,Math.cos(a)*r,.15,.025,1.1,'#e2d7ac');m.rotation.y=a;}
// Road to the garage, pit lane, and inner meadow paths.
state.stops.forEach(s=>{const radius=Math.hypot(s[3],s[4]),ux=s[3]/radius,uz=s[4]/radius;const p=box(ux*(36+radius)/2,.055,uz*(36+radius)/2,5,.04,radius-36+3,'#c9ba8c');p.rotation.y=Math.atan2(ux,uz);box(s[3],.04,s[4]+2,12,.05,12,'#c9ba8c');});
for(let i=0;i<85;i++){const a=i*2.39996,r=40+(i%5)*2.7;tree(Math.sin(a)*r,Math.cos(a)*r,3.5+i%4);if(i%3===0)rock(Math.sin(a+.06)*r,Math.cos(a+.06)*r,.7+i%2);}
for(let i=0;i<18;i++){const a=i*2.399,r=9+i%4*3;if(Math.abs(Math.sin(a)*r+24)<8)continue;tree(Math.sin(a)*r,Math.cos(a)*r,3+i%3);}
for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const m=mesh(new T.ConeGeometry(16,22+i%4*5,5),'#8fa98c');m.position.set(Math.sin(a)*92,3,Math.cos(a)*92);m.rotation.y=a;}
for(let i=0;i<9;i++){const g=new T.Group();for(let j=0;j<4;j++){const p=sphere(j*2,Math.sin(j)*.6,0,2,'#f5eed7',g);p.scale.set(1.7,.55,.8);p.castShadow=false;}g.position.set(-70+i*19,27+i%3*5,-40+i%4*22);scene.add(g);clouds.push(g);}
// Small lake with reeds, a bridge, and a roadside cafe for atmosphere.
const lake=cylinder(10,.04,4,7,.08,'#6daca2',scene,48);lake.scale.z=.7;for(let i=0;i<12;i++){let a=i/12*7;box(10+Math.sin(a)*7,.5,4+Math.cos(a)*5,.07,1,.07,'#6c8150');}
box(10,.3,4,3,.4,11,'#b19669');for(let i=0;i<12;i++)box(10,.54,-1+i*.9,3,.08,.1,'#e2c596');
function building(x,z,w,d,h,color,roof){box(x,h/2,z,w,h,d,color);box(x,h+.2,z,w+.6,.4,d+.6,roof);box(x,h*.38,z+d/2+.025,1.1,h*.75,.06,'#36574d');for(const side of [-1,1]){const glass=box(x+side*w*.3,h*.58,z+d/2+.04,w*.23,h*.32,.08,'#648b86');glass.material=new T.MeshPhysicalMaterial({color:'#547f7b',metalness:.45,roughness:.2});box(x+side*w*.3,h*.4,z+d/2+.08,w*.26,.1,.16,'#f0d9ac');}for(let i=0;i<Math.floor(w*2);i++)box(x-w/2+i*.5,h+.43,z,.035,.08,d+.6,'#b96540');colliders.push({x,z,r:Math.min(w,d)*.55});}
building(2,-11,7,5,3,'#f1cc91','#c95d3b');box(2,2.2,-8.4,5,.65,.12,'#34594a');textSprite('LAST LIGHT CAFÉ',2,4.2,-10,7);for(let i=0;i<2;i++){cylinder(-1+i*5,.8,-6,1.1,.15,'#d4ad72');cylinder(-1+i*5,.4,-6,.12,.8,'#6f7556');}
// Open garage: the same space becomes the starting location in the world.
const gx=-34,gz=-28;box(gx,.1,gz,11,.3,9,'#d3c29a');box(gx,2.5,gz-4.5,11,5,.35,'#6b8971');box(gx-5.5,2.5,gz, .35,5,9,'#779579');box(gx,5.1,gz-2.5,11.5,.4,5,'#d17b45');for(const x of [-5.2,5.2])cylinder(gx+x,2.5,gz+4,.12,5,'#ddd3a4');beam([gx-5.2,5,gz+4],[gx+5.2,5,gz+4],.1,'#ddd3a4');box(gx-3,1,gz-3,3,1.8,1,'#b88f5f');box(gx+3,1,gz-3,3,1.8,1,'#c66036');for(let j=0;j<4;j++)box(gx+3,.4+j*.36,gz-2.48,2.7,.05,.05,'#603e2d');for(let j=0;j<6;j++)beam([gx-4+j*.6,3,gz-4.2],[gx-4+j*.6,3.7,gz-4.2],.06,'#e0d3ac');box(gx+2,2.8,gz-4.25,3,1.6,.1,'#f0dfb6');colliders.push({x:gx,z:gz-4.5,r:3});
function flag(x,z){cylinder(x,2.3,z,.06,4.6,'#eee0bc');const f=mesh(new T.PlaneGeometry(1.7,.8,7,2),'#ec7b47');f.material=new T.MeshStandardMaterial({color:'#ec7b47',side:T.DoubleSide,roughness:1});f.position.set(x+.85,4,z);flags.push(f);}
function cone(x,z){const m=mesh(new T.ConeGeometry(.35,.9,8),'#ed8750');m.position.set(x,.5,z);box(x,.1,z,.65,.15,.65,'#344e40');}

let sectionStart=0,colliderStart=0;
function beginStop(){sectionStart=scene.children.length;colliderStart=colliders.length;}
function moveStop(dx,dz){scene.children.slice(sectionStart).forEach(o=>{o.position.x+=dx;o.position.z+=dz;});colliders.slice(colliderStart).forEach(o=>{o.x+=dx;o.z+=dz;});}
// Pit lane / projects.
beginStop();
building(24,-21,9,4,2.4,'#ddb98b','#e37e46');box(24,.2,-16,12,.3,6,'#c5c0a1');for(let i=0;i<3;i++){box(20+i*4,.45,-16,2,.3,3,'#6a7c69');flag(19+i*5,-23);}textSprite('PIT LANE',24,4,-21,8);
moveStop(10,-9);
// Training paddock / skills.
beginStop();
box(27,.1,20,13,.12,10,'#788770');for(let i=0;i<8;i++)cone(23+i%4*2.5,17+Math.floor(i/4)*5);flag(33,15);
moveStop(12,3);
// Timeline checkpoint.
beginStop();
for(let i=0;i<3;i++){box(-4+i*4,1.4,37,2,2.8,.2,'#e5cb95');cylinder(-4+i*4,.6,37,.1,1.2,'#775c3d');}flag(-7,34);flag(7,34);
moveStop(0,11);
// Contact finish arch.
beginStop();
for(const x of [-31,-23])box(x,2.6,20,.4,5.2,.4,'#e6d6ac');for(let i=0;i<10;i++)for(let j=0;j<2;j++)box(-30.6+i*.8,4.8+j*.5,20,.8,.5,.25,(i+j)%2?'#f2e4be':'#2c4b3c');box(-27,.12,20,8,.06,2,'#e0cba1');
moveStop(-12,3);
// Resume trophy and a real winding scenic overlook.
beginStop();
box(-33,.3,-2,6,.5,6,'#c5b286');box(-33,1,-2,1.5,1,1.5,'#7e8b69');const cup=mesh(new T.CylinderGeometry(.7,.3,1,12),'#edbb5c');cup.position.set(-33,2,-2);cylinder(-33,1.5,-2,.12,.5,'#edbb5c');for(const dx of [-.65,.65]){const ring=mesh(new T.TorusGeometry(.4,.08,6,12),'#edbb5c');ring.position.set(-33+dx,2.2,-2);}flag(-36,-5);
moveStop(-11,-2);
// Motorcycle assembly consists of actual moving mesh groups.
const rider=new T.Group();scene.add(rider);const lean=new T.Group();rider.add(lean);const front=new T.Group();front.position.set(0,0,-1.05);lean.add(front);const rear=new T.Group();rear.position.set(0,0,1.05);lean.add(rear);
function wheel(parent){const tire=mesh(new T.TorusGeometry(.55,.17,12,32),'#26372f',parent);tire.rotation.y=Math.PI/2;tire.position.y=.65;const hub=cylinder(0,.65,0,.32,.18,'#b9c7bb',parent,12);hub.rotation.z=Math.PI/2;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;beam([0,.65,0],[0,.65+Math.sin(a)*.47,Math.cos(a)*.47],.025,'#d2d5bc',parent);}const spin=new T.Group();spin.position.y=.65;[...parent.children].forEach(m=>{parent.remove(m);m.position.y-=.65;spin.add(m);});parent.add(spin);parent.userData.spin=spin;wheels.push(spin);}
wheel(front);wheel(rear);beam([0,.65,1.05],[0,1.35,0],.1,'#bac5ad',lean);beam([0,1.35,0],[0,.65,-1.05],.1,'#bac5ad',lean);box(0,1.3,.45,.65,.22,1.1,'#27382e',lean);const tank=box(0,1.55,-.4,.8,.5,.85,'#f07845',lean);sphere(0,1.1,0,.4,'#536257',lean);beam([0,.65,-1.05],[0,1.9,-.8],.07,'#d6d7bd',lean);beam([-.6,1.9,-.8],[.6,1.9,-.8],.06,'#27382e',lean);sphere(0,1.55,-1.05,.21,'#ffe6a6',lean);box(0,1.3,1.3,.25,.2,.1,'#ef6a43',lean);
const torso=box(0,2.05,.35,.7,.85,.5,'#e67845',lean);torso.rotation.x=-.25;for(let side of [-1,1]){beam([side*.4,2.3,.3],[side*.55,1.95,-.7],.12,'#e6a06b',lean);beam([side*.35,1.7,.4],[side*.52,1.1,-.05],.15,'#334e40',lean);box(side*.5,.95,-.05,.25,.25,.5,'#263b31',lean);}const helmet=sphere(0,2.8,.1,.43,'#f2dfb1',lean);box(0,2.82,-.27,.65,.2,.16,'#28483e',helmet);helmet.children[0].position.set(0,0,-.36);

// Metallic engine, brake discs, sculpted fairings and fork springs.
const chrome=new T.MeshStandardMaterial({color:'#c3d2cf',metalness:.85,roughness:.25});
const rubber=new T.MeshStandardMaterial({color:'#172521',roughness:.95});
const paint=new T.MeshPhysicalMaterial({color:'#dd5a30',metalness:.32,roughness:.28,clearcoat:1,clearcoatRoughness:.2});
tank.geometry.dispose();tank.geometry=new T.SphereGeometry(.5,24,16);tank.scale.set(.85,.6,1.15);tank.material=paint;
helmet.geometry.dispose();helmet.geometry=new T.SphereGeometry(.43,24,18);helmet.material=new T.MeshPhysicalMaterial({color:'#f2e1bf',metalness:.2,roughness:.25,clearcoat:1});
helmet.children[0].material=new T.MeshPhysicalMaterial({color:'#152d30',metalness:.6,roughness:.12,clearcoat:1});
for(let i=0;i<7;i++){const fin=box(0,.92+i*.045,.1,.76,.022,.55,'#a8b6ae',lean);fin.material=chrome;}
for(const x of [-.28,.28]){const pipe=beam([x,1.15,.2],[x,.87,.85],.08,'#a8b6ae',lean);pipe.material=chrome;}
const exhaust=beam([.52,.67,.3],[.52,.8,1.5],.11,'#a8b6ae',lean);exhaust.material=chrome;
const outlet=cylinder(.52,.8,1.5,.085,.06,'#182b25',lean);outlet.rotation.x=Math.PI/2;
for(const g of [front,rear]){const disc=mesh(new T.CylinderGeometry(.35,.35,.035,24),'#a5b7b0',g.userData.spin);disc.rotation.z=Math.PI/2;disc.position.x=.12;disc.material=chrome;const caliper=box(.18,.7,-.28,.14,.22,.15,'#d97042',g);}
for(const side of [-1,1]){const spring=mesh(new T.TorusGeometry(.1,.022,5,12,Math.PI*1.85),'#c3d2cf',lean);for(let i=0;i<6;i++){const coil=spring.clone();coil.position.set(side*.24,.8+i*.055,.72);coil.rotation.x=Math.PI/2;lean.add(coil);}spring.visible=false;
const mirror=beam([side*.5,1.9,-.8],[side*.8,2.28,-.8],.025,'#b7c5b9',lean);mirror.material=chrome;const glass=sphere(side*.8,2.3,-.8,.15,'#a7c7c2',lean);glass.scale.set(1.4,.75,.25);glass.material=chrome;}
const frontFender=mesh(new T.TorusGeometry(.75,.09,7,24,Math.PI*.85),'#e27241',front);frontFender.rotation.y=Math.PI/2;frontFender.rotation.z=.22;frontFender.position.y=.6;frontFender.material=paint;
box(0,1.75,.36,.73,.07,.12,'#f4d5a0',lean);box(0,2.06,.62,.45,.6,.02,'#f6d4a0',lean);
const tailLight=new T.PointLight('#ff5630',1.8,3);tailLight.position.set(0,1.3,1.35);lean.add(tailLight);

const headlight=new T.SpotLight('#ffe1a1',14,22,.45,.7,1.2);headlight.position.set(0,1.5,-1);headlight.target.position.set(0,.2,-10);lean.add(headlight,headlight.target);
state.stops.forEach(s=>{const label=textSprite(s[1]+'  +',s[3],6,s[4],9);label.userData.section=s[0];labels.push(label);pickables.push(label);const ring=mesh(new T.TorusGeometry(2.1,.08,5,36),'#f5cf81');ring.rotation.x=-Math.PI/2;ring.position.set(s[3],.2,s[4]+5);});
const badge=mesh(new T.OctahedronGeometry(.65),'#ffd06f');badge.position.set(10,1.7,11);const shadowDisc=mesh(new T.CircleGeometry(.8,16),'#b4a775');shadowDisc.rotation.x=-Math.PI/2;shadowDisc.position.set(10,.09,11);

// A procedural sunset sky keeps the scene self-contained and works offline.
const skyMesh=new T.Mesh(new T.SphereGeometry(180,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color('#7d9ba4')},bottom:{value:new T.Color('#f2cca1')}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top;uniform vec3 bottom;varying vec3 v;void main(){float h=clamp(normalize(v).y*.9+.15,0.,1.);gl_FragColor=vec4(mix(bottom,top,h),1.);}'}));scene.add(skyMesh);
const sunDisc=new T.Mesh(new T.SphereGeometry(7,24,16),new T.MeshBasicMaterial({color:'#ffe4ad',fog:false}));sunDisc.position.set(-105,32,55);scene.add(sunDisc);
function noiseTexture(base,spots){const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d');cx.fillStyle=base;cx.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const n=Math.sin(i*127.1)*43758.5453;cx.fillStyle=spots[i%spots.length];cx.fillRect((n-Math.floor(n))*256,(Math.sin(i*71.7)*.5+.5)*256,1+i%2,1);}const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(12,12);tex.colorSpace=T.SRGBColorSpace;return tex;}
road.material=mat('#4f625b').clone();road.material.map=noiseTexture('#53605b',['#69736b','#414f49','#778077']);road.material.roughness=.98;
ground.material=mat('#a3b67a').clone();ground.material.map=noiseTexture('#9aab72',['#acba80','#8f9e66','#b0b986']);
lake.material=new T.MeshPhysicalMaterial({color:'#679a91',metalness:.35,roughness:.2,clearcoat:1});
const ripples=[];for(let i=0;i<5;i++){const r=new T.Mesh(new T.RingGeometry(1,1.025,48),new T.MeshBasicMaterial({color:'#d7e4cb',transparent:true,opacity:.25,side:T.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.set(10,.105+i*.001,4);scene.add(r);ripples.push(r);}
// Instanced meadow tufts add detail without hundreds of draw calls.
const grass=new T.InstancedMesh(new T.ConeGeometry(.14,.48,3),mat('#718650'),600);const dummy=new T.Object3D();for(let i=0;i<600;i++){const a=i*2.39996,r=4+(i%97)*.51;let x=Math.sin(a)*r,z=Math.cos(a)*r;if((r>27&&r<38)||state.stops.some(s=>Math.hypot(x-s[3],z-s[4])<9)||Math.hypot(x-10,(z-4)*1.4)<8){dummy.position.set(0,-9,0);}else dummy.position.set(x,.25,z);dummy.rotation.y=a;dummy.scale.setScalar(.6+(i%7)*.12);dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);}scene.add(grass);
// Wind in the upper branches, birds overhead and warm roadside lamps.
const foliage=[];scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='ConeGeometry'&&o.position.y>2&&o.geometry.parameters.radius<4)foliage.push({mesh:o,angle:o.rotation.z});});
const birds=[];for(let i=0;i<5;i++){const g=new T.Group();const left=box(-.3,0,0,.65,.035,.16,'#43554e',g),right=box(.3,0,0,.65,.035,.16,'#43554e',g);scene.add(g);birds.push({g,left,right,phase:i*1.4});}
for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=37;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(state.stops.some(s=>Math.hypot(x-s[3],z-s[4])<8))continue;cylinder(x,1.3,z,.055,2.6,'#58685b');const bulb=sphere(x,2.65,z,.16,'#ffe1a2');bulb.material=new T.MeshStandardMaterial({color:'#ffe2ae',emissive:'#ffc16c',emissiveIntensity:1.5});}
// Fixed particle pool: no geometry allocation during driving.
const puffCanvas=document.createElement('canvas');puffCanvas.width=puffCanvas.height=32;const pc=puffCanvas.getContext('2d');pc.fillStyle='#ffffff';pc.beginPath();pc.arc(16,16,14,0,Math.PI*2);pc.fill();const puffTexture=new T.CanvasTexture(puffCanvas);
const particleCount=64,positions=new Float32Array(particleCount*3),colors=new Float32Array(particleCount*3);const lives=new Float32Array(particleCount);for(let i=0;i<particleCount;i++)positions[i*3+1]=-20;
const particleGeo=new T.BufferGeometry();particleGeo.setAttribute('position',new T.BufferAttribute(positions,3));particleGeo.setAttribute('color',new T.BufferAttribute(colors,3));const puffs=new T.Points(particleGeo,new T.PointsMaterial({size:.42,map:puffTexture,transparent:true,opacity:.25,depthWrite:false,vertexColors:true}));puffs.frustumCulled=false;scene.add(puffs);let particleCursor=0,emitClock=0;
function animateDetails(delta,riding){const active=!state.reduced&&!state.paused;grass.visible=!state.low;birds.forEach(b=>b.g.visible=!state.low);puffs.visible=active&&!state.low;const moving=riding?Math.abs(speed):0;
if(active){
// Slow golden-hour arc; shadows and light follow the visible sun.
const solarPhase=elapsed*.012,solarAngle=-1.1+Math.sin(solarPhase)*.65;
sunDisc.position.set(Math.sin(solarAngle)*118,28+Math.cos(solarPhase)*15,Math.cos(solarAngle)*118);
sun.position.copy(sunDisc.position).multiplyScalar(.4);
sun.intensity=2.5+(sunDisc.position.y/43)*.7;
sun.color.setHSL(.085,.65,.8+sunDisc.position.y*.002);
const bounce=Math.sin(elapsed*(8+moving))*Math.min(moving*.003,.035);lean.position.y=bounce;lean.rotation.x=T.MathUtils.lerp(lean.rotation.x,riding?(state.keys.w?-.035:state.keys.s?.05:0):0,.07);torso.rotation.x=-.25-moving*.008+Math.sin(elapsed*2)*.008;helmet.rotation.x=-moving*.003;headlight.intensity=14+Math.sin(elapsed*7)*.25;
foliage.forEach((f,i)=>f.mesh.rotation.z=f.angle+Math.sin(elapsed*1.4+i)*.025);birds.forEach((b,i)=>{const a=elapsed*.07+b.phase;b.g.position.set(Math.sin(a)*25,15+i*.8,Math.cos(a)*22);b.g.rotation.y=-a;b.left.rotation.z=Math.sin(elapsed*6+i)*.4;b.right.rotation.z=-b.left.rotation.z;});ripples.forEach((r,i)=>{const phase=(elapsed*.15+i*.2)%1;r.scale.setScalar(.6+phase*5);r.material.opacity=(1-phase)*.15;});
if(!state.low){emitClock+=delta;const interval=moving>2?.06:.2;if(emitClock>interval){emitClock=0;const i=particleCursor++%particleCount;positions[i*3]=state.bike.x+Math.sin(yaw)*1.5;positions[i*3+1]=moving>2?.3:.85;positions[i*3+2]=state.bike.z+Math.cos(yaw)*1.5;lives[i]=1;colors.set(moving>2?[.66,.53,.36]:[.7,.76,.72],i*3);}for(let i=0;i<particleCount;i++){if(lives[i]>0){lives[i]-=delta*.8;positions[i*3]+=(Math.sin(i*7)*.2+Math.sin(yaw)*moving*.04)*delta;positions[i*3+1]+=delta*.35;positions[i*3+2]+=Math.cos(i*3)*delta*.15;if(lives[i]<=0)positions[i*3+1]=-20;}}particleGeo.attributes.position.needsUpdate=true;particleGeo.attributes.color.needsUpdate=true;}
}else{lean.position.y=0;lean.rotation.x=0;torso.rotation.x=-.25;helmet.rotation.x=0;}}

// Input: acceleration and steering, click-to-ride, orbit by dragging, pinch/scroll zoom.
let speed=0,yaw=Math.PI,orbit=.5,pitch=.55,distance=13,target=null,drag=null,previousMode='home',oldLow=false,elapsed=0;const ray=new T.Raycaster(),pointer=new T.Vector2(),plane=new T.Plane(new T.Vector3(0,1,0),0);const look=new T.Vector3(),desired=new T.Vector3();
let navigation=null;
window.prepareAssembly=()=>{navigation=null;target=null;speed=0;yaw=0;camera.clearViewOffset();};
window.startRide=()=>{navigation=null;speed=0;yaw=Math.PI;state.bike.x=-34;state.bike.z=-22;orbit=.5;target=null;};

window.travelTo=id=>{const stop=state.stops.find(s=>s[0]===id);if(!stop)return;
const from=Math.atan2(state.bike.x,state.bike.z),to=Math.atan2(stop[3],stop[4]);let arc=T.MathUtils.euclideanModulo(to-from+Math.PI,Math.PI*2)-Math.PI;
const points=[new T.Vector3(Math.sin(from)*32.5,0,Math.cos(from)*32.5)];for(let i=1;i<=Math.ceil(Math.abs(arc)/.12);i++){let angle=from+arc*i/Math.ceil(Math.abs(arc)/.12);points.push(new T.Vector3(Math.sin(angle)*32.5,0,Math.cos(angle)*32.5));}points.push(new T.Vector3(stop[3],0,stop[4]+5));navigation={points,id};target=null;state.toast('Guided ride to '+stop[1]+'. Use any riding control to take over.');};
function updateNavigation(dt){if(!navigation||state.paused)return;if(state.mode!=='ride'){navigation=null;return;}if(Object.values(state.keys).some(Boolean)){navigation=null;speed=0;return;}
const p=navigation.points[0],dx=p.x-state.bike.x,dz=p.z-state.bike.z,dist=Math.hypot(dx,dz),step=Math.min(6*dt,dist);if(dist>.01){state.bike.x+=dx/dist*step;state.bike.z+=dz/dist*step;const wanted=Math.atan2(-dx,-dz),diff=T.MathUtils.euclideanModulo(wanted-yaw+Math.PI,Math.PI*2)-Math.PI;yaw+=diff*Math.min(1,dt*8);speed=6;}if(dist<.2){navigation.points.shift();if(!navigation.points.length){let id=navigation.id;navigation=null;speed=0;state.openSection(id);}}}

window.resetCamera=()=>{orbit=.5;pitch=.55;distance=13;target=null;};document.querySelector('#resetcamera').onclick=window.resetCamera;
canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);};canvas.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag.lastX,dy=e.clientY-drag.lastY;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;if(drag.moved){orbit-=dx*.006;pitch=T.MathUtils.clamp(pitch+dy*.004,.2,1.1);}drag.lastX=e.clientX;drag.lastY=e.clientY;};canvas.onpointercancel=()=>drag=null;canvas.onpointerup=e=>{if(drag&&!drag.moved&&state.mode==='ride'){navigation=null;speed=0;pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(pickables.filter(o=>o.visible));if(hits.length)state.openSection(hits[0].object.userData.section);else{const p=new T.Vector3();if(ray.ray.intersectPlane(plane,p)&&Math.hypot(p.x,p.z)<54)target=p;}}drag=null;};canvas.addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance+e.deltaY*.015,7,27);},{passive:false});addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&state.mode==='ride'&&!state.paused&&Math.hypot(state.nearest()[3]-state.bike.x,state.nearest()[4]-state.bike.z)<10)state.openSection(state.nearest()[0]);});
const map=document.querySelector('#minimap'),mc=map.getContext('2d');function drawMap(){mc.clearRect(0,0,180,180);mc.fillStyle='#244738';mc.beginPath();mc.arc(90,90,86,0,7);mc.fill();mc.strokeStyle='#9caa80';mc.lineWidth=10;mc.beginPath();mc.arc(90,90,51,0,7);mc.stroke();state.stops.forEach((s,i)=>{mc.fillStyle='#ffb76d';mc.beginPath();mc.arc(90+s[3]*1.5,90+s[4]*1.5,3.5,0,7);mc.fill();});mc.save();mc.translate(90+state.bike.x*1.5,90+state.bike.z*1.5);mc.rotate(yaw);mc.fillStyle='#fff6d7';mc.beginPath();mc.moveTo(0,-6);mc.lineTo(4,4);mc.lineTo(-4,4);mc.fill();mc.restore();}
window.resizeWorld=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,state.low?1:1.75));};addEventListener('resize',window.resizeWorld);
let last=performance.now(),frames=0;function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;frames++;if(state.low&&frames%2===0)return;const delta=state.low?Math.min(dt*2,.08):dt;elapsed+=state.reduced?0:delta;
if(state.low!==oldLow){oldLow=state.low;renderer.shadowMap.enabled=!oldLow;window.resizeWorld();scene.traverse(m=>{if(m.isMesh)m.material.needsUpdate=true;});}
if(state.mode!==previousMode){if(state.mode==='ride'){target=null;speed=0;}previousMode=state.mode;}
const riding=state.mode==='ride';if(riding&&!state.paused&&!navigation){const k=state.keys,throttle=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0),steer=(k.a||k.arrowleft?1:0)-(k.d||k.arrowright?1:0);if(throttle||steer)target=null;let accel=throttle,turn=steer;if(target){const dx=target.x-state.bike.x,dz=target.z-state.bike.z;const desiredYaw=Math.atan2(-dx,-dz);const diff=T.MathUtils.euclideanModulo(desiredYaw-yaw+Math.PI,Math.PI*2)-Math.PI;turn=T.MathUtils.clamp(diff*1.8,-1,1);accel=Math.hypot(dx,dz)>1?Math.max(.25,1-Math.abs(diff)/Math.PI):0;if(Math.hypot(dx,dz)<1){target=null;speed*=.7;}}
speed=T.MathUtils.clamp(speed+accel*delta*9,-5,15);if(!accel)speed*=Math.pow(.2,delta);yaw+=turn*delta*(.7+Math.min(Math.abs(speed),10)*.13)*(speed<-.1?-1:1);let nx=state.bike.x-Math.sin(yaw)*speed*delta,nz=state.bike.z-Math.cos(yaw)*speed*delta;const blocked=colliders.some(o=>Math.hypot(nx-o.x,nz-o.z)<o.r+.55);if(!blocked&&Math.hypot(nx,nz)<54){state.bike.x=nx;state.bike.z=nz;}else{speed*=-.25;target=null;}lean.rotation.z=T.MathUtils.lerp(lean.rotation.z,state.reduced?0:turn*Math.min(Math.abs(speed)*.025,.22),.12);state.engine(speed);if(Math.hypot(state.bike.x-10,state.bike.z-11)<2)state.collect();
}else if(!navigation)speed*=.9;
updateNavigation(delta);
rider.position.set(state.bike.x,groundY,state.bike.z);rider.rotation.y=yaw;front.position.x=T.MathUtils.lerp(front.position.x,state.mode==='assembly'&&state.step<1?2.4:0,.12);tank.position.y=T.MathUtils.lerp(tank.position.y,state.mode==='assembly'&&state.step<2?2.6:1.55,.12);helmet.visible=state.mode!=='assembly'||state.step>=3;front.userData.spin.rotation.x-=speed*delta;rear.userData.spin.rotation.x-=speed*delta;
if(riding){look.set(state.bike.x,1.5,state.bike.z);const angle=yaw+orbit;desired.set(look.x+Math.sin(angle)*distance,look.y+distance*Math.sin(pitch),look.z+Math.cos(angle)*distance);camera.position.lerp(desired,state.reduced?1:1-Math.exp(-delta*4));camera.lookAt(look);const s=state.nearest(),near=Math.hypot(s[3]-state.bike.x,s[4]-state.bike.z)<10;const btn=document.querySelector('#nearby');btn.textContent=near?'Explore '+s[1]+' · E':'Roadbook · choose a destination';btn.onclick=()=>near?state.openSection(s[0]):document.querySelector('#destinations').showModal();document.querySelector('#speedometer strong').textContent=Math.round(Math.abs(speed)*4);drawMap();}else{const close=state.mode==='assembly';look.set(close?state.bike.x:gx,close?1.5:1.6,close?state.bike.z:gz);desired.set((close?state.bike.x:gx)+(close?6:14),close?4.8:11,(close?state.bike.z:gz)+(close?8:19));camera.position.lerp(desired,1-Math.exp(-delta*3));camera.lookAt(look);if(innerWidth>760){camera.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);}else camera.clearViewOffset();}if(riding)camera.clearViewOffset();
if(!state.reduced){clouds.forEach((g,i)=>{g.position.x+=delta*.3;if(g.position.x>90)g.position.x=-90;});flags.forEach(f=>{let p=f.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(elapsed*3+p.getX(i)*3)*.12*(p.getX(i)+.85));p.needsUpdate=true;});badge.rotation.y=elapsed;badge.position.y=1.7+Math.sin(elapsed*2)*.2;}badge.visible=!state.collected;
const ranked=labels.map(label=>({label,d:label.position.distanceTo(camera.position)})).sort((a,b)=>a.d-b.d);
ranked.forEach(({label,d},i)=>{label.visible=riding&&!state.paused&&i===0&&d<23;label.scale.setScalar(1);label.scale.set(d<18?7:5.5,d<18?1.75:1.375,1);});
animateDetails(delta,riding);renderer.render(scene,camera);if(frames===2){document.querySelector('#loading')?.remove();}}
camera.position.set(gx+14,12,gz+19);requestAnimationFrame(animate);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('3D rendering paused. Reload to restart, or use Destinations.');});
})();


