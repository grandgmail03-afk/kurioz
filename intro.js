/* KURIOZ · стартовый экран. Показывается один раз за визит (вкладку): при возврате из истории сразу открывается меню.
   Сорока, свет и находки лежат плоским слоем над ней. Шкатулка собрана из плоскостей CSS 3D, крышка вращается вокруг задней петли. */
(function(){
const root=document.documentElement,el=document.getElementById('intro');
if(!root.classList.contains('intro-on')){el.remove();return;}
const W=260,H=112,D=150,LH=58;               // ширина, высота корпуса, глубина, высота крышки
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ev=(n,d)=>{if(typeof track==='function')track(n,d);};
const uri=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;

/* ---------- рисунок ---------- */
const DEFS=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b4"/><stop offset=".45" stop-color="#d9ae62"/><stop offset="1" stop-color="#8f6230"/></linearGradient>
<radialGradient id="v" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#8d2c48"/><stop offset=".6" stop-color="#6a1f38"/><stop offset="1" stop-color="#431426"/></radialGradient>
<radialGradient id="r" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffb9b4"/><stop offset=".35" stop-color="#b52a45"/><stop offset="1" stop-color="#4a0d20"/></radialGradient>
<pattern id="h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0H4" stroke="#2a0a18" stroke-opacity=".34" stroke-width="1"/></pattern></defs>`;
const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${DEFS}${b}</svg>`;
const INK='#3a1a14';
const gold=(d,w=3)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d9ae62" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f9e8c0" stroke-width="${w*.3}" stroke-linecap="round"/>`;
const leaf=(x,y,r,l)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0Q${l*.35} ${-l*.42} ${l} 0Q${l*.35} ${l*.3} 0 0Z" fill="url(#g)" stroke="${INK}" stroke-width="1"/>`;
const mirror=(w,s)=>s+`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
const beads=(x1,x2,y)=>{let s='';for(let x=x1;x<=x2;x+=6)s+=`<circle cx="${x}" cy="${y}" r="2.1" fill="url(#g)" stroke="${INK}" stroke-width=".7"/>`;return s;};
const band=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#g)" stroke="${INK}" stroke-width="1"/>`;

function frontArt(){const c=W/2;
  const scroll=gold(`M${c-24} 58C${c-44} 34 ${c-62} 44 ${c-60} 56C${c-58} 66 ${c-46} 63 ${c-49} 55`)+gold(`M${c-26} 64C${c-52} 84 ${c-80} 80 ${c-86} 62C${c-90} 48 ${c-76} 44 ${c-74} 54`,2.6)
    +leaf(c-56,42,-150,22)+leaf(c-70,78,165,24)+leaf(c-86,60,-160,18)+leaf(c-40,76,120,13);
  const corner=gold('M16 36C18 22 26 18 40 18',2.6)+gold('M22 42C24 32 32 28 36 32C39 36 33 40 31 36',2)+leaf(38,18,-8,18)+leaf(16,36,98,16);
  return svg(W,H,`<rect width="${W}" height="${H}" fill="url(#v)"/><rect width="${W}" height="${H}" fill="url(#h)"/>
   ${band(.5,.5,W-1,9)}${beads(6,W-5,14)}${band(.5,H-13,W-1,12.5)}${beads(6,W-5,H-17)}${band(.5,9,7,H-22)}${band(W-7.5,9,7,H-22)}
   ${mirror(W,scroll+corner+`<g transform="translate(0 ${H}) scale(1 -1)">${corner}</g>`)}
   <path d="M${c} 28C${c+20} 34 ${c+27} 48 ${c+24} 62C${c+21} 78 ${c+10} 86 ${c} 92C${c-10} 86 ${c-21} 78 ${c-24} 62C${c-27} 48 ${c-20} 34 ${c} 28Z" fill="url(#g)" stroke="${INK}" stroke-width="1.5"/>
   <ellipse cx="${c}" cy="59" rx="14.5" ry="19" fill="${INK}"/><ellipse cx="${c}" cy="59" rx="12.5" ry="17" fill="url(#r)"/><ellipse cx="${c-4}" cy="51" rx="3" ry="5" fill="#fff" opacity=".55"/>
   ${leaf(c,29,-90,14)}${leaf(c-2,30,-140,14)}${leaf(c+2,30,-40,14)}`);}
function lidArt(L){const c=W/2,y=L-50;       // развёртка крышки: низ — передняя кромка
  const s=gold(`M${c-10} ${y+4}C${c-34} ${y-20} ${c-56} ${y-8} ${c-52} ${y+4}C${c-49} ${y+12} ${c-39} ${y+8} ${c-43} ${y+2}`,2.8)+leaf(c-48,y-8,-155,22)+leaf(c-22,y+8,160,20)
    +gold(`M20 ${L-44}C22 ${L-62} 34 ${L-66} 48 ${L-64}`,2.6)+leaf(46,L-64,0,18)+leaf(20,L-44,92,15);
  return svg(W,L,`<rect width="${W}" height="${L}" fill="url(#v)"/><rect width="${W}" height="${L}" fill="url(#h)"/>
   ${band(.5,L-14,W-1,13.5)}${beads(6,W-5,L-18)}${band(.5,0,9,L)}${band(W-9.5,0,9,L)}${band(.5,L*.5-3,W-1,5)}
   ${mirror(W,s)}<path d="M${c} ${y-26}L${c+13} ${y}L${c} ${y+20}L${c-13} ${y}Z" fill="url(#g)" stroke="${INK}" stroke-width="1.4"/><circle cx="${c}" cy="${y-1}" r="5" fill="url(#r)" stroke="${INK}"/>`);}
const footArt=svg(46,40,`<path d="M4 2H42C44 12 36 15 33 21C30 28 36 31 39 35Q34 40 25 37C16 34 15 24 12 17C10 11 3 10 4 2Z" fill="url(#g)" stroke="${INK}" stroke-width="1.6"/><path d="M11 7C22 10 27 18 26 31M20 6C30 9 32 13 29 18" fill="none" stroke="${INK}" stroke-width="1" opacity=".6"/>`);
const sideArt=svg(D,H,`<rect width="${D}" height="${H}" fill="#4d172a"/><rect width="${D}" height="${H}" fill="url(#h)"/>${band(.5,.5,D-1,9)}${band(.5,H-13,D-1,12.5)}`);
const cornerArt=svg(34,34,`<path d="M2 32V10Q2 2 10 2H32M8 26C8 14 14 8 26 8M8 26C14 27 17 21 12 19M26 8C27 14 21 17 19 12" fill="none" stroke="#d8bb94" stroke-width="1.3" stroke-linecap="round"/>`);
const S5=(()=>{let p='';for(let i=0;i<16;i++){const a=Math.PI/8*i-Math.PI/2,r=i%2?7:(i%4?14:21);p+=(i?'L':'M')+(22+r*Math.cos(a)).toFixed(1)+' '+(22+r*Math.sin(a)).toFixed(1);}return p+'Z';})();
const FINDS=[
 `<path d="${S5}" fill="url(#g)" stroke="${INK}"/>`,
 `<circle cx="22" cy="11" r="7" fill="none" stroke="${INK}" stroke-width="6"/><path d="M22 18V40M22 31H30M22 38H29" stroke="${INK}" stroke-width="6"/><circle cx="22" cy="11" r="7" fill="none" stroke="#d9ae62" stroke-width="3.6"/><path d="M22 18V39M22 31H29M22 38H28" stroke="#d9ae62" stroke-width="3.6"/>`,
 `<circle cx="22" cy="22" r="16" fill="url(#g)" stroke="${INK}"/><circle cx="22" cy="22" r="12" fill="none" stroke="${INK}" stroke-dasharray="1.5 2"/><path d="M22 14L24.5 20L30 22L24.5 24L22 30L19.500 24L14 22L19.500 20Z" fill="${INK}" opacity=".75"/>`,
 `<circle cx="22" cy="26" r="13" fill="url(#r)" stroke="${INK}"/><path d="M10 23Q22 30 34 23M10 29Q22 36 34 29" stroke="#d9ae62" stroke-width="2" fill="none"/><rect x="18" y="8" width="8" height="6" fill="url(#g)" stroke="${INK}"/><circle cx="22" cy="6" r="3" fill="none" stroke="#d9ae62" stroke-width="1.6"/>`,
 `<path d="M8 40C12 20 22 8 38 4C38 20 28 32 13 34Z" fill="#798779" stroke="${INK}"/><path d="M6 42C14 26 24 14 36 6" stroke="#f0d9b0" stroke-width="1.6" fill="none"/>`
].map(b=>svg(44,44,b));

/* ---------- сборка ---------- */
const p=(w,h,x,y,tr,bg,cls='',css='')=>`<span class="i-p ${cls}" style="width:${w}px;height:${h}px;left:${x}px;top:${y}px;transform:${tr};background-image:${bg.replace(/"/g,"'")};${css}"></span>`;
function profile(n){                          // профиль крышки: передняя кромка → верх → задняя, шаги равной длины
  const pts=[];for(let i=0;i<=400;i++){const a=Math.PI*i/400,c=Math.cos(a),s=Math.sin(a),e=2/2.7;
    pts.push([-LH*Math.pow(s,e),D/2*Math.sign(c)*Math.pow(Math.abs(c),e)]);}
  const len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const L=len[400],out=[];for(let k=0,j=0;k<=n;k++){while(j<400&&len[j]<L*k/n)j++;out.push(pts[j]);}
  return {out,L};}
function build(){
  const N=20,{out,L}=profile(N),lt=uri(lidArt(Math.round(L))),lining=uri(svg(W,Math.round(L),`<rect width="${W}" height="${L}" fill="#8a3a50"/><defs><pattern id="q" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 0L26 26M26 0L0 26" stroke="#54192f" stroke-width="1.4"/><circle cx="13" cy="13" r="1.8" fill="#e9c98c"/><circle r="1.8" fill="#e9c98c"/></pattern></defs><rect width="${W}" height="${L}" fill="url(#q)"/>${band(0,0,7,L)}${band(W-7,0,7,L)}`));
  let lid='';
  for(let i=0;i<N;i++){const a=out[i],b=out[i+1],l=Math.hypot(a[0]-b[0],a[1]-b[1])+.9,f=Math.atan2(a[1]-b[1],a[0]-b[0]);
    const t=`translate3d(0,${((a[0]+b[0])/2).toFixed(2)}px,${((a[1]+b[1])/2).toFixed(2)}px) rotateX(${f.toFixed(4)}rad)`;
    const lit=1-.55*Math.abs(f-1.05)/2.1,sh=`linear-gradient(rgba(20,6,14,${(.75*(1-lit)).toFixed(2)}) 0 0)`;
    lid+=p(W,l.toFixed(2),0,(-l/2).toFixed(2),t,`${sh},${lt}`,'i-out',`background-size:auto,${W}px ${L}px;background-position:0 0,0 ${(-(L*(N-1-i)/N)).toFixed(2)}px`);
    lid+=p(W,l.toFixed(2),0,(-l/2).toFixed(2),t+' rotateX(180deg)',i===0||i===N-1?'linear-gradient(90deg,#8f6230,#f7e3b4 50%,#8f6230)':lining,'i-in',`background-position:0 ${(-L*i/N).toFixed(2)}px`);}
  const poly=out.map(q=>`${(q[1]+D/2).toFixed(1)}px ${(q[0]+LH).toFixed(1)}px`).join(',');
  [[0,-90],[W,90]].forEach(([x,r])=>{lid+=p(D,LH,x-D/2,-LH,`rotateY(${r}deg)`,'linear-gradient(#5d1c33,#3d1122)','',`clip-path:polygon(${r>0?out.map(q=>`${(D/2-q[1]).toFixed(1)}px ${(q[0]+LH).toFixed(1)}px`).join(','):poly})`);});
  const sd=uri(sideArt),ft=uri(footArt),glow='linear-gradient(#ffe9b8,#e0a24e 45%,#7a3a34)';
  const box=p(W,H,0,0,`translateZ(${-D/2}px)`,glow)
   +p(D,H,-D/2,0,'rotateY(-90deg)',sd,'i-out')+p(D,H,W-D/2,0,'rotateY(90deg)',sd,'i-out')
   +p(D,H,-D/2,0,'translateX(1px) rotateY(90deg)',glow,'i-in')+p(D,H,W-D/2,0,'translateX(-1px) rotateY(-90deg)',glow,'i-in')
   +p(W-4,D-4,2,-D/2+2,'translateY(26px) rotateX(90deg)','radial-gradient(ellipse at 50% 50%,#fffdf4,#ffe6ab 45%,#dd9b48)')
   +p(W,D,0,-D/2,'rotateX(90deg)','none','','border:6px solid #d9ae62;box-shadow:inset 0 0 0 1px #3a1a14')
   +p(W,H,0,0,`translateZ(${D/2}px)`,uri(frontArt()),'i-front')
   +p(46,40,-9,H-10,`translateZ(${D/2+2}px)`,ft)+p(46,40,W-37,H-10,`translateZ(${D/2+2}px) scaleX(-1)`,ft);
  let motes='';for(let i=0;i<16;i++){const r=k=>((i*k*7919)%997)/997,s=(1.5+r(3)*2.5).toFixed(1);motes+=`<span class="i-mote" style="left:${(6+r(1)*88).toFixed(1)}%;top:${(30+r(2)*60).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:-${(r(5)*9).toFixed(1)}s"></span>`;}
  const cr=uri(cornerArt).replace(/"/g,"'");
  el.innerHTML=`<span class="i-rays"></span>${motes}<span class="i-frame">${`<i style="background-image:${cr}"></i>`.repeat(4)}</span>
  <span class="i-stage"><span class="i-text i-name">KURIOZ</span><span class="i-text i-sub">Истории, в которых разбираешься сам</span>
   <span class="i-scene"><span class="i-shadow"></span><span class="i-persp"><span class="i-tilt"><span class="i-sway">
     <span class="i-box">${box}</span><span class="i-lid">${lid}</span>
   </span></span></span>
   <span class="i-light i-beam"></span><span class="i-light i-halo"></span>
   ${FINDS.map(f=>`<span class="i-find" style="background:${uri(f).replace(/"/g,"'")} center/contain no-repeat"></span>`).join('')}
   <img class="i-bird i-think" src="img/soroka/think.webp" alt=""><img class="i-bird i-wow" src="img/soroka/wow.webp" alt=""><img class="i-bird i-fly" src="img/soroka/fly.webp" alt=""></span>
   <span class="i-text i-cta">Открой шкатулку</span></span><span class="i-flood"></span>`;
}
const fit=()=>el.style.setProperty('--s',Math.min(innerWidth/390,innerHeight/760,1.3).toFixed(3));

/* ---------- открытие ---------- */
const app=document.getElementById('app'),navEl=document.getElementById('nav');
let state='wait',timers=[];
const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
const at=(ms,f)=>timers.push(setTimeout(f,ms));
const an=(e,k,o)=>e.animate(k,Object.assign({fill:'both',easing:'ease-out'},o));
function reveal(ms){if(state==='done')return;state='done';timers.forEach(clearTimeout);
  app.inert=navEl.inert=false;root.classList.add('intro-out');
  window.removeEventListener('resize',fit);
  if(!calm&&app.animate)app.animate([{opacity:0,transform:'scale(.93)'},{opacity:1,transform:'none'}],{duration:ms+150,easing:'cubic-bezier(.2,.7,.2,1)'});
  if(el.animate)an(el,[{opacity:1},{opacity:0}],{duration:ms});
  el.style.pointerEvents='none';
  setTimeout(()=>{el.remove();root.classList.remove('intro-on','intro-out');app.tabIndex=-1;app.style.outline='none';app.focus({preventScroll:true});},ms);
}
function open(){
  if(state==='open'){ev('intro_skip');reveal(250);return;}   // второй тап пропускает анимацию
  if(state!=='wait')return;
  state='open';try{sessionStorage.setItem('kurioz_intro','1');}catch(e){}
  ev('intro_open');
  if(calm||!el.animate){reveal(300);return;}
  qa('.i-text').forEach(e=>an(e,[{opacity:1},{opacity:0}],{duration:300}));
  an(q('.i-front'),[{filter:'brightness(1)'},{filter:'brightness(1.7)',offset:.4},{filter:'brightness(1)'}],{duration:600});
  // сорока удивляется, приседает и взлетает
  an(q('.i-think'),[{opacity:1},{opacity:0}],{duration:120});
  an(q('.i-wow'),[{opacity:0,transform:'scaleY(.94)'},{opacity:1,transform:'scaleY(1.04)',offset:.2},{opacity:1,transform:'none',offset:.5},{opacity:1,transform:'scaleY(.92)',offset:.75},{opacity:1,transform:'translateY(-20px) scaleY(1.05)',offset:.92},{opacity:0,transform:'translateY(-40px) scaleY(1.05)'}],{duration:720});
  an(q('.i-fly'),[{opacity:0,transform:'translateY(-14px) rotate(8deg)'},{opacity:1,transform:'translate(-4px,-40px) rotate(9deg)',offset:.1},{opacity:1,transform:'translate(-50px,-190px) rotate(2deg) scale(1.05)',offset:.5},{opacity:1,transform:'translate(-370px,-500px) rotate(12deg) scale(1.2)'}],{duration:1400,delay:610,easing:'cubic-bezier(.4,0,.8,1)'});
  // крышка, свет, находки
  an(q('.i-lid'),[{transform:'rotateX(0)'},{transform:'rotateX(5deg)',offset:.16},{transform:'rotateX(3deg)',offset:.26},{transform:'rotateX(112deg)',offset:.88},{transform:'rotateX(106deg)'}],{duration:1350,delay:600,easing:'ease-in-out'});
  an(q('.i-halo'),[{opacity:0},{opacity:1}],{duration:800,delay:1000});
  an(q('.i-beam'),[{opacity:0,transform:'scaleY(.1)'},{opacity:.9,transform:'scaleY(1)'}],{duration:900,delay:1100});
  const TO=[[-10,-300,200],[-125,-190,-40],[118,-215,160],[-70,-265,30],[78,-150,-60]];
  qa('.i-find').forEach((e,i)=>{const [x,y,r]=TO[i];an(e,[{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.2},{opacity:1,transform:`translate(${x}px,${y}px) rotate(${r}deg) scale(1.25)`}],{duration:1300,delay:1200+i*90,easing:'cubic-bezier(.15,.7,.3,1)'});});
  // камера входит в шкатулку, свет заливает экран
  an(q('.i-scene'),[{transform:'none'},{transform:'translateY(-40px) scale(2.3)'}],{duration:1200,delay:2100,easing:'cubic-bezier(.6,0,.8,.5)'});
  an(q('.i-flood'),[{opacity:0,transform:'scale(.05)'},{opacity:1,transform:'scale(1)',offset:.45},{opacity:1,transform:'scale(4.2)'}],{duration:1000,delay:2150,easing:'ease-in'});
  at(3100,()=>reveal(650));
}
build();fit();
app.inert=navEl.inert=true;
window.addEventListener('resize',fit);
el.addEventListener('click',open);
ev('intro_view');
})();
