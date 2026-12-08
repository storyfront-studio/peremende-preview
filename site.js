
(()=>{
const C={sky:'#0A8FD0',red:'#BE2F2A',sun:'#FFC531',cream:'#FFF9EC',green:'#2E9150',plum:'#6A3F86',pink:'#E4496B',ink:'#16222E'};
const WHEEL=[C.red,C.sun,C.sky,C.green,C.plum,C.pink];
const TAU=Math.PI*2;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* drawing helpers */
const poly=(g,pts,fill)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=fill;g.fill();};
const dot=(g,x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill();};
const oval=(g,x,y,rx,ry,fill,rot=0)=>{g.beginPath();g.ellipse(x,y,rx,ry,rot,0,TAU);g.fillStyle=fill;g.fill();};
const line=(g,a,b,w,col)=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.stroke();};
const cloud=(g,x,y,s)=>{g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.arc(x,y,22*s,0,TAU);g.arc(x+26*s,y-12*s,28*s,0,TAU);g.arc(x+56*s,y,23*s,0,TAU);g.rect(x,y,56*s,22*s);g.fill();};
const skyfill=(g,w,h,top,bot)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,top);q.addColorStop(1,bot);g.fillStyle=q;g.fillRect(0,0,w,h);};
const hill=(g,w,h,y,amp,len,off,col)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+12;x+=12)g.lineTo(x,y+Math.sin((x+off)/len)*amp);g.lineTo(w,h);g.closePath();g.fillStyle=col;g.fill();};
const bunting=(g,w,y,sag,t)=>{const n=Math.ceil(w/44);let prev=null;for(let i=0;i<=n;i++){const u=i/n,x=u*w,yy=y+Math.sin(u*Math.PI)*sag;if(prev){line(g,prev,[x,yy],2,'rgba(22,34,46,.45)');const mx=(prev[0]+x)/2,my=(prev[1]+yy)/2;poly(g,[[mx-13,my],[mx+13,my],[mx+Math.sin(t*2+i)*3,my+24]],WHEEL[i%6]);}prev=[x,yy];}};
/* where the ride sits: right of the text on wide screens, below it on phones */
const place=(w,h)=>w>760?{cx:w*.72,base:h-58,s:Math.min(1.08,w/1150)}:{cx:w/2,base:h-40,s:Math.min(.66,w/590)};

/* a kid on a ride */
const kid=(g,x,y,s,shirt)=>{oval(g,x,y,7*s,10*s,shirt);dot(g,x,y-15*s,7*s,'#7a4a2b');g.beginPath();g.arc(x,y-17*s,7*s,Math.PI,TAU);g.fillStyle='#24160f';g.fill();};

/* carousel horse, facing right, centred on its saddle */
function horse(g,body,mane){
  const leg=(a,b,c)=>{line(g,a,b,8,body);line(g,b,c,6.5,body);dot(g,c[0],c[1],4,C.ink);};
  leg([-18,6],[-30,20],[-24,34]);leg([14,8],[30,16],[26,30]);
  g.beginPath();g.moveTo(-26,-4);g.bezierCurveTo(-50,-16,-54,10,-40,26);g.bezierCurveTo(-44,6,-36,0,-24,4);g.fillStyle=mane;g.fill();
  oval(g,-3,0,30,16,body);
  g.beginPath();g.moveTo(10,-10);g.quadraticCurveTo(20,-34,31,-40);g.lineTo(42,-30);g.quadraticCurveTo(32,-14,27,4);g.closePath();g.fillStyle=body;g.fill();
  oval(g,42,-33,15,9,body,.55);poly(g,[[31,-40],[33,-55],[40,-42]],body);
  [[30,-44],[24,-36],[19,-27],[15,-18]].forEach(p=>dot(g,p[0],p[1],6,mane));
  dot(g,41,-36,2.4,C.ink);
  leg([-12,10],[-14,26],[-4,36]);leg([20,8],[36,6],[38,22]);
  g.beginPath();g.moveTo(-18,-14);g.quadraticCurveTo(0,-8,16,-14);g.lineTo(13,6);g.quadraticCurveTo(-1,14,-15,6);g.closePath();g.fillStyle=mane;g.fill();
  line(g,[-14,3],[12,3],3,C.sun);
}

const SCENES={
carousel(g,w,h,t,st){
  skyfill(g,w,h,'#6fc8f5','#d9f2ff');
  dot(g,w*.93,150,38,'#ffe27a');
  [[.1,.2,1],[.52,.16,.7],[.82,.34,.9]].forEach(([x,y,s],i)=>cloud(g,((x*w+t*(8+i*4))%(w+160))-90,y*h,s));
  hill(g,w,h,h-120,22,110,0,'#9ad27a');hill(g,w,h,h-66,12,170,300,'#6fbb5a');
  const {cx,base,s}=place(w,h);
  g.save();g.translate(cx,base);g.scale(s,s);
  const R=235,ry=56,top=-352,a0=st.ang;
  oval(g,0,16,R+38,ry+14,'rgba(0,0,0,.16)');
  oval(g,0,0,R+14,ry+8,'#8e1f1b');oval(g,0,-16,R+14,ry+8,C.red);oval(g,0,-22,R-6,ry,C.cream);
  for(let i=0;i<24;i++){const a=a0+i*TAU/24;if(Math.sin(a)>-.05)dot(g,Math.cos(a)*(R+12),-8+Math.sin(a)*(ry+8),4.5,(i+Math.floor(t*5))%2?'#fff':C.sun);}
  const mounts=[...Array(8)].map((_,i)=>{const a=a0+i*TAU/8;return{i,a,x:Math.cos(a)*R*.82,z:Math.sin(a)};}).sort((p,q)=>p.z-q.z);
  const draw=m=>{const y=-22+m.z*ry*.78,k=.82+.2*(m.z+1)/2,bob=Math.sin(a0*3+m.i*1.9)*15;
    line(g,[m.x,y],[m.x,top+34+m.z*ry*.3],6*k,C.sun);line(g,[m.x-1,y],[m.x-1,top+34],1.6*k,'#fff6cf');
    g.save();g.translate(m.x,y-86*k+bob);const face=-Math.sin(m.a)>=0?1:-1,turn=.42+.58*Math.abs(Math.sin(m.a));g.scale(face*turn*k*1.38,k*1.38);
    horse(g,['#ffffff','#ffd9e4','#d7efff','#fff0bd'][m.i%4],WHEEL[m.i%6]);kid(g,-2,-24,1.05,WHEEL[(m.i+3)%6]);g.restore();};
  mounts.filter(m=>m.z<0).forEach(draw);
  /* centre drum: panels turn with the ride */
  const dr=58;g.fillStyle=C.plum;g.fillRect(-dr,top+30,dr*2,-top-52);
  for(let i=0;i<12;i++){const a=a0+i*TAU/12,b=a+TAU/12;if(Math.sin(a)<0&&Math.sin(b)<0)continue;const x1=Math.cos(Math.max(0,Math.min(Math.PI,((a%TAU)+TAU)%TAU)))*dr,x2=Math.cos(Math.max(0,Math.min(Math.PI,((b%TAU)+TAU)%TAU)))*dr;g.fillStyle=i%2?C.sun:C.sky;g.fillRect(Math.min(x1,x2),top+30,Math.abs(x1-x2),-top-52);}
  for(let k=0;k<3;k++)oval(g,0,top+90+k*70,dr+4,8,C.red);
  mounts.filter(m=>m.z>=0).forEach(draw);
  /* canopy */
  const N=16,CR=R+34,cy=top+10,apex=[0,top-130];
  const rim=i=>{const a=a0+i*TAU/N;return[Math.cos(a)*CR,cy+Math.sin(a)*(ry*.8),Math.sin(a)];};
  const seg=[...Array(N)].map((_,i)=>[i,rim(i),rim(i+1)]).sort((p,q)=>(p[1][2]+p[2][2])-(q[1][2]+q[2][2]));
  seg.forEach(([i,a,b])=>{const col=i%2?C.cream:[C.red,C.sky,C.green,C.plum][(i/2)%4];g.beginPath();g.moveTo(apex[0],apex[1]);g.quadraticCurveTo(a[0]*.4,apex[1]+46,a[0],a[1]);g.lineTo(b[0],b[1]);g.quadraticCurveTo(b[0]*.4,apex[1]+46,apex[0],apex[1]);g.fillStyle=col;g.fill();});
  seg.forEach(([i,a,b])=>{if(a[2]+b[2]<-.1)return;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.quadraticCurveTo(mx,my+44,a[0],a[1]);g.fillStyle=i%2?C.red:C.sun;g.fill();
    const on=(i+Math.floor(t*4))%2;dot(g,a[0],a[1]+3,on?7:5,on?'#fff':'#ffe27a');});
  line(g,apex,[0,apex[1]-44],5,C.ink);poly(g,[[0,apex[1]-44],[46,apex[1]-34+Math.sin(t*6)*6],[0,apex[1]-22]],C.sun);dot(g,0,apex[1]-46,7,C.red);
  g.restore();
  bunting(g,w,88,36,t);
},
swing(g,w,h,t,st){
  skyfill(g,w,h,'#0d6fb8','#9fdcf8');
  [[.15,.7,.9],[.55,.18,.8],[.9,.55,1.1]].forEach(([x,y,s],i)=>cloud(g,((x*w+t*(7+i*5))%(w+160))-90,y*h,s));
  for(let x=0;x<w+40;x+=38){const th=46+((x*7)%31);oval(g,x,h-40-th/3,24,th,'#2f7d45');}
  g.fillStyle='#63b052';g.fillRect(0,h-48,w,48);
  const {cx,base,s}=place(w,h);
  g.save();g.translate(cx,base);g.scale(s,s);
  const H=430,topY=-H,hub=104,ry=.24;
  /* lattice tower */
  const legW=y=>34+(-y/H<.28?(.28+y/H)*150:0);
  for(let y=0;y>topY+40;y-=46){const a=legW(y),b=legW(y-46);line(g,[-a,y],[b,y-46],4,C.sun);line(g,[a,y],[-b,y-46],4,C.sun);line(g,[-a,y],[a,y],5,C.green);line(g,[-a,y],[-b,y-46],9,C.red);line(g,[a,y],[b,y-46],9,C.red);}
  line(g,[0,topY+44],[0,topY-20],12,C.red);
  oval(g,0,-110,150,26,'#27343f');oval(g,0,-118,150,26,'#3d505f');
  for(let i=-6;i<=6;i++)line(g,[i*23,-96+Math.sqrt(Math.max(0,1-(i*23/150)**2))*6],[i*23,0],5,WHEEL[(i+12)%6]);
  /* chairs: flare outward with speed */
  const flare=Math.min(1.18,st.spin),N=18,L=215;
  const seats=[...Array(N)].map((_,i)=>{const a=st.ang+i*TAU/N,out=.12+flare*.82,wob=Math.sin(t*3+i)*.025;
    const r=hub+Math.sin(out+wob)*L,drop=Math.cos(out+wob)*L,c=Math.cos(a),z=Math.sin(a);
    return{i,z,p:[c*hub,topY+z*hub*ry],q:[c*r,topY+drop+z*r*ry]};}).sort((a,b)=>a.z-b.z);
  const chair=m=>{const k=.8+.28*(m.z+1)/2,[x,y]=m.q;line(g,m.p,[x-9*k,y],1.5,'rgba(255,255,255,.85)');line(g,m.p,[x+9*k,y],1.5,'rgba(255,255,255,.85)');
    kid(g,x,y-4*k,1.35*k,WHEEL[(m.i+2)%6]);line(g,[x-5*k,y+7*k],[x-9*k,y+25*k],4.5*k,'#24313c');line(g,[x+5*k,y+7*k],[x+7*k,y+26*k],4.5*k,'#24313c');oval(g,x,y+7*k,19*k,9*k,WHEEL[m.i%6]);oval(g,x,y+5*k,19*k,7*k,WHEEL[m.i%6]);oval(g,x,y+3*k,14*k,4*k,'rgba(255,255,255,.28)');};
  seats.filter(m=>m.z<0).forEach(chair);
  /* crown: the multicoloured wheel */
  const wheel=(y,R,r2,off)=>{for(let i=0;i<18;i++){const a=st.ang+off+i*TAU/18,b=a+TAU/18;g.beginPath();g.moveTo(0,y);g.lineTo(Math.cos(a)*R,y+Math.sin(a)*r2);g.lineTo(Math.cos(b)*R,y+Math.sin(b)*r2);g.closePath();g.fillStyle=[C.green,C.red,C.sun,'#17324d',C.sky,C.sun][i%6];g.fill();}};
  oval(g,0,topY+4,hub+34,(hub+34)*ry+4,'#7d1d19');wheel(topY-4,hub+34,(hub+34)*ry,0);wheel(topY-44,62,18,.2);
  for(let i=0;i<18;i++){const a=st.ang+i*TAU/18;if(Math.sin(a)>-.1)dot(g,Math.cos(a)*(hub+34),topY+2+Math.sin(a)*(hub+34)*ry,5,(i+Math.floor(t*5))%2?'#fff':C.sun);}
  line(g,[0,topY-48],[0,topY-92],4,C.ink);poly(g,[[0,topY-92],[44,topY-82+Math.sin(t*6)*5],[0,topY-72]],C.red);
  seats.filter(m=>m.z>=0).forEach(chair);
  g.restore();
},
train(g,w,h,t,st){
  skyfill(g,w,h,'#74cbf6','#e4f6ff');
  dot(g,w*.9,160,36,'#ffe27a');
  [[.2,.18,.9],[.62,.22,.7],[.88,.4,.8]].forEach(([x,y,s],i)=>cloud(g,((x*w+t*(9+i*4))%(w+160))-90,y*h,s));
  const phone=w<=760;
  /* ferris wheel far behind */
  const fx=phone?w*.78:w*.74,fy=h-(phone?270:330),fr=phone?84:138;
  line(g,[fx,fy],[fx-fr*.6,fy+fr+90],7,'#5b7f9c');line(g,[fx,fy],[fx+fr*.6,fy+fr+90],7,'#5b7f9c');
  g.beginPath();g.arc(fx,fy,fr,0,TAU);g.strokeStyle='#5b7f9c';g.lineWidth=5;g.stroke();
  for(let i=0;i<10;i++){const a=t*.3+i*TAU/10,x=fx+Math.cos(a)*fr,y=fy+Math.sin(a)*fr;line(g,[fx,fy],[x,y],2,'#8aabc4');g.beginPath();g.arc(x,y+10,fr*.12,0,Math.PI);g.fillStyle=WHEEL[i%6];g.fill();line(g,[x,y],[x,y+10],2,C.ink);}
  hill(g,w,h,h-190,30,130,t*6,'#a6da85');hill(g,w,h,h-130,22,170,420+t*14,'#79c262');
  g.fillStyle='#55a54a';g.fillRect(0,h-90,w,90);
  /* balloons */
  for(let i=0;i<7;i++){const x=((i*.149+.06)%1)*w+Math.sin(t+i)*12,y=h-80-((t*(26+i*5)+i*131)%(h-40));line(g,[x,y+18],[x+Math.sin(t*2+i)*5,y+52],1,'rgba(22,34,46,.4)');oval(g,x,y,13,17,WHEEL[i%6]);oval(g,x-4,y-6,3,5,'rgba(255,255,255,.5)');}
  /* track */
  const s=phone?.62:1,ground=h-52,track=x=>ground+Math.sin(x/210)*7;
  for(let x=0;x<w;x+=30)line(g,[x,track(x)+1],[x+8,track(x)+20],7,'#7b4b2a');
  [3,15].forEach(d=>{g.beginPath();for(let x=-10;x<=w+10;x+=14)g.lineTo(x,track(x)+d);g.strokeStyle='#3b4650';g.lineWidth=4;g.stroke();});
  /* train */
  const gap=104*s,span=w+gap*7,head=((st.pos*s)%span+span)%span;
  const wheel=(x,y)=>{dot(g,x,y,13*s,C.ink);dot(g,x,y,6*s,C.sun);line(g,[x,y],[x+Math.cos(st.pos/18)*11*s,y+Math.sin(st.pos/18)*11*s],2.5*s,'#fff');};
  for(let c=5;c>=1;c--){const x=head-c*gap,y=track(x)+Math.sin(t*7+c)*2*s;
    kid(g,x-18*s,y-70*s+Math.sin(t*5+c)*3,1.7*s,WHEEL[c%6]);kid(g,x+20*s,y-70*s+Math.sin(t*5+c+2)*3,1.7*s,WHEEL[(c+3)%6]);
    line(g,[x+16*s+(Math.sin(t*6+c)*3),y-70*s],[x+34*s,y-102*s],5*s,'#7a4a2b');
    g.beginPath();g.roundRect(x-46*s,y-62*s,92*s,50*s,16*s);g.fillStyle=c%2?C.sun:'#ffd75e';g.fill();
    g.fillStyle=c%2?C.sky:C.red;g.fillRect(x-46*s,y-34*s,92*s,11*s);
    [-24,0,24].forEach((d,i)=>dot(g,x+d*s,y-48*s,6*s,WHEEL[(i+c)%6]));
    line(g,[x+46*s,y-26*s],[x+58*s,y-26*s],6*s,C.ink);wheel(x-26*s,y-7*s);wheel(x+26*s,y-7*s);}
  const x=head,y=track(x)+Math.sin(t*7)*2*s;
  oval(g,x+4*s,y-58*s,58*s,50*s,C.sky);oval(g,x+40*s,y-44*s,34*s,28*s,'#3fb4ec');
  line(g,[x-14*s,y-100*s],[x-26*s,y-132*s+Math.sin(t*8)*4],6*s,C.sky);dot(g,x-26*s,y-134*s+Math.sin(t*8)*4,10*s,C.red);
  line(g,[x+16*s,y-104*s],[x+22*s,y-138*s+Math.cos(t*8)*4],6*s,C.sky);dot(g,x+22*s,y-140*s+Math.cos(t*8)*4,10*s,C.sun);
  oval(g,x+18*s,y-72*s,15*s,18*s,'#fff');oval(g,x+46*s,y-70*s,11*s,15*s,'#fff');
  const blink=(t%3.4)<.14;if(!blink){dot(g,x+23*s,y-70*s,7*s,C.ink);dot(g,x+49*s,y-68*s,5.5*s,C.ink);}else{line(g,[x+6*s,y-72*s],[x+30*s,y-72*s],4*s,C.ink);line(g,[x+37*s,y-70*s],[x+55*s,y-70*s],4*s,C.ink);}
  g.beginPath();g.arc(x+36*s,y-44*s,20*s,.25,Math.PI-.55);g.strokeStyle=C.ink;g.lineWidth=4*s;g.stroke();
  oval(g,x-2*s,y-46*s,9*s,6*s,C.pink);wheel(x-26*s,y-7*s);wheel(x+30*s,y-7*s);
  for(let i=0;i<5;i++){const p=(t*.9+i/5)%1;dot(g,x-20*s-p*130*s,y-135*s-p*90*s,(7+p*22)*s,`rgba(255,255,255,${.85*(1-p)})`);}
  if(st.toot>0){g.save();g.translate(Math.min(w-90,Math.max(90,x+60*s)),y-185*s);g.rotate(-.12);g.font=`800 ${34*s+6}px "Baloo 2"`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#fff';g.strokeText('Toot toot!',0,0);g.fillStyle=C.red;g.fillText('Toot toot!',0,0);g.restore();}
}};

document.querySelectorAll('canvas.fx').forEach(cv=>{
  const g=cv.getContext('2d'),scene=SCENES[cv.dataset.scene];
  const st={ang:0,spin:0,boost:0,pos:200,toot:0},bits=[];
  let w=0,h=0,on=false,last=0,t=0;
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);if(w&&h)paint(0);};
  const paint=dt=>{
    t+=dt;st.boost=Math.max(0,st.boost-dt*.35);st.toot=Math.max(0,st.toot-dt);
    st.spin+=((still?1:1+st.boost*.2)-st.spin)*Math.min(1,dt*.7);
    st.ang+=dt*(cv.dataset.scene==='swing'?1.05*st.spin:.55)*(1+st.boost*1.4);
    st.pos+=dt*110*(1+st.boost*1.3);
    if(still){st.spin=1;}
    g.clearRect(0,0,w,h);scene(g,w,h,t,st);
    for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.life-=dt;b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;if(b.life<=0){bits.splice(i,1);continue;}g.save();g.translate(b.x,b.y);g.rotate(b.r);g.fillStyle=b.c;g.fillRect(-5,-3,10,6);g.restore();}
  };
  const loop=now=>{if(!on)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;paint(dt);requestAnimationFrame(loop);};
  cv.addEventListener('pointerdown',e=>{st.boost=Math.min(2,st.boost+1);st.toot=1.4;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    for(let i=0;i<60;i++){const a=Math.random()*TAU,v=90+Math.random()*300;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-180,r:Math.random()*TAU,vr:Math.random()*10-5,c:WHEEL[i%6],life:1.2+Math.random()*.6});}
    if(still)paint(0);});
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on&&!still){on=true;last=performance.now();requestAnimationFrame(loop);}else if(!v)on=false;},{threshold:.05}).observe(cv);
  if(still){st.spin=1;}
  document.fonts&&document.fonts.ready.then(()=>w&&paint(0));
});

})();

(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}),{threshold:.6});
if(!still)document.querySelectorAll('.vid video').forEach(v=>vo.observe(v));
document.querySelectorAll('form.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const lines=[f.dataset.intro,...[...f.querySelectorAll('[data-l]')].filter(i=>i.value.trim()).map(i=>i.dataset.l+': '+i.value.trim())];
  window.open('https://wa.me/254757494428?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');}));
const top_=document.querySelector('.totop'),tick=()=>top_.classList.toggle('show',scrollY>400);
addEventListener('scroll',tick,{passive:true});tick();
top_.addEventListener('click',()=>scrollTo({top:0,behavior:still?'auto':'smooth'}));
const box=document.querySelector('.box');
if(box){const shut=()=>box.hidden=true;
  document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>{box.querySelector('img').src=b.dataset.full;box.hidden=false;}));
  box.addEventListener('click',e=>{if(e.target.tagName!=='IMG')shut();});
  addEventListener('keydown',e=>{if(e.key==='Escape')shut();});}
})();
