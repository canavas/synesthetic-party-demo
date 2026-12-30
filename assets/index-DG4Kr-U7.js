const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dist-CjYa2AXo.js","./index-DmROQS2w.js","./dist-CfHvoHd2.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const Mt=1.3,Fo=s=>.95+(1-s.closeness)*3.6,Mn=(s,e)=>(s.x-.5)*e.cols*e.panel*.92,$c=()=>({bands:{sub:0,drive:0,heart:0,detail:0,air:0},level:0,beat:!1}),Fr=()=>({present:!1,x:.5,closeness:0,speed:0}),Zc=s=>({extension:new Float32Array(s),light:new Float32Array(s),picture:new Float32Array(s).fill(1),even:0}),de=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),q=(s,e,t)=>s+(e-s)*t,$e=(s,e,t)=>{const i=de((t-s)/(e-s));return i*i*(3-2*i)},ne=(s,e,t,i)=>q(s,e,1-Math.exp(-i/Math.max(t,1e-4))),qr=.1,bl=.34,Jh=.55;class Jc{constructor(e){this.body=e;const t=e.layout.cols*e.layout.rows;this.out=Zc(t),this.lastLight=new Float32Array(t),this.valley=new Float32Array(t),this.peak=new Float32Array(t),this.rising=new Uint8Array(t),this.sinceFlash=new Float32Array(t).fill(bl)}body;stopped=!1;person=null;out;lastLight;valley;peak;rising;sinceFlash;get layout(){return this.body.layout}get stroke(){return this.body.stroke}furthest(e){const t=this.person;if(!t?.present)return 1;const i=(e-(this.layout.cols-1)/2)*this.layout.panel,n=Math.max(0,Math.abs(i-Mn(t,this.layout))-this.layout.panel/2),r=Math.sqrt(Math.max(0,Jh**2-n**2));return de((Fo(t)-r)/this.stroke)}send(e,t){const i=this.out,n=this.body.positions?.(),r=i.even=Os(e.even,i.even);for(let a=0;a<i.light.length;a++){this.stopped||(i.extension[a]=Math.min(Os(e.extension[a],i.extension[a]),this.furthest(a%this.layout.cols)));const o=i.picture[a]=Os(e.picture[a],i.picture[a]),l=Os(e.light[a],this.lastLight[a])*(n?q(Qh(n[a]),1,r):1),c=this.limitFlash(a,this.stopped?Math.min(.12,o):l*o,t);i.light[a]=de(c/Math.max(o,.004)),Number.isFinite(e.light[a])&&(this.lastLight[a]=de(e.light[a]))}this.body.send(i,t)}limitFlash(e,t,i){this.sinceFlash[e]+=i;let n=t;return this.rising[e]?(this.peak[e]=Math.max(this.peak[e],n),n<=this.peak[e]-qr&&(this.rising[e]=0,this.valley[e]=n)):(this.valley[e]=Math.min(this.valley[e],n),n>=this.valley[e]+qr&&(this.sinceFlash[e]>=bl?(this.rising[e]=1,this.peak[e]=n,this.sinceFlash[e]=0):n=this.valley[e]+qr*.9)),n}}const Qh=s=>q(.3,1,$e(0,.9,s)),Os=(s,e)=>Number.isFinite(s)?de(s):e,yr=["calm","curious","playful","ecstatic","tired"],jh=["watch","approach","hesitate","wait","invite"],eu=s=>Object.fromEntries(yr.map(e=>[e,s(e)]));class tu{constructor(e=Math.random){this.chance=e}chance;feels=eu(e=>e==="calm"?1:0);feeling="calm";way="watch";known=0;welcome=0;trance=0;lean=1;doubt=0;call=0;still=0;deep=-1;surprise=0;stay=25;decide=3;greeting=0;gone=99;pace=0;heat=0;play=0;effort=0;lonely=0;sinceBeat=9;every=0;depth=0;seen={swing:0,jump:0,clap:0,up:0,wide:0};live({sound:e,person:t},i,n,r,a,o){const l=t.present,c=l?t.body:void 0,h=l?Math.max(c?.energy??0,.6*t.speed):0,f=a.world==="deep"?1:0;this.deep=this.deep<0?f:de(this.deep+de(f-this.deep,-o/2,o/2)),this.pace=ne(this.pace,i*$e(.1,.65,e.level),20,o),this.heat=Math.max(ne(this.heat,0,40,o),.8*r),this.play=ne(this.play,$e(.1,.5,h),15,o),this.still=ne(this.still,l&&h<.12?1:0,l?12:4,o),this.effort=ne(this.effort,de(.9*this.pace+.3*this.play),200,o),this.lonely=l?ne(this.lonely,0,3,o):Math.min(1,this.lonely+o/30),this.listen(e.beat,e.bands.sub,o),this.remember(l,t.closeness,n,c?.moves,a,o),this.feel(l,a,o),this.act(l,a,o)}listen(e,t,i){this.sinceBeat+=i,this.depth=Math.max(t,ne(this.depth,0,1.5,i));let n=0;if(e&&this.sinceBeat>.25){const r=this.every>0&&Math.abs(this.sinceBeat-this.every)<.15*this.every;this.every=this.every?q(this.every,this.sinceBeat,.25):this.sinceBeat,r&&(n=this.sinceBeat*(.5+.5*$e(.15,.5,this.depth))),this.sinceBeat=0}this.trance=de(this.trance+n/55-(this.sinceBeat>3?i/50:0))}remember(e,t,i,n,r,a){if(e){this.gone>6&&this.known>.25&&(this.greeting=1),this.gone=0;const o=i<.1;this.known=o?ne(this.known,1,q(110,60,t)*q(.8,1.6,r.shyness),a):ne(this.known,0,q(60,9,r.shyness),a)}else this.gone+=a,this.known=ne(this.known,0,420,a);this.greeting=Math.max(0,this.greeting-a/7),this.welcome=ne(this.welcome,this.greeting>.25?1:0,1.8,a);for(const o in this.seen)this.seen[o]*=Math.exp(-a/240);this.surprise=ne(this.surprise,0,6,a);for(const o of n??[])this.surprise=Math.max(this.surprise,1/(1+.35*this.seen[o.kind])),this.seen[o.kind]++}feel(e,t,i){const n=$e(.42,.7,this.effort),r={calm:.45+.35*(1-this.pace)+.25*this.still,curious:e?.45+.5*(1-this.known)+.4*this.surprise:.15,playful:e?.15+.9*this.play*q(.6,1,this.known):.05,ecstatic:$e(.35,.8,this.pace)*(.35+.5*this.heat+.9*t.chant*this.trance+.3*this.play)*(1-.7*n),tired:1.3*n};this.stay-=i,this.stay<0&&(this.feeling=this.draw(yr,a=>(r[a]*t.tends[a]*(a===this.feeling?1.25:1))**2.5),this.stay=q(45,100,this.chance())*q(.8,1.4,t.weight));for(const a of yr)this.feels[a]=ne(this.feels[a],a===this.feeling?1:0,7,i)}act(e,t,i){const n=this.feels;if((this.decide-=i)<0){const o={watch:.6+.8*n.calm+.8*n.tired,approach:.5+n.curious+.8*this.known+n.ecstatic,hesitate:.25+.7*n.curious*(1-this.known)+.5*n.playful,wait:.3+.5*n.calm+.7*n.tired,invite:.3+.8*this.still+.7*n.playful};this.way=e?this.draw(jh,l=>o[l]*t.ways[l]*(l===this.way?.4:1)):this.chance()<.25+.6*t.calling*this.lonely?"invite":"watch",this.decide=q(7,16,this.chance())*q(1,1.5,t.weight)}this.greeting>.25&&(this.way="approach");const r=q(1.4,3.2,t.weight),a={watch:.8,approach:1.08,hesitate:.95,wait:.68,invite:.86}[this.way];this.lean=ne(this.lean,e?a*(1-.12*n.tired)+.06*n.ecstatic:.85,r,i),this.doubt=ne(this.doubt,e&&this.way==="hesitate"?1:0,1.5,i),this.call=ne(this.call,this.way==="invite"?q(.45,1,t.calling):0,r,i)}draw(e,t){const i=e.map(t);let n=this.chance()*i.reduce((r,a)=>r+a,0);return e.find((r,a)=>(n-=i[a])<0)??e[0]}}const iu=6;class nu{constructor(e,t,i=Math.random){this.layout=e,this.soul=t,this.mood={awake:0,interest:0,trust:0,fright:0,tension:0,surge:0,attention:.5,inner:new tu(i)},this.inhabit(e),this.limbs=Array.from({length:iu},(n,r)=>({x:e.cols*e.panel/2,y:1.1,out:0,left:.3+r*.5,reaching:!1,boldness:1,turn:r*17}))}layout;soul;mood;shock=0;calling=0;murmur=0;frame;breathPhase=0;time=0;pulses=[];boredom=0;withoutBass=0;quiet=0;touch=new Float32Array(0);touching=0;limbs;flow=0;wasStartled=!1;person={x:.5,here:0};felt={sub:0,drive:0,heart:0,detail:0,air:0};inhabit(e){this.layout=e,this.frame=Zc(e.cols*e.rows),this.touch=new Float32Array(e.cols*e.rows)}live(e,t,i){this.time+=t,this.person.here=ne(this.person.here,e.person.present?1:0,.5,t),e.person.present&&(this.person.x=e.person.x),this.feel(e,t),this.mood.inner.live(e,this.mood.awake,this.mood.fright,this.mood.surge,this.soul,t),this.reachOut(e.person.present,t),this.feelTouch(e.person,t);const n=this.mood.inner.deep;return n<1&&this.act(i),n>0&&this.sink(i,n,t),this.frame}feel({sound:e,person:t},i){const n=this.mood,r=this.soul,a=e.level>.03||Math.max(e.bands.drive,e.bands.heart,e.bands.detail)>.12;this.quiet=a?0:this.quiet+i;const o=this.quiet<3,l=o&&this.withoutBass>0&&this.withoutBass<25,c=t.present?t.body?.energy??0:0,h=Math.max($e(.03,.3,e.level),l?n.awake*.98:0,.9*$e(.08,.6,c));n.awake=ne(n.awake,h,h>n.awake?c>e.level?1.2:3:9,i);const f=this.felt,u=e.bands;f.sub=ne(f.sub,u.sub,.18,i),f.drive=ne(f.drive,u.drive,.1,i),f.heart=ne(f.heart,u.heart,.35,i),f.detail=ne(f.detail,u.detail,.08,i),f.air=ne(f.air,u.air,.08,i),o&&u.sub<.25&&n.awake>.25?this.withoutBass+=i:u.sub>.5?(this.withoutBass>2.5&&(n.surge=1),this.withoutBass=0):o||(this.withoutBass=0),n.tension=ne(n.tension,$e(1,6,this.withoutBass),this.withoutBass?.5:.06,i),n.surge=ne(n.surge,0,.9,i);const d=q(.95,.45,r.shyness),g=t.present&&t.speed>d&&t.closeness>.15;g&&!this.wasStartled&&(this.shock=de(this.shock+q(.35,1,r.shyness)*q(.5,1,t.closeness)),n.trust*=q(.8,.3,r.shyness)),g?this.wasStartled=!0:t.speed<d*.6&&(this.wasStartled=!1),this.shock=ne(this.shock,0,q(q(.8,3,r.shyness),3,r.weight),i),n.fright=ne(n.fright,this.shock,.7*r.weight,i),this.boredom=t.present&&t.speed<.05?Math.min(1,this.boredom+i/25):ne(this.boredom,0,1.5,i);const M=t.present?r.curiosity*q(.35,1,t.closeness)*(1-.6*this.boredom):0;n.interest=ne(n.interest,M,M>n.interest?.9:2.5,i);const m=t.present&&t.speed<d*.6;n.trust=ne(n.trust,m?$e(.1,.8,t.closeness):0,m?q(1.5,6,r.shyness)*q(1,2,r.weight)*q(1,.35,n.inner.known):5,i);const p=.5+.38*Math.sin(this.time*.13)+.1*Math.sin(this.time*.37+1),_=t.present?1-.5*this.boredom:0;if(n.attention=ne(n.attention,q(p,t.x,_),q(2.5,q(.45,1.6,r.weight),_),i),e.beat&&n.awake>.15){const T=t.present?t.x<.5?.97:.03:n.attention;this.pulses.push({age:0,strength:r.passion*n.awake*q(.6,1,f.drive),x:T}),this.pulses.length>8&&this.pulses.shift()}for(const T of this.pulses)T.age+=i;this.pulses=this.pulses.filter(T=>T.age<1.6),this.flow+=i*q(.8,7,n.awake*q(.4,1,Math.max(f.drive,e.level))),this.breathPhase+=i*Math.PI*2/r.breath*(1+.9*n.awake+1.4*n.fright)*(1-.3*n.inner.feels.tired+.2*n.inner.feels.playful),this.murmur+=i*q(1,.3,r.weight),this.calling+=i/q(4.5,8,r.weight)}feelTouch(e,t){const{cols:i,rows:n,panel:r}=this.layout,a=e.present?e.body:void 0;for(let c=0;c<this.touch.length;c++)this.touch[c]=ne(this.touch[c],0,.22,t);if(this.touching=ne(this.touching,a?.85:0,.4,t),!a)return;const o=Mn(e,this.layout)+i*r/2,l=.42;a.joints.forEach((c,h)=>{const f=su[h]*c.seen;if(!f)return;const u=(o+c.x*Mt)/r-.5,d=c.y*Mt/r-.5,g=f*(.45+.55*de(Math.hypot(c.vx,c.vy)/1.2)),M=l/r;for(let m=Math.max(0,Math.ceil(d-M));m<=Math.min(n-1,d+M);m++)for(let p=Math.max(0,Math.ceil(u-M));p<=Math.min(i-1,u+M);p++){const _=Math.hypot(p-u,m-d)*r/l,T=m*i+p;this.touch[T]=Math.max(this.touch[T],g*(1-_*_)**2)}})}reachOut(e,t){const{cols:i,rows:n,panel:r}=this.layout,a=this.mood,o=this.soul,l=i*r,c=n*r,h=a.attention*l,f=e?$e(.03,.3,a.interest):0,u=.6*o.passion*a.awake,d=a.fright>.12;this.limbs.forEach((g,M)=>{const m=_=>Bs(g.turn,M,_);if((g.left-=t)<0&&(g.turn++,g.reaching=!g.reaching&&!d&&m(1)<.35+.65*Math.max(f*q(.5,1,a.trust),u),g.left=(g.reaching?1.2+2.4*m(2):.3+1.5*m(2))*q(1.3,.6,a.awake)*q(1,3.2,o.weight),g.reaching&&M>0&&g.out<Math.max(.02,.2-.225*o.weight))){const _=M%2?1:-1,T=e?_*(.8+1.8*m(3)):(m(3)-.5)*l*.8;g.x=de(h+T,.3,l-.3),g.y=.4+m(4)*(c-.8),g.boldness=.7+.3*m(5)}let p;M===0?(g.x=h,g.y=1.15,p=f*q(.88,1,a.trust)):p=g.reaching?g.boldness*Math.max(f*q(.6,1,a.trust),u):0,p*=1-q(.45,.12,a.trust)*(.5+.5*Math.sin(this.murmur*2.6+M*2.1+.8*Math.sin(this.murmur*.9+M))),p*=a.inner.lean,d&&(p=0),g.out=ne(g.out,p,q(d?.04:.13,1.7,o.weight),t)})}sink(e,t,i){const{cols:n,rows:r}=this.layout,a=this.mood,o=this.felt,l=n*r,c=this.frame.extension,h=this.time;this.print.length!==l&&(this.print=new Float32Array(l),this.around=new Float32Array(l)),this.heave=ne(this.heave,o.sub*a.awake,.45,i);for(let d=0;d<l;d++){const g=e?.room[d]??0;this.print[d]=ne(this.print[d],g,g>this.print[d]?.18:2.4,i)}for(let d=0;d<r;d++)for(let g=0;g<n;g++){let M=0,m=0;for(let p=Math.max(0,d-2);p<=Math.min(r-1,d+2);p++)for(let _=Math.max(0,g-2);_<=Math.min(n-1,g+2);_++){const T=1/(1+(_-g)**2+(p-d)**2);M+=T*this.print[p*n+_],m+=T}this.around[d*n+g]=M/m}const f=a.inner,u=.16*f.still+.1*f.call;for(let d=0;d<r;d++)for(let g=0;g<n;g++){const M=d*n+g,m=(g+.5)/n,p=(d+.5)/r,_=e?.relief[M]??0,T=.5+.5*Math.sin(this.breathPhase-m*5-.8*Math.sin(p*3+h*.12)),b=Math.exp(-(((m-a.attention)*n/r)**2)/.8),w=.05+.17*T+.55*_+this.heave*(.1+.16*T)+u*b+.3*a.surge,S=e?.over?.[M]??0,A=de(w+1.1*Math.max(0,this.around[M]-this.print[M])),x=Math.max(q(A,.02,de(this.print[M]*1.15)),S*(.62+.38*_));c[M]=q(c[M],de(x),t),this.frame.light[M]=q(this.frame.light[M],.92,t),e&&(this.frame.picture[M]=e.light[M])}this.frame.even=q(this.frame.even,.8,t)}print=new Float32Array(0);around=new Float32Array(0);heave=0;act(e){const{cols:t,rows:i,panel:n}=this.layout,r=this.mood,a=this.felt,o=this.soul,l=this.time,c=t/i,h=o.passion*r.awake,f=this.pulses[this.pulses.length-1],u=f?f.strength*Math.exp(-f.age/.18):0,d=this.flow,g=e?.calm??0,M=1-.85*g;this.frame.even=g;const m=r.inner,p=m.feels,_=1+.2*p.calm*o.weight+.25*p.tired,T=1-.3*p.tired+.12*p.ecstatic,b=m.lean+.12*m.welcome-.22*m.doubt*(.5+.5*Math.sin(l*1.3));for(let w=0;w<i;w++)for(let S=0;S<t;S++){const A=w*t+S,x=(S+.5)/t,E=(w+.5)/i,C=(x-r.attention)*c,P=E-.42,F=Math.hypot(C,P),U=Math.sin(x*5.1+l*.11)*.7+Math.sin(E*4.3-l*.09+x*2)*.6,L=.5+.5*Math.sin(this.breathPhase-U-Math.hypot((x-.5)*c,E-.5)*.9),B=.5+.25*Math.sin(x*19+2*Math.sin(E*7))+.25*Math.sin(E*13+2*Math.sin(x*9)),Z=q(B,Bs(S,w,3),.3),k=.5+.5*Math.sin(F*10-d+.8*Math.sin(x*4+d*.2)+.6*Math.sin(E*5-d*.13)),K=$e(.05,.55,a.sub)*k*k,W=a.heart*(.5+.5*Math.sin(x*11+E*5.5-d*.6+Math.sin(E*3+d*.25))),J=a.detail*(Bs(S,w,Math.floor(d*.7))-.5);let ee=0,ye=0;for(const Pe of this.pulses){const Le=Math.hypot((x-Pe.x)*c,E-.42),nt=Le-Pe.age*1.5,D=Le-Pe.age*.95;ye+=Pe.strength*Math.exp(-(D*D)/.04)*(1-Pe.age/1.6),ee+=Pe.strength*Math.exp(-(nt*nt)/.035)*(1-Pe.age/1.6)}ee=Math.min(ee,1),ye=Math.min(ye,1);const _e=Math.exp(-(F*F)/.4),tt=(S+.5)*n,Ve=(w+.5)*n;let ze=0,Y=0;for(const Pe of this.limbs){const Le=(tt-Pe.x)**2+(Ve-Pe.y)**2;if(Pe.out<.01||Le>1.5)continue;const nt=.14*Math.sin(Math.sqrt(Le)*15-this.murmur*7);ze=Math.max(ze,Pe.out*Math.exp(-Le/.13)*(1-.14+nt)),Y=Math.max(Y,Pe.out*Math.exp(-Le/.45))}const j=r.fright*_e,ge=r.fright*(1-_e)*.35*Bs(S,w,7),Ie=.08+L*q(.24,.14,r.awake)*_,pe=e?e.relief[A]*q(q(.4,.7,g),.95,r.awake):0,Ue=e?.3:1,lt=pe+M*h*(Ue*(.95*K+.3*W+.35*J)+q(.45,.75,Ue)*ye)*q(.65,1.35,Z),Oe=(Ie*(e?.5:1)*q(1,.4,g)+lt*T)*(1-.8*Y)+ze*(1-this.touching)+ge,He=e?.room[A]??0,at=e?.room.length?Math.exp(-(((x-this.person.x)*c)**2)/.12)*this.person.here:0,ke=e?.wave[A]??0,Xe=(Oe*(1-.65*r.tension)+.7*r.surge*(.5+.5*Z))*(1-.92*j);if(this.frame.extension[A]=de(q(de(Xe)*(1-.45*at),de(.72*b)+.1*L+.18*u+.2*de(Xe),He)+.4*ke*(1-He)),m.call>.01){const Pe=Math.max(0,Math.cos(2*Math.PI*(this.calling-.8*E-.35*Math.abs(x-r.attention))))**2;this.frame.extension[A]=de(this.frame.extension[A]+.26*m.call*Pe*(1-He)*(1-.5*r.surge))}this.frame.extension[A]=Math.max(this.frame.extension[A],this.touch[A]*(1-.8*r.fright));const ft=.42+.3*L*(1-.5*r.awake)+.2*r.awake;this.frame.light[A]=de((ft+h*(.12*K+.4*ee)+.4*ze*(1-this.touching)+.1*r.interest*_e+.4*r.surge)*(1-.75*j)),this.frame.light[A]=q(this.frame.light[A],.92*(1-.6*j),g),e&&(this.frame.picture[A]=e.light[A])}return this.frame}}const su=[.7,0,0,0,0,.55,.55,.7,.7,1,1,.45,.45,.4,.4,.4,.4];function Bs(s,e,t){const i=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}const ru=()=>({name:"First breath",world:"breath",shyness:.5,curiosity:.7,passion:.7,breath:6.5,weight:0,chant:0,calling:.3,tends:{calm:1,curious:1,playful:1,ecstatic:1,tired:1},ways:{watch:1,approach:1.4,hesitate:1,wait:.7,invite:1},images:{}}),au=()=>({name:"Cthulhu",world:"deep",shyness:.06,curiosity:.6,passion:.75,breath:11,weight:.8,chant:1,calling:1,tends:{calm:1.1,curious:1.15,playful:.3,ecstatic:.7,tired:.5},ways:{watch:1.5,approach:1.2,hesitate:.15,wait:1.2,invite:2.8},images:{gaze:.2,rise:-.25},palettes:[{colors:["#00120f","#0b6b57","#3fbf8f","#d8f5df"],when:["calm","curious"]},{colors:["#010d1a","#0a4a63","#2fa7a0","#cfeee6"],when:["calm","tired"]},{colors:["#02110d","#125a4a","#4fae8c","#f3e6b8"],when:["curious","playful"]},{colors:["#031008","#1a6a3c","#7fbf5a","#ffedb0"],when:["ecstatic","playful"]}],words:{alone:["DREAM","I CALL","LISTEN"],meeting:["I DREAMED YOU","LISTEN","YOU HEAR ME"],known:["STAY","DREAM WITH ME","YOU CAME BACK","DEEPER"],peak:["AWAKE","RISE","THE STARS ARE RIGHT"],hurt:["I REMAIN","I AM STILL HERE"]}}),Ls={first:ru,cthulhu:au},ou=["shyness","curiosity","passion","breath","weight","chant","calling"];function lu(s,e,t){const i=1-Math.exp(-t/5);for(const u of ou)s[u]+=(e[u]-s[u])*i;const{name:n,world:r,tends:a,ways:o,images:l,palettes:c,inks:h,words:f}=e;Object.assign(s,{name:n,world:r,tends:a,ways:o,images:l,palettes:c,inks:h,words:f})}const Fa={sub:[10,60],drive:[60,250],heart:[250,2e3],detail:[2e3,7e3],air:[7e3,2e4]},cu=Object.keys(Fa);class hu{constructor(e){this.ctx=e,this.input=e.createGain(),this.analyser=e.createAnalyser(),this.analyser.fftSize=4096,this.analyser.smoothingTimeConstant=.35,this.input.connect(this.analyser),this.spectrum=new Float32Array(this.analyser.frequencyBinCount),this.wave=new Float32Array(this.analyser.fftSize)}ctx;input;analyser;spectrum;wave;recentMax={sub:0,drive:0,heart:0,detail:0,air:0};lowAverage=0;lastLow=0;sinceBeat=1;level=0;listen(e){this.analyser.getFloatFrequencyData(this.spectrum);const t=this.ctx.sampleRate/this.analyser.fftSize,i=$c();let n=0;for(const o of cu){const l=Math.max(1,Math.round(Fa[o][0]/t)),c=Math.min(this.spectrum.length-1,Math.max(l,Math.round(Fa[o][1]/t)));let h=0;for(let u=l;u<=c;u++){const d=this.spectrum[u];d>-95&&(h+=10**(d/10))}const f=Math.sqrt(h);this.recentMax[o]=Math.max(f,ne(this.recentMax[o],0,12,e),.004),i.bands[o]=de(f/this.recentMax[o])**1.3*de(f/.004),(o==="sub"||o==="drive")&&(n+=f)}this.analyser.getFloatTimeDomainData(this.wave);let r=0;for(const o of this.wave)r+=o*o;this.level=ne(this.level,de(Math.sqrt(r/this.wave.length)*3),.15,e),i.level=this.level,this.sinceBeat+=e;const a=n-this.lastLow;return this.sinceBeat>.26&&n>.02&&n>this.lowAverage*1.25&&a>this.lowAverage*.12&&(i.beat=!0,this.sinceBeat=0),this.lastLow=n,this.lowAverage=ne(this.lowAverage,n,.8,e),i}}const Xr=0,uu=[3,4],wl=[5,6],fu=[7,8],Yr=[9,10],du=[11,12],Oa=[[0,1.6],[-.03,1.64],[.03,1.64],[-.075,1.62],[.075,1.62],[-.19,1.42],[.19,1.42],[-.25,1.13],[.25,1.13],[-.27,.87],[.27,.87],[-.1,.92],[.1,.92],[-.1,.5],[.1,.5],[-.1,.08],[.1,.08]],rs=1.42,pu=.77,Wi=.3,Or=()=>Oa.map(([s,e])=>({x:s,y:e,vx:0,vy:0,seen:0})),El=(s,e,t)=>Math.max(Math.min(s,e),Math.min(Math.max(s,e),t));class mu{body={joints:Or(),energy:0,focus:{x:0,y:rs},up:!1,wide:!1,moves:[]};person={...Fr(),body:this.body};lost=99;metres=1.5;neckY=.5;x=.5;distance=2.5;effort=0;haste=0;fresh=!0;hands=[0,1].map(()=>({top:0,rest:9,sure:0,from:{x:0,y:0}}));past=Oa.map(()=>[]);sinceJump=9;sinceClap=9;see(e,t,i){const n=e.map(S=>({x:(1-S.x)*t,y:S.y,sure:S.sure})),r=S=>({x:(n[S[0]].x+n[S[1]].x)/2,y:(n[S[0]].y+n[S[1]].y)/2,sure:Math.min(n[S[0]].sure,n[S[1]].sure)});Yr.forEach((S,A)=>{const x=n[S],E=n[fu[A]],C=n[wl[A]];x.sure<Wi&&E.sure>Wi&&C.sure>Wi&&E.y<C.y+.05&&(x.x=E.x+(E.x-C.x)*.5,x.y=E.y-.27/this.metres,x.sure=E.sure)});const a=r(wl),o=r(du),l=r(uu);if(a.sure<Wi||e.filter(S=>S.sure>Wi).length<4){this.miss(i);return}const c=this.fresh||this.lost>1;this.lost=0;const h=(S,A)=>Math.hypot(n[S].x-n[A].x,n[S].y-n[A].y),f=[h(5,6)/.38];o.sure>Wi&&f.push(Math.hypot(a.x-o.x,a.y-o.y)/.5),l.sure>Wi&&f.push(h(3,4)/.155);const u=de(1/Math.max(...f,.05),.3,6);c&&(this.metres=u,this.neckY=a.y,this.fresh=!1),this.metres=ne(this.metres,u,.25,i),this.neckY=ne(this.neckY,a.y,2.5,i);const d=this.x,g=this.distance,M=de((a.x/t-.5)*1.2+.5),m=this.metres/pu;this.x=c?M:ne(this.x,M,.06,i),this.distance=c?m:ne(this.distance,m,.15,i);const p=c?0:(this.x-d)*t*this.metres/i,_=c?0:(g-this.distance)/i;this.haste=ne(this.haste,Math.hypot(p,_*.7),.1,i);const T=de((this.neckY-a.y)*this.metres,-.6,.6);let b=0,w=0;this.body.joints.forEach((S,A)=>{const x=n[A].sure>(A>12?.45:Wi),E=Oa[A];let C=x?de((n[A].x-a.x)*this.metres,-1.1,1.1):E[0],P=x?de(rs+T+(a.y-n[A].y)*this.metres,0,2.6):E[1]+T;const F=this.past[A];if(c||!x?F.length=0:(F.push({x:C,y:P}),F.length>3&&F.shift()),F.length===3&&(C=El(F[0].x,F[1].x,F[2].x),P=El(F[0].y,F[1].y,F[2].y)),c)S.x=C,S.y=P,S.vx=S.vy=0;else{const U=Math.hypot(C-S.x,P-S.y)/i,L=x?(.12+.2*(1-$e(.3,.6,n[A].sure)))/(1+1.1*Math.max(0,U-.35))+.006:.3,B=S.x,Z=S.y;S.x=ne(S.x,C,L,i),S.y=ne(S.y,P,L,i),S.vx=ne(S.vx,x?(S.x-B)/i:0,.05,i),S.vy=ne(S.vy,x?(S.y-Z)/i:0,.05,i)}if(S.seen=ne(S.seen,x?1:0,.15,i),x&&(A===Xr||A>4)){const U=(A===9||A===10?1.5:1)*q(.25,1,$e(.3,.55,n[A].sure));b+=U*Math.max(0,Math.hypot(S.vx+(A>4?p:0),S.vy)-.15),w+=U}}),b=1-Math.exp(-(b/Math.max(w,1))/.36),this.effort=b,Yr.forEach((S,A)=>{this.hands[A].sure=ne(this.hands[A].sure,$e(.3,.55,n[S].sure),.15,i)}),c||this.notice(T,i)}notice(e,t){const i=this.body.joints,n=this.body,r=(M,m,p,_=0,T=0)=>{n.moves.length<8&&n.moves.push({kind:M,x:m,y:p,vx:_,vy:T})};Yr.forEach((M,m)=>{const p=this.hands[m],_=i[M],T=Math.hypot(_.vx,_.vy);if(p.rest+=t,_.seen<.5){p.top=0;return}if(T<.35){p.top=0,p.from={x:_.x,y:_.y};return}if(T>p.top){p.top=T;return}p.top>.7&&T<p.top*.92&&p.rest>.16&&Math.hypot(_.x-p.from.x,_.y-p.from.y)>q(.38,.1,p.sure)?(r("swing",_.x,_.y,_.vx,_.vy),p.rest=0,p.top=T,p.from={x:_.x,y:_.y}):p.rest<.16&&(p.top=T)}),this.sinceJump+=t,this.sinceClap+=t;const a=(i[5].vy+i[6].vy)/2;a>.7&&e>.07&&this.sinceJump>.6&&(r("jump",0,0,0,a),this.sinceJump=0);const[o,l]=[i[9],i[10]],c=Math.hypot(o.x-l.x,o.y-l.y),h=o.seen>.5&&l.seen>.5,f=-((o.x-l.x)*(o.vx-l.vx)+(o.y-l.y)*(o.vy-l.vy))/Math.max(c,.05);h&&c<.24&&f>.8&&this.sinceClap>.35&&(r("clap",(o.x+l.x)/2,(o.y+l.y)/2),this.sinceClap=0);const u=Math.min(o.y,l.y),d=h&&u>i[Xr].y+(n.up?-.12:.05),g=h&&!d&&c>(n.wide?.9:1.12)&&u>(n.wide?.95:1.1);d&&!n.up&&r("up",0,2),g&&!n.wide&&r("wide",0,rs),n.up=d,n.wide=g}miss(e){this.lost+=e,this.effort=0,this.haste=0;for(const t of this.body.joints)t.vx=t.vy=0}read(e){const t=this.person,i=this.body;t.present=this.lost<1.2,t.x=this.x,t.speed=ne(t.speed,t.present?de(this.haste/2.4):0,.05,e);const n=de((Fo({...t,closeness:0})-this.distance)/3.6);t.closeness=ne(t.closeness,t.present?Math.max(.12,n):0,.15,e),i.energy=ne(i.energy,t.present?this.effort:0,this.effort>i.energy?.06:.45,e);for(const o of i.joints)o.x+=o.vx*e*.6,o.y+=o.vy*e*.6;const r=i.joints.reduce((o,l)=>l.seen>.5&&Math.hypot(l.vx,l.vy)>Math.hypot(o.vx,o.vy)?l:o,i.joints[Xr]),a=de(Math.hypot(r.vx,r.vy)/1.2)*.9;return i.focus.x=ne(i.focus.x,r.x*a,.15,e),i.focus.y=ne(i.focus.y,rs+(r.y-rs)*a,.15,e),t}}const gu="modulepreload",vu=function(s,e){return new URL(s,e).href},Tl={},ks=function(e,t,i){let n=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=c(t.map(h=>{if(h=vu(h,i),h in Tl)return;Tl[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let g=a.length-1;g>=0;g--){const M=a[g];if(M.href===h&&(!f||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":gu,f||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),f)return new Promise((g,M)=>{d.addEventListener("load",g),d.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return n.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},qi=192;class Oo{constructor(e,t){this.run=e,this.close=t}run;close;canvas=Object.assign(document.createElement("canvas"),{width:qi,height:qi});g=this.canvas.getContext("2d");last=null;part=null;static async open(){const[e,{loadGraphModel:t},,i]=await Promise.all([ks(()=>import("./index-DmROQS2w.js").then(o=>o.hf),[],import.meta.url),ks(()=>import("./dist-CjYa2AXo.js"),__vite__mapDeps([0,1]),import.meta.url),ks(()=>import("./dist-CfHvoHd2.js"),__vite__mapDeps([2,1]),import.meta.url),ks(()=>import("./movenet-B94ms5wJ.js"),[],import.meta.url)]);if(!await e.setBackend("webgl"))throw new Error("this browser cannot run the body model");const n=Uint8Array.from(atob(i.weights),o=>o.charCodeAt(0)).buffer,r=await t({load:async()=>({...i.description,weightData:n})}),a=new Oo(async o=>{const l=e.tidy(()=>e.cast(e.expandDims(e.browser.fromPixels(o),0),"int32")),c=r.execute(l);try{return await c.data()}finally{l.dispose(),c.dispose()}},()=>r.dispose());return await a.run(a.canvas),a}async look(e,t,i){const n=this.frame(t,i);this.g.fillStyle="#000",this.g.fillRect(0,0,qi,qi),this.g.drawImage(e,-n.x/n.size*qi,-n.y/n.size*qi,t/n.size*qi,i/n.size*qi);const r=await this.run(this.canvas),a=[];for(let o=0;o<17;o++)a.push({x:(n.x+r[o*3+1]*n.size)/t,y:(n.y+r[o*3]*n.size)/i,sure:r[o*3+2]});return this.last=a,a}frame(e,t){const i={x:(e-Math.max(e,t))/2,y:(t-Math.max(e,t))/2,size:Math.max(e,t)},n=this.last?.filter(g=>g.sure>.3)??[];if(n.length<6)return this.part=null,i;const r=n.map(g=>g.x*e),a=n.map(g=>g.y*t),o=Math.min(...r),l=Math.max(...r),c=Math.min(...a),h=Math.max(...a),f=Math.max(l-o,h-c)*1.7,u=this.part,d=u?u.size*.1:0;return u&&f>u.size*.62&&f<u.size*1.3&&o>u.x+d&&l<u.x+u.size-d&&c>u.y+d&&h<u.y+u.size-d?u:(this.part=f>=i.size?i:{x:(o+l-f)/2,y:(c+h-f)/2,size:f},this.part)}}class Qc{constructor(e){this.surface=e,e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerleave",this.onLeave)}surface;person=Fr();pointer={x:.5,y:.3,inside:!1};onMove=e=>{this.pointer={x:e.clientX/innerWidth,y:1-e.clientY/innerHeight,inside:!0}};onLeave=()=>{this.pointer.inside=!1};read(e){const t=this.person,i={x:t.x,c:t.closeness};if(t.present=this.pointer.inside,t.present){t.x=ne(t.x,this.pointer.x,.12,e),t.closeness=ne(t.closeness,de((this.pointer.y-.05)/.8),.12,e);const n=Math.hypot((t.x-i.x)*2,t.closeness-i.c)/Math.max(e,.001);t.speed=ne(t.speed,de(n/2.2),.06,e)}else t.speed=0,t.closeness=ne(t.closeness,0,1,e);return t}stop(){this.surface.removeEventListener("pointermove",this.onMove),this.surface.removeEventListener("pointerleave",this.onLeave)}}class xu{person={present:!0,x:.2,closeness:.2,speed:0};goal={x:.3,c:.7,pace:.2,wait:4};read(e){const t=this.person,i=this.goal,n=i.x-t.x,r=i.c-t.closeness,a=Math.hypot(n,r);if(a<.02){if(t.speed=ne(t.speed,.03,.2,e),(i.wait-=e)<0){const o=Math.random()<.2;this.goal={x:.1+Math.random()*.8,c:Math.random()<.65?.65+Math.random()*.3:.15,pace:o?1.6:.12+Math.random()*.15,wait:2+Math.random()*6}}}else{const o=Math.min(a,i.pace*e);t.x+=n/a*o,t.closeness+=r/a*o,t.speed=ne(t.speed,de(i.pace/1.5),.08,e)}return t}stop(){}}class Br{constructor(e,t,i){this.video=e,this.stream=t,this.pose=i}video;stream;pose;blur=Fr();canvas=Object.assign(document.createElement("canvas"),{width:64,height:48});g=this.canvas.getContext("2d",{willReadFrequently:!0});motion=new Float32Array(3072);spots=[];rate=0;last=null;seen={x:.5,closeness:0,speed:0};sinceFrame=0;sinceMotion=99;looking=!1;lookedAt=0;frameTime=-1;moves=[];reader=new mu;static async open(){const e=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},frameRate:{ideal:60}},audio:!1});try{const t=document.createElement("video");t.muted=!0,t.playsInline=!0,t.srcObject=e,await t.play();const i=await Oo.open().catch(n=>(console.error(n),null));return new Br(t,e,i)}catch(t){throw e.getTracks().forEach(i=>i.stop()),t}}get sees(){return this.pose?this.reader.lost<.6?"body":this.sinceMotion<1?"motion":"nothing":"blind"}read(e){this.sinceFrame+=e,this.sinceMotion+=e,this.sinceFrame>=1/20&&(this.look(),this.sinceFrame=0),this.study(),this.reader.body.moves=this.moves,this.moves=[];const t=this.reader.read(e),i=this.blur;return t.present?(i.x=t.x,i.closeness=t.closeness,i.speed=0,t):(i.present=this.sinceMotion<4,i.x=ne(i.x,this.seen.x,.2,e),i.closeness=ne(i.closeness,i.present?this.seen.closeness:0,.5,e),i.speed=ne(i.speed,this.sinceMotion<.2?this.seen.speed*.5:0,.1,e),i)}async study(){const{video:e,pose:t}=this;if(!t||this.looking||e.readyState<2||e.currentTime===this.frameTime)return;this.looking=!0,this.frameTime=e.currentTime;const i=performance.now(),n=de((i-this.lookedAt)/1e3,.008,.25);this.lookedAt=i;try{this.spots=await t.look(e,e.videoWidth,e.videoHeight);const r=this.reader.body.moves;this.reader.body.moves=this.moves,this.reader.see(this.spots,e.videoWidth/e.videoHeight,n),this.reader.body.moves=r,this.rate=ne(this.rate,1/n,1,n)}catch(r){console.error(r)}this.looking=!1}look(){this.g.drawImage(this.video,0,0,64,48);const i=this.g.getImageData(0,0,64,48).data,n=new Float32Array(3072);for(let r=0;r<n.length;r++)n[r]=(i[r*4]+i[r*4+1]+i[r*4+2])/765;if(this.last){let r=0,a=0,o=48,l=0,c=0;for(let f=0;f<48;f++)for(let u=0;u<64;u++){const d=Math.abs(n[f*64+u]-this.last[f*64+u]);this.motion[f*64+64-1-u]=d>.05?d:0,d>.07&&(r++,a+=u,c+=d,o=Math.min(o,f),l=Math.max(l,f))}const h=r/3072;if(h>=.7&&this.motion.fill(0),h>.012&&h<.7){this.sinceMotion=0,this.seen.x=1-a/r/63;const f=de((l-o)/48*.6+h*1.6);this.seen.closeness=Math.max(f,this.seen.closeness*.985),this.seen.speed=de(h/Math.max(this.seen.closeness,.2)*2+c/r*.6)}}this.last=n}stop(){this.stream.getTracks().forEach(e=>e.stop()),this.video.srcObject=null,this.looking=!0,this.pose?.close()}}class _u{read(){return Fr()}stop(){}}class Mu{constructor(e){this.ctx=e,this.output=e.createGain(),this.output.gain.value=.7,this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const t=this.noise.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}ctx;output;timer=0;step=0;nextTime=0;noise;start(){this.stop(),this.step=0,this.nextTime=this.ctx.currentTime+.1,this.output.gain.setValueAtTime(.7,this.ctx.currentTime),this.timer=window.setInterval(()=>this.schedule(),50)}stop(){clearInterval(this.timer),this.output.gain.setTargetAtTime(0,this.ctx.currentTime,.15)}schedule(){for(this.nextTime<this.ctx.currentTime-.2&&(this.nextTime=this.ctx.currentTime+.05);this.nextTime<this.ctx.currentTime+.25;)this.play(this.step++,this.nextTime),this.nextTime+=.125}play(e,t){const i=Math.floor(e/16)%40,n=e%16,r=i>=6&&i<20||i>=26,a=i>=8&&i<20||i>=26,o=i>=12&&i<20||i>=28,l=[55,55,43.65,49][Math.floor(i/2)%4];if(n===0&&i%2===0&&i>=1)for(const c of[2,3,4.76,6])this.tone("sawtooth",l*c,t,4.2,.028,1.4,500+60*i);if(r&&n%4===0&&this.kick(t),a&&n%4!==0&&this.tone("square",l,t,.11,.13,.005,320),o&&n%4===2&&this.hiss(t,.07,.11,8e3),o&&n%8===4&&this.hiss(t,.16,.14,2200),i>=16&&i<26||i>=32){const c=[4,0,6,0,4.76,0,8,6,0,4,0,9.52,0,6,0,8][n];c&&this.tone("triangle",l*c*2,t,.28,.06,.004,6e3)}}kick(e){const t=this.ctx.createOscillator(),i=this.ctx.createGain();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.09),i.gain.setValueAtTime(.85,e),i.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(i).connect(this.output),t.start(e),t.stop(e+.34)}tone(e,t,i,n,r,a,o){const l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=this.ctx.createBiquadFilter();l.type=e,l.frequency.value=t,l.detune.value=Math.random()*8-4,h.type="lowpass",h.frequency.value=o,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(r,i+a),c.gain.exponentialRampToValueAtTime(5e-4,i+n),l.connect(h).connect(c).connect(this.output),l.start(i),l.stop(i+n+.02)}hiss(e,t,i,n){const r=this.ctx.createBufferSource(),a=this.ctx.createGain(),o=this.ctx.createBiquadFilter();r.buffer=this.noise,o.type="highpass",o.frequency.value=n,a.gain.setValueAtTime(i,e),a.gain.exponentialRampToValueAtTime(5e-4,e+t),r.connect(o).connect(a).connect(this.output),r.start(e,Math.random()*.5,t+.02)}}const yi={free:{id:12,label:"Free lines",energy:[0,1],clean:!0,lines:1},moon:{id:13,label:"The moon",energy:[0,.6],clean:!0,lines:.3},balls:{id:14,label:"Polished balls",energy:[.35,1],clean:!0,lines:0},koi:{id:15,label:"Koi",energy:[0,.65],clean:!0,lines:0},words:{id:6,label:"Words",energy:[.2,1],clean:!0,lines:.3},sky:{id:0,label:"Night sky",energy:[0,.12],clean:!1,lines:0},cells:{id:1,label:"Living cells",energy:[0,.5],clean:!1,lines:0},liquid:{id:2,label:"Liquid metal",energy:[.1,.65],clean:!1,lines:0},rain:{id:3,label:"Rain that parts for you",energy:[.05,.6],clean:!1,lines:0},face:{id:4,label:"The face",energy:[.1,.8],clean:!1,lines:0},eyes:{id:5,label:"Eyes",energy:[0,1],clean:!1,lines:0},dancers:{id:7,label:"Dancers",energy:[.4,1],clean:!1,lines:0},kaleido:{id:8,label:"Kaleidoscope",energy:[.4,1],clean:!1,lines:0},blocks:{id:9,label:"Blocks",energy:[.5,1],clean:!1,lines:0},tunnel:{id:10,label:"Tunnel",energy:[.55,1],clean:!1,lines:0},lines:{id:11,label:"Stripes",energy:[.55,1],clean:!1,lines:0},abyss:{id:20,label:"The abyss",energy:[0,.7],clean:!1,lines:0},hide:{id:21,label:"Its skin",energy:[.1,1],clean:!1,lines:0},gaze:{id:22,label:"Its eye",energy:[0,1],clean:!1,lines:0},city:{id:23,label:"The drowned city",energy:[.1,1],clean:!1,lines:0},rise:{id:24,label:"It rises",energy:[.45,1],clean:!1,lines:0}},jc=Object.keys(yi),Ba=s=>yi[s].id>=20?"deep":"breath",Su=[["#150b4a","#4a2bd6","#ff5a7a","#c9f4ff"],["#001a2c","#00b3c4","#ff4fa3","#f6ff9e"],["#1c0530","#c217d6","#ff9a3d","#fff0c2"],["#00140f","#00c776","#b4ff39","#e8fff4"],["#0a0a12","#7d86a8","#dfe6ff","#ffffff"],["#1a0a02","#ff7a1a","#ffd23f","#fff4dc"],["#020626","#1450ff","#19e3ff","#ffffff"]],Al=[0,2,5],yu={calm:{abyss:.5,city:.2,moon:.4,koi:.4,sky:.3,liquid:.3},curious:{gaze:.5,city:.3,eyes:.4,rain:.3,face:.2,words:.2},playful:{hide:.6,balls:.5,dancers:.4,words:.2},ecstatic:{rise:.8,hide:.3,tunnel:.5,kaleido:.4,blocks:.3,lines:.3},tired:{abyss:.8,sky:.4,moon:.4,cells:.4}},ka=s=>[1,3,5].map(e=>(parseInt(s.slice(e,e+2),16)/255)**2.2),Tn=Su.map(s=>s.map(ka));class bu{constructor(e=Math.random,t){this.chance=e,this.soul=t}chance;soul;pinned=null;script="";look={from:"free",to:"free",mix:1,seedFrom:.3,seedTo:.3,palette:Tn[0].map(e=>[...e]),words:"HELLO",beats:0,beat:0,period:.5,energy:0,bond:0};tint=Tn[0];period=.5;sinceBeat=9;drift=0;held=0;fade=1;recent=["free"];energy=0;liked={};named="";fresh=!0;slept=0;wasThere=!1;away=99;lastFright=0;lastSurge=0;direct(e,{sound:t,person:i},n){const r=this.look,a=i.present?i.body:void 0,o=a?.energy??0;if(this.count(t.beat||t.level<.03&&!!a?.moves.length,e.awake,n),this.held+=n,this.meet(a,t.level>.03&&this.sinceBeat<1.5,n),this.energy=ne(this.energy,e.awake*de(.35+.6*t.bands.drive+.9*t.level+.4*e.surge+.35*o-.5*e.tension)*(1-.3*e.inner.feels.tired),o>this.energy?.7:1.2,n),this.soul&&this.soul.name!==this.named){this.named=this.soul.name,this.tint=this.paint(e);const f=this.soul.world,u=f==="deep"?"abyss":"free";this.fresh?(r.from=r.to=u,this.recent=[u]):Ba(r.to)!==f&&(this.pinned=null,this.show(u,e,2.4)),this.fresh=!1,r.inks=this.soul.inks?.map(d=>d.map(ka))}for(const f in this.liked)this.liked[f]*=Math.exp(-n/300);o>.2&&(this.liked[r.to]=Math.min(1,(this.liked[r.to]??0)+n*o/12)),r.energy=this.energy,r.period=this.period;const l=i.present&&!this.wasThere&&this.away>6;this.away=i.present?0:this.away+n,this.wasThere=i.present;const c=e.fright>.35&&this.lastFright<=.35,h=e.surge>.8&&this.lastSurge<=.8;return this.lastFright=e.fright,this.lastSurge=e.surge,this.pinned?r.to!==this.pinned&&this.show(this.pinned,e,.9):this.soul?.world==="deep"?this.dream(e,h,i.present,n):c&&r.to!=="free"?this.show("eyes",e,.35):h&&r.to!=="free"?this.show("free",e,.12):e.tension>.5&&r.to!=="free"&&this.held>4?this.show("free",e,.5):e.tension>.5||(l&&this.held>3&&r.to!=="free"?this.show(this.pick(["eyes","free","words"]),e,.6):this.held>(r.to==="free"?q(34,24,this.energy):q(16,6,this.energy)*q(1,2.2,this.soul?.weight??0))&&(t.beat||this.sinceBeat>1.5)&&r.mix>=1&&this.show(this.choose(e,i.present),e,yi[r.to].clean?.6:q(2.2,.7,this.energy))),r.mix=de(r.mix+n/this.fade),r.palette.forEach((f,u)=>f.forEach((d,g)=>{f[g]=ne(f[g],this.tint[u][g],.5,n)})),r}dream(e,t,i,n){const r=this.look,{inner:a}=e,o=r.to;this.slept=e.awake<.08&&!i?this.slept+n:0,!(r.mix<1)&&(t&&o!=="rise"?this.show("rise",e,1.6):this.slept>8&&o!=="abyss"?this.show("abyss",e,3):i&&a.still>.55&&o!=="gaze"&&this.held>9&&this.recent[1]!=="gaze"?this.show("gaze",e,2.2):this.held>q(30,20,this.energy)&&this.show(this.choose(e,i),e,2.6))}next(e){this.pinned=null,this.show(this.choose(e,this.wasThere),e,.6)}say(e){this.show("words",e,.6)}show(e,t,i){const n=this.look;n.from=n.to,n.seedFrom=n.seedTo,n.to=e,n.seedTo=this.chance(),n.mix=0,this.fade=i,this.held=0,this.recent=[e,...this.recent].slice(0,6),e==="words"&&(n.words=this.speak(t)),this.tint=this.paint(t)}paint(e){const t=this.soul?.palettes;if(t?.length){const n=t.filter(a=>a.when.includes(e.inner.feeling)),r=this.chance()<.8&&n.length?n:t;return r[Math.floor(this.chance()*r.length)].colors.map(ka)}let i=e.trust>.6&&this.chance()<.6?Al[Math.floor(this.chance()*Al.length)]:Math.floor(this.chance()*Tn.length);return Tn[i]===this.tint&&(i=(i+1)%Tn.length),Tn[i]}pick(e){const t=e.filter(i=>!this.recent.slice(0,2).includes(i));return t[Math.floor(this.chance()*t.length)]}choose(e,t){let i="cells",n=-9;for(const r of jc){if(r===this.look.to||Ba(r)!==(this.soul?.world??"breath"))continue;const[a,o]=yi[r].energy,l=this.energy;let c=-4*Math.max(a-l,l-o,0)+.9*this.chance();const h=this.recent.indexOf(r);h>=0&&(c-=.9-.15*h),yi[r].clean&&(c+=yi[this.look.to].clean?.15:1.2),r==="free"&&(c+=.7),t&&(r==="eyes"||r==="rain")&&(c+=.2),r==="face"&&(c+=t?.35*e.trust:-.2),c+=(this.soul?.images[r]??0)+.3*(this.liked[r]??0);for(const f of yr)c+=e.inner.feels[f]*(yu[f][r]??0);c>n&&(n=c,i=r)}return i}speak(e){if(this.script.trim())return this.script.trim().toUpperCase();const t=this.soul?.words;if(t){const n=e.fright>.15?t.hurt:this.wasThere?e.inner.feeling==="ecstatic"?t.peak:e.inner.known>.4?t.known:t.meeting:t.alone;return n[Math.floor(this.chance()*n.length)]}const i=e.fright>.2?["SLOWLY","TOO FAST"]:e.trust>.65?["STAY","COME CLOSER","BREATHE WITH ME","I FEEL YOU"]:this.energy>.55?["DANCE","LOUDER","AGAIN","NOW","WE ARE ONE"]:this.wasThere?["HELLO","I SEE YOU","COME CLOSER"]:["ANYONE","COME IN"];return i[Math.floor(this.chance()*i.length)]}meet(e,t,i){const n=h=>Math.hypot(e.joints[h].vx,e.joints[h].vy),r=Math.exp(-i/3.5),a=e?Math.tanh((n(9)+n(10)+2*n(0))/3):0;this.usual=ne(this.usual,a,2,i);const o=a-this.usual;this.power=this.power*r+o*o*i,this.span=this.span*r+i;let l=0;for(const h of this.rhythms){const f=2*Math.PI*h.per*this.look.beats;h.x=h.x*r+o*Math.cos(f)*i,h.y=h.y*r+o*Math.sin(f)*i,l+=2*(h.x*h.x+h.y*h.y)/Math.max(this.span*this.power,1e-6)}const c=t&&e?$e(.14,.36,l)*$e(1.5,3,this.span)*$e(.1,.3,e.energy):0;this.look.bond=ne(this.look.bond,c,c>this.look.bond?1:1.5,i)}usual=0;power=0;span=0;rhythms=[.5,1,2].map(e=>({per:e,x:0,y:0}));count(e,t,i){const n=this.look;this.sinceBeat+=i,e&&(this.sinceBeat>.28&&this.sinceBeat<1.1&&(this.period=ne(this.period,this.sinceBeat,2,1)),this.sinceBeat=0,this.drift=Math.round(n.beats)-n.beats,n.beat=1);const r=1-$e(1.5,3,this.sinceBeat),a=de(this.drift,-.5*i/this.period,.5*i/this.period)*r;this.drift-=a,n.beats+=q(i/this.period*q(.15,.4,t),i/this.period,r)+a,n.beat=ne(n.beat,0,.16,i)}}const Bo="186",wu=0,Rl=1,Eu=2,pr=1,Tu=2,gs=3,gn=0,qt=1,hi=2,ei=0,xs=1,za=2,Cl=3,Pl=4,eh=5,Gn=100,Au=101,Ru=102,Cu=103,Pu=104,th=200,Ha=201,Lu=202,Du=203,ih=204,ko=205,Iu=206,Uu=207,Nu=208,Fu=209,Ou=210,Bu=211,ku=212,zu=213,Hu=214,Ga=0,Va=1,Wa=2,Ss=3,qa=4,Xa=5,Ya=6,Ka=7,nh=0,Gu=1,Vu=2,Ti=0,zo=1,Ho=2,Go=3,ys=4,Vo=5,Wo=6,kr=7,Ll="attached",Wu="detached",sh=300,vn=301,Qn=302,Kr=303,$r=304,zr=306,$a=1e3,Fi=1001,Za=1002,Tt=1003,qu=1004,zs=1005,At=1006,Zr=1007,tn=1008,Jt=1009,rh=1010,ah=1011,bs=1012,qo=1013,Ai=1014,Qt=1015,It=1016,Xo=1017,Yo=1018,ws=1020,oh=35902,lh=35899,ch=1021,hh=1022,jt=1023,zi=1026,mn=1027,Ko=1028,$o=1029,xn=1030,Zo=1031,Jo=1033,mr=33776,gr=33777,vr=33778,xr=33779,Ja=35840,Qa=35841,ja=35842,eo=35843,to=36196,io=37492,no=37496,so=37488,ro=37489,br=37490,ao=37491,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,vo=37817,xo=37818,_o=37819,Mo=37820,So=37821,yo=36492,bo=36494,wo=36495,Eo=36283,To=36284,wr=36285,Ao=36286,Xu=3200,Ro=0,Yu=1,ji="",si="srgb",Er="srgb-linear",Tr="linear",ut="srgb",Jr=7680,Ku=519,$u=512,Zu=513,Ju=514,Qo=515,Qu=516,ju=517,jo=518,ef=519,uh=35044,fh=35048,Dl="300 es",bi=2e3,Es=2001;function tf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){const s=Ar("canvas");return s.style.display="block",s}const Il={};function Rr(...s){const e="THREE."+s.shift();console.log(e,...s)}function dh(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Fe(...s){s=dh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ot(...s){s=dh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Yn(...s){const e=s.join(" ");e in Il||(Il[e]=!0,Fe(...s))}function sf(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const rf={[Ga]:Va,[Wa]:Ya,[qa]:Ka,[Ss]:Xa,[Va]:Ga,[Ya]:Wa,[Ka]:qa,[Xa]:Ss};class Sn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qr=Math.PI/180,Co=180/Math.PI;function Bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[s&255]+Nt[s>>8&255]+Nt[s>>16&255]+Nt[s>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function af(s,e){return(s%e+e)%e}function jr(s,e,t){return(1-t)*s+t*e}function Si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ll=class ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;let De=ll;class Dt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],d=r[a+1],g=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*M;m<0&&(u=-u,d=-d,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const _=Math.acos(m),T=Math.sin(_);p=Math.sin(p*_)/T,o=Math.sin(o*_)/T,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+M*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+M*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),d=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let z=cl;const ea=new z,Ul=new Dt,hl=class hl{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],M=n[0],m=n[3],p=n[6],_=n[1],T=n[4],b=n[7],w=n[2],S=n[5],A=n[8];return r[0]=a*M+o*_+l*w,r[3]=a*m+o*T+l*S,r[6]=a*p+o*b+l*A,r[1]=c*M+h*_+f*w,r[4]=c*m+h*T+f*S,r[7]=c*p+h*b+f*A,r[2]=u*M+d*_+g*w,r[5]=u*m+d*T+g*S,r[8]=u*p+d*b+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+i*u+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=f*M,e[1]=(n*c-h*i)*M,e[2]=(o*i-n*a)*M,e[3]=u*M,e[4]=(h*t-n*l)*M,e[5]=(n*r-o*t)*M,e[6]=d*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ta.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hl.prototype.isMatrix3=!0;let Be=hl;const ta=new Be,Nl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const s={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(n.r=Kn(n.r),n.g=Kn(n.g),n.b=Kn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?Tr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Yn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Yn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Er]:{primaries:e,whitePoint:i,transfer:Tr,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}const je=of();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let An;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{An===void 0&&(An=Ar("canvas")),An.width=e.width,An.height=e.height;const n=An.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=An}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class el{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ia(n[a].image)):r.push(ia(n[a]))}else r=ia(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let hf=0;const na=new z;class Ot extends Sn{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Fi,n=Fi,r=At,a=tn,o=jt,l=Jt,c=Ot.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Bi(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $a:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $a:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=sh;Ot.DEFAULT_ANISOTROPY=1;const ul=class ul{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,b=(d+1)/2,w=(p+1)/2,S=(h+u)/4,A=(f+M)/4,x=(g+m)/4;return T>b&&T>w?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=S/i,r=A/i):b>w?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=x/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=A/r,n=x/r),this.set(i,n,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-M)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ul.prototype.isVector4=!0;let st=ul;class uf extends Sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},r=new Ot(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new el(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rt extends uf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ph extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Nr=class Nr{constructor(e,t,i,n,r,a,o,l,c,h,f,u,d,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,f,u,d,g,M,m)}set(e,t,i,n,r,a,o,l,c,h,f,u,d,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Rn.setFromMatrixColumn(e,0).length(),r=1/Rn.setFromMatrixColumn(e,1).length(),a=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,g=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,g=c*h,M=c*f;t[0]=u+M*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,g=c*h,M=c*f;t[0]=u-M*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,d=a*f,g=o*h,M=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-M*f}else if(e.order==="XZY"){const u=a*l,d=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+M,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,pf)}lookAt(e,t,i){const n=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Xi.crossVectors(i,Yt),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Xi.crossVectors(i,Yt)),Xi.normalize(),Hs.crossVectors(Yt,Xi),n[0]=Xi.x,n[4]=Hs.x,n[8]=Yt.x,n[1]=Xi.y,n[5]=Hs.y,n[9]=Yt.y,n[2]=Xi.z,n[6]=Hs.z,n[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],M=i[6],m=i[10],p=i[14],_=i[3],T=i[7],b=i[11],w=i[15],S=n[0],A=n[4],x=n[8],E=n[12],C=n[1],P=n[5],F=n[9],U=n[13],L=n[2],B=n[6],Z=n[10],k=n[14],K=n[3],W=n[7],J=n[11],ee=n[15];return r[0]=a*S+o*C+l*L+c*K,r[4]=a*A+o*P+l*B+c*W,r[8]=a*x+o*F+l*Z+c*J,r[12]=a*E+o*U+l*k+c*ee,r[1]=h*S+f*C+u*L+d*K,r[5]=h*A+f*P+u*B+d*W,r[9]=h*x+f*F+u*Z+d*J,r[13]=h*E+f*U+u*k+d*ee,r[2]=g*S+M*C+m*L+p*K,r[6]=g*A+M*P+m*B+p*W,r[10]=g*x+M*F+m*Z+p*J,r[14]=g*E+M*U+m*k+p*ee,r[3]=_*S+T*C+b*L+w*K,r[7]=_*A+T*P+b*B+w*W,r[11]=_*x+T*F+b*Z+w*J,r[15]=_*E+T*U+b*k+w*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],M=e[7],m=e[11],p=e[15],_=l*d-c*u,T=o*d-c*f,b=o*u-l*f,w=a*d-c*h,S=a*u-l*h,A=a*f-o*h;return t*(M*_-m*T+p*b)-i*(g*_-m*w+p*S)+n*(g*T-M*w+p*A)-r*(g*b-M*S+m*A)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],M=e[13],m=e[14],p=e[15],_=t*o-i*a,T=t*l-n*a,b=t*c-r*a,w=i*l-n*o,S=i*c-r*o,A=n*c-r*l,x=h*M-f*g,E=h*m-u*g,C=h*p-d*g,P=f*m-u*M,F=f*p-d*M,U=u*p-d*m,L=_*U-T*F+b*P+w*C-S*E+A*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(o*U-l*F+c*P)*B,e[1]=(n*F-i*U-r*P)*B,e[2]=(M*A-m*S+p*w)*B,e[3]=(u*S-f*A-d*w)*B,e[4]=(l*C-a*U-c*E)*B,e[5]=(t*U-n*C+r*E)*B,e[6]=(m*b-g*A-p*T)*B,e[7]=(h*A-u*b+d*T)*B,e[8]=(a*F-o*C+c*x)*B,e[9]=(i*C-t*F-r*x)*B,e[10]=(g*S-M*b+p*_)*B,e[11]=(f*b-h*S-d*_)*B,e[12]=(o*E-a*P-l*x)*B,e[13]=(t*P-i*E+n*x)*B,e[14]=(M*T-g*w-m*_)*B,e[15]=(h*w-f*T+u*_)*B,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,M=a*h,m=a*f,p=o*f,_=l*c,T=l*h,b=l*f,w=i.x,S=i.y,A=i.z;return n[0]=(1-(M+p))*w,n[1]=(d+b)*w,n[2]=(g-T)*w,n[3]=0,n[4]=(d-b)*S,n[5]=(1-(u+p))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(g+T)*A,n[9]=(m-_)*A,n[10]=(1-(u+M))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Rn.set(n[0],n[1],n[2]).length();const o=Rn.set(n[4],n[5],n[6]).length(),l=Rn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),oi.copy(this);const c=1/a,h=1/o,f=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,t.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=bi,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===bi)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Es)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=bi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-n),u=-(t+e)/(t-e),d=-(i+n)/(i-n);let g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===bi)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Es)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Nr.prototype.isMatrix4=!0;let et=Nr;const Rn=new z,oi=new et,df=new z(0,0,0),pf=new z(1,1,1),Xi=new z,Hs=new z,Yt=new z,Ol=new et,Bl=new Dt;class nn{constructor(e=0,t=0,i=0,n=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const kl=new z,Cn=new Dt,Ri=new et,Gs=new z,as=new z,gf=new z,vf=new Dt,zl=new z(1,0,0),Hl=new z(0,1,0),Gl=new z(0,0,1),Vl={type:"added"},xf={type:"removed"},Pn={type:"childadded",child:null},sa={type:"childremoved",child:null};class Wt extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new z,t=new nn,i=new Dt,n=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new et},normalMatrix:{value:new Be}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(zl,e)}rotateY(e){return this.rotateOnAxis(Hl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zl,e)}translateY(e){return this.translateOnAxis(Hl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gs.copy(e):Gs.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(as,Gs,this.up):Ri.lookAt(Gs,as,this.up),this.quaternion.setFromRotationMatrix(Ri),n&&(Ri.extractRotation(n.matrixWorld),Cn.setFromRotationMatrix(Ri),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vl),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vl),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.DEFAULT_UP=new z(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vn extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function aa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=af(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=aa(a,r,e+1/3),this.g=aa(a,r,e),this.b=aa(a,r,e-1/3)}return je.colorSpaceToWorking(this,n),this}setStyle(e,t=si){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const i=gh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return je.workingToColorSpace(Ft.copy(this),e),Math.round(it(Ft.r*255,0,255))*65536+Math.round(it(Ft.g*255,0,255))*256+Math.round(it(Ft.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ft.copy(this),t);const i=Ft.r,n=Ft.g,r=Ft.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=si){je.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,i=Ft.g,n=Ft.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Vs);const i=jr(Yi.h,Vs.h,t),n=jr(Yi.s,Vs.s,t),r=jr(Yi.l,Vs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new We;We.NAMES=gh;class Cr extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const li=new z,Ci=new z,oa=new z,Pi=new z,Ln=new z,Dn=new z,Wl=new z,la=new z,ca=new z,ha=new z,ua=new st,fa=new st,da=new st;class ui{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),li.subVectors(e,t),n.cross(li);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){li.subVectors(n,t),Ci.subVectors(i,t),oa.subVectors(e,t);const a=li.dot(li),o=li.dot(Ci),l=li.dot(oa),c=Ci.dot(Ci),h=Ci.dot(oa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ua.setScalar(0),fa.setScalar(0),da.setScalar(0),ua.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,i),da.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ua,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(da,r.z),a}static isFrontFacing(e,t,i,n){return li.subVectors(i,t),Ci.subVectors(e,t),li.cross(Ci).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),li.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;Ln.subVectors(n,i),Dn.subVectors(r,i),la.subVectors(e,i);const l=Ln.dot(la),c=Dn.dot(la);if(l<=0&&c<=0)return t.copy(i);ca.subVectors(e,n);const h=Ln.dot(ca),f=Dn.dot(ca);if(h>=0&&f<=h)return t.copy(n);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ln,a);ha.subVectors(e,r);const d=Ln.dot(ha),g=Dn.dot(ha);if(g>=0&&d<=g)return t.copy(r);const M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Dn,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Wl.subVectors(r,n),o=(f-h)/(f-h+(d-g)),t.copy(n).addScaledVector(Wl,o);const p=1/(m+M+u);return a=M*p,o=u*p,t.copy(i).addScaledVector(Ln,a).addScaledVector(Dn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class sn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),qs.subVectors(this.max,os),In.subVectors(e.a,os),Un.subVectors(e.b,os),Nn.subVectors(e.c,os),Ki.subVectors(Un,In),$i.subVectors(Nn,Un),an.subVectors(In,Nn);let t=[0,-Ki.z,Ki.y,0,-$i.z,$i.y,0,-an.z,an.y,Ki.z,0,-Ki.x,$i.z,0,-$i.x,an.z,0,-an.x,-Ki.y,Ki.x,0,-$i.y,$i.x,0,-an.y,an.x,0];return!pa(t,In,Un,Nn,qs)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,In,Un,Nn,qs))?!1:(Xs.crossVectors(Ki,$i),t=[Xs.x,Xs.y,Xs.z],pa(t,In,Un,Nn,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new z,new z,new z,new z,new z,new z,new z,new z],ci=new z,Ws=new sn,In=new z,Un=new z,Nn=new z,Ki=new z,$i=new z,an=new z,os=new z,qs=new z,Xs=new z,on=new z;function pa(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){on.fromArray(s,r);const o=n.x*Math.abs(on.x)+n.y*Math.abs(on.y)+n.z*Math.abs(on.z),l=e.dot(on),c=t.dot(on),h=i.dot(on);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Et=new z,Ys=new De;let Mf=0;class di extends Sn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class tl extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vh extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Xt extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Sf=new sn,ls=new z,ma=new z;class yn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sf.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ls,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(ma)),this.expandByPoint(ls.copy(e.center).sub(ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yf=0;const ni=new et,ga=new Wt,Fn=new z,Kt=new sn,cs=new sn,Lt=new z;class ri extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?vh:tl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return ga.lookAt(e),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(Kt.min,cs.min),Kt.expandByPoint(Lt),Lt.addVectors(Kt.max,cs.max),Kt.expandByPoint(Lt)):(Kt.expandByPoint(cs.min),Kt.expandByPoint(cs.max))}Kt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Fn.fromBufferAttribute(e,c),Lt.add(Fn)),n=Math.max(n,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new di(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new z,l[x]=new z;const c=new z,h=new z,f=new z,u=new De,d=new De,g=new De,M=new z,m=new z;function p(x,E,C){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),u.fromBufferAttribute(r,x),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,C),h.sub(c),f.sub(c),d.sub(u),g.sub(u);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[x].add(M),o[E].add(M),o[C].add(M),l[x].add(m),l[E].add(m),l[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let x=0,E=_.length;x<E;++x){const C=_[x],P=C.start,F=C.count;for(let U=P,L=P+F;U<L;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const T=new z,b=new z,w=new z,S=new z;function A(x){w.fromBufferAttribute(n,x),S.copy(w);const E=o[x];T.copy(E),T.sub(w.multiplyScalar(w.dot(E))).normalize(),b.crossVectors(S,E);const P=b.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,P)}for(let x=0,E=_.length;x<E;++x){const C=_[x],P=C.start,F=C.count;for(let U=P,L=P+F;U<L;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new di(u,h,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ri,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const zt=new z;class Pr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new di(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const va=new z,wf=new z,Ef=new Be;class Qi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=va.subVectors(i,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(va),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ef.getNormalMatrix(e),n=this.coplanarPoint(va).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tf=0;class Ds extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=xs,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=ko,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Di=new z,xa=new z,Ks=new z,$s=new z;class xh{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){xa.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),$s.copy(this.origin).sub(xa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=$s.dot(this.direction),l=-$s.dot(Ks),c=$s.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const M=1/h;f*=M,u*=M,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(xa).addScaledVector(Ks,u),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const i=Di.dot(this.direction),n=Di.dot(Di)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(h);let A,x,E,C,P,F,U,L,B,Z,k,K;if(b>=w&&b>=S?(E=l,F=f,B=g,K=p,l>=0?(A=c,x=h,C=u,P=d,U=M,L=m,Z=_,k=T):(A=h,x=c,C=d,P=u,U=m,L=M,Z=T,k=_)):w>=S?(E=c,F=u,B=M,K=_,c>=0?(A=h,x=l,C=d,P=f,U=m,L=g,Z=T,k=p):(A=l,x=h,C=f,P=d,U=g,L=m,Z=p,k=T)):(E=h,F=d,B=m,K=T,h>=0?(A=l,x=c,C=f,P=u,U=g,L=M,Z=p,k=_):(A=c,x=l,C=u,P=f,U=M,L=g,Z=_,k=p)),E===0)return null;const W=A/E,J=x/E,ee=1/E,ye=C-W*F,_e=P-J*F,tt=U-W*B,Ve=L-J*B,ze=Z-W*K,Y=k-J*K,j=ze*Ve-Y*tt,ge=ye*Y-_e*ze,Ie=tt*_e-Ve*ye;if(n){if(j<0||ge<0||Ie<0)return null}else if((j<0||ge<0||Ie<0)&&(j>0||ge>0||Ie>0))return null;const pe=j+ge+Ie;if(pe===0)return null;const Ue=ee*(j*F+ge*B+Ie*K);return(pe>0?Ue<0:Ue>0)?null:this.at(Ue/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class il extends Ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ql=new et,ln=new xh,Zs=new yn,Xl=new z,Js=new z,Qs=new z,js=new z,_a=new z,er=new z,Yl=new z,tr=new z;class Bt extends Wt{constructor(e=new ri,t=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(_a.fromBufferAttribute(f,e),a?er.addScaledVector(_a,h):er.addScaledVector(_a.sub(t),h))}t.add(er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(r),ln.copy(e.ray).recast(e.near),!(Zs.containsPoint(ln.origin)===!1&&(ln.intersectSphere(Zs,Xl)===null||ln.origin.distanceToSquared(Xl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),ln.copy(e.ray).applyMatrix4(ql),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ln)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,w=T;b<w;b+=3){const S=o.getX(b),A=o.getX(b+1),x=o.getX(b+2);n=ir(this,p,e,i,c,h,f,S,A,x),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const _=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);n=ir(this,a,e,i,c,h,f,_,T,b),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,w=T;b<w;b+=3){const S=b,A=b+1,x=b+2;n=ir(this,p,e,i,c,h,f,S,A,x),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const _=m,T=m+1,b=m+2;n=ir(this,a,e,i,c,h,f,_,T,b),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Af(s,e,t,i,n,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===gn,o),l===null)return null;tr.copy(o),tr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(tr);return c<t.near||c>t.far?null:{distance:c,point:tr.clone(),object:s}}function ir(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,Js),s.getVertexPosition(l,Qs),s.getVertexPosition(c,js);const h=Af(s,e,t,i,Js,Qs,js,Yl);if(h){const f=new z;ui.getBarycoord(Yl,Js,Qs,js,f),n&&(h.uv=ui.getInterpolatedAttribute(n,o,l,c,f,new De)),r&&(h.uv1=ui.getInterpolatedAttribute(r,o,l,c,f,new De)),a&&(h.normal=ui.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new z,materialIndex:0};ui.getNormal(Js,Qs,js,u.normal),h.face=u,h.barycoord=f}return h}const hs=new st,Kl=new st,$l=new st,Rf=new st,Zl=new et,nr=new z,Ma=new yn,Jl=new et,Sa=new xh;class Cf extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nr),this.boundingBox.expandByPoint(nr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nr),this.boundingSphere.expandByPoint(nr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1&&(Jl.copy(n).invert(),Sa.copy(e.ray).applyMatrix4(Jl),!(this.boundingBox!==null&&Sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;Kl.fromBufferAttribute(n.attributes.skinIndex,e),$l.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(hs.copy(t),t.set(0,0,0,0)):(hs.set(...t,1),t.set(0,0,0)),hs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=$l.getComponent(r);if(a!==0){const o=Kl.getComponent(r);Zl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Rf.copy(hs).applyMatrix4(Zl),a)}}return t.isVector4&&(t.w=hs.w),t.applyMatrix4(this.bindMatrixInverse)}}class _h extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Is extends Ot{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Tt,h=Tt,f,u){super(null,a,o,l,c,h,n,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ql=new et,Pf=new et;class nl{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Pf;Ql.multiplyMatrices(o,t[r]),Ql.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new nl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Is(t,e,e,jt,Qt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new _h),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class Lr extends di{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const On=new et,jl=new et,sr=[],ec=new sn,Lf=new et,us=new Bt,fs=new yn;class Df extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Lf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),ec.copy(e.boundingBox).applyMatrix4(On),this.boundingBox.union(ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),fs.copy(e.boundingSphere).applyMatrix4(On),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(i),e.ray.intersectsSphere(fs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,On),jl.multiplyMatrices(i,On),us.matrixWorld=jl,us.raycast(e,sr);for(let a=0,o=sr.length;a<o;a++){const l=sr[a];l.instanceId=r,l.object=this,t.push(l)}sr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(n*this.count),n,this.count,Ko,Qt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cn=new yn,If=new De(.5,.5),rr=new z;class sl{constructor(e=new Qi,t=new Qi,i=new Qi,n=new Qi,r=new Qi,a=new Qi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){const n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],M=r[9],m=r[10],p=r[11],_=r[12],T=r[13],b=r[14],w=r[15];if(n[0].setComponents(c-a,d-h,p-g,w-_).normalize(),n[1].setComponents(c+a,d+h,p+g,w+_).normalize(),n[2].setComponents(c+o,d+f,p+M,w+T).normalize(),n[3].setComponents(c-o,d-f,p-M,w-T).normalize(),i)n[4].setComponents(l,u,m,b).normalize(),n[5].setComponents(c-l,d-u,p-m,w-b).normalize();else if(n[4].setComponents(c-l,d-u,p-m,w-b).normalize(),t===bi)n[5].setComponents(c+l,d+u,p+m,w+b).normalize();else if(t===Es)n[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(e){cn.center.set(0,0,0);const t=If.distanceTo(e.center);return cn.radius=.7071067811865476+t,cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(rr.x=n.normal.x>0?e.max.x:e.min.x,rr.y=n.normal.y>0?e.max.y:e.min.y,rr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mh extends Ot{constructor(e=[],t=vn,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Uf extends Ot{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends Ot{constructor(e,t,i=Ai,n,r,a,o=Tt,l=Tt,c,h=zi,f=1){if(h!==zi&&h!==mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nf extends Ts{constructor(e,t=Ai,i=vn,n,r,a=Tt,o=Tt,l,c=zi){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sh extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class is extends ri{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function g(M,m,p,_,T,b,w,S,A,x,E){const C=b/A,P=w/x,F=b/2,U=w/2,L=S/2,B=A+1,Z=x+1;let k=0,K=0;const W=new z;for(let J=0;J<Z;J++){const ee=J*P-U;for(let ye=0;ye<B;ye++){const _e=ye*C-F;W[M]=_e*_,W[m]=ee*T,W[p]=L,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(ye/A),f.push(1-J/x),k+=1}}for(let J=0;J<x;J++)for(let ee=0;ee<A;ee++){const ye=u+ee+B*J,_e=u+ee+B*(J+1),tt=u+(ee+1)+B*(J+1),Ve=u+(ee+1)+B*J;l.push(ye,_e,Ve),l.push(_e,tt,Ve),K+=6}o.addGroup(d,K,E),d+=K,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _n extends ri{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const _=p*u-a;for(let T=0;T<c;T++){const b=T*f-r;g.push(b,-_,0),M.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const T=_+c*p,b=_+c*(p+1),w=_+1+c*(p+1),S=_+1+c*p;d.push(T,b,S),d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.width,e.height,e.widthSegments,e.heightSegments)}}function jn(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(tc(n))n.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(tc(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ht(s){const e={};for(let t=0;t<s.length;t++){const i=jn(s[t]);for(const n in i)e[n]=i[n]}return e}function tc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ff(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const As={clone:jn,merge:Ht};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bt extends Ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new De().fromArray(n.value);break;case"v3":this.uniforms[i].value=new z().fromArray(n.value);break;case"v4":this.uniforms[i].value=new st().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(n.value);break;case"m4":this.uniforms[i].value=new et().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bh extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kf extends Ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zf extends Ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hf extends Ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gf extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const ya=new et,ic=new z,nc=new z;class Vf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(ic),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ya,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ar=new z,or=new Dt,gi=new z;class wh extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,or,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ar,or,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new z,sc=new De,rc=new De;class Zt extends wh{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,sc,rc),t.subVectors(rc,sc)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wf extends Vf{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}}class ac extends Gf{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Us extends wh{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qf extends ri{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Bn=-90,kn=1;class Xf extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Zt(Bn,kn,e,t);n.layers=this.layers,this.add(n);const r=new Zt(Bn,kn,e,t);r.layers=this.layers,this.add(r);const a=new Zt(Bn,kn,e,t);a.layers=this.layers,this.add(a);const o=new Zt(Bn,kn,e,t);o.layers=this.layers,this.add(o);const l=new Zt(Bn,kn,e,t);l.layers=this.layers,this.add(l);const c=new Zt(Bn,kn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yf extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Kf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$f.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function $f(){this._document.hidden===!1&&this.reset()}class Zf extends bf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const fl=class fl{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};fl.prototype.isMatrix2=!0;let oc=fl;function lc(s,e,t,i){const n=Jf(i);switch(t){case ch:return s*e;case Ko:return s*e/n.components*n.byteLength;case $o:return s*e/n.components*n.byteLength;case xn:return s*e*2/n.components*n.byteLength;case Zo:return s*e*2/n.components*n.byteLength;case hh:return s*e*3/n.components*n.byteLength;case jt:return s*e*4/n.components*n.byteLength;case Jo:return s*e*4/n.components*n.byteLength;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vr:case xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qa:case eo:return Math.max(s,16)*Math.max(e,8)/4;case Ja:case ja:return Math.max(s,8)*Math.max(e,8)/2;case to:case io:case so:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case no:case br:case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case po:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case go:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yo:case bo:case wo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Eo:case To:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wr:case Ao:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jf(s){switch(s){case Jt:case rh:return{byteLength:1,components:1};case bs:case ah:case It:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case Ai:case qo:case Qt:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bo}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bo);function Eh(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qf(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],M=f[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,f[u]=M)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const M=f[d];s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,am=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,om=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:jf,alphahash_pars_fragment:ed,alphamap_fragment:td,alphamap_pars_fragment:id,alphatest_fragment:nd,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:fd,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:vd,color_fragment:xd,color_pars_fragment:_d,color_pars_vertex:Md,color_vertex:Sd,common:yd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:wd,displacementmap_pars_vertex:Ed,displacementmap_vertex:Td,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Id,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:qd,envmap_vertex:Nd,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:kd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:Xd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Kd,lights_phong_pars_fragment:$d,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Qd,lights_fragment_maps:jd,lights_fragment_end:ep,lightprobes_pars_fragment:tp,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:vp,normal_fragment_maps:xp,normal_pars_fragment:_p,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Tp,opaque_fragment:Ap,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:kp,skinning_pars_vertex:zp,skinning_vertex:Hp,skinnormal_vertex:Gp,specularmap_fragment:Vp,specularmap_pars_fragment:Wp,tonemapping_fragment:qp,tonemapping_pars_fragment:Xp,transmission_fragment:Yp,transmission_pars_fragment:Kp,uv_pars_fragment:$p,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:Qp,background_vert:jp,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:im,cube_vert:nm,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:ym,meshphysical_vert:bm,meshphysical_frag:wm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:Rm,shadow_vert:Cm,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Dm},fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Mi={basic:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ht([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ht([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new We(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ht([fe.points,fe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ht([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ht([fe.common,fe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ht([fe.sprite,fe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Ht([fe.common,fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Ht([fe.lights,fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Mi.physical={uniforms:Ht([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const lr={r:0,b:0,g:0},Im=new et,Th=new Be;Th.set(-1,0,0,0,1,0,0,0,1);function Um(s,e,t,i,n,r){const a=new We(0);let o=n===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){const b=_.backgroundBlurriness>0;T=e.get(T,b)}return T}function g(_){let T=!1;const b=d(_);b===null?m(a,o):b&&b.isColor&&(m(b,1),T=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(_,T){const b=d(T);b&&(b.isCubeTexture||b.mapping===zr)?(c===void 0&&(c=new Bt(new is(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:jn(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Th),c.material.toneMapped=je.getTransfer(b.colorSpace)!==ut,(h!==b||f!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Bt(new _n(2,2),new bt({name:"BackgroundMaterial",uniforms:jn(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=je.getTransfer(b.colorSpace)!==ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,T){_.getRGB(lr,yh(s)),t.buffers.color.setClear(lr.r,lr.g,lr.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:M,dispose:p}}function Nm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(P,F,U,L,B){let Z=!1;const k=f(P,L,U,F);r!==k&&(r=k,c(r.object)),Z=d(P,L,U,B),Z&&g(P,L,U,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(P,F,U,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function f(P,F,U,L){const B=L.wireframe===!0;let Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);const k=P.isInstancedMesh===!0?P.id:0;let K=Z[k];K===void 0&&(K={},Z[k]=K);let W=K[U.id];W===void 0&&(W={},K[U.id]=W);let J=W[B];return J===void 0&&(J=u(l()),W[B]=J),J}function u(P){const F=[],U=[],L=[];for(let B=0;B<t;B++)F[B]=0,U[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,F,U,L){const B=r.attributes,Z=F.attributes;let k=0;const K=U.getAttributes();for(const W in K)if(K[W].location>=0){const ee=B[W];let ye=Z[W];if(ye===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),ee===void 0||ee.attribute!==ye||ye&&ee.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(P,F,U,L){const B={},Z=F.attributes;let k=0;const K=U.getAttributes();for(const W in K)if(K[W].location>=0){let ee=Z[W];ee===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const ye={};ye.attribute=ee,ee&&ee.data&&(ye.data=ee.data),B[W]=ye,k++}r.attributes=B,r.attributesNum=k,r.index=L}function M(){const P=r.newAttributes;for(let F=0,U=P.length;F<U;F++)P[F]=0}function m(P){p(P,0)}function p(P,F){const U=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;U[P]=1,L[P]===0&&(s.enableVertexAttribArray(P),L[P]=1),B[P]!==F&&(s.vertexAttribDivisor(P,F),B[P]=F)}function _(){const P=r.newAttributes,F=r.enabledAttributes;for(let U=0,L=F.length;U<L;U++)F[U]!==P[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function T(P,F,U,L,B,Z,k){k===!0?s.vertexAttribIPointer(P,F,U,B,Z):s.vertexAttribPointer(P,F,U,L,B,Z)}function b(P,F,U,L){M();const B=L.attributes,Z=U.getAttributes(),k=F.defaultAttributeValues;for(const K in Z){const W=Z[K];if(W.location>=0){let J=B[K];if(J===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const ee=J.normalized,ye=J.itemSize,_e=e.get(J);if(_e===void 0)continue;const tt=_e.buffer,Ve=_e.type,ze=_e.bytesPerElement,Y=Ve===s.INT||Ve===s.UNSIGNED_INT||J.gpuType===qo;if(J.isInterleavedBufferAttribute){const j=J.data,ge=j.stride,Ie=J.offset;if(j.isInstancedInterleavedBuffer){for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe,j.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let pe=0;pe<W.locationSize;pe++)T(W.location+pe,ye/W.locationSize,Ve,ee,ge*ze,(Ie+ye/W.locationSize*pe)*ze,Y)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)p(W.location+j,J.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let j=0;j<W.locationSize;j++)T(W.location+j,ye/W.locationSize,Ve,ee,ye*ze,ye/W.locationSize*j*ze,Y)}}else if(k!==void 0){const ee=k[K];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(W.location,ee);break;case 3:s.vertexAttrib3fv(W.location,ee);break;case 4:s.vertexAttrib4fv(W.location,ee);break;default:s.vertexAttrib1fv(W.location,ee)}}}}_()}function w(){E();for(const P in i){const F=i[P];for(const U in F){const L=F[U];for(const B in L){const Z=L[B];for(const k in Z)h(Z[k].object),delete Z[k];delete L[B]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;const F=i[P.id];for(const U in F){const L=F[U];for(const B in L){const Z=L[B];for(const k in Z)h(Z[k].object),delete Z[k];delete L[B]}}delete i[P.id]}function A(P){for(const F in i){const U=i[F];for(const L in U){const B=U[L];if(B[P.id]===void 0)continue;const Z=B[P.id];for(const k in Z)h(Z[k].object),delete Z[k];delete B[P.id]}}}function x(P){for(const F in i){const U=i[F],L=P.isInstancedMesh===!0?P.id:0,B=U[L];if(B!==void 0){for(const Z in B){const k=B[Z];for(const K in k)h(k[K].object),delete k[K];delete B[Z]}delete U[L],Object.keys(U).length===0&&delete i[F]}}}function E(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:m,disableUnusedAttributes:_}}function Fm(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==jt&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===It&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Jt&&A!==Qt&&!x&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:w,samples:S}}function Bm(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new Qi,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,T=_*4;let b=p.clippingState||null;l.value=b,b=h(g,u,T,d);for(let w=0;w!==T;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,g){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=d+M*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=d;T!==M;++T,b+=4)a.copy(f[T]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const Wn=4,km=6,zm=20,Hm=256,ds=new Us,cc=new We;let ba=null,wa=0,Ea=0,Ta=!1;const Gm=new z,hn=new z;class hc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){const{size:a=256,position:o=Gm}=r;ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,wa,Ea),this._renderer.xr.enabled=Ta,e.scissorTest=!1,zn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vn||e.mapping===Qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:It,format:jt,colorSpace:Er,depthBuffer:!1},n=uc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vm(r)),this._blurMaterial=qm(r,e,t),this._ggxMaterial=Wm(r,e,t)}return n}_compileMaterial(e){const t=new Bt(new ri,e);this._renderer.compile(t,ds)}_sceneToCubeUV(e,t,i,n,r){const l=new Zt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(cc),f.toneMapping=Ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(n),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new is,new il({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let p=!1;const _=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(cc),p=!0);for(let T=0;T<6;T++){const b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const w=this._cubeSize;zn(n,b*w,T>2?w:0,w,w),f.setRenderTarget(n),p&&f.render(M,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===vn||e.mapping===Qn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fc());const r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;zn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ds)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:g}=this,M=this._sizeLods[i],m=3*M*(i>g-Wn?i-g+Wn:0),p=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,zn(r,m,p,3*M,2*M),n.setRenderTarget(r),n.render(o,ds),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,zn(e,m,p,3*M,2*M),n.setRenderTarget(e),n.render(o,ds)}_blur(e,t,i,n){const r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,n,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;const h=this._sizeLods[n],f=3*h*(n>this._lodMax-Wn?n-this._lodMax+Wn:0),u=4*(this._cubeSize-h);zn(t,f,u,3*h,2*h),a.setRenderTarget(t),a.render(l,ds)}}function Vm(s){const e=[],t=[];let i=s;const n=s-Wn+1+km;for(let r=0;r<n;r++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,g=new Float32Array(d*u*f),M=new Float32Array(d*u*f);for(let p=0;p<f;p++){const _=p%3*2/3-1,T=p>2?0:-1,b=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];g.set(b,d*u*p);for(let w=0;w<u;w++){const S=h[w*2]*2-1,A=h[w*2+1]*2-1;p===0?hn.set(1,A,S):p===1?hn.set(-S,1,-A):p===2?hn.set(-S,A,1):p===3?hn.set(-1,A,-S):p===4?hn.set(-S,-1,A):hn.set(S,A,-1),hn.toArray(M,(p*u+w)*d)}}const m=new ri;m.setAttribute("position",new di(g,d)),m.setAttribute("outputDirection",new di(M,d)),t.push(new Bt(m,null)),i>Wn&&i--}return{lodMeshes:t,sizeLods:e}}function uc(s,e,t){const i=new Rt(s,e,t);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zn(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Wm(s,e,t){return new bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function qm(s,e,t){return new bt({name:"SphericalGaussianBlur",defines:{SAMPLES:zm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Hr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function fc(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function dc(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Hr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ah extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Mh(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new is(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ei});r.uniforms.tEquirect.value=t;const a=new Bt(n,r),o=t.minFilter;return t.minFilter===tn&&(t.minFilter=At),new Xf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}function Xm(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Kr||d===$r)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const M=new Ah(g.height);return M.fromEquirectangularTexture(s,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,g=d===Kr||d===$r,M=d===vn||d===Qn;if(g||M){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new hc(s)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return g&&_&&_.height>0||M&&_&&l(_)?(i===null&&(i=new hc(s)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Kr?u.mapping=vn:d===$r&&(u.mapping=Qn),u}function l(u){let d=0;const g=6;for(let M=0;M<g;M++)u[M]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Ym(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Yn("WebGLRenderer: "+i+" extension not supported."),n}}}function Km(s,e,t,i){const n={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete n[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],s.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,g=f.attributes.position;let M=0;if(g===void 0)return;if(d!==null){const _=d.array;M=d.version;for(let T=0,b=_.length;T<b;T+=3){const w=_[T+0],S=_[T+1],A=_[T+2];u.push(w,S,S,A,A,w)}}else{const _=g.array;M=g.version;for(let T=0,b=_.length/3-1;T<b;T+=3){const w=T+0,S=T+1,A=T+2;u.push(w,S,S,A,A,w)}}const m=new(g.count>=65535?vh:tl)(u,1);m.version=M;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function $m(s,e,t){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let M=0;for(let m=0;m<d;m++)M+=u[m];t.update(M,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Jm(s,e,t){const i=new WeakMap,n=new st;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let E=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let b=o.attributes.position.count*T,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*w*4*f),A=new ph(S,b,w,f);A.type=Qt,A.needsUpdate=!0;const x=T*4;for(let C=0;C<f;C++){const P=m[C],F=p[C],U=_[C],L=b*w*4*C;for(let B=0;B<P.count;B++){const Z=B*x;d===!0&&(n.fromBufferAttribute(P,B),S[L+Z+0]=n.x,S[L+Z+1]=n.y,S[L+Z+2]=n.z,S[L+Z+3]=0),g===!0&&(n.fromBufferAttribute(F,B),S[L+Z+4]=n.x,S[L+Z+5]=n.y,S[L+Z+6]=n.z,S[L+Z+7]=0),M===!0&&(n.fromBufferAttribute(U,B),S[L+Z+8]=n.x,S[L+Z+9]=n.y,S[L+Z+10]=n.z,S[L+Z+11]=U.itemSize===4?n.w:1)}}u={count:f,texture:A,size:new De(b,w)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Qm(s,e,t,i,n){let r=new WeakMap;function a(c){const h=n.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const jm={[zo]:"LINEAR_TONE_MAPPING",[Ho]:"REINHARD_TONE_MAPPING",[Go]:"CINEON_TONE_MAPPING",[ys]:"ACES_FILMIC_TONE_MAPPING",[Wo]:"AGX_TONE_MAPPING",[kr]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};function e0(s,e,t,i,n,r){const a=new Rt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new ri;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));const h=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(c,h),u=new Us(-1,1,1,-1,0,1);let d=null,g=null,M=!1,m,p=null,_=[],T=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let S=0;S<_.length;S++){const A=_[S];A.setSize&&A.setSize(b,w)}},this.setEffects=function(b){_=b,T=_.length>0&&_[0].isRenderPass===!0;const w=a.width,S=a.height;_.length>0&&o===null&&(o=new Rt(w,S,{type:It,depthBuffer:!1,stencilBuffer:!1}),l=new Rt(w,S,{type:It,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<_.length;A++){const x=_[A];x.setSize&&x.setSize(w,S)}},this.begin=function(b,w){if(M||b.toneMapping===Ti&&_.length===0)return!1;if(p=w,w!==null){const S=w.width,A=w.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return T===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return T},this.end=function(b,w){b.toneMapping=m,M=!0;let S=a,A=o;for(let x=0;x<_.length;x++){const E=_[x];E.enabled!==!1&&(E.render(b,A,S,w),E.needsSwap!==!1&&(S=A,A=A===o?l:o))}if(d!==b.outputColorSpace||g!==b.toneMapping){d=b.outputColorSpace,g=b.toneMapping,h.defines={},je.getTransfer(d)===ut&&(h.defines.SRGB_TRANSFER="");const x=jm[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(p),b.render(f,u),p=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Rh=new Ot,Po=new Ts(1,1),Ch=new ph,Ph=new ff,Lh=new Mh,pc=[],mc=[],gc=new Float32Array(16),vc=new Float32Array(9),xc=new Float32Array(4);function ns(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=pc[n];if(r===void 0&&(r=new Float32Array(n),pc[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Gr(s,e){let t=mc[e];t===void 0&&(t=new Int32Array(e),mc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function t0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function i0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function n0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function s0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function r0(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;xc.set(i),s.uniformMatrix2fv(this.addr,!1,xc),Pt(t,i)}}function a0(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;vc.set(i),s.uniformMatrix3fv(this.addr,!1,vc),Pt(t,i)}}function o0(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;gc.set(i),s.uniformMatrix4fv(this.addr,!1,gc),Pt(t,i)}}function l0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function c0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function h0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function f0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function d0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function p0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function m0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function g0(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Po.compareFunction=t.isReversedDepthBuffer()?jo:Qo,r=Po):r=Rh,t.setTexture2D(e||r,n)}function v0(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Ph,n)}function x0(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Lh,n)}function _0(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ch,n)}function M0(s){switch(s){case 5126:return t0;case 35664:return i0;case 35665:return n0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return _0}}function S0(s,e){s.uniform1fv(this.addr,e)}function y0(s,e){const t=ns(e,this.size,2);s.uniform2fv(this.addr,t)}function b0(s,e){const t=ns(e,this.size,3);s.uniform3fv(this.addr,t)}function w0(s,e){const t=ns(e,this.size,4);s.uniform4fv(this.addr,t)}function E0(s,e){const t=ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function T0(s,e){const t=ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function A0(s,e){const t=ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function R0(s,e){s.uniform1iv(this.addr,e)}function C0(s,e){s.uniform2iv(this.addr,e)}function P0(s,e){s.uniform3iv(this.addr,e)}function L0(s,e){s.uniform4iv(this.addr,e)}function D0(s,e){s.uniform1uiv(this.addr,e)}function I0(s,e){s.uniform2uiv(this.addr,e)}function U0(s,e){s.uniform3uiv(this.addr,e)}function N0(s,e){s.uniform4uiv(this.addr,e)}function F0(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Po:a=Rh;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function O0(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Ph,r[a])}function B0(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Lh,r[a])}function k0(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Ch,r[a])}function z0(s){switch(s){case 5126:return S0;case 35664:return y0;case 35665:return b0;case 35666:return w0;case 35674:return E0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return I0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return k0}}class H0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M0(t.type)}}class G0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}}class V0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function _c(s,e){s.seq.push(e),s.map[e.id]=e}function W0(s,e,t){const i=s.name,n=i.length;for(Aa.lastIndex=0;;){const r=Aa.exec(i),a=Aa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){_c(t,c===void 0?new H0(o,s,e):new G0(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new V0(o),_c(t,f)),t=f}}}class _r{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);W0(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Mc(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const q0=37297;let X0=0;function Y0(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Sc=new Be;function K0(s){je._getMatrix(Sc,je.workingColorSpace,s);const e=`mat3( ${Sc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case Tr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yc(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Y0(s.getShaderSource(e),o)}else return r}function $0(s,e){const t=K0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Z0={[zo]:"Linear",[Ho]:"Reinhard",[Go]:"Cineon",[ys]:"ACESFilmic",[Wo]:"AgX",[kr]:"Neutral",[Vo]:"Custom"};function J0(s,e){const t=Z0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new z;function Q0(){je.getLuminanceCoefficients(cr);const s=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function eg(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tg(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function vs(s){return s!==""}function bc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(s){return s.replace(ig,sg)}const ng=new Map;function sg(s,e){let t=Ke[e];if(t===void 0){const i=ng.get(e);if(i!==void 0)t=Ke[i],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Lo(t)}const rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(s){return s.replace(rg,ag)}function ag(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Tc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const og={[pr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function lg(s){return og[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cg={[vn]:"ENVMAP_TYPE_CUBE",[Qn]:"ENVMAP_TYPE_CUBE",[zr]:"ENVMAP_TYPE_CUBE_UV"};function hg(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":cg[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const ug={[Qn]:"ENVMAP_MODE_REFRACTION"};function fg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ug[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dg={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function pg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dg[s.combine]||"ENVMAP_BLENDING_NONE"}function mg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gg(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=lg(t),c=hg(t),h=fg(t),f=pg(t),u=mg(t),d=j0(t),g=eg(r),M=n.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?J0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),Q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Lo(a),a=bc(a,t),a=wc(a,t),o=Lo(o),o=bc(o,t),o=wc(o,t),a=Ec(a),o=Ec(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=_+m+a,b=_+p+o,w=Mc(n,n.VERTEX_SHADER,T),S=Mc(n,n.FRAGMENT_SHADER,b);n.attachShader(M,w),n.attachShader(M,S),t.index0AttributeName!==void 0?n.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(M,0,"position"),n.linkProgram(M);function A(P){if(s.debug.checkShaderErrors){const F=n.getProgramInfoLog(M)||"",U=n.getShaderInfoLog(w)||"",L=n.getShaderInfoLog(S)||"",B=F.trim(),Z=U.trim(),k=L.trim();let K=!0,W=!0;if(n.getProgramParameter(M,n.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,M,w,S);else{const J=yc(n,w,"vertex"),ee=yc(n,S,"fragment");ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(M,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+J+`
`+ee)}else B!==""?Fe("WebGLProgram: Program Info Log:",B):(Z===""||k==="")&&(W=!1);W&&(P.diagnostics={runnable:K,programLog:B,vertexShader:{log:Z,prefix:m},fragmentShader:{log:k,prefix:p}})}n.deleteShader(w),n.deleteShader(S),x=new _r(n,M),E=tg(n,M)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(M,q0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X0++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=S,this}let vg=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new _g(e),t.set(e,i)),i}}class _g{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}}function Mg(s){return s===xn||s===br||s===wr}function Sg(s,e,t,i,n,r){const a=new mh,o=new xg,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer;let u=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,C,P,F,U){const L=P.fog,B=F.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||Z,k),W=K&&K.mapping===zr?K.image.height:null,J=d[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ye=ee!==void 0?ee.length:0;let _e=0;B.morphAttributes.position!==void 0&&(_e=1),B.morphAttributes.normal!==void 0&&(_e=2),B.morphAttributes.color!==void 0&&(_e=3);let tt,Ve,ze,Y;if(J){const vt=Mi[J];tt=vt.vertexShader,Ve=vt.fragmentShader}else{tt=x.vertexShader,Ve=x.fragmentShader;const vt=o.getVertexShaderStage(x),ct=o.getFragmentShaderStage(x);o.update(x,vt,ct),ze=vt.id,Y=ct.id}const j=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,Ue=!!x.map,lt=!!x.matcap,Oe=!!K,He=!!x.aoMap,at=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,ft=!!x.displacementMap,Pe=!!x.emissiveMap,Le=!!x.metalnessMap,nt=!!x.roughnessMap,D=x.anisotropy>0,gt=x.clearcoat>0,Je=x.dispersion>0,R=x.retroreflectivity>0,v=x.iridescence>0,O=x.sheen>0,V=x.transmission>0,$=D&&!!x.anisotropyMap,re=gt&&!!x.clearcoatMap,ae=gt&&!!x.clearcoatNormalMap,Q=gt&&!!x.clearcoatRoughnessMap,ie=v&&!!x.iridescenceMap,oe=v&&!!x.iridescenceThicknessMap,Ae=O&&!!x.sheenColorMap,ue=O&&!!x.sheenRoughnessMap,le=!!x.specularMap,Re=!!x.specularColorMap,Ne=!!x.specularIntensityMap,Ge=V&&!!x.transmissionMap,N=V&&!!x.thicknessMap,ce=!!x.gradientMap,te=!!x.alphaMap,he=x.alphaTest>0,xe=!!x.alphaHash,se=!!x.extensions;let Ce=Ti;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=s.toneMapping);const Ee={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:Ve,defines:x.defines,customVertexShaderID:ze,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:lt,envMap:Oe,envMapMode:Oe&&K.mapping,envMapCubeUVHeight:W,aoMap:He,lightMap:at,bumpMap:ke,normalMap:Xe,displacementMap:ft,emissiveMap:Pe,normalMapObjectSpace:Xe&&x.normalMapType===Yu,normalMapTangentSpace:Xe&&x.normalMapType===Ro,packedNormalMap:Xe&&x.normalMapType===Ro&&Mg(x.normalMap.format),metalnessMap:Le,roughnessMap:nt,anisotropy:D,anisotropyMap:$,clearcoat:gt,clearcoatMap:re,clearcoatNormalMap:ae,clearcoatRoughnessMap:Q,dispersion:Je,retroreflection:R,iridescence:v,iridescenceMap:ie,iridescenceThicknessMap:oe,sheen:O,sheenColorMap:Ae,sheenRoughnessMap:ue,specularMap:le,specularColorMap:Re,specularIntensityMap:Ne,transmission:V,transmissionMap:Ge,thicknessMap:N,gradientMap:ce,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:he,alphaHash:xe,combine:x.combine,mapUv:Ue&&g(x.map.channel),aoMapUv:He&&g(x.aoMap.channel),lightMapUv:at&&g(x.lightMap.channel),bumpMapUv:ke&&g(x.bumpMap.channel),normalMapUv:Xe&&g(x.normalMap.channel),displacementMapUv:ft&&g(x.displacementMap.channel),emissiveMapUv:Pe&&g(x.emissiveMap.channel),metalnessMapUv:Le&&g(x.metalnessMap.channel),roughnessMapUv:nt&&g(x.roughnessMap.channel),anisotropyMapUv:$&&g(x.anisotropyMap.channel),clearcoatMapUv:re&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(x.sheenRoughnessMap.channel),specularMapUv:le&&g(x.specularMap.channel),specularColorMapUv:Re&&g(x.specularColorMap.channel),specularIntensityMapUv:Ne&&g(x.specularIntensityMap.channel),transmissionMapUv:Ge&&g(x.transmissionMap.channel),thicknessMapUv:N&&g(x.thicknessMap.channel),alphaMapUv:te&&g(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xe||D),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Ue||te),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:_e,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hi,flipSided:x.side===qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function m(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)E.push(C),E.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(E,x),_(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function T(x){const E=d[x.type];let C;if(E){const P=Mi[E];C=As.clone(P.uniforms)}else C=x.uniforms;return C}function b(x,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new gg(s,E,x,n),c.push(C),h.set(E,C)),C}function w(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function A(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:T,acquireProgram:b,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:A}}function yg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function bg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ac(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rc(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,M,m,p){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},s[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=a(u),_.groupOrder=M,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function l(u,d,g,M,m,p,_){_.reversedDepth===!0&&(m=-m);const T=o(u,d,g,M,m,p);g.transmission>0?i.push(T):g.transparent===!0?n.push(T):t.push(T)}function c(u,d,g,M,m,p){const _=o(u,d,g,M,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?n.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||bg),i.length>1&&i.sort(d||Ac),n.length>1&&n.sort(d||Ac)}function f(){for(let u=e,d=s.length;u<d;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function wg(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Rc,s.set(i,[a])):n>=r.length?(a=new Rc,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Eg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Tg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ag=0;function Rg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Cg(s){const e=new Eg,t=Tg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const n=new z,r=new et,a=new et;function o(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,_=0,T=0,b=0,w=0,S=0,A=0,x=0,E=0,C=0;c.sort(Rg);for(let F=0,U=c.length;F<U;F++){const L=c[F],B=L.color,Z=L.intensity,k=L.distance;let K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xn?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*Z,f+=B.g*Z,u+=B.b*Z;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],Z);C++}else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=K;const ye=J.getViewportCount();for(let _e=0;_e<ye;_e++)i.sunShadowMatrix[M+_e]=J.getMatrix(_e),i.sunShadowCascade[M+_e]=J._cascadeData[_e];M+=ye,g++}i.sun[d]=W,d++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=W,m++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(B).multiplyScalar(Z),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,J.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[_]=J.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=K,A++}_++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(B).multiplyScalar(Z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=W,T++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=W,p++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(Z),W.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[b]=W,b++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==T||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==A||P.numSpotMaps!==x||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=_,P.rectAreaLength=T,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=A,P.numSpotMaps=x,P.numLightProbes=C,i.version=Ag++)}function l(c,h){let f=0,u=0,d=0,g=0,M=0,m=0;const p=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){const b=c[_];if(b.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),f++}else if(b.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),u++}else if(b.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),g++}else if(b.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Cc(s){const e=new Cg(s),t=[],i=[],n=[];function r(u){f.camera=u,t.length=0,i.length=0,n.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function l(u){n.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Pg(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new Cc(s),e.set(n,[o])):r>=a.length?(o=new Cc(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ig=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ug=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Pc=new et,ps=new z,Ra=new z;function Ng(s,e,t){let i=new sl;const n=new De,r=new De,a=new st,o=new zf,l=new Hf,c={},h=t.maxTextureSize,f={[gn]:qt,[qt]:gn,[hi]:hi},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new ri;g.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Bt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let p=this.type;this.render=function(S,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Tu&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);const E=s.getRenderTarget(),C=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==this.type;U&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){const Z=S[L],k=Z.shadow;if(k===void 0){Fe("WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);const K=k.getFrameExtents();n.multiply(K),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,k.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gs){if(Z.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Rt(n.x,n.y,{format:xn,type:It,minFilter:At,magFilter:At,generateMipmaps:!1}),k.map.texture.name=Z.name+".shadowMap",k.map.depthTexture=new Ts(n.x,n.y,Qt),k.map.depthTexture.name=Z.name+".shadowMapDepth",k.map.depthTexture.format=zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt}else Z.isPointLight?(k.map=new Ah(n.x),k.map.depthTexture=new Nf(n.x,Ai)):(k.map=new Rt(n.x,n.y),k.map.depthTexture=new Ts(n.x,n.y,Ai)),k.map.depthTexture.name=Z.name+".shadowMap",k.map.depthTexture.format=zi,this.type===pr?(k.map.depthTexture.compareFunction=W?jo:Qo,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Z.isPointLight!==!0&&k.updateMatrices(Z,x);for(let ee=0;ee<J;ee++){const ye=k.getCamera(ee);if(Z.isPointLight){const _e=k.camera,tt=k.matrix,Ve=Z.distance||_e.far;Ve!==_e.far&&(_e.far=Ve,_e.updateProjectionMatrix()),ps.setFromMatrixPosition(Z.matrixWorld),_e.position.copy(ps),Ra.copy(_e.position),Ra.add(Ig[ee]),_e.up.copy(Ug[ee]),_e.lookAt(Ra),_e.updateMatrixWorld(),tt.makeTranslation(-ps.x,-ps.y,-ps.z),Pc.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Pc,_e.coordinateSystem,_e.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(k.map),s.clear());const _e=k.getViewport(ee);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),F.viewport(a)}i=k.getFrustum(ee),b(A,x,ye,Z,this.type)}k.isPointLightShadow!==!0&&this.type===gs&&_(k,x),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,C,P)};function _(S,A){const x=e.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rt(n.x,n.y,{format:xn,type:It}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,x,u,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,x,d,M,null)}function T(S,A,x,E){let C=null;const P=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=x.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=C.uuid,U=A.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let B=L[U];B===void 0&&(B=C.clone(),L[U]=B,A.addEventListener("dispose",w)),C=B}if(C.visible=A.visible,C.wireframe=A.wireframe,E===gs?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:f[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=s.properties.get(C);F.light=x}return C}function b(S,A,x,E,C){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===gs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const U=e.update(S),L=S.material;if(Array.isArray(L)){const B=U.groups;for(let Z=0,k=B.length;Z<k;Z++){const K=B[Z],W=L[K.materialIndex];if(W&&W.visible){const J=T(S,W,E,C);S.onBeforeShadow(s,S,A,x,U,J,K),s.renderBufferDirect(x,null,U,J,S,K),S.onAfterShadow(s,S,A,x,U,J,K)}}}else if(L.visible){const B=T(S,L,E,C);S.onBeforeShadow(s,S,A,x,U,B,null),s.renderBufferDirect(x,null,U,B,S,null),S.onAfterShadow(s,S,A,x,U,B,null)}}const F=S.children;for(let U=0,L=F.length;U<L;U++)b(F[U],A,x,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(const x in c){const E=c[x],C=S.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function Fg(s,e){function t(){let N=!1;const ce=new st;let te=null;const he=new st(0,0,0,0);return{setMask:function(xe){te!==xe&&!N&&(s.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){N=xe},setClear:function(xe,se,Ce,Ee,vt){vt===!0&&(xe*=Ee,se*=Ee,Ce*=Ee),ce.set(xe,se,Ce,Ee),he.equals(ce)===!1&&(s.clearColor(xe,se,Ce,Ee),he.copy(ce))},reset:function(){N=!1,te=null,he.set(-1,0,0,0)}}}function i(){let N=!1,ce=!1,te=null,he=null,xe=null;return{setReversed:function(se){if(ce!==se){const Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ce=se;const Ee=xe;xe=null,this.setClear(Ee)}},getReversed:function(){return ce},setTest:function(se){se?j(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(se){te!==se&&!N&&(s.depthMask(se),te=se)},setFunc:function(se){if(ce&&(se=rf[se]),he!==se){switch(se){case Ga:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case Ss:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Xa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=se}},setLocked:function(se){N=se},setClear:function(se){xe!==se&&(xe=se,ce&&(se=1-se),s.clearDepth(se))},reset:function(){N=!1,te=null,he=null,xe=null,ce=!1}}}function n(){let N=!1,ce=null,te=null,he=null,xe=null,se=null,Ce=null,Ee=null,vt=null;return{setTest:function(ct){N||(ct?j(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(ct){ce!==ct&&!N&&(s.stencilMask(ct),ce=ct)},setFunc:function(ct,ai,pi){(te!==ct||he!==ai||xe!==pi)&&(s.stencilFunc(ct,ai,pi),te=ct,he=ai,xe=pi)},setOp:function(ct,ai,pi){(se!==ct||Ce!==ai||Ee!==pi)&&(s.stencilOp(ct,ai,pi),se=ct,Ce=ai,Ee=pi)},setLocked:function(ct){N=ct},setClear:function(ct){vt!==ct&&(s.clearStencil(ct),vt=ct)},reset:function(){N=!1,ce=null,te=null,he=null,xe=null,se=null,Ce=null,Ee=null,vt=null}}}const r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},f={},u={},d=new WeakMap,g=[],M=null,m=!1,p=null,_=null,T=null,b=null,w=null,S=null,A=null,x=new We(0,0,0),E=0,C=!1,P=null,F=null,U=null,L=null,B=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let J=null,ee={};const ye=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),tt=new st().fromArray(ye),Ve=new st().fromArray(_e);function ze(N,ce,te,he){const xe=new Uint8Array(4),se=s.createTexture();s.bindTexture(N,se),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<te;Ce++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(ce+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return se}const Y={};Y[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(Ss),ke(!1),Xe(Rl),j(s.CULL_FACE),He(ei);function j(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function ge(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ie(N,ce){return u[N]!==ce?(s.bindFramebuffer(N,ce),u[N]=ce,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function pe(N,ce){let te=g,he=!1;if(N){te=d.get(ce),te===void 0&&(te=[],d.set(ce,te));const xe=N.textures;if(te.length!==xe.length||te[0]!==s.COLOR_ATTACHMENT0){for(let se=0,Ce=xe.length;se<Ce;se++)te[se]=s.COLOR_ATTACHMENT0+se;te.length=xe.length,he=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,he=!0);he&&s.drawBuffers(te)}function Ue(N){return M!==N?(s.useProgram(N),M=N,!0):!1}const lt={[Gn]:s.FUNC_ADD,[Au]:s.FUNC_SUBTRACT,[Ru]:s.FUNC_REVERSE_SUBTRACT};lt[Cu]=s.MIN,lt[Pu]=s.MAX;const Oe={[th]:s.ZERO,[Ha]:s.ONE,[Lu]:s.SRC_COLOR,[ih]:s.SRC_ALPHA,[Ou]:s.SRC_ALPHA_SATURATE,[Nu]:s.DST_COLOR,[Iu]:s.DST_ALPHA,[Du]:s.ONE_MINUS_SRC_COLOR,[ko]:s.ONE_MINUS_SRC_ALPHA,[Fu]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[Bu]:s.CONSTANT_COLOR,[ku]:s.ONE_MINUS_CONSTANT_COLOR,[zu]:s.CONSTANT_ALPHA,[Hu]:s.ONE_MINUS_CONSTANT_ALPHA};function He(N,ce,te,he,xe,se,Ce,Ee,vt,ct){if(N===ei){m===!0&&(ge(s.BLEND),m=!1);return}if(m===!1&&(j(s.BLEND),m=!0),N!==eh){if(N!==p||ct!==C){if((_!==Gn||w!==Gn)&&(s.blendEquation(s.FUNC_ADD),_=Gn,w=Gn),ct)switch(N){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case za:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ot("WebGLState: Invalid blending: ",N);break}else switch(N){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case za:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",N);break}T=null,b=null,S=null,A=null,x.set(0,0,0),E=0,p=N,C=ct}return}xe=xe||ce,se=se||te,Ce=Ce||he,(ce!==_||xe!==w)&&(s.blendEquationSeparate(lt[ce],lt[xe]),_=ce,w=xe),(te!==T||he!==b||se!==S||Ce!==A)&&(s.blendFuncSeparate(Oe[te],Oe[he],Oe[se],Oe[Ce]),T=te,b=he,S=se,A=Ce),(Ee.equals(x)===!1||vt!==E)&&(s.blendColor(Ee.r,Ee.g,Ee.b,vt),x.copy(Ee),E=vt),p=N,C=!1}function at(N,ce){N.side===hi?ge(s.CULL_FACE):j(s.CULL_FACE);let te=N.side===qt;ce&&(te=!te),ke(te),N.blending===xs&&N.transparent===!1?He(ei):He(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){P!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),P=N)}function Xe(N){N!==wu?(j(s.CULL_FACE),N!==F&&(N===Rl?s.cullFace(s.BACK):N===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),F=N}function ft(N){N!==U&&(k&&s.lineWidth(N),U=N)}function Pe(N,ce,te){N?(j(s.POLYGON_OFFSET_FILL),(L!==ce||B!==te)&&(L=ce,B=te,a.getReversed()&&(ce=-ce),s.polygonOffset(ce,te))):ge(s.POLYGON_OFFSET_FILL)}function Le(N){N?j(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function nt(N){N===void 0&&(N=s.TEXTURE0+Z-1),J!==N&&(s.activeTexture(N),J=N)}function D(N,ce,te){te===void 0&&(J===null?te=s.TEXTURE0+Z-1:te=J);let he=ee[te];he===void 0&&(he={type:void 0,texture:void 0},ee[te]=he),(he.type!==N||he.texture!==ce)&&(J!==te&&(s.activeTexture(te),J=te),s.bindTexture(N,ce||Y[N]),he.type=N,he.texture=ce)}function gt(){const N=ee[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Je(){try{s.compressedTexImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function v(){try{s.texSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function O(){try{s.texSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function $(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function re(){try{s.texStorage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function ae(){try{s.texStorage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function Q(){try{s.texImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function ie(){try{s.texImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function oe(N){return f[N]!==void 0?f[N]:s.getParameter(N)}function Ae(N,ce){f[N]!==ce&&(s.pixelStorei(N,ce),f[N]=ce)}function ue(N){tt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function le(N){Ve.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Ve.copy(N))}function Re(N,ce){let te=c.get(ce);te===void 0&&(te=new WeakMap,c.set(ce,te));let he=te.get(N);he===void 0&&(he=s.getUniformBlockIndex(ce,N.name),te.set(N,he))}function Ne(N,ce){const he=c.get(ce).get(N);l.get(ce)!==he&&(s.uniformBlockBinding(ce,he,N.__bindingPointIndex),l.set(ce,he))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,ee={},u={},d=new WeakMap,g=[],M=null,m=!1,p=null,_=null,T=null,b=null,w=null,S=null,A=null,x=new We(0,0,0),E=0,C=!1,P=null,F=null,U=null,L=null,B=null,tt.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ge,bindFramebuffer:Ie,drawBuffers:pe,useProgram:Ue,setBlending:He,setMaterial:at,setFlipSided:ke,setCullFace:Xe,setLineWidth:ft,setPolygonOffset:Pe,setScissorTest:Le,activeTexture:nt,bindTexture:D,unbindTexture:gt,compressedTexImage2D:Je,compressedTexImage3D:R,texImage2D:Q,texImage3D:ie,pixelStorei:Ae,getParameter:oe,updateUBOMapping:Re,uniformBlockBinding:Ne,texStorage2D:re,texStorage3D:ae,texSubImage2D:v,texSubImage3D:O,compressedTexSubImage2D:V,compressedTexSubImage3D:$,scissor:ue,viewport:le,reset:Ge}}function Og(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,f=new Set;let u;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,v){return g?new OffscreenCanvas(R,v):Ar("canvas")}function m(R,v,O){let V=1;const $=Je(R);if(($.width>O||$.height>O)&&(V=O/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const re=Math.floor(V*$.width),ae=Math.floor(V*$.height);u===void 0&&(u=M(re,ae));const Q=v?M(re,ae):u;return Q.width=re,Q.height=ae,Q.getContext("2d").drawImage(R,0,0,re,ae),Fe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+re+"x"+ae+")."),Q}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function p(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,v,O,V,$,re=!1){if(R!==null){if(s[R]!==void 0)return s[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae;V&&(ae=e.get("EXT_texture_norm16"),ae||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===s.RED&&(O===s.FLOAT&&(Q=s.R32F),O===s.HALF_FLOAT&&(Q=s.R16F),O===s.UNSIGNED_BYTE&&(Q=s.R8),O===s.UNSIGNED_SHORT&&ae&&(Q=ae.R16_EXT),O===s.SHORT&&ae&&(Q=ae.R16_SNORM_EXT)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.R8UI),O===s.UNSIGNED_SHORT&&(Q=s.R16UI),O===s.UNSIGNED_INT&&(Q=s.R32UI),O===s.BYTE&&(Q=s.R8I),O===s.SHORT&&(Q=s.R16I),O===s.INT&&(Q=s.R32I)),v===s.RG&&(O===s.FLOAT&&(Q=s.RG32F),O===s.HALF_FLOAT&&(Q=s.RG16F),O===s.UNSIGNED_BYTE&&(Q=s.RG8),O===s.UNSIGNED_SHORT&&ae&&(Q=ae.RG16_EXT),O===s.SHORT&&ae&&(Q=ae.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RG8UI),O===s.UNSIGNED_SHORT&&(Q=s.RG16UI),O===s.UNSIGNED_INT&&(Q=s.RG32UI),O===s.BYTE&&(Q=s.RG8I),O===s.SHORT&&(Q=s.RG16I),O===s.INT&&(Q=s.RG32I)),v===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),O===s.UNSIGNED_INT&&(Q=s.RGB32UI),O===s.BYTE&&(Q=s.RGB8I),O===s.SHORT&&(Q=s.RGB16I),O===s.INT&&(Q=s.RGB32I)),v===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),O===s.UNSIGNED_INT&&(Q=s.RGBA32UI),O===s.BYTE&&(Q=s.RGBA8I),O===s.SHORT&&(Q=s.RGBA16I),O===s.INT&&(Q=s.RGBA32I)),v===s.RGB&&(O===s.UNSIGNED_SHORT&&ae&&(Q=ae.RGB16_EXT),O===s.SHORT&&ae&&(Q=ae.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),v===s.RGBA){const ie=re?Tr:je.getTransfer($);O===s.FLOAT&&(Q=s.RGBA32F),O===s.HALF_FLOAT&&(Q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Q=ie===ut?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ae&&(Q=ae.RGBA16_EXT),O===s.SHORT&&ae&&(Q=ae.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(R,v){let O;return R?v===null||v===Ai||v===ws?O=s.DEPTH24_STENCIL8:v===Qt?O=s.DEPTH32F_STENCIL8:v===bs&&(O=s.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===ws?O=s.DEPTH_COMPONENT24:v===Qt?O=s.DEPTH_COMPONENT32F:v===bs&&(O=s.DEPTH_COMPONENT16),O}function S(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==At?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function A(R){const v=R.target;v.removeEventListener("dispose",A),E(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function x(R){const v=R.target;v.removeEventListener("dispose",x),P(v)}function E(R){const v=i.get(R);if(v.__webglInit===void 0)return;const O=R.source,V=d.get(O);if(V){const $=V[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(R),Object.keys(V).length===0&&d.delete(O)}i.remove(R)}function C(R){const v=i.get(R);s.deleteTexture(v.__webglTexture);const O=R.source,V=d.get(O);delete V[v.__cacheKey],a.memory.textures--}function P(R){const v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let $=0;$<v.__webglFramebuffer[V].length;$++)s.deleteFramebuffer(v.__webglFramebuffer[V][$]);else s.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)s.deleteFramebuffer(v.__webglFramebuffer[V]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=R.textures;for(let V=0,$=O.length;V<$;V++){const re=i.get(O[V]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),a.memory.textures--),i.remove(O[V])}i.remove(R)}let F=0;function U(){F=0}function L(){return F}function B(R){F=R}function Z(){const R=F;return R>=n.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),F+=1,R}function k(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function K(R,v){const O=i.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const V=R.image;if(V===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(O,R,v);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function W(R,v){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){ge(O,R,v);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function J(R,v){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){ge(O,R,v);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function ee(R,v){const O=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&O.__version!==R.version){Ie(O,R,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}const ye={[$a]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[Za]:s.MIRRORED_REPEAT},_e={[Tt]:s.NEAREST,[qu]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[At]:s.LINEAR,[Zr]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},tt={[$u]:s.NEVER,[ef]:s.ALWAYS,[Zu]:s.LESS,[Qo]:s.LEQUAL,[Ju]:s.EQUAL,[jo]:s.GEQUAL,[Qu]:s.GREATER,[ju]:s.NOTEQUAL};function Ve(R,v){if(v.type===Qt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===At||v.magFilter===Zr||v.magFilter===zs||v.magFilter===tn||v.minFilter===At||v.minFilter===Zr||v.minFilter===zs||v.minFilter===tn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ye[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ye[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ye[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[v.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,tt[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==zs&&v.minFilter!==tn||v.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ze(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",A));const V=v.source;let $=d.get(V);$===void 0&&($={},d.set(V,$));const re=k(v);if(re!==R.__cacheKey){$[re]===void 0&&($[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[re].usedTimes++;const ae=$[R.__cacheKey];ae!==void 0&&($[R.__cacheKey].usedTimes--,ae.usedTimes===0&&C(v)),R.__cacheKey=re,R.__webglTexture=$[re].texture}return O}function Y(R,v,O){return Math.floor(Math.floor(R/O)/v)}function j(R,v,O,V){const re=R.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,O,V,v.data);else{re.sort((Ae,ue)=>Ae.start-ue.start);let ae=0;for(let Ae=1;Ae<re.length;Ae++){const ue=re[ae],le=re[Ae],Re=ue.start+ue.count,Ne=Y(le.start,v.width,4),Ge=Y(ue.start,v.width,4);le.start<=Re+1&&Ne===Ge&&Y(le.start+le.count-1,v.width,4)===Ne?ue.count=Math.max(ue.count,le.start+le.count-ue.start):(++ae,re[ae]=le)}re.length=ae+1;const Q=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),oe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Ae=0,ue=re.length;Ae<ue;Ae++){const le=re[Ae],Re=Math.floor(le.start/4),Ne=Math.ceil(le.count/4),Ge=Re%v.width,N=Math.floor(Re/v.width),ce=Ne,te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,N),t.texSubImage2D(s.TEXTURE_2D,0,Ge,N,ce,te,O,V,v.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,oe)}}function ge(R,v,O){let V=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=s.TEXTURE_3D);const $=ze(R,v),re=v.source;t.bindTexture(V,R.__webglTexture,s.TEXTURE0+O);const ae=i.get(re);if(re.version!==ae.__version||$===!0){if(t.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const te=je.getPrimaries(je.workingColorSpace),he=v.colorSpace===ji?null:je.getPrimaries(v.colorSpace),xe=v.colorSpace===ji||te===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=m(v.image,!1,n.maxTextureSize);ie=gt(v,ie);const oe=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type);let ue=b(v.internalFormat,oe,Ae,v.normalized,v.colorSpace,v.isVideoTexture);Ve(V,v);let le;const Re=v.mipmaps,Ne=v.isVideoTexture!==!0,Ge=ae.__version===void 0||$===!0,N=re.dataReady,ce=S(v,ie);if(v.isDepthTexture)ue=w(v.format===mn,v.type),Ge&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,ue,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,ue,ie.width,ie.height,0,oe,Ae,null));else if(v.isDataTexture)if(Re.length>0){Ne&&Ge&&t.texStorage2D(s.TEXTURE_2D,ce,ue,Re[0].width,Re[0].height);for(let te=0,he=Re.length;te<he;te++)le=Re[te],Ne?N&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,le.width,le.height,oe,Ae,le.data):t.texImage2D(s.TEXTURE_2D,te,ue,le.width,le.height,0,oe,Ae,le.data);v.generateMipmaps=!1}else Ne?(Ge&&t.texStorage2D(s.TEXTURE_2D,ce,ue,ie.width,ie.height),N&&j(v,ie,oe,Ae)):t.texImage2D(s.TEXTURE_2D,0,ue,ie.width,ie.height,0,oe,Ae,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ne&&Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,ue,Re[0].width,Re[0].height,ie.depth);for(let te=0,he=Re.length;te<he;te++)if(le=Re[te],v.format!==jt)if(oe!==null)if(Ne){if(N)if(v.layerUpdates.size>0){const xe=lc(le.width,le.height,v.format,v.type);for(const se of v.layerUpdates){const Ce=le.data.subarray(se*xe/le.data.BYTES_PER_ELEMENT,(se+1)*xe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,se,le.width,le.height,1,oe,Ce)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,ie.depth,oe,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,ue,le.width,le.height,ie.depth,0,le.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,ie.depth,oe,Ae,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,ue,le.width,le.height,ie.depth,0,oe,Ae,le.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ne&&Ge&&t.texStorage2D(s.TEXTURE_2D,ce,ue,Re[0].width,Re[0].height);for(let te=0,he=Re.length;te<he;te++)le=Re[te],v.format!==jt?oe!==null?Ne?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,le.width,le.height,oe,le.data):t.compressedTexImage2D(s.TEXTURE_2D,te,ue,le.width,le.height,0,le.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?N&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,le.width,le.height,oe,Ae,le.data):t.texImage2D(s.TEXTURE_2D,te,ue,le.width,le.height,0,oe,Ae,le.data)}else if(v.isDataArrayTexture)if(Ne){if(Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,ue,ie.width,ie.height,ie.depth),N)if(v.layerUpdates.size>0){const te=lc(ie.width,ie.height,v.format,v.type);for(const he of v.layerUpdates){const xe=ie.data.subarray(he*te/ie.data.BYTES_PER_ELEMENT,(he+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ie.width,ie.height,1,oe,Ae,xe)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,oe,Ae,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,ie.width,ie.height,ie.depth,0,oe,Ae,ie.data);else if(v.isData3DTexture)Ne?(Ge&&t.texStorage3D(s.TEXTURE_3D,ce,ue,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,oe,Ae,ie.data)):t.texImage3D(s.TEXTURE_3D,0,ue,ie.width,ie.height,ie.depth,0,oe,Ae,ie.data);else if(v.isFramebufferTexture){if(Ge)if(Ne)t.texStorage2D(s.TEXTURE_2D,ce,ue,ie.width,ie.height);else{let te=ie.width,he=ie.height;for(let xe=0;xe<ce;xe++)t.texImage2D(s.TEXTURE_2D,xe,ue,te,he,0,oe,Ae,null),te>>=1,he>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){const te=s.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ie.parentNode!==te){te.appendChild(ie),f.add(v),te.onpaint=he=>{const xe=he.changedElements;for(const se of f)xe.includes(se.image)&&(se.needsUpdate=!0)},te.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{const xe=s.RGBA,se=s.RGBA,Ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,xe,se,Ce,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ne&&Ge){const te=Je(Re[0]);t.texStorage2D(s.TEXTURE_2D,ce,ue,te.width,te.height)}for(let te=0,he=Re.length;te<he;te++)le=Re[te],Ne?N&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,oe,Ae,le):t.texImage2D(s.TEXTURE_2D,te,ue,oe,Ae,le);v.generateMipmaps=!1}else if(Ne){if(Ge){const te=Je(ie);t.texStorage2D(s.TEXTURE_2D,ce,ue,te.width,te.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe,Ae,ie)}else t.texImage2D(s.TEXTURE_2D,0,ue,oe,Ae,ie);p(v)&&_(V),ae.__version=re.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ie(R,v,O){if(v.image.length!==6)return;const V=ze(R,v),$=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);const re=i.get($);if($.version!==re.__version||V===!0){t.activeTexture(s.TEXTURE0+O);const ae=je.getPrimaries(je.workingColorSpace),Q=v.colorSpace===ji?null:je.getPrimaries(v.colorSpace),ie=v.colorSpace===ji||ae===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const oe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ae=v.image[0]&&v.image[0].isDataTexture,ue=[];for(let se=0;se<6;se++)!oe&&!Ae?ue[se]=m(v.image[se],!0,n.maxCubemapSize):ue[se]=Ae?v.image[se].image:v.image[se],ue[se]=gt(v,ue[se]);const le=ue[0],Re=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type),Ge=b(v.internalFormat,Re,Ne,v.normalized,v.colorSpace),N=v.isVideoTexture!==!0,ce=re.__version===void 0||V===!0,te=$.dataReady;let he=S(v,le);Ve(s.TEXTURE_CUBE_MAP,v);let xe;if(oe){N&&ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ge,le.width,le.height);for(let se=0;se<6;se++){xe=ue[se].mipmaps;for(let Ce=0;Ce<xe.length;Ce++){const Ee=xe[Ce];v.format!==jt?Re!==null?N?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,Ee.width,Ee.height,Re,Ee.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ge,Ee.width,Ee.height,0,Ee.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,Ee.width,Ee.height,Re,Ne,Ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ge,Ee.width,Ee.height,0,Re,Ne,Ee.data)}}}else{if(xe=v.mipmaps,N&&ce){xe.length>0&&he++;const se=Je(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ge,se.width,se.height)}for(let se=0;se<6;se++)if(Ae){N?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ue[se].width,ue[se].height,Re,Ne,ue[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,ue[se].width,ue[se].height,0,Re,Ne,ue[se].data);for(let Ce=0;Ce<xe.length;Ce++){const vt=xe[Ce].image[se].image;N?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,vt.width,vt.height,Re,Ne,vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ge,vt.width,vt.height,0,Re,Ne,vt.data)}}else{N?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re,Ne,ue[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,Re,Ne,ue[se]);for(let Ce=0;Ce<xe.length;Ce++){const Ee=xe[Ce];N?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,Re,Ne,Ee.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ge,Re,Ne,Ee.image[se])}}}p(v)&&_(s.TEXTURE_CUBE_MAP),re.__version=$.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function pe(R,v,O,V,$,re){const ae=r.convert(O.format,O.colorSpace),Q=r.convert(O.type),ie=b(O.internalFormat,ae,Q,O.normalized,O.colorSpace),oe=i.get(v),Ae=i.get(O);if(Ae.__renderTarget=v,!oe.__hasExternalTextures){const ue=Math.max(1,v.width>>re),le=Math.max(1,v.height>>re);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,re,ie,ue,le,v.depth,0,ae,Q,null):t.texImage2D($,re,ie,ue,le,0,ae,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),nt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,$,Ae.__webglTexture,0,Le(v)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,V,$,Ae.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(R,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer){const V=v.depthTexture,$=V&&V.isDepthTexture?V.type:null,re=w(v.stencilBuffer,$),ae=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(v),re,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(v),re,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,re,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,R)}else{const V=v.textures;for(let $=0;$<V.length;$++){const re=V[$],ae=r.convert(re.format,re.colorSpace),Q=r.convert(re.type),ie=b(re.internalFormat,ae,Q,re.normalized,re.colorSpace);nt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(v),ie,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(v),ie,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ie,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(R,v,O){const V=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(v.depthTexture);if($.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V){if($.__webglInit===void 0&&($.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),$.__webglTexture===void 0){$.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,v.depthTexture);const oe=r.convert(v.depthTexture.format),Ae=r.convert(v.depthTexture.type);let ue;v.depthTexture.format===zi?ue=s.DEPTH_COMPONENT24:v.depthTexture.format===mn&&(ue=s.DEPTH24_STENCIL8);for(let le=0;le<6;le++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ue,v.width,v.height,0,oe,Ae,null)}}else K(v.depthTexture,0);const re=$.__webglTexture,ae=Le(v),Q=V?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ie=v.depthTexture.format===mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===zi)nt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,Q,re,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,ie,Q,re,0);else if(v.depthTexture.format===mn)nt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,Q,re,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,ie,Q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(R){const v=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const V=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=V}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let V=0;V<6;V++)lt(v.__webglFramebuffer[V],R,V);else{const V=R.texture.mipmaps;V&&V.length>0?lt(v.__webglFramebuffer[0],R,0):lt(v.__webglFramebuffer,R,0)}else if(O){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=s.createRenderbuffer(),Ue(v.__webglDepthbuffer[V],R,!1);else{const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[V];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,re)}}else{const V=R.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ue(v.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(R,v,O){const V=i.get(R);v!==void 0&&pe(V.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Oe(R)}function at(R){const v=R.texture,O=i.get(R),V=i.get(v);R.addEventListener("dispose",x);const $=R.textures,re=R.isWebGLCubeRenderTarget===!0,ae=$.length>1;if(ae||(V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture()),V.__version=v.version,a.memory.textures++),re){O.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[Q]=[];for(let ie=0;ie<v.mipmaps.length;ie++)O.__webglFramebuffer[Q][ie]=s.createFramebuffer()}else O.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)O.__webglFramebuffer[Q]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ae)for(let Q=0,ie=$.length;Q<ie;Q++){const oe=i.get($[Q]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&nt(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){const ie=$[Q];O.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[Q]);const oe=r.convert(ie.format,ie.colorSpace),Ae=r.convert(ie.type),ue=b(ie.internalFormat,oe,Ae,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),le=Le(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,O.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)pe(O.__webglFramebuffer[Q][ie],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else pe(O.__webglFramebuffer[Q],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(v)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let Q=0,ie=$.length;Q<ie;Q++){const oe=$[Q],Ae=i.get(oe);let ue=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ae.__webglTexture),Ve(ue,oe),pe(O.__webglFramebuffer,R,oe,s.COLOR_ATTACHMENT0+Q,ue,0),p(oe)&&_(ue)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,V.__webglTexture),Ve(Q,v),v.mipmaps&&v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)pe(O.__webglFramebuffer[ie],R,v,s.COLOR_ATTACHMENT0,Q,ie);else pe(O.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,Q,0);p(v)&&_(Q),t.unbindTexture()}R.depthBuffer&&Oe(R)}function ke(R){const v=R.textures;for(let O=0,V=v.length;O<V;O++){const $=v[O];if(p($)){const re=T(R),ae=i.get($).__webglTexture;t.bindTexture(re,ae),_(re),t.unbindTexture()}}}const Xe=[],ft=[];function Pe(R){if(R.samples>0){if(nt(R)===!1){const v=R.textures,O=R.width,V=R.height;let $=s.COLOR_BUFFER_BIT;const re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=i.get(R),Q=v.length>1;if(Q)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);const ie=R.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);const Ae=i.get(v[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,O,V,0,0,O,V,$,s.NEAREST),l===!0&&(Xe.length=0,ft.length=0,Xe.push(s.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(Xe.push(re),ft.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ft)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);const Ae=i.get(v[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const v=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Le(R){return Math.min(n.maxSamples,R.samples)}function nt(R){const v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(R){const v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function gt(R,v){const O=R.colorSpace,V=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Er&&O!==ji&&(je.getTransfer(O)===ut?(V!==jt||$!==Jt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",O)),v}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=ee,this.rebindTextures=He,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Bg(s,e){function t(i,n=ji){let r;const a=je.getTransfer(n);if(i===Jt)return s.UNSIGNED_BYTE;if(i===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return s.BYTE;if(i===ah)return s.SHORT;if(i===bs)return s.UNSIGNED_SHORT;if(i===qo)return s.INT;if(i===Ai)return s.UNSIGNED_INT;if(i===Qt)return s.FLOAT;if(i===It)return s.HALF_FLOAT;if(i===ch)return s.ALPHA;if(i===hh)return s.RGB;if(i===jt)return s.RGBA;if(i===zi)return s.DEPTH_COMPONENT;if(i===mn)return s.DEPTH_STENCIL;if(i===Ko)return s.RED;if(i===$o)return s.RED_INTEGER;if(i===xn)return s.RG;if(i===Zo)return s.RG_INTEGER;if(i===Jo)return s.RGBA_INTEGER;if(i===mr||i===gr||i===vr||i===xr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Qa||i===ja||i===eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===to||i===io||i===no||i===so||i===ro||i===br||i===ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===to||i===io)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===no)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===so)return r.COMPRESSED_R11_EAC;if(i===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(i===br)return r.COMPRESSED_RG11_EAC;if(i===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===Mo||i===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===po)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===go)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yo||i===bo||i===wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yo)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eo||i===To||i===wr||i===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bt({vertexShader:kg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends Sn{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const M=typeof XRWebGLBinding<"u",m=new Hg,p={},_=t.getContextAttributes();let T=null,b=null;const w=[],S=[],A=new De;let x=null,E=null;const C=new Zt;C.viewport=new st;const P=new Zt;P.viewport=new st;const F=[C,P],U=new Yf;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=w[Y];return j===void 0&&(j=new ra,w[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=w[Y];return j===void 0&&(j=new ra,w[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=w[Y];return j===void 0&&(j=new ra,w[Y]=j),j.getHandSpace()};function Z(Y){const j=S.indexOf(Y.inputSource);if(j===-1)return;const ge=w[j];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||a),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",K);for(let Y=0;Y<w.length;Y++){const j=S[Y];j!==null&&(S[Y]=null,w[Y].disconnect(j))}L=null,B=null,m.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(T),d=null,u=null,f=null,n=null,b=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),E!==null){const Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(n,t)),f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ie=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?mn:zi,Ie=_.stencil?ws:Ai);const Ue={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ue),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Rt(u.textureWidth,u.textureHeight,{format:jt,type:Jt,depthTexture:new Ts(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,t,ge),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rt(d.framebufferWidth,d.framebufferHeight,{format:jt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ze.setContext(n),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let j=0;j<Y.removed.length;j++){const ge=Y.removed[j],Ie=S.indexOf(ge);Ie>=0&&(S[Ie]=null,w[Ie].disconnect(ge))}for(let j=0;j<Y.added.length;j++){const ge=Y.added[j];let Ie=S.indexOf(ge);if(Ie===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=S.length){S.push(ge),Ie=Ue;break}else if(S[Ue]===null){S[Ue]=ge,Ie=Ue;break}if(Ie===-1)break}const pe=w[Ie];pe&&pe.connect(ge)}}const W=new z,J=new z;function ee(Y,j,ge){W.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(ge.matrixWorld);const Ie=W.distanceTo(J),pe=j.projectionMatrix.elements,Ue=ge.projectionMatrix.elements,lt=pe[14]/(pe[10]-1),Oe=pe[14]/(pe[10]+1),He=(pe[9]+1)/pe[5],at=(pe[9]-1)/pe[5],ke=(pe[8]-1)/pe[0],Xe=(Ue[8]+1)/Ue[0],ft=lt*ke,Pe=lt*Xe,Le=Ie/(-ke+Xe),nt=Le*-ke;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(nt),Y.translateZ(Le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),pe[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const D=lt+Le,gt=Oe+Le,Je=ft-nt,R=Pe+(Ie-nt),v=He*Oe/gt*D,O=at*Oe/gt*D;Y.projectionMatrix.makePerspective(Je,R,v,O,D,gt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ye(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let j=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),U.near=P.near=C.near=j,U.far=P.far=C.far=ge,(L!==U.near||B!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,B=U.far),U.layers.mask=Y.layers.mask|6,C.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;const Ie=Y.parent,pe=U.cameras;ye(U,Ie);for(let Ue=0;Ue<pe.length;Ue++)ye(pe[Ue],Ie);pe.length===2?ee(U,C,P):U.projectionMatrix.copy(C.projectionMatrix),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),_e(Y,U,Ie)};function _e(Y,j,ge){ge===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Co*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let tt=null;function Ve(Y,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ie=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Ie=!0);for(let Oe=0;Oe<ge.length;Oe++){const He=ge[Oe];let at=null;if(d!==null)at=d.getViewport(He);else{const Xe=f.getViewSubImage(u,He);at=Xe.viewport,Oe===0&&(e.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(b))}let ke=F[Oe];ke===void 0&&(ke=new Zt,ke.layers.enable(Oe),ke.viewport=new st,F[Oe]=ke),ke.matrix.fromArray(He.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(He.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(at.x,at.y,at.width,at.height),Oe===0&&(U.matrix.copy(ke.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ie===!0&&U.cameras.push(ke)}const pe=n.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const Oe=f.getDepthInformation(ge[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,n.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let Oe=0;Oe<ge.length;Oe++){const He=ge[Oe].camera;if(He){let at=p[He];at||(at=new Sh,p[He]=at);const ke=f.getCameraImage(He);at.sourceTexture=ke}}}}for(let ge=0;ge<w.length;ge++){const Ie=S[ge],pe=w[ge];Ie!==null&&pe!==void 0&&pe.update(Ie,j,c||a)}tt&&tt(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const ze=new Eh;ze.setAnimationLoop(Ve),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}}const Vg=new et,Dh=new Be;Dh.set(-1,0,0,0,1,0,0,0,1);function Wg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),T=_.envMap,b=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function qg(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){const S=w.program;i.uniformBlockBinding(b,S)}function c(b,w){let S=n[b.id];S===void 0&&(m(b),S=h(b),n[b.id]=S,b.addEventListener("dispose",_));const A=w.program;i.updateUBOMapping(b,A);const x=e.render.frame;r[b.id]!==x&&(u(b),r[b.id]=x)}function h(b){const w=f();b.__bindingPointIndex=w;const S=s.createBuffer(),A=b.__size,x=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,S),S}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const w=n[b.id],S=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let x=0,E=S.length;x<E;x++){const C=S[x];if(Array.isArray(C))for(let P=0,F=C.length;P<F;P++)d(C[P],x,P,A);else d(C,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,w,S,A){if(M(b,w,S,A)===!0){const x=b.__offset,E=b.value;if(Array.isArray(E)){let C=0;for(let P=0;P<E.length;P++){const F=E[P],U=p(F);g(F,b.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,b.__data)}}function g(b,w,S){typeof b=="number"||typeof b=="boolean"?w[0]=b:b.isMatrix3?(w[0]=b.elements[0],w[1]=b.elements[1],w[2]=b.elements[2],w[3]=0,w[4]=b.elements[3],w[5]=b.elements[4],w[6]=b.elements[5],w[7]=0,w[8]=b.elements[6],w[9]=b.elements[7],w[10]=b.elements[8],w[11]=0):ArrayBuffer.isView(b)?w.set(new b.constructor(b.buffer,b.byteOffset,w.length)):b.toArray(w,S)}function M(b,w,S,A){const x=b.value,E=w+"_"+S;if(A[E]===void 0)return typeof x=="number"||typeof x=="boolean"?A[E]=x:ArrayBuffer.isView(x)?A[E]=x.slice():A[E]=x.clone(),!0;{const C=A[E];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return A[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(b){const w=b.uniforms;let S=0;const A=16;for(let E=0,C=w.length;E<C;E++){const P=Array.isArray(w[E])?w[E]:[w[E]];for(let F=0,U=P.length;F<U;F++){const L=P[F],B=Array.isArray(L.value)?L.value:[L.value];for(let Z=0,k=B.length;Z<k;Z++){const K=B[Z],W=p(K),J=S%A,ee=J%W.boundary,ye=J+ee;S+=ee,ye!==0&&A-ye<W.storage&&(S+=A-ye),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=W.storage}}}const x=S%A;return x>0&&(S+=A-x),b.__size=S,b.__cache={},this}function p(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",b),w}function _(b){const w=b.target;w.removeEventListener("dispose",_);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function T(){for(const b in n)s.deleteBuffer(n[b]);a=[],n={},r={}}return{bind:l,update:c,dispose:T}}const Xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function Yg(){return vi===null&&(vi=new Is(Xg,16,16,xn,It),vi.name="DFG_LUT",vi.minFilter=At,vi.magFilter=At,vi.wrapS=Fi,vi.wrapT=Fi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class Kg{constructor(e={}){const{canvas:t=nf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Jt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=d,m=new Set([Jo,Zo,$o]),p=new Set([Jt,Ai,bs,ws,Xo,Yo]),_=new Uint32Array(4),T=new Int32Array(4),b=new z;let w=null,S=null;const A=[],x=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,F=null,U=null,L=null,B=null;this._outputColorSpace=si;let Z=0,k=0,K=null,W=-1,J=null;const ee=new st,ye=new st;let _e=null;const tt=new We(0);let Ve=0,ze=t.width,Y=t.height,j=1,ge=null,Ie=null;const pe=new st(0,0,ze,Y),Ue=new st(0,0,ze,Y);let lt=!1;const Oe=new sl;let He=!1,at=!1;const ke=new et,Xe=new z,ft=new st,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function nt(){return K===null?j:1}let D=i;function gt(y,I){return t.getContext(y,I)}let Je,R,v,O,V,$,re,ae,Q,ie,oe,Ae,ue,le,Re,Ne,Ge,N,ce,te,he,xe,se;try{const y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bo}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",ai,!1),D===null){const I="webgl2";if(D=gt(I,y),D===null)throw gt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(y){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ai,!1),ot("WebGLRenderer: "+y.message),y}function Ce(){Je=new Ym(D),Je.init(),he=new Bg(D,Je),R=new Om(D,Je,e,he),v=new Fg(D,Je),R.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),U=D.createFramebuffer(),L=D.createFramebuffer(),B=D.createFramebuffer(),O=new Zm(D),V=new yg,$=new Og(D,Je,v,V,R,he,O),re=new Xm(C),ae=new Qf(D),xe=new Nm(D,ae),Q=new Km(D,ae,O,xe),ie=new Qm(D,Q,ae,xe,O),N=new Jm(D,R,$),Re=new Bm(V),oe=new Sg(C,re,Je,R,xe,Re),Ae=new Wg(C,V),ue=new wg,le=new Pg(Je),Ge=new Um(C,re,v,ie,g,l),Ne=new Ng(C,ie,R),se=new qg(D,O,R,v),ce=new Fm(D,Je,O),te=new $m(D,Je,O),O.programs=oe.programs,C.capabilities=R,C.extensions=Je,C.properties=V,C.renderLists=ue,C.shadowMap=Ne,C.state=v,C.info=O}M!==Jt&&(E=new e0(M,t.width,t.height,o,n,r));const Ee=new Gg(C,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y!==void 0&&(j=y,this.setSize(ze,Y,!1))},this.getSize=function(y){return y.set(ze,Y)},this.setSize=function(y,I,X=!0){if(Ee.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=y,Y=I,t.width=Math.floor(y*j),t.height=Math.floor(I*j),X===!0&&(t.style.width=y+"px",t.style.height=I+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ze*j,Y*j).floor()},this.setDrawingBufferSize=function(y,I,X){ze=y,Y=I,j=X,t.width=Math.floor(y*X),t.height=Math.floor(I*X),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(M===Jt){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(pe)},this.setViewport=function(y,I,X,H){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,I,X,H),v.viewport(ee.copy(pe).multiplyScalar(j).round())},this.getScissor=function(y){return y.copy(Ue)},this.setScissor=function(y,I,X,H){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,I,X,H),v.scissor(ye.copy(Ue).multiplyScalar(j).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(y){v.setScissorTest(lt=y)},this.setOpaqueSort=function(y){ge=y},this.setTransparentSort=function(y){Ie=y},this.getClearColor=function(y){return y.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,X=!0){let H=0;if(y){let G=!1;if(K!==null){const ve=K.texture.format;G=m.has(ve)}if(G){const ve=K.texture.type,Se=p.has(ve),me=Ge.getClearColor(),be=Ge.getClearAlpha(),Te=me.r,Ye=me.g,Ze=me.b;Se?(_[0]=Te,_[1]=Ye,_[2]=Ze,_[3]=be,D.clearBufferuiv(D.COLOR,0,_)):(T[0]=Te,T[1]=Ye,T[2]=Ze,T[3]=be,D.clearBufferiv(D.COLOR,0,T))}else H|=D.COLOR_BUFFER_BIT}I&&(H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ai,!1),Ge.dispose(),ue.dispose(),le.dispose(),V.dispose(),re.dispose(),ie.dispose(),xe.dispose(),se.dispose(),oe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",pl),Ee.removeEventListener("sessionend",ml),rn.stop()};function vt(y){y.preventDefault(),Rr("WebGLRenderer: Context Lost."),P=!0}function ct(){Rr("WebGLRenderer: Context Restored."),P=!1;const y=O.autoReset,I=Ne.enabled,X=Ne.autoUpdate,H=Ne.needsUpdate,G=Ne.type;Ce(),O.autoReset=y,Ne.enabled=I,Ne.autoUpdate=X,Ne.needsUpdate=H,Ne.type=G}function ai(y){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pi(y){const I=y.target;I.removeEventListener("dispose",pi),Wh(I)}function Wh(y){qh(y),V.remove(y)}function qh(y){const I=V.get(y).programs;I!==void 0&&(I.forEach(function(X){oe.releaseProgram(X)}),y.isShaderMaterial&&oe.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,X,H,G,ve){I===null&&(I=Pe);const Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,me=Kh(y,I,X,H,G);v.setMaterial(H,Se);let be=X.index,Te=1;if(H.wireframe===!0){if(be=Q.getWireframeAttribute(X),be===void 0)return;Te=2}const Ye=X.drawRange,Ze=X.attributes.position;let we=Ye.start*Te,ht=(Ye.start+Ye.count)*Te;ve!==null&&(we=Math.max(we,ve.start*Te),ht=Math.min(ht,(ve.start+ve.count)*Te)),be!==null?(we=Math.max(we,0),ht=Math.min(ht,be.count)):Ze!=null&&(we=Math.max(we,0),ht=Math.min(ht,Ze.count));const wt=ht-we;if(wt<0||wt===1/0)return;xe.setup(G,H,me,X,be);let _t,mt=ce;if(be!==null&&(_t=ae.get(be),mt=te,mt.setIndex(_t)),G.isMesh)H.wireframe===!0?(v.setLineWidth(H.wireframeLinewidth*nt()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(G.isLine){let Ut=H.linewidth;Ut===void 0&&(Ut=1),v.setLineWidth(Ut*nt()),G.isLineSegments?mt.setMode(D.LINES):G.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else G.isPoints?mt.setMode(D.POINTS):G.isSprite&&mt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ut=G._multiDrawStarts,Me=G._multiDrawCounts,kt=G._multiDrawCount,rt=be?ae.get(be).bytesPerElement:1,ii=V.get(H).currentProgram.getUniforms();for(let mi=0;mi<kt;mi++)ii.setValue(D,"_gl_DrawID",mi),mt.render(Ut[mi]/rt,Me[mi])}else if(G.isInstancedMesh)mt.renderInstances(we,wt,G.count);else if(X.isInstancedBufferGeometry){const Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Me=Math.min(X.instanceCount,Ut);mt.renderInstances(we,wt,Me)}else mt.render(we,wt)};function dl(y,I,X,H){F!==null&&y.isNodeMaterial&&F.setObject(H,y),He===!0&&Re.setState(y,X,!1),y.transparent===!0&&y.side===hi&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,Fs(y,I,H),y.side=gn,y.needsUpdate=!0,Fs(y,I,H),y.side=hi):Fs(y,I,H)}this.compile=function(y,I,X=null){X===null&&(X=y),F!==null&&F.renderStart(y,I,X),S=le.get(X),S.init(I),x.push(S),X.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),at=this.localClippingEnabled,He=Re.init(this.clippingPlanes,at),He===!0&&Re.setGlobalState(this.clippingPlanes,I),F!==null&&Ne.render(S.state.shadowsArray,X,I);const H=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){const me=ve[Se];dl(me,X,I,G),H.add(me)}else dl(ve,X,I,G),H.add(ve)}),S=x.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(y,I,X=null){const H=this.compile(y,I,X);return new Promise(G=>{function ve(){if(H.forEach(function(Se){const be=V.get(Se).currentProgram;(be===void 0||be.isReady())&&H.delete(Se)}),H.size===0){G(y);return}setTimeout(ve,10)}Je.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Vr=null;function Xh(y){Vr&&Vr(y)}function pl(){rn.stop()}function ml(){rn.start()}const rn=new Eh;rn.setAnimationLoop(Xh),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(y){Vr=y,Ee.setAnimationLoop(y),y===null?rn.stop():rn.start()},Ee.addEventListener("sessionstart",pl),Ee.addEventListener("sessionend",ml),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(y,I);const X=Ee.enabled===!0&&Ee.isPresenting===!0,H=E!==null&&(K===null||X)&&E.begin(C,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(I),I=Ee.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,K),S=le.get(y,x.length),S.init(I),S.state.textureUnits=$.getTextureUnits(),x.push(S),ke.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Oe.setFromProjectionMatrix(ke,bi,I.reversedDepth),at=this.localClippingEnabled,He=Re.init(this.clippingPlanes,at),w=ue.get(y,A.length),w.init(),A.push(w),Ee.enabled===!0&&Ee.isPresenting===!0){const Se=C.xr.getDepthSensingMesh();Se!==null&&Wr(Se,I,-1/0,C.sortObjects)}Wr(y,I,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(ge,Ie),Le=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Le&&Ge.addToRenderList(w,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),He===!0&&Re.beginShadows();const G=S.state.shadowsArray;if(Ne.render(G,y,I),He===!0&&Re.endShadows(),(H&&E.hasRenderPass())===!1){const Se=w.opaque,me=w.transmissive;if(S.setupLights(),I.isArrayCamera){const be=I.cameras;if(me.length>0)for(let Te=0,Ye=be.length;Te<Ye;Te++){const Ze=be[Te];vl(Se,me,y,Ze)}Le&&Ge.render(y);for(let Te=0,Ye=be.length;Te<Ye;Te++){const Ze=be[Te];gl(w,y,Ze,Ze.viewport)}}else me.length>0&&vl(Se,me,y,I),Le&&Ge.render(y),gl(w,y,I)}K!==null&&k===0&&($.updateMultisampleRenderTarget(K),$.updateRenderTargetMipmap(K)),H&&E.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),xe.resetDefaultState(),W=-1,J=null,x.pop(),x.length>0?(S=x[x.length-1],$.setTextureUnits(S.state.textureUnits),He===!0&&Re.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,F!==null&&F.renderEnd()};function Wr(y,I,X,H){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)S.pushLightProbeGrid(y);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Oe)){H&&ft.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ke);const Se=ie.update(y),me=y.material;me.visible&&w.push(y,Se,me,X,ft.z,null,I)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Oe))){const Se=ie.update(y),me=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ft.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ft.copy(Se.boundingSphere.center)),ft.applyMatrix4(y.matrixWorld).applyMatrix4(ke)),Array.isArray(me)){const be=Se.groups;for(let Te=0,Ye=be.length;Te<Ye;Te++){const Ze=be[Te],we=me[Ze.materialIndex];we&&we.visible&&w.push(y,Se,we,X,ft.z,Ze,I)}}else me.visible&&w.push(y,Se,me,X,ft.z,null,I)}}const ve=y.children;for(let Se=0,me=ve.length;Se<me;Se++)Wr(ve[Se],I,X,H)}function gl(y,I,X,H){const{opaque:G,transmissive:ve,transparent:Se}=y;S.setupLightsView(X),He===!0&&Re.setGlobalState(C.clippingPlanes,X),H&&v.viewport(ee.copy(H)),G.length>0&&Ns(G,I,X),ve.length>0&&Ns(ve,I,X),Se.length>0&&Ns(Se,I,X),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function vl(y,I,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const we=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Rt(1,1,{generateMipmaps:!0,type:we?It:Jt,minFilter:tn,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const ve=S.state.transmissionRenderTarget[H.id],Se=H.viewport||ee;ve.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);const me=C.getRenderTarget(),be=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(tt),Ve=C.getClearAlpha(),Ve<1&&C.setClearColor(16777215,.5),C.clear(),Le&&Ge.render(X);const Ye=C.toneMapping;C.toneMapping=Ti;const Ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),He===!0&&Re.setGlobalState(C.clippingPlanes,H),Ns(y,X,H),$.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve),Je.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ht=0,wt=I.length;ht<wt;ht++){const _t=I[ht],{object:mt,geometry:Ut,material:Me,group:kt}=_t;if(Me.side===hi&&mt.layers.test(H.layers)){const rt=Me.side;Me.side=qt,Me.needsUpdate=!0,xl(mt,X,H,Ut,Me,kt),Me.side=rt,Me.needsUpdate=!0,we=!0}}we===!0&&($.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve))}C.setRenderTarget(me,be,Te),C.setClearColor(tt,Ve),Ze!==void 0&&(H.viewport=Ze),C.toneMapping=Ye}function Ns(y,I,X){const H=I.isScene===!0?I.overrideMaterial:null;for(let G=0,ve=y.length;G<ve;G++){const Se=y[G],{object:me,geometry:be,group:Te}=Se;let Ye=Se.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),me.layers.test(X.layers)&&xl(me,I,X,be,Ye,Te)}}function xl(y,I,X,H,G,ve){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(C,I,X,H,G,ve),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,I,X,H,y,ve),G.transparent===!0&&G.side===hi&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,C.renderBufferDirect(X,I,H,G,y,ve),G.side=gn,G.needsUpdate=!0,C.renderBufferDirect(X,I,H,G,y,ve),G.side=hi):C.renderBufferDirect(X,I,H,G,y,ve),y.onAfterRender(C,I,X,H,G,ve)}function Fs(y,I,X){I.isScene!==!0&&(I=Pe);const H=V.get(y),G=S.state.lights,ve=S.state.shadowsArray,Se=G.state.version,me=oe.getParameters(y,G.state,ve,I,X,S.state.lightProbeGridArray),be=oe.getProgramCacheKey(me);let Te=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;const Ye=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=re.get(y.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Te===void 0&&(y.addEventListener("dispose",pi),Te=new Map,H.programs=Te);let Ze=Te.get(be);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===Se)return Ml(y,me),Ze}else me.uniforms=oe.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,X,me),y.onBeforeCompile(me,C),Ze=oe.acquireProgram(me,be),Te.set(be,Ze),H.uniforms=me.uniforms;const we=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=Re.uniform),Ml(y,me),H.needsLights=Zh(y),H.lightsStateVersion=Se,H.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.sunLights.value=G.state.sun,we.sunLightShadows.value=G.state.sunShadow,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.sunShadowMatrix.value=G.state.sunShadowMatrix,we.sunShadowCascade.value=G.state.sunShadowCascade,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),H.lightProbeGrid=S.state.lightProbeGridArray.length>0,H.currentProgram=Ze,H.uniformsList=null,Ze}function _l(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=_r.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Ml(y,I){const X=V.get(y);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Yh(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;b.setFromMatrixPosition(I.matrixWorld);for(let X=0,H=y.length;X<H;X++){const G=y[X];if(G.texture!==null&&G.boundingBox.containsPoint(b))return G}return null}function Kh(y,I,X,H,G){I.isScene!==!0&&(I=Pe),$.resetTextureUnits();const ve=I.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,me=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:je.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Te=re.get(H.envMap||Se,be),Ye=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ze=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,wt=!!X.morphAttributes.color;let _t=Ti;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_t=C.toneMapping);const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ut=mt!==void 0?mt.length:0,Me=V.get(H),kt=S.state.lights;if(He===!0&&(at===!0||y!==J)){const xt=y===J&&H.id===W;Re.setState(H,y,xt)}let rt=!1;H.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==kt.state.version||Me.outputColorSpace!==me||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Te||H.fog===!0&&Me.fog!==ve||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Re.numPlanes||Me.numIntersection!==Re.numIntersection)||Me.vertexAlphas!==Ye||Me.vertexTangents!==Ze||Me.morphTargets!==we||Me.morphNormals!==ht||Me.morphColors!==wt||Me.toneMapping!==_t||Me.morphTargetsCount!==Ut||!!Me.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,Me.__version=H.version);let ii=Me.currentProgram;rt===!0&&(ii=Fs(H,I,G),F&&H.isNodeMaterial&&F.onUpdateProgram(H,ii,Me));let mi=!1,Hi=!1,wn=!1;const dt=ii.getUniforms(),yt=Me.uniforms;if(v.useProgram(ii.program)&&(mi=!0,Hi=!0,wn=!0),H.id!==W&&(W=H.id,Hi=!0),Me.needsLights){const xt=Yh(S.state.lightProbeGridArray,G);Me.lightProbeGrid!==xt&&(Me.lightProbeGrid=xt,Hi=!0)}if(mi||J!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",y.projectionMatrix),dt.setValue(D,"viewMatrix",y.matrixWorldInverse);const Vi=dt.map.cameraPosition;Vi!==void 0&&Vi.setValue(D,Xe.setFromMatrixPosition(y.matrixWorld)),R.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&dt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,Hi=!0,wn=!0)}if(Me.needsLights&&(kt.state.sunShadowMap.length>0&&dt.setValue(D,"sunShadowMap",kt.state.sunShadowMap,$),kt.state.directionalShadowMap.length>0&&dt.setValue(D,"directionalShadowMap",kt.state.directionalShadowMap,$),kt.state.spotShadowMap.length>0&&dt.setValue(D,"spotShadowMap",kt.state.spotShadowMap,$),kt.state.pointShadowMap.length>0&&dt.setValue(D,"pointShadowMap",kt.state.pointShadowMap,$)),G.isSkinnedMesh){dt.setOptional(D,G,"bindMatrix"),dt.setOptional(D,G,"bindMatrixInverse");const xt=G.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),dt.setValue(D,"boneTexture",xt.boneTexture,$))}G.isBatchedMesh&&(dt.setOptional(D,G,"batchingTexture"),dt.setValue(D,"batchingTexture",G._matricesTexture,$),dt.setOptional(D,G,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",G._indirectTexture,$),dt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",G._colorsTexture,$));const Gi=X.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&N.update(G,X,ii),(Hi||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,dt.setValue(D,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(yt.envMapIntensity.value=I.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Yg()),Hi){if(dt.setValue(D,"toneMappingExposure",C.toneMappingExposure),Me.needsLights&&$h(yt,wn),ve&&H.fog===!0&&Ae.refreshFogUniforms(yt,ve),Ae.refreshMaterialUniforms(yt,H,j,Y,S.state.transmissionRenderTarget[y.id]),Me.needsLights&&Me.lightProbeGrid){const xt=Me.lightProbeGrid;yt.probesSH.value=xt.texture,yt.probesMin.value.copy(xt.boundingBox.min),yt.probesMax.value.copy(xt.boundingBox.max),yt.probesResolution.value.copy(xt.resolution)}_r.upload(D,_l(Me),yt,$)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(D,_l(Me),yt,$),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&dt.setValue(D,"center",G.center),dt.setValue(D,"modelViewMatrix",G.modelViewMatrix),dt.setValue(D,"normalMatrix",G.normalMatrix),dt.setValue(D,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){const xt=H.uniformsGroups;for(let Vi=0,En=xt.length;Vi<En;Vi++){const yl=xt[Vi];se.update(yl,ii),se.bind(yl,ii)}}return ii}function $h(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Zh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,I,X){const H=V.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),V.get(y.texture).__webglTexture=I,V.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const X=V.get(y);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,X=0){K=y,Z=I,k=X;let H=null,G=!1,ve=!1;if(y){const me=V.get(y);if(me.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(D.FRAMEBUFFER,me.__webglFramebuffer),ee.copy(y.viewport),ye.copy(y.scissor),_e=y.scissorTest,v.viewport(ee),v.scissor(ye),v.setScissorTest(_e),W=-1;return}else if(me.__webglFramebuffer===void 0)$.setupRenderTarget(y);else if(me.__hasExternalTextures)$.rebindTextures(y,V.get(y.texture).__webglTexture,V.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ye=y.depthTexture;if(me.__boundDepthTexture!==Ye){if(Ye!==null&&V.has(Ye)&&(y.width!==Ye.image.width||y.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(y)}}const be=y.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ve=!0);const Te=V.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Te[I])?H=Te[I][X]:H=Te[I],G=!0):y.samples>0&&$.useMultisampledRTT(y)===!1?H=V.get(y).__webglMultisampledFramebuffer:Array.isArray(Te)?H=Te[X]:H=Te,ee.copy(y.viewport),ye.copy(y.scissor),_e=y.scissorTest}else ee.copy(pe).multiplyScalar(j).floor(),ye.copy(Ue).multiplyScalar(j).floor(),_e=lt;if(X!==0&&(H=U),v.bindFramebuffer(D.FRAMEBUFFER,H)&&v.drawBuffers(y,H),v.viewport(ee),v.scissor(ye),v.setScissorTest(_e),G){const me=V.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,X)}else if(ve){const me=I;for(let be=0;be<y.textures.length;be++){const Te=V.get(y.textures[be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+be,Te.__webglTexture,X,me)}}else if(y!==null&&X!==0){const me=V.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,me.__webglTexture,X)}W=-1};function Sl(y){const I=V.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=R.textureFormatReadable(y.format),I.__typeReadable=R.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,X,H,G,ve,Se,me=0){if(!(y&&y.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=V.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be){v.bindFramebuffer(D.FRAMEBUFFER,be);try{const Te=y.textures[me],Ye=Te.format,Ze=Te.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);const we=Sl(Te);if(we.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-H&&X>=0&&X<=y.height-G&&D.readPixels(I,X,H,G,he.convert(Ye),he.convert(Ze),ve)}finally{const Te=K!==null?V.get(K).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,I,X,H,G,ve,Se,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=V.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be)if(I>=0&&I<=y.width-H&&X>=0&&X<=y.height-G){v.bindFramebuffer(D.FRAMEBUFFER,be);const Te=y.textures[me],Ye=Te.format,Ze=Te.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);const we=Sl(Te);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),D.readPixels(I,X,H,G,he.convert(Ye),he.convert(Ze),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const wt=K!==null?V.get(K).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,wt);const _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await sf(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ht),D.deleteSync(_t),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,X=0){const H=Math.pow(2,-X),G=Math.floor(y.image.width*H),ve=Math.floor(y.image.height*H),Se=I!==null?I.x:0,me=I!==null?I.y:0;$.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Se,me,G,ve),v.unbindTexture()},this.copyTextureToTexture=function(y,I,X=null,H=null,G=0,ve=0){let Se,me,be,Te,Ye,Ze,we,ht,wt;const _t=y.isCompressedTexture?y.mipmaps[ve]:y.image;if(X!==null)Se=X.max.x-X.min.x,me=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Te=X.min.x,Ye=X.min.y,Ze=X.isBox3?X.min.z:0;else{const yt=Math.pow(2,-G);Se=Math.floor(_t.width*yt),me=Math.floor(_t.height*yt),y.isDataArrayTexture?be=_t.depth:y.isData3DTexture?be=Math.floor(_t.depth*yt):be=1,Te=0,Ye=0,Ze=0}H!==null?(we=H.x,ht=H.y,wt=H.z):(we=0,ht=0,wt=0);const mt=he.convert(I.format),Ut=he.convert(I.type);let Me;I.isData3DTexture?($.setTexture3D(I,0),Me=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?($.setTexture2DArray(I,0),Me=D.TEXTURE_2D_ARRAY):($.setTexture2D(I,0),Me=D.TEXTURE_2D),v.activeTexture(D.TEXTURE0),v.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),v.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),v.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const kt=v.getParameter(D.UNPACK_ROW_LENGTH),rt=v.getParameter(D.UNPACK_IMAGE_HEIGHT),ii=v.getParameter(D.UNPACK_SKIP_PIXELS),mi=v.getParameter(D.UNPACK_SKIP_ROWS),Hi=v.getParameter(D.UNPACK_SKIP_IMAGES);v.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),v.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),v.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),v.pixelStorei(D.UNPACK_SKIP_IMAGES,Ze);const wn=y.isDataArrayTexture||y.isData3DTexture,dt=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const yt=V.get(y),Gi=V.get(I),xt=V.get(yt.__renderTarget),Vi=V.get(Gi.__renderTarget);v.bindFramebuffer(D.READ_FRAMEBUFFER,xt.__webglFramebuffer),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let En=0;En<be;En++)wn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,V.get(y).__webglTexture,G,Ze+En),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,V.get(I).__webglTexture,ve,wt+En)),D.blitFramebuffer(Te,Ye,Se,me,we,ht,Se,me,D.DEPTH_BUFFER_BIT,D.NEAREST);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||V.has(y)){const yt=V.get(y),Gi=V.get(I);v.bindFramebuffer(D.READ_FRAMEBUFFER,L),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let xt=0;xt<be;xt++)wn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,G,Ze+xt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,G),dt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gi.__webglTexture,ve,wt+xt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gi.__webglTexture,ve),G!==0?D.blitFramebuffer(Te,Ye,Se,me,we,ht,Se,me,D.COLOR_BUFFER_BIT,D.NEAREST):dt?D.copyTexSubImage3D(Me,ve,we,ht,wt+xt,Te,Ye,Se,me):D.copyTexSubImage2D(Me,ve,we,ht,Te,Ye,Se,me);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dt?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Me,ve,we,ht,wt,Se,me,be,mt,Ut,_t.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,ve,we,ht,wt,Se,me,be,mt,_t.data):D.texSubImage3D(Me,ve,we,ht,wt,Se,me,be,mt,Ut,_t):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,we,ht,Se,me,mt,Ut,_t.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,we,ht,_t.width,_t.height,mt,_t.data):D.texSubImage2D(D.TEXTURE_2D,ve,we,ht,Se,me,mt,Ut,_t);v.pixelStorei(D.UNPACK_ROW_LENGTH,kt),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt),v.pixelStorei(D.UNPACK_SKIP_PIXELS,ii),v.pixelStorei(D.UNPACK_SKIP_ROWS,mi),v.pixelStorei(D.UNPACK_SKIP_IMAGES,Hi),ve===0&&I.generateMipmaps&&D.generateMipmap(Me),v.unbindTexture()},this.initRenderTarget=function(y){V.get(y).__webglFramebuffer===void 0&&$.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?$.setTextureCube(y,0):y.isData3DTexture?$.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?$.setTexture2DArray(y,0):$.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){Z=0,k=0,K=null,v.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $g=new Us(-1,1,1,-1,0,1);class Zg extends ri{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Jg=new Zg;class rl{constructor(e){this._mesh=new Bt(Jg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$g)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Qg extends ss{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=As.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Lc extends ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class jg extends ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ev{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new De);this._width=i.width,this._height=i.height,t=new Rt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:It}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qg(Mr),this.copyPass.material.blending=ei,this.timer=new Kf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lc!==void 0&&(a instanceof Lc?i=!0:a instanceof jg&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tv extends ss{constructor(){super(),this.isOutputPass=!0,this.uniforms=As.clone(hr.uniforms),this.material=new bh({name:hr.name,uniforms:this.uniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader}),this._fsQuad=new rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iv extends ss{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const nv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class es extends ss{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rt(r,a,{type:It,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Rt(r,a,{type:It,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Rt(r,a,{type:It,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=nv;this.highPassUniforms=As.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=As.clone(Mr.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:za,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new il,this._fsQuad=new rl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new bt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}es.BlurDirectionX=new De(1,0);es.BlurDirectionY=new De(0,1);const Ih={fast:{panel:.25,limits:{stroke:.25,maxSpeed:.6,maxAccel:6,delay:.05,jitter:5e-4}},small:{panel:.16,limits:{stroke:.2,maxSpeed:.3,maxAccel:6,delay:.05,jitter:5e-4}}},sv=s=>{const{panel:e}=Ih[s];return{cols:Math.round(8/e),rows:Math.round(4.5/e),panel:e}};class rv{constructor(e,t){this.count=e,this.limits=t,this.position=new Float32Array(e),this.speed=new Float32Array(e),this.broken=new Uint8Array(e),this.target=new Float32Array(e)}count;limits;position;speed;broken;queue=[];target;time=0;update(e,t){for(this.time+=t,this.queue.push({at:this.time+this.limits.delay,target:e.slice()});this.queue.length&&this.queue[0].at<=this.time;)this.target=this.queue.shift().target;const i=Math.max(1,Math.ceil(t/.005));for(let n=0;n<i;n++)this.step(t/i)}step(e){const{stroke:t,maxSpeed:i,maxAccel:n}=this.limits;for(let r=0;r<this.count;r++){if(this.broken[r]){this.speed[r]=0;continue}const a=this.target[r]*t-this.position[r],o=Math.sign(a)*Math.min(i,Math.sqrt(1.6*n*Math.abs(a)),Math.abs(a)/.05);this.speed[r]+=de(o-this.speed[r],-n*e,n*e),this.position[r]=de(this.position[r]+this.speed[r]*e,0,t)}}}const fi=7,Vt=18,Dc=[[-.36,-.08,1.35,4.8,.42],[.38,-.08,1.8,4.8,.44],[-.12,-.1,1.75,4.1,.33],[.15,-.1,1.35,4.1,.35],[-.55,.55,.1,4.6,.38],[.55,.62,3.05,4.6,.38],[.05,1.1,-1.6,3.5,.3]];class av{constructor(e=Math.random){this.chance=e,this.arms=Dc.map(([t,i],n)=>({x:t*8,y:i*4.5,vx:0,vy:0,out:.35,whole:1,curl:1,glow:0,seed:n*1.7,aim:NaN,bend:0,slack:0}))}chance;joints=new Float32Array(fi*Vt*4);boxes=new Float32Array(fi*4);state=new Float32Array(fi*2);over=new Float32Array(0);gaze={x:0,y:2,open:0};rise=0;shock={x:0,y:1.4,reach:0,power:0};near=0;arms;time=0;blink=5;shut=0;bass=0;live(e,{sound:t,person:i},n,r,a){const o=r.cols*r.panel,l=r.rows*r.panel,c=i.present?i.body:void 0;this.time+=a*q(.7,1.25,e.awake),this.bass=ne(this.bass,t.bands.sub,.25,a);const h=Mn(i,r),f=i.present?Math.max(c?.energy??0,i.speed):1;this.near=ne(this.near,i.present?1-$e(.12,.6,f):0,f<.2?3:2.2,a),this.rise=ne(this.rise,n?1:0,n?1.6:1,a);const u=c?.focus,d=this.time*.21;this.gaze.x=ne(this.gaze.x,i.present?h+(u?u.x*Mt*.6:0):Math.sin(d)*o*.4,.8,a),this.gaze.y=ne(this.gaze.y,i.present?u?u.y:1.5:2.2+Math.sin(d*1.7),.8,a),(this.blink-=a)<0&&(this.blink=q(7,15,this.chance()),this.shut=1),this.shut=Math.max(0,this.shut-a/.9);const g=(.35+.35*e.awake+.2*this.near+(c?.wide?.3:0))*(1-Math.sin(Math.PI*this.shut)*.97);this.gaze.open=ne(this.gaze.open,de(g),.16,a);for(const M of c?.moves??[])(M.kind==="clap"||M.kind==="jump")&&Object.assign(this.shock,{x:h+M.x*Mt,y:M.y*Mt,reach:0,power:1});this.shock.reach+=a*3.2,this.shock.power=ne(this.shock.power,0,.9,a),this.arms.forEach((M,m)=>this.reach(M,m,e,h,l,o,i.present,f,c,a)),this.cover(r,o)}cover({cols:e,rows:t,panel:i},n){this.over.length!==e*t&&(this.over=new Float32Array(e*t)),this.over.fill(0);for(let r=0;r<fi;r++){const[a,o,l,c]=this.boxes.subarray(r*4,r*4+4),h=this.state[r*2];for(let f=Math.max(0,Math.floor(o/i));f<Math.min(t,c/i);f++)for(let u=Math.max(0,Math.floor((a+n/2)/i));u<Math.min(e,(l+n/2)/i);u++){const d=f*e+u;this.over[d]=Math.max(this.over[d],h*$e(.08,-.06,this.distance(r,(u+.5)*i-n/2,(f+.5)*i)))}}}reach(e,t,i,n,r,a,o,l,c,h){const[f,u,d,g,M]=Dc[t],m=this.time,{inner:p}=i,_=f*a,T=u*r,b=e.seed*2.3;let w=_*.72+.7*Math.sin(m*.23+b),S=(u>1?.72:u>.3?u:.2+.16*p.call)*r+.5*Math.sin(m*.31+b*1.7),A=.42+.12*Math.sin(m*.17+b)+.12*i.awake,x=.9,E=1.1;if(o){const Pe=_<n?-1:1,Le=c?.joints,nt=$=>Le?{x:n+Le[$].x*Mt,y:Le[$].y*Mt}:{x:n+($===9?-.35:.35),y:1.1},D={x:n+Pe*(1.5+.35*Math.sin(m*.4+b)),y:de(S,.6,r-.7)},gt=nt(9),Je=nt(10),R=gt.x<Je.x?gt:Je,v=R===gt?Je:gt,O=t===0||t===4?{x:R.x-.16,y:R.y+(t===4?.3:-.05)}:t===1||t===5?{x:v.x+.16,y:v.y+(t===5?.3:-.05)}:t===6?{x:n+.2*Math.sin(m*.5),y:2.45}:{x:n+Pe*.62,y:.75+.35*Math.sin(m*.35+b)},V=$e(.12+t*.07,.5+t*.07,this.near*(.75+.35*p.lean)+(t<2?.3:0));w=q(D.x,O.x,V),S=q(D.y,O.y,V),A=q(.72,1,V),x=q(.9,.35,V),E=.75,c?.up?(w=n+(_-n)*.55,S=r*.86+.2*Math.sin(m+b),A=1,x=.5):c?.wide&&(w=n+Math.sign(_-n)*2.3,S=q(1,r-.8,t%3/2),A=.95,x=1);for(const $ of Le?[9,10]:[]){const re=Le[$],ae=nt($);Math.hypot(re.vx,re.vy)>1.8&&this.distance(t,ae.x,ae.y)<.22&&(e.whole=Math.min(e.whole,.12))}}i.surge>.25&&(w=_*1.05,S=r*(.55+.4*Math.sin(b*3)**2),A=1,x=.6,E=.55),Number.isNaN(e.aim)&&(e.x=w,e.y=S,e.out=A,e.curl=x),e.whole=Math.min(1,e.whole+h/2.6);const C=1/(E*E),P=2.2;e.vx=de(e.vx+((w-e.x)*C-2*e.vx/E)*h,-P,P),e.vy=de(e.vy+((S-e.y)*C-2*e.vy/E)*h,-P,P),e.x+=e.vx*h,e.y+=e.vy*h,e.out=ne(e.out,A,1.2,h),e.curl=ne(e.curl,x,1.1,h);const F=g*e.out/(Vt-1),U=t*Vt*4,L=this.joints,B=Math.atan2(e.y-T,e.x-_),Z=Math.sin(b*5)>0?1:-1,k=Math.hypot(e.x-_,e.y-T),K=de(1-k/(g*e.out+.01),0,1),W=Pe=>Math.atan2(Math.sin(Pe),Math.cos(Pe));let J=W(d-B)*.8,ee=_,ye=T;Math.abs(J)<.2&&(J=.2*Z),Number.isNaN(e.aim)&&(e.aim=B,e.bend=J,e.slack=K),e.aim+=W(B-e.aim)*(1-Math.exp(-h/.35)),e.bend=ne(e.bend,J,.8,h),e.slack=ne(e.slack,K,.6,h);const{aim:_e,bend:tt,slack:Ve}=e;for(let Pe=0;Pe<Vt;Pe++){const Le=Pe/(Vt-1),nt=.34*Le*Math.sin(5.5*Le-m*1.25+b)+(.25+1.5*Ve)*Z*Math.sin(Math.PI*2*Le)*.6,D=_e+tt*(1-Le)**2-tt*Le*(1-Le)+nt+Z*e.curl*2.3*Math.max(0,(Le-.4)/.6)**2;L[U+Pe*4]=ee,L[U+Pe*4+1]=ye,ee+=F*Math.cos(D),ye+=F*Math.sin(D),L[U+Pe*4+2]=M*(1-.86*Le**.8)*(1+.28*this.bass*i.awake*Math.sin(7*Le-m*3)),L[U+Pe*4+3]=Le}const ze=U+Vt*4-4,Y=L[ze]-_,j=L[ze+1]-T,ge=e.x-_,Ie=e.y-T,pe=Math.max(Y*Y+j*j,.04);let Ue=(ge*Y+Ie*j)/pe,lt=(Ie*Y-ge*j)/pe;const Oe=Math.hypot(Ue,lt),He=de(Oe,.6,1.5)/Math.max(Oe,1e-4);Ue*=He,lt*=He;const at=ge-(Ue*Y-lt*j),ke=Ie-(lt*Y+Ue*j),Xe=[99,99,-99,-99];for(let Pe=0;Pe<Vt;Pe++){const Le=Pe/(Vt-1),nt=L[U+Pe*4]-_,D=L[U+Pe*4+1]-T,gt=M+.12,Je=L[U+Pe*4]=_+Ue*nt-lt*D+at*Le,R=L[U+Pe*4+1]=T+lt*nt+Ue*D+ke*Le;Xe[0]=Math.min(Xe[0],Je-gt),Xe[1]=Math.min(Xe[1],R-gt),Xe[2]=Math.max(Xe[2],Je+gt),Xe[3]=Math.max(Xe[3],R+gt)}this.boxes.set(Xe,t*4);let ft=0;for(const Pe of c?[0,5,6,9,10,11,12]:[]){const Le=c.joints[Pe];ft=Math.max(ft,$e(.4,.12,Math.hypot(e.x-n-Le.x*Mt,e.y-Le.y*Mt)))}e.glow=ne(e.glow,o&&l<.5?ft:ft*.3,.5,h),this.state[t*2]=e.whole,this.state[t*2+1]=e.glow}distance(e,t,i){let n=9;const r=this.joints,a=e*Vt*4;for(let o=0;o<Vt-1;o++){const l=a+o*4,c=r[l+4]-r[l],h=r[l+5]-r[l+1],f=de(((t-r[l])*c+(i-r[l+1])*h)/Math.max(c*c+h*h,1e-6));n=Math.min(n,Math.hypot(t-r[l]-c*f,i-r[l+1]-h*f)-q(r[l+2],r[l+6],f))}return n}}const ov=`
uniform vec4 uArm[${fi*Vt}], uArmBox[${fi}]; uniform vec2 uArmState[${fi}]; uniform vec3 uGaze; uniform vec4 uShock; uniform float uRise, uNear;

// Water that is never empty: light from far above, falling dust, and something large that passes behind.
vec4 water(vec2 p, float s, float murk){
  float up = clamp(p.y/uSize.y, 0., 1.), t = uTime;
  vec3 c = mix(uC[0]*.4, uC[1]*.26, up*up);
  float lean = p.x + (p.y - uSize.y)*.38, ray = noise(vec2(lean*1.15 + t*.06, t*.05))*noise(vec2(lean*2.7 - t*.09, 4. + t*.07));
  c += mix(uC[1], uC[2], .55)*pow(ray, 1.6)*(.8 + 1.5*uSub*uAwake)*up*1.1;
  vec2 k = p*1.7 + vec2(t*.05, -t*.04); float net = abs(noise(k + 2.*noise(k*.6 + t*.08)) - .5); c += uC[2]*smoothstep(.07, 0., net)*.13*up*(.4 + uHeart);
  float big = fbm(vec2(p.x*.28 - t*.035 + s*30., p.y*.42 + .3*sin(t*.07))); c *= mix(1., smoothstep(.62, .3, big), murk);
  for(float i=0.;i<3.;i++){ float z = .16 + .11*i; vec2 g = p/z + vec2(sin(t*.11 + i)*.7 + i*7., t*(.10 + .05*i)), id = floor(g); float h = hash(id + i*31.);
    c += uC[3]*step(.72, h)*smoothstep(.085, .0, length(fract(g) - .2 - .6*vec2(h, fract(h*57.))))*(.12 + .5*uDetail*uAwake)*(.4 + .6*fract(h*91.)); }
  return vec4(c, .10 + .22*ray*up + .25*(1. - smoothstep(.3, .62, big))*.5);
}
vec4 abyss(vec2 p, float s){
  vec4 c = water(p, s, .85);
  // Rows of living lights on a flank so large that only part of it fits. The melody runs along them.
  vec2 q = rot(.18*sin(uTime*.05 + s*6.))*(p - vec2(0., uSize.y*.55)); float flank = q.y + .55*sin(q.x*.45 + uTime*.08 + s*9.) + .12*sin(q.x*1.7);
  for(float i=0.;i<3.;i++){ float row = flank - .62*(i - 1.), x = q.x*4.6 + uTime*.11, id = floor(x), h = hash(vec2(id, i + 3.)); vec2 g = vec2(fract(x) - .5, row*4.6 - .5*(h - .5));
    float run = pow(.5 + .5*sin(id*.27 - uFlow*.5 + i*1.9), 4.), l = length(g), spot = smoothstep(.10 + .10*h, .05 + .06*h, l) + .22*exp(-l*l*14.);
    c.rgb += mix(uC[2], uC[3], h*.6)*spot*(.07 + 1.1*run*(.25 + uHeart*uAwake)); c.a += exp(-pow(row*2.2, 2.))*run*.4; }
  return c;
}

// Its skin: folds, and thousands of small bags of color that open with the sound and flush away from the person.
float folds(vec2 p, float s){ vec2 k = p*.8 + s*11.; vec2 w = vec2(fbm(k + uTime*.025), fbm(k + 5.7 - uTime*.02)); float a = fbm(k*1.2 + 2.2*w); return a*.65 + .35*(1. - abs(2.*fbm(k*2.1 + 3.*w) - 1.)); }
vec3 flesh(vec2 p, float s, out float h){
  h = folds(p, s); float e = .035; vec2 n = vec2(folds(p + vec2(e, 0.), s) - h, folds(p + vec2(0., e), s) - h)/e;
  float light = clamp(.5 + dot(n, vec2(-.45, .8))*.55, 0., 1.), wet = pow(clamp(1. - abs(n.x*.55 - n.y*.6 - .32), 0., 1.), 14.);
  vec3 c = mix(uC[0]*.8, uC[1]*.75, smoothstep(.25, .75, h))*(.12 + .95*light*light);
  float d = length(p - uWho.xy), flush = uWho.z*exp(-pow(fract(d*.28 - uTime*.16) - .5, 2.)*26.)*exp(-d*.35);
  for(float i=0.;i<2.;i++){ float z = .11 + .09*i; vec2 g = p/z + i*9. + n*.10, id = floor(g), f = fract(g) - .5; float r = hash(id + i*17.), wave = .5 + .5*sin(r*6.3 + uTime*.7 + noise(id*.12 + uFlow*.12)*9.);
    float open = .12 + .16*wave + .22*mix(uHeart, uDetail, i)*uAwake*step(.4, r) + .3*flush;
    c = mix(c, mix(uC[1], mix(uC[2], uC[3], .3), r)*(.10 + .55*light), smoothstep(open, open - .13, length(f - .25*(vec2(r, fract(r*37.)) - .5)))*(.25 + .6*wave)); }
  return c + uC[3]*wet*(.10 + .16*uHeart*uAwake);
}
vec4 hide(vec2 p, float s){ float h; vec3 c = flesh(p, s, h); float slow = .5 + .5*sin(p.x*.9 + p.y*.5 - uTime*.6);
  return vec4(c*(.7 + .3*slow), clamp(h*.6 + .3*slow, 0., .85)); }

// One eye, wider than a person is tall. The pupil is a bar, as in an octopus.
vec4 gaze_(vec2 p, float s){
  float h; vec2 o = p - middle(), look = clamp((uGaze.xy - middle())/vec2(3.6, 2.4), -1., 1.); float R = 1.62 + .06*uSub*uAwake, x = o.x/3.1;
  float lid = max(0., 1. - x*x)*1.95*uGaze.z + .015, edge = abs(o.y + .16*sin(x*2.2)) - lid*mix(1., .82, step(0., -o.y));
  vec3 skin_ = flesh(p*(1. + .10*exp(-max(edge, 0.)*2.)), s, h); float ridge = exp(-pow((edge - .16)/.13, 2.)) + .6*exp(-pow((edge - .55)/.16, 2.));
  skin_ = skin_*(.35 + .5*smoothstep(0., 1.4, edge)) + mix(uC[1], uC[2], .5)*ridge*.20*step(abs(x), 1.15);
  if(edge > 0.) return vec4(skin_, clamp(.28*h + .55*ridge*step(abs(x), 1.15), 0., 1.));
  vec2 q = o - look*vec2(.95, .42); float r = length(q)/R, a = atan(q.y, q.x);
  float bar = length(max(abs(q + vec2(0., .10*cos(q.x*2.6))) - vec2(.80*mix(.8, 1.1, uNear), .02), 0.)) - mix(.17, .34, max(uNear, uSub*.6));
  float fiber = noise(vec2(a*14., r*2.4 - uTime*.05))*.55 + noise(vec2(a*42., r*5. + uTime*.03))*.45, vein = pow(noise(vec2(a*7. + 2.*noise(vec2(r*5., a*3.)), r*3.)), 3.);
  // Gold, whatever the water is doing.
  vec3 gold = mix(vec3(.55, .27, .03), vec3(1., .74, .22), fiber), iris = gold*(.08 + .85*fiber*fiber)*smoothstep(1.02, .80, r)*(.55 + .45*smoothstep(0., .5, bar) + .35*uHeart*uAwake);
  vec3 white_ = mix(uC[1]*.35, uC[2]*.32, vein*2.), c = mix(iris, white_*(1. - .55*abs(x)), smoothstep(.97, 1.04, r));
  c += gold*exp(-max(bar, 0.)*16.)*.25; c *= smoothstep(-.005, .05, bar);
  c += uC[3]*smoothstep(.17, .10, length((q - vec2(-.62, .60))*vec2(1., 1.5)))*.85 + uC[3]*smoothstep(.07, .03, length(q - vec2(.5, -.5)))*.35;
  c *= smoothstep(0., -.38, edge)*.75 + .25;
  return vec4(c, clamp(.55 + .45*sqrt(max(0., 1. - r*r*.6)), 0., 1.));
}

// The drowned city: rows of towers, one behind the other, against a pale light far below the surface. Nothing in it stands quite straight.
// Metres to the edge of a tower, negative inside. It narrows in steps, and ends in a point, a broken edge, or a flat roof with horns.
float tower(vec2 q, float w, float tall, float h){
  float steps = floor(clamp(q.y/tall, 0., .99)*3.), wide = w*(1. - .20*steps), kind = fract(h*7.3);
  float d = max(abs(q.x) - wide, q.y - tall);
  if(kind < .45) d = min(d, max(abs(q.x) - wide*max(0., 1. - (q.y - tall)/(tall*.42)), tall - q.y - .02)*.8);
  else if(kind < .72) d = max(d, q.y - tall + .35*w + (q.x/w)*.45*w*(h > .5 ? 1. : -1.) + .10*sin(q.x*21.));
  else d = min(d, max(abs(abs(q.x) - wide*.78) - wide*.16*(1. - clamp((q.y - tall)/(w*1.1), 0., 1.)), max(q.y - tall - w*1.1, tall - q.y - .02)));
  return d;
}
vec4 city(vec2 p, float s){
  vec4 c = water(p, s, .25); float high = uSize.y;
  // The light that shows them.
  float glow = exp(-length((p - vec2(1.2*sin(s*20.), high*.42))/vec2(uSize.x*.42, high*.48))*1.25); vec3 pale = mix(uC[1], uC[2], .75);
  c.rgb = c.rgb*.55 + pale*glow*(.62 + .25*uHeart*uAwake); c.a = .06;
  for(float i=0.;i<4.;i++){
    float near_ = i/3., cell = mix(.95, 2.5, near_), x = p.x + uTime*mix(.03, .13, near_) + s*50. + i*3.7 - uGaze.x*.06*near_, id0 = floor(x/cell), best = 9., pick = 0.; vec2 at = vec2(0.);
    for(float k=-1.;k<2.;k++){ float id = id0 + k, h = hash(vec2(id, i*9. + 2.)), g = fract(h*31.); if(i > 2. && g < .45) continue; // gaps in front, to see through
      float tall = high*mix(mix(.42, .80, h*h), mix(.18, .62, h*h), near_); vec2 q = vec2(x - (id + .5 + .22*(g - .5))*cell, p.y);
      q.x += q.y*(g - .5)*.30 + .10*sin(q.y*.9 + h*6.)*near_; float d = tower(q, cell*mix(.26, .42, g), tall, h); if(d < best){ best = d; pick = h; at = q; } }
    float in_ = smoothstep(.012, -.012, best); if(in_ <= 0.) continue;
    // Far ones are pale with water, near ones almost black. One side catches the light.
    vec3 wall_ = mix(mix(pale*.30, uC[0]*.8, near_*.6 + .3), uC[0]*.35, near_) + pale*glow*mix(.22, .0, near_), stone_ = wall_*(.75 + .5*noise(at*vec2(9., 5.) + pick*40.));
    stone_ += pale*smoothstep(-.10, -.01, best)*(.10 + .30*step(0., at.x))*(.4 + .6*glow);
    // Tall narrow windows. The melody lights them, floor after floor.
    float size = mix(.13, .24, near_); vec2 u = vec2(at.x/size + 40.5, at.y/(size*1.9)), g = fract(u) - .5; float who = hash(floor(u) + pick*50.);
    float hole = smoothstep(.09, -.02, length(max(abs(g) - vec2(.10, .20), 0.)) - .05)*step(.42, who)*smoothstep(-size*.35, -size*.7, best);
    float lit = pow(.5 + .5*sin(floor(u.y)*.55 - uFlow*.5 + pick*20.), 4.); stone_ = mix(stone_, mix(uC[2], uC[3], .7)*(.16 + lit*(.25 + .9*uHeart*uAwake)), hole*mix(.55, 1., near_));
    c.rgb = mix(c.rgb, stone_, in_); c.a = mix(c.a, .22 + .60*near_, in_);
    c.rgb += pale*.05*glow*(1. - near_)*exp(-p.y*.8); // water between one row and the next
  }
  return c;
}

// It rises. A head like a hill, eyes that burn low, and feelers where a mouth should be.
float beast(vec3 q){
  vec3 m = vec3(abs(q.x), q.yz); float breath = .02*sin(uTime*.9);
  float d = ball(q - vec3(0., .42, -.12), vec3(.74 + breath, .92, .78)); d = blend(d, ball(q - vec3(0., .98, -.35), vec3(.52, .62, .62)), .3); d = blend(d, ball(m - vec3(.40, .02, .30), vec3(.30, .24, .30)), .16);
  d = blend(d, rod(m, vec3(.12, .20, .60), vec3(.60, .30, .30), .10), .12); d = -blend(-d, ball(m - vec3(.36, .06, .62), vec3(.17, .09, .16)), .06);
  d = blend(d, ball(m - vec3(1.0, -1.45, -.35), vec3(.95, .62, .55)), .4);
  // Feelers: one pattern repeated, each swaying in its own time.
  float drop = clamp((-.10 - q.y)/1.6, 0., 1.), x = q.x*(1. - .30*drop); float feel = 9., r = .098*(1. - .74*drop) + .012*uSub;
  if(q.y < .25 && abs(q.x) < 1.25) for(float id=-3.;id<4.;id++){ float sway = (.04 + .15*drop)*sin(uTime*.9 + id*1.7 - drop*4.2) + id*.07*drop;
    vec3 g = vec3(x - id*.165 - sway, q.z - .50 - .22*sin(drop*2.4 + .4) + .03*id*id + .10*drop*cos(uTime*.7 + id), max(q.y + .06, max(-1.66 - .12*sin(id*4.) - q.y, 0.))); feel = min(feel, length(g) - r); }
  return blend(d, feel*.7, .09) - .012*noise(q.xy*9. + q.z*7.);
}
vec4 rise(vec2 p, float s){
  vec4 back = water(p, s, .3); float up = smoothstep(0., 1., uRise), size = 1.62 + .06*uSub*uAwake;
  vec3 o = vec3((p - middle() - vec2(.18*uGaze.x*.5, mix(-4.2, -.18, up) + .06*sin(uTime*.5)))/size, 2.6), q; mat2 yaw = rot(clamp(-uGaze.x*.12, -.45, .45)), nod = rot(.12 - .10*uNear); float t = 0., d = 1.;
  for(int i=0;i<64;i++){ q = o - vec3(0., 0., t); q.xz = yaw*q.xz; q.yz = nod*q.yz; d = beast(q); if(d < .004 || t > 4.6) break; t += d*.68; }
  float halo = exp(-length((p - middle() - vec2(0., .5))/vec2(2.9, 2.1))*1.3)*up; back.rgb += mix(uC[1], uC[2], .5)*halo*(.35 + .4*uHeart);
  if(d > .03) return back;
  vec2 e = vec2(.014, -.014); vec3 n = normalize(e.xyy*beast(q + e.xyy) + e.yyx*beast(q + e.yyx) + e.yxy*beast(q + e.yxy) + e.xxx*beast(q + e.xxx));
  float top = max(0., dot(n, normalize(vec3(-.35, .85, .25)))), low = max(0., dot(n, normalize(vec3(.7, -.35, .35)))), rim = pow(1. - clamp(n.z, 0., 1.), 2.5), h = noise(q.xy*7.)*.5 + noise(q.xy*19.)*.5;
  vec3 c = mix(uC[0]*.9, uC[1]*.8, h)*(.10 + 1.15*top) + uC[1]*low*.35 + uC[2]*rim*.65 + uC[3]*pow(top, 9.)*.35;
  vec3 m = vec3(abs(q.x), q.yz); float glow = exp(-length((m - vec3(.36, .06, .56))*vec3(1., 1.5, 1.))*13.); c += vec3(1., .62, .14)*glow*(1.5 + .9*uHeart*uAwake + .5*uSurge);
  float spots = smoothstep(.12, .02, length(fract(q.xy*6.5) - .5)*(.6 + hash(floor(q.xy*6.5))))*step(.55, hash(floor(q.xy*6.5) + 2.)); c += uC[2]*spots*(.1 + .9*uHeart*uAwake*(.5 + .5*sin(q.y*5. - uFlow*.6)));
  return vec4(mix(back.rgb, c, up), mix(back.a, clamp((3.1 - t)/1.5, .1, 1.), up));
}

/** The arms, over whatever is behind them. Round, wet, with suckers on one side and lights that run along the other. */
vec4 armsOver(vec4 c, vec2 p, float much){
  for(int k=0;k<${fi};k++){ vec4 b = uArmBox[k]; if(p.x < b.x || p.y < b.y || p.x > b.z || p.y > b.w) continue;
    float best = 9., s = 0., r = 1.; vec2 side = vec2(0.);
    for(int i=0;i<${Vt-1};i++){ vec4 A = uArm[k*${Vt} + i], B = uArm[k*${Vt} + i + 1]; vec2 d = B.xy - A.xy; float u = clamp(dot(p - A.xy, d)/max(dot(d, d), 1e-5), 0., 1.), w = mix(A.z, B.z, u), l = length(p - A.xy - d*u) - w;
      if(l < best){ best = l; r = w; s = mix(A.w, B.w, u); vec2 x = d/max(length(d), 1e-4); side = vec2(dot(p - A.xy - d*u, vec2(-x.y, x.x)), 0.)/w; side.y = x.x; } }
    vec2 st = uArmState[k]; float hole = noise(p*9. + float(k)*7. + uTime*.2), gone = smoothstep(st.x - .12, st.x + .02, hole*.92);
    // Its shadow in the water, then itself.
    c.rgb *= 1. - .5*exp(-max(best, 0.)*7.)*much; if(best > 0.) { c.rgb += mix(uC[2], uC[3], .3)*exp(-best*26.)*.16*(st.y + .25*uHeart*uAwake)*much; continue; }
    float v = clamp(side.x, -1., 1.), round_ = sqrt(max(0., 1. - v*v)), way = k%2 == 0 ? 1. : -1., along = s*(26. + 10.*s), belly = smoothstep(.10, .55, v*way);
    float grain = noise(vec2(along*3., v*4.) + float(k)*5.), light = clamp(.35 + .65*(side.y >= 0. ? v : -v), 0., 1.);
    vec3 a = mix(uC[0]*1.1 + uC[1]*.08, uC[1]*.7, grain*grain)*(.10 + 1.0*light*light*round_ + .15*round_);
    a = mix(a, mix(uC[1], uC[2], .55)*(.10 + .36*round_), belly*.75);
    vec2 cup = vec2(fract(along) - .5, (v*way - .58)*r*13.*(1. + s)); float ring = length(cup*vec2(1., .8)); a = mix(a, uC[0]*.4, belly*smoothstep(.20, .13, ring)); a += mix(uC[2], uC[3], .5)*belly*exp(-pow((ring - .27)/.07, 2.))*.30*(.4 + round_);
    float run = pow(.5 + .5*sin(s*13. - uFlow*.85 + float(k)), 5.), dots = smoothstep(.24, .05, length(vec2(fract(along*.7) - .5, (v*way + .38)*1.3))); a += mix(uC[2], uC[3], .45)*dots*(.10 + 1.25*run*(.2 + uHeart*uAwake) + st.y);
    a += uC[3]*pow(max(0., 1. - abs(v*sign(side.y + .001) + .42)), 22.)*.34*grain + mix(uC[2], vec3(1., .7, .25), .6)*st.y*smoothstep(.7, 1., s)*.45;
    a *= smoothstep(0., -.02, best)*.5 + .5; float in_ = (1. - gone)*much*smoothstep(.0, -.008, best); c.rgb = mix(c.rgb, a, in_); c.rgb += mix(uC[2], uC[3], .5)*exp(-pow((hole*.92 - st.x)/.03, 2.))*step(st.x, .97)*.6*much;
    c.a = mix(c.a, .60 + .40*round_*mix(.8, 1., s), in_); }
  // A clap, as light through the water.
  float k = length(p - uShock.xy) - uShock.z; c.rgb += mix(uC[2], uC[3], .5)*uShock.w*exp(-k*k*26.)*(.35 + .65*noise(p*7.))*.75*much; c.a = min(1., c.a + .5*uShock.w*exp(-k*k*9.)*much);
  return c; }
`,lv=`
#define PI 3.14159265
varying vec2 vUv;
uniform vec2 uGrid, uSize; uniform float uTime, uFlow, uBeats, uBeat, uPanel;
uniform float uSub, uDrive, uHeart, uDetail, uAir;
uniform float uAwake, uTrust, uFright, uTension, uSurge;
uniform vec4 uWho; // x, y, how much they are there, how close
uniform vec3 uC[4];
uniform int uFrom, uTo; uniform float uMix, uSeedFrom, uSeedTo; uniform vec2 uOrigin;
uniform sampler2D uEcho, uWords; uniform float uClean;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; mat2 m = mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){ s += a*noise(p); p = m*p; a *= .5; } return s; }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d*clamp(dot(p - a, d)/dot(d, d), 0., 1.)); }
// Colors: ink() goes through the whole palette, neon() only through its bright part.
vec3 ink(float t){ t = fract(t)*4.; float f = smoothstep(0., 1., fract(t));
  return t < 1. ? mix(uC[0], uC[1], f) : t < 2. ? mix(uC[1], uC[2], f) : t < 3. ? mix(uC[2], uC[3], f) : mix(uC[3], uC[0], f); }
vec3 neon(float t){ t = fract(t)*3.; float f = smoothstep(0., 1., fract(t));
  vec3 pale = mix(mix(uC[1], uC[2], .5), uC[3], .3);
  return t < 1. ? mix(uC[1], uC[2], f) : t < 2. ? mix(uC[2], pale, f) : mix(pale, uC[1], f); }
vec2 middle(){ return vec2(0., uSize.y*.5); }

vec4 sky(vec2 p, float s){
  vec2 k = p*.4 + s*20.;
  vec2 q = vec2(fbm(k + vec2(0., uFlow*.05)), fbm(k + vec2(5.2, 1.3) - uFlow*.03));
  float f = fbm(k + 2.4*q), vein = pow(1. - abs(2.*f - 1.), 7.);
  vec3 c = mix(uC[0], uC[1], smoothstep(.25, .7, f))*(.35 + 1.1*vein);
  vec2 g = floor(p*36.); float h = hash(g);
  c += uC[3]*step(.975, h)*pow(.5 + .5*sin(uTime*(1. + 2.*hash(g + 9.)) + h*400.), 4.)*.8;
  return vec4(c, smoothstep(.3, .75, f)*.8);
}

// Tissue: cells with a nucleus that turns toward the person, beating like small hearts.
vec4 cells(vec2 p, float s){
  float size = mix(.75, 1.15, s); vec2 k = p/size, i = floor(k), best = vec2(0.); float a = 9., b = 9., id = 0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = i + vec2(x, y); float h = hash(g + s*50.);
    vec2 c = g + .5 + .36*vec2(sin(uFlow*.22 + h*40.), cos(uFlow*.19 + h*70.)); float d = length(k - c);
    if(d < a){ b = a; a = d; id = h; best = c; } else if(d < b) b = d; }
  float edge = smoothstep(.16, .02, b - a);
  vec2 toward = uWho.xy/size - best; toward *= .2*uWho.z/max(length(toward), 1.);
  float beatIt = .5 + .5*sin(uTime*(1.2 + id) + id*30.)*(1. - uAwake) + uBeat*uAwake*step(.5, fract(id*7. + floor(uBeats)*.5));
  float core = smoothstep(.24 + .1*beatIt, .08, length(k - best - toward));
  vec3 c = ink(id*.5 + .1)*(.16 + .3*(1. - a)) + neon(id + uFlow*.01)*(edge*.75 + core*(.5 + .6*beatIt));
  return vec4(c, clamp((1. - 1.25*a)*(.55 + .45*beatIt) + core*.35, 0., 1.));
}

// Molten, iridescent. The light slides over real slopes, because the panels follow the same surface.
float melt(vec2 p, float s){ p = p*.75 + s*9.; float t = uFlow*.16;
  for(float i=1.;i<5.;i++){ p.x += .62/i*sin(i*1.5*p.y + t + i); p.y += .62/i*cos(i*1.4*p.x + t*1.1); }
  return .5 + .5*sin(p.x + p.y); }
vec4 liquid(vec2 p, float s){
  float h = melt(p, s), e = .03; vec2 n = vec2(melt(p + vec2(e,0), s) - h, melt(p + vec2(0,e), s) - h)/e;
  float shine = pow(max(0., 1. - abs(n.x*.5 - n.y*.7 - .25)), 8.);
  vec3 film = neon(h*.7 + n.x*.18 + n.y*.12 + uFlow*.01);
  vec3 c = film*(.12 + .55*h*h) + ink(h*.5)*.18 + mix(film, uC[3], .7)*shine*(.45 + .5*uHeart);
  return vec4(c, h);
}

// Falling light that opens around the person, like water around a stone.
vec4 rain(vec2 p, float s){
  float dx = p.x - uWho.x, R = .75*uWho.z*smoothstep(3.1, 1.6, p.y), inside = smoothstep(R, R - .12, abs(dx))*step(.02, R);
  float x = uWho.x + sign(dx)*sqrt(max(dx*dx - R*R, 0.));
  float v = 0.; vec3 c = uC[0]*.25;
  for(float k=0.;k<3.;k++){ float w = .055 + .05*k, id = floor(x/w), h = hash(vec2(id, k + s*9.));
    float y = fract(p.y*(.16 + .05*k) + uFlow*(.05 + .07*h) + h*9.);
    float drop = pow(1. - y, 14.)*smoothstep(.5, .2, abs(fract(x/w) - .5)); v += drop; c += neon(h*.6 + k*.2 + p.y*.08)*drop*1.1; }
  float rim = exp(-pow((abs(dx) - R)/.16, 2.))*uWho.z*smoothstep(3.1, 1.6, p.y);
  float sheet = noise(vec2(x*1.6, p.y*.5 + uFlow*.25));
  c = c*(1. - .9*inside) + neon(p.y*.15 + uFlow*.02)*(rim*.8 + sheet*sheet*.22*(1. - inside));
  return vec4(c, clamp(sheet*.55*(1. - inside) + rim*.9 + v*.25, 0., 1.));
}

// A head that turns to the person and sings with the melody. Its depth is the panels' depth.
float blend(float a, float b, float k){ float h = clamp(.5 + .5*(b - a)/k, 0., 1.); return mix(b, a, h) - k*h*(1. - h); }
float ball(vec3 p, vec3 r){ float k = length(p/r); return k*(k - 1.)/length(p/(r*r)); }
float rod(vec3 p, vec3 a, vec3 b, float r){ vec3 d = b - a; return length(p - a - d*clamp(dot(p - a, d)/dot(d, d), 0., 1.)) - r; }
float mouth(){ return .02 + .13*smoothstep(.25, .9, uHeart)*uAwake + .1*uSurge; }
float head(vec3 q){
  vec3 m = vec3(abs(q.x), q.yz); float o = mouth();
  float d = ball(q - vec3(0., .16, -.05), vec3(.74, .88, .84));
  d = blend(d, ball(q - vec3(0., -.42 - o*.4, .14), vec3(.5, .56, .6)), .22);
  d = blend(d, ball(m - vec3(.4, -.16, .42), vec3(.2, .2, .22)), .16);
  d = -blend(-d, ball(m - vec3(.29, .13, .84), vec3(.21, .13, .2)), .1);
  d = blend(d, rod(m, vec3(.1, .27, .76), vec3(.44, .3, .6), .05), .1);
  d = blend(d, rod(q, vec3(0., .2, .74), vec3(0., -.12, .93), .05), .1);
  d = blend(d, ball(m - vec3(.07, -.16, .83), vec3(.08, .065, .1)), .06);
  d = -blend(-d, ball(q - vec3(0., -.46 - o*.5, .8), vec3(.2, .02 + o, .3)), .04);
  d = blend(d, rod(m, vec3(0., -.4, .8), vec3(.18, -.45 - o*.3, .68), .036), .04);
  d = blend(d, rod(m, vec3(0., -.51 - o, .78), vec3(.17, -.47 - o*.5, .68), .044), .04);
  d = min(d, length(m - vec3(.29, .12, .55)) - .165);
  return blend(d, rod(q, vec3(0., -.9, -.15), vec3(0., -1.6, -.2), .33), .15);
}
vec4 face(vec2 p, float s){
  float at = mix(0., clamp(uWho.x*.35, -1.2, 1.2), uWho.z), turn = clamp((uWho.x - at)*.22, -.55, .55)*uWho.z + .18*sin(uTime*.31)*(1. - uWho.z);
  vec3 o = vec3((p - middle() - vec2(at, .05*sin(PI*uBeats)*uAwake))/2., 2.); o.y += .06;
  mat2 yaw = rot(-turn), nod = rot(.05*sin(uTime*.5) - .08*uTension); float t = 0., d = 1.; vec3 q = o;
  for(int i=0;i<44;i++){ q = o - vec3(0., 0., t); q.xz = yaw*q.xz; q.yz = nod*q.yz; d = head(q); if(d < .003 || t > 3.2) break; t += d*.85; }
  vec3 back = neon(length(p - middle())*.12 - uBeats*.06)*.10*(.4 + .6*noise(p*1.3 + uFlow*.1));
  if(d > .02) return vec4(back, .05);
  vec2 e = vec2(.012, -.012);
  vec3 n = normalize(e.xyy*head(q + e.xyy) + e.yyx*head(q + e.yyx) + e.yxy*head(q + e.yxy) + e.xxx*head(q + e.xxx));
  float left = max(0., dot(n, normalize(vec3(-.9, .3, .35)))), right = max(0., dot(n, normalize(vec3(.95, -.1, .3)))), top = max(0., dot(n, normalize(vec3(.1, .8, .6))));
  vec3 c = neon(.05 + s)*left*left*.95 + neon(.45 + s)*right*right*.95 + neon(.75 + s)*top*.2 + uC[0]*.12;
  c += neon(.3 + s)*pow(1. - max(0., n.z), 3.)*.5;
  // Lines of equal depth run inward over the skin.
  float line = fract(q.z*7. + uFlow*.09); c += neon(q.y*.4 + s)*smoothstep(.12, 0., abs(line - .5))*.3*(.4 + uDetail);
  vec3 eye = vec3(sign(q.x)*.29, .12, .55), look = normalize(vec3(clamp((uWho.x - at)*.12, -.3, .3)*uWho.z, -.02, 1.));
  if(length(q - eye) < .185){ float k = dot(normalize(q - eye), look); c = mix(c*.4, uC[3]*1.1, smoothstep(.9, .925, k)*(1. - smoothstep(.972, .985, k))); }
  return vec4(c, clamp((2. - t + .25)/1.2, 0., 1.));
}

// Eyes that follow the person. Lids, iris, and pupil all have depth.
vec4 eye(vec2 q, vec2 size, vec2 gaze, float open, float id){
  float x = q.x/size.x, lid = open*size.y*max(0., 1. - x*x), in_ = smoothstep(0., .05*size.y, lid - abs(q.y));
  float R = size.y*.78; vec2 g = q - gaze*size*vec2(.38, .2); float r = length(g)/R, a = atan(g.y, g.x);
  float pupil = mix(.3, .52, uSub)*mix(1., .5, uFright) + .06*uBeat;
  float fiber = noise(vec2(a*9., r*3. - uFlow*.12 + id))*.6 + noise(vec2(a*24., r*2.))*.5;
  vec3 iris = mix(neon(id + r*.5), neon(id + .4), fiber)*(.35 + 1.1*fiber)*smoothstep(1., .86, r)*smoothstep(pupil - .02, pupil + .05, r);
  vec3 c = (mix(uC[1], uC[3], .35)*.24*(1. - .6*abs(x))*smoothstep(.94, 1.05, r) + iris + uC[3]*smoothstep(.13, .07, length(g/R - vec2(-.28, .34))))*in_;
  float rim = exp(-pow((abs(q.y) - lid)/(.07*size.y), 2.))*step(abs(x), 1.); c += neon(id + .15)*rim*.6;
  float shape = in_*mix(.45, 1., sqrt(max(0., 1. - r*r)))*(r < pupil ? .8 : 1.);
  return vec4(c, max(shape, rim*.35));
}
vec4 eyes(vec2 p, float s){
  float wide = mix(1., 1.25, uFright); vec2 who = uWho.z > .02 ? uWho.xy : vec2(3.*sin(uTime*.4), 2.);
  if(s < .5){ float blink = 1. - .97*exp(-pow((mod(uTime + s*30., 6.3) - 3.)*8., 2.));
    vec2 q = p - middle(); return eye(q, vec2(3.7, 1.75), clamp((who - middle())/vec2(2.6, 2.5), -1., 1.), .95*blink*wide, s) + vec4(uC[0]*.12, 0.); }
  vec2 size = s < .78 ? vec2(uSize.x/3., uSize.y/2.) : vec2(uSize.x/5., uSize.y/4.), k = vec2(p.x + uSize.x*.5, p.y)/size, i = floor(k);
  float h = hash(i + 3.), blink = 1. - .97*exp(-pow((mod(uTime + h*40., 4. + 3.*h) - 2.)*8., 2.));
  vec2 c = (i + .5)*size - vec2(uSize.x*.5, 0.);
  // They open one after another.
  float awake_ = smoothstep(0., .25, uMix*1.3 - h*.8);
  return eye(p - c, size*vec2(.46, .40), clamp((who - c)/1.8, -1., 1.), .95*blink*awake_*wide, h) + vec4(uC[0]*.12, 0.);
}

vec4 words(vec2 p, float s){
  float t, y = p.y/uSize.y; vec3 c; vec2 uv;
  if(s < .62){ uv = (p - middle())/vec2(uSize.x*.96, uSize.x*.36)/(1. + .05*uBeat + .12*uSurge) + .5; }
  else { float row = floor(y*3.), way = mod(row, 2.)*2. - 1.; uv = vec2(fract(p.x/4. + way*uFlow*.035 + row*.37), fract(y*3.)); }
  t = texture2D(uWords, uv).r*step(0., uv.y)*step(uv.y, 1.)*step(0., uv.x)*step(uv.x, 1.);
  c = mod(floor(uBeats*.25), 4.) < 3. ? uC[3] : uC[2];
  return vec4(c*t, .95*t);
}

// People made of light, dancing on the beat. Poses come from the beat count, so nobody moves alike.
float turn_(float k, float n){ return hash(vec2(floor(k), n)); }
float body(vec2 q, float b, float id){
  float step_ = floor(b), f = smoothstep(.1, .75, fract(b)), sway = sin(PI*b);
  vec2 hip = vec2(.1*sway, .93 - .06*abs(cos(PI*b))), chest = hip + vec2(-.05*sway, .43), top = chest + vec2(.05*sin(PI*b + 1.), .29);
  float d = length((q - top)*vec2(1.15, 1.)) - .125; d = min(d, seg(q, hip, chest) - .125); d = min(d, seg(q, chest + vec2(-.15, .02), chest + vec2(.15, .02)) - .07);
  for(float i=-1.;i<2.;i+=2.){
    float lift = i > 0. ? max(0., sin(PI*b)) : max(0., -sin(PI*b));
    vec2 foot = vec2(i*.24, .05 + .16*lift*uAwake), knee = mix(hip, foot, .5) + vec2(i*(.07 + .12*lift), .05*lift);
    d = min(d, min(seg(q, hip + vec2(i*.07, 0.), knee) - .075, seg(q, knee, foot) - .055));
    float n = id*7. + i, u = mix(turn_(step_, n), turn_(step_ + 1., n), f), v = mix(turn_(step_, n + .5), turn_(step_ + 1., n + .5), f);
    float up = mix(-1.1, 1.25, u), more = up + mix(-.3, 1.6, v); vec2 sh = chest + vec2(i*.17, .03), el = sh + .27*vec2(i*cos(up), sin(up)), ha = el + .27*vec2(i*cos(more), sin(more));
    d = min(d, min(seg(q, sh, el) - .05, seg(q, el, ha) - .042));
  }
  return d;
}
vec4 dancers(vec2 p, float s){
  float many = s < .35 ? 1. : s < .7 ? 3. : 5., tall = many < 2. ? 2.35 : many < 4. ? 2.05 : 1.6, gap = uSize.x/many;
  float i = clamp(floor((p.x + uSize.x*.5)/gap), 0., many - 1.); vec3 c = uC[0]*.12; float shape = 0.;
  for(float k=-1.;k<2.;k++){ float j = i + k; if(j < 0. || j >= many) continue;
    vec2 at = vec2((j + .5)*gap - uSize.x*.5, .22); if(many < 2.) at.x = mix(0., clamp(uWho.x, -2.4, 2.4), uWho.z*.8);
    vec2 q = (p - at)/tall; float id = j + floor(s*90.);
    float ghost = body(q - vec2(.10, 0.), uBeats - .35, id), d = body(q, uBeats, id);
    c += neon(j*.23 + .5)*(smoothstep(.02, 0., ghost)*.12 + exp(-abs(ghost)*60.)*.3)*step(0., d);
    float in_ = smoothstep(.012, -.012, d), wave = .5 + .5*sin(q.y*9. - uFlow*.9);
    c = mix(c, neon(j*.23 + q.y*.35 - uBeats*.05)*(.35 + .5*wave), in_) + neon(j*.23 + .2)*exp(-abs(d)*38.)*(.6 + .4*uBeat);
    shape = max(shape, smoothstep(.08, -.06, d)); }
  c += neon(uBeats*.06)*exp(-p.y*3.)*(.2 + .5*uBeat);
  return vec4(c, shape);
}

vec4 kaleido(vec2 p, float s){
  vec2 q = p - mix(middle(), uWho.xy, .4*uWho.z); float n = 6. + 2.*floor(s*4.), r = length(q), a = atan(q.y, q.x) + uFlow*.03;
  float w = 2.*PI/n; a = abs(mod(a, w) - w*.5); q = r*vec2(cos(a), sin(a)); vec3 c = vec3(0.); float sum = 0.;
  for(float i=0.;i<5.;i++){ q = abs(q) - vec2(.62, .34)*(1. + .12*uSub); q = rot(.55 + .035*uFlow + s*3.)*q;
    float d = abs(length(q) - .34 - .1*i), g = .022/(d + .022); sum += g; c += neon(i*.19 + r*.12 - uBeats*.0625)*g*.42; }
  c += ink(r*.2 - uFlow*.02)*.12;
  return vec4(c, clamp(sum*.42 + .3*exp(-r*r)*uBeat, 0., 1.));
}

// Each tile is a few whole panels, so color, shape, and movement share the same edges.
vec4 blocks(vec2 p, float s){
  if(s < .4){ float w = uPanel*2., x = (floor(abs(p.x)/w) + .5)*w/(uSize.x*.5)*4.;
    float v = x < 1. ? mix(uSub, uDrive, x) : x < 2. ? mix(uDrive, uHeart, x - 1.) : x < 3. ? mix(uHeart, uDetail, x - 2.) : mix(uDetail, uAir, x - 3.);
    float h = (.12 + .85*v)*uSize.y, row = (floor(p.y/uPanel) + .5)*uPanel, on = smoothstep(h + uPanel*1.6, h - uPanel*1.6, row), cap = exp(-pow((row - h)/(uPanel*.7), 2.));
    vec2 f = abs(fract(vec2(p.x/w, p.y/uPanel)) - .5); float tile = smoothstep(.49, .43, f.x)*smoothstep(.49, .40, f.y);
    return vec4((neon(row/uSize.y*.6 + x*.05 + uBeats*.03)*on*.62 + uC[3]*cap*.6)*tile + uC[0]*.1, clamp(on*(.35 + .65*row/max(h, .1)) + cap*.4, 0., 1.)); }
  float size = uPanel*(s < .75 ? 4. : 2.); vec2 k = p/size, i = floor(k), f = fract(k) - .5; float h = hash(i + s*30.), clock = uBeats*.25 + h, now = floor(clock), go = smoothstep(0., .14, fract(clock));
  float a = hash(i + now*1.7), b = hash(i + (now - 1.)*1.7), kind = hash(i + now*2.3 + 5.); f = rot(floor(a*4.)*PI*.5 + (1. - go)*PI*.5)*f; float m;
  if(kind < .3) m = smoothstep(.01, -.01, length(f + .5) - 1.); else if(kind < .5) m = smoothstep(.01, -.01, f.x + f.y);
  else if(kind < .7) m = smoothstep(.01, -.01, length(f) - .38); else if(kind < .85) m = smoothstep(.01, -.01, abs(f.x) - .16); else m = 1.;
  vec3 c = mix(ink(a*.3)*.25, neon(a + .3)*.75, m*go);
  return vec4(c, mix(b, a, go)*(.55 + .45*m));
}

vec4 tunnel(vec2 p, float s){
  vec2 q = p - mix(middle(), uWho.xy, .65*uWho.z); float n = s < .3 ? 3. : s < .6 ? 4. : s < .8 ? 6. : 48.;
  q = rot(uFlow*.035 + .22*log(length(q) + .2))*q; float w = 2.*PI/n, a = atan(q.y, q.x) + PI, r = cos(floor(.5 + a/w)*w - a)*length(q);
  float l = log(max(r, .04))*1.5 - uBeats*.5, id = floor(l), f = fract(l), band = smoothstep(0., .05, f)*smoothstep(.42, .2, f), thin = smoothstep(.04, 0., abs(f - .7));
  float far = smoothstep(.05, .9, r);
  vec3 c = neon(id*.21)*(band*.8 + thin*.5)*(.25 + .75*far) + uC[3]*exp(-r*r*14.)*(.3 + .8*uBeat) + uC[0]*.1;
  return vec4(c, clamp(band*(.35 + .65*far) + .12*far, 0., 1.));
}

// Blades of light crossing the wall. The panels rise under them and sink behind them.
vec4 lines(vec2 p, float s){
  float n = floor(uBeats/16.) + floor(s*40.), a = floor(hash(vec2(n, 2.))*8.)*PI*.25; vec2 d = vec2(cos(a), sin(a)), q = p - middle();
  float k = dot(q, d)/2.3 - uBeats*.5, id = floor(k), f = fract(k), tail = f*f*f*f, blade = smoothstep(.93, .965, f)*smoothstep(1., .985, f);
  vec3 c = neon(id*.37)*(tail*.5) + mix(neon(id*.37), uC[3], .6)*blade*1.2;
  float k2 = dot(q, vec2(-d.y, d.x))/3.2 - uBeats*.25, f2 = fract(k2), more = smoothstep(.35, .7, uDrive), t2 = pow(f2, 9.);
  c += neon(floor(k2)*.29 + .4)*(t2*.35 + smoothstep(.95, .975, f2)*smoothstep(1., .99, f2))*more;
  return vec4(c + uC[0]*.08, clamp(tail + .6*t2*more, 0., 1.));
}

// ---- Clean images: sharp edges, black around them, no haze ----

// A real moon. The person is its sun: walking past it moves the light, and its phases with it.
float craters(vec3 q){ float h = 0., size = 1.;
  for(float k=0.;k<5.;k++){ vec3 i = floor(q), f = q - i;
    for(int z=0;z<2;z++) for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec3 g = i + vec3(x, y, z); float a = hash(g.xy + g.z*7.31 + k*3.), b = hash(g.yz + g.x*5.17 + k*5.);
      float d = length(q - g - .25*(vec3(a, b, fract(a*17.)) - .5))/(.16 + .28*b*b);
      if(a > .35) h += size*(smoothstep(1., .55, d)*-.5 + .32*exp(-pow((d - 1.)/.16, 2.)))*(.16 + .28*b*b); }
    q = q*1.93 + 11.7; size *= .56; }
  return h; }
vec4 moon(vec2 p, float s){
  float R = 1.62 + .05*uSub; vec2 o = p - middle() - vec2(sin(uTime*.07 + s*6.)*uSize.x*.2, 0.); float r = length(o);
  vec3 stars = uC[3]*step(.9985, hash(floor(p*50.)))*.5;
  if(r > R) return vec4(stars, 0.);
  vec3 n = vec3(o, sqrt(R*R - r*r))/R, q = n; q.xz = rot(uTime*.05 + s*9.)*q.xz; q = q*2.3 + s*20.;
  float e = .012, h = craters(q); vec3 slope = vec3(craters(q + vec3(e,0,0)), craters(q + vec3(0,e,0)), craters(q + vec3(0,0,e))) - h;
  slope.xz = rot(-uTime*.05 - s*9.)*slope.xz;
  vec3 bent = normalize(n - (slope - n*dot(slope, n))/e*.42);
  float away = mix(sin(uTime*.12)*2.4, (uWho.x - (p.x - o.x))*.75, uWho.z);
  vec3 sun = normalize(vec3(sin(clamp(away, -2.6, 2.6)), .25, cos(clamp(away, -2.6, 2.6))));
  float day = max(0., dot(bent, sun))*smoothstep(-.05, .12, dot(n, sun)), seas = smoothstep(.35, .7, fbm(q.xy*.6 + q.z*.5));
  vec3 c = vec3(.86, .85, .82)*mix(1., .5, seas)*(.85 + .5*h)*day*1.05 + vec3(.008, .01, .016);
  return vec4(mix(c, stars, smoothstep(R - .012, R, r)), n.z);
}

// Polished balls that jump on the beat and reflect the room, the floor, and each other.
vec3 studio(vec3 d){ vec3 c = mix(vec3(.16, .18, .24), vec3(.02, .025, .04), smoothstep(0., .7, d.y));
  if(d.y < 0.) c = vec3(.02)*smoothstep(-.9, 0., d.y);
  vec2 a = d.xz/max(d.y, .02); if(d.y > .15) c += vec3(1.25)*smoothstep(.02, 0., max(abs(a.x + .5) - .55, abs(a.y - .35) - .3));
  c += vec3(.9, .95, 1.)*.8*smoothstep(.02, 0., max(abs(d.x - .88) - .07, abs(d.y - .1) - .5)) + vec3(.1, .3, 1.)*1.2*smoothstep(.02, 0., max(abs(d.x + .9) - .05, abs(d.y - .1) - .5));
  return c; }
vec4 one(float i, float s){ float r = mix(.42, .78, hash(vec2(i, s*31.))), way = s < .5 ? 1. : -1., x = (fract(i*.2 + uBeats*.03*way + s) - .5)*(uSize.x + 2.);
  float k = fract(uBeats*.5 + (mod(i, 2.) < 1. ? 0. : .5)), up = 4.*k*(1. - k)*mix(.15, 1.5, uAwake)*(1. - .7*uTension);
  // They hop over the person.
  up += 1.2*uWho.z*exp(-pow(x - uWho.x, 2.)/.5);
  return vec4(x, .12 + r + up, 0., r); }
vec4 balls(vec2 p, float s){
  float best = -9., id = -1.; vec3 n; vec4 b[5];
  for(int i=0;i<5;i++){ b[i] = one(float(i), s); b[i].z = (hash(vec2(float(i), s)) - .5)*.8; vec2 o = p - b[i].xy; float z = b[i].w*b[i].w - dot(o, o);
    if(z > 0. && b[i].z + sqrt(z) > best){ best = b[i].z + sqrt(z); id = float(i); n = vec3(o, sqrt(z))/b[i].w; } }
  if(id < 0.) { // the floor keeps a thin, sharp line
    return vec4(vec3(.55)*smoothstep(.02, .01, abs(p.y - .09)), 0.); }
  vec3 at = vec3(p, best), d = reflect(vec3(0., 0., -1.), n), c = studio(d); float t = 99.; vec3 m = n;
  for(int i=0;i<5;i++){ if(float(i) == id) continue; vec3 o = at - b[i].xyz; float k = dot(o, d), q = k*k - dot(o, o) + b[i].w*b[i].w; if(q > 0. && -k - sqrt(q) > 0. && -k - sqrt(q) < t){ t = -k - sqrt(q); m = (o + d*t)/b[i].w; } }
  if(t < 99.) c = studio(reflect(d, m))*.8;
  float rim = pow(1. - n.z, 4.), kind = mod(id + floor(s*7.), 3.);
  if(kind > .5){ vec3 paint = kind < 1.5 ? vec3(.015, .09, .85) : vec3(.95, .09, .05); c = paint*(.08 + .95*max(0., dot(n, normalize(vec3(-.4, .7, .6))))) + c*(.05 + .8*rim); }
  return vec4(c, clamp(.25 + .75*n.z, 0., 1.));
}

// Koi seen from above, on black water. They come to whoever stands still, and scatter in fear.
vec2 path(float t, float i, float s){ vec2 free = vec2(sin(t*.31 + i*2.1 + s*9.)*uSize.x*.42, .5*uSize.y + sin(t*.47 + i*1.3)*uSize.y*.32);
  float a = t*.55 + i*2.1; vec2 near = uWho.xy + (.95 + .5*uFright*3.)*vec2(cos(a)*1.25, sin(a)); return mix(free, near, .8*uWho.z*step(i, 1.5)); }
vec4 koi(vec2 p, float s){
  vec3 c = vec3(0.); float shape = 0., t = uFlow*.55 + 40.*s;
  for(float i=0.;i<4.;i++){
    vec2 a = path(t, i, s), v = path(t + .05, i, s) - a; float L = 1.05 + .45*hash(vec2(i, s*7.)); if(length(p - a) > L*1.5) continue;
    v = normalize(v + 1e-5); vec2 q = p - a; q = vec2(dot(q, v), dot(q, vec2(-v.y, v.x)))/L; // x: nose at .5, tail behind
    float back = .5 - q.x; q.y -= .075*back*back*1.3*sin(back*4.2 - t*5. + i); float u = clamp(back, 0., 1.);
    float half_ = .135*pow(sin(PI*pow(clamp(u*.98 + .015, 0., 1.), .62)), .8)*(1. - .25*u), px = .004;
    float in_ = smoothstep(px, -px, abs(q.y) - half_)*step(0., back)*step(back, 1.);
    // Fins: thin veils with rays.
    vec2 f = vec2(back - .27, abs(q.y) - .10); float fa = atan(f.y, f.x), fr = length(f), beat = .1*sin(t*2.5 + i);
    float fin = smoothstep(px, -px, fr - .19*sin(clamp((fa + .12 - beat)/1.15, 0., 1.)*PI))*(1. - in_);
    vec2 g = vec2(back - .93, q.y); float ga = atan(g.y, g.x), gr = length(g), tail = smoothstep(px, -px, gr - .34*(.55 + .45*abs(sin(ga*2.4)))*smoothstep(.62, .5, abs(ga)))*step(0., g.x)*(1. - in_);
    float rays = max(fin*(.35 + .4*smoothstep(.3, .7, .5 + .5*sin(fa*46.))), tail*(.35 + .4*smoothstep(.3, .7, .5 + .5*sin(ga*52.))));
    float spot = smoothstep(.47, .5, fbm(vec2(back*3.6 + i*13. + s*30., q.y*7. + i*5.)) + .06*sin(i*4.)), dark = smoothstep(.635, .65, noise(vec2(back*8. + i*31., q.y*14.)));
    vec3 skin = mix(vec3(.95, .92, .86), i == 2. ? vec3(.95, .62, .12) : vec3(1., .24, .045), spot); skin = mix(skin, vec3(.02, .02, .03), dark*step(1., i));
    float round_ = sqrt(max(0., 1. - pow(q.y/max(half_, .001), 2.)));
    vec2 k = vec2(back*46., q.y*46. + .5*mod(floor(back*46.), 2.)); float scale = smoothstep(.42, .5, length(fract(k) - vec2(.2, .5)));
    vec3 fish = skin*(.22 + .78*round_)*(1. - .28*scale*smoothstep(.2, .3, back)*smoothstep(.95, .8, back)) + vec3(.55)*smoothstep(.05, .0, abs(q.y/max(half_, .001) - .32))*round_*smoothstep(.02, .2, back)*smoothstep(.9, .5, back)*.5;
    vec2 eye = vec2(back - .115, abs(q.y) - .062); fish = mix(fish, vec3(.01), smoothstep(.017, .013, length(eye))); fish += smoothstep(.006, .003, length(eye + vec2(.004, .004)));
    c = mix(c, vec3(.95, .93, .9)*.8, rays*.75*(1. - in_)); c = mix(c, fish, in_); shape = max(shape, max(in_*round_, rays*.4)); }
  return vec4(c, shape);
}

${ov}
vec4 scene(int id, vec2 p, float s){
  if(id >= 20) return id == 20 ? abyss(p, s) : id == 21 ? hide(p, s) : id == 22 ? gaze_(p, s) : id == 23 ? city(p, s) : rise(p, s);
  if(id == 12) return vec4(0.); if(id == 13) return moon(p, s); if(id == 14) return balls(p, s); if(id == 15) return koi(p, s);
  if(id == 0) return sky(p, s); if(id == 1) return cells(p, s); if(id == 2) return liquid(p, s); if(id == 3) return rain(p, s);
  if(id == 4) return face(p, s); if(id == 5) return eyes(p, s); if(id == 6) return words(p, s); if(id == 7) return dancers(p, s);
  if(id == 8) return kaleido(p, s); if(id == 9) return blocks(p, s); if(id == 10) return tunnel(p, s); return lines(p, s);
}

void main(){
  vec2 p = vec2((vUv.x - .5)*uSize.x, vUv.y*uSize.y);
  // Fear tears it into slipping rows.
  float deep = mix(step(20., float(uFrom)), step(20., float(uTo)), smoothstep(0., .6, uMix));
  p.x += (1. - deep)*uFright*uFright*.9*(noise(vec2(floor(vUv.y*uGrid.y)*3.1, uTime*2.)) - .5);
  // A new scene spreads from its center of attention, panel by panel. Each panel draws back as it changes.
  vec2 cell = floor(vUv*uGrid), at = vec2((cell.x + .5)/uGrid.x - .5, (cell.y + .5)/uGrid.y)*uSize;
  float m = smoothstep(0., .2, uMix*1.45 - length(at - uOrigin)*.13 - hash(cell)*.12);
  vec4 c = m < 1. ? scene(uFrom, p, uSeedFrom) : vec4(0.);
  if(m > 0.) c = mix(c, scene(uTo, p, uSeedTo), m);
  float under = mix(step(20., float(uFrom)), step(20., float(uTo)), m); if(under > .01) c = armsOver(c, p, under);
  c.a = clamp(c.a, 0., 1.)*(1. - mix(.8, .3, deep)*sin(PI*m));
  // Only when a camera sees movement but no body.
  float e = texture2D(uEcho, vUv).r*(1. - uClean)*.6; c.rgb += neon(e*.5 + vUv.y*.4 + uBeats*.03)*e*.35; c.a = max(c.a, e);
  c.rgb *= mix((.85 + .25*uBeat*uAwake + .5*uSurge)*(1. - .55*uTension), 1., max(uClean, deep));
  c.rgb = min(max(c.rgb, 0.), 1.4);
  // Keep red below the saturated level that flash guidelines warn about.
  c.gb += max(0., c.r*.28 - c.g - c.b)*.5;
  gl_FragColor = c;
}`,cv=`
varying vec2 vUv; uniform sampler2D uImage; uniform vec2 uGrid; uniform float uLevel;
void main(){ gl_FragColor = clamp(texelFetch(uImage, ivec2(vUv*uGrid), int(uLevel)), 0., 1.); }`,hv=`
attribute vec4 aLine; attribute vec4 aInk; uniform vec2 uSize; uniform float uPixel;
varying vec2 vAt; varying float vLong, vHalf; varying vec3 vInk;
void main(){
  vec2 d = aLine.zw - aLine.xy; float l = length(d); vec2 x = l > 1e-5 ? d/l : vec2(1., 0.), y = vec2(-x.y, x.x);
  vHalf = aInk.x*.5; vLong = l; vInk = aInk.yzw; float r = vHalf + uPixel;
  vAt = vec2(mix(-r, l + r, position.x + .5), position.y*2.*r);
  vec2 p = aLine.xy + x*vAt.x + y*vAt.y; gl_Position = vec4(p.x/uSize.x*2., p.y/uSize.y*2. - 1., 0., 1.); }`,uv=`
uniform float uPixel; varying vec2 vAt; varying float vLong, vHalf; varying vec3 vInk;
void main(){ float d = length(vec2(vAt.x - clamp(vAt.x, 0., vLong), vAt.y)) - vHalf;
  float a = clamp(.5 - d/uPixel, 0., 1.); gl_FragColor = vec4(vInk*a, a); }`,Ii={w:128,h:72},Ic=2.6,un=1/120,Do=[[19,19,.086],[19,17,.036],[5,6,.036],[17,18,.088],[5,11,.046],[6,12,.046],[11,12,.066],[5,7,.034],[7,9,.027],[6,8,.034],[8,10,.027],[11,13,.064],[13,15,.042],[12,14,.064],[14,16,.042]],Oi=Do.length,Dr=26,Ca=[.5,0,0,0,0,.35,.35,.6,.6,1.2,1.2,.3,.3,.4,.4,.5,.5],fv=Or();class dv{height=new Float32Array(Ii.w*Ii.h);parts=new Float32Array(Oi*4);moves=new Float32Array(Oi*4);thick=Do.map(e=>e[2]*Mt);box=[0,0,0,0];room=new Float32Array(0);wave=new Float32Array(0);there=0;energy=0;x=0;skin=new Float32Array(Ii.w*Ii.h);rate=new Float32Array(Ii.w*Ii.h);layout={cols:1,rows:1,panel:1};W=1;H=1;near=0;wasThere=!1;walk=0;approach=0;left=0;fit(e){this.layout=e,this.W=e.cols*e.panel,this.H=e.rows*e.panel,this.room=new Float32Array(e.cols*e.rows),this.wave=new Float32Array(e.cols*e.rows),this.height.fill(0),this.skin.fill(0),this.rate.fill(0)}feel(e,t,i){const n=Mn(e,this.layout),r=e.present,a=r&&this.wasThere;this.there=ne(this.there,r?1:0,r?.35:.8,i),this.walk=ne(this.walk,a?de((n-this.x)/i,-4,4):0,.06,i),this.approach=ne(this.approach,a?de((e.closeness-this.near)*3.6/i,-3,3):0,.1,i),this.wasThere=r,r&&(this.x=n,this.near=e.closeness);const o=r?Math.max(e.body?.energy??0,de(e.speed*1.5)):0;this.energy=ne(this.energy,o,o>this.energy?.08:.5,i);const l=e.body?.joints??fv;if(r){this.outline(l);for(const c of e.body?.moves??[])c.kind==="clap"&&this.press(this.x+c.x*Mt,c.y*Mt,.35,9),c.kind==="jump"&&this.press(this.x,.2,.7,9);l.forEach((c,h)=>{if(!Ca[h])return;const f=Math.max(0,Math.hypot(c.vx+this.walk,c.vy)-.18),u=Ca[h]*(Math.min(f,4)*40+Math.max(0,this.approach-.15)*22);u>0&&this.press(this.x+c.x*Mt,c.y*Mt,.26,u*i),t>0&&this.press(this.x+c.x*Mt,c.y*Mt,.3,Ca[h]*5*t)})}for(this.left+=Math.min(i,.1);this.left>=un;this.left-=un)this.flow();this.tell(i)}outline(e){const t=(u,d)=>({x:(e[u].x+e[d].x)/2,y:(e[u].y+e[d].y)/2,vx:(e[u].vx+e[d].vx)/2,vy:(e[u].vy+e[d].vy)/2}),i=t(5,6),n=t(11,12),r=t(3,4),a=u=>u===17?i:u===18?n:u===19?{...r,x:(r.x+e[0].x)/2,y:r.y+.02}:e[u],o=this.parts;let l=99,c=99,h=-99,f=-99;Do.forEach(([u,d],g)=>{[a(u),a(d)].forEach((M,m)=>{const p=o[g*4+m*2]=this.x+M.x*Mt,_=o[g*4+m*2+1]=M.y*Mt;this.moves[g*4+m*2]=M.vx*Mt+this.walk,this.moves[g*4+m*2+1]=M.vy*Mt,l=Math.min(l,p),h=Math.max(h,p),c=Math.min(c,_),f=Math.max(f,_)})}),[l-.6,c-.6,h+.6,f+.6].forEach((u,d)=>{this.box[d]=u})}press(e,t,i,n){const{w:r,h:a}=Ii,o=r/this.W,l=a/this.H,c=(e+this.W/2)*o-.5,h=t*l-.5;for(let f=Math.max(0,Math.ceil(h-i*l));f<=Math.min(a-1,h+i*l);f++)for(let u=Math.max(0,Math.ceil(c-i*o));u<=Math.min(r-1,c+i*o);u++){const d=(((u-c)/o)**2+((f-h)/l)**2)/(i*i);d<1&&(this.rate[f*r+u]+=n*(1-d)**2)}}flow(){const{w:e,h:t}=Ii,i=this.skin,n=this.rate,r=(Ic*e/this.W)**2*un,a=(Ic*t/this.H)**2*un,o=Math.exp(-.7*un);for(let l=0;l<t;l++)for(let c=0;c<e;c++){const h=l*e+c,f=i[h],u=r*((c?i[h-1]:f)+(c<e-1?i[h+1]:f)-2*f)+a*((l?i[h-e]:f)+(l<t-1?i[h+e]:f)-2*f),d=Math.min(c,e-1-c,l,t-1-l);n[h]=(n[h]+u-12*f*un)*o*(d<6?.9+.0166*d:1)}for(let l=0;l<i.length;l++)i[l]=de(i[l]+n[l]*un,-1.5,1.5)}distance(e,t){let i=0;const n=this.parts;for(let r=0;r<Oi;r++){const a=r*4,o=n[a+2]-n[a],l=n[a+3]-n[a+1],c=de(((e-n[a])*o+(t-n[a+1])*l)/Math.max(o*o+l*l,1e-6));i+=Math.exp(-Dr*(Math.hypot(e-n[a]-o*c,t-n[a+1]-l*c)-this.thick[r]))}return-Math.log(Math.max(i,1e-30))/Dr}tell(e){const{cols:t,rows:i,panel:n}=this.layout,{w:r,h:a}=Ii;for(let o=0;o<r;o++){const l=1+.75*Math.min(4,Math.abs(((o+.5)/r-.5)*this.W-this.x));for(let c=o;c<this.skin.length;c+=r)this.height[c]=Math.tanh(this.skin[c]*l)}for(let o=0;o<i;o++)for(let l=0;l<t;l++){const c=o*t+l,h=(l+.5)/t*r-.5,f=(o+.5)/i*a-.5,u=Math.floor(h),d=Math.floor(f),g=d*r+u,M=this.height;this.wave[c]=q(q(M[g],M[g+1],h-u),q(M[g+r],M[g+r+1],h-u),f-d);const m=(l+.5)*n-this.W/2,p=(o+.5)*n,[_,T,b,w]=this.box,S=this.there>.01&&m>_&&m<b&&p>T&&p<w?this.there*$e(n*.55,-.02,this.distance(m,p)):0;this.room[c]=S>this.room[c]?S:ne(this.room[c],S,.55,e)}}}const $t=[.95,.97,1],Pa=[.01,.1,1],dn=[1,.025,.02],pv=[1,.62,.02],mv=[.02,.85,.45],gv=[1,.12,.45],Uc=[.02,.65,1],Uh=[1,.26,.03],La=[[Pa,dn,$t],[$t,$t,dn],[pv,Pa,$t],[gv,mv,$t],[Uh,Uc,$t],[$t,Pa,Uc]],vv=.1,Nc=1.4,Fc=.2,Nh=.08,Oc=6e3,Bc=8,kc=.28,xv=["dash","dash","blades","ring","corners","circuit","ball","runner","faces","drawing","flock","fan"],zc=[[-1,0],[-.4,.01],[-.25,.06],[-.22,.17],[-.25,.28],[-.42,.32],[-.55,.335],[-.63,.4],[-.64,.47],[-.587,.54],[-.635,.6],[-.62,.645],[-.575,.665],[-.65,.705],[-.635,.75],[-.612,.79],[-.66,.812],[-.755,.832],[-.787,.88],[-.742,.95],[-.655,1.07],[-.627,1.12],[-.655,1.19],[-.64,1.35],[-.55,1.55],[-.3,1.72],[.05,1.77],[.38,1.64],[.58,1.35],[.6,1.05],[.48,.8],[.36,.6],[.34,.35],[.42,.12],[.75,.02],[1.2,0]],Hc=[[-1,0],[-.42,0],[-.3,.14],[-.32,.46],[-.6,.74],[-.8,1],[-.68,1.08],[-.46,.9],[-.34,.9],[-.36,1.25],[-.38,1.62],[-.28,1.71],[-.2,1.6],[-.15,1.16],[-.1,1.3],[-.08,1.78],[.02,1.87],[.11,1.76],[.11,1.15],[.16,1.25],[.22,1.66],[.32,1.73],[.39,1.62],[.33,1.08],[.4,1.1],[.5,1.36],[.6,1.4],[.64,1.29],[.52,.86],[.45,.55],[.3,.3],[.32,.1],[.44,0],[1,0]],_v=[[-1.2,0],[-.25,.01],[-.12,.1],[-.7,.72],[-.8,1.15],[-.45,1.42],[-.1,1.22],[0,1.02],[.1,1.22],[.45,1.42],[.8,1.15],[.7,.72],[.12,.1],[.25,.01],[1.2,0]],Gc=1;class Mv{constructor(e=Math.random){this.chance=e}chance;pieces=new Float32Array(Oc*Bc);count=0;get holding(){return!!this.string}relief=new Float32Array(0);live=[];lit=0;string=null;tremble=new Float32Array(128);layout={cols:1,rows:1,panel:1};W=1;H=1;who={x:0,y:1.4,there:0,near:0};body;tied=0;hands=[[0,1],[0,1]];grip=[[0,1],[0,1]];pluck=0;tick=0;phraseFrom=0;words=["dash","dash","ring"];colors=La[0];side=1;lastSurge=0;lastFright=0;period=.5;pace=1;fit(e){this.layout=e,this.W=e.cols*e.panel,this.H=e.rows*e.panel,this.relief=new Float32Array(e.cols*e.rows),this.live=[],this.string=null,this.count=0}move(e,t,{sound:i,person:n},r,a){const o=this.who;if(this.period=e.period,this.pace=q(2.4,1,$e(.05,.5,t.awake)),o.x=Mn(n,this.layout),o.near=n.closeness,o.there=ne(o.there,n.present?1:0,.5,a),this.body=n.present?n.body:void 0,this.listen(i,t.awake,a),this.answer(a),r>0){const l=t.surge>.8&&this.lastSurge<=.8;t.fright>.35&&this.lastFright<=.35&&!this.body&&this.flee(),l&&this.burst(e),this.hold(r===1&&(t.tension>.25||t.awake<.12||!!this.body));const h=Math.floor(e.beats*2);h!==this.tick&&(this.tick=h,t.tension<.25&&!l&&this.compose(h,e,r))}else this.hold(!1);this.lastSurge=t.surge,this.lastFright=t.fright,this.count=0,this.lit=0,this.relief.fill(0);for(const l of this.live)l.age+=a,this.trace(l);this.live=this.live.filter(l=>l.age<l.hold+l.erase),this.string&&!this.live.includes(this.string)&&(this.string=null)}compose(e,t,i){const{energy:n}=t,r=n>.55?32:64,a=e-this.phraseFrom;if(a>=r||a<0){this.phraseFrom=e,this.colors=this.any(t.inks??La),this.words=[0,1,2].map(()=>this.any(xv)),this.begin(i<1?"dash":this.any(["runner","faces","drawing","dash","circuit"]),0);return}const o=a/r,l=de(n*(.35+.8*o**1.4));if(n>.4&&a>=r-4){if(a===r-4)for(const f of this.live)f.hold<1e8&&(f.hold=Math.min(f.hold,Math.max(f.age,0)),f.erase=Math.min(f.erase,.35),f.draw=Math.min(f.draw,f.hold+f.erase));return}const c=e%2===0?.3+.7*l:Math.max(0,l-.4)*1.3;if(this.chance()>c*i||this.live.length>60||this.lit>.6*Fc*this.W*this.H)return;if(!this.body&&this.who.there>.5&&this.chance()<.28){this.dash(!0);return}const h=i<1?this.any(["dash","ring","blades"]):this.any(this.words);this.begin(h,i<1?0:Math.floor(l*l*5*this.chance()+.2))}begin(e,t){this.side=this.chance()<.7?-this.side:this.side;const i=this.live.length;this[e]();const n=e==="runner"||e==="faces"||e==="drawing"||e==="flock"||e==="ball"||e==="fan",r=this.live.slice(i);if(n||!t||r.some(c=>c.width>.15))return;const a=this.chance()<.4,o=(this.chance()<.5?.25:.5)*this.period,l=q(.12,.45,this.chance())*(this.chance()<.5?-1:1);for(let c=1;c<=t;c++)for(const h of r){const f=h.path.slice(),u=this.any(this.colors);for(let d=0;d<f.length;d+=2)a&&c%2&&(f[d]*=-1),f[d+1]+=l*c;this.add({...h,age:h.age-o*c,path:f,color:u,then:this.any(this.colors)})}}dash(e=!1){const{W:t,H:i,side:n}=this,r=()=>this.chance(),a=this.who,o=e?2:r()<.25?0:r()<.8?1:2,l=e?.62:q(.35,1.5,r()),c=e?.85:Math.min(i*.42,l*q(.45,1.1,r())),h=e?a.x:q(-.28,.28,r())*t,f=e?a.y:q(c+.2,i-c-.2,r()),u=r()<.5?1:-1,d=q(.4,i-.4,r()),g=q(.4,i-.4,r()),M=[[-n*(t/2+.3),d]],m=16*o;if(!o)M.push([-n*t*.15,q(.4,i-.4,r())],[n*t*.15,q(.4,i-.4,r())]);else for(let x=0;x<=m;x++){const E=x/16*Math.PI*2;M.push([h+n*l*Math.sin(E)+n*.3*(x/m-.5),f-u*c*Math.cos(E)])}M.push([n*(t/2+.3),g]);const p=Ji(M),_=ur(p).at(-1),T=q(5,11,r())/this.pace,b=_/T,w=b*(o?.68:.5),[S,A]=this.two();this.add({path:p,draw:b,hold:q(1,4.5,r())/T,erase:b,rush:1.15,width:r()<.2?q(.14,.3,r()):q(.035,.09,r()),color:S,then:A,turn:w,lift:1,straight:e})}blades(){const{W:e,H:t,side:i}=this,n=()=>this.chance(),r=1+Math.floor(n()*5),a=n()<.35,o=n()<.4?q(-1.6,1.6,n()):0,l=this.period/4,c=q(.04,.14,n()),[h,f]=this.two(5),u=q(.4,t*.5,n()),d=q(.2,.6,n());for(let g=0;g<r;g++){const M=a?q(-.4,.4,(g+.5)/r)*e:0,m=(u+g*d)%t,p=Ji(a?[[M,i>0?-.2:t+.2],[M+o,i>0?t+.2:-.2]]:[[-i*(e/2+.2),m],[i*(e/2+.2),m+o]]),_=(a?.35:.6)*this.pace;this.add({age:-g*l,path:p,draw:_,hold:_*q(.2,.7,n()),erase:_,rush:1.5,width:c,color:h,then:f,turn:_*.6,lift:.9})}}ring(){const e=()=>this.chance(),t=!this.body&&this.who.there>.5&&e()<.6,i=t?this.who.x:q(-.35,.35,e())*this.W,n=t?this.who.y:q(.25,.75,e())*this.H,r=q(.8,2.4,e()),a=q(.7,1.3,e())*this.pace,[o,l]=this.two(),c=e()*6.28,h=this.side;this.add({path:new Float32Array(144),straight:!0,draw:a*.35,hold:a*.6,erase:a*.4,rush:.7,width:q(.04,.1,e()),color:o,then:l,turn:a*.45,lift:1,shape:(f,u)=>{const d=r*(1-(1-de(f/a))**3)+.05;for(let g=0;g<72;g++){const M=c+h*(g/71)*Math.PI*2;u[g*2]=i+d*Math.cos(M),u[g*2+1]=n+d*Math.sin(M)}}})}corners(){const e=()=>this.chance(),t=e()<.5?3:4,i=q(.6,1.7,e()),n=q(-.3,.3,e())*this.W,r=q(.4,.6,e())*this.H,a=t===4?Math.PI/4:Math.PI/2,o=Io(Array.from({length:t+1},(u,d)=>[i*Math.cos(a+d/t*6.2832),i*Math.sin(a+d/t*6.2832)])),l=t*.5*this.period*this.pace,[c,h]=this.two(),f=this.side*Math.PI/(t===3?3:4);this.add({path:o.slice(),draw:l,hold:l*1.5,erase:l*.5,rush:1,width:q(.05,.12,e()),color:c,then:h,turn:l,lift:1,shape:(u,d)=>{const g=f*$e(0,.25,u-l),M=Math.cos(g),m=Math.sin(g);for(let p=0;p<d.length;p+=2)d[p]=n+o[p]*M-o[p+1]*m,d[p+1]=r+o[p]*m+o[p+1]*M}})}circuit(){const{cols:e,rows:t,panel:i}=this.layout,n=()=>this.chance(),r=this.side,a=[],o=Math.max(1,Math.round(1/i));let l=r>0?-1:e,c=Math.floor(n()*t);const h=()=>a.push([(l+.5)*i-this.W/2,(c+.5)*i]);for(h();l>-2&&l<e+1;)l+=r*(1+Math.floor(n()*2*o)),h(),c=de(c+Math.round((n()-.5)*3*o),0,t-1),h();const f=Io(a),u=ur(f).at(-1)/(8/this.pace),[d,g]=this.two();this.add({path:f,draw:u,hold:q(.2,.6,n())*this.pace,erase:u,rush:1,width:n()<.4?i*.8:.07,color:d,then:g,turn:u*q(.3,.7,n()),lift:1,straight:!0})}ball(){const{W:e,side:t}=this,i=()=>this.chance(),n=q(.28,.6,i()),r=this.period*this.pace,a=4+Math.floor(i()*4),o=q(1.2,2.8,i()),l=r*a,[c,h]=this.two();this.add({path:new Float32Array(4),draw:.001,hold:l,erase:.001,rush:1,width:n,color:c,then:h,turn:r*Math.ceil(a/2),lift:1,straight:!0,shape:(f,u)=>{const d=f/r,g=d-Math.floor(d),M=-t*(e/2+n)+t*(e+2*n)*(f/l),m=this.who.there*1.3*Math.exp(-((M-this.who.x)**2)/.4);u[0]=u[2]=M,u[1]=n/2+Math.max(o*4*g*(1-g),m),u[3]=u[1]+.001}})}runner(){const{W:e,side:t}=this,i=()=>this.chance(),n=q(2.2,3.3,i()),r=this.period*2*q(1,1.4,this.pace-1),a=n*1.15/r*1.3,o=(e+2.4)/a,[l,c]=this.two(6),h=n*.05,f=d=>{const g=d/r*Math.PI*2,M=-t*(e/2+1.2)+t*a*d,m=Math.exp(-((M-this.who.x)**2)/.9)*this.who.there,p=[M,n*(.5+.035*Math.abs(Math.sin(g)))+.12+1.15*m],_=[p[0]+t*.09*n,p[1]+.29*n],T=(S,A,x,E)=>{const C=[S[0]+t*A*Math.sin(x),S[1]-A*Math.cos(x)];return[S,C,[C[0]+t*A*Math.sin(x+E),C[1]-A*Math.cos(x+E)]]},b=S=>T(p,.245*n,.25+q(.85,1.25,m)*Math.sin(S),-(.25+1.25*Math.max(0,Math.cos(S))**1.5)*q(1,.4,m)),w=S=>T([_[0],_[1]-.03*n],.165*n,-.95*Math.sin(S)+.05+m,1.45-m);return{hip:p,neck:_,legs:[b(g),b(g+Math.PI)],arms:[w(g),w(g+Math.PI)]}},u=(d,g,M=1)=>this.add({path:new Float32Array(d*2),draw:.001,hold:o,erase:.001,rush:1,width:h*M,color:l,then:c,turn:o*.5,lift:.9,straight:!0,shape:(m,p)=>{g(m).forEach((_,T)=>p.set(_,T*2))}});u(2,d=>{const g=f(d);return[g.hip,g.neck]},1.7);for(const d of[0,1])u(3,g=>f(g).legs[d]),u(3,g=>f(g).arms[d],.8);u(2,d=>{const{neck:g}=f(d),M=g[0]+t*.045*n,m=g[1]+.13*n;return[[M,m],[M,m+.012*n]]},2.5)}faces(){const e=this.H*.45,[t,i]=this.two();for(const n of[-1,1])this.trail(zc,e,n*this.W*.22,.45,n<0?t:i,n<0?i:t,n<0,!0)}drawing(){const[e,t]=this.two();this.trail(this.any([Hc,_v,zc,Hc]),this.H*q(.4,.46,this.chance()),q(-.2,.2,this.chance())*this.W,.45,e,t,this.side<0)}trail(e,t,i,n,r,a,o,l=!1){const c=o?-1:1,h=e.map(([d,g])=>[i+c*d*t,n+g*t]),f=Ji([...l?[[h[2][0],-.2],...h.slice(3)]:[[-c*(this.W/2+.3),n],...h],[c*(this.W/2+.3),n]]),u=this.period*this.pace;this.add({path:f,draw:2.5*u,hold:5*u,erase:1.2*u,rush:1.1,width:.05,color:r,then:a,turn:4*u,lift:1,straight:!0})}flock(){const e=()=>this.chance(),{W:t,H:i,side:n}=this,r=q(1.6,2.6,e())*this.pace,[a,o]=this.two(8),l=3+Math.floor(e()*6),c=q(.4,.7,e())*i,h=q(-.6,1.2,e());for(let f=0;f<l;f++){const u=Math.ceil(f/2)*.55,d=Math.ceil(f/2)*.32*(f%2?1:-1),g=q(.28,.45,e()),M=e();this.add({path:new Float32Array(34),draw:.001,hold:r,erase:.001,rush:1,width:.045,color:a,then:o,turn:r*.55,lift:1,shape:(m,p)=>{const _=-n*(t/2+.6)+n*(t+4)*(m/r)-n*u,T=c+d+h*(m/r),b=.35+.65*Math.sin((m/this.period+M)*Math.PI*2);for(let w=0;w<17;w++){const S=w/8-1,A=Math.abs(S);p[w*2]=_+S*g,p[w*2+1]=T+g*b*(1.7*A-1.5*A*A)}}})}}fan(){const e=()=>this.chance(),t=6+Math.floor(e()*8),i=q(-.4,.4,e())*this.W,n=e()<.5,[r,a]=this.two(13),o=q(.03,.06,e()),l=this.period/8;for(let c=0;c<t;c++){const h=Math.PI*q(.1,.9,this.side>0?c/(t-1):1-c/(t-1)),f=this.W,u=n?0:this.H;this.add({age:-c*l,path:Ji([[i,u],[i+f*Math.cos(h),u+(n?1:-1)*f*Math.sin(h)]]),draw:.4*this.pace,hold:.5*this.pace,erase:.4*this.pace,rush:.8,width:o,color:r,then:a,turn:.45*this.pace,lift:.8})}}answer(e){const t=this.body,i=this.who;this.pluck=ne(this.pluck,0,.35,e),this.tied=ne(this.tied,t?1:0,t?.25:.6,e),t&&[9,10].forEach((n,r)=>{const a=t.joints[n],o=this.hands[r],l=this.grip[r],c=[i.x+a.x*Mt,de(a.y*Mt,.1,this.H-.1)];for(const h of[0,1])l[h]=this.tied<.02?c[h]:ne(l[h],c[h],.11,e),o[h]=this.tied<.02?c[h]:ne(o[h],l[h],.11,e);a.seen>.4&&(this.pluck=Math.max(this.pluck,de(Math.hypot(a.vx,a.vy)/2.5)))})}burst(e){this.string=null,this.live=[],this.colors=this.any(e.inks??La),this.phraseFrom=this.tick-16;const t=()=>this.chance(),i=this.who.there>.5?this.who.x:0,n=this.who.there>.5?this.who.y:this.H/2;for(let r=0;r<34;r++){const a=(r+.7*t())/34*Math.PI*2,o=q(7,13,t()),l=this.W/o,[c,h]=this.two();this.add({age:-.12*t(),path:Ji([[i+.3*Math.cos(a),n+.3*Math.sin(a)],[i+this.W*Math.cos(a),n+this.W*Math.sin(a)]]),draw:l,hold:q(.08,.35,t()),erase:l,rush:.8,width:q(.03,.1,t()**2),color:c,then:h,turn:l*.3,lift:1,straight:!0})}for(let r=0;r<3;r++)this.ring(),this.live.at(-1).age=-r*this.period*.5}flee(){for(const e of this.live)e!==this.string&&(e.hold=Math.min(e.hold,Math.max(e.age,0)),e.erase=Math.min(e.erase,.3));for(let e=0;e<9;e++)for(const t of[-1,1]){const i=.3+e/8*(this.H-.6),n=this.who.x+t*.5;this.add({path:Ji([[n,i],[t*(this.W/2+.3),i]]),draw:.4,hold:.12,erase:.4,rush:.7,width:.045,color:$t,then:$t,turn:9,lift:.6,straight:!0})}}hold(e){if(e&&!this.string){const t=this.tremble.length,i=this.H*.5;this.string=this.add({path:new Float32Array(t*2),draw:1.1,hold:1e9,erase:.5,rush:1.2,width:.045,color:$t,then:$t,turn:1e9,lift:.8,straight:!0,shape:(n,r)=>{const a=this.W/2+.2,[o,l]=this.hands[0][0]<=this.hands[1][0]?this.hands:[this.hands[1],this.hands[0]],c=this.tied>.01?Ji([[-a,i],[q(-a,o[0],.6),q(i,o[1],.35)],o,[(o[0]+l[0])/2,(o[1]+l[1])/2-.12*Math.min(1,Math.abs(l[0]-o[0]))],l,[q(a,l[0],.6),q(i,l[1],.35)],[a,i]]):null;for(let h=0;h<t;h++){const f=h/(t-1),u=(f-.5)*(this.W+.4);if(c){const g=c.length/2-1,M=Math.floor(f*g),m=f*g-M,p=Math.min(M+1,g),_=q(c[M*2],c[p*2],m),T=q(c[M*2+1],c[p*2+1],m),b=Math.min(1,Math.hypot(_-o[0],T-o[1])*1.5,Math.hypot(_-l[0],T-l[1])*1.5,(a-Math.abs(_))*2);r[h*2]=q(u,_,this.tied),r[h*2+1]=q(i+this.tremble[h],T+b*this.tremble[h],this.tied);continue}const d=this.who.there*q(.3,1.1,this.who.near)*Math.exp(-((u-this.who.x)**2)/.35);r[h*2]=u,r[h*2+1]=i+this.tremble[h]+d}Sv(r)}})}else!e&&this.string&&(this.string.hold=Math.min(this.string.hold,Math.max(this.string.age,0)))}listen({bands:e,beat:t,level:i},n,r){const a=this.tremble,o=a.length,l=this.voice,c=$e(.02,.3,i),h=this.H*.3;l.low=ne(l.low,c*q(.4,1,Math.max(e.sub,e.drive)),.9,r),l.song=ne(l.song,c*e.heart,.9,r),l.pull=ne(l.pull,this.pluck,.5,r),this.phase+=r*1.1,this.sincePulse+=r,t&&c>.05&&this.sincePulse>1.35&&(this.sincePulse=0,this.beats.push({age:0,from:this.who.there>.5?this.who.x:0,size:c}));for(const f of this.beats)f.age+=r;this.beats=this.beats.filter(f=>f.age*Gc<this.W*1.2);for(let f=0;f<o;f++){const u=f/(o-1),d=(u-.5)*(this.W+.4),g=Math.sin(Math.PI*u)**.8;let M=.1*Math.sin(u*9+this.phase)*(1-n);M+=h*(1+.6*l.pull)*(.23*l.low*Math.sin(d*1.15-this.phase*.75)+.15*l.song*Math.sin(d*2+this.phase*.95));for(const m of this.beats){const p=Math.abs(d-m.from)-m.age*Gc;M+=h*.32*m.size*$e(0,1.3,m.age)*Math.exp(-m.age*.15-(p/.62)**2)}a[f]=ne(a[f],M*g,.12,r)}}phase=0;voice={low:0,song:0,pull:0};beats=[];sincePulse=9;any(e){return e[Math.floor(this.chance()*e.length)%e.length]}two(e=1){const t=Math.floor(this.chance()*this.colors.length),i=n=>n===dn&&this.reds()+e*.2>Nc?Uh:n;return[i(this.colors[t]),i(this.colors[(t+1)%this.colors.length])]}reds(){return this.live.reduce((e,t)=>e+(t.color===dn||t.then===dn?this.size(t):0),0)}size(e){return e.width*Math.max(e.far[e.far.length-1],e.shape&&e.path.length>100?8:0)}add(e){const t={age:0,...e,far:ur(e.path)};return(t.width>vv||this.reds()+this.size(t)>Nc)&&(t.color===dn&&(t.color=$t),t.then===dn&&(t.then=$t)),this.live.push(t),t}trace(e){if(e.age<-kc)return;e.shape&&(e.shape(Math.max(0,e.age),e.path),ur(e.path,e.far));const{path:t,far:i}=e,n=i.length,r=i[n-1],a=(_,T)=>de(_/T)**e.rush*r,o=a(e.age-e.hold,e.erase),l=e.age<0?0:a(e.age,e.draw),c=a(e.age+kc,e.draw),h=$e(0,.08,e.age-e.turn),f=q(e.color[0],e.then[0],h),u=q(e.color[1],e.then[1],h),d=q(e.color[2],e.then[2],h),g=this.who,M=this.pieces,m=(_,T)=>{const b=i[T+1]>i[T]?de((_-i[T])/(i[T+1]-i[T])):0;let w=q(t[T*2],t[T*2+2],b),S=q(t[T*2+1],t[T*2+3],b);if(!e.straight&&g.there>.02){const A=w-g.x,x=S-g.y,E=A*A+x*x,C=.55*g.there*Math.exp(-E/.5)/Math.sqrt(E+.02);w+=A*C,S+=(x||.01)*C}return[w,S]};let p=-1;for(let _=0;_<n-1;_++)if(!(i[_+1]<o||i[_]>Math.max(l,c))){if(i[_]<=l&&l>o&&this.count<Oc&&this.lit<Fc*this.W*this.H){const[T,b]=m(Math.max(o,i[_]),_),[w,S]=m(Math.min(l,i[_+1]),_);this.lit+=e.width*Math.hypot(w-T,S-b),M.set([T,b,w,S,e.width,f,u,d],this.count++*Bc)}if(i[_]-p>.1||p<0||n<5){p=i[_];for(let T=i[_];T<=i[_+1];T+=.12){const[b,w]=m(T,_);this.lift(b,w,e.width,e.lift)}}}}lift(e,t,i,n){const{cols:r,rows:a,panel:o}=this.layout,l=.2+i/2+o/2,c=(e+this.W/2)/o-.5,h=t/o-.5,f=l/o;for(let u=Math.max(0,Math.ceil(h-f));u<=Math.min(a-1,h+f);u++)for(let d=Math.max(0,Math.ceil(c-f));d<=Math.min(r-1,c+f);d++){const g=Math.hypot(d-c,u-h)*o,M=u*r+d;this.relief[M]=Math.max(this.relief[M],n*$e(l,i/2+.05,g))}}}function ur(s,e=new Float32Array(s.length/2)){for(let t=1;t<e.length;t++)e[t]=e[t-1]+Math.hypot(s[t*2]-s[t*2-2],s[t*2+1]-s[t*2-1]);return e}function Sv(s,e=5,t=3){const i=s.length/2;for(let n=0;n<t;n++)for(const r of[0,1]){const a=s.slice();for(let o=1;o<i-1;o++){const l=Math.min(e,o,i-1-o);let c=0;for(let h=-l;h<=l;h++)c+=a[(o+h)*2+r];s[o*2+r]=c/(2*l+1)}}}function Io(s){const e=[...s[0]];for(let t=1;t<s.length;t++){const[i,n]=[s[t-1],s[t]],r=Math.max(1,Math.ceil(Math.hypot(n[0]-i[0],n[1]-i[1])/Nh));for(let a=1;a<=r;a++)e.push(q(i[0],n[0],a/r),q(i[1],n[1],a/r))}return new Float32Array(e)}function Ji(s){if(s.length<3)return Io(s);const e=[s[0],...s,s[s.length-1]].map(n=>[...n]),t=e.length-1;e[0]=[2*e[1][0]-e[2][0],2*e[1][1]-e[2][1]],e[t]=[2*e[t-1][0]-e[t-2][0],2*e[t-1][1]-e[t-2][1]];const i=[...s[0]];for(let n=1;n<e.length-2;n++){const r=[e[n-1],e[n],e[n+1],e[n+2]],a=[0];for(let l=1;l<4;l++)a.push(a[l-1]+Math.max(.001,Math.sqrt(Math.hypot(r[l][0]-r[l-1][0],r[l][1]-r[l-1][1]))));const o=Math.max(1,Math.ceil(Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])/(Nh/2)));for(let l=1;l<=o;l++){const c=q(a[1],a[2],l/o);for(let h=0;h<2;h++){const f=(M,m,p,_)=>M+(m-M)*(c-p)/(_-p),u=f(r[0][h],r[1][h],a[0],a[1]),d=f(r[1][h],r[2][h],a[1],a[2]),g=f(r[2][h],r[3][h],a[2],a[3]);i.push(f(f(u,d,a[0],a[2]),f(d,g,a[1],a[3]),a[1],a[2]))}}}return new Float32Array(i)}const Hn={w:192,h:108},Uo={w:1024,h:576},yv=14,bv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",bn=`
varying vec2 vUv;
uniform sampler2D uFlow, uDye, uDrag, uPress, uImage; uniform vec2 uSize, uCell; uniform float uDt, uTime, uSoft;
uniform vec4 uBody[${Oi}], uMove[${Oi}]; uniform float uThick[${Oi}]; uniform vec4 uBox;
uniform vec3 uC[4]; uniform float uThere, uEnergy, uBeat, uAwake, uSub, uHeart, uDetail, uSurge, uLevel, uBond, uDeep;
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec2 metres(){ return vec2((vUv.x - .5)*uSize.x, vUv.y*uSize.y); }
vec2 uvOf(vec2 p){ return vec2(p.x/uSize.x + .5, p.y/uSize.y); }
vec3 music(vec2 uv, float blur){ return textureLod(uImage, uv, blur).rgb; }
float lum(vec3 c){ return dot(c, vec3(.25, .6, .15)); }
bool near(vec2 p, float more){ return uThere > .01 && p.x > uBox.x - more && p.y > uBox.y - more && p.x < uBox.z + more && p.y < uBox.w + more; }
// Metres to the outline of the body, negative inside, and how the closest parts move.
float body(vec2 p, out vec2 moves){ float sum = 1e-20; moves = vec2(0.);
  for(int i=0;i<${Oi};i++){ vec2 a = uBody[i].xy, b = uBody[i].zw - a; float t = clamp(dot(p - a, b)/max(dot(b, b), 1e-5), 0., 1.), w = exp(-${Dr}.*(length(p - a - b*t) - uThick[i])); sum += w; moves += w*mix(uMove[i].xy, uMove[i].zw, t); }
  moves /= sum; return -log(sum)/${Dr}.; }
// The color of the person is the color of the music near them; in the dark, the colors of the night.
vec3 tint(vec2 p){
  float t = fract(p.y*.22 - uTime*.05 + .15*sin(p.x*1.3 + uTime*.3))*3.; vec3 own = t < 1. ? mix(uC[1], uC[2], t) : t < 2. ? mix(uC[2], uC[3], t - 1.) : mix(uC[3], uC[1], t - 2.);
  vec3 m = music(uvOf(p), uSoft + 1.6); float l = max(m.r, max(m.g, m.b));
  return mix(own, mix(m/max(l, .02), uC[3], .15), smoothstep(.03, .25, l)*.8); }
`,wv=bn+`
float turn(vec2 uv){ return texture2D(uFlow, uv + vec2(uCell.x, 0.)).y - texture2D(uFlow, uv - vec2(uCell.x, 0.)).y - texture2D(uFlow, uv + vec2(0., uCell.y)).x + texture2D(uFlow, uv - vec2(0., uCell.y)).x; }
void main(){
  vec2 p = metres(), v = texture2D(uFlow, vUv).xy; v = texture2D(uFlow, vUv - v*uDt/uSize).xy*exp(-uDt*.75);
  float ink = texture2D(uDye, vUv).a;
  // Only in the trail, so that the music's lines stay clean elsewhere: small eddies are kept alive, so it curls like smoke instead of melting away.
  vec2 g = vec2(abs(turn(vUv + vec2(uCell.x, 0.))) - abs(turn(vUv - vec2(uCell.x, 0.))), abs(turn(vUv + vec2(0., uCell.y))) - abs(turn(vUv - vec2(0., uCell.y))));
  v += vec2(g.y, -g.x)/(length(g) + .02)*turn(vUv)*uDt*7.*smoothstep(.02, .3, ink);
  // The room has a slow breath of its own, stronger with the bass. It only moves what is there.
  vec2 k = p*1.1 + vec2(uTime*.13, -uTime*.21); float n = noise(k), e = .1;
  v += vec2(noise(k + vec2(0., e)) - n, n - noise(k + vec2(e, 0.)))/e*uDt*(.35 + 1.8*uSub*uAwake)*(.08 + ink);
  // Silk rises. In the deep, ink and dust sink.
  v.y += uDt*mix(.45, -.22, uDeep)*ink;
  // Bright shapes of the music push the trail out of their way, and it wraps around them.
  vec2 q = uCell*3.; float l = uSoft - .5;
  vec2 hill = vec2(lum(music(vUv + vec2(q.x, 0.), l)) - lum(music(vUv - vec2(q.x, 0.), l)), lum(music(vUv + vec2(0., q.y), l)) - lum(music(vUv - vec2(0., q.y), l)));
  v -= hill*uDt*9.*ink;
  if(near(p, .3)){ vec2 m; float d = body(p, m), in_ = smoothstep(.10, -.02, d)*uThere;
    v = mix(v, m, in_*(1. - exp(-uDt*22.)));
    // On the beat, and above all on the drop, it breathes out of the body.
    vec2 z; vec2 out_ = vec2(body(p + vec2(.02, 0.), z) - d, body(p + vec2(0., .02), z) - d)/.02;
    v += out_*uThere*smoothstep(.22, .0, abs(d))*uDt*(uBeat*uAwake*(3. + 5.*uBond) + 14.*uSurge); }
  // Nothing flows out of the wall.
  v *= smoothstep(0., .03, min(min(vUv.x, 1. - vUv.x), min(vUv.y, 1. - vUv.y))*1.5 + .005);
  gl_FragColor = vec4(clamp(v, -6., 6.), 0., 1.); }`,Ev=bn+`
void main(){ vec2 c = uCell; gl_FragColor = vec4(.5*(texture2D(uFlow, vUv + vec2(c.x, 0.)).x - texture2D(uFlow, vUv - vec2(c.x, 0.)).x + texture2D(uFlow, vUv + vec2(0., c.y)).y - texture2D(uFlow, vUv - vec2(0., c.y)).y), 0., 0., 1.); }`,Tv=bn+`
void main(){ vec2 c = uCell; gl_FragColor = vec4((texture2D(uPress, vUv + vec2(c.x, 0.)).x + texture2D(uPress, vUv - vec2(c.x, 0.)).x + texture2D(uPress, vUv + vec2(0., c.y)).x + texture2D(uPress, vUv - vec2(0., c.y)).x - texture2D(uDrag, vUv).x)*.25, 0., 0., 1.); }`,Av=bn+`
void main(){ vec2 c = uCell; gl_FragColor = vec4(texture2D(uFlow, vUv).xy - .5*vec2(texture2D(uPress, vUv + vec2(c.x, 0.)).x - texture2D(uPress, vUv - vec2(c.x, 0.)).x, texture2D(uPress, vUv + vec2(0., c.y)).x - texture2D(uPress, vUv - vec2(0., c.y)).x), 0., 1.); }`,Rv=bn+`
void main(){ vec2 v = texture2D(uFlow, vUv).xy, d = texture2D(uDrag, vUv - v*uDt/uSize).xy*exp(-uDt/.7) + v*uDt; float l = length(d); gl_FragColor = vec4(d*min(1., .7/max(l, .001)), 0., 1.); }`,Fh=`
// The body sways a little, and below the hips it loosens into threads, like something that floats.
float solid(vec2 p){ return smoothstep(.0, 1.15, p.y - uBox.y - .6); }
vec2 alive(vec2 p){ float loose = 1. - solid(p); vec2 k = vec2(p.x*1.5, p.y*2.2 + uTime*.55);
  return p + (vec2(noise(k), noise(k + 31.)) - .5)*vec2(.05 + .34*loose*loose, .03) + vec2(noise(vec2(p.x*5., p.y*6. - uTime*1.1)) - .5, 0.)*(.02 + .07*loose); }
float strands(vec2 p, float d){
  float sum = 0., weight = 1e-4;
  for(int i=0;i<${Oi};i++){ vec2 a = uBody[i].xy, b = uBody[i].zw - a; float L = max(length(b), .001), t = clamp(dot(p - a, b)/(L*L), 0., 1.), r = length(p - a - b*t); if(r > uThick[i]*1.6 + .02) continue;
    vec2 x = L > .01 ? b/L : vec2(0., 1.); float side = dot(p - a, vec2(-x.y, x.x))/uThick[i], along = dot(p - a, x), id = float(i)*7.3;
    float bend = 2.4*noise(vec2(along*3. - uTime*(.7 + 1.6*uLevel), id)) + .7*noise(vec2(along*9. - uTime*1.7, id + 3.));
    float s = side*(1.2 + 4.5*uThick[i]) + bend*1.1, fine = pow(1. - abs(sin(s*3.14159)), 5.), finer = pow(1. - abs(sin(s*6. + bend*5.)), 5.);
    float pulse = .55 + .45*sin(along*7. - uTime*(3. + 5.*uLevel) + id), w = exp(-14.*(r - uThick[i])/uThick[i]*.2);
    sum += w*(fine*(.6 + .6*pulse) + finer*.4*(.4 + uDetail)); weight += w; }
  float edge = smoothstep(-.055, -.004, d);
  // The outline comes and goes, as if drawn by a living hand.
  float drawn = smoothstep(.25, .8, noise(p*4. + vec2(uTime*.3, -uTime*.8)));
  return (sum/weight*(1. - .3*edge) + edge*edge*(.12 + .8*drawn))*mix(.12, 1., solid(p)); }
`,Cv=bn+Fh+`
void main(){
  vec2 p = metres(), v = texture2D(uFlow, vUv).xy; vec4 c = texture2D(uDye, vUv - v*uDt/uSize);
  c *= exp(-uDt*mix(.35 + .35*uAwake, .26, uDeep)); c = max(c - uDt*.015, 0.);
  // Where the music's shapes cross the trail, they leave their color in it.
  vec3 m = music(vUv, uSoft - 1.5); float l = max(m.r, max(m.g, m.b));
  c.rgb = mix(c.rgb, m/max(l, .05)*c.a, clamp(uDt*7.*smoothstep(.08, .5, l), 0., 1.)*(1. - uDeep));
  if(near(p, 0.)){ p = alive(p); vec2 move; float d = body(p, move); if(d < .01){
    if(uDeep > .01){ float stir = uThere*smoothstep(.3, 1.9, length(move))*smoothstep(.01, -.05, d); c = mix(c, vec4(tint(p), 1.), clamp(stir*uDt*9.*uDeep, 0., 1.)*(1. - .5*c.a)); }
    float go = (1. - uDeep)*uThere*(.10 + smoothstep(.15, 1.6, length(move))), s = strands(p, d)*smoothstep(.01, -.01, d);
    float a = clamp(s*go*uDt*13., 0., 1.); c = mix(c, vec4(tint(p), 1.), a*(1. - .6*c.a)); } }
  gl_FragColor = min(c, 1.); }`,Pv=bn+Fh+`
uniform float uDots, uPanel, uGive;
// In the deep the person is not made of light. They are a hole in the water, and the small lives around them light up when touched.
float sparks(vec2 p, float much){ float sum = 0.;
  for(float i=0.;i<4.;i++){ float z = .042 + .026*i; vec2 g = rot2(i*1.1 + .3)*p/z + i*13.7, id = floor(g); float h = hash(id + i*5.), k = fract(h*71.);
    float on = smoothstep(1. - much*.95, 1.02 - much*.75, h); sum += on*smoothstep(.30 - .03*i, .04, length(fract(g) - .5 - .28*(vec2(k, fract(h*143.)) - .5)))*(.55 + .45*sin(uTime*(.7 + 1.4*k) + h*50.)); }
  return sum; }
vec3 plankton(vec3 c, vec2 p, vec2 drag, float ink){
  vec3 cold = mix(uC[2], vec3(.62, 1., .92), .6); float thick = ink*ink*(3. - 2.*ink); vec2 q = p - drag;
  c *= 1. - .82*thick; c += cold*sparks(q, .75*smoothstep(.02, .55, ink))*(.35 + .9*ink) + cold*thick*.035;
  if(!near(p, .1)) return c;
  vec2 move; vec2 sway = vec2(noise(p*2.4 + uTime*.35), noise(p*2.4 + 9. - uTime*.3)) - .5; float d = body(p + sway*.05, move), in_ = smoothstep(.012, -.03, d)*uThere, speed = smoothstep(.1, 1.6, length(move));
  c *= 1. - .93*in_; c *= 1. - .45*uThere*exp(-max(d, 0.)*9.)*(1. - in_);
  // Always there: a thread of light along the edge, never whole. More when they move.
  float line = exp(-pow((d + .010)/.011, 2.))*smoothstep(.22, .62, noise(p*3.1 + vec2(uTime*.12, -uTime*.17)) + .25*speed);
  // Only on a real edge: between the legs the distance is flat, and that is not an edge.
  line *= smoothstep(.35, .8, length(vec2(dFdx(d), dFdy(d)))/max(fwidth(p.x), 1e-5));
  float inside = smoothstep(.02, -.16, d); c += cold*uThere*(line*(.26 + .5*speed + .2*uHeart*uAwake) + in_*sparks(q, .34 + .5*speed + .16*(1. - inside))*(.32 + .9*speed + .3*uHeart*uAwake));
  return c + cold*uThere*exp(-max(d, 0.)*15.)*(1. - in_)*(.035 + .13*speed); }
void main(){
  vec2 p = metres(), drag = texture2D(uDrag, vUv).xy*uGive*smoothstep(0., .14, min(vUv.x, 1. - vUv.x)); vec4 c = textureLod(uImage, uvOf(p - drag), 0.);
  vec2 e = vec2(1.5/${Uo.w}., 1.5/${Uo.h}.); vec4 t = texture2D(uDye, vUv);
  vec2 g = vec2(texture2D(uDye, vUv + vec2(e.x, 0.)).a - texture2D(uDye, vUv - vec2(e.x, 0.)).a, texture2D(uDye, vUv + vec2(0., e.y)).a - texture2D(uDye, vUv - vec2(0., e.y)).a);
  // Silk has folds: light catches one side of each and leaves the other in shadow.
  float fold = clamp(.75 + 3.2*dot(g, normalize(vec2(-.5, .85))), .25, 1.9), thick = t.a*t.a*(3. - 2.*t.a);
  vec3 dream = c.rgb;
  c.rgb = c.rgb*(1. - .45*thick) + t.rgb*fold*(.25 + .6*thick)*.9;
  if(near(p, 0.)){ p = alive(p); vec2 move; float d = body(p, move), px = uPanel/uDots, in_ = smoothstep(px, -px, d)*uThere;
    if(d < .12){
      float s = strands(p, d), live = (.62 + .25*uHeart*uAwake + .3*uBeat*uAwake*(.5 + .5*uBond) + .1*sin(uTime*1.3));
      vec3 ink = tint(p);
      // The image goes on inside the body, darker, so that the strands carry the light.
      c.rgb = mix(c.rgb, c.rgb*mix(.85, .38, solid(p)) + ink*(.035*solid(p) + s*live), in_);
      c.rgb += ink*.16*uThere*exp(-max(d, 0.)*22.)*(1. - in_)*live*solid(p);
    } }
  if(uDeep > 0.) c.rgb = mix(c.rgb, plankton(dream, metres(), drag, t.a), uDeep);
  c.rgb = min(max(c.rgb, 0.), 1.4);
  // Keep red below the saturated level that flash guidelines warn about, wherever the person's light adds to it.
  if(t.a > .02 || near(p, 0.)) c.gb += max(0., c.r*.28 - c.g - c.b)*.5;
  gl_FragColor = c; }`;class Lv{constructor(e,t){this.renderer=e;const i=a=>({value:a}),n=()=>Array.from({length:Oi},()=>new st);this.u={uFlow:i(null),uDye:i(null),uDrag:i(null),uPress:i(null),uImage:i(null),uSize:i(new De(1,1)),uCell:i(new De(1/Hn.w,1/Hn.h)),uDt:i(0),uTime:i(0),uSoft:i(5),uBody:i(n()),uMove:i(n()),uThick:i(t),uBox:i(new st),uC:i([0,1,2,3].map(()=>new We)),uThere:i(0),uEnergy:i(0),uBeat:i(0),uAwake:i(0),uSub:i(0),uHeart:i(0),uDetail:i(0),uSurge:i(0),uLevel:i(0),uBond:i(0),uDots:i(64),uPanel:i(1),uGive:i(1),uDeep:i(0)};const r=a=>new bt({vertexShader:bv,fragmentShader:a,uniforms:this.u,depthTest:!1,depthWrite:!1,blending:ei});this.steps={stir:r(wv),spread:r(Ev),even:r(Tv),settle:r(Av),drag:r(Rv),trail:r(Cv),weave:r(Pv)},this.quad.frustumCulled=!1,this.scene.add(this.quad)}renderer;u;steps;flow=this.pair(Hn);press=this.pair(Hn);pulled=this.pair(Hn);dye=this.pair(Uo);spread=this.target(Hn);scene=new Cr;camera=new Us(-1,1,1,-1,0,1);quad=new Bt(new _n(2,2));target(e){return new Rt(e.w,e.h,{type:It,depthBuffer:!1,minFilter:At,magFilter:At})}pair(e){return[this.target(e),this.target(e)]}run(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null)}weave(e,t,i,n){const{u:r,steps:a}=this;r.uImage.value=e.texture,r.uDots.value=t,r.uSoft.value=Math.log2(t),r.uDt.value=n,r.uTime.value+=n,r.uFlow.value=this.flow[0].texture,r.uDye.value=this.dye[0].texture,this.run(a.stir,this.flow[1]),this.flow.reverse(),r.uFlow.value=this.flow[0].texture,this.run(a.spread,this.spread),r.uDrag.value=this.spread.texture;for(let o=0;o<yv;o++)r.uPress.value=this.press[0].texture,this.run(a.even,this.press[1]),this.press.reverse();r.uPress.value=this.press[0].texture,this.run(a.settle,this.flow[1]),this.flow.reverse(),r.uFlow.value=this.flow[0].texture,r.uDrag.value=this.pulled[0].texture,this.run(a.drag,this.pulled[1]),this.pulled.reverse(),r.uDrag.value=this.pulled[0].texture,this.run(a.trail,this.dye[1]),this.dye.reverse(),r.uDye.value=this.dye[0].texture,this.run(a.weave,i)}}const Vc=32,fn={w:64,h:36},Wc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Dv=4;class Iv{constructor(e){this.renderer=e;const t=()=>({value:0});this.echo.magFilter=this.echo.minFilter=At,this.paint=new bt({vertexShader:Wc,fragmentShader:lv,depthTest:!1,depthWrite:!1,blending:ei,uniforms:{uGrid:{value:new De},uSize:{value:new De},uPanel:t(),uTime:t(),uFlow:t(),uBeats:t(),uBeat:t(),uSub:t(),uDrive:t(),uHeart:t(),uDetail:t(),uAir:t(),uAwake:t(),uTrust:t(),uFright:t(),uTension:t(),uSurge:t(),uWho:{value:new st(0,1.4,0,0)},uC:{value:[0,1,2,3].map(()=>new We)},uFrom:t(),uTo:t(),uMix:t(),uSeedFrom:t(),uSeedTo:t(),uOrigin:{value:new De},uArm:{value:Array.from({length:fi*Vt},()=>new st)},uArmBox:{value:Array.from({length:fi},()=>new st)},uArmState:{value:Array.from({length:fi},()=>new De)},uGaze:{value:new z},uShock:{value:new st},uRise:t(),uNear:t(),uClean:t(),uEcho:{value:this.echo},uWords:{value:this.wordsTexture}}}),this.veil=new Lv(e,this.skin.thick),this.shrink=new bt({vertexShader:Wc,fragmentShader:cv,depthTest:!1,depthWrite:!1,blending:ei,uniforms:{uImage:{value:null},uGrid:{value:new De},uLevel:t()}}),this.scene.add(this.quad);const i=new _n(1,1),n=this.pieces=new qf;n.index=i.index,n.setAttribute("position",i.getAttribute("position"));const r=this.ink=new Zf(this.strokes.pieces,8).setUsage(fh);n.setAttribute("aLine",new Pr(r,4,0)),n.setAttribute("aInk",new Pr(r,4,4)),this.pen=new bt({vertexShader:hv,fragmentShader:uv,depthTest:!1,depthWrite:!1,transparent:!0,side:hi,blending:eh,blendSrc:Ha,blendDst:ko,blendSrcAlpha:th,blendDstAlpha:Ha,uniforms:{uSize:{value:new De},uPixel:t()}});const a=new Bt(n,this.pen);a.frustumCulled=!1,this.lines.add(a)}renderer;shown;sheets=[];turn=0;get image(){return this.shown.clean?this.shown.sharp:this.shown.soft}get cells(){return this.shown.cells}get colors(){return this.shown.colors}picture;strokes=new Mv;skin=new dv;deep=new av;lastBeat=0;clean=1;lines=new Cr;pieces;pen;layout;scene=new Cr;camera=new Us(-1,1,1,-1,0,1);quad=new Bt(new _n(2,2));paint;shrink;veil;waited=0;held=0;give=1;music;echo=new Is(new Uint8Array(fn.w*fn.h*4),fn.w,fn.h);trail=new Float32Array(fn.w*fn.h);page=Object.assign(document.createElement("canvas"),{width:1024,height:384});wordsTexture=new Uf(this.page);written="";there=0;ink;fit(e){for(const c of this.sheets)c.soft.dispose(),c.sharp.dispose(),c.cells.dispose();this.music?.soft.dispose(),this.music?.sharp.dispose();const{cols:t,rows:i,panel:n}=this.layout=e,r=t>40?Vc/2:Vc,a=t*i,o=c=>new Rt(t*c,i*c,{type:It,depthBuffer:!1,generateMipmaps:!0,minFilter:tn,anisotropy:8});this.music={soft:o(r),sharp:o(r*2)},this.sheets=Array.from({length:Dv},()=>({soft:o(r),sharp:o(r*2),colors:new Uint8Array(a*4),clean:!0,measuring:!1,turn:0,cells:new Rt(t,i,{depthBuffer:!1,magFilter:Tt,minFilter:Tt})})),this.shown=this.sheets[0],this.strokes.fit(e),this.skin.fit(e),this.pen.uniforms.uSize.value.set(t*n,i*n),this.picture={relief:new Float32Array(a),light:new Float32Array(a),calm:0,room:this.skin.room,wave:this.skin.wave},this.shape=new Float32Array(a);const l=this.paint.uniforms;l.uGrid.value.set(t,i),l.uSize.value.set(t*n,i*n),l.uPanel.value=n,this.veil.u.uSize.value.set(t*n,i*n),this.veil.u.uPanel.value=n,this.shrink.uniforms.uGrid.value.set(t,i)}draw(e,t,{sound:i,person:n},r,a){const o=this.paint.uniforms,l=i.bands,c=yi[e.to];this.clean=ne(this.clean,c.clean?1:0,.15,a),o.uClean.value=this.clean,this.picture.calm=this.clean;const h=e.beat>this.lastBeat+.3;this.lastBeat=e.beat,this.skin.feel(n,h?e.bond*t.awake:0,a);const f=this.skin,u=this.veil.u,d=_=>{for(const T in _)u[T].value=_[T]};if(u.uBody.value.forEach((_,T)=>_.fromArray(f.parts,T*4)),u.uMove.value.forEach((_,T)=>_.fromArray(f.moves,T*4)),u.uBox.value.fromArray(f.box),e.palette.forEach((_,T)=>u.uC.value[T].setRGB(..._)),this.held=ne(this.held,this.strokes.holding?1:0,.4,a),this.give=ne(this.give,e.to==="words"?.35:q(1,.45,this.held),.4,a),d({uThere:f.there,uEnergy:f.energy,uBeat:e.beat*(1-.8*this.held),uAwake:t.awake,uSurge:t.surge,uBond:e.bond,uLevel:o.uHeart.value*.5+o.uDrive.value*.5,uSub:o.uSub.value,uHeart:o.uHeart.value,uDetail:o.uDetail.value,uGive:this.give,uDeep:t.inner.deep}),t.inner.deep>0){const _=this.deep;_.live(t,{sound:i,person:n},e.to==="rise",this.layout,a),this.picture.over=_.over,o.uArm.value.forEach((T,b)=>T.fromArray(_.joints,b*4)),o.uArmBox.value.forEach((T,b)=>T.fromArray(_.boxes,b*4)),o.uArmState.value.forEach((T,b)=>T.fromArray(_.state,b*2)),o.uGaze.value.set(_.gaze.x,_.gaze.y,_.gaze.open),o.uShock.value.set(_.shock.x,_.shock.y,_.shock.reach,_.shock.power),o.uRise.value=_.rise,o.uNear.value=_.near}this.strokes.move(e,t,{sound:i,person:n},e.mix<.3?0:c.lines,a),o.uTime.value+=a,o.uFlow.value+=a*(1+5*t.awake*de(.3+.7*l.drive)),o.uBeats.value=e.beats,o.uBeat.value=e.beat;const g=(_,T,b)=>{o[_].value=ne(o[_].value,T,b,a)};g("uSub",l.sub,.09),g("uDrive",l.drive,.09),g("uHeart",l.heart,.09),g("uDetail",l.detail,.08),g("uAir",l.air,.08),o.uAwake.value=t.awake,o.uTrust.value=t.trust,o.uFright.value=t.fright,o.uTension.value=t.tension,o.uSurge.value=t.surge,this.there=ne(this.there,n.present?1:0,.6,a);const M=Mn(n,this.layout),m=n.body?.focus;o.uWho.value.set(M+(m?m.x*Mt:0),m?m.y:1.4,this.there*(.45+.55*n.closeness),n.closeness),e.mix<.05&&o.uOrigin.value.set((t.attention-.5)*this.layout.cols*this.layout.panel,1.4),e.palette.forEach((_,T)=>o.uC.value[T].setRGB(..._)),o.uFrom.value=yi[e.from].id,o.uTo.value=yi[e.to].id,o.uMix.value=e.mix,o.uSeedFrom.value=e.seedFrom,o.uSeedTo.value=e.seedTo,this.write(e.words),this.leaveTrail(n,r,a);const p=this.sheets.find(_=>!_.measuring&&_!==this.shown);this.waited=Math.min(.05,this.waited+a),p&&(this.print(p,c.clean),this.waited=0);for(let _=0;_<this.shape.length;_++)this.picture.relief[_]=Math.max(this.shape[_],this.strokes.relief[_])}print(e,t){e.clean=t;const i=t?this.music.sharp:this.music.soft,n=t?e.sharp:e.soft,r=i.width/this.layout.cols;this.pass(this.paint,i,this.strokes.count===0),this.strokes.count&&(this.pieces.instanceCount=this.strokes.count,this.ink.clearUpdateRanges(),this.ink.addUpdateRange(0,this.strokes.count*8),this.ink.needsUpdate=!0,this.pen.uniforms.uPixel.value=this.layout.panel/r,this.renderer.autoClear=!1,i.texture.generateMipmaps=!0,this.renderer.setRenderTarget(i),this.renderer.render(this.lines,this.camera),this.renderer.setRenderTarget(null),this.renderer.autoClear=!0),this.veil.weave(i,r,n,this.waited),this.shrink.uniforms.uImage.value=n.texture,this.shrink.uniforms.uLevel.value=Math.log2(r),this.pass(this.shrink,e.cells,!1),this.measure(e)}shape=new Float32Array(0);pass(e,t,i=!0){t.texture.generateMipmaps=i,this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null)}measure(e){const{cols:t,rows:i}=this.layout,{picture:n}=this,{colors:r}=e,a=e.turn=++this.turn;e.measuring=!0,this.renderer.readRenderTargetPixelsAsync(e.cells,0,0,t,i,r).then(()=>{if(!(n!==this.picture||a<this.shown.turn)){this.shown=e;for(let o=0;o<n.light.length;o++)this.shape[o]=r[o*4+3]/255,n.light[o]=(.2126*r[o*4]+.7152*r[o*4+1]+.0722*r[o*4+2])/255}}).catch(()=>{}).finally(()=>{e.measuring=!1})}leaveTrail(e,t,i){const{w:n,h:r}=fn,a=this.trail,o=this.echo.image.data;for(let l=0;l<r;l++)for(let c=0;c<n;c++){const h=l*n+c;let f=0;t&&!e.body&&(f=de(t[Math.floor((1-(l+.5)/r)*48)*64+c]*3.5)),a[h]=ne(a[h],f,f>a[h]?.09:1.1,i),o[h*4]=a[h]*255}this.echo.needsUpdate=!0}write(e){if(e===this.written)return;this.written=e;const t=this.page.getContext("2d"),{width:i,height:n}=this.page;t.fillStyle="#000",t.fillRect(0,0,i,n),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="alphabetic";const r=e.split(/\s+/),a=[e];if(r.length>1){const l=r.reduce((c,h,f)=>{const u=d=>Math.max(r.slice(0,d).join(" ").length,r.slice(d).join(" ").length);return f>0&&u(f)<u(c)?f:c},1);a.splice(0,1,r.slice(0,l).join(" "),r.slice(l).join(" "))}const o=n/a.length;a.forEach((l,c)=>{t.save(),t.font='900 200px "Arial Black", "Helvetica Neue", Impact, sans-serif';const h=t.measureText(l),f=h.actualBoundingBoxAscent+h.actualBoundingBoxDescent,u=o*.86/f,d=Math.min(i*.96/h.width,u*1.5);t.translate(i/2,o*(c+.5)),t.scale(d,Math.min(u,d*2.2)),t.fillText(l,0,(h.actualBoundingBoxAscent-h.actualBoundingBoxDescent)/2),t.restore()}),this.wordsTexture.needsUpdate=!0}}const Oh=.61,Rs=Math.cos(Oh),Cs=-Math.sin(Oh),Qe={pelvis:[0,.94,0],spine:[0,1.05,0],chest:[0,1.18,0],neck:[0,1.44,.012],head:[0,1.545,.004],shoulder:[.156,1.398,.01],arm:[Rs,Cs,0],upper:.272,fore:.243,hip:[.082,.91,0],knee:[.072,.5,-.004],ankle:[.064,.085,.014]},Sr=["pelvis","spine","chest","neck","head","armL","armR","foreL","foreR","handL","handR","thighL","thighR","shinL","shinR","footL","footR"];function Ni(s,e,t){const i=s.length;if(e<=s[0][0])return s[0][t];if(e>=s[i-1][0])return s[i-1][t];let n=0;for(;e>s[n+1][0];)n++;const r=s[n],a=s[n+1],o=a[0]-r[0],l=(e-r[0])/o,c=s[Math.max(0,n-1)],h=s[Math.min(i-1,n+2)],f=(a[t]-c[t])/(a[0]-c[0])*o,u=(h[t]-r[t])/(h[0]-r[0])*o,d=l*l,g=d*l;return(2*g-3*d+1)*r[t]+(g-2*d+l)*f+(3*d-2*g)*a[t]+(g-d)*u}const St=(s,e,t)=>{const i=Math.max(t-Math.abs(s-e),0)/t;return Math.min(s,e)-i*i*t*.25},xi=(s,e,t,i,n,r)=>{const a=Math.hypot(s/i,e/n,t/r);return a<1e-6?-Math.min(i,n,r):a*(a-1)/Math.hypot(s/i/i,e/n/n,t/r/r)},Da=[[.8,.12,.084,.01],[.88,.136,.09,.012],[.94,.142,.091,.011],[1,.135,.085,.007],[1.06,.12,.077,.002],[1.115,.111,.072,0],[1.18,.116,.076,0],[1.25,.127,.083,.003],[1.31,.137,.083,.006],[1.36,.138,.073,.01],[1.4,.118,.06,.013],[1.44,.075,.05,.015],[1.48,.05,.045,.015]],Ia=[[0,.036,.042,.038],[.3,.044,.038,.044],[.55,.054,.031,.056],[.8,.057,.022,.076],[1,.046,.009,.092]],Uv=[[0,.07,.004],[.3,.068,.002],[.65,.057,-.003],[1,.0435,-.003]],Nv=[[0,.044,0],[.12,.043,.004],[.32,.048,.014],[.6,.037,.009],[.85,.026,.002],[1,.026,0]],Fv=[[0,.038,0],[.2,.0385,0],[.5,.032,0],[.95,.0275,0],[1.15,.0305,0],[1.4,.027,0],[1.75,.0195,0],[1.9,.0185,0]];function qc(s,e,t,i,n,r){const a=n[0]-i[0],o=n[1]-i[1],l=n[2]-i[2],c=de(((s-i[0])*a+(e-i[1])*o+(t-i[2])*l)/(a*a+o*o+l*l));return Math.hypot(s-i[0]-a*c,e-i[1]-o*c,t-i[2]-l*c-Ni(r,c,2))-Ni(r,c,1)}function Ui(s,e,t){const i=Math.abs(s),n=Math.hypot(s,.035),r=Math.hypot(s,.065),a=Qe;let o=1;if(e>.72&&e<1.6){const l=Ni(Da,e,1),c=Ni(Da,e,2),h=t-Ni(Da,e,3),f=Math.hypot(i/l,h/c);o=f<1e-6?-c:f*(f-1)/Math.hypot(i/l/l,h/c/c),o=-St(-o,e-.85,.09),o=-St(-o,1.47-e,.04),o=St(o,xi(n-.058,e-1.275,t+.05,.05,.056,.043),.05),o=St(o,xi(r-.066,e-.905,t-.03,.07,.085,.06),.07);const u=de(((i-.02)*.125+(e-1.432)*-.03)/(.125*.125+.03*.03));o=St(o,Math.hypot(i-.02-.125*u,e-1.432+.03*u,t-.012)-q(.03,.036,u),.06);const d=de((e-1.4)/.17);o=St(o,-St(St(q(.049,.0425,d)-Math.hypot(i,(t-q(.018,.004,d))*.95),e-1.37,.06),1.6-e,.02),.055)}if(e>1.46){let l=xi(i,e-1.645,t-.01,.071,.083,.088);l=St(l,xi(i,e-1.592,t+.034,.047,.066,.05),.045),l=St(l,xi(i,e-1.612,t+.078,.008,.02,.012),.025),o=St(o,l,.03)}if(e>1.24){const l=de((1.655-e)/.33),c=Math.hypot(Math.max(0,i-Ni(Ia,l,1)),Math.max(0,e-1.655,1.325+7*(s-.012)**2-e),t-Ni(Ia,l,3))-Ni(Ia,l,2)-.0028*l*Math.sin(s*175+2.5*Math.sin(e*16)),h=Math.max(xi(i,e-1.65,t-.018,.08,.089,.09),-(t+.035+(e-1.65)*.55));o=St(o,St(h,c,.04),.01)}if(e<1.06){let l=St(qc(i,e,t,a.hip,a.knee,Uv),qc(i,e,t,a.knee,a.ankle,Nv),.01);if(e<.25){const c=de((.02-t)/.15),h=Math.hypot(Math.max(0,Math.abs(i-q(.064,.073,c))-q(.006,.017,c)),(e-q(.036,.016,c))*.9,t-q(.02,-.13,c))-q(.027,.0125,c);l=St(l,h,.05),l=St(l,xi(i-.064,e-.032,t-.03,.023,.031,.026),.025)}o=St(o,l,.07*$e(.62,.8,e)+.001),o=St(o,xi(i,e-.85,t-.016,.06,.07,.072),.05)}if(i>.08&&e>.8){const l=i-a.shoulder[0],c=e-a.shoulder[1],h=t-a.shoulder[2],f=l*Rs+c*Cs,u=-l*Cs+c*Rs,d=a.upper+a.fore,g=de(f,0,d),M=g<a.upper?g/a.upper:1+(g-a.upper)/a.fore;let m=Math.hypot(f-g,u,h)-Ni(Fv,M,1);const p=f-d;if(p>-.12){m=St(m,xi(p-.048,u,h,.056,.0135,.031),.024),m=St(m,xi(p-.112,u+.003,h,.064,.0095,.022),.02);const _=de(((p-.02)*.05+(h+.02)*-.036)/(.05*.05+.036*.036));m=St(m,Math.hypot(p-.02-.05*_,u,h+.02+.036*_)-q(.0115,.0075,_),.014)}o=St(o,m,.055)}return o}function Ov(s,e){const t=Math.abs(s),i=s>0?1:0,n=Qe,r=new Array(Sr.length).fill(0),a=(C,P,F)=>$e(C-P,C+P,F),o=t-n.shoulder[0],l=e-n.shoulder[1],c=o*Rs+l*Cs,h=Math.abs(-o*Cs+l*Rs),f=e>.8?a(.01,.075,c)*(1-$e(.05,.09,h-Math.max(0,c-.1))):0,u=a(n.upper,.05,c),d=a(n.upper+n.fore,.025,c);r[5+i]=f*(1-u),r[7+i]=f*u*(1-d),r[9+i]=f*d;const g=1-f,M=1-a(.895,.075,e),m=1-a(.5,.05,e),p=1-a(.085,.03,e),_=.5+.5*$e(0,.03,t);for(const[C,P]of[[i,_],[1-i,1-_]])r[11+C]=g*M*(1-m)*P,r[13+C]=g*M*m*(1-p)*P,r[15+C]=g*M*p*P;const T=g*(1-M),b=a(1.02,.07,e),w=a(1.17,.07,e),S=a(1.45,.035,e),A=a(1.55,.025,e);r[0]=T*(1-b),r[1]=T*b*(1-w),r[2]=T*w*(1-S),r[3]=T*S*(1-A),r[4]=T*A;const x=r.map((C,P)=>[P,C]).sort((C,P)=>P[1]-C[1]).slice(0,4),E=x.reduce((C,P)=>C+P[1],0);return x.map(([C,P])=>[C,P/E])}function Bv(s=.0085){const t=[-.78,-.03,-.21],i=[1.56,1.8,.42].map(b=>Math.ceil(b/s/6)*6+1),[n,r,a]=i,o=new Float32Array(n*r*a).fill(1),l=(b,w,S)=>b+n*(w+r*S),c=6*s*1.15,h=6*s/2;for(let b=0;b<a-1;b+=6)for(let w=0;w<r-1;w+=6)for(let S=0;S<n-1;S+=6){const A=Ui(t[0]+S*s+h,t[1]+w*s+h,t[2]+b*s+h);if(!(A>c))for(let x=b;x<=b+6;x++)for(let E=w;E<=w+6;E++)for(let C=S;C<=S+6;C++){const P=l(C,E,x);o[P]===1&&(o[P]=A<-c?-.5:Ui(t[0]+C*s,t[1]+E*s,t[2]+x*s))}}const f=new Int32Array(n*r*a).fill(-1),u=[],d=[],g=[],M=[],m=[],p=(b,w,S)=>{const x=[Ui(b+.002,w,S)-Ui(b-.002,w,S),Ui(b,w+.002,S)-Ui(b,w-.002,S),Ui(b,w,S+.002)-Ui(b,w,S-.002)],E=Math.hypot(x[0],x[1],x[2])||1;return x.map(C=>C/E)};for(let b=0;b<a-1;b++)for(let w=0;w<r-1;w++)for(let S=0;S<n-1;S++){const A=l(S,w,b);let x=0;for(let U=0;U<8;U++)o[A+(U&1)+(U>>1&1)*n+(U>>2)*n*r]<0&&x++;if(x===0||x===8)continue;const E=[0,0,0];let C=0;for(let U=0;U<8;U++)for(let L=0;L<3;L++){if(U>>L&1)continue;const B=U|1<<L,Z=o[A+(U&1)+(U>>1&1)*n+(U>>2)*n*r],k=o[A+(B&1)+(B>>1&1)*n+(B>>2)*n*r];if(Z<0!=k<0){for(let K=0;K<3;K++)E[K]+=K===L?Z/(Z-k):U>>K&1;C++}}const P=[S,w,b].map((U,L)=>t[L]+(U+E[L]/C)*s);let F=p(P[0],P[1],P[2]);for(let U=0;U<1;U++){const L=de(Ui(P[0],P[1],P[2]),-s,s)*.8;for(let B=0;B<3;B++)P[B]-=F[B]*L;F=p(P[0],P[1],P[2])}f[A]=u.length/3,u.push(P[0],P[1],P[2]),d.push(F[0],F[1],F[2]);for(const[U,L]of Ov(P[0],P[1]))g.push(U),M.push(L)}const _=[1,n,n*r];for(let b=1;b<a-1;b++)for(let w=1;w<r-1;w++)for(let S=1;S<n-1;S++)for(let A=0;A<3;A++){const x=l(S,w,b),E=o[x]<0;if(E===o[x+_[A]]<0)continue;const C=_[(A+1)%3],P=_[(A+2)%3],[F,U,L,B]=[f[x],f[x-C],f[x-C-P],f[x-P]];E?m.push(F,U,L,F,L,B):m.push(F,L,U,F,B,L)}const T=new ri;return T.setAttribute("position",new Xt(u,3)),T.setAttribute("normal",new Xt(d,3)),T.setAttribute("skinIndex",new tl(g,4)),T.setAttribute("skinWeight",new Xt(M,4)),T.setIndex(m),T}const Gt=(s,e=1)=>new z(s[0]*e,s[1],s[2]),kv=new z(0,-1,0),Ua=new z(0,1,0),zv=new z(1,0,0),fr=new z(0,0,1),Hv=Gt(Qe.knee).distanceTo(Gt(Qe.hip)),Gv=Gt(Qe.ankle).distanceTo(Gt(Qe.knee)),Xc=Qe.ankle[1],ms={upper:.296,fore:.261,thigh:.42,shin:.42,trunk:.5},Vv=.62;class Wv extends Vn{at=Or();skin=Object.assign(new kf({color:5591146,roughness:.62}),{onBeforeCompile:e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(.30, .36, .52) * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.6) + vec3(.012, .013, .02);`)}});bones=Sr.map(()=>new _h);aims=new Map;was=new z(NaN,0,0);time=0;stride=0;phase=0;yaw=0;seen=0;constructor(){super();const e=new Cf(Bv(),this.skin);e.frustumCulled=!1;const t=[Qe.pelvis,Qe.spine,Qe.chest,Qe.neck,Qe.head].map(r=>Gt(r)),i=Gt(Qe.arm),n=[0,Qe.upper,Qe.upper+Qe.fore].map(r=>Gt(Qe.shoulder).addScaledVector(i,r));for(const r of[...n,Gt(Qe.hip),Gt(Qe.knee),Gt(Qe.ankle)])t.push(r.clone().setX(-r.x),r);this.bones.forEach((r,a)=>{r.position.copy(t[a]),this.add(r),r.updateMatrixWorld(!0)}),this.add(e),e.bind(new nl(this.bones),new et),this.pose(void 0,1)}pose(e,t){this.time+=t,this.seen=ne(this.seen,e?1:0,.25,t),this.walk(!!e,t);const i=this.atEase(),n=e?.03:.12;this.at.forEach((k,K)=>{const W=e?.joints[K]??i[K];k.x=ne(k.x,W.x,n,t),k.y=ne(k.y,W.y,n,t)});const r=this.at,a=(k,K)=>({x:(r[k].x+r[K].x)/2,y:(r[k].y+r[K].y)/2}),o=a(5,6),l=a(11,12),c=a(3,4),h=this.stride,f=Math.sin(this.phase),u=(k,K)=>k.applyAxisAngle(zv,K),d=this.aim("trunk",l,o,ms.trunk,-1,t),g=(k,K)=>de(Math.atan2(r[K].y-r[k].y,Math.max(r[K].x-r[k].x,.08)),-.5,.5),M=new Dt().setFromUnitVectors(Ua,d),m=new Dt,p=new Dt().setFromAxisAngle(Ua,h*f*.12),_=new Dt().setFromAxisAngle(fr,g(11,12)*.7).multiply(m.clone().slerp(M,.3)).multiply(p),T=new Dt().setFromAxisAngle(fr,g(5,6)*.6).multiply(M).multiply(p.clone().invert()),b=_.clone().slerp(T,.5),w=Gt(Qe.pelvis).setX(l.x),S=(k,K,W,J,ee=1)=>Gt(J,ee).sub(Gt(W)).applyQuaternion(K).add(k),A=S(w,_,Qe.pelvis,Qe.spine),x=S(A,b,Qe.spine,Qe.chest),E=S(x,T,Qe.chest,Qe.neck),C=de(Math.atan2(o.x-c.x,Math.max(c.y-o.y,.05)),-.6,.6),P=new Dt().setFromAxisAngle(fr,C*.8),F=T.clone().slerp(P,.5),U=(k,K,W)=>{const J=this.bones[Sr.indexOf(k)];J.position.copy(K),J.quaternion.copy(W)};U("pelvis",w,_),U("spine",A,b),U("chest",x,T),U("neck",E,F),U("head",S(E,F,Qe.neck,Qe.head),P);let L=1/0;for(const[k,K,W]of[["L",-1,0],["R",1,1]]){const J=Gt(Qe.arm,K),ee=u(this.aim("upper"+k,r[5+W],r[7+W],ms.upper,-1,t).clone(),K*f*h*.38),ye=u(this.aim("fore"+k,r[7+W],r[9+W],ms.fore,-1,t).clone(),K*f*h*.38+h*.3),_e=S(x,T,Qe.chest,Qe.shoulder,K);_e.y+=.045*$e(-.3,1,ee.y),_e.x-=K*.02*$e(0,1,ee.y);const tt=new Dt().setFromUnitVectors(J.clone().applyQuaternion(T),ee).multiply(T),Ve=new Dt().setFromUnitVectors(J.clone().applyQuaternion(tt),ye).multiply(tt),ze=_e.clone().addScaledVector(ee,Qe.upper),Y=ze.clone().addScaledVector(ye,Qe.fore);U(`arm${k}`,_e,tt),U(`fore${k}`,ze,Ve),U(`hand${k}`,Y,Ve.clone().multiply(new Dt().setFromAxisAngle(fr,-K*.16)));const j=S(w,_,Qe.pelvis,Qe.hip,K),ge={x:r[15+W].x,y:Math.max(r[15+W].y,.08)},Ie={x:r[13+W].x,y:Math.max(r[13+W].y,ge.y+.1)},pe=-K*f,Ue=h*(.05+.6*Math.max(0,-K*Math.cos(this.phase))),lt=u(this.aim("thigh"+k,r[11+W],Ie,ms.thigh,-1,t).clone(),h*(.42*pe+Ue*.35)),Oe=u(this.aim("shin"+k,Ie,ge,ms.shin,1,t).clone(),h*.42*pe-Ue*.65),He=Gt([0,-1,0]),at=new Dt().setFromUnitVectors(He,lt),ke=new Dt().setFromUnitVectors(He,Oe),Xe=j.clone().addScaledVector(lt,Hv),ft=Xe.clone().addScaledVector(Oe,Gv);U(`thigh${k}`,j,at),U(`shin${k}`,Xe,ke),U(`foot${k}`,ft,ke),L=Math.min(L,ft.y)}const B=Math.max(0,Math.min(r[15].y,r[16].y)-.16)*this.seen,Z=Xc+B-L;for(const k of this.bones)k.position.y+=Z;for(const[k,K]of[["L","footL"],["R","footR"]]){const W=this.bones[Sr.indexOf(K)],J=$e(.01,.16,W.position.y-Xc),ee=new Dt().setFromAxisAngle(Ua,k==="L"?.16:-.16);W.quaternion.copy(ee.slerp(W.quaternion,J*.85))}this.rotation.y=this.yaw}aim(e,t,i,n,r,a){const o=i.x-t.x,l=i.y-t.y,c=Math.hypot(o,l),h=Math.min(1,c/n/.87),f=c<1e-4?kv.clone():new z(o/c*h,l/c*h,r*Math.sqrt(1-h*h)),u=this.aims.get(e);return u?(u.set(ne(u.x,f.x,.05,a),ne(u.y,f.y,.05,a),ne(u.z,f.z,.1,a)),u.lengthSq()<1e-6?u.copy(f).normalize():u.normalize()):(this.aims.set(e,f.normalize()),f)}walk(e,t){const i=this.position.x,n=this.position.z,r=Number.isNaN(this.was.x)?0:i-this.was.x,a=Number.isNaN(this.was.x)?0:n-this.was.z,o=Math.hypot(r,a),l=o/Math.max(t,.001);this.was.set(i,0,n);const c=e||l>12?0:$e(.08,.7,l);this.stride=ne(this.stride,c,.18,t),l<12&&(this.phase+=o/Vv*Math.PI*(e?0:1));const h=c>.05?Math.atan2(-r,-a)*c:0,f=Math.atan2(Math.sin(h-this.yaw),Math.cos(h-this.yaw));this.yaw+=f*(1-Math.exp(-t/.22))}atEase(){const e=this.time,t=Math.sin(e*.35+1.2),i=t*(1.5-.5*t*t),n=1-this.stride,r=Math.sin(e*1.5)*.004;return qv.map((a,o)=>{let{x:l,y:c}=a;const h=Math.sign(l);return o<5?l+=i*.012*n:o<7?c+=-h*i*.014*n+r:o<9?(l=h*.235+i*.01*n,c+=r):o<11?l=h*q(.245,.235,this.stride):o<13?(l+=i*.03*n,c+=h*i*.014*n):o<15?(l=h*.078+i*.02*n,c+=Math.max(0,-h*i)*.055*n):l=h*.075,{x:l,y:c}})}}const qv=Or(),Xv=.6,Na=.25;class Yv{motors;layout;view="visitor";stage;renderer;scene=new Cr;camera=new Zt(52,1,.1,60);composer;bloom;panels=new Vn;state;offsets;visitor=new Wv;armLight=new ac(16777215,0,6,1.6);wallLight=new ac(16777215,0,9,1.4);look=new z(0,2.2,0);place;smoothDt=1/60;ratio=Math.min(devicePixelRatio,1.5);settling=0;time=0;constructor(e,t){this.renderer=new Kg({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=ys,this.stage=new Iv(this.renderer),this.scene.add(this.panels),this.scene.background=new We(65795),this.scene.add(this.armLight,this.wallLight),this.scene.add(this.visitor);const i=new Rt(1,1,{type:It,samples:4});this.composer=new ev(this.renderer,i),this.composer.addPass(new iv(this.scene,this.camera)),this.bloom=new es(new De(256,256),.3,.55,.6),this.composer.addPass(this.bloom),this.composer.addPass(new tv),this.setBody(t),this.resize(),addEventListener("resize",()=>this.resize())}positions(){return this.place}get stroke(){return this.motors.limits.stroke}setBody(e){for(const c of this.panels.children)c.geometry.dispose(),c.material.dispose(),c.dispose();this.panels.clear(),this.state?.dispose();const{cols:t,rows:i,panel:n}=this.layout=sv(e),r=t*i;this.stage.fit(this.layout),this.place=new Float32Array(r),this.motors=new rv(r,Ih[e].limits),this.state=new Is(new Float32Array(r*4),t,i,jt,Qt);const a=new is(n*.992,n*.992,1);a.translate(0,0,-.5);const o=new Float32Array(r*2);for(let c=0;c<r;c++)o[c*2]=c%t,o[c*2+1]=Math.floor(c/t);a.setAttribute("aCell",new Lr(o,2)),this.offsets=new Lr(new Float32Array(r),1).setUsage(fh),a.setAttribute("aOut",this.offsets);const l=c=>{const h=new Df(a,new bt({uniforms:{uImage:{value:this.stage.image.texture},uAverage:{value:this.stage.cells.texture},uGrid:{value:new De(t,i)},uState:{value:this.state},uStroke:{value:this.stroke},uPanel:{value:n},uMirror:{value:c},uClean:{value:0}},vertexShader:Kv,fragmentShader:$v,side:hi}),r);h.frustumCulled=!1;const f=new et;for(let u=0;u<r;u++)h.setMatrixAt(u,f.makeTranslation((o[u*2]-(t-1)/2)*n,Na+(o[u*2+1]+.5)*n,0));c&&(h.scale.y=-1),this.panels.add(h)};l(0),l(1)}send(e,t){this.motors.update(e.extension,t);const i=this.state.image.data,{stroke:n,jitter:r}=this.motors.limits;for(let a=0;a<e.light.length;a++){const o=this.motors.broken[a]?0:(Math.random()-.5)*r;this.offsets.array[a]=this.motors.position[a]+o,i[a*4]=e.light[a],i[a*4+2]=this.place[a]=this.motors.position[a]/n}this.offsets.needsUpdate=!0,this.state.needsUpdate=!0,this.time+=t}draw(e,t,i){this.smoothDt=ne(this.smoothDt,i,1,i),this.settling+=i,this.settling>4&&this.smoothDt>1/45&&this.ratio>1&&(this.ratio=Math.max(1,this.ratio-.25),this.settling=0,this.resize());const n=Mn(e,this.layout),r=Fo(e);this.visitor.visible=t&&e.present&&this.view!=="eyes",this.visitor.position.set(n,0,r),this.visitor.pose(e.present?e.body:void 0,i),this.lightVisitor(n,r);const a=Math.sin(this.time*.17)*.25,o=this.view==="side"?[n-2.7,1.6,r*.35+.75,n+.2,1.45,r*.4]:this.view==="behind"?[n*.55-1.15,2.75,r+3.2,n*.4+.1,1.9,0]:this.view==="eyes"?[n,1.65,r+.25,n*.96,1.75,0]:[n*.35+a-3.4,2.1,5.6,n*.3-.3,2.05,0],l=(f,u)=>ne(f,u,this.view==="eyes"?.25:.7,i);this.camera.position.set(l(this.camera.position.x,o[0]),l(this.camera.position.y,o[1]),l(this.camera.position.z,o[2])),this.look.set(l(this.look.x,o[3]),l(this.look.y,o[4]),l(this.look.z,o[5])),this.camera.lookAt(this.look);const{clean:c,image:h}=this.stage;this.renderer.toneMapping=c>.5?kr:ys,this.bloom.strength=.3*(1-c),this.bloom.enabled=c<.98;for(const f of this.panels.children){const u=f.material.uniforms;u.uImage.value=h.texture,u.uAverage.value=this.stage.cells.texture,u.uClean.value=c}this.composer.render(i)}lightVisitor(e,t){const{cols:i}=this.layout,n=this.state.image.data,r=this.stage.colors,{panel:a}=this.layout;let o=0,l=1/0;for(let f=0;f<this.motors.count;f++){const u=(f%i-(i-1)/2)*a,d=Na+(Math.floor(f/i)+.5)*a,g=Math.hypot(u-e,d-1.3,t-this.motors.position[f]);g<l&&(l=g,o=f)}const c=new z((o%i-(i-1)/2)*a,Na+(Math.floor(o/i)+.5)*a,this.motors.position[o]+.15);this.armLight.position.lerp(c,.2);const h=f=>new We(r[f*4]/255,r[f*4+1]/255,r[f*4+2]/255);this.armLight.color.lerp(h(o),.2),this.armLight.intensity=16*n[o*4],this.wallLight.color.lerp(h(Math.min(this.motors.count-1,o+i*Math.round(1/a))),.1),this.wallLight.intensity=14,this.wallLight.position.set(e-1.2,2.6,.4)}resize(){this.renderer.setPixelRatio(this.ratio),this.composer.setPixelRatio(this.ratio),this.renderer.setSize(innerWidth,innerHeight,!1),this.composer.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.fov=de(52*Math.max(1,1.6/this.camera.aspect),52,95),this.camera.updateProjectionMatrix(),this.camera.position.lengthSq()===0&&this.camera.position.set(0,1.7,6.9)}}const Kv=`
attribute vec2 aCell; attribute float aOut;
uniform float uStroke;
varying vec2 vCell, vFace; varying vec3 vN; varying float vOut, vBack, vY;
void main(){
  // The front face travels; the back stays in the wall, so a panel stretches out like an arm.
  vec3 p = position; p.z = position.z < -.5 ? -${Xv.toFixed(2)} : aOut;
  vCell = aCell; vFace = uv; vN = normal; vOut = aOut / uStroke; vBack = aOut - p.z;
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.); vY = w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,$v=`
uniform sampler2D uImage, uAverage, uState; uniform vec2 uGrid; uniform float uMirror, uStroke, uPanel, uClean;
varying vec2 vCell, vFace; varying vec3 vN; varying float vOut, vBack, vY;
// How far out the neighbor in this direction is, in metres. Past the edge there is only the frame.
float out_(vec2 dir){ vec2 c = vCell + dir;
  if (c.x < 0. || c.y < 0. || c.x >= uGrid.x || c.y >= uGrid.y) return 0.;
  return texelFetch(uState, ivec2(c), 0).b * uStroke; }
// Shadow where a neighbor stands further out than this panel.
float shade(vec2 dir, float dist, float here){ float d = max(out_(dir) - here, 0.);
  return 1. - .75 * smoothstep(0., .15, d) * exp(-dist * uPanel / (.02 + d * .5)); }
void main(){
  vec3 col; float here = vOut * uStroke;
  if (vN.z > .5) {
    vec2 e = min(vFace, 1. - vFace);
    float frame = smoothstep(0., .025, min(e.x, e.y));
    // The LEDs show the picture. A little of the panel's average color keeps the cells readable.
    col = mix(texture2D(uImage, (vCell + vFace) / uGrid).rgb, texelFetch(uAverage, ivec2(vCell), 0).rgb, .18 * (1. - uClean));
    col *= texelFetch(uState, ivec2(vCell), 0).r * mix(1.75, 1., uClean) * frame;
    col *= shade(vec2(-1,0), vFace.x, here) * shade(vec2(1,0), 1.-vFace.x, here) * shade(vec2(0,-1), vFace.y, here) * shade(vec2(0,1), 1.-vFace.y, here);
  } else if (vN.z < -.5) { col = vec3(0.);
  } else {
    // The sides are dark metal, lit by the panel next to them, strongest where the two meet.
    ivec2 next = clamp(ivec2(vCell + vN.xy), ivec2(0), ivec2(uGrid) - 1);
    col = texelFetch(uAverage, next, 0).rgb * texelFetch(uState, next, 0).r * .55 * exp(-max(here - out_(vN.xy) - vBack, 0.) * 4.5) + vec3(.0015);
  }
  // A little light in the room, so the panels can be seen moving under a dark image.
  float room = uClean * (vN.z > .5 ? .005 + .034 * vOut * vOut : vN.z < -.5 ? 0. : (vN.y > .5 ? .05 : vN.x < -.5 ? .034 : .012) * exp(-max(vBack, 0.) * 5.));
  if (vN.z > .5) room *= shade(vec2(-1,0), vFace.x, here) * shade(vec2(1,0), 1.-vFace.x, here) * shade(vec2(0,1), 1.-vFace.y, here);
  col += vec3(.62, .72, 1.) * room;
  if (uMirror > .5) col *= .22 * exp(vY * .9);
  gl_FragColor = vec4(col, 1.);
}`,qe=s=>document.getElementById(s),al=qe("room"),Ps=Ls.first();let $n=Ls.first();const ti=new Yv(al,"fast"),ts=new bu(Math.random,Ps),en=new nu(ti.layout,Ps);let wi=new Jc(ti);const Ei=s=>{qe("message").textContent=s};let _i,Zn,pn,_s,Jn,qn,dr="";async function Bh(){if(!_i){_i=new AudioContext({latencyHint:"interactive"}),Zn=new hu(_i),pn=_i.createGain(),pn.gain.value=qe("volume").valueAsNumber**2,pn.connect(_i.destination),_s=new Mu(_i),_s.output.connect(Zn.input),_s.output.connect(pn),Jn=new Audio,Jn.loop=!0;const s=_i.createMediaElementSource(Jn);s.connect(Zn.input),s.connect(pn)}await _i.resume()}function No(){_s?.stop(),Jn?.pause(),qn&&(qn.mediaStream.getTracks().forEach(s=>s.stop()),qn.disconnect(),qn=void 0)}async function kh(s){try{if(s==="none"){No(),Ei("Silence. It will slowly fall asleep.");return}if(s==="song"){qe("song").click();return}if(await Bh(),No(),s==="track"&&(_s.start(),Ei("Built-in track. It starts almost silent; the beat arrives after 12 seconds.")),s==="mic"){const e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});qn=_i.createMediaStreamSource(e),qn.connect(Zn.input),Ei("Listening through the microphone. Nothing is recorded.")}}catch(e){Ei(`Could not start the sound: ${e.message}`)}}qe("song").addEventListener("change",async s=>{const e=s.target,t=e.files?.[0];if(t){await Bh(),No(),dr&&URL.revokeObjectURL(dr),dr=URL.createObjectURL(t),Jn.src=dr,e.value="";try{await Jn.play(),Ei(`Playing ${t.name}`)}catch(i){Ei(`Could not play this file: ${i.message}`)}}});let Xn=new Qc(al),Ir="mouse",Yc=0;async function Zv(s){const e=++Yc;s==="webcam"&&Ei("Opening its eyes. Allow the camera if the browser asks.");let t;try{t=s==="webcam"?await Br.open():s==="wander"?new xu:s==="none"?new _u:new Qc(al)}catch(i){Ei(`Could not open the camera: ${i.message}`),qe("sight").value=Ir;return}if(e!==Yc){t.stop();return}Xn.stop(),Xn=t,Ir=s,qe("seeing").hidden=s!=="webcam",(s==="webcam"||ti.view==="behind")&&(ti.view=s==="webcam"?"behind":"visitor",qe("view").value=ti.view),s==="webcam"&&Ei("Your movement stirs the picture, and the panels come out to meet you. Stand back so it can see your arms. No image is stored or sent.")}qe("volume").addEventListener("input",s=>{pn&&(pn.gain.value=s.target.valueAsNumber**2)});qe("begin").addEventListener("click",()=>{qe("intro").hidden=!0,qe("music").value="track",kh("track")});qe("quiet").addEventListener("click",()=>{qe("intro").hidden=!0});qe("music").addEventListener("change",s=>{kh(s.target.value)});qe("sight").addEventListener("change",s=>{Zv(s.target.value)});qe("view").addEventListener("change",s=>{ti.view=s.target.value});function Jv(s){ti.setBody(s),en.inhabit(ti.layout);const{stopped:e}=wi;wi=new Jc(ti),wi.stopped=e,qe("break").textContent="Break 20 motors"}qe("body").addEventListener("change",s=>Jv(s.target.value));function zh(){qe("scene").replaceChildren(new Option("It decides",""),...jc.filter(s=>Ba(s)===$n.world).map(s=>new Option(yi[s].label,s)))}zh();qe("scene").addEventListener("change",s=>{ts.pinned=s.target.value||null});qe("script").addEventListener("input",s=>{ts.script=s.target.value});qe("script").addEventListener("change",()=>{ts.script.trim()&&ts.say(en.mood)});function Qv(){qe("scene").value="",ts.next(en.mood)}for(const s of["shyness","curiosity","passion"]){const e=qe(s);e.value=String(Ps[s]),e.addEventListener("input",()=>{$n[s]=Ps[s]=e.valueAsNumber})}const Ms=Object.keys(Ls),jv=Ms.map(s=>{const e=Object.assign(document.createElement("button"),{textContent:Ls[s]().name});return e.addEventListener("click",()=>{e.blur(),ol(s)}),qe("soul").append(new Option(e.textContent,s)),qe("souls").append(e),e});let Ur="first";const Hh=()=>jv.forEach((s,e)=>s.setAttribute("aria-pressed",String(Ms[e]===Ur)));Hh();function ol(s){if(s!==Ur){Ur=s,$n=Ls[s](),Hh(),qe("soul").value=s,zh();for(const e of["shyness","curiosity","passion"])qe(e).value=String($n[e]);Ei(`Now it is ${$n.name}.`)}}qe("soul").addEventListener("change",s=>ol(s.target.value));qe("stop").addEventListener("click",Gh);qe("break").addEventListener("click",()=>{const s=ti.motors.broken,e=s.some(Boolean);if(s.fill(0),!e)for(let t=0;t<20;t++)s[Math.floor(Math.random()*s.length)]=1;qe("break").textContent=e?"Break 20 motors":"Repair motors"});function Gh(){wi.stopped=!wi.stopped,qe("stop").textContent=wi.stopped?"Resume":"Emergency stop",qe("stop").classList.toggle("on",wi.stopped)}addEventListener("change",s=>{s.target instanceof HTMLSelectElement&&s.target.blur()});addEventListener("keydown",s=>{if(s.target instanceof HTMLInputElement&&s.target.type==="text"){s.key==="Enter"&&s.target.blur();return}s.key.toLowerCase()==="n"&&Qv(),s.key.toLowerCase()==="s"&&!s.metaKey&&!s.ctrlKey&&ol(Ms[(Ms.indexOf(Ur)+1)%Ms.length]),s.key==="Escape"&&Gh(),s.key.toLowerCase()==="h"&&document.body.classList.toggle("bare")});const ex=[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[0,5],[0,6]],tx={body:"It sees you.",motion:"Something moves, but it cannot find a body. Step back, face the camera, and add light.",nothing:"It sees nobody. Stand where the camera sees your head and shoulders.",blind:"The body model could not start here. It only notices movement."};function ix(s){const e=qe("sketch"),t=e.getContext("2d"),i=s.spots,n=e.height,r=n*4/3,a=(e.width-r)/2;if(qe("sees").textContent=tx[s.sees],t.clearRect(0,0,e.width,n),s.sees!=="body")return;const o=l=>[a+(1-i[l].x)*r,i[l].y*n];t.strokeStyle=t.fillStyle="#c9f4ff",t.lineWidth=3,t.lineCap="round";for(const[l,c]of ex)i[l].sure>.3&&i[c].sure>.3&&(t.beginPath(),t.moveTo(...o(l)),t.lineTo(...o(c)),t.stroke());for(const l of[0,9,10])i[l].sure>.3&&(t.beginPath(),t.arc(...o(l),l?4:8,0,7),t.fill())}const nx={calm:"Calm",curious:"Curious",playful:"Playful",ecstatic:"Ecstatic",tired:"Tired"},sx={watch:"watching",approach:"coming closer",hesitate:"hesitating",wait:"waiting",invite:"calling"},rx=["awake","interest","trust","fright"];let Kc=performance.now();function Vh(s){const e=Math.min((s-Kc)/1e3,.05);Kc=s;const t={sound:Zn&&_i?.state==="running"?Zn.listen(e):$c(),person:Xn.read(e)};wi.person=t.person,lu(Ps,$n,e),wi.stopped||ti.stage.draw(ts.direct(en.mood,t,e),en.mood,t,Xn.motion,e),wi.send(en.live(t,e,ti.stage.picture),e),ti.draw(t.person,Ir==="mouse"||Ir==="wander"||!!t.person.body,e),Xn instanceof Br&&ix(Xn);for(const r of rx)qe(`m-${r}`).style.transform=`scaleX(${en.mood[r].toFixed(3)})`;const{inner:i}=en.mood,n=`${nx[i.feeling]}, ${i.welcome>.4?"greeting someone it knows":sx[i.way]}.`;qe("state").textContent!==n&&(qe("state").textContent=n),qe("m-known").style.transform=`scaleX(${i.known.toFixed(3)})`,requestAnimationFrame(Vh)}requestAnimationFrame(Vh);
