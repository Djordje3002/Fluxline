// The wall is a static plate. Redraw it only for the entrance or a resize.
const art=document.querySelector('#art'),surface=document.querySelector('#surface'),drops=document.querySelector('#drops'),endArt=document.querySelector('#ending');
const wall=new Image(); wall.src='wall.jpg';
let W,H,D,U,waterY,nozzle,center,prevFrame=-1;
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-clamp(x))**4;
const TAU=Math.PI*2;
function size(c,h=H){
 c.width=Math.round(W*D);c.height=Math.round(h*D);
 const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);return g
}
function stops(grad,colors){
 colors.forEach((x,i)=>Array.isArray(x)?grad.addColorStop(...x):grad.addColorStop(i/(colors.length-1),x));return grad
}
function gradient(g,x,y,w,h,colors){return stops(g.createLinearGradient(x,y,x+w,y+h),colors)}
const orange=['#8e3203','#ed6207','#ff9425','#ffb346','#ffcc6a','#fff2c0','#ffb73a','#ff9212','#ff8100','#ff7200','#ff6800','#ed5000','#c63b00','#9f2c01','#692303','#ab4209','#fa8d16'];
const steel=['#172635','#628493','#bbd4e2','#f8ffff','#9eb4c1','#90a7b4','#415567','#203040','#2f4557','#bbd3e7','#546370','#122937'];
const brass=['#82400b','#ce7819','#ffc75e','#fff2ad','#ffcf62','#eda130','#ffb437','#c27212','#965007','#ffc666','#8b4b08'];
function box(g,x,y,w,h,r,fill){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill()
}
function fitting(g,x,y,s,turn=false,metal=steel){
 g.save();g.translate(x,y);if(turn)g.rotate(Math.PI/2);g.scale(s,s);
 box(g,-.76,-.32,1.52,.65,.06,gradient(g,-.76,0,1.52,0,metal));
 for(const p of [-.31,.26]){
 box(g,-.8,p,1.6,.06,.025,gradient(g,-.8,0,1.6,0,metal));}
 g.restore()
}
function clampPipe(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 g.shadowColor='#000b';g.shadowBlur=s*.29;g.shadowOffsetY=s*.22;
 box(g,-.24,-1.16,.48,2.32,.1,gradient(g,-.24,0,.48,0,steel));
 g.shadowColor='transparent';
 for(let a of [-.91,.91]){
  g.beginPath();g.arc(0,a,.14,0,TAU);g.fillStyle=gradient(g,0,a-.14,0,.28,steel);g.fill();
  box(g,-.077,a-.015,.154,.034,0,'#172431');
 }
 box(g,-.28,-.67,.56,1.34,.07,gradient(g,0,-.67,0,1.34,steel));
 for(const a of [-.27,.21]) box(g,a,-.66,.06,1.32,.025,gradient(g,0,-.66,0,1.32,steel));
 g.restore()
}
function pipe(g,progress){
 const x=center,y=H*(W/H<.8?.196:.177),s=U*.041,r=s*2.38;
 nozzle=y+r+1.63*s;
 g.save();g.beginPath();g.rect(0,0,(x+s)*clamp(progress*1.25),y+s*.72+4*s*clamp((progress-.74)*3.85));g.clip();
 // Concentric strokes carry the enamel highlight continuously around the bend.
 for(let j=-1;j<orange.length;j++){
  const d=(j/(orange.length-1)-.5)*s;
  g.beginPath();
  if(j<0){g.shadowColor='#000b';g.shadowBlur=s*.58;g.shadowOffsetY=s*.56;g.strokeStyle='#511f01';g.lineWidth=s;
   g.moveTo(0,y);g.arc(x-r,y+r,r,-Math.PI/2,0);g.lineTo(x,nozzle-.15*s);
  }else{
   g.shadowColor='transparent';g.lineWidth=s/(orange.length-1)+.8;g.strokeStyle=orange[j];
   g.moveTo(0,y+d);g.arc(x-r,y+r,r-d,-Math.PI/2,0);g.lineTo(x-d,nozzle-.26*s);
  }
  g.stroke()
 }
 const horiz=x-r;
 for(const p of (W/H<.8?[.37]:[.26,.73]))clampPipe(g,horiz*p,y,s);
 fitting(g,horiz-.21*s,y,s*.84,true,orange);
 fitting(g,x,y+r+.18*s,s*.85,false,orange);
 g.translate(x,nozzle);g.scale(s,s);
 box(g,-.5,-1.03,1,.94,.04,gradient(g,-.5,0,1,0,brass));
 for(let i=0;i<5;i++)box(g,-.54,-.49+i*.1,1.08,.063,.02,gradient(g,-.54,0,1.08,0,steel));
 box(g,-.69,-1.13,1.38,.66,.065,gradient(g,-.69,0,1.38,0,brass));
 box(g,-.68,-1.1,1.36,.038,.01,'#fff3b277');
 box(g,-.69,-.53,1.38,.075,.01,'#46200380');
 g.beginPath();g.ellipse(0,0,.5,.072,0,0,TAU);g.fillStyle='#172932';g.fill();
 g.restore()
}
function background(g){
 g.fillStyle='#031125';g.fillRect(0,0,W,H);
 if(wall.naturalWidth){
 const w=Math.max(W*1.108,H*1.29),h=w/1.5;
 g.drawImage(wall,(W-w)/2+w*.036,-h*.044,w,h);
 }
 let light=g.createRadialGradient(W*.51,H*.29,0,W*.51,H*.29,Math.max(W*.56,H*.69));
 g.fillStyle=stops(light,['#007fff4f','#0150b21c','#000b23aa','#010715ed']);g.fillRect(0,0,W,H);
 g.fillStyle=gradient(g,0,0,0,H,[[0,'#000b1fac'],[.2,'#00367b00'],[.56,'#00122c33'],[.84,'#00102299'],[1,'#000611']]);g.fillRect(0,0,W,H);
}
let base,fx,endG;
function paint(t){
 let progress=1-(1-clamp(t/.96))**2,k=ease((t-.38)/.83);
 if(k===1 && prevFrame===1)return;
 prevFrame=k;
 const g=base;g.save(); background(g);pipe(g,progress);
 // Fit the type to the actual font metrics, including browsers without tracking.
 let f=Math.min(W*.178,H*.148);
 font(false);const first=g.measureText('Every leak').width,word=g.measureText('starts ').width;
 font(true);const second=word+g.measureText('small.').width;
 f*=Math.min(1,W*.91/Math.max(first,second));
 const top=W/H<.82?H*.525-f*.59:H*.536-f*.59;
 g.textBaseline='alphabetic';g.fillStyle='#fffdf7';g.shadowColor='#00091d55';g.shadowBlur=f*.14;
 function font(serif){
  g.font=serif?'italic '+f*1.13+'px "Times New Roman",serif':'800 '+f+'px Jakarta,Arial,sans-serif';
  g.letterSpacing=(serif?-.057:-.078)*f+'px'
 }
 function line(first,last,y,p){
  font(false);const a=g.measureText(first).width;
  font(true);const b=g.measureText(last).width;
  g.save();g.globalAlpha=p;g.translate(center-(a+b)/2,y+f*(1-p)*.45);
  font(false);g.fillText(first,0,0);if(last){font(true);g.fillStyle='#85efff';g.fillText(last,a+f*.015,0)}
  g.restore()
 }
 line('Every leak','',top+f*.39,ease((t-.22)/.78));
 line('starts ','small.',top+f*1.36,k);
 g.restore();upload()
}
// Project the artwork onto a moving water plane. Ring waves are measured in
// elliptical world coordinates so they spread farther sideways than vertically.
let gl=location.protocol==='file:' && !wall.src.startsWith('data:') ? null : surface.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true}),prog,loc={},fallback;
const frag=`precision highp float;
uniform sampler2D plate;
uniform vec2 res;
uniform float t,h,unit;
uniform vec3 tap[4];
float ring(vec2 p,vec3 hit){
 float age=hit.z;
 vec2 d=(p-hit.xy)*vec2(1.,4.6);
 float r=length(d);
 float delta=r-.53*age;
 return sin(delta*138.0)*exp(-abs(delta)*20.0-age*1.45)*smoothstep(0.,.055,age);
}
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 float y=1.-uv.y;
 vec2 p=vec2((uv.x-.5)*res.x/res.y,y)*h/unit;
 float wave=0.;
 for(int n=0;n<4;n++){wave+=ring(p,tap[n]);}
 float q=p.y*170.+.6*sin(p.x*22.+t*1.2)+.2*sin(p.x*62.-t*1.3);
 float r=sin(q+t*1.7)+.45*sin(1.8*q-t*2.2)+.45*sin(q*3.9+t*2.);
 float fine=sin(4.7*q-t*2.8+p.x*24.);
 float shift=r*(.002+.005*y)+.029*wave;
 vec2 sampleUV=vec2(uv.x+(shift+.004*fine)*res.y/res.x, .75-y*.389-shift-.002*fine);
 vec3 c=texture2D(plate,sampleUV).rgb;
 float rim=pow(max(0.,.5+.29*r+.09*fine+.35*wave),6.);
 vec3 blue=vec3(.085,.31,.53);
 c=c*vec3(.69,.85,.95)*(.86-y*.73)+blue*(.075+.13*rim+.48*abs(wave))*(1.-y);
 c+=vec3(.48,.84,1.)*(.9*pow(abs(wave),3.)+.38*exp(-y*100.))*(.15+.85*exp(-abs(p.x)*2.9));
 gl_FragColor=vec4(c*(1.-smoothstep(.45,1.13,y)*.84),1.);
}`;
function initShader(){
 function shader(type,code){
  const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  return sh
 }
 prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}'));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Link error');gl.useProgram(prog);
 let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 let a=gl.getAttribLocation(prog,'pos');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const name of ['TEXTURE_WRAP_S','TEXTURE_WRAP_T','TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER'])gl.texParameteri(gl.TEXTURE_2D,gl[name],name.includes('WRAP')?gl.CLAMP_TO_EDGE:gl.LINEAR);
 for(const name of ['res','t','h','unit','tap[0]'])loc[name]=gl.getUniformLocation(prog,name)
}
let waterCanvas=surface;
if(gl){
 try{initShader()}catch{
  gl=null;waterCanvas=surface.cloneNode(false);surface.replaceWith(waterCanvas)
 }
}
function upload(){
 if(gl)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art)
}
function resizeArt(){
 W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio,2600/W);U=Math.min(W*1.34,H);center=W/2;waterY=.75*H;
 base=size(art);fx=size(drops);endG=size(endArt);prevFrame=-1;
 if(gl){surface.width=Math.round(W*D);surface.height=Math.round(.25*H*D);gl.viewport(0,0,surface.width,surface.height);gl.uniform2f(loc.res,surface.width,surface.height);gl.uniform1f(loc.h,H*.25);gl.uniform1f(loc.unit,U)}
 else fallback=size(waterCanvas,H*.25)
}
const hits=[];
function splash(x,y,t){hits.unshift({x,y,t});hits.length=Math.min(4,hits.length)}
function reflection(t){
 if(gl){
 const arr=[];
 for(let j=0;j<4;j++){const hit=hits[j];arr.push(...(hit?[(hit.x-center)/U,(hit.y-waterY)/U,t-hit.t]:[0,0,10]))}
 gl.uniform3fv(loc['tap[0]'],arr);gl.uniform1f(loc.t,t);gl.drawArrays(gl.TRIANGLES,0,3)
 }else{
 let c=fallback;c.fillStyle='#001029';c.fillRect(0,0,W,H*.25);
 for(let y=0;y<H*.25;y+=1){
 const n=Math.sin(y*.35+t*2.3)+.6*Math.sin(y*.94-t*2.1);
 c.globalAlpha=clamp(.78-y/H*3);
 c.drawImage(art,0,(waterY-y*1.55+n*3)*D,W*D,2*D,n*4,y,W,1.2)
 }c.globalAlpha=1;
 }
}
function bead(g,x,y,r,stretch=1){
 g.save();g.translate(x,y);g.scale(r,r*stretch);
 g.beginPath();g.arc(0,0,1,0,TAU);
 const grad=g.createRadialGradient(-.31,-.28,.07,0,0,1);
 g.fillStyle=stops(grad,['#ecffff','#62c3ff','#0861a3','#062958','#55cfff','#e3ffff']);
 g.shadowBlur=r*1.7;g.shadowColor='#1adaff';g.fill();g.restore()
}
let lastHit=-1;
function animateWater(t){
 const g=fx,s=U*.041;
 g.clearRect(0,0,W,H);
 let phase=t%2.42,idx=Math.floor(t/2.42);
 let y=waterY+.045*U;
 if(phase>=1.65 && idx!==lastHit){splash(center,y,t-phase+1.65);lastHit=idx}
 reflection(t);
 if(t<.6)return;
 const f=clamp((phase-1.09)/.56);
 if(phase<1.65){
 const grow=clamp(phase/.99);
 bead(g,center,nozzle+s*.28*grow+(y-nozzle-s*.28)*f*f,s*.222*grow+.01,1.17+.52*Math.sin(Math.PI*f)+.36*grow);
 if(f>0&&f<.8)bead(g,center,nozzle+s*.1+(y-nozzle)*Math.pow(f*.84,2),s*.072,1.45);
 }
 for(let hit of hits){
 const a=t-hit.t;if(a<0||a>2.25)continue;
 g.save();g.translate(hit.x,hit.y);
 for(let i=0;i<3;i++){
 let age=a-i*.09;if(age<=0)continue;
 const radius=U*(.27*Math.sqrt(age)+age*.055);
 g.beginPath();g.ellipse(0,0,radius,radius*.155,0,0,TAU);g.lineWidth=U*.0016;
 g.strokeStyle='rgba(167,233,255,'+(.75*Math.exp(-age*2.45-i*.54))+')';g.stroke()
 }
 if(a<.64){
 for(let i=1;i<19;i++){
 const x=Math.sin(89*i)*s*4.9*a,v=(.8+.68*Math.sin(i*61));
 const y=s*(10.7*a*a-4.2*v*a);
 if(y<0)bead(g,x,y,s*(.027+.036*(i%3)),1.25)
 }
 }
 g.restore()
 }
}
function ending(p){
 const g=endG; background(g);
 const s=U*.006;
 // Supply pipes slide into the monogram, then retract to leave the logo.
 const cy=H*.395,travel=ease(p*3.1)*(1-ease((p-.64)*3.3));
 if(travel>0){
  g.save();
  const width=6.5*s;
  for(const [sign,dy,dx] of [[1,-16,18],[1,-3,12],[-1,7,-16]]){
   const tip=center+dx*s,edge=sign>0?W:0,x=edge+(tip-edge)*travel,y=cy+dy*s;
   const l=Math.abs(x-edge);
   g.shadowColor='#000a';g.shadowBlur=s*2;g.shadowOffsetY=s*2;
   box(g,Math.min(x,edge),y-width/2,l,width,0,gradient(g,0,y-width/2,0,width,orange));
   g.shadowColor='transparent';
   if(l>width*3)clampPipe(g,x+sign*l*.55,y,width);
   if(l>width)fitting(g,x+sign*width*.29,y,width*.93,true,brass)
  }
  g.restore()
 }
 g.save();g.translate(center,cy);g.scale(s,s);
 // Two lines of orange tubing form the same F as the navigation mark.
 for(const [d,delay,len] of [['M-16 19V-5Q-16 -16 -5 -16H18',0,70],['M-3 12V2Q-3 -3 2 -3H12',.18,33]]) {
 const path=new Path2D(d);
 g.setLineDash([len*ease((p-delay)*2.2),140]);
 for(let i=0;i<7;i++){
 g.strokeStyle=['#5d1900','#d44905','#ff780b','#ff9827','#ffb445','#ffd98a','#fff2b5'][i];g.lineWidth=8-i*1.19;g.stroke(path);g.translate(-.18,-.23)
 }
 g.translate(1.26,1.61)
 }
 g.restore()
}
