(function(){
'use strict';

var T=128,$=function(i){return document.getElementById(i)};
var G=5200,VJ=1850,VJ2=1700,V0=900,VM=2300,ACC=15,DT=.36,DV=1150,HW=70;


function sfx(f,d,ty,v,to,at){if(SIM||!AC||mute)return;var t=AC.currentTime+(at||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}
var AC=null,mute=false;
var HUSH=null,acT=0;
function audio(){var A=window.AudioContext||window.webkitAudioContext,now=Date.now();if(!A)return;
 try{if(navigator.audioSession)navigator.audioSession.type='playback';else if(!HUSH&&'ontouchend'in window&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)){HUSH=new Audio(hush());HUSH.loop=true;HUSH.setAttribute('playsinline','')}if(HUSH&&HUSH.paused&&!document.hidden){var q=HUSH.play();if(q&&q.catch)q.catch(function(){})}}catch(e){}
 try{if(AC&&AC.state==='running'){acT=0;return}
  if(AC&&acT&&now-acT>2500){try{AC.close()}catch(e){}AC=null}
  if(!AC){AC=new A();acT=0}if(!acT)acT=now;
  var p=AC.resume();if(p&&p.catch)p.catch(function(){});
  var s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,22050);s.connect(AC.destination);s.start(0);MUSIC.on(AC,mute)}catch(e){}}
function hush(){var n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),s='',i;function w(o,t){for(var k=0;k<t.length;k++)b[o+k]=t.charCodeAt(k)}w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(i=44;i<44+n;i++)b[i]=128;for(i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return'data:audio/wav;base64,'+btoa(s)}
['touchend','pointerup','click','keydown'].forEach(function(n){window.addEventListener(n,audio,true)});
document.addEventListener('visibilitychange',function(){if(document.hidden&&mode==='play'&&!SIM)pause(1);if(!AC)return;if(document.hidden){AC.suspend();if(HUSH)HUSH.pause()}else{acT=0;audio()}});
$('snd').onclick=function(){audio();mute=!mute;if(AC)MUSIC.on(AC,mute);$('snd').style.opacity=mute?.4:1};


var SIM=false,mode='title',time=0,P,SG,OB,RF,parts=[],pops=[],trail=[],cam=0,camY=0,shake=0,frz=0,wish=0,pts=[0,0,0],score=0,sv=14,fc=1,run=0,seen={},K={j:0,jp:0,dp:0},paused=0,R=Math.random;

var NOM={loqui:'Loqui',wicca:'Wicca',sirius:'Sirius'},CAT={wicca:['ww-','wi-'],sirius:['sw-','si-']},HERO='loqui';try{var h0=localStorage.getItem('loqui-arcobaleno-qui');if(NOM[h0])HERO=h0}catch(e){}

var FS=1.45,SS=1.2,HK={loqui:.88,wicca:.75,sirius:.7},FH=225,SH0=490;
var BEST=0;try{BEST=+localStorage.getItem('loqui-arcobaleno')||0}catch(e){}

function spd(t){return Math.min(VM,V0+ACC*t)}function speed(){return spd(run)}function fury(){return(speed()-V0)/(VM-V0)}
function rnd(a,b){return a+R()*(b-a)}
function begin(){SG=[island({x:-T*8,y:3*T,th:0,n:0},[0,0,2,0])];OB=[];RF=[];IC=LC=LI=0;P={x:0,y:hy(SG[0],0),sl:0,vy:0,on:1,dj:1,da:1,dash:0,cd:0,co:0,hel:0,g:0,dead:0,ph:0,land:0,x0:0};run=0;score=0;sv=14;fc=1;trail=[];pops=[];parts=[];cam=-W*.24;camY=0;K.j=K.jp=K.dp=0;grow()}

var LC=0,IC=0,LI=0;function grow(){while(SG[SG.length-1].x<P.x+W*2+4000){var a=SG[SG.length-1],n=a.n+1,eta=run+Math.max(0,a.x+a.w-P.x)/speed(),v=spd(eta),L=Math.min(1,eta/50),isle=IC>0||n>5&&n-LI>7&&R()<.16,two=!isle&&n>3&&(n===5||R()<.5+.25*L),ae=a.y+a.e,
  t=two?rnd(.58+.12*L,.68+.24*L):rnd(.34,.46+.15*L),dm=two?1.1+.8*L:n<4?.8:1.8,dy=Math.min(dm,rnd(two?-3.2:-2.6,dm)+Math.max(-.7,Math.min(.9,.5+(4-ae/T)*.12))),y=ae+dy*T,gap=v*t,
  
  dbl=two?(function(){if(ae/T<8&&R()<.5){dy=rnd(3.2,3.7);t=rnd(.56,.68)}else{dy=Math.min(1.6,Math.max(-2,dy));var t1=.43+Math.sqrt(2*(396-dy*T)/G),t2=.82+Math.sqrt(2*(731-dy*T)/G);t=t1+(t2-t1)*rnd(.16,.3+.18*L)}y=ae+dy*T;gap=v*t})():0,
  
  isl0=isle?(IC=IC>0?IC-1:1+(R()<.35?1:0),LI=n,t=rnd(.6,.64)+.1*L,dy=rnd(-.9,.6),y=ae+dy*T,gap=v*t):0,
  
  foe=!isle&&n>1&&(n===2||n===4||R()<.56+.36*L),roof=foe&&n>3&&(n===4||R()<.45),d1=roof?v*rnd(1.45,1.65)+200:v*rnd(1.25-.62*L,1.42-.58*L)+(two?v*.38:0),two2=foe&&!roof&&eta>18&&R()<.3+.45*L,d2=two2?v*rnd(.95-.2*L,1.15-.2*L)+280:0,w=foe?d1+d2+v*rnd(.85-.2*L,1.2-.35*L)+(roof?750:300):v*rnd(.85-.25*L,1.5-.55*L)+420,
  
  hT=y/T,ps=[],s;for(var j=Math.max(1,Math.min(9,Math.ceil((w-60)/1060)));j--;){
   var c,r,e=n<4;if(roof)c=R()<.6||hT<0?0:2;else{var d=hT>9?-1:hT<-1?1:ps.length&&LC&&R()<.4?LC:(r=R())<.36?1:r<.72?-1:0;c=d>0?(e||R()<.4?1:3):d<0?(e||R()<.4?2:4):e?0:[5,5,6,6,7,7,0][R()*7|0];LC=d}ps.push(c);hT+=[0,1.15,-1.7,2.2,-2.1,0,0,0,0][c]}
  if(isle)ps=[8];s=island({two:two?1:0,x:a.x+a.w+gap,y:y,th:Math.floor(n/4)%3,n:n},ps);w=s.w;
  
  if(two||R()<.75){var m=gap<620?3:4,h=(two?4.3:2.5)*T;for(var i=0;i<m;i++){var u=(i+.5)/m;OB.push({k:'star',x:a.x+a.w-60+(gap+120)*u,y:ae+(y-ae)*u+110+h*4*u*(1-u)*.82,i:R()*9})}}
  if(foe){roofAt(s,foeAt(s.x+d1,s,eta,s.x,n,roof),v,roof);if(two2)foeAt(s.x+d1+d2,s,eta,s.x+d1+200,n)}
  else if(!isle&&R()<.7){var hi=R()<.4;for(i=0;i<3;i++){var X=s.x+w*.42+i*150;OB.push({k:'star',x:X,y:hy(s,X)+(hi?330:100),i:R()*9})}}
  SG.push(s)}
 while(SG.length&&SG[0].x+SG[0].w<P.x-3000)SG.shift();OB=OB.filter(function(o){return o.x>P.x-2500&&!o.off});RF=RF.filter(function(r){return r.x+r.w>P.x-2500})}

var Z=2.3;function island(s,sh){var x=0,y=0;s.ps=sh.map(function(c){var k='is-'+s.th+c,a=SPR[k],p={k:k,x:x,y:y};x+=(a[5]-a[4])*Z;y+=(a[6]-a[22])*Z;return p});s.w=x;s.e=y;return s}

function hy(s,x){x=Math.max(0,Math.min(s.w-.01,x-s.x));var i=s.ps.length-1;while(i&&s.ps[i].x>x)i--;var p=s.ps[i],a=SPR[p.k],u=(x-p.x)/((a[5]-a[4])*Z)*16,n=Math.min(15,u|0);return s.y+p.y+(a[6]-a[6+n]-(a[7+n]-a[6+n])*(u-n))*Z}
function slope(s,x){return(hy(s,x+12)-hy(s,x-12))/24}

var STAT=['s1','s2','s3','s4','s5','s6'];
var FO=['dr','tr','tl','vg','ho'];
function foeAt(x,s,eta,x0,n,rf){var big=Math.abs(slope(s,x))<.16&&eta>7&&n>3&&R()<(rf?.6:.34),m=big||rf?'':eta>26&&R()<.35?'leap':eta>14&&R()<.5?'run':'',y=hy(s,x),o;OB.push(o={k:'fa',big:big?1:0,z:big&&rf?.78:1,f:big?STAT[Math.floor(R()*STAT.length)]:FO[Math.floor(R()*5)],p:[13,16,19,20][Math.floor(R()*4)],x:x,y:y,y0:y,x0:x0+90,m0:m,i:R()*9});return o}

var ZR=1.5;function roofAt(s,o,v,yes){if(!yes)return;var k='is-'+s.th+(R()<.6?0:1),a=SPR[k],w=(a[5]-a[4])*ZR,x=o.x-w*.29,g=-1e9;if(x+w+v*.3>s.x+s.w)return;for(var i=0;i<=8;i++)g=Math.max(g,hy(s,x+w*i/8));var r={k:k,x:x,w:w,y:g+(o.big?395:305)+105*ZR+(k.slice(-1)==='1'?20:0)};RF.push(r);if(s.n===4||R()<.55)return;o.off=1;r.pt=1;
 r.y=g+305+105*ZR+(k.slice(-1)==='1'?20:0);for(i=0;i<4;i++){var X=x+w*(.2+.2*i);OB.push({k:'star',x:X,y:rtop(r,X)+95,i:R()*9})}
 
 var xl=x+80-1.05*v,y0=hy(s,xl);[.2,.4,.62,.84].forEach(function(t){var u=t-.36,X=xl+v*t,Y=y0+(u<0?1850*t-2158*t*t:386+1700*u-(u<.39?2158*u*u:328+1684*(u-.39)+2600*(u-.39)*(u-.39)));if(X>s.x+90)OB.push({k:'star',x:X,y:Math.min(Y,r.y+60)+85,i:R()*9})})}
function rtop(r,x){var a=SPR[r.k],u=Math.max(0,Math.min(15.999,(x-r.x)/r.w*16)),n=u|0;return r.y+(a[6]-a[6+n]-(a[7+n]-a[6+n])*(u-n))*ZR}

function rlow(r,x){var u=(x-r.x)/r.w;return rtop(r,x)-ZR*(22+83*Math.max(0,Math.min(1,u*5,(1-u)*5)))}

function roofs(x0,y0,v,dt){for(var i=0;i<RF.length;i++){var r=RF[i];if(P.x<r.x-HW*.7||P.x>r.x+r.w+HW*.5)continue;var t=rtop(r,P.x),sl=(rtop(r,P.x+12)-rtop(r,P.x-12))/24;if(P.y<=t&&P.vy<=Math.max(0,sl*v)&&(y0>=rtop(r,x0)-30||P.x<r.x+150&&P.y>t-110)){if(P.vy<-600){P.land=.12;puff(P.x,t+6,5,['#fff6e6','#e8d6ff'],420)}P.y=t;P.vy=0;P.on=1;P.rf=r;return}if(P.y<t&&P.y+95>rlow(r,P.x)){P.vy=Math.min(P.vy,-500);P.y=Math.max(rlow(r,P.x)-95,P.y-2800*dt)}}}
function seg(x){for(var i=0;i<SG.length;i++)if(x>=SG[i].x&&x<SG[i].x+SG[i].w)return SG[i];return null}


function puff(x,y,n,cs,v){if(SIM)return;for(var i=0;i<n;i++)parts.push({x:x,y:y,vx:(R()-.5)*(v||700),vy:(R()-.3)*(v||700),t:.5+R()*.5,c:cs[i%cs.length]})}
function pop(x,y,s,c){if(!SIM)pops.push({x:x,y:y,s:s,c:c,t:0})}
var RB=['#ff5d6c','#ff9f45','#ffe45c','#6fe08a','#5cc3ff','#b98bff'];

var slo=0,punch=0;var KO=[0,0];function blow(o){KO[o.big?1:0]++;slo=o.big?.24:0;punch=o.big?1:0;try{if(navigator.vibrate)navigator.vibrate(o.big?[45,30,70]:28)}catch(e){}
 var s={3:'Série x3\u00a0!',5:'Furie x5\u00a0!',8:'Épique x8\u00a0!',12:'Légende x12\u00a0!'}[fc]||(fc>12&&fc%5===0?'Légende x'+fc+'\u00a0!':'');if(s){SH.t=1;SH.s=s;[523,659,784,1047].forEach(function(f,i){sfx(f*(fc>4?1.5:1),.16,'square',.04,0,i*.06)})}}
function tick(dt){time+=dt;if(shake>0)shake-=dt;
 if(!SIM){parts=parts.filter(function(p){p.t-=dt;p.vy-=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.t>0});pops=pops.filter(function(p){p.t+=dt;p.y+=170*dt;return p.t<.8})}
 OB.forEach(function(o){if(o.dead){o.t+=dt;o.vy-=2600*dt;o.x+=o.vx*dt;o.y+=o.vy*dt}});
 if(mode!=='play')return;if(frz>0){frz-=dt;return}
 if(P.dead){P.dead+=dt;var B=P.bt,bg0=seg(B[0]),bh=bg0?hy(bg0,B[0]):0,by=B[1];if(!B[5]){B[3]-=3800*dt;B[0]+=B[2]*dt;B[1]+=B[3]*dt;B[4]+=17*dt;if(bg0&&by>=bh-20&&B[1]<bh+12){B[1]=bh+12;B[4]=0;B[5]=1}}
  if(P.sit)P.sit+=dt;else{var yb=P.y,gd;P.vy-=3600*dt;P.y+=P.vy*dt;P.x-=390*dt;gd=seg(P.x);var gy=gd?hy(gd,P.x):0;if(gd&&P.vy<0&&yb>=gy-20&&P.y<=gy){P.y=gy;P.sit=.001;if(!SIM){sfx(110,.12,'square',.05,60);puff(P.x,P.y+10,8,['#fff6e6','#ffe45c'],500)}}}
  if((P.sit>1.25||!P.sit&&P.dead>1.35)&&!P.done){P.done=1;tally()}return}
 run+=dt;var v=speed(),x0=P.x;K.jp-=dt;K.dp-=dt;P.cd-=dt;P.g-=dt;
 if(P.on){P.co=.1;P.dj=1;P.da=1;P.hel=0}else P.co-=dt;
 
 if(K.dp>0&&P.dash<=0&&P.cd<=0&&(P.on||P.da)){K.dp=0;if(!P.on)P.da=0;P.dash=DT;P.vy=0;P.hel=0;sfx(300,.34,'sawtooth',.045,1300);sfx(900,.25,'triangle',.05,2400);puff(P.x-60,P.y+80,14,RB,900)}
 if(K.jp>0){if(P.co>0){var gz=seg(P.x);P.vy=VJ+(gz&&!P.rf?Math.max(0,slope(gz,P.x))*speed()*.8:0);P.on=0;P.co=0;K.jp=0;P.dash=0;sfx(330,.16,'square',.03,700)}else if(P.dj){P.dj=0;P.vy=VJ2;P.hel=.55;P.dash=0;K.jp=0;sfx(494,.2,'square',.03,1050);puff(P.x,P.y+20,8,RB,600)}}
 if(P.dash>0){P.dash-=dt;P.x+=(v+DV*Math.min(1,P.dash/.12))*dt;if(P.dash<=0){P.cd=.24;P.g=.1}if(!P.on)P.vy=0}
 else{P.x+=v*dt;if(!P.on){P.vy-=(P.vy>0&&!K.j?G*1.8:Math.abs(P.vy)<330&&K.j?G*.55:P.vy>0?G*.83:G)*dt;if(P.vy<-2300)P.vy=-2300}}
 if(P.hel>0)P.hel-=dt;var y0=P.y;if(!P.on)P.y+=P.vy*dt;P.ph+=(P.x-x0);if(P.land>0)P.land-=dt;
 score+=(P.x-x0)/12.8;
 
 for(var i=0;i<SG.length;i++){var s=SG[i];if(x0+HW<=s.x&&P.x+HW>s.x&&P.y<s.y){if(P.y>s.y-100){P.y=s.y;P.vy=0;P.on=1;y0=s.y}else if(P.y+130>s.y-150){P.x=s.x-HW;return crash('mur')}}}
 var g=seg(P.x)||seg(P.x+HW*.8)||seg(P.x-HW*.6);
 var gh=g?hy(g,P.x):0;
 if(!P.on)P.rf=null;
 if(P.on&&P.rf){if(P.x>P.rf.x+P.rf.w+HW*.5){P.on=0;P.rf=null;P.vy=0}else P.y=rtop(P.rf,P.x)}
 else if(P.on){if(!g){P.on=0;P.vy=0}else P.y=gh}
 else if(g&&y0<hy(g,x0)-70)K.jp=0;
 else if(g&&P.y<=gh&&P.vy<=Math.max(0,slope(g,P.x)*v)){if(P.vy<-600){P.land=.12;puff(P.x,gh+6,5,['#fff6e6','#e8d6ff'],420)}P.y=gh;P.vy=0;P.on=1}
 if(!P.on)roofs(x0,y0,v,dt);
 var lo=1e9;SG.forEach(function(s){if(s.x<P.x+4000&&s.x+s.w>P.x-1500){lo=Math.min(lo,s.y+s.e);s.ps.forEach(function(p){lo=Math.min(lo,s.y+p.y)})}});if(!P.on&&P.y<lo-T*4)return crash('vide');
 for(i=0;i<OB.length;i++){var o=OB[i];if(o.off||o.dead)continue;var dx=o.x-P.x;
  if(o.k==='star'){if(Math.abs(dx)<125&&Math.abs(o.y-P.y-85)<135){o.off=1;score+=sv;pop(o.x,o.y+40,'+'+sv,'#ffe45c');sfx(660*Math.pow(2,Math.min(24,(sv/10-1)%12)/12),.13,'triangle',.07);puff(o.x,o.y,6,RB,520);sv+=10}else if(dx<-190&&!o.m){o.m=1;sv=14}}
  else if(o.m0&&dx<1700&&dx>-300&&foeMove(o,dt),Math.abs(dx=o.x-P.x)<HW+(o.big?54:44)&&P.y<o.y+(o.big?SH0*o.z:FH)&&P.y+115>o.y){if(P.dash>0||P.g>0){o.dead=1;o.t=0;o.vx=speed()+rnd(700,1300);o.vy=rnd(900,1500);o.rs=rnd(6,11);var pt=(o.big?200:100)*fc;score+=pt;pop(o.x,o.y+(o.big?410:285),'+'+pt,'#fff');if(o.big){o.vx=speed()*.5;o.y1=o.y;puff(o.x,o.y+280,18,['#fff'],1600);sfx(2093,.35,'triangle',.05,3136);sfx(95,.3,'sawtooth',.09,35)}fc++;if(!SIM){blow(o);light(o)}P.da=1;P.dj=1;P.cd=0;frz=SIM?0:.045;shake=.22;sfx(160,.22,'square',.07,50);sfx(1319,.3,'triangle',.07,2093,.03);puff(o.x,o.y+130,26,RB,1500)}else return crash('facho')}
  else if(dx<-260&&!o.m){o.m=1;fc=1}}
 if(!SIM){colour(dt);shout(dt);hint();var l=trail[trail.length-1];if(!l||P.x-l[0]>=24)trail.push([P.x,P.y+(CAT[HERO]?61:72)]);while(trail.length>44)trail.shift()}
 grow()}
function foeMove(o,dt){if(o.m0==='run'){o.x=Math.max(o.x0,o.x-280*dt);var g=seg(o.x);if(g)o.y=hy(g,o.x)}else{o.u=(o.u===undefined?o.i:o.u)+dt*3.3;o.y=o.y0+Math.abs(Math.sin(o.u))*285}}
function crash(w){P.dead=.001;P.why=w;P.bt=[P.x+120,P.y+110,420,1500,0];P.vy=w==='vide'?300:1250;P.on=0;P.dash=0;if(SIM)return;shake=.4;frz=.09;$('tip').textContent='';glow();puff(P.x,P.y+80,46,RB.concat(['#fff']),1900);sfx(220,.7,'sawtooth',.1,40);sfx(1568,.5,'triangle',.05,196,.05);MUSIC.play(null)}

var SH={n:0,t:0,s:''};function shout(dt){SH.t-=dt;var n=Math.floor(run/15);if(n>SH.n){SH.n=n;SH.t=1.1;SH.s=['','Plus vite\u00a0!','Encore plus vite\u00a0!',NOM[HERO]+', du calme\u00a0!','C’est de la folie\u00a0!'][Math.min(4,n)];sfx(523,.1,'square',.04);sfx(784,.1,'square',.04,0,.09);sfx(1047,.22,'square',.04,0,.18)}}

function glow(k){['J','S'].forEach(function(b){$(b).classList.toggle('tu',b===k)})}
function hint(){var t='',b='';if(!seen.f){var f=OB.find(function(o){return o.k==='fa'&&!o.dead&&o.x>P.x-50});if(f&&f.x-P.x<speed()*1.1){t='Fonce dedans !';b='S'}else if(OB.some(function(o){return o.dead}))seen.f=1}
 if(!t&&!seen.j){var s=seg(P.x);if(s&&s.n>0){if(s.n>1)seen.j=1}else if(s&&s.x+s.w-P.x<speed()*1.1){t='Saute !';b='J'}}
 if(!t&&!seen.d){var sd=SG.find(function(s){return s.x>P.x+HW}),se=sd&&SG[SG.indexOf(sd)-1];if(sd&&sd.two&&se){var td=(se.x+se.w-P.x)/speed();if(td<1.1){t='Saute x2\u00a0!';b='J'}if(td<.1)seen.q=1}else if(seen.q)seen.d=1}
 if(!t&&!seen.r){var rf=RF.find(function(r){return r.pt&&r.x+r.w>P.x}),tr=rf?(rf.x-P.x)/speed():9;if(P.rf&&P.rf.pt)seen.r=1;else if(tr<1.7&&tr>-.1){t='Monte\u00a0! Saute x2';b='J'}}
 if(!t&&SH.t>0)t=SH.s;
 if($('tip').textContent!==t){$('tip').textContent=t;glow(b)}}


function num(n){return String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g,' ')}
function over(h,html,b,fn){var o=$('over');o.hidden=false;o.innerHTML='<h1><b></b><i></i></h1><div class="bx"></div><button></button>';var hh=h.split('\n');o.children[0].className=hh[0].length>9?'t':hh[0].length>7?'w':'';o.children[0].children[0].textContent=hh[0];o.children[0].children[1].textContent=hh[1]||'';o.children[1].innerHTML=html;var q=o.children[2];q.dataset.t=b;q.textContent=b;q.onclick=function(){audio();o.hidden=true;fn()};ready()}
var PICK='<div class="he" role="group" aria-label="Qui court ?">'+Object.keys(NOM).map(function(k){return'<button data-h="'+k+'"><canvas></canvas>'+NOM[k]+'</button>'}).join('')+'</div>';
function picker(){[].forEach.call(document.querySelectorAll('.he button'),function(b){var k=b.dataset.h;b.setAttribute('aria-pressed',k===HERO);b.onclick=function(){audio();HERO=k;try{localStorage.setItem('loqui-arcobaleno-qui',k)}catch(e){}picker()};
 var c=b.firstChild,n=k==='loqui'?'un-01':CAT[k][0]+'08',a=SPR[n],d=Math.min(3,window.devicePixelRatio||1),w=c.clientWidth*d,h=c.clientHeight*d,z=Math.min(w/(a[2]+6),h/230);if(LD<NM.length||!w)return;c.width=w;c.height=h;var g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(IM.a,a[0],a[1],a[2],a[3],(w-a[2]*z)/2,(h-a[3]*z)/2,a[2]*z,a[3]*z)})}
function title(){mode='title';FB=FT=0;begin();over('PETS FACHOS\nAttack\u00a0!',PICK+'<p>Les fachos ont volé les couleurs. Cours, saute, fonce dedans et <span style="white-space:nowrap">rends-les</span> au monde\u00a0!</p>'+(BEST?'<p class="rec">Record : '+num(BEST)+'</p>':''),'COURIR',function(){pts=[0,0,0];KO=[0,0];wish=0;go()});picker()}
function go(){SH={n:0,t:0,s:''};FB=FT=CH=0;begin();mode='play';hud(1);MUSIC.play(PART[wish])}

var SAY={
 loqui:{mur:['UN MUR ! Je l’ai trouvé avec ma tête !','J’ai gagné contre le mur ! Non ? On vérifie ? ENCORE !','Ma corne est intacte. MA CORNE EST INTACTE !','C’était un accident. Un accident très précis.'],
  vide:['J’ai vu un bâton en bas ! C’était un nuage. ENCORE !','Je sais voler ! Je ne sais pas atterrir !','J’ai suivi mon nez. Mon nez ne connaît pas le vide.','On tombe, on remue la queue, on repart !'],
  facho:['Je voulais le mordre ! J’ai oublié d’ouvrir la bouche !','Il n’a même pas lancé la balle ! Quel monstre !','Ma corne était prête. MOI, PRESQUE.','Celui-là, il a un goût de rien du tout. Grrr !'],
  pause:['Pause ? PAUSE ? D’accord. Je suis TRÈS calme.']},
 wicca:{mur:['Un mur. Comme c’est original.','L’île a bougé. Ne discute pas.','J’ai vérifié : c’est solide.','Ce mur vient d’entrer sur ma liste.'],
  vide:['Je ne tombe pas. J’explore vers le bas.','Neuf vies, disent-ils. Je tiens les comptes.','On retombe toujours sur ses pattes. Encore faut-il un sol.','Le vide et moi, on s’est regardés. Il a perdu.'],
  facho:['Je suis une sorcière, pas un paillasson.','On fonce DEDANS. Je ne le répéterai pas.','Il sentait la défaite et l’eau de Cologne.','Je n’oublie jamais un visage. Surtout les moches.'],
  pause:['Prends ton temps. J’ai neuf vies.']},
 sirius:{mur:['Arre baba ! Qui a mis un mur ici ? Zéro organisation !','BONK ! Ma tête va bien, ji. Le mur, je ne sais pas.','Full-on piège, yaar ! Je dépose une réclamation !','J’ai fait un câlin au mur. Un peu froid, na ?'],
  vide:['Arre, je volais ! Tu as vu ? Bon, trois secondes !','En bas, que des nuages, yaar. Zéro croquette.','Chute first class, ji ! Cinq étoiles, je recommande !','Qui a rangé le sol ? Il était là il y a une minute !'],
  facho:['Il est plus grand que mon bol, yaar ! BEAUCOUP plus grand !','J’ai dit bonjour. Pas de réponse. Shameless fellow !','La prochaine fois, BONK d’abord, politesse après. Chalo !','C’était un échauffement, ji ! Très réaliste, na ?'],
  pause:['Chai break, ji ! Deux minutes, pas plus !']}},LS='';
function says(why){var L=SAY[HERO][why],l;do l=L[Math.random()*L.length|0];while(L.length>1&&l===LS);LS=l;return'<div class="say"><canvas data-p="'+(HERO==='loqui'?why==='pause'?'uj-12':'uj-11':CAT[HERO][1]+'02')+'"></canvas><p><b>'+NOM[HERO]+'</b>'+l.replace(/ ([!?:])/g,'\u00a0$1')+'</p></div>'}

function pic(c,n){var a=SPR[n],d=Math.min(3,window.devicePixelRatio||1),w=c.clientWidth*d,h=c.clientHeight*d;if(LD<NM.length||!w)return;var z=Math.min(w/(a[2]+6),h/(a[3]+4));c.width=w;c.height=h;var g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(IM.a,a[0],a[1],a[2],a[3],(w-a[2]*z)/2,h-a[3]*z,a[2]*z,a[3]*z)}
function tally(){pts[wish]=Math.floor(score);wish++;var tot=pts[0]+pts[1]+pts[2],rows='';for(var i=0;i<wish;i++)rows+='<div class="r"><span>Souhait '+(i+1)+'</span><b>'+num(pts[i])+'</b></div>';
 if(wish<3){mode='wait';return over('SOUHAIT '+wish+'\n'+['Envolé !','Évaporé !'][wish-1],says(P.why)+rows,'SOUHAIT '+(wish+1),go)}
 var rec=tot>BEST;if(rec){BEST=tot;try{localStorage.setItem('loqui-arcobaleno',tot)}catch(e){}}mode='wait';rows+='<div class="r tot"><span>Total</span><b>'+num(tot)+'</b></div>';if(rec)[523,659,784,1047,1319].forEach(function(f,i){sfx(f,.2,'square',.045,0,i*.1)});
 
 var ko='<p class="ko"><b>'+KO[0]+'</b> facho'+(KO[0]>1?'s':'')+' dégommé'+(KO[0]>1?'s':'')+(KO[1]?'<span>et '+KO[1]+' statue'+(KO[1]>1?'s':'')+' en miettes</span>':'')+'</p>';
 over(rec?'RECORD\nMagnifique !':'FIN\ndu rêve',ko+rows+(rec?'':'<p class="rec">Record : '+num(BEST)+'</p>')+PICK,'KEEP FIGHTING',function(){pts=[0,0,0];KO=[0,0];wish=0;go()});picker()}
var hs='';function hud(f){var t=num(score);if(t!==hs||f){hs=t;$('st').textContent=t;if(f)$('hp').textContent='★'.repeat(3-wish)+'☆'.repeat(wish)}}
function pause(v){paused=v;if(v)over('PAUSE\nRespire...',says('pause'),'REPRENDRE',function(){paused=0})}


function jump(){if(mode==='play'&&!paused){K.j=1;K.jp=.13}}function dash(){if(mode==='play'&&!paused)K.dp=.14}
function btn(id,dn,up){var q=$(id);q.addEventListener('pointerdown',function(e){e.preventDefault();try{q.setPointerCapture(e.pointerId)}catch(x){}q.classList.add('p');dn()});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){q.addEventListener(n,function(){q.classList.remove('p');if(up)up()})})}
btn('J',jump,function(){K.j=0});btn('S',dash);
$('cv').addEventListener('pointerdown',function(e){e.preventDefault();var r=$('cv').getBoundingClientRect();if(e.clientX-r.left<r.width/2)dash();else jump()});['pointerup','pointercancel'].forEach(function(n){$('cv').addEventListener(n,function(){K.j=0})});
document.oncontextmenu=function(e){e.preventDefault()};[$('ctl'),$('cv')].forEach(function(n){n.addEventListener('touchstart',function(e){e.preventDefault()},{passive:false})});
var KJ={Space:1,ArrowUp:1,KeyZ:1,KeyW:1},KD={KeyX:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};
addEventListener('keydown',function(e){if(mode!=='play'||paused)return;if(KJ[e.code]){e.preventDefault();if(!e.repeat)jump()}else if(KD[e.code]){e.preventDefault();if(!e.repeat)dash()}});addEventListener('keyup',function(e){if(KJ[e.code])K.j=0});addEventListener('blur',function(){K.j=0});


var cv=$('cv'),cx=cv.getContext('2d',{alpha:false}),W=1792,H=1800,q=1,QD=2.5,IM={},LD=0,NM=['a','b','bg-reve','bg-mare','bg-alba'];
NM.forEach(function(n){var i=new Image();i.onload=function(){i.ok=1;if((n==='a'||n==='b')&&window.createImageBitmap)createImageBitmap(i).then(function(b){IM[n]=b;LD++;ready()},function(){LD++;ready()});else{LD++;ready()}};i.onerror=function(){LD++;ready()};IM[n]=i;i.src='img/'+n+'.webp?v=40'});
setTimeout(function(){LD=99;ready()},45000);
function ready(){var b=$('over').children[2];if(!b||$('over').hidden)return;var p=LD/NM.length;b.disabled=p<1;b.textContent=p<1?'CHARGEMENT '+Math.floor(p*100)+' %':b.dataset.t;picker();[].forEach.call(document.querySelectorAll('.say canvas'),function(c){pic(c,c.dataset.p)})}
function size(){var r=$('stage').getBoundingClientRect(),d=Math.min(QD,window.devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);q=Math.min(1,(r.width<r.height?r.width/11.8:Math.min(r.width/17,r.height/8.4))*d/T);W=cv.width/q;H=cv.height/q}
function sx(x){return(x-cam)*q}function sy(y){return cv.height-(y-camY)*q}

function obj(n,x,y,a,k,px,py,fx){var s=SPR[n],z=k*q;cx.save();cx.translate(sx(x),sy(y));if(a)cx.rotate(a);if(fx)cx.scale(-1,1);cx.drawImage(IM.a,s[0],s[1],s[2],s[3],-(px===undefined?s[2]/2:px)*z,-(py===undefined?s[3]/2:py)*z,s[2]*z,s[3]*z);cx.restore()}
var SKY={reve:['#4f3bba','#433888'],mare:['#4e3cbf','#282b7a'],alba:['#c6dbbe','#7d5e8f']},BGS=['reve','mare','alba'],BC={};
function back(n,al){var b=IM['bg-'+n];if(!b.ok)return;var k=Math.min(1.12,cv.height*.98/1024),w=Math.round(b.naturalWidth*k),h=Math.round(b.naturalHeight*k),c=BC[n];if(!c||c.w0!==w){c=BC[n]=document.createElement('canvas');c.width=c.w0=w;c.height=h;var g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b,0,0,w,h)}
 cx.globalAlpha=al;var sk=SKY[n];cx.fillStyle=sk[0];cx.fillRect(0,0,cv.width,cv.height);var y=Math.round(cv.height*.67-h*.78+Math.min(Math.max(0,camY)*q*.05,h*.08)),x=-Math.round(((cam+9e5)*q*.16)%(2*w)),i=0;
 for(;x<cv.width;x+=w,i++){if(x+w<0)continue;if(i%2){cx.setTransform(-1,0,0,1,x+w,y);cx.drawImage(c,0,0);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(c,x,y)}
 if(y+h<cv.height){cx.fillStyle=sk[1];var g3=cx.createLinearGradient(0,y+h*.88,0,y+h);g3.addColorStop(0,sk[1]+'00');g3.addColorStop(1,sk[1]);cx.fillRect(0,y+h-1,cv.width,cv.height);cx.fillStyle=g3;cx.fillRect(0,Math.round(y+h*.88),cv.width,Math.ceil(h*.12))}
 if(y>0){var g2=cx.createLinearGradient(0,y-2,0,y+h*.16);g2.addColorStop(0,sk[0]);g2.addColorStop(1,sk[0]+'00');cx.fillStyle=g2;cx.fillRect(0,y-2,cv.width,h*.16+2)}cx.globalAlpha=1}


var FB=0,FT=0,CH=0,PART=['nuit','marche','marche'];
function toll(){var a=window.SONG?SONG.at:{};return(a.chorus||37.5)-(a[PART[wish]]||0)}
function colour(dt){if(mode!=='play'||P.dead)return;var c=toll(),m=MUSIC.since;if(!CH&&run>c*.8&&(m===null?run>=c:m>=c||run>c*1.4)){CH=run;FT=W*.42;SH.t=1.6;SH.s='Et la lumière fut\u00a0!'}
 if(FT>1){var fa=FT*Math.min(1,dt*5);FB+=fa;FT-=fa}else FB=Math.max(0,FB-speed()*.85*dt)}
function light(o){FT=Math.min(W*.4-FB,FT+(o.big?620:420))}

var LY=null;function night(sky){var C=1.05*W*q,x=sx(P.x+FB)-C,y=sy(P.y+80);if(sky)LY=LY===null?y:LY+(y-LY)*.08;var b=1+.02*Math.sin(time*1.3),r0=C-.08*W*q,r1=C+(cv.width<cv.height?.7:.6)*W*q*b;
 function f(op,c){var g=cx.createRadialGradient(x,LY,r0,x,LY,r1);for(var i=0;i<=8;i++){var u=i/8;g.addColorStop(u,'rgba('+c+','+(u*u*(3-2*u)).toFixed(3)+')')}cx.globalCompositeOperation=op;cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height)}
 
 if(sky)f('multiply','58,58,76');else{f('saturation','128,128,128');f('multiply','84,88,122')}cx.globalCompositeOperation='source-over'}

function prize(){RF.forEach(function(r){if(!r.pt||r.x+r.w<cam-60)return;var h=HALO||halo(),t=(r.x-P.x)/speed();if(r.x<cam+W+400){cx.globalAlpha=.55+.15*Math.sin(time*5);cx.drawImage(h,sx(r.x-r.w*.25),sy(r.y+330),r.w*1.5*q,560*q);cx.globalAlpha=1;roofPic(r)}
 if(t<2.3&&r.x>cam+W-60&&!P.dead){var z=26*q*(1+.12*Math.sin(time*12)),x=cv.width-64*q,y=Math.max(cv.height*.2,sy(r.y+160)),g=170*q;cx.drawImage(h,x-g/2,y-g/2,g,g);for(var i=0;i<2;i++){var Y=y+(i*1.15-.9)*z;cx.beginPath();cx.moveTo(x-z,Y+z);cx.lineTo(x,Y);cx.lineTo(x+z,Y+z);cx.lineWidth=17*q;cx.strokeStyle='#4a1378';cx.stroke();cx.lineWidth=9*q;cx.strokeStyle='#ffe45c';cx.stroke()}}})}
function roofPic(r){var a=SPR[r.k];if(ISL['r'+r.k]&&r.x<cam+W+60&&r.x+r.w>cam-60)cx.drawImage(ISL['r'+r.k],Math.round(sx(r.x)-a[4]*ZR*q),Math.round(sy(r.y)-a[6]*ZR*q))}
function bg(){var L=15,n=Math.floor(run/L),u=run-n*L;var N=BGS.length;back(BGS[n%N],1);if(N>1&&u>L-1.6)back(BGS[(n+1)%N],(u-L+1.6)/1.6)}


var ISL={q:0};function isles(){if(LD<NM.length)return 0;if(ISL.q===q)return 1;ISL={q:q};for(var n=0;n<27;n++){var k='is-'+(n/9|0)+n%9,a=SPR[k],b=document.createElement('canvas'),c=document.createElement('canvas'),g;b.width=a[2]*4;b.height=a[3]*4;g=b.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(IM.b,a[0],a[1],a[2],a[3],0,0,b.width,b.height);
 c.width=Math.round(a[2]*Z*q);c.height=Math.round(a[3]*Z*q);g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);ISL[k]=c;if(n%9>1)continue;c=document.createElement('canvas');c.width=Math.round(a[2]*ZR*q);c.height=Math.round(a[3]*ZR*q);g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);ISL['r'+k]=c}return 1}
function cliffs(){if(!isles())return;SG.forEach(function(s){if(s.x>cam+W+60||s.x+s.w<cam-60)return;s.ps.forEach(function(p){var a=SPR[p.k],c=ISL[p.k],X=Math.round(sx(s.x+p.x)-a[4]*Z*q);if(X<cv.width&&X+c.width>0)cx.drawImage(c,X,Math.round(sy(s.y+p.y)-a[6]*Z*q))})});
 RF.forEach(function(r){if(!r.pt)roofPic(r)})}

function rainbow(){if(trail.length<2)return;var n=trail.length,b=(P.dash>0?22:17)*(CAT[HERO]?.77:.92),st=4;RB.forEach(function(c,j){cx.fillStyle=c;cx.beginPath();for(var i=0;i<n-1;i++){var a=trail[i],z=trail[i+1],u=i/n,h=b*Math.min(1,.25+u*1.4),y=a[1]+(2.5-j)*h+Math.sin(a[0]/95-time*7)*9*(1-u);y=Math.round(y/st)*st;var X=Math.round(sx(a[0])),X2=Math.round(sx(z[0]));if(X2<0)continue;cx.rect(X,Math.round(sy(y+h/2)),X2-X+1,Math.ceil(h*q)+1)}
  var l=trail[n-1],X3=Math.round(sx(l[0])),y3=Math.round((l[1]+(2.5-j)*b)/st)*st,e=Math.round(sx(P.x-20));if(!P.dead&&e>X3)cx.rect(X3,Math.round(sy(y3+b/2)),e-X3,Math.ceil(b*q)+1);cx.fill()})}

function statue(o){var t=o.t,n=!o.dead?P.dash>0&&o.x-P.x<700?2:1:t<.07?3:t<.18?4:t<.34?5:t<.55?6:0;if(!n)return;var s=SPR[o.f+'-'+n];obj(o.f+'-'+n,o.x,(o.dead?o.y1:o.y)-16*o.z,0,SS*o.z,s[4],s[5])}


var EVIL=null;function evil(){EVIL=document.createElement('canvas');EVIL.width=EVIL.height=128;var g=EVIL.getContext('2d'),f=g.createRadialGradient(64,64,4,64,64,64);f.addColorStop(0,'#ff3b50e0');f.addColorStop(.45,'#e0183870');f.addColorStop(1,'#e0183800');g.fillStyle=f;g.fillRect(0,0,128,128);return EVIL}
var HALO=null;function halo(){HALO=document.createElement('canvas');HALO.width=HALO.height=128;var g=HALO.getContext('2d'),f=g.createRadialGradient(64,64,4,64,64,64);f.addColorStop(0,'#fffbe0f0');f.addColorStop(.35,'#ffe45cb0');f.addColorStop(.7,'#ff3df050');f.addColorStop(1,'#ff3df000');g.fillStyle=f;g.fillRect(0,0,128,128);return HALO}

function chat(){var D=P.dead,d=!D&&P.dash>0,c=CAT[HERO],k=HK[HERO],vy=P.vy,n,s,a,y;
 if(D){n=c[1]+(P.sit&&P.sit>.85?'02':'16');s=SPR[n];if(P.sit)obj(n,P.x,P.y-3,0,k,s[2]/2,s[3]);else obj(n,P.x,P.y+65,-Math.max(0,D-.1)*9,k);return}
 var run=P.on&&!d;n=c[0]+(d?'08':run?'0'+(5+Math.floor(P.ph/105)%4):vy>1100?'10':vy>300?'11':vy>-350?'12':'13');s=SPR[n];a=P.on?-Math.atan(P.sl):d?0:-Math.max(-.16,Math.min(.12,vy/8000));
 
 y=P.y-3+(P.on?(d?30:s[6])*k:63-s[5]*k);var pc=P.on?0:63;
 function body(x,al){cx.globalAlpha=al;cx.save();cx.translate(sx(P.x),sy(P.y+pc));cx.rotate(a);cx.translate(-sx(P.x),-sy(P.y+pc));obj(n,x,y,0,k,s[4],s[3]);cx.restore();cx.globalAlpha=1}
 if(d){body(P.x-150,.22);body(P.x-75,.4)}body(P.x,1)}

function loqui(){if(CAT[HERO])return chat();var D=P.dead,d=!D&&P.dash>0,vy=P.vy,n=D?'uj-'+(P.sit?P.sit<.85?'11':'12':D<.2?'09':'10'):d?'uj-0'+Math.max(5,8-Math.floor((DT-P.dash)/.045)):P.on?'un-0'+(1+Math.floor(P.ph/62)%8):'uj-0'+(P.hel>0?3:vy>1150?1:vy>300?2:vy>-350?3:4);
 var s=SPR[n],k=HK.loqui,up=P.sit?0:P.on?(s[8]||0)*k:83-s[5]*k,a=P.sit?0:D?-Math.max(0,D-.2)*8:P.on?-Math.atan(P.sl):d?0:-Math.max(-.12,Math.min(.12,vy/9000)),y=P.y-3+up;
 var pc=P.on&&!D?0:74;
 function body(x,al){cx.globalAlpha=al;cx.save();cx.translate(sx(P.x),sy(P.y+pc));cx.rotate(a);cx.translate(-sx(P.x),-sy(P.y+pc));obj(n,x,y,0,k,s[4],s[3]);cx.restore();cx.globalAlpha=1}
 if(d){body(P.x-150,.22);body(P.x-75,.4)}body(P.x,1)}

var FLY=[{n:'wf-',x:-145,y:255,s:0},{n:'sf-',x:-245,y:112,s:2.4}];
function friends(dt){if(HERO!=='loqui')return;FLY.forEach(function(f,i){var D=P.dead,d=!D&&P.dash>0,far=f.px===undefined||Math.abs(f.px-P.x)>1500,tx=P.x+(D?(i?-150:165):f.x-(d?70:0)+Math.sin(time*1.3+f.s)*38),ty=P.y+(D?170+i*25:f.y)+Math.sin(time*2.1+f.s)*30;
  if(far){f.px=tx;f.py=ty;f.v=0}if(!D)f.px+=P.x-(f.lx===undefined||far?P.x:f.lx);f.lx=P.x;var y0=f.py;f.px+=(tx-f.px)*Math.min(1,dt*3.2);f.py+=(ty-f.py)*Math.min(1,dt*(i?4.6:4.2));if(dt>0)f.v+=((f.py-y0)/dt-f.v)*Math.min(1,dt*8);
  var n=f.n+(1+Math.floor(time*(d||f.v>250?15:10)+f.s)%4),a=SPR[n];obj(n,f.px,f.py,-Math.max(-.3,Math.min(.3,f.v/2600)),.62,a[4],a[5])})}
function draw(dt){if(!cv.width)return;cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='medium';
 
 
 var tx=P.x-W*((cv.width<cv.height?.26-.1*fury():.28-.12*fury())),d=P.dash>0;if(P.dead)tx=cam;cam+=(P.dead||mode!=='play'||paused||frz>0?0:speed()*dt);var df=tx-cam;if(Math.abs(df)>W)cam=tx;else cam+=df*Math.min(1,dt*(d?2.2:6));
 var gs=seg(P.x+HW)||SG.find(function(s){return s.x>P.x}),gl=gs&&P.on&&!P.dead&&!P.rf?slope(gs,P.x):0,gr=gs?Math.min(P.y,hy(gs,P.x)):P.y,ty=Math.max(gr-H*.33,P.y+T*2.4-H);P.sl+=((P.rf&&P.on?(rtop(P.rf,P.x+12)-rtop(P.rf,P.x-12))/24:gl)-P.sl)*Math.min(1,dt*14);if(!P.dead)camY+=(ty-camY)*Math.min(1,dt*3.4)+(mode==='play'&&!paused&&frz<=0?gl*speed()*dt:0);if(mode==='title')camY=ty;var c=cam,e=camY;if(shake>0){cam+=Math.sin(time*45)*4;camY+=Math.cos(time*38)*3}
 bg();night(1);cliffs();night();prize();rainbow();
 OB.forEach(function(o){if(o.off||o.x<cam-300||o.x>cam+W+300)return;if(o.k==='star'){var gy=o.y+Math.sin(time*4+o.i)*9,gw=230*(1+Math.sin(time*5+o.i)*.08)*q;cx.drawImage(HALO||halo(),sx(o.x)-gw/2,sy(gy)-gw/2,gw,gw);var az=SPR.af,ak=132*q/az[2],af=Math.cos(time*3.2+o.i);cx.save();cx.translate(sx(o.x),sy(gy));cx.rotate(-.08);cx.scale(.5+.5*Math.abs(af),1);cx.drawImage(IM.a,az[0],az[1],az[2],az[3],-66*q,-az[3]*ak/2,132*q,az[3]*ak);cx.restore()}
  else if(o.big)statue(o);
  else if(o.dead)obj(o.f+'-26',o.x,o.y+130,o.rs*o.t,FS,SPR[o.f+'-26'][2]/2,SPR[o.f+'-26'][3]/2);
  else{var ez=430*q;cx.globalAlpha=.6;cx.drawImage(EVIL||evil(),sx(o.x)-ez/2,sy(o.y+120)-ez/2,ez,ez);cx.globalAlpha=1;var near=!o.m0&&o.x-P.x<620&&d,rf=7+Math.floor(time*13+o.i)%5,nm=o.f+'-'+(near?25:o.m0==='leap'?23:o.m0==='run'?(rf<10?'0'+rf:rf):o.p),s=SPR[nm],b=Math.sin(time*9+o.i)*.018;cx.save();cx.translate(sx(o.x),sy(o.y-3));cx.scale(1-b,1+b);cx.translate(-sx(o.x),-sy(o.y-3));obj(nm,o.x,o.y-3,0,FS,s[4],s[5]);cx.restore()}});
 friends(paused?0:dt);loqui();parts.forEach(function(p){cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.t*3);var z=Math.max(2,11*q);cx.fillRect(sx(p.x),sy(p.y),z,z)});cx.globalAlpha=1;
 if(pops.length){cx.textAlign='center';cx.font=Math.round(44*q)+'px Aw';pops.forEach(function(p){cx.globalAlpha=Math.min(1,(.8-p.t)*4);cx.fillStyle='#2a1040';cx.fillText(p.s,sx(p.x)+3*q,sy(p.y)+4*q);cx.fillStyle=p.c;cx.fillText(p.s,sx(p.x),sy(p.y))});cx.globalAlpha=1}
 cam=c;camY=e;if(mode==='play')hud()}
addEventListener('resize',size);size();
$('pz').onclick=function(){if(mode==='play'&&!P.dead&&!paused)pause(1)};

var last=0,slow=0,PER=1/60,DTS=[];function loop(t){var dt=Math.min(.06,(t-last)/1000||0);last=t;if(dt>.004){DTS.push(dt);if(DTS.length>40){DTS.sort(function(a,b){return a-b});PER=DTS[12];DTS=[]}}
 var k=Math.round(dt/PER);if(k>0&&Math.abs(dt-k*PER)<PER*.3)dt=k*PER;
 if(mode==='play'&&QD>1.5){slow=dt>.0195?slow+1:Math.max(0,slow-.25);if(slow>24){slow=0;QD=QD>2?2:1.5;size()}}
 if(!window.__pause&&dt>0){if(slo>0&&!paused){slo-=dt;dt*=slo>.1?.3:.65}if(punch>0)punch=Math.max(0,punch-dt*(slo>0?6:3.2));var pz=punch>0?'scale('+(1+.025*punch*punch).toFixed(4)+')':'';if(cv.style.transform!==pz)cv.style.transform=pz;if(!paused){var n=Math.max(1,Math.round(dt*120)),h=dt/n;while(n--)tick(h)}draw(paused?0:dt)}requestAnimationFrame(loop)}
title();if(document.fonts)document.fonts.load('20px Aw');requestAnimationFrame(loop);
if(/[?&]test=1/.test(location.search))window.__g={K:K,tick:tick,draw:draw,begin:begin,go:go,seg:seg,hy:hy,speed:speed,T:T,sim:function(v){SIM=v},rng:function(f){R=f},get P(){return P},get SG(){return SG},get OB(){return OB},get RF(){return RF},rtop:rtop,grow:grow,get hero(){return HERO},set hero(v){HERO=v},get mode(){return mode},set mode(v){mode=v},get score(){return score},get FB(){return FB},get CH(){return CH},get run(){return run},set run(v){run=v},get W(){return W},
 snap:function(){return JSON.stringify([P,OB,score,sv,fc,run,K,SG,RF])},back:function(z){z=JSON.parse(z);P=z[0];OB=z[1];score=z[2];sv=z[3];fc=z[4];run=z[5];Object.assign(K,z[6]);SG=z[7];RF=z[8];if(P.rf)P.rf=RF.find(function(r){return r.x===P.rf.x})||null}};

if('serviceWorker'in navigator&&/github\.io$|^localhost$/.test(location.hostname)&&!window.Capacitor&&!/[?&]test=1/.test(location.search))addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
