'use strict';
const furnitureCategories=[
  {name:'Beds',choice:'a bed',slug:'beds',types:['Bed']},
  {name:'Tables & desks',choice:'a table or desk',slug:'tables-and-desks',types:['Coffee table','Desk']},
  {name:'Couches',choice:'a couch',slug:'couches',types:['Sofa']},
  {name:'Chairs',choice:'a chair',slug:'chairs',types:['Armchair']},
  {name:'Shelves',choice:'a shelf',slug:'shelves',types:['Bookcase']}
];
const category=furnitureCategories.find(entry=>entry.slug===document.body.dataset.category);
document.getElementById('app').innerHTML=category?"<header><a class=\"roomform-home\" href=\"./\" aria-label=\"Roomform room planner\"><strong>Room<span>form</span></strong></a></header>\n<main class=\"browse\">\n<div class=\"browse-heading\"><h1 id=\"catalogTitle\"></h1><p id=\"catalogCount\" aria-live=\"polite\"></p></div>\n<div class=\"browse-layout\">\n<aside class=\"panel browse-filters\" aria-labelledby=\"filterHeading\">\n<h2 id=\"filterHeading\">Filters</h2>\n<label>Search<input id=\"productSearch\" type=\"search\" placeholder=\"Name or article number\"></label>\n<button id=\"clearFilters\" type=\"button\" class=\"full\">Clear filters</button>\n</aside>\n<section class=\"panel browse-results\" aria-label=\"Furniture results\">\n<div class=\"browse-columns\" aria-hidden=\"true\"><span>Furniture</span><span>Width</span><span>Depth</span><span>Height</span><span></span></div>\n<ul id=\"products\" class=\"browse-list\"></ul>\n<p id=\"noProducts\" class=\"browse-empty\" hidden>No items match your filters.</p>\n<p class=\"browse-status\" id=\"status\" role=\"status\"></p>\n</section>\n</div></main>":"<header><strong>Room<span>form</span></strong><small>3D room planner</small></header>\n<main>\n<div class=\"intro\"><div><h1>Plan your room</h1><p>Set your measurements, arrange furniture, and check what fits.</p></div><div class=\"actions\"><button id=\"export\">Export layout</button><button id=\"import\">Open layout</button><input id=\"file\" type=\"file\" accept=\".json,application/json\" hidden></div></div>\n<div class=\"layout\">\n<aside class=\"panel\"><h2>Room dimensions</h2>\n<label>Units<select id=\"units\"><option value=\"cm\">Centimeters (cm)</option><option value=\"in\">Inches (in)</option></select></label>\n<div class=\"fields space\" id=\"roomFields\"></div>\n<div class=\"line\"></div><section aria-labelledby=\"additionsTitle\"><h2 id=\"additionsTitle\">Details</h2>\n<div class=\"addition-buttons\"><button id=\"addDoor\" type=\"button\">Door</button><button id=\"addWindow\" type=\"button\">Window</button></div>\n<div class=\"addition-buttons space\"><label>Ceiling light<select id=\"lightType\"><option value=\"flush\">Flush mount</option><option value=\"pendant\">Pendant</option></select></label><button id=\"addLight\" type=\"button\">+ Add</button></div>\n<ul id=\"additionList\" aria-label=\"Room additions\"></ul><p id=\"additionsEmpty\" class=\"picker-note\" hidden>No additions yet.</p><div id=\"additionEditor\"></div></section>\n</aside>\n<section class=\"stage\" aria-label=\"Room preview\"><div class=\"toolbar\"><strong id=\"roomSize\"></strong><div class=\"tools\"><button id=\"perspective\" aria-pressed=\"true\">3D</button><button id=\"top\" aria-pressed=\"false\">Top</button><button id=\"left\" aria-label=\"Orbit left\">↶</button><button id=\"right\" aria-label=\"Orbit right\">↷</button><button id=\"minus\" aria-label=\"Zoom out\">−</button><button id=\"plus\" aria-label=\"Zoom in\">+</button><output id=\"zoomLevel\" aria-label=\"Room zoom\">100%</output></div></div>\n<div class=\"viewport\"><canvas id=\"scene\" aria-label=\"Interactive 3D furniture layout\"></canvas><div class=\"piece-tooltip\" id=\"sceneTooltip\" hidden><strong></strong><small></small></div></div>\n<div class=\"footer\"><span><span class=\"mouse-help\">Drag items to move · right-drag to orbit · scroll to zoom</span><span class=\"touch-help\">Drag items to move · drag empty space to orbit in 3D</span></span><span id=\"fit\" class=\"badge\" aria-live=\"polite\"></span></div></section>\n<aside class=\"panel inspector\"><h2>Room map</h2><div class=\"map-viewport\"><svg id=\"roomMap\" viewBox=\"0 0 240 156\" role=\"group\" aria-label=\"Top-down room map\"><rect id=\"mapFloor\" fill=\"#e1cbb0\" stroke=\"#a98969\"></rect><g id=\"mapPieces\"></g><g id=\"mapAdditions\" aria-hidden=\"true\"></g></svg><div class=\"piece-tooltip\" id=\"mapTooltip\" hidden><strong></strong><small></small></div></div>\n<div class=\"line\"></div><section aria-labelledby=\"pickerTitle\"><h2 class=\"picker-head\" id=\"pickerTitle\">Pick furniture</h2><ul class=\"category-list\" id=\"categoryList\"></ul></section>\n<div class=\"line\"></div><details class=\"edit-details\" id=\"editDetails\" hidden><summary>Adjust selected piece</summary><div id=\"editor\"></div></details></aside>\n</div><p class=\"space\" id=\"status\" role=\"status\"></p>\n</main>";
const el = id => document.getElementById(id);
const catalog = {
  Sofa:[210,92,86,'#a77c61'], Armchair:[86,86,92,'#839274'],
  'Coffee table':[110,57,43,'#927357'], Bed:[158,208,103,'#a3a18b'],
  Desk:[125,62,76,'#997a5a'], Bookcase:[82,34,175,'#82735e'],
  'Custom piece':[80,60,75,'#85938b']
};
const furnitureProducts = [
  {name:'KLIPPAN', description:'Loveseat · Vissle gray', sku:'090.106.17', manufacturer:'IKEA', materials:["Plywood","Particleboard","Fiberboard","Metal","Fabric"], slug:'klippan-loveseat-vissle-gray-s09010617', type:'Sofa', price:349, rating:3.9, inches:[70.875,34.625,26], color:'#858787'},
  {name:'DYVLINGE', description:'Swivel chair · Kelinge green', sku:'305.708.38', manufacturer:'IKEA', materials:["Metal","Fabric","Plastic"], slug:'dyvlinge-swivel-chair-kelinge-green-30570838', type:'Armchair', price:199, rating:4.5, inches:[24.75,29.5,26.75], color:'#697c4d'},
  {name:'LACK', description:'Coffee table · black-brown', sku:'401.042.94', manufacturer:'IKEA', materials:["Particleboard","Fiberboard"], slug:'lack-coffee-table-black-brown-40104294', type:'Coffee table', price:29.99, rating:4.5, inches:[35.375,21.625,17.75], color:'#554b41'},
  {name:'MALM', description:'Bed frame · queen, white', sku:'902.494.83', manufacturer:'IKEA', materials:["Particleboard","Fiberboard"], slug:'malm-bed-frame-white-90249483', type:'Bed', bedSize:'Queen', price:234, rating:3.9, inches:[66.125,83.125,39.375], color:'#dcd6c9'},
  {name:'MICKE', description:'Desk · black-brown', sku:'102.447.43', manufacturer:'IKEA', materials:["Particleboard","Fiberboard","Metal"], slug:'micke-desk-black-brown-10244743', type:'Desk', price:109.99, rating:4.5, inches:[41.375,19.625,29.5], color:'#51463d'},
  {name:'BILLY', description:'Bookcase · white', sku:'205.220.46', manufacturer:'IKEA', materials:["Particleboard","Fiberboard"], slug:'billy-bookcase-white-20522046', type:'Bookcase', price:65, rating:4.5, inches:[31.5,11,79.5], color:'#ddd8ce'},
  {name:'KALLAX', description:'Shelf unit · white', sku:'206.316.39', manufacturer:'IKEA', materials:["Particleboard","Fiberboard"], slug:'kallax-shelf-unit-white-20631639', type:'Bookcase', price:49.99, rating:4.7, inches:[30.125,15.375,30.125], color:'#e1dbcf'},
  {"name":"Hennington","description":"Upholstered bed · king, bisque","sku":"APK-B756-KUB","manufacturer":"Ashley","url":"https://www.ashleyfurniture.com/p/hennington_king_upholstered_bed/APK-B756-KUB.html","type":"Bed","price":1499.99,"inches":[83.63,89.75,60],"color":"#c9b9a2","materials":["Fabric"],"rating":5,"bedSize":"King"},
  {"name":"Porter","description":"Panel bed · king, rustic brown","sku":"APK-B697-KPB","manufacturer":"Ashley","url":"https://www.ashleyfurniture.com/p/porter_king_panel_bed/APK-B697-KPB.html","type":"Bed","price":999.99,"inches":[83.75,88.75,60.25],"color":"#74513b","materials":[],"rating":4.7,"bedSize":"King"},
  {"name":"Telluride","description":"Executive desk · dark wood","sku":"375219877","manufacturer":"Raymour & Flanigan","url":"https://www.raymourflanigan.com/home-office/office-desks/telluride-executive-desk-375219877","type":"Desk","price":4659.95,"inches":[76,36,30],"color":"#563c32","materials":[],"rating":4.7},
  {"name":"Sauder Palladia","description":"Executive desk · Wind Oak","sku":"69001212","manufacturer":"Berkshire Hathaway","url":"https://www.nfm.com/sauder-palladia-executive-desk-in-wind-oak-69001212/69001212.html","type":"Desk","price":449.97,"inches":[65.118,29.528,29.606],"color":"#51473c","materials":[]},
  {"name":"Maxton","description":"Coffee table · mid-tone pine","sku":"6110234","manufacturer":"City","url":"https://www.cityfurniture.com/product/6110234/maxton-mid-tone-coffee-table","type":"Coffee table","price":299.95,"inches":[47.25,23.75,18.25],"color":"#967552","materials":["Solid wood"]},
  {"name":"Russe","description":"Swivel accent chair · brown","sku":"18589917","manufacturer":"Rooms To Go","url":"https://www.roomstogo.com/furniture/product/russe-brown-swivel-chair/18589917","type":"Armchair","price":499.99,"inches":[28.5,29,29.5],"color":"#927662","materials":["Fabric"]},
  {"name":"Baylor","description":"Swivel desk chair","sku":"havertys-baylor-desk-chair","manufacturer":"Havertys","url":"https://www.havertys.com/products/product-page/baylor-desk-chair","type":"Armchair","price":999.99,"inches":[25,25,39],"color":"#564434","materials":[],"rating":4},
  {"name":"Contour Cloud Down","description":"6-piece modular sectional · canvas cream","sku":"399747","manufacturer":"Living Spaces","url":"https://www.livingspaces.com/pdp-contour-cloud-132-inch-6-piece-modular-pit-sectional-399747","type":"Sofa","price":8565,"inches":[160,124,24],"color":"#d8cec0","materials":["Fabric"]},
  {"name":"White Arch","description":"Two-door bookcase cabinet · white","sku":"20080973018","manufacturer":"Bob’s Discount","url":"https://www.mybobs.com/home-decor/accent-storage/accent-cabinets-consoles/p/20080973018","type":"Bookcase","price":899,"inches":[39,17,72],"color":"#eeeae3","materials":["Fiberboard","Glass"]},
  {"name":"Montia","description":"Five-shelf bookcase · light brown","sku":"regency-montia-bookcase","manufacturer":"Regency","url":"https://www.regencyfurniture.com/products/montia-bookcase-light-brown","type":"Bookcase","price":429.99,"inches":[58.25,17.25,76.25],"color":"#a3876b","materials":["Fiberboard","Metal"]}
];
const productUrl = product => product.url??('https://www.ikea.com/us/en/p/'+product.slug+'/');
function piece(type,x,z,id=crypto.randomUUID()){
  const [w,d,h,color]=catalog[type];
  return {id,type,name:type,w,d,h,color,x,z,a:0};
}
const initial={room:{w:480,d:380,h:250},unit:'cm',items:[],additions:[],layoutVersion:2};
const additionTypes={
  door:{label:'Door',color:'#87512e'},
  window:{label:'Window',color:'#92bed4'},
  flush:{label:'Flush-mount light',color:'#986a15'},
  pendant:{label:'Pendant light',color:'#986a15'}
};
const wallLabels=['Back wall','Right wall','Front wall','Left wall'];
let selectedAddition;
const isOpening=a=>a.type==='door'||a.type==='window';
const starterIds=new Set(['sofa','chair','table','shelf']);
let state=structuredClone(initial);
try{
  const saved=localStorage.getItem('roomform-v1');
  if(saved){
    state=validate(JSON.parse(saved));
    if(state.layoutVersion!==2){
      state.items=state.items.filter(p=>!starterIds.has(p.id));
      state.layoutVersion=2;
      localStorage.setItem('roomform-v1',JSON.stringify(state));
    }
  }
}catch{}
let selected=state.items[0]?.id, angle=-.55, zoom=1, topView=false;
const canvas=el('scene'), ctx=canvas?.getContext('2d');
let projection, sceneView, hits=[];
let selectedKind,objectClipboard;
let previousLayout=JSON.stringify(state);
let undoLayouts=[];
try{
  const history=JSON.parse(sessionStorage.getItem('roomform-undo')||'null');
  if(history?.current===previousLayout&&Array.isArray(history.layouts))undoLayouts=history.layouts.slice(-30);
}catch{}
function save(recordHistory=true){
  state.layoutVersion=2;
  const next=JSON.stringify(state);
  let saved=false;
  try{
    localStorage.setItem('roomform-v1',next);saved=true;
    el('status').textContent='Saved in this browser';
  }catch{
    el('status').textContent='Browser storage is unavailable. Export your layout to keep a copy.';
    if(category)return false;
  }
  if(next!==previousLayout){
    if(recordHistory){
      undoLayouts.push(previousLayout);
      if(undoLayouts.length>30)undoLayouts.shift();
    }
    previousLayout=next;
    try{sessionStorage.setItem('roomform-undo',JSON.stringify({current:next,layouts:undoLayouts}));}catch{}
  }
  return saved;
}
const factor=()=>state.unit==='in'?2.54:1;
const display=n=>Number((n/factor()).toFixed(2));
const size=n=>display(n)+' '+state.unit;
const current=()=>state.items.find(p=>p.id===selected);
function num(v,min,max){return typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;}
function validate(data){
  if(!data || !['cm','in'].includes(data.unit) || !data.room || !['w','d','h'].every(k=>num(data.room[k],1,10000)) || !Array.isArray(data.items) || data.items.length>150)throw Error('Invalid layout');
  const ids=new Set();
  for(const p of data.items){
    if(!p || !Object.hasOwn(catalog,p.type) || typeof p.id!=='string' || ids.has(p.id) || typeof p.name!=='string' || p.name.length>70 ||
      !/^#[0-9a-f]{6}$/i.test(p.color) || !['w','d','h'].every(k=>num(p[k],1,10000)) || !['x','z','a'].every(k=>num(p[k],-100000,100000)))throw Error('Invalid furniture');
    ids.add(p.id);
  }
  if(data.additions===undefined)data.additions=[];
  if(!Array.isArray(data.additions)||data.additions.length>100)throw Error('Invalid additions');
  const additionIds=new Set();
  for(const a of data.additions){
    if(!a||typeof a.id!=='string'||additionIds.has(a.id)||!Object.hasOwn(additionTypes,a.type)||!num(a.w,1,10000))throw Error('Invalid addition');
    if(a.type==='door')a.sill=0;
    const valid=isOpening(a)
      ? Number.isInteger(a.wall)&&num(a.wall,0,3)&&num(a.offset,0,10000)&&num(a.h,1,10000)&&num(a.sill,0,10000)
      : num(a.x,0,10000)&&num(a.z,0,10000)&&num(a.drop,0,10000)&&(a.type!=='flush'||a.drop===0);
    if(!valid||(a.type==='door'&&a.open!==undefined&&typeof a.open!=='boolean'))throw Error('Invalid addition dimensions');
    if(isOpening(a))a.offset=openingOffset(a,a.offset,data.room);
    additionIds.add(a.id);
  }
  return data;
}
function footprint(p){
  const t=p.a*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[p.x+u*p.w*c/2-v*p.d*s/2,p.z+u*p.w*s/2+v*p.d*c/2]);
}
function overlaps(a,b){
  for(const q of [a,b])for(let i=0;i<2;i++){
    const nx=q[i+1][1]-q[i][1], nz=q[i][0]-q[i+1][0];
    const u=a.map(p=>p[0]*nx+p[1]*nz),v=b.map(p=>p[0]*nx+p[1]*nz);
    if(Math.min(Math.max(...u),Math.max(...v))-Math.max(Math.min(...u),Math.min(...v))<=1e-7)return false;
  }
  return true;
}
function check(){
  const issues=[],bad=new Set(), r=state.room, feet=state.items.map(footprint);
  state.items.forEach((p,i)=>{
    if(feet[i].some(([x,z])=>x<-.000001||z<-.000001||x>r.w+.000001||z>r.d+.000001)){
      issues.push(p.name+' crosses a wall');bad.add(p.id);
    }
    if(p.h>r.h+.000001){issues.push(p.name+' exceeds ceiling height');bad.add(p.id);}
    for(let j=0;j<i;j++)if(overlaps(feet[i],feet[j])){
      const q=state.items[j];issues.push(p.name+' overlaps '+q.name);bad.add(p.id);bad.add(q.id);
    }
  });
  const doorWarnings=[],doorStops=new Map();
  const doors=state.additions.filter(a=>a.type==='door');
  doors.forEach((door,i)=>{
    if(!additionFits(door))return;
    const limit=doorWallLimit(door);
    const blockers=state.items.filter((p,k)=>p.h>door.sill&&swingIntersects(door,feet[k],limit));
    if(!blockers.length)return;
    const warning='Door '+(i+1)+' swing blocked by '+blockers.map(p=>p.name).join(', ');
    issues.push(warning);doorWarnings.push(warning);
    for(const p of blockers)bad.add(p.id);
    let low=0,high=limit;
    const polygons=blockers.map(p=>feet[state.items.indexOf(p)]);
    for(let step=0;step<18;step++){
      const midway=(low+high)/2;
      if(polygons.some(poly=>swingIntersects(door,poly,midway)))high=midway;
      else low=midway;
    }
    doorStops.set(door.id,Math.max(0,low-.15/door.w));
  });
  return {issues,bad,doorWarnings,doorStops};
}
function field(parent,label,val,callback,dimension=true,min=1,max=10000){
  const wrapping=document.createElement('label'),input=document.createElement('input');
  wrapping.append(label,input);input.type='number';input.step='any';
  const f=dimension?factor():1;
  input.min=min/f;input.max=max/f;input.value=dimension?display(val):val;
  input.addEventListener('change',()=>{
    if(input.value!==''&&num(input.valueAsNumber*f,min-.00001,max+.00001)){
      callback(Math.max(min,Math.min(max,input.valueAsNumber*f)));save();refresh();
    }else input.value=dimension?display(val):val;
  });
  parent.append(wrapping);
}
function button(label,fn,className=''){
  const b=document.createElement('button');b.textContent=label;b.className=className;b.onclick=fn;return b;
}
let returningToRoom=false;
function add(type,product){
  if(returningToRoom)return;
  if(state.items.length>=150){el('status').textContent='This layout supports up to 150 items.';return;}
  const p=piece(type,state.room.w/2,state.room.d/2);
  if(product){
    const [w,d,h]=product.inches.map(inches=>inches*2.54);
    Object.assign(p,{w,d,h,name:product.name+' '+product.description.split(' · ')[0],color:product.color,sku:product.sku});
  }
  state.items.push(p);
  const saved=save();
  if(category){
    if(saved){
      returningToRoom=true;
      location.assign(document.baseURI);
    }else{
      state.items.pop();
      el('status').textContent='Could not add this item because browser storage is unavailable.';
    }
    return;
  }
  selected=p.id;
  refresh();
  if(!product)el('editDetails').open=true;
}
function wallLength(wall,room=state.room){return wall%2?room.d:room.w;}
function openingOffset(a,offset=a.offset,room=state.room){
  return clamp(offset,0,Math.max(0,wallLength(a.wall,room)-a.w));
}
function wallPoint(wall,distance,y){
  const {w,d}=state.room;
  if(wall===0)return [distance,y,0];
  if(wall===1)return [w,y,distance];
  if(wall===2)return [distance,y,d];
  return [0,y,distance];
}
const roomOutline='#a98969';
function doorWallLimit(a){
  const {w,d}=state.room;
  const depth=a.wall%2?w:d;
  if(depth<a.w)return Math.asin(depth/a.w);
  return Math.acos(-Math.min(1,a.offset/a.w));
}
function swingIntersects(a,foot,angle){
  const [hx,,hz]=wallPoint(a.wall,a.offset,0);
  const [dx,dz]=[[0,1],[-1,0],[0,-1],[1,0]][a.wall];
  const polygon=foot.map(([x,z])=>a.wall%2?[(z-hz),(x-hx)*dx]:[(x-hx),(z-hz)*dz]);
  // Clip the footprint to the two radial boundaries of the inward sector.
  const clip=(points,signedDistance)=>points.flatMap((p,i)=>{
    const q=points[(i+1)%points.length],u=signedDistance(p),v=signedDistance(q);
    const result=u>=0?[p]:[];
    if((u>=0)!==(v>=0))result.push(p.map((n,k)=>n+(q[k]-n)*u/(u-v)));
    return result;
  });
  const s=Math.sin(angle),c=Math.cos(angle);
  const inside=clip(clip(polygon,([,y])=>y),([x,y])=>s*x-c*y);
  return inside.some(([x,y],i)=>{
    const [u,v]=inside[(i+1)%inside.length],ex=u-x,ey=v-y;
    const t=ex||ey?clamp(-(x*ex+y*ey)/(ex*ex+ey*ey),0,1):0;
    return Math.hypot(x+t*ex,y+t*ey)<a.w-1e-6;
  });
}
function doorSwing(a,angle=doorWallLimit(a),leafAngle=angle){
  const [dx,dz]=[[0,1],[-1,0],[0,-1],[1,0]][a.wall];
  const point=(u,y,turn)=>{
    const [x,,z]=wallPoint(a.wall,a.offset+a.w*u*Math.cos(turn),y);
    const inward=a.w*u*Math.sin(turn);
    return [x+dx*inward,y,z+dz*inward];
  };
  return {leaf:(u,y)=>point(u,y,leafAngle),arc:Array.from({length:25},(_,i)=>point(1,0,angle*i/24))};
}
function additionFits(a){
  const {w,d,h}=state.room;
  const radius=a.w/2;
  return isOpening(a)
    ? a.offset>=0&&a.offset+a.w<=wallLength(a.wall)+1e-6&&a.sill+a.h<=h+1e-6
    : a.x-radius>=-1e-6&&a.x+radius<=w+1e-6&&a.z-radius>=-1e-6&&a.z+radius<=d+1e-6&&a.drop<=h+1e-6;
}
function addRoomFeature(type){
  if(state.additions.length>=100){el('status').textContent='This layout supports up to 100 additions.';return;}
  const r=state.room,id=crypto.randomUUID();
  let a;
  if(type==='door'||type==='window'){
    const door=type==='door',w=Math.min(door?90:120,r.w),h=Math.min(door?205:100,r.h);
    const offset=(r.w-w)*(door ? .18 : .62);
    a={id,type,wall:0,w,h,offset,sill:door?0:Math.min(95,r.h-h)};
  }else{
    a={id,type,w:Math.min(type==='pendant'?30:40,r.w,r.d),x:r.w/2,z:r.d/2,drop:type==='pendant'?Math.min(35,r.h):0};
  }
  state.additions.push(a);selectedAddition=id;selectedKind='additions';save();refresh();
}
function additionSelect(parent,label,entries,value,change){
  const wrap=document.createElement('label'),select=document.createElement('select');
  for(const [key,text] of entries){
    const option=document.createElement('option');
    option.value=String(key);option.textContent=text;select.append(option);
  }
  select.value=String(value);select.onchange=()=>change(select.value);
  wrap.append(label,select);parent.append(wrap);
}
function renderAdditions(){
  const editor=el('additionEditor'),list=el('additionList');
  editor.replaceChildren();list.replaceChildren();
  const empty=!state.additions.length;
  list.hidden=empty;el('additionsEmpty').hidden=!empty;
  if(empty){selectedAddition=undefined;return;}
  const a=state.additions.find(p=>p.id===selectedAddition)??state.additions[0];selectedAddition=a.id;
  const panel=document.createElement('div');panel.className='addition-edit';editor.append(panel);
  state.additions.forEach((p,i)=>{
    const row=document.createElement('li');
    const label=additionTypes[p.type].label+' '+(i+1);
    const control=button(label,()=>{
      selectedAddition=p.id;selectedKind='additions';renderAdditions();redraw();
      list.children[i]?.firstElementChild?.focus({preventScroll:true});
    });
    control.className='addition-list-button';
    control.setAttribute('aria-pressed',String(p===a));
    if(isOpening(p)){
      const location=document.createElement('small');
      location.textContent=wallLabels[p.wall];
      control.append(location);
    }
    row.append(control);list.append(row);
  });
  if(isOpening(a)){
    additionSelect(panel,'Wall',wallLabels.map((label,i)=>[i,label]),a.wall,value=>{
      a.wall=Number(value);a.offset=openingOffset(a);save();refresh();
    });
    const dims=document.createElement('div');dims.className='fields pair';panel.append(dims);
    field(dims,'Width',a.w,v=>{a.w=v;a.offset=openingOffset(a);},true,1,wallLength(a.wall));
    field(dims,'Height',a.h,v=>a.h=v);
    field(panel,a.wall%2?'Offset from back corner':'Offset from left corner',a.offset,v=>a.offset=openingOffset(a,v),true,0,Math.max(0,wallLength(a.wall)-a.w));
    if(a.type==='window')field(panel,'Height above floor',a.sill,v=>a.sill=v,true,0);
  }else{
    const pos=document.createElement('div');pos.className='fields pair';panel.append(pos);
    field(pos,'Center X',a.x,v=>a.x=v,true,0);field(pos,'Center depth',a.z,v=>a.z=v,true,0);
    field(panel,'Diameter',a.w,v=>a.w=v);
    if(a.type==='pendant')field(panel,'Drop from ceiling',a.drop,v=>a.drop=v,true,0);
  }
  const hint=document.createElement('p');hint.className='picker-note';
  hint.textContent=isOpening(a)
    ? (a.type==='door'?'Click to open or close. Drag to move between walls.':'Drag to position. Drag past a corner to switch walls.')
    : 'Drag the light across the ceiling.';
  panel.append(hint);
  if(!additionFits(a)){
    const warning=document.createElement('p');warning.className='addition-warning';
    warning.textContent=isOpening(a)?'This opening extends beyond the wall.':'This light extends outside the room.';
    panel.append(warning);
  }
  panel.append(button('Remove addition',()=>{
    state.additions=state.additions.filter(p=>p!==a);save();refresh();
  },'full remove'));
}
function refresh(){
  const r=state.room, p=current(), room=el('roomFields');
  el('units').value=state.unit;room.replaceChildren();
  for(const [k,label] of [['w','Width'],['d','Depth'],['h','Height']])field(room,label,r[k],v=>{
    r[k]=v;
    for(const a of state.additions)if(isOpening(a))a.offset=openingOffset(a);
  });
  el('roomSize').textContent=[r.w,r.d,r.h].map(display).join(' × ')+' '+state.unit;
  const ed=el('editor');ed.replaceChildren();
  if(p){
    const heading=document.createElement('h2');heading.textContent='Edit furniture';ed.append(heading);
    const product=furnitureProducts.find(entry=>entry.sku===p.sku);
    if(product){const details=document.createElement('p');details.className='picker-note';details.textContent=product.manufacturer+' · '+product.sku;ed.append(details);}
    const label=document.createElement('label'),name=document.createElement('input');label.append('Name',name);
    name.value=p.name;name.maxLength=70;name.onchange=()=>{p.name=name.value.trim()||p.type;save();refresh();};ed.append(label);
    const dims=document.createElement('div');dims.className='fields space';ed.append(dims);
    for(const [k,title] of [['w','Width'],['d','Depth'],['h','Height']])field(dims,title,p[k],v=>p[k]=v);
    const pos=document.createElement('div');pos.className='fields pair space';ed.append(pos);
    field(pos,'Center X',p.x,v=>p.x=v,true,-100000,100000);
    field(pos,'Center depth',p.z,v=>p.z=v,true,-100000,100000);
    const controls=document.createElement('div');controls.className='space';ed.append(controls);
    field(controls,'Rotation (°)',p.a,v=>p.a=((v%360)+360)%360,false,-100000,100000);
    ed.append(button('Rotate 90°',()=>{p.a=(p.a+90)%360;save();refresh();},'full'),
      button('Remove piece',()=>{state.items=state.items.filter(i=>i!==p);selected=state.items[0]?.id;save();refresh();},'full remove'));
  }else{ed.textContent='Add or select a piece to edit it.';}
  renderAdditions();redraw();
}
const doorMotions=new Map();
let doorFrame=0,doorTime=0,fitSnapshot;
function doorAngle(a,limit){
  const motion=doorMotions.get(a);
  if(!motion)return a.open?limit:0;
  const t=clamp((doorTime-motion.start)/motion.duration,0,1);
  const ease=a.open&&limit<doorWallLimit(a)?t*t*(2-t):1-(1-t)**3;
  return clamp(motion.from+((a.open?limit:0)-motion.from)*ease,0,limit);
}
function animateDoors(now){
  doorFrame=0;doorTime=now;
  for(const [a,motion] of doorMotions){
    if(now-motion.start>=motion.duration||!state.additions.includes(a))doorMotions.delete(a);
  }
  renderScene(true);
  if(doorMotions.size)doorFrame=requestAnimationFrame(animateDoors);
}
function toggleDoor(a){
  doorTime=performance.now();
  const limit=fitSnapshot.doorStops.get(a.id)??doorWallLimit(a);
  const from=doorAngle(a,limit);
  a.open=!a.open;
  const distance=Math.abs((a.open?limit:0)-from);
  if(distance>1e-5){
    doorMotions.set(a,{from,start:doorTime,duration:Math.max(95,235*distance/Math.PI)});
    if(!doorFrame)doorFrame=requestAnimationFrame(animateDoors);
  }else doorMotions.delete(a);
}
function renderScene(animated=false){
  const {bad,doorStops}=fitSnapshot;
  draw(bad,doorStops);
  drawMap(bad,doorStops,animated);
}
function zoomBy(steps){
  zoom=Math.max(.35,Math.min(4,zoom*1.2**steps));
  el('zoomLevel').textContent=Math.round(zoom*100)+'%';
  sceneTooltip.hidden=true;
  renderScene();
}
function redraw(){
  fitSnapshot=check();
  const {issues,doorWarnings}=fitSnapshot;
  const fit=el('fit');const fitLabel=doorWarnings.length?'Door swing blocked':issues.length?'Furniture out of bounds':state.items.length?'Everything fits':'Empty room';
  if(fit.textContent!==fitLabel)fit.textContent=fitLabel;
  fit.classList.toggle('warn',issues.length>0);
  renderScene();
}
function draw(bad,doorStops){
  const W=canvas.clientWidth,H=canvas.clientHeight,dpr=devicePixelRatio||1;
  if(!W||!H)return;
  if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const r=state.room, c=topView?1:Math.cos(angle),s=topView?0:Math.sin(angle),tilt=topView?1:.57, rise=topView?0:.82;
  // The room diagonal bounds the projection at every orbit angle.
  const diagonal=Math.hypot(r.w,r.d);
  const fitWidth=topView?r.w:diagonal;
  const fitHeight=topView?r.d:diagonal*tilt+r.h*rise;
  const scale=zoom*Math.min((W-35)/fitWidth,(H-35)/fitHeight);
  const ox=W/2,oy=H/2+scale*r.h*rise/2;
  const view=([x,y,z])=>[ox+scale*(c*(x-r.w/2)-s*(z-r.d/2)),oy+scale*(tilt*(s*(x-r.w/2)+c*(z-r.d/2))-rise*y)];
  sceneView=view;
  projection=(x,y)=>{
    const u=(x-ox)/scale,v=(y-oy)/scale/tilt;
    return [r.w/2+c*u+s*v,r.d/2-s*u+c*v];
  };
  function polygon(points,color,outline,width=1){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    if(color){ctx.fillStyle=color;ctx.fill();}
    if(outline){ctx.strokeStyle=outline;ctx.lineWidth=width;ctx.stroke();}
  }
  const corners=[[0,0,0],[r.w,0,0],[r.w,0,r.d],[0,0,r.d]];
  polygon(corners.map(view),'#d8bea1',roomOutline);
  const grid= Math.max(25,Math.ceil(Math.max(r.w,r.d)/1250)*25);
  ctx.strokeStyle='#b4937355';ctx.lineWidth=1;ctx.beginPath();
  function line(a,b){ctx.moveTo(...view(a));ctx.lineTo(...view(b));}
  for(let x=grid;x<r.w;x+=grid)line([x,0,0],[x,0,r.d]);
  for(let z=grid;z<r.d;z+=grid)line([0,0,z],[r.w,0,z]);
  ctx.stroke();
  const backWalls=[c>=0?0:2,s>=0?3:1];
  function wallPanel(i,dashed,openings=[]){
    const a=corners[i],b=corners[(i+1)%4],wall=r.h;
    const panel=[a,b,[b[0],wall,b[2]],[a[0],wall,a[2]]].map(view);
    if(!dashed){
      ctx.save();
      for(const a of openings){
        if(a.wall!==i||a.type!=='door'||!additionFits(a)||doorAngle(a,doorStops.get(a.id)??doorWallLimit(a))<=1e-5)continue;
        const {offset,w,sill,h}=a;
        const hole=[[offset,sill],[offset+w,sill],[offset+w,sill+h],[offset,sill+h]]
          .map(([u,y])=>view(wallPoint(i,u,y)));
        ctx.beginPath();ctx.rect(0,0,W,H);
        hole.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
        ctx.clip('evenodd');
      }
      polygon(panel,i%2?'#c7cbb8':'#f5f0e1','#b7b8a8');
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.setLineDash([7,5]);
    ctx.beginPath();
    line([a[0],wall,a[2]],a);line(a,b);line(b,[b[0],wall,b[2]]);
    ctx.strokeStyle='#767b69';ctx.lineWidth=1;ctx.stroke();
    ctx.restore();
  }
  hits=[];
  function openingBorder(panel,color,width,dash=[]){
    // Stroke inside the opening so a frame touching a corner stays inside its wall.
    ctx.save();polygon(panel);ctx.clip();ctx.setLineDash(dash);
    polygon(panel,null,color,2*width);ctx.restore();
  }
  function opening(a,part='leaf'){
    if(!additionFits(a))return;
    const window=a.type==='window',color=additionTypes[a.type].color;
    const width=a.id===selectedAddition?3:2;
    const limit=doorStops.get(a.id)??doorWallLimit(a);
    const pose=window?0:doorAngle(a,limit);
    const swing=window?null:doorSwing(a,limit,pose);
    const wall=(u,v)=>wallPoint(a.wall,a.offset+a.w*u,a.sill+a.h*v);
    const leaf=swing?(u,v)=>swing.leaf(u,a.sill+a.h*v):wall;
    const rectangle=project=>[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>view(project(u,v)));
    if(part==='guide'){
      ctx.save();ctx.beginPath();
      swing.arc.map(view).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.strokeStyle=roomOutline;ctx.lineWidth=1.3;ctx.setLineDash([5,4]);ctx.stroke();ctx.restore();
      return;
    }
    if(part==='frame'){
      const frame=rectangle(wall);
      openingBorder(frame,color,width,[5,4]);
      hits.push({addition:a,poly:frame});
      return;
    }
    if(topView){
      const [[x1,y1],[x2,y2]]=rectangle(leaf);
      ctx.beginPath();line(leaf(0,0),leaf(1,0));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
      const length=Math.hypot(x2-x1,y2-y1);
      const dx=5*(x2-x1)/length,dy=5*(y2-y1)/length;
      hits.push({addition:a,poly:[[x1-dx-dy,y1-dy+dx],[x2+dx-dy,y2+dy+dx],
        [x2+dx+dy,y2+dy-dx],[x1-dx+dy,y1-dy-dx]]});
      return;
    }
    const panel=rectangle(leaf),outside=!backWalls.includes(a.wall);
    if(!window&&outside&&pose<=1e-5)return;
    hits.push({addition:a,poly:panel});
    const point=(u,v)=>view(leaf(u,v));
    ctx.save();
    polygon(panel,window?(outside?'#a6d8f36b':'#c1e4f4ce'):'#e8cda7');
    ctx.clip();
    if(window){
      ctx.beginPath();
      for(const u of [0,.5])for(const v of [0,.5]){
        ctx.moveTo(...point(u+.12,v+.13));ctx.lineTo(...point(u+.31,v+.32));
        ctx.moveTo(...point(u+.24,v+.12));ctx.lineTo(...point(u+.36,v+.24));
      }
      ctx.strokeStyle=outside?'#a8ccdf88':'#bfddea88';ctx.lineWidth=1.2;ctx.stroke();
    }else{
      for(let i=1;i<18;i++){
        const u=i/18,bend=Math.sin(i*2.4)*.028;
        ctx.beginPath();ctx.moveTo(...point(u,0));
        ctx.bezierCurveTo(...point(u+bend,.28),...point(u-bend,.68),...point(u+bend*.35,1));
        ctx.strokeStyle=i%3===0?'#a8733f55':'#b17a4138';ctx.lineWidth=i%3===0?1:.65;ctx.stroke();
      }
    }
    ctx.restore();
    ctx.save();ctx.lineWidth=width;
    const outline=window?'#000':color;
    openingBorder(panel,outline,width);
    ctx.beginPath();
    if(window){
      line(wall(.5,0),wall(.5,1));
      line(wall(0,.5),wall(1,.5));
    }else{
      ctx.moveTo(...point(.77,.48));ctx.lineTo(...point(.89,.48));
    }
    ctx.strokeStyle=outline;ctx.stroke();ctx.restore();
  }
  const openingMotion=drag?.preview?drag:settlingOpening;
  const openings=state.additions.filter(isOpening).map(a=>
    !topView&&openingMotion?.addition===a&&openingMotion.preview
      ? wallOpeningPreview(a,openingMotion.preview.position,openingMotion.preview.sill)
      : a);
  const doors=openings.filter(a=>a.type==='door');
  if(!topView){
    for(const i of backWalls)wallPanel(i,false,openings);
    for(const a of openings)if(a.type==='window'&&backWalls.includes(a.wall))opening(a);
  }
  for(const door of doors)opening(door,'guide');
  const depth=([x,y,z])=>rise*(s*x+c*z)+tilt*y;
  const ordered=state.items.slice().sort((a,b)=>depth([a.x,0,a.z])-depth([b.x,0,b.z]));
  const surfaces=[];
  for(const p of ordered){
    const outline=bad.has(p.id)?'#a63d2d':p.id===selected?'#425e3b':null;
    const feet=footprint(p).map(([x,z])=>view([x,0,z]));
    polygon(feet,topView?p.color:'#66544833',outline);
    hits.push({id:p.id,poly:feet});
    if(topView)continue;
    for(const f of furnitureFaces(p,view,depth))surfaces.push({...f,id:p.id});
  }
  if(!topView){
    for(const door of doors){
      const limit=doorStops.get(door.id)??doorWallLimit(door);
      const pose=doorAngle(door,limit);
      const center=doorSwing(door,limit,pose).leaf(.5,door.sill+door.h/2);
      surfaces.push({door,depth:depth(center)});
    }
    for(const f of surfaces.sort((a,b)=>a.depth-b.depth)){
      if(f.door)opening(f.door);
      else{polygon(f.poly,f.fill,f.fill);hits.push({id:f.id,poly:f.poly});}
    }
    for(const i of [0,1,2,3])if(!backWalls.includes(i))wallPanel(i,true);
    ctx.save();
    ctx.beginPath();
    const ceiling=corners.map(([x,,z])=>[x,r.h,z]);
    for(let i=0;i<ceiling.length;i++)line(ceiling[i],ceiling[(i+1)%ceiling.length]);
    ctx.strokeStyle='#5c6456';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.setLineDash([1,5]);ctx.stroke();
    ctx.restore();
  }
  for(const a of openings){
    if(topView||(a.type==='window'&&!backWalls.includes(a.wall)))opening(a);
    else if(a.type==='door'&&!backWalls.includes(a.wall))opening(a,'frame');
  }
  for(const a of state.additions){
    if(isOpening(a)||!additionFits(a))continue;
    const y=r.h-a.drop,color=additionTypes[a.type].color,[x,z]=view([a.x,y,a.z]);
    if(!topView&&a.drop){
      ctx.beginPath();line([a.x,r.h,a.z],[a.x,y,a.z]);ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.stroke();
    }
    const radius=Math.max(3,a.w*scale/2);
    const radiusY=topView?radius:Math.max(2,radius*tilt);
    ctx.beginPath();ctx.ellipse(x,z,radius,radiusY,0,0,Math.PI*2);
    hits.push({addition:a,poly:[[x-radius-3,z-radiusY-3],[x+radius+3,z-radiusY-3],[x+radius+3,z+radiusY+3],[x-radius-3,z+radiusY+3]]});
    ctx.fillStyle='#ffe7a3';ctx.fill();
    ctx.strokeStyle=color;ctx.lineWidth=a.id===selectedAddition?2.5:1.5;ctx.stroke();
  }
}
const furnitureMeshes=new Map();
function furnitureMesh(p){
  const key=JSON.stringify([p.type,p.sku,p.color]);
  if(furnitureMeshes.has(key))return furnitureMeshes.get(key);
  const parts=[];
  function part(x,y,z,w,h,d,color){
    const end=[x+w,y+h,z+d].map(n=>Number(n.toFixed(6)));
    parts.push({start:[x,y,z],end,color});
  }
  function legs(top){for(const x of [0,.89])for(const z of [0,.89])part(x,0,z,.11,top,.11,'#694f3d');}
  if(['Sofa','Armchair'].includes(p.type)){
    legs(.18);part(0,.17,0,1,.31,1,p.color);part(0,.42,0,1,.58,.22,p.color);
    for(const x of [0,.84])part(x,.47,.22,.16,.27,.78,p.color);
    part(.16,.47,.22,.68,.1,.78,p.color);
  }else if(p.type==='Bed'){
    legs(.15);part(0,.12,0,1,.18,1,p.color);part(0,.3,.09,1,.17,.91,'#e5ddcf');part(0,.47,.36,1,.04,.64,p.color);
    part(0,.27,0,1,.73,.09,p.color);for(const x of [.07,.54])part(x,.47,.12,.39,.09,.22,'#f7f1e7');
  }else if(['Desk','Coffee table'].includes(p.type)){
    legs(.89);part(0,.89,0,1,.11,1,p.color);
    if(p.sku==='401.042.94')part(.06,.35,.06,.88,.06,.88,p.color);
    if(p.sku==='102.447.43')part(.68,0,0,.32,.89,1,p.color);
  }else if(p.sku==='206.316.39'){
    for(const x of [0,.47,.94])part(x,0,0,.06,1,1,p.color);
    for(const y of [0,.47,.94])part(0,y,0,1,.06,1,p.color);
  }else if(p.type==='Bookcase'){
    part(0,0,0,1,1,.11,p.color);for(const x of [0,.94])part(x,0,.11,.06,1,.89,p.color);
    for(const y of [0,.24,.48,.72,.95])part(.06,y,.11,.88,.05,.89,p.color);
  }else part(0,0,0,1,1,1,p.color);
  // Split at each join and emit only the exterior of the combined parts.
  const axes=[0,1,2].map(axis=>[...new Set(parts.flatMap(p=>[p.start[axis],p.end[axis]]))].sort((a,b)=>a-b));
  const [xs,ys,zs]=axes;
  const cells=xs.slice(1).map((x,i)=>ys.slice(1).map((y,j)=>zs.slice(1).map((z,k)=>{
    const mid=[(x+xs[i])/2,(y+ys[j])/2,(z+zs[k])/2];
    return parts.findLast(p=>mid.every((v,axis)=>v>=p.start[axis]&&v<p.end[axis]))?.color;
  })));
  const mesh=[];
  const sides=[
    [0,0,-1,[0,1,5,4],.72],
    [1,0,0,[1,2,6,5],.85],
    [0,0,1,[2,3,7,6],.9],
    [-1,0,0,[3,0,4,7],.78],
    [0,1,0,[4,5,6,7],1.13]
  ];
  cells.forEach((column,i)=>column.forEach((row,j)=>row.forEach((color,k)=>{
    if(!color)return;
    const x=xs[i],y=ys[j],z=zs[k],X=xs[i+1],Y=ys[j+1],Z=zs[k+1];
    const points=[[x,y,z],[X,y,z],[X,y,Z],[x,y,Z],[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]];
    for(const [dx,dy,dz,indices,shade] of sides){
      if(cells[i+dx]?.[j+dy]?.[k+dz])continue;
      const rgb=[1,3,5].map(n=>Math.min(255,Math.round(parseInt(color.slice(n,n+2),16)*shade)));
      mesh.push({points:indices.map(n=>points[n]),fill:'rgb('+rgb.join(',')+')'});
    }
  })));
  furnitureMeshes.set(key,mesh);
  return mesh;
}
function furnitureFaces(p,view,depth){
  const faces=[];
  const t=p.a*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
  for(const {points,fill} of furnitureMesh(p)){
    const vertices=points.map(([u,y,v])=>{
      const x=(u-.5)*p.w,z=(v-.5)*p.d;
      return [p.x+x*c-z*s,y*p.h,p.z+x*s+z*c];
    });
    const poly=vertices.map(view),[a,b,d]=poly;
    if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<=0)continue;
    faces.push({poly,fill,depth:vertices.reduce((sum,q)=>sum+depth(q),0)/4});
  }
  return faces.sort((a,b)=>a.depth-b.depth);
}
function contains(poly,x,y){
  return poly.reduce((inside,[a,b],i)=>{
    const [c,d]=poly[(i+1)%poly.length];
    return ((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)?!inside:inside;
  },false);
}
const roomMap=el('roomMap'),mapPieces=el('mapPieces'),mapNodes=new Map();
const sceneTooltip=el('sceneTooltip'),mapTooltip=el('mapTooltip');
function drawMap(bad,doorStops,animated){
  const {w,d}=state.room,scale=Math.min(220/w,136/d);
  const left=(240-w*scale)/2,top=(156-d*scale)/2;
  if(!animated){
    const floor=el('mapFloor');
    for(const [key,value] of Object.entries({x:left,y:top,width:w*scale,height:d*scale}))floor.setAttribute(key,value);
    const ids=new Set(state.items.map(p=>p.id));
    for(const [id,shape] of mapNodes){
      if(ids.has(id))continue;
      shape.remove();mapNodes.delete(id);
      mapTooltip.hidden=true;
    }
    for(const p of state.items){
      let shape=mapNodes.get(p.id);
      if(!shape){
        shape=document.createElementNS('http://www.w3.org/2000/svg','polygon');
        shape.dataset.id=p.id;shape.setAttribute('tabindex','0');shape.setAttribute('role','button');
        mapNodes.set(p.id,shape);mapPieces.append(shape);
      }
      shape.setAttribute('points',footprint(p).map(([x,z])=>[left+x*scale,top+z*scale].join(',')).join(' '));
      shape.setAttribute('fill',p.color);
      shape.setAttribute('stroke',bad.has(p.id)?'#a63d2d':p.id===selected?'#425e3b':'#5e5144');
      shape.setAttribute('aria-label',p.name);
      shape.setAttribute('aria-pressed',String(p.id===selected));
    }
  }
  const features=el('mapAdditions');features.replaceChildren();
  for(const a of state.additions){
    if(!additionFits(a))continue;
    const opening=isOpening(a);
    const glyph=document.createElementNS('http://www.w3.org/2000/svg',opening?'line':'circle');
    glyph.setAttribute('stroke',additionTypes[a.type].color);
    glyph.setAttribute('stroke-width',opening?3:1.5);
    if(opening){
      const limit=doorStops.get(a.id)??doorWallLimit(a);
      const swing=a.type==='door'?doorSwing(a,limit,doorAngle(a,limit)):null;
      const [x1,,z1]=wallPoint(a.wall,a.offset,0);
      const [x2,,z2]=swing?swing.leaf(1,0):wallPoint(a.wall,a.offset+a.w,0);
      if(swing){
        const arc=document.createElementNS('http://www.w3.org/2000/svg','polyline');
        arc.setAttribute('points',swing.arc.map(([x,,z])=>[left+x*scale,top+z*scale].join(',')).join(' '));
        arc.setAttribute('fill','none');arc.setAttribute('stroke',roomOutline);
        arc.setAttribute('stroke-dasharray','3 2');arc.setAttribute('pointer-events','none');
        features.append(arc);
      }
      for(const [key,value] of Object.entries({x1:left+x1*scale,y1:top+z1*scale,x2:left+x2*scale,y2:top+z2*scale}))glyph.setAttribute(key,value);
    }else{
      glyph.setAttribute('cx',left+a.x*scale);glyph.setAttribute('cy',top+a.z*scale);
      glyph.setAttribute('r',Math.max(2,a.w*scale/2));glyph.setAttribute('fill','#ffe7a3');
    }
    features.append(glyph);
    if(opening){
      const target=glyph.cloneNode();
      target.dataset.openingId=a.id;
      target.setAttribute('stroke','transparent');
      target.setAttribute('stroke-width','12');
      target.setAttribute('pointer-events','stroke');
      target.style.pointerEvents='stroke';
      features.append(target);
    }
  }
}
function showPieceName(tooltip,p,clientX,clientY){
  if(!p){tooltip.hidden=true;return;}
  const product=furnitureProducts.find(item=>item.sku===p.sku);
  const type=product?product.description.split(' · ')[0]:p.type;
  const name=product&&p.name===product.name+' '+type?product.name:p.name;
  tooltip.firstElementChild.textContent=name;
  tooltip.lastElementChild.textContent=type;
  tooltip.hidden=false;
  const box=tooltip.parentElement.getBoundingClientRect();
  tooltip.style.left=Math.max(4,Math.min(clientX-box.left+10,box.width-tooltip.offsetWidth-4))+'px';
  tooltip.style.top=Math.max(4,Math.min(clientY-box.top+12,box.height-tooltip.offsetHeight-4))+'px';
}
const mapItem=target=>state.items.find(p=>p.id===target.dataset?.id);
if(!category){
roomMap.onpointermove=e=>{
  const id=e.target.dataset?.openingId;
  const opening=id&&state.additions.find(a=>a.id===id);
  const item=opening?{name:additionTypes[opening.type].label,type:wallLabels[opening.wall]}:mapItem(e.target);
  showPieceName(mapTooltip,item,e.clientX,e.clientY);
};
roomMap.onpointerleave=roomMap.onfocusout=()=>{mapTooltip.hidden=true;};
roomMap.onfocusin=e=>{
  const box=e.target.getBoundingClientRect();
  showPieceName(mapTooltip,mapItem(e.target),box.left+box.width/2,box.top+box.height/2);
};
function selectMapItem(target){
  const p=mapItem(target);if(!p)return;
  selected=p.id;selectedKind='items';refresh();el('editDetails').open=true;
}
roomMap.onclick=e=>{
  const door=state.additions.find(a=>a.id===e.target.dataset?.openingId&&a.type==='door');
  if(door){
    toggleDoor(door);selectedAddition=door.id;selectedKind='additions';save();refresh();
  }else selectMapItem(e.target);
};
roomMap.onkeydown=e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  e.preventDefault();selectMapItem(e.target);
};
}
function sceneHit(x,y){
  for(let i=hits.length-1;i>=0;i--)if(contains(hits[i].poly,x,y))return hits[i];
}
function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
function snapToWallEnd(offset,max){
  if(offset<=Math.min(4,max/2))return 0;
  if(offset>=max-Math.min(4,max/2))return max;
  return offset;
}
function wallAxes(wall){
  const [x,y]=sceneView(wallPoint(wall,0,0));
  const [ax,ay]=sceneView(wallPoint(wall,1,0));
  const [,up]=sceneView(wallPoint(wall,0,1));
  return {x,y,dx:ax-x,dy:ay-y,rise:up-y};
}
function wallCoordinates(axes,x,y,fallback){
  const {dx,dy,rise}=axes;
  const distance=Math.abs(dx)<Math.abs(rise)*.08?fallback:(x-axes.x)/dx;
  return [distance,(y-axes.y-distance*dy)/rise];
}
function perimeterStarts(){
  const {w,d}=state.room;
  return [0,w,w+d,2*w+d,2*(w+d)];
}
function openingCenter(a){
  const starts=perimeterStarts(),center=a.offset+a.w/2;
  return starts[a.wall]+(a.wall<2?center:wallLength(a.wall)-center);
}
function wallOpeningPreview(a,position,sill){
  const starts=perimeterStarts(),length=starts[4];
  const center=((position%length)+length)%length;
  const wall=starts.slice(1).findIndex(end=>center<end);
  if(wall<0||wallLength(wall)<a.w)return a;
  const fromStart=center-starts[wall];
  const along=wall<2?fromStart:wallLength(wall)-fromStart;
  const preview={...a,wall,sill,open:false};
  preview.offset=openingOffset(preview,along-a.w/2);
  return preview;
}
let openingFrame=0,settlingOpening;
function animateOpening(active){
  if(openingFrame)return;
  openingFrame=requestAnimationFrame(now=>{
    openingFrame=0;
    if((drag!==active&&settlingOpening!==active)||!active.preview)return;
    const p=active.preview;
    const elapsed=p.lastFrame===undefined?16.7:clamp(now-p.lastFrame,1,32);
    p.lastFrame=now;
    const blend=1-Math.exp(-elapsed/48);
    const step=Math.max(1,active.addition.w*.25*elapsed/16.7);
    p.position+=clamp((p.target-p.position)*blend,-step,step);
    p.sill+=(active.addition.sill-p.sill)*blend;
    if(Math.abs(p.target-p.position)<.15&&Math.abs(active.addition.sill-p.sill)<.15){
      active.preview=null;
      if(settlingOpening===active)settlingOpening=undefined;
    }else animateOpening(active);
    redraw();
  });
}
function moveOpeningIn3D(drag,x,y,release=false){
  const {addition:a,grab}=drag,h=state.room.h;
  const previousWall=a.wall,previousCenter=openingCenter(a),previousSill=a.sill;
  function placement(wall){
    const axes=wallAxes(wall),max=wallLength(wall)-a.w;
    const [distance,height]=wallCoordinates(axes,x,y,a.offset+grab.along);
    const raw=distance-grab.along;
    const heightMax=a.type==='door'?0:Math.max(0,h-a.h);
    const candidates=[[clamp(raw,0,max),clamp(height-grab.up,0,heightMax)]];
    for(const offset of [0,max]){
      const [,py]=sceneView(wallPoint(wall,offset+grab.along,grab.up));
      candidates.push([offset,clamp((y-py)/axes.rise,0,heightMax)]);
    }
    const lengthSquared=axes.dx**2+axes.dy**2;
    for(const sill of heightMax>0?[0,heightMax]:[0]){
      const [px,py]=sceneView(wallPoint(wall,grab.along,sill+grab.up));
      const offset=((x-px)*axes.dx+(y-py)*axes.dy)/lengthSquared;
      candidates.push([clamp(offset,0,max),sill]);
    }
    let best={score:Infinity};
    for(const [offset,sill] of candidates){
      const [px,py]=sceneView(wallPoint(wall,offset+grab.along,sill+grab.up));
      const score=Math.hypot(x-px,y-py);
      if(score<best.score)best={offset,sill,score};
    }
    return {...best,wall,raw,max,axes};
  }
  let next=placement(a.wall);
  // Switch only at the shared corner and favor the current wall by a few pixels.
  if(release){
    for(let wall=0;wall<4;wall++){
      if(wall===a.wall||wallLength(wall)<a.w)continue;
      const candidate=placement(wall);
      if(candidate.score<next.score-.5)next=candidate;
    }
  }else if(next.raw<0||next.raw>next.max){
    const corner=wallPoint(a.wall,next.raw<0?0:wallLength(a.wall),0);
    // Wall coordinates run left-to-right or back-to-front, independent of wall winding.
    const shared=[(a.wall+1)%4,(a.wall+3)%4].find(wall=>
      [0,wallLength(wall)].some(end=>wallPoint(wall,end,0).every((v,i)=>v===corner[i])));
    if(shared!==undefined&&wallLength(shared)>=a.w){
      const candidate=placement(shared);
      if(Math.abs(candidate.axes.dx)>=Math.abs(candidate.axes.rise)*.08&&candidate.score+1.5<next.score)next=candidate;
    }
  }
  a.wall=next.wall;a.offset=next.offset;a.sill=next.sill;
  if(previousWall===a.wall&&!drag.preview&&!release)return;
  const p=drag.preview??={position:previousCenter,sill:previousSill};
  const perimeter=perimeterStarts()[4],target=openingCenter(a);
  p.target=target+Math.round((p.position-target)/perimeter)*perimeter;
  animateOpening(drag);
}
function moveAddition(drag,x,y){
  const {addition:a,original,start}=drag,{w,d}=state.room;
  if(drag.grab){moveOpeningIn3D(drag,x,y);return;}
  const [worldX,worldZ]=projection(x,y);
  if(isOpening(a)){
    const walls=[Math.abs(worldZ),Math.abs(w-worldX),Math.abs(d-worldZ),Math.abs(worldX)];
    const wall=walls.reduce((best,distance,i)=>wallLength(i)>=a.w&&distance<walls[best]?i:best,a.wall);
    const axis=wall%2?1:0,world=[worldX,worldZ][axis];
    const offset=wall===original.wall?original.offset+world-start[axis]:world-a.w/2;
    a.wall=wall;a.offset=snapToWallEnd(clamp(offset,0,wallLength(wall)-a.w),wallLength(wall)-a.w);
  }else{
    const radius=a.w/2;
    a.x=clamp(original.x+worldX-start[0],radius,w-radius);
    a.z=clamp(original.z+worldZ-start[1],radius,d-radius);
  }
}
let drag;
if(!category){
canvas.onpointerleave=()=>{sceneTooltip.hidden=true;};
canvas.onpointerdown=e=>{
  if(drag||!projection||(e.button!==0&&e.button!==2))return;
  const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
  const hit=e.button===0?sceneHit(x,y):undefined;
  const p=state.items.find(item=>item.id===hit?.id);
  const addition=hit?.addition&&state.additions.find(item=>item.id===hit.addition.id);
  if(addition&&settlingOpening){
    cancelAnimationFrame(openingFrame);openingFrame=0;settlingOpening=undefined;
  }
  const orbit=!topView&&(e.button===2||(e.pointerType==='touch'&&!hit));
  if(!p&&!addition&&!orbit)return;
  sceneTooltip.hidden=true;
  drag={pointer:e.pointerId,p,addition,x,y,start:projection(x,y),px:p?.x,pz:p?.z,angle};
  if(addition){
    drag.original={...addition};
    if(!topView&&isOpening(addition)){
      const [distance,height]=wallCoordinates(wallAxes(addition.wall),x,y,addition.offset+addition.w/2);
      drag.grab={along:clamp(distance-addition.offset,0,addition.w),up:clamp(height-addition.sill,0,addition.h)};
    }
  }
  canvas.setPointerCapture(e.pointerId);
  if(p){selected=p.id;selectedKind='items';refresh();}
  if(addition){selectedAddition=addition.id;selectedKind='additions';renderAdditions();redraw();}
};
canvas.onpointermove=e=>{
  const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
  if(!drag){
    const hit=sceneHit(x,y),addition=hit?.addition;
    const p=addition?{name:additionTypes[addition.type].label,type:isOpening(addition)?wallLabels[addition.wall]:'Ceiling'}:state.items.find(item=>item.id===hit?.id);
    showPieceName(sceneTooltip,p,e.clientX,e.clientY);return;
  }
  if(drag.pointer!==e.pointerId)return;
  if(drag.addition){
    if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<3)return;
    drag.moved=true;moveAddition(drag,x,y);
  }else if(drag.p){
    const [u,v]=projection(x,y);
    drag.p.x=clamp(drag.px+u-drag.start[0],-100000,100000);
    drag.p.z=clamp(drag.pz+v-drag.start[1],-100000,100000);
  }else angle=drag.angle+(x-drag.x)/140;
  redraw();
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(drag?.pointer!==e.pointerId)return;
  if(e.type==='pointerup'&&drag.moved&&drag.grab){
    const box=canvas.getBoundingClientRect();
    moveOpeningIn3D(drag,e.clientX-box.left,e.clientY-box.top,true);
    settlingOpening=drag.preview?drag:undefined;
  }
  if(drag.preview&&settlingOpening!==drag&&openingFrame){
    cancelAnimationFrame(openingFrame);openingFrame=0;
  }
  const clickedDoor=e.type==='pointerup'&&e.button===0&&!drag.moved&&drag.addition?.type==='door';
  if(clickedDoor)toggleDoor(drag.addition);
  if(drag.p||drag.moved||clickedDoor)save();
  drag=null;refresh();
};
canvas.oncontextmenu=e=>e.preventDefault();
window.addEventListener('wheel',e=>{
  const mode=e.deltaMode;
  const delta=e.deltaY;
  const target=e.target.closest?.('.stage,.map-viewport')||
    document.elementFromPoint(e.clientX,e.clientY)?.closest('.stage,.map-viewport');
  if(!target||!Number.isFinite(delta)||delta===0)return;
  e.preventDefault();
  const unit=mode===1?16:mode===2?canvas.clientHeight:1;
  zoomBy(clamp(-delta*unit/100,-3,3));
},{capture:true,passive:false});
}
function paintPreview(canvas,product){
  const [w,d,h]=product.inches;
  const p={w,d,h,x:0,z:0,a:0,type:product.type,color:product.color,sku:product.sku};
  const g=canvas.getContext('2d'), angle=-.55, c=Math.cos(angle),s=Math.sin(angle);
  const width=c*w-s*d,height=.57*(-s*w+c*d)+.82*h;
  const scale=Math.min(205/width,130/height);
  const view=([x,y,z])=>[120+scale*(c*x-s*z),76+scale*(.57*(s*x+c*z)-.82*(y-h/2))];
  const depth=([x,y,z])=>.82*(s*x+c*z)+.57*y;
  for(const {poly,fill} of furnitureFaces(p,view,depth)){
    g.beginPath();poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    g.fillStyle=fill;g.fill();g.strokeStyle=fill;g.stroke();
  }
}
function setupPicker(){
  for(const entry of furnitureCategories){
    const row=document.createElement('li'),link=document.createElement('a'),plus=document.createElement('span');
    link.className='category-link';link.href=entry.slug+'/';
    plus.textContent='+';plus.setAttribute('aria-hidden','true');
    link.append(plus,'Choose '+entry.choice);row.append(link);el('categoryList').append(row);
  }
}
const measurementLabels=['Width','Depth','Height'];
function catalogRow(product){
  const row=document.createElement('li');row.className='browse-row';
  const info=document.createElement('div');info.className='browse-item';
  const preview=document.createElement('canvas');preview.width=240;preview.height=152;
  preview.setAttribute('aria-hidden','true');paintPreview(preview,product);
  const details=document.createElement('div');
  const name=document.createElement('strong');name.textContent=product.name;
  const desc=document.createElement('small');desc.textContent=product.description;
  const link=document.createElement('a');link.href=productUrl(product);link.target='_blank';link.rel='noopener noreferrer';
  const retailer=product.manufacturer==='Berkshire Hathaway'?'NFM':product.manufacturer;
  link.textContent=retailer+' photos ↗';link.setAttribute('aria-label','See '+product.name+' product photos at '+retailer);
  details.append(name,desc);
  if(product.price!==undefined){
    const price=document.createElement('small');price.textContent='Listed price '+formatPrice(product.price);details.append(price);
  }
  details.append(link);info.append(preview,details);row.append(info);
  product.inches.forEach((inches,index)=>{
    const dimension=document.createElement('span');dimension.className='browse-measurement';
    dimension.setAttribute('aria-label',measurementLabels[index]+' '+display(inches*2.54)+' '+state.unit);
    dimension.textContent=display(inches*2.54)+' '+state.unit;
    dimension.dataset.label=measurementLabels[index];row.append(dimension);
  });
  const action=button('+ Add',()=>add(product.type,product),'primary');
  action.setAttribute('aria-label','Add '+product.name+' to room');row.append(action);
  return row;
}
function setupRatingFilter(render){
  const section=document.createElement('section');
  section.className='rating-filter';
  section.setAttribute('role','group');
  section.setAttribute('aria-labelledby','rating-filter-label');
  const label=document.createElement('h3');
  label.id='rating-filter-label';
  label.textContent='Rating';
  const stars=document.createElement('div');
  stars.className='rating-stars';
  let minimum=0;
  const buttons=Array.from({length:5},(_,index)=>{
    const value=index+1;
    const button=document.createElement('button');
    button.type='button';
    button.textContent='★';
    button.setAttribute('aria-label',value+' star'+(value===1?'':'s')+' and up');
    button.addEventListener('click',()=>{
      minimum=minimum===value?0:value;
      update();
      render();
    });
    stars.append(button);
    return button;
  });
  function update(){
    buttons.forEach((button,index)=>{
      button.classList.toggle('is-filled',index<minimum);
      button.setAttribute('aria-pressed',String(index+1===minimum));
    });
  }
  section.append(label,stars);
  el('clearFilters').before(section);
  update();
  return {
    matches:product=>minimum===0||product.rating>=minimum,
    reset(){minimum=0;update();}
  };
}

function setupCategoryFilter(render){
  const beds=category.slug==='beds';
  const productType=product=>product.description.split(' · ')[0];
  const optionFor=beds?product=>product.bedSize:productType;
  const options=beds
    ? ['Queen','Single','Twin','King','Alaskan King','California King']
    : [...new Set(furnitureProducts.filter(product=>category.types.includes(product.type)).map(productType))];
  return setupOptionFilter(beds?'Bed size':'Furniture type',options,(product,value)=>optionFor(product)===value,render);
}
const manufacturers=['IKEA','Ashley','Rooms To Go','Bob’s Discount','Berkshire Hathaway','Raymour & Flanigan','AFW','Havertys','City','Living Spaces','Regency'];
const commonMaterials=['Solid wood','Plywood','Particleboard','Fiberboard','Metal','Fabric','Leather','Plastic','Glass'];
function setupOptionFilter(title,values,matches,render){
  const visibleCount=6;
  const options=['All',...values];
  const group=document.createElement('fieldset'),legend=document.createElement('legend');
  group.className='catalog-option-filter';legend.textContent=title;group.append(legend);
  const more=document.createElement('div');
  more.id='filter-options-'+title.toLowerCase().replace(/\W+/g,'-');
  more.hidden=true;
  const checks=options.map((size,index)=>{
    const label=document.createElement('label'),input=document.createElement('input');
    input.type='checkbox';input.value=size;input.checked=index===0;
    label.append(input,size);(index<visibleCount?group:more).append(label);return input;
  });
  const [all,...sizes]=checks;
  for(const input of checks)input.addEventListener('change',()=>{
    if(input===all)for(const size of sizes)size.checked=false;
    all.checked=!sizes.some(size=>size.checked);
    render();
  });
  if(options.length>visibleCount){
    const toggle=button('Show more',()=>{
      more.hidden=!more.hidden;
      toggle.textContent=more.hidden?'Show more':'Show less';
      toggle.setAttribute('aria-expanded',String(!more.hidden));
    },'filter-more');
    toggle.type='button';
    toggle.setAttribute('aria-controls',more.id);
    toggle.setAttribute('aria-expanded','false');
    group.append(more,toggle);
  }
  el('clearFilters').before(group);
  return {
    matches:product=>all.checked||sizes.some(size=>size.checked&&matches(product,size.value)),
    reset(){for(const size of sizes)size.checked=false;all.checked=true;}
  };
}
const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
const formatPrice=value=>dollars.format(value);
function setupPriceFilter(maxPrice,render){
  const maxCents=Math.round(maxPrice*100);
  const section=document.createElement('details');section.className='price-filter';section.open=true;
  const title=document.createElement('summary');title.textContent='Price';
  const band=document.createElement('div');band.className='price-band';
  const minLabel=document.createElement('span'),maxLabel=document.createElement('span');
  band.append(minLabel,maxLabel);
  const slider=document.createElement('div');slider.className='price-slider';
  const handles=['Minimum price','Maximum price'].map((label,index)=>{
    const input=document.createElement('input');
    input.type='range';input.min='0';input.max=String(maxCents);input.step='1';
    input.value=index?String(maxCents):'0';input.setAttribute('aria-label',label);
    slider.append(input);return input;
  });
  const [low,high]=handles;
  function update(){
    const min=Number(low.value),max=Number(high.value);
    minLabel.textContent=formatPrice(min/100);maxLabel.textContent=formatPrice(max/100);
    low.setAttribute('aria-valuetext',formatPrice(min/100));high.setAttribute('aria-valuetext',formatPrice(max/100));
    slider.style.setProperty('--low',min/maxCents*100+'%');
    slider.style.setProperty('--high',max/maxCents*100+'%');
  }
  function change(handle,value){
    handle.value=String(handle===low?Math.min(value,Number(high.value)-1):Math.max(value,Number(low.value)+1));
    update();render();
  }
  for(const input of handles)input.addEventListener('input',()=>change(input,Number(input.value)));
  slider.addEventListener('pointerdown',event=>{
    if(event.target!==slider||event.button!==0)return;
    const box=slider.getBoundingClientRect();
    const value=Math.round(clamp((event.clientX-box.left-7)/(box.width-14),0,1)*maxCents);
    const handle=Math.abs(value-Number(low.value))<Math.abs(value-Number(high.value))?low:high;
    handle.focus();change(handle,value);
  });
  section.append(title,band,slider);el('clearFilters').before(section);update();
  return {
    matches:product=>(Number(low.value)===0&&Number(high.value)===maxCents)||(Number(low.value)<=Math.round(product.price*100)&&Math.round(product.price*100)<=Number(high.value)),
    reset(){low.value='0';high.value=String(maxCents);update();}
  };
}
function setupCatalog(){
  el('catalogTitle').textContent=category.name;
  const search=el('productSearch');
  const categoryProducts=furnitureProducts.filter(product=>category.types.includes(product.type));
  const maxPrice=Math.max(0,...categoryProducts.map(product=>product.price??0));
  const priceFilter=maxPrice>0?setupPriceFilter(maxPrice,renderCatalog):null;
  const ratingFilter=setupRatingFilter(renderCatalog);
  const categoryFilter=setupCategoryFilter(renderCatalog);
  const materialsFilter=setupOptionFilter('Materials',commonMaterials,(product,value)=>product.materials.includes(value),renderCatalog);
  const manufacturerFilter=setupOptionFilter('Manufacturer',manufacturers,(product,value)=>product.manufacturer===value,renderCatalog);
  function renderCatalog(){
    const words=search.value.trim().toLowerCase().split(/\s+/);
    const products=categoryProducts.filter(product=>{
      if(!categoryFilter.matches(product)||!materialsFilter.matches(product)||!manufacturerFilter.matches(product)||(priceFilter&&!priceFilter.matches(product))||!ratingFilter.matches(product))return false;
      const label=[product.name,product.description,product.manufacturer,product.sku,product.sku.replaceAll('.','')].join(' ').toLowerCase();
      return words.every(word=>label.includes(word));
    });
    el('catalogCount').textContent=products.length+(products.length===1?' item':' items');
    el('products').replaceChildren(...products.map(catalogRow));
    el('noProducts').hidden=products.length>0;
  }
  search.addEventListener('input',renderCatalog);
  el('clearFilters').onclick=()=>{
    search.value='';categoryFilter.reset();materialsFilter.reset();manufacturerFilter.reset();priceFilter?.reset();ratingFilter.reset();
    renderCatalog();search.focus();
  };
  renderCatalog();
}
if(category){
  setupCatalog();
}else{
setupPicker();
el('additionEditor').addEventListener('focusin',()=>{selectedKind='additions';});
el('editor').addEventListener('focusin',()=>{selectedKind='items';});
document.addEventListener('keydown',event=>{
  if(event.defaultPrevented||event.repeat||drag||event.target.closest?.('input,select,textarea,[contenteditable]'))return;
  const key=event.key.toLowerCase(),modifier=(event.ctrlKey||event.metaKey)&&!event.altKey&&!event.shiftKey;
  if(modifier&&key==='z'){
    if(!undoLayouts.length)return;
    event.preventDefault();
    state=validate(JSON.parse(undoLayouts.pop()));
    if(!current())selected=state.items[0]?.id;
    if(!current()&&selectedKind==='items')selectedKind=undefined;
    if(!state.additions.some(a=>a.id===selectedAddition)&&selectedKind==='additions')selectedKind=undefined;
    save(false);refresh();return;
  }
  const id=selectedKind==='items'?selected:selectedAddition;
  const object=selectedKind&&state[selectedKind].find(entry=>entry.id===id);
  if(key==='r'&&object&&selectedKind==='items'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey){
    event.preventDefault();
    object.a=((object.a-90)%360+360)%360;
    save();refresh();return;
  }
  if(modifier&&key==='c'&&object&&!window.getSelection()?.toString()){
    event.preventDefault();
    objectClipboard={kind:selectedKind,object:structuredClone(object)};
    el('status').textContent='Copied selection.';
    return;
  }
  if(modifier&&key==='v'&&objectClipboard){
    event.preventDefault();
    const {kind,object:source}=objectClipboard;
    if(state[kind].length>=(kind==='items'?150:100)){
      el('status').textContent='This layout is at its item limit.';return;
    }
    const copy={...source,id:crypto.randomUUID()};
    const {w,d,h}=state.room;
    if(kind==='items'){
      copy.x=clamp(copy.x+12,-100000,100000);copy.z=clamp(copy.z+12,-100000,100000);
      selected=copy.id;
    }else{
      if(isOpening(copy)){
        const max=wallLength(copy.wall)-copy.w;
        copy.offset=openingOffset(copy,copy.offset+(copy.offset+12<=max?12:-12));
        copy.sill=copy.type==='door'?0:clamp(copy.sill,0,h-copy.h);
      }else{
        const r=copy.w/2;
        copy.x=clamp(copy.x+(copy.x+12<=w-r?12:-12),r,w-r);
        copy.z=clamp(copy.z+(copy.z+12<=d-r?12:-12),r,d-r);
      }
      selectedAddition=copy.id;
    }
    selectedKind=kind;state[kind].push(copy);save();refresh();return;
  }
  if(object&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&(key==='delete'||key==='backspace')){
    event.preventDefault();
    state[selectedKind]=state[selectedKind].filter(entry=>entry!==object);
    if(selectedKind==='items')selected=undefined;
    else selectedAddition=undefined;
    selectedKind=undefined;save();refresh();
  }
});
el('addDoor').onclick=()=>addRoomFeature('door');
el('addWindow').onclick=()=>addRoomFeature('window');
el('addLight').onclick=()=>addRoomFeature(el('lightType').value);
el('units').onchange=e=>{state.unit=e.target.value;save();refresh();};
function mode(top){sceneTooltip.hidden=true;topView=top;el('top').setAttribute('aria-pressed',String(top));el('perspective').setAttribute('aria-pressed',String(!top));redraw();}
el('top').onclick=()=>mode(true);el('perspective').onclick=()=>mode(false);
el('left').onclick=()=>{angle-=Math.PI/8;mode(false);};el('right').onclick=()=>{angle+=Math.PI/8;mode(false);};
el('minus').onclick=()=>zoomBy(-1);el('plus').onclick=()=>zoomBy(1);
el('export').onclick=()=>{
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  a.href=url;a.download='roomform-layout.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
el('import').onclick=()=>el('file').click();
el('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
    if(file.size>1000000)throw Error('File too large');
    const loaded=validate(JSON.parse(await file.text()));state=loaded;selected=state.items[0]?.id;save();refresh();
  }catch{el('status').textContent='Could not open this file. Choose a valid Roomform layout.';}
  e.target.value='';
};
new ResizeObserver(redraw).observe(canvas);refresh();

}
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
