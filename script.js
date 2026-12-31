if('scrollRestoration' in history)history.scrollRestoration='manual';
scrollTo(0,0);
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const deck=$('deck');
// ===== YOUR PHOTOS =====
// Put your pictures in the "photos" folder, named first, second, third...
// Change the words beside each name to your own note.
const PHOTOS=[
 ['first','My favourite Day💗'],
 ['second','Also jeb khali day😂'],
 ['third','Just chilling like always'],
 ['fourth','That big laugh'],
 ['fifth','Always together'],
 ['sixth','Love you yrrr ❤️'],
 ['seventh','A day to remember'],
 ['eighth','My best friend']
];
// =======================
// finds name.jpg, .jpeg or .png; shows a soft placeholder until it exists
function load(name,box){const ext=['jpg','jpeg','png','JPG'];let i=0;const im=new Image();
im.onload=()=>{box.textContent='';box.append(im);box.classList.add('has')};
im.onerror=()=>{if(++i<ext.length)im.src=`photos/${name}.${ext[i]}`};
im.decoding='async';im.alt=name+' photo';im.src=`photos/${name}.${ext[0]}`}
// photo swiping: the cards stay in place, only their order changes
let at=0,busy=false;
const cards=PHOTOS.map(([name,text])=>{const f=document.createElement('figure');f.className='card';
const p=document.createElement('div');p.className='pic';p.textContent='Your photo here';
const c=document.createElement('figcaption');c.textContent=text;f.append(p,c);deck.append(f);load(name,p);drag(f);return f});
const N=cards.length;
function stack(){cards.forEach((c,i)=>{const d=(i-at+N)%N;c.style.zIndex=N-d;c.style.opacity=d<3?1:0;c.style.visibility=d<3||d===N-1?'visible':'hidden';
c.style.transform=`translateY(${Math.min(d,3)*12}px) scale(${1-Math.min(d,3)*.035}) rotate(${d?(d%2?4:-4):0}deg)`});
$('count').textContent=`${at+1} of ${N}`}
function go(step,dir){if(busy)return;busy=true;
const out=step>0?cards[at]:cards[(at-1+N)%N];
const away=`translateX(${dir*130}%) rotate(${dir*18}deg)`;
if(step>0){out.style.transform=away;setTimeout(()=>{at=(at+1)%N;stack();busy=false},280)}
else{out.style.transition='none';out.style.zIndex=N+1;out.style.opacity=1;out.style.transform=away;out.offsetWidth;out.style.transition='';at=(at-1+N)%N;stack();setTimeout(()=>busy=false,450)}}
function drag(c){let x=null,y=0,d=0,t=0;
c.onpointerdown=e=>{if(busy||c!==cards[at])return;x=e.clientX;y=e.clientY;d=0;t=e.timeStamp;dragging=true;c.setPointerCapture(e.pointerId);c.style.transition='none'};
c.onpointermove=e=>{if(x===null)return;d=e.clientX-x;c.style.transform=`translate(${d}px,${(e.clientY-y)*.15}px) rotate(${d/20}deg)`};
const end=e=>{if(x===null)return;x=null;dragging=false;c.style.transition='';
const flick=Math.abs(d)>30&&e.timeStamp-t<250;
if(e.type==='pointerup'&&(Math.abs(d)>80||flick))go(1,Math.sign(d));else stack()};
c.onpointerup=end;c.onpointercancel=end}
$('next').onclick=()=>go(1,-1);$('prev').onclick=()=>go(-1,-1);
stack();
// blooming flower at the top
[[12,92,'#ff8fab'],[10,72,'#ffb7cd'],[8,52,'#ffd9e4'],[6,32,'#ffd27a']].forEach(([n,r,col],k)=>{for(let i=0;i<n;i++){
const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('transform',`rotate(${i*360/n+k*17})`);
w.innerHTML=`<path style="animation-delay:${k*.25+i*.04}s" d="M0 0C${-r*.5} ${-r*.3} ${-r*.35} ${-r*.85} 0 ${-r}C${r*.35} ${-r*.85} ${r*.5} ${-r*.3} 0 0Z" fill="${col}" stroke="#fff6ec" stroke-width=".8"/>`;
$('bloom').append(w)}});
[['★','You always listen to me'],['♥','Your smile fixes my mood'],['✿','You keep my secrets'],['☀','Everything feels happy with you']].forEach(([a,b])=>{const k=document.createElement('button');k.className='flip';k.innerHTML=`<span><em>${a}</em><em>${b}</em></span>`;k.onclick=()=>k.classList.toggle('on');document.querySelector('.flips').append(k)});
const msg='Dear sister,\nThis year was brighter because you were in it. Thank you for every talk, every laugh and every time you stood by me.\n\nMay 2027 give you all the happiness you give me.\n\nI love you so so soooo muchh diduuu ❤️ 🫂';
let typed=false;
function type(){if(typed)return;typed=true;let i=0;if(calm)return $('letter').textContent=msg;const t=setInterval(()=>{$('letter').textContent=msg.slice(0,++i);if(i>=msg.length)clearInterval(t)},35)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.contains($('letter')))type()}}),{threshold:.15});
document.querySelectorAll('.r').forEach(el=>io.observe(el));
const cv=$('sky'),g=cv.getContext('2d');let W,H,sparks=[],rockets=[];
function size(){const r=1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)}size();addEventListener('resize',size);
const rnd=(a,b)=>a+Math.random()*(b-a);
const flowers=Array.from({length:10},(_,i)=>({x:rnd(0,W),y:rnd(0,H),s:rnd(6,13),v:rnd(.3,.9),a:rnd(0,7),spin:rnd(-.012,.012),full:i%3===0,c:['#ffb7cd','#ff8fab','#ffe0ea','#d9b8ff'][i%4]}));
function petal(s,c){g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-s*.8,-s*.4,-s*.6,-s*1.15,-s*.15,-s);g.lineTo(0,-s*.82);g.lineTo(s*.15,-s);g.bezierCurveTo(s*.6,-s*1.15,s*.8,-s*.4,0,0);g.fill()}
function flower(f){g.save();g.translate(f.x,f.y);g.rotate(f.a);if(f.full){for(let i=0;i<5;i++){petal(f.s,f.c);g.rotate(Math.PI*.4)}g.fillStyle='#ffd27a';g.beginPath();g.arc(0,0,f.s*.18,0,7);g.fill()}else petal(f.s,f.c);g.restore()}
function burst(x,y){const cols=['#ffd27a','#ff8fab','#a78bfa','#7ee8fa','#fff6ec'],c=cols[Math.random()*5|0],c2=cols[Math.random()*5|0],heart=Math.random()<.3;
for(let i=0;i<40;i++){const a=i/40*6.283;let dx,dy;if(heart){dx=Math.pow(Math.sin(a),3)*3.4;dy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*.21}else{const v=i%2?rnd(3,4.5):rnd(1.2,2.4);dx=Math.cos(a)*v;dy=Math.sin(a)*v}
sparks.push({x,y,dx,dy,l:1,c:i%2?c:c2})}}
let dragging=false;
function frame(t){if(dragging){requestAnimationFrame(frame);return}g.clearRect(0,0,W,H);g.globalAlpha=.75;
flowers.forEach(f=>{f.y+=f.v;f.x+=Math.sin(t/900+f.s)*.6;f.a+=f.spin;if(f.y>H+20){f.y=-20;f.x=rnd(0,W)}flower(f)});
g.globalCompositeOperation='lighter';g.lineCap='round';g.lineWidth=2.5;
const line=(p,c,al)=>{g.globalAlpha=al;g.strokeStyle=c;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.dx*4,p.y-p.dy*4);g.stroke()};
rockets=rockets.filter(r=>{r.y+=r.dy;line(r,'#ffd27a',1);if(r.y>r.top)return true;burst(r.x,r.y);return false});
sparks=sparks.filter(p=>(p.l-=.013)>0);sparks.forEach(p=>{p.x+=p.dx;p.y+=p.dy;p.dx*=.975;p.dy=p.dy*.975+.04;line(p,p.c,p.l)});
g.globalCompositeOperation='source-over';requestAnimationFrame(frame)}
if(!calm)requestAnimationFrame(frame);
const show=n=>{if(!calm)for(let i=0;i<n;i++)setTimeout(()=>rockets.push({x:rnd(W*.15,W*.85),y:H,dx:0,dy:-rnd(9,12),top:H*rnd(.15,.45)}),i*350)};
$('env').onclick=()=>{if($('cover').classList.contains('open'))return;$('cover').classList.add('open');setTimeout(()=>{$('pop').hidden=false;$('play').focus()},900)};
const song=$('song');
// play() must run directly inside the tap, or the browser blocks it
$('play').onclick=()=>{song.play().catch(()=>{});$('pop').hidden=true;document.body.classList.remove('lock');show(5)};
$('boom').onclick=()=>show(9);
