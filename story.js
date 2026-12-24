const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const chapters=['The leak','After midnight','The search','The response','Six trades','Booking','The impact','The mark'];
const scenes=all('.scene'),lengths=[7,6,6,6,5,8,10,4],total=lengths.reduce((a,b)=>a+b,0);
const prefix=lengths.map((_,i)=>lengths.slice(0,i).reduce((a,b)=>a+b,0));
const pad=n=>String(n).padStart(2,'0'),clock=n=>pad(Math.floor(n/60))+':'+pad(Math.floor(n%60));
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let index=0,local=0,playing=false,paused=false,opened=false,finished=false,ready=false,then=0;
const playPath=$('#playIcon').getAttribute('d');
all('.brand').forEach(b=>b.textContent='Fluxline');
chapters.forEach((name,i)=>{
 $('#chapterList').insertAdjacentHTML('beforeend','<button data-go="'+i+'"><small>'+pad(i+1)+'</small>'+name+'<small>'+clock(prefix[i])+'</small></button>');
 $('#track').insertAdjacentHTML('beforeend','<button aria-label="'+name+'" data-go="'+i+'"><span>'+name+'</span></button>');
});
const parts=all('#track button'),links=all('#chapterList button');
const services=[
 ['Plumbing','Leaks, taps and burst pipes','M12 2S4.8 10.3 4.8 14.6a7.2 7.2 0 0 0 14.4 0C19.2 10.3 12 2 12 2ZM9 15q0 2 2 3'],
 ['Heating','Radiators and heat pumps','M12 2q1 5-4 9L7 7q-4 5-3 9a8.3 8.3 0 0 0 16-2Q20 8 12 2Zm0 11q5 6 0 8-5-2 0-8Z'],
 ['Boilers','Repairs and servicing','M6 2h12q2 0 2 2v13H4V4Q4 2 6 2ZM8 17v5m8-5v5M4 12h16M10 7a2 2 0 1 1 4 0a2 2 0 0 1-4 0'],
 ['Drains','Blockages and inspections','M2 6h20M7 2v4M17 2v4M2 11q2.5-3 5 0t5 0t5 0t5 0M2 17q2.5-3 5 0t5 0t5 0t5 0'],
 ['Electrics','Sockets and fault finding','M14 2 4 14h7l-1 8 10-12h-7Z'],
 ['Bathrooms','Showers, baths and fittings','M2 12h20q0 8-7 8H9q-7 0-7-8ZM5 12V5a3 3 0 0 1 6 0M9 6h4M7 20v2m10-2v2']
];
services.forEach(([name,details,d],i)=>$('#serviceList').insertAdjacentHTML('beforeend','<button data-service="'+i+'"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'+name+'<small>'+details+'</small></button>'));
for(let i=0;i<54;i++){
 let b=document.createElement('i');b.style.cssText='left:'+i*53%100+'%;width:'+(4+i*17%13)+'px;aspect-ratio:1;animation-delay:-'+(i*.53%8)+'s;animation-duration:'+(4+i%7)+'s';$('.bubbles').append(b)
}
for(let str of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM','space']){
 let row=document.createElement('div');
 for(let key of (str==='space'?[str]:str))row.insertAdjacentHTML('beforeend','<span>'+key+'</span>');
 $('.keyboard').append(row)
}
for(let m of ['Jan','Feb','Mar','Apr','May','Jun'])$('#bars').insertAdjacentHTML('beforeend','<div class="tube"><span></span><small>'+m+'</small></div>');
const tubes=all('.tube span'),cards=all('#serviceList button'),dial=all('.dial span');
// Two independently braked reels settle at the time of the call.
const reels=dial.map((el,i)=>{
 const sequence=i?[52,17,44,23,19,58,31,8,42,29,16,47,9]:[19,14,20,6,5,12,9,4,2,11];
 el.innerHTML='<i>'+sequence.map(n=>'<span>'+pad(n)+'</span>').join('')+'</i>';
 return {track:el.firstElementChild,steps:sequence.length-2}
})
let trade=0,choice=0,bookStage=-1,manual=false;
const slots=['As soon as possible','Later today','Tomorrow'];
function booking(step){
 let b=$('#booking');
 if(bookStage!==step){
  bookStage=step;
  const title='<span>Booking demo &nbsp; / &nbsp; '+services[trade][0]+'</span>';
  b.innerHTML=title+(step===0?'<h2>When do you need us?</h2>'+slots.map((s,i)=>'<button class="option" data-choice="'+i+'">'+s+'</button>').join('')+'<button class="cta" data-step="1">Review booking</button>':step===1?'<h2>Check the details</h2><p>'+services[trade][0]+' · '+slots[choice]+'<br>London &nbsp;·&nbsp; Sample visit</p><button class="cta" data-step="2">Confirm demo</button> &nbsp; <button data-step="0">Edit time</button>':'<h2>All set.</h2><p>Your demo is complete. No engineer has been booked.</p><button class="cta" data-go="6">See the impact</button> &nbsp; <button data-step="0">Restart</button>');
  if(!reduced)b.animate([{opacity:0,transform:'translateY(12px) scale(.97)'},{opacity:1,transform:'none'}],{duration:410,easing:'ease-out'})
 }
 all('.option').forEach((el,i)=>{el.classList.toggle('selected',i===choice);el.setAttribute('aria-pressed',i===choice)})
}
function updatePlayer(){
 $('#action').textContent=playing?'Pause':finished?'Replay':paused?'Resume':'Play reel';
 $('#time').textContent=clock(playing||paused?Math.min(total,prefix[index]+local):total);
 $('#playIcon').setAttribute('d',playing?'M6 4H10V20H6ZM14 4H18V20H14Z':playPath);
 $('#count').textContent=pad(index+1);
 $('#hint').textContent=index===7?'Back to start':matchMedia('(pointer:coarse)').matches?'Swipe to explore':'Scroll to explore';
 $('#scroll').setAttribute('aria-label',index===7?'Back to start':'Next chapter');
 parts.forEach((part,i)=>{
  part.style.setProperty('--complete',i<index?1:i>index?0:playing||paused?clamp(local/lengths[i]):1);
  part.setAttribute('aria-current',i===index);links[i].setAttribute('aria-current',i===index)
 });
 $('.bubbles').getAnimations({subtree:true}).forEach(a=>(paused||opened||index!==2)?a.pause():a.play())
}
function toggleMenu(on){
 opened=on;document.body.classList.toggle('open',on);$('#chapters').inert=!on;
 $('#menu').setAttribute('aria-expanded',on);$('#menu span').textContent=on?'Close':'Chapters';
 $('#stage').inert=on;$('#player').inert=on;
 if(on)links[index].focus({preventScroll:true});else $('#menu').focus({preventScroll:true});
 updatePlayer()
}
let lastTick=-1;
function go(i,mode='manual',fromTrade=false){
 if(opened)toggleMenu(false);
 if(mode==='manual'){paused=playing=finished=false}
 const before=scenes[index],next=scenes[i],forward=i>index||i===0;
 if(i!==index){
  scenes.forEach(s=>{s.getAnimations().forEach(a=>a.cancel());s.classList.remove('leaving','current');s.inert=true});
  before.classList.add('leaving');next.classList.add('current');next.inert=false;
  if(!reduced){
   const reveal=i===2||i===7;
   const frames=reveal?[{clipPath:'circle(0% at 50% 52%)'},{clipPath:'circle(80% at 50% 52%)'}]:[{opacity:0,transform:'translateY('+(forward?7:-7)+'%) scale(1.065)'},{opacity:1,transform:'none'}];
   const opts={duration:890,easing:'cubic-bezier(.16,.75,.18,1)'};
   next.animate(frames,opts).onfinish=()=>before.classList.remove('leaving');
   before.animate([{transform:'none'},{transform:'scale(1.14)',opacity:.18}],opts)
  }else before.classList.remove('leaving')
 }
 index=i;local=0;lastTick=-1;manual=false;bookStage=-1;choice=0;
 if(!fromTrade)trade=0;
 hits.length=0;lastHit=-1;prevFrame=-1;
 document.body.classList.toggle('light',i===4);$('#live').textContent=chapters[i];
 render();updatePlayer()
}
function playFromStart(){playing=true;paused=finished=false;go(0,'play')}
function togglePlay(){
 if(finished||(!paused&&!playing&&index===7)){playFromStart();return}
 if(playing){playing=false;paused=true;scenes[index].getAnimations({subtree:true}).forEach(a=>a.pause())}
 else{
  if(!paused||manual){local=0;hits.length=0;lastHit=-1;prevFrame=-1;bookStage=-1;manual=false}
  playing=true;paused=false;scenes[index].getAnimations({subtree:true}).forEach(a=>a.play())
 }
 updatePlayer()
}
function tween(el,p,transform){el.style.opacity=p;el.style.transform=transform}
function render(){
 const t=reduced?(index===6?4:index===2?4.8:index===3?3:lengths[index]-.01):local;
 if(index===0){
  paint(t);animateWater(t);
 }else if(index===1){
  const k=ease((t-1.1)/1.4);
  reels.forEach(({track,steps},i)=>{
   const a=clamp((t-.08-i*.09)/(1.25+.18*i));
   const pos=steps*(1-(1-a)**2.15);
   track.style.transform='translate3d(0,'+(-100*pos)+'%,0)';
   track.style.filter='blur('+((1-a)**2*4)+'px)'
  });
  $('.dial').style.transform='translateY('+((1-k)*10)+'vh) scale('+(1+1.9*(1-k))+')';
  $('.dial b').style.opacity=.78+.22*Math.sin(t*6);
  tween($('#night h2'),k,'translateY('+((1-k)*90)+'px)')
 }else if(index===2){
  const p=ease(t/1.65),z=playing||paused?ease((t-5)/1.15):0;
  $('.phone').style.transform='perspective(1000px) translateY('+((1-p)*58+Math.sin(t*2)*.7)+'vh) rotateY('+(42*(1-p)+5*Math.sin(t))+'deg) rotateZ('+(3*p)+'deg) scale('+(1+z*1.5)+')';
  const q='emergency plumber london';
  $('#typed').textContent=q.slice(0,Math.floor(clamp((t-1)/2.25)*q.length));
  const a=ease((t-3.23)/.65);tween($('.result'),a,'translateY('+(1-a)*24+'px)')
 }else if(index===3){
  const a=ease(t/1.55),z=playing||paused?ease((t-4.68)/1.7):0;
  $('#browser').style.transform='perspective(1300px) rotateY('+(-28*(1-a)+20*z)+'deg) rotateX('+(19*z)+'deg) rotateZ('+(-6*z)+'deg) scale('+(.55+.45*a-.23*z)+')';
  const p=ease((t-.82)/.8);tween($('.arrival'),p,'translateX('+(1-p)*65+'px)')
 }else if(index===4){
  cards.forEach((c,i)=>{const p=ease((t-.14*i)/.95);tween(c,p,'perspective(700px) translateY('+50*(1-p)+'px) rotateX('+(1-p)*52+'deg)')})
 }else if(index===5){
  if(!manual){
   if(playing&&!reduced){choice=t<1?1:0;booking(t<3?0:t<5.35?1:2)}
   else if(!paused)booking(0)
  }
 }else if(index===6){
  const panel=ease((t-5.25)/1.35),gauge=ease((t-5.86)/2.9);
  tween($('.metrics'),1-panel,'translateY('+(-panel*44)+'vh) scale('+(1-.16*panel)+')');
  tween($('.reports'),panel,'translateY('+((1-panel)*42)+'vh)');
  $('#needle').setAttribute('transform','rotate('+(-99+gauge*79)+' 100 100)');
  $('#minutes').textContent=Math.round(92-gauge*45)+' min';
  $('#reviews').textContent=(gauge*4.9).toFixed(1)+' / 5';
  $('.stars').style.setProperty('--fill',98*gauge+'%');
  $('.counter').textContent=Math.round(gauge*100000).toLocaleString('en-GB')+'+';
  tubes.forEach((el,i)=>el.style.height=(ease((t-.27*i)/2.6)*[22,31,39,52,68,91][i])+'%');
  $('.stat strong').textContent='+'+Math.round(ease(t/4.2)*312)+'%'
 }else{
  const p=ease((t-.83)/1.35);
  if(t<2.6||prevFrame!==2){ending(clamp(t/2.5));if(t>=2.5)prevFrame=2}tween($('.endTitle'),p,'translateY('+(1-p)*35+'px)')
 }
}
function frame(now){
 const delta=then?Math.min(.075,(now-then)/1000):0;then=now;
 if(ready&&!document.hidden&&!opened&&!paused&&(!reduced||playing)){
  local+=delta;
  if(playing&&local>=lengths[index]){
   if(index<7)go(index+1,'play');
   else{playing=false;finished=true;updatePlayer()}
  }
  if(!reduced && (index===0||local<lengths[index]||index===2||index===1))render();
  if(playing&&Math.floor(local*24)!==lastTick){
   lastTick=Math.floor(local*24);
   parts[index].style.setProperty('--complete',clamp(local/lengths[index]));
   $('#time').textContent=clock(prefix[index]+local)
  }
 }
 requestAnimationFrame(frame)
}
$('#menu').onclick=()=>toggleMenu(!opened);
$('#home').onclick=()=>go(0);
$('#play').onclick=togglePlay;
$('#scroll').onclick=()=>go((index+1)%8);
$('#replay').onclick=playFromStart;
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const data=el.dataset;
 if(data.go!=null)go(+data.go);
 if(data.service!=null){trade=+data.service;go(5,'manual',true)}
 if(data.choice!=null||data.step!=null){
  manual=true;playing=paused=false;
  if(data.choice!=null)choice=+data.choice;
  booking(data.step!=null?+data.step:0);updatePlayer()
 }
});
$('#drops').addEventListener('click',e=>{if(!paused&&!reduced)splash(e.clientX,Math.max(waterY+5,e.clientY),local)});
const root=document.documentElement;
if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)$('#expand').style.display='none';
$('#expand').onclick=async()=>{
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
 }catch{$('#expand').style.display='none'}
};
function fullState(){
 const on=document.fullscreenElement||document.webkitFullscreenElement;
 $('#expand').setAttribute('aria-label',on?'Exit fullscreen':'Enter fullscreen');
 $('#expand path').setAttribute('d',on?'M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3':'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15')
}
for(let n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,fullState);
function step(dir){if(!opened)go((index+dir+8)%8)}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'&&opened){toggleMenu(false);return}
 if(opened)return;
 if(['ArrowRight','ArrowDown','PageDown'].includes(e.key))step(1);
 if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))step(-1);
 if(e.key==='Home')go(0);if(e.key==='End')go(7);
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();togglePlay()}
});
let scrollAmount=0,lastScroll=-1e4,lockedUntil=0;
addEventListener('wheel',e=>{
 if(e.ctrlKey||opened)return;
 const n=performance.now();
 if(n-lastScroll>180)scrollAmount=0;
 if(n<lockedUntil){lastScroll=n;return}
 if(n-lastScroll<90&&Math.abs(e.deltaY)<6&&!scrollAmount){lastScroll=n;return}
 lastScroll=n;scrollAmount+=e.deltaY*(e.deltaMode===1?20:1);
 if(Math.abs(scrollAmount)>32){step(Math.sign(scrollAmount));lockedUntil=n+970;scrollAmount=0}
},{passive:true});
let touch;
addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true});
addEventListener('touchend',e=>{
 if(!touch||opened)return;
 const d=e.changedTouches[0],dx=touch.clientX-d.clientX,dy=touch.clientY-d.clientY;
 if(Math.max(Math.abs(dx),Math.abs(dy))>48)step(Math.sign(Math.abs(dy)>Math.abs(dx)?dy:dx));touch=null
},{passive:true});
function resize(){resizeArt();hits.length=0;render()}
addEventListener('resize',resize);resize();updatePlayer();
Promise.allSettled([wall.decode(),document.fonts.load('800 100px Jakarta')]).then(()=>{ready=true;resize();requestAnimationFrame(frame)});
