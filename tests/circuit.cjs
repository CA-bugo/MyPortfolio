// Scene/interaction smoke test: real Three.js geometry; only DOM and GPU renderer mocked.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements=new Map(),events={},stored=new Map();let callback,now=0,opened=[];
function element(id){if(!elements.has(id))elements.set(id,{value:'',textContent:'',hidden:false,open:false,width:180,height:180,addEventListener(type,fn){(this.events??={})[type]=fn;},showModal(){this.open=true;},remove(){this.removed=true;},getContext(){return new Proxy({},{get:(o,k)=>o[k]??(()=>{}) ,set:(o,k,v)=>(o[k]=v,true)});}});return elements.get(id);}
const document={querySelector:element,querySelectorAll:()=>[],createElement:()=>element('canvas'+elements.size)};
const ctx={console,document,innerWidth:1280,innerHeight:800,devicePixelRatio:1,performance:{now:()=>now},requestAnimationFrame:fn=>callback=fn,addEventListener:(k,fn)=>events[k]=fn,localStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)},MutationObserver:class{observe(){}}};ctx.window=ctx;
vm.createContext(ctx);vm.runInContext(fs.readFileSync('vendor/three.min.js','utf8'),ctx);
ctx.THREE.WebGLRenderer=class{constructor(){this.shadowMap={};}setPixelRatio(){}setSize(){}render(scene){scene.updateMatrixWorld(true);scene.traverse(o=>{for(const n of o.matrixWorld.elements)assert(Number.isFinite(n),'finite world matrix');});}};
let mode='home',step=0,keys={};const stops=[['about','Rider profile','Team hospitality',-26,15],['projects','Selected work','Engineering bay',-13,15],['skills','Skills','Telemetry',0,15],['experience','Experience','Archive',13,15],['contact','Contact','Media',26,15],['resume','Resume','Office',39,15]];
ctx.portfolioWorld={get mode(){return mode;},get step(){return step;},get paused(){return [...elements.values()].some(e=>e.open);},reduced:false,low:false,bike:{x:0,z:0},keys,stops,engine(){},toast(){},openSection(id){opened.push(id);element('#panel').open=true;}};
vm.runInContext(fs.readFileSync('world.js','utf8'),ctx);
function tick(count=1){for(let i=0;i<count;i++){now+=16;callback(now);}}
tick(2);assert(element('#loading').removed);assert(ctx.circuitDebug.scene.children.length>100);
mode='ride';ctx.startRide();tick();assert.equal(ctx.circuitDebug.mounted,true);
ctx.circuitDebug.customize();assert(element('#customizer').open);element('#customizer').open=false;
element('#paintcolor').value='#123456';element('#paintcolor').events.input({target:element('#paintcolor')});assert.equal(ctx.circuitDebug.setup.paint,'#123456');assert(stored.has('lastlight-bike-v1'));
ctx.circuitDebug.toggleMount();assert.equal(ctx.circuitDebug.mounted,false);keys.w=true;tick(20);keys.w=false;assert(ctx.circuitDebug.position.z<14);ctx.circuitDebug.toggleMount();assert.equal(ctx.circuitDebug.mounted,true);
for(const s of stops){ctx.travelTo(s[0]);tick();assert.equal(opened.at(-1),s[0]);element('#panel').open=false;const count=opened.length;tick(5);assert.equal(opened.length,count,'closed zone does not reopen until exit');}
const p=ctx.portfolioWorld.bike;p.x=0;p.z=0;tick();p.x=39;p.z=15;tick();assert.equal(opened.at(-1),'resume');element('#panel').open=false;
ctx.circuitDebug.customize();assert.equal(element('#customizer').open,false,'customization restricted to pit');
ctx.startRide();ctx.circuitDebug.toggleMount();p.x=0;p.z=0;ctx.circuitDebug.toggleMount();assert.equal(ctx.circuitDebug.mounted,false,'mount requires proximity to bike');
ctx.startRide();const route=ctx.circuitDebug.curve;function at(t){const v=route.getPointAt((t+1)%1);p.x=v.x;p.z=v.z;tick();}at(.14);tick(330);at(.16);for(let i=1;i<=360;i++)at(.16+i/360);assert(element('#lapcount').textContent.startsWith('LAP 2'),'complete forward asphalt lap counts');
step=1;mode='assembly';tick();ctx.portfolioWorld.low=true;ctx.resizeWorld();ctx.portfolioWorld.reduced=true;tick();
console.log('PASS: scene geometry/transforms, assembly, ride/walk/mount proximity, pit restriction, saved customization, six zone arrivals, exit/re-entry, motion/quality modes.');
