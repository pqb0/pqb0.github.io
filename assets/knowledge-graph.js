(async function(){
'use strict';
const svg=document.getElementById('kg-graph');if(!svg)return;
const ns='http://www.w3.org/2000/svg';const make=(tag,attrs={})=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e;};
const details=document.getElementById('kg-details'),search=document.getElementById('kg-search'),subject=document.getElementById('kg-subject'),kind=document.getElementById('kg-kind'),reset=document.getElementById('kg-reset'),legend=document.getElementById('kg-legend');
let data;try{const r=await fetch('graph-data.json');if(!r.ok)throw new Error('Manifest unavailable');data=await r.json();}catch(e){details.textContent='Could not load the graph data. Open this website through a local web server (python3 -m http.server 8000), rather than file://.';return;}
const layoutResponse=await fetch('graph-layout.json');if(!layoutResponse.ok)throw new Error('Graph layout unavailable');const positions=await layoutResponse.json();
const nodes=data.nodes.map((n,i)=>({...n,x:positions[n.id]?.[0]??450,y:positions[n.id]?.[1]??305}));
const byId=new Map(nodes.map(n=>[n.id,n]));const edges=data.edges.map(e=>({...e,a:byId.get(e.source),b:byId.get(e.target)})).filter(e=>e.a&&e.b);
let selected=null,dragged=null,dragMoved=false,scale=1,tx=0,ty=0,frames=0;
const viewport=make('g');svg.append(viewport);const eg=make('g'),ng=make('g');viewport.append(eg,ng);
for(const e of edges){e.el=make('line',{class:'kg-edge '+(e.kind==='related'?'related':'')});eg.append(e.el);}
for(const n of nodes){let g=make('g',{class:'kg-node',tabindex:'0',role:'button','aria-label':n.kind+': '+n.label});const r=n.kind==='topic'?9:n.kind==='section'?6:n.kind==='definition'?4.3:3.6;g.append(make('circle',{r,fill:data.categoryColors[n.category]||'#70b8fa'}));if(n.kind==='topic'){const t=make('text',{x:13,y:4});t.textContent=n.label;g.append(t);}ng.append(g);n.el=g;g.addEventListener('click',()=>{if(!dragMoved)choose(n)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(n);}});g.addEventListener('pointerdown',e=>{e.stopPropagation();dragged=n;dragMoved=false;g.setPointerCapture(e.pointerId);});g.addEventListener('pointermove',e=>{if(dragged===n){const p=svgPoint(e);n.x=p.x;n.y=p.y;dragMoved=true;draw();}});g.addEventListener('pointerup',()=>{dragged=null;setTimeout(()=>dragMoved=false,0);});}
const cats=Object.keys(data.categoryColors);for(const c of cats){const o=document.createElement('option');o.value=c;o.textContent=c;subject.append(o);const el=document.createElement('span');const sw=document.createElement('i');sw.style.background=data.categoryColors[c];el.append(sw,document.createTextNode(c));legend.append(el);}
function svgPoint(e){const rect=svg.getBoundingClientRect();return {x:((e.clientX-rect.left)/rect.width*900-tx)/scale,y:((e.clientY-rect.top)/rect.height*610-ty)/scale};}
function included(n){const q=search.value.toLowerCase().trim();return (!subject.value||n.category===subject.value)&&(!kind.value||n.kind===kind.value)&&(!q||(n.label+' '+n.description+' '+n.category).toLowerCase().includes(q));}
function update(){const active=nodes.filter(included),activeIds=new Set(active.map(n=>n.id));for(const n of nodes){n.el.classList.toggle('hidden',!activeIds.has(n.id));n.el.classList.toggle('faded',!!selected&&n!==selected&&!edges.some(e=>(e.a===selected&&e.b===n)||(e.b===selected&&e.a===n)));n.el.classList.toggle('selected',n===selected);}for(const e of edges){e.el.classList.toggle('hidden',!activeIds.has(e.a.id)||!activeIds.has(e.b.id));e.el.classList.toggle('faded',!!selected&&e.a!==selected&&e.b!==selected);e.el.classList.toggle('selected',!!selected&&(e.a===selected||e.b===selected));}}
let mathRenderCounter=0;
async function typesetDetails(generation){
  const status=details.querySelector('.kg-math-status');
  try{
    // The MathJax bundle is loaded by graph.html; wait for it to be ready.
    // If the CDN is blocked, leave the original (selectable) source text visible.
    let engine=window.MathJax;
    if(!engine||!engine.startup||!engine.typesetPromise)throw new Error('MathJax has not loaded. Check the network connection.');
    await engine.startup.promise;
    if(generation!==mathRenderCounter)return;
    await engine.typesetPromise([details.querySelector('.kg-math-description')]);
    if(generation===mathRenderCounter&&status)status.textContent='MATHEMATICS RENDERED';
  }catch(error){
    if(generation===mathRenderCounter&&status)status.textContent='Math rendering unavailable — showing source notation';
    console.warn('Unable to typeset graph details:',error);
  }
}
function appendFormattedStatement(target,source){
  // Keep LaTeX exactly as recorded. Inline **emphasis** is enhanced safely
  // without inserting arbitrary source HTML (no innerHTML).
  const parts=source.split(/(\*\*[^*]+\*\*)/g);
  for(const part of parts){
    if(part.startsWith('**')&&part.endsWith('**')){const strong=document.createElement('strong');strong.textContent=part.slice(2,-2);target.append(strong);}
    else target.append(document.createTextNode(part));
  }
}
function choose(n){
  selected=n;
  const generation=++mathRenderCounter;
  const connected=edges.filter(e=>e.a===n||e.b===n);
  details.replaceChildren();
  const category=document.createElement('div');category.className='kg-detail-meta';category.textContent=n.kind+' / '+n.category+' / '+n.provenance;
  const title=document.createElement('h2');title.textContent=n.label;
  const desc=document.createElement('div');desc.className='kg-math-description';appendFormattedStatement(desc,n.description);
  const status=document.createElement('div');status.className='kg-math-status';status.textContent='RENDERING MATHEMATICS…';status.setAttribute('role','status');
  const link=document.createElement('a');link.href=n.url;link.textContent='READ IN ARTICLE ↗';
  details.append(category,title,desc,status,link);
  if(connected.length){
    const h=document.createElement('h3');h.textContent='Connections ('+connected.length+')';details.append(h);
    for(const e of connected.slice(0,14)){
      const other=e.a===n?e.b:e.a;
      const row=document.createElement('div');row.className='kg-rel';
      row.textContent=(e.kind==='contains'?'STRUCTURE · ':'RELATED · ')+other.label;
      row.title=e.reason||e.kind;details.append(row);
    }
  }
  update();
  typesetDetails(generation);
}
for(const el of [search,subject,kind])el.addEventListener(el===search?'input':'change',()=>{selected=null;update();});
reset.addEventListener('click',()=>{scale=1;tx=ty=0;search.value='';subject.value='';kind.value='';selected=null;update();draw();});
let pan=null;svg.addEventListener('pointerdown',e=>{if(e.target===svg||e.target===viewport||e.target===eg){pan={x:e.clientX,y:e.clientY,tx,ty};svg.setPointerCapture(e.pointerId);}});svg.addEventListener('pointermove',e=>{if(pan){const rect=svg.getBoundingClientRect();tx=pan.tx+(e.clientX-pan.x)/rect.width*900;ty=pan.ty+(e.clientY-pan.y)/rect.height*610;draw();}});svg.addEventListener('pointerup',()=>{pan=null;});svg.addEventListener('wheel',e=>{e.preventDefault();const rect=svg.getBoundingClientRect();const px=(e.clientX-rect.left)/rect.width*900,py=(e.clientY-rect.top)/rect.height*610;const gx=(px-tx)/scale,gy=(py-ty)/scale;scale=Math.max(.55,Math.min(5,scale*(e.deltaY>0?.91:1.09)));tx=px-gx*scale;ty=py-gy*scale;draw();},{passive:false});
function draw(){viewport.setAttribute('transform',`translate(${tx} ${ty}) scale(${scale})`);for(const n of nodes)n.el.setAttribute('transform',`translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);for(const e of edges){e.el.setAttribute('x1',e.a.x);e.el.setAttribute('y1',e.a.y);e.el.setAttribute('x2',e.b.x);e.el.setAttribute('y2',e.b.y);}}
update();draw();
})();
