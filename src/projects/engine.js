/* eslint-disable no-sequences, no-unused-expressions, no-mixed-operators */
// The projects page: name wheel, project pages, and the scroll that carries you between them.
// Plain DOM on purpose. Every frame of the scroll is driven by hand, so React only mounts it and owns the address.
// host: { go(id, 'push' | 'replace' | 'open'), back(), cameFromWheel(), leave(path) }
import { headerHTML } from '../components/SiteHeader';
import { writingFor } from './writing';

export function mountProjects(app,P,id,host){
const N=P.length,$=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const mod=(a,n)=>((a%n)+n)%n,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const near=(from,to)=>{let d=mod(to-from,N);return d>N/2?d-N:d};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const off=new AbortController(),on=(type,f)=>window.addEventListener(type,f,{signal:off.signal});let dead=false;
const index=id=>P.findIndex(p=>p.id===id);
let phone,narrow,H,W,S,D;
function measure(){W=app.clientWidth||window.innerWidth;H=app.clientHeight||window.innerHeight;phone=W<1000;narrow=!phone&&W<1320;S=phone?112:104;D=H-S;app.className='pj '+(phone?'phone':narrow?'desk narrow':'desk');app.style.setProperty('--peek',S+'px')}

/* ---------- tuning: every number that decides how it feels ---------- */
const FEEL={
  touchResist:.55,     // Apple's rubber-band constant
  wheelResist:.36,     // trackpad and mouse get a stiffer band
  touchCommit:.42,     // drag + throw, as a share of screen height, needed to go to the next project
  throwMs:260,         // how much release speed counts toward that
  wheelCommit:.45,     // same idea for trackpads, share of screen height
  leak:.32,            // seconds: slow scrolling drains away, only a hard scroll builds up
  back:{r:.20,z:1},go:{r:.52,z:1},follow:{r:.20,z:1},
};
const band=(raw,c)=>(1-1/(raw*c/H+1))*H, unband=(x,c)=>x/(H-x)*H/c, bandSlope=(raw,c)=>c/(raw*c/H+1)**2;
function step(o,target,s,dt){const w=2*Math.PI/s.r,n=Math.ceil(dt/.004),h=dt/n;for(let i=0;i<n;i++){o.v+=(-w*w*(o.x-target)-2*s.z*w*o.v)*h;o.x+=o.v*h}}

/* ---------- pages ---------- */
function artEl(p,w){const i=new Image(),{ratio,round}=p.art;i.src=p.image;i.alt='';i.className='art';i.draggable=false;i.style.width=w+'px';i.style.height=w*ratio+'px';if(round)i.style.borderRadius=w*round+'px';return i}
const link=([label,url],c)=>`<a class="${c}" target="_blank" rel="noopener" href="${url}">${label}</a>`;
const linksEl=p=>p.links.length?`<div class="links">${p.links.map((l,k)=>link(l,k?'more':'btn')).join('')}</div>`:'';
function buildPage(i){
  const p=P[i],n=P[mod(i+1,N)],el=$('main','page');el.style.setProperty('--bg',p.bg);el.style.setProperty('--on',p.text);
  const sc=$('div','scroller');sc.tabIndex=-1;sc.setAttribute('role','region');sc.setAttribute('aria-label',p.title);const c=$('div','content');
  const art=artEl(p,phone?Math.min(p.art.phone,W-40):Math.min(p.art.laptop,narrow?W-352:W-660)),o={i,el,sc,c,art,fade:[]};
  const add=e=>{c.append(e);o.fade.push(e)};
  if(phone){const b=$('button','back','← All projects');b.onclick=()=>host.cameFromWheel()?host.back():close();const t=$('h1','title',p.title),l=$('p','line',p.line);c.append(b,t,l,art);o.title=t;o.back=b;o.fade.push(b,l);if(p.links.length)add($('div','',linksEl(p)))}
  else c.append(art);
  const about=()=>$('div','about',`<h1 class="pj-hidden">${p.title}</h1><p>${p.line}</p>${linksEl(p)}`);
  if(narrow)add(about());
  const words=writingFor(p.id);if(words)add($('div','text',words));
  const st=$('a','strip',`<span class="peek">${n.title}</span>`);st.href=n.href;st.style.background=n.bg;st.style.color=n.text;st.setAttribute('aria-label','Next project: '+n.title);
  st.onclick=e=>{if(newTab(e))return;e.preventDefault();if(M.mode!=='go'){M.dir=1;commit(300)}};
  sc.append(c,st);el.append(sc);o.strip=st;
  o.peek=$('span','peek',p.title);o.peek.setAttribute('aria-hidden','true');o.peek.style.opacity=0;el.append(o.peek);
  o.chrome=$('div','chrome');
  if(!phone){o.chrome.append($('header','site-header',headerHTML('projects')));o.wheel=buildWheel(i);o.chrome.append(o.wheel.el);if(!narrow)o.chrome.append(about())}
  el.prepend(o.chrome);bindPull(o);return o}   // first in the page, so Tab reaches the menu before the project
const newTab=e=>e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;
const FADE=[1,.62,.44,.3,.18,.09,0,0];const fade=d=>{d=Math.min(6,Math.abs(d));const a=Math.floor(d);return lerp(FADE[a],FADE[a+1],d-a)};
function buildWheel(i){const el=$('nav','wheel');el.setAttribute('aria-label','Projects');const as=P.map((p,j)=>{const a=$('a',j===i?'here':'',p.title);a.href=p.href;if(j===i)a.setAttribute('aria-current','page');a.onclick=e=>{if(newTab(e))return;e.preventDefault();if(j!==cur.i)jump(j)};a.onfocus=()=>{if(a.matches(':focus-visible'))WH.t=WH.x+near(WH.x,j),run()};el.append(a);return a});
  el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();WH.t+=norm(e)/70;WH.last=performance.now();WH.free=true;run()},{passive:false});return{el,as}}
// Both pages in a transition draw the same wheel: one underlined name (sel), and p is how far along the change is.
function drawWheel(o,w,sel,p){if(!o||!o.wheel)return;o.wheel.as.forEach((a,j)=>{const d=near(w,j),f=fade(d);a.style.transform=`translateY(${d*42}px)`;a.style.opacity=j===cur.i&&f>0?Math.max(f,1-p*4):f;a.classList.toggle('here',j===sel);a.style.visibility=f>0.01?'visible':'hidden'})}

/* ---------- state ---------- */
let cur,sheet,prev,isJump=false;
// x is how far the neighbour has come in. dir 1: next rises from below. dir -1: this page slides down off the previous one.
const M={x:0,v:0,raw:0,mode:'idle',last:0,dir:1};
const WH={x:0,v:0,t:0,last:0,free:false};         // laptop name wheel
const REST={x:0,v:0,raw:0,mode:'idle'},maxTop=o=>o.sc.scrollHeight-o.sc.clientHeight,ty=y=>y?`translate3d(0,${y}px,0)`:'';
function park(o){o.el.style.visibility='hidden';o.el.inert=true}
function setSheet(i){if(sheet)sheet.el.remove();sheet=buildPage(i);park(sheet);app.append(sheet.el)}
function setPrev(i){if(prev)prev.el.remove();prev=buildPage(i);park(prev);app.prepend(prev.el);prev.sc.scrollTop=maxTop(prev)}
function neighbours(){setSheet(mod(cur.i+1,N));setPrev(mod(cur.i-1,N))}
let want=null;const go=(id,how)=>{want=id;host.go(id,how)};
function show(i){dropGhost();if(cur)cur.el.remove();cur=buildPage(i);app.append(cur.el);isJump=false;neighbours();Object.assign(M,REST);WH.x=WH.t=i;WH.v=0;draw();cur.sc.focus({preventScroll:true})}
// Place a page as if it had risen y px short of the top; q is 0 when it fills the screen, 1 when only its strip shows.
function place(o,y,q,jump){o.el.style.transform=ty(y);o.chrome.style.transform=ty(-y);
  if(phone){o.c.style.transform=ty(-(o.title.offsetTop-20)*q);o.back.style.opacity=q?clamp(1-q*2,0,1):''}else o.peek.style.opacity=jump||!q?0:clamp(1-(1-q)*2.2,0,1)}
function draw(){
  if(!cur)return;const x=M.x,down=M.dir<0,start=isJump?-S:0,on=x>start+.05,p=clamp((x-start)/(D-start),0,1);
  let shift=0,y=0,q=0;                                                    // of the current page
  if(R){const left=R.x,g=D-left;
    if(R.dir>0){y=left;q=clamp(left/R.span,0,1);R.ghost.sc.style.transform=ty(-(R.j?(g+S)*.3:g))}
    else{shift=-left;place(R.ghost,g+maxTop(cur)-cur.sc.scrollTop,g/D)}}
  if(on&&down){y+=x;q=p}else if(on)shift-=isJump?(x+S)*.3:x;
  cur.sc.style.transform=ty(shift);place(cur,y,q,R&&R.j);
  sheet.el.style.visibility=on&&!down?'visible':'hidden';if(on&&down&&prev.el.style.visibility!=='visible')prev.sc.scrollTop=maxTop(prev);prev.el.style.visibility=on&&down?'visible':'hidden';
  const other=down?prev:sheet;
  if(on){if(down)prev.sc.style.transform=ty(-(D-x));else place(sheet,D-x,1-p,isJump)}
  if(!phone){const w=WH.x+p*near(WH.x,other.i),sel=p<.5?cur.i:other.i;drawWheel(cur,w,sel,p);if(on)drawWheel(other,w,sel,p);if(R)drawWheel(R.ghost,w,sel,p)}}
function clean(o){for(const e of[o.el,o.chrome,o.c,o.sc])e.style.transform='';o.el.style.visibility='';o.el.inert=false;if(o.back)o.back.style.opacity='';o.peek.style.opacity=0}
let R=null;   // what is left of a landing after the new page has taken over
function dropGhost(){if(R){R.ghost.el.remove();R=null;if(cur)clean(cur)}}
function finish(keep){
  dropGhost();const o=cur;if(M.dir>0){cur=sheet;sheet=null}else{cur=prev;prev=null}
  if(!keep)o.el.remove();const picked=isJump;clean(cur);Object.assign(M,REST);isJump=false;WH.x=WH.t=cur.i;WH.v=0;WH.free=false;
  go(P[cur.i].id,picked?'push':'replace');neighbours();if(!keep)draw();cur.sc.focus({preventScroll:true})}
// A new push during a landing: the new page takes over at once and the rest of the slide finishes around it.
function handoff(){const r={x:D-M.x,v:-M.v,span:D-(isJump?-S:0),ghost:cur,j:isJump,dir:M.dir};finish(true);R=r;r.ghost.el.inert=true;
  if(r.dir>0)app.insertBefore(r.ghost.el,cur.el);else cur.el.after(r.ghost.el);draw();run()}
function commit(v){if(calm){finish();return}(M.dir>0?sheet:prev).el.inert=false;M.mode='go';const w=2*Math.PI/FEEL.go.r;M.v=clamp(v==null?M.v:v,0,w*(D-M.x)*.96);lock=true;run()}
function jump(j){if(M.mode==='go')handoff();if(j===cur.i)return;setSheet(j);isJump=true;M.dir=1;M.x=-S;M.v=0;commit(0)}

/* ---------- one animation loop, only runs while something moves ---------- */
let raf=0,T0=0;function run(){if(!raf){T0=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;if(dead)return;const dt=clamp((t-T0)/1000,.001,.034);T0=t;let live=false;
  if(M.mode==='go'){step(M,D,FEEL.go,dt);if(M.x>=D-.4){finish()}else live=true}
  else if(M.mode==='follow'){const idle=G.easing||t-M.last>(G.mouse?120:50);M.raw*=Math.exp(-dt/(idle?.03:FEEL.leak));step(M,band(M.raw,FEEL.wheelResist),idle?FEEL.back:FEEL.follow,dt);M.x=Math.max(0,M.x);if(idle&&M.x<.3&&Math.abs(M.v)<8){Object.assign(M,{x:0,v:0,raw:0,mode:'idle'})}else live=true}
  else if(M.mode==='back'){step(M,0,FEEL.back,dt);if(M.x<0){M.x=0;M.v=0}if(M.x<.3&&Math.abs(M.v)<8)Object.assign(M,{x:0,v:0,raw:0,mode:'idle'});else live=true}
  if(!phone&&cur){if(WH.free&&t-WH.last>130)WH.t=Math.round(WH.t),WH.free=false;step(WH,WH.t,{r:.26,z:1},dt);if(Math.abs(WH.x-WH.t)>.002||Math.abs(WH.v)>.01||WH.free)live=true;else{WH.x=WH.t;WH.v=0}}
  if(R){step(R,0,FEEL.go,dt);if(R.x<.4){dropGhost()}else live=true}
  if(L&&L.tick(dt,t))live=true;
  draw();if(live&&!raf)raf=requestAnimationFrame(tick)}

/* ---------- trackpad + mouse ---------- */
const norm=e=>e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*H:e.deltaY;
let G={t:0,d:0,s:0,peak:0,valley:0,rate:0,armed:false,mouse:false},lock=false,lastTouch=0;
const atEnd=o=>o.sc.scrollHeight-o.sc.clientHeight-o.sc.scrollTop<=2;
// One swipe is one push. A trackpad swipe dips and surges when the fingers lift, so a surge alone is not a new push.
// A new push is a hand starting over: the speed falls to almost nothing, or the scroll goes quiet, and then rises.
function sense(e,ad,dir){
  const gap=Math.max(1,e.timeStamp-G.t);let rate=ad*16/clamp(gap,8,120);
  if(dir!==G.s)G.peak=G.valley=0;
  const clicky=ad>=100&&ad===G.d,steady=gap<250&&ad>=(clicky?.4*G.valley*gap/16:.5*G.d),quiet=steady&&G.peak?1:Math.exp(-Math.max(0,gap-32)/40);   // picking up at the same speed after a stutter is still the same swipe
  if(steady&&!clicky&&gap>32&&G.peak)rate=Math.min(ad,G.peak);   // the gap was the page stuttering, not the hand slowing
  G.valley*=quiet;
  const push=!G.peak||rate>G.valley*1.5+3*quiet&&G.valley<Math.max(4,G.peak*.15);
  if(push||rate>=G.peak)G.peak=G.valley=rate;else G.valley=Math.min(G.valley,rate);
  G.mouse=ad>=100&&(ad===G.d||gap>40);G.t=e.timeStamp;G.d=ad;G.s=dir;G.rate=rate;return push}
const atTop=o=>o.sc.scrollTop<=1,atEdge=(o,dir)=>dir>0?atEnd(o):atTop(o);
function onWheel(e){
  if(e.ctrlKey||!cur)return;const dy=norm(e);if(!dy)return;if(calm){if(!cur.sc.contains(e.target))cur.sc.scrollTop+=dy;return}const dir=Math.sign(dy);
  if(dir!==G.s&&M.x<=.5)G.armed=false;
  const push=sense(e,Math.abs(dy),dir);G.easing=!push&&G.rate<G.peak*.55;      // the hand has let go, this is coasting
  const landing=(M.mode==='go'?M.dir:R?R.dir:0)===dir;                 // still arriving, and pushing the same way
  if(M.mode==='go'||lock&&!G.mouse){if(!push){e.preventDefault();return}        // the tail of the swipe that brought you here
    if(M.mode==='go')handoff()}
  lock=false;                             // a new push: the page is yours, even mid-landing
  const edge=atEdge(cur,dir),pulled=M.raw>1||M.x>.5;
  // Only a push that starts at the edge can leave a project. One that starts further in, or during a landing, stops here.
  if(push)G.armed=(edge||pulled)&&!landing;else if(!edge&&!pulled)G.armed=false;
  if(edge&&!pulled)M.dir=dir;
  if(pulled||edge){e.preventDefault();
    if(M.mode!=='follow'){M.raw=unband(M.x,FEEL.wheelResist);M.mode='follow'}
    M.raw=Math.max(0,M.raw+dy*M.dir*(G.easing?.1:G.armed?(G.mouse?1.25:1):.3));if(!G.armed)M.raw=Math.min(M.raw,130);M.last=performance.now();
    if(G.armed&&M.raw>FEEL.wheelCommit*H)commit();run()}
  else if(!cur.sc.contains(e.target)){e.preventDefault();cur.sc.scrollTop+=dy}}
app.addEventListener('wheel',onWheel,{passive:false,signal:off.signal});

/* ---------- touch ---------- */
function bindPull(o){const s=o.sc;let y,on=false,armed,raw=0,hist=[],lastTop=0,lastT=0,vel=0;
  s.addEventListener('touchstart',e=>{if(M.mode==='go')handoff();const from=R?R.dir:0;if(o!==cur||calm||e.touches.length>1||M.mode==='go'){on=false;return}on=true;y=e.touches[0].clientY;armed={1:atEnd(o)&&from!==1,'-1':atTop(o)&&from!==-1};hist=[[e.timeStamp,y]];raw=M.x>0?unband(M.x,FEEL.touchResist):0;if(M.x>0){M.mode='drag';M.v=0}},{passive:true});
  s.addEventListener('touchmove',e=>{if(!on)return;const ny=e.touches[0].clientY,dy=y-ny,now=e.timeStamp;y=ny;hist.push([now,y]);while(hist.length>2&&now-hist[0][0]>90)hist.shift();lastTouch=performance.now();
    if(raw<=0&&dy&&atEdge(o,Math.sign(dy)))M.dir=Math.sign(dy);
    if(raw>0||(dy&&atEdge(o,Math.sign(dy)))){if(e.cancelable)e.preventDefault();raw=Math.max(0,raw+dy*M.dir);if(raw>0)s.scrollTop=M.dir>0?s.scrollHeight:0;M.mode='drag';M.x=Math.min(D,band(raw,FEEL.touchResist));if(!raf)raf=requestAnimationFrame(tick)}},{passive:false});
  const end=e=>{if(!on)return;on=false;lastTouch=performance.now();if(raw<=0){if(M.mode==='drag')M.mode='idle';return}
    const a=hist[0],b=hist[hist.length-1],still=e.timeStamp-b[0]>70,v=still||b[0]===a[0]?0:M.dir*(a[1]-b[1])/(b[0]-a[0]);   // px per ms, positive toward the neighbour
    M.v=v*1000*bandSlope(raw,FEEL.touchResist);
    const push=armed[M.dir]?raw+Math.max(0,v)*FEEL.throwMs:0;
    if(e.type==='touchend'&&v>-.1&&push>FEEL.touchCommit*H)commit();else{M.mode='back';run()}raw=0};
  s.addEventListener('touchend',end);s.addEventListener('touchcancel',end);
  // Coasting into the end of the page: a small bounce that hints at what's next, never a page change.
  s.addEventListener('scroll',()=>{const now=performance.now(),dt=now-lastT;if(dt>0&&dt<100)vel=(s.scrollTop-lastTop)/dt;lastTop=s.scrollTop;lastT=now;
    if(o===cur&&!on&&!calm&&now-lastTouch<4000&&lastTouch>G.t&&M.mode==='idle'&&Math.abs(vel)>.3&&atEdge(o,Math.sign(vel))){M.dir=Math.sign(vel);M.mode='back';M.v=Math.min(Math.abs(vel)*900,2600);vel=0;run()}},{passive:true})}

/* ---------- phone: the wheel is the first screen ---------- */
let L=null;const hex=h=>[1,3,5].map(k=>parseInt(h.substr(k,2),16)),mix=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,k)=>Math.round(lerp(v,b[k],t)))})`};
function landing(i){
  const el=$('main','landing'),stage=$('div','stage'),wheel=$('div','pwheel'),foot=$('div','foot','<p class="line"></p><button class="btn"></button>');
  el.append($('header','site-header',headerHTML('projects')),stage,wheel,foot);app.append(el);
  const arts=P.map(p=>{const h=stage.clientHeight,a=artEl(p,Math.min(p.art.wheel,W-40)),w=parseFloat(a.style.width),ah=w*p.art.ratio;a.style.left=(W-w)/2+'px';a._top=ah>h-12?12:(h-ah)/2;a.style.top=a._top+'px';stage.append(a);return a});
  const X={x:i,v:0,t:i,drag:false},line=foot.firstChild,btn=foot.lastChild;let shown=-1,moved=false;
  const bs=P.map((p,j)=>{const b=$('button','',p.title);b.onclick=()=>{if(moved)return;const d=near(X.x,j);if(Math.abs(d)<.4)open(j);else{X.t=X.x+d;run()}};wheel.append(b);return b});
  btn.onclick=()=>{if(!moved)open(mod(Math.round(X.x),N))};
  const F=[1,.55,.25,0,0];
  const paint=()=>{const a=Math.floor(X.x),f=X.x-a,A=P[mod(a,N)],Z=P[mod(a+1,N)],t=clamp((f-.2)/.6,0,1),bg=mix(A.bg,Z.bg,t),c=mix(A.text,Z.text,t>.5?1:0);el.style.background=bg;el.style.color=c;el.style.setProperty('--bg',bg);el.style.setProperty('--on',c);
    bs.forEach((b,j)=>{const d=near(X.x,j),k=Math.min(3,Math.abs(d)),q=Math.floor(k),o=lerp(F[q],F[q+1],k-q);b.style.transform=`translate3d(0,${d*44}px,0)`;b.style.opacity=o;b.style.visibility=o>.01?'visible':'hidden'});
    arts.forEach((m,j)=>{const d=near(X.x,j),o=clamp(1-Math.abs(d)*1.9,0,1);m.style.opacity=o;m.style.visibility=o?'visible':'hidden';m.style.transform=`translate3d(0,${d*70}px,0)`});
    const n=mod(Math.round(X.x),N);if(n!==shown){shown=n;line.textContent=P[n].line;btn.textContent='Open '+P[n].title}line.style.opacity=clamp(1-Math.abs(X.x-Math.round(X.x))*2.4,0,1)};
  let y,y0,h=[];const down=e=>{if(e.target.closest('.site-header'))return;y=y0=e.clientY;h=[[e.timeStamp,y]];X.drag=true;moved=Math.abs(X.v)>1;X.v=0;X.t=X.x},
  move=e=>{if(!X.drag)return;const n=e.timeStamp;if(!moved&&Math.abs(e.clientY-y0)>6){moved=true;y=e.clientY;try{el.setPointerCapture(e.pointerId)}catch{}}if(moved){X.x-=(e.clientY-y)/44;y=e.clientY;h.push([n,y]);while(h.length>2&&n-h[0][0]>90)h.shift();run()}},
  up=e=>{if(!X.drag)return;X.drag=false;const a=h[0],b=h[h.length-1],v=b[0]===a[0]||e.timeStamp-b[0]>70?0:(a[1]-b[1])/(b[0]-a[0]);   // px/ms
    X.v=v*1000/44;X.t=Math.round(X.x+clamp(v*230/44,-6,6));run();setTimeout(()=>moved=false,0)};
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  let wl=0;el.addEventListener('wheel',e=>{e.preventDefault();X.t+=norm(e)/90;wl=performance.now();run()},{passive:false});
  L={el,X,bs,arts,stage,wheel,paint,tick(dt,t){if(X.drag){paint();return false}if(wl&&t-wl>130){X.t=Math.round(X.t);wl=0}step(X,X.t,{r:.46,z:1},dt);const live=wl||Math.abs(X.x-X.t)>.002||Math.abs(X.v)>.01;if(!live){X.x=mod(X.t,N);X.t=X.x;X.v=0}paint();return live}};
  paint()}
// Opening: the name and picture you tapped travel to their places on the page.
let morphing=false;
function morph(dir,i,done){morphing=true;const la=L.arts[i],r=e=>e.getBoundingClientRect();
  const a0=r(la),a1=r(cur.art),st=r(L.stage),crop=Math.max(0,a0.bottom-st.bottom)/a0.height*100;
  la.style.visibility='hidden';cur.el.style.background='transparent';cur.strip.style.visibility='hidden';
  const o={x:dir>0?0:1,v:0},to=dir>0?1:0;let t0=performance.now();
  const f=t=>{step(o,to,{r:.44,z:1},clamp((t-t0)/1000,.001,.034));t0=t;const q=Math.abs(o.x-to)<.002?to:o.x;
    cur.title.style.transform=`translateY(${(1-q)*14}px)`;cur.title.style.opacity=clamp(q*2-1,0,1);
    cur.art.style.transform=`translate(${(a0.left-a1.left)*(1-q)}px,${(a0.top-a1.top)*(1-q)}px) scale(${lerp(a0.width/a1.width,1,q)})`;cur.art.style.clipPath=crop?`inset(0 0 ${crop*(1-q)}% 0)`:'';
    cur.fade.forEach(e=>e.style.opacity=clamp(q*2-1,0,1));L.el.querySelectorAll('.site-header,.foot,.pwheel').forEach(e=>e.style.opacity=clamp(1-q*2.2,0,1));
    if(q===to){cur.el.style.background='';cur.strip.style.visibility='';for(const e of[cur.title,cur.art]){e.style.transform='';e.style.clipPath='';e.style.opacity=''}cur.fade.forEach(e=>e.style.opacity='');morphing=false;done();sync(want)}else if(!dead)requestAnimationFrame(f)};
  calm?(o.x=to,f(performance.now())):requestAnimationFrame(f)}
function open(i,push=true){if(morphing||!L)return;L.X.x=L.X.t=i;L.X.v=0;L.paint();show(i);if(push)go(P[i].id,'open');morph(1,i,()=>{L.el.remove();L=null})}
function close(){if(morphing||L)return;dropGhost();const i=cur.i;M.mode='idle';M.x=0;draw();cur.sc.scrollTop=0;landing(i);app.insertBefore(L.el,cur.el);for(const o of[sheet,prev])if(o)o.el.remove();sheet=prev=null;
  morph(-1,i,()=>{cur.el.remove();cur=null;L.el.querySelectorAll('.site-header,.foot,.pwheel').forEach(e=>e.style.opacity='');L.paint()});if(want)go(null,'replace')}

function boot(){measure();app.innerHTML='';cur=sheet=prev=L=R=null;Object.assign(M,REST);morphing=false;const i=index(want);if(phone&&i<0)landing(0);else show(Math.max(0,i))}
// The address changed from outside (back, forward): catch up with it.
function sync(id){want=id;if(morphing||dead)return;const i=index(id);
  if(L){if(i>=0)open(i,false)}else if(phone&&i<0){if(cur)close()}else if(cur&&Math.max(0,i)!==cur.i)show(Math.max(0,i))}
app.addEventListener('click',e=>{const a=e.target.closest('.site-header a');if(!a||newTab(e))return;e.preventDefault();const to=a.getAttribute('href');
  if(to!=='/projects')host.leave(to);else if(cur&&cur.i)jump(0)},{signal:off.signal});
// The scroller holds focus so arrow keys work; the first Tab still starts from the menu.
on('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&!phone&&cur&&document.activeElement===cur.sc){e.preventDefault();cur.chrome.querySelector('a').focus()}});
on('keydown',e=>{if(cur&&!e.target.closest('a,button')&&M.mode==='idle'&&!calm&&!e.repeat){const d=['ArrowDown',' ','PageDown'].includes(e.key)?1:['ArrowUp','PageUp'].includes(e.key)?-1:0;if(d&&atEdge(cur,d)){e.preventDefault();M.dir=d;M.mode='back';M.v=2200;run()}}});
// Follow the real size of the page: Safari can report no height while loading, and phones change it as toolbars move.
let again=0;
function resized(){clearTimeout(again);if(dead)return;const w=app.clientWidth,h=app.clientHeight;if(!w||!h||(w===W&&h===H))return;
  if(morphing||M.mode!=='idle'||R||(L&&L.X.drag)){again=setTimeout(resized,60);return}
  if(w!==W){boot();return}
  measure();if(L){const i=mod(Math.round(L.X.x),N);L.el.remove();landing(i)}else draw()}
const watch=new ResizeObserver(resized);
want=id;boot();watch.observe(app);
if(process.env.NODE_ENV!=='production')window.__p={get cur(){return cur},maxTop,sense:f=>f,get s(){return{dir:M.dir,residue:R&&R.x,x:M.x,mode:M.mode,raw:M.raw,cur:cur&&P[cur.i].id,land:L&&L.X.x,wheel:WH.x,top:cur&&cur.sc.scrollTop,H,D}}};
return{sync,focus(){if(cur)cur.sc.focus({preventScroll:true})},destroy(){dead=true;off.abort();watch.disconnect();clearTimeout(again);cancelAnimationFrame(raf);app.innerHTML=''}}}
