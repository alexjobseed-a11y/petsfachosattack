
window.MUSIC=(function(){
var ac=null,out=null,cur=null,buf=null,src=null,amp=null,t0=0,p0=0,start=0,busy=0;
function S(){return window.SONG}

function load(){if(buf||busy||!S())return;busy=1;var A=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!A)return;
 setTimeout(function(){try{var b=atob(S().mp3),n=b.length,u=new Uint8Array(n),o=new A(2,1,44100);while(n--)u[n]=b.charCodeAt(n);
  var p=o.decodeAudioData(u.buffer,function(x){if(buf)return;buf=x;S().mp3='';if(cur)go(p0)},function(){});if(p&&p.catch)p.catch(function(){})}catch(e){}},30)}
function pos(){if(!src)return p0;var L=S().len,l=S().loop,p=p0+(ac.currentTime-t0);return p<L?p:l+(p-l)%(L-l)}
function halt(){if(src){try{src.onended=null;src.stop()}catch(e){}src=null}}
function go(at){halt();p0=at;if(!ac||!buf||!cur)return;var s=S();src=ac.createBufferSource();amp=ac.createGain();src.buffer=buf;src.loop=true;src.loopStart=s.pad+s.loop;src.loopEnd=s.pad+s.len;src.connect(amp);amp.connect(out);
 t0=ac.currentTime+.03;amp.gain.setValueAtTime(0,t0);amp.gain.linearRampToValueAtTime(1,t0+.02);src.start(t0,s.pad+at)}
load();
return{load:load,on:function(a,mute){load();if(ac!==a){var p=ac?pos():p0;halt();ac=a;out=ac.createGain();out.connect(ac.destination);if(cur)go(p)}out.gain.value=mute?0:.5},
 
 play:function(part){if(!part){if(!cur)return;p0=0;cur=null;if(src&&ac){var t=ac.currentTime,g=amp.gain,x=src;g.cancelScheduledValues(t);g.setValueAtTime(1,t);g.linearRampToValueAtTime(0,t+.85);x.stop(t+.9);src=null}return}
  cur=part;start=S()?S().at[part]||0:0;go(start)},
 
 get since(){return src&&cur?ac.currentTime-t0:null},
 get state(){return{cur:cur,pos:src?pos():null,ready:!!buf}}}
})();
