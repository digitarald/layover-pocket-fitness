// Illustrative, fully completed 10-minute sessions from the planner.
const samples = {
  strength: {name:'Ground Control', moves:['hinge','squat','bridge','reverseCrunch'], unit:'moves', passes:'2 rounds',
    phases:[['Warm-up',90,'Three easy movements to get going.'],['Strength',320,'Eight 40-second sets across four movements.'],['Recovery',130,'Seven breaks and setup intervals between sets.'],['Cooldown',60,'Easy walking and supported ankle rocks.']]},
  stretch: {name:'Stretches', moves:['calfStretch','shoulderStretch','sideReach','hipFlexor','figureFour'], unit:'stretches', passes:'2 passes',
    phases:[['Standing',360,'Calves, shoulders and side reaches. Two passes on both sides.'],['Floor',240,'Hip flexors and reclined figure fours. Two passes on both sides.']]}
};
const colors=['#efb582','#dbe6ab','#84bcab','#d6a2a4'];
const paperPalettes=[['#234135','#fff0d7','#f8bd8c'],['#32354b','#fff1d5','#edb898']];
const screen=document.querySelector('#screen'), picker=document.querySelector('#sample'), statusLine=document.querySelector('#status');
const format=sec=>Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
const images=new Map();
let variant, sample, moveIndex=0, phase=-1, palette=0, animation, version=0;
function source(id){
  const {atlas,crop}=exerciseSketches.get(id);
  if(!images.has(atlas)) images.set(atlas,new Promise((resolve,reject)=>{
    const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Sketch unavailable'));img.src='../../'+atlas.slice(2);
  }));
  return images.get(atlas).then(img=>({img,crop}));
}
function draw(ctx,{img,crop},x,y,w,h){
  const scale=Math.min(w/crop[2],h/crop[3]), width=crop[2]*scale,height=crop[3]*scale;
  ctx.drawImage(img,...crop,x+(w-width)/2,y+(h-height)/2,width,height);
}
function summary(){return sample.moves.length+' '+sample.unit+' · '+sample.passes;}
function render(){
  version++;cancelAnimationFrame(animation);
  variant=location.hash.slice(1);
  if(!['lap','flip','print'].includes(variant))variant='lap';
  sample=samples[picker.value];document.body.className=variant;statusLine.textContent='';
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash==='#'+variant)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  if(variant==='lap')lap();else if(variant==='flip')flip();else poster();
}
function lap(){
  screen.innerHTML='<h1>Ten minutes, well spent.</h1><p>'+sample.name+' · '+summary()+'</p><div class="dial"><svg viewBox="0 0 120 120" aria-hidden="true"></svg><div><b id="time"></b><span id="phaseName"></span></div></div><div class="legend"></div><p class="detail" aria-live="polite"></p><button id="replay">Replay finish</button>';
  let offset=0;
  sample.phases.forEach(([title,sec],i)=>{
    const size=sec/6;
    screen.querySelector('svg').insertAdjacentHTML('beforeend','<circle cx="60" cy="60" r="53" pathLength="100" fill="none" stroke="'+colors[i]+'" stroke-width="7" stroke-dasharray="'+(size-1)+' '+(101-size)+'" stroke-dashoffset="'+(-offset)+'"/>');offset+=size;
    const button=document.createElement('button');button.innerHTML='<i class="dot"></i>'+title;button.style.setProperty('--dot',colors[i]);
    button.onclick=()=>{cancelAnimationFrame(animation);selectPhase(phase===i?-1:i)};screen.querySelector('.legend').append(button);
  });
  screen.querySelector('#replay').onclick=replay;replay();
}
function selectPhase(i){
  phase=i;
  const detail=sample.phases[i];
  document.querySelector('#time').textContent=format(detail?detail[1]:600);
  document.querySelector('#phaseName').textContent=detail?detail[0]:'Session complete';
  document.querySelector('.detail').textContent=detail?detail[2]:'Tap a phase to see where your time went.';
  document.querySelectorAll('.legend button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  document.querySelectorAll('.dial circle').forEach((c,j)=>c.style.opacity=i<0||i===j?1:.2);
}
function replay(){
  cancelAnimationFrame(animation);selectPhase(-1);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const start=performance.now();
  function frame(now){const t=Math.min(1,(now-start)/1300);document.querySelector('#time').textContent=format(Math.round(t*600));
    let end=0;document.querySelectorAll('.dial circle').forEach((c,i)=>{c.style.opacity=t*600>=end?1:.13;end+=sample.phases[i][1]});
    if(t<1)animation=requestAnimationFrame(frame);
  }
  animation=requestAnimationFrame(frame);
}
function flip(){
  const key=sample.moves[moveIndex];
  screen.innerHTML='<h1>Look what you moved.</h1><p>'+sample.name+' · 10 minutes complete</p><article class="plate"><canvas width="880" height="440" aria-hidden="true"></canvas><h2>'+exercises[key].title+'</h2><p>'+(picker.value==='strength'?'2 sets · 1:20 total':'Both sides · 2:00 total')+'</p></article><div class="turn"><button id="prev">← Previous</button><output aria-live="polite">Move '+(moveIndex+1)+' of '+sample.moves.length+'</output><button id="next">Next →</button></div><div class="rail"></div>';
  const canvas=screen.querySelector('canvas'), ctx=canvas.getContext('2d');
  source(key).then(tile=>draw(ctx,tile,0,0,880,440)).catch(()=>{statusLine.textContent='Sketch unavailable.'});
  function go(i,focus){moveIndex=i;flip();if(focus)screen.querySelector(focus).focus()}
  for(const [id,delta] of [['prev',-1],['next',1]]){
    const b=document.getElementById(id), n=moveIndex+delta;b.disabled=n<0||n>=sample.moves.length;b.onclick=()=>go(n,n===0?'#next':n===sample.moves.length-1?'#prev':'#'+id);
  }
  sample.moves.forEach((key,i)=>{const b=document.createElement('button');b.innerHTML='<i></i>';b.setAttribute('aria-label',exercises[key].title);b.setAttribute('aria-pressed',String(i===moveIndex));b.onclick=()=>go(i,'.rail button:nth-child('+(i+1)+')');screen.querySelector('.rail').append(b)});
  let x;const plate=screen.querySelector('.plate');plate.onpointerdown=e=>{x=e.clientX;plate.setPointerCapture(e.pointerId)};
  plate.onpointerup=e=>{if(Math.abs(e.clientX-x)>40)go(Math.max(0,Math.min(sample.moves.length-1,moveIndex+(e.clientX<x?1:-1))))};
}
function printMetrics(key) {
  if (sample === samples.stretch) return ['2:00 total', '30s per side × 2 passes'];
  return ['1:20 total · 2 sets', 'Target per set: ' + exercises[key].target];
}
async function poster(){
  const revision=++version;
  screen.innerHTML='<h1>A print of your session.</h1><canvas class="poster" width="800" height="1080" role="img" aria-label="'+sample.name+', 10 minutes completed. '+summary()+'. '+sample.moves.map(k=>[exercises[k].title,...printMetrics(k)].join(', ')).join('; ')+'"></canvas><div class="actions"><button id="ink">Change ink</button><button class="primary" id="save" disabled>Save print ↓</button></div>';
  const canvas=screen.querySelector('canvas'),ctx=canvas.getContext('2d'),[bg,fg,accent]=paperPalettes[palette];
  const save=screen.querySelector('#save');screen.querySelector('#ink').onclick=()=>{palette=1-palette;poster().then(()=>screen.querySelector('#ink')?.focus())};
  ctx.fillStyle=bg;ctx.fillRect(0,0,800,1080);ctx.textAlign='center';ctx.fillStyle=accent;ctx.font='30px Georgia';ctx.fillText('Layover',400,57);
  ctx.fillStyle=fg;ctx.font='72px Georgia';ctx.fillText(sample.name,400,150);ctx.font='26px Arial';ctx.fillText('10 minutes complete',400,201);
  ctx.strokeStyle=accent;ctx.beginPath();ctx.moveTo(52,231);ctx.lineTo(748,231);ctx.stroke();
  try{
    const tiles=await Promise.all(sample.moves.map(source));if(version!==revision)return;
    const rows=Math.ceil(tiles.length/2),rh=700/rows;
    tiles.forEach((tile,i)=>{const col=i%2,row=Math.floor(i/2),x=tiles.length%2&&i===tiles.length-1?220:36+col*364,y=245+row*rh;
      const key=sample.moves[i], center=x+178, baseline=y+rh-75;
      draw(ctx,tile,x+12,y,332,rh-105);
      ctx.fillStyle=fg;ctx.font='bold 26px Georgia';ctx.fillText(exercises[key].title,center,baseline,354);
      const [time,dose]=printMetrics(key);
      ctx.fillStyle=accent;ctx.font='25px Arial';ctx.fillText(time,center,baseline+29,354);
      ctx.fillStyle=fg;ctx.font='23px Arial';ctx.fillText(dose,center,baseline+55,354);
    });
    ctx.fillStyle=accent;ctx.font='38px Georgia';ctx.fillText(summary(),400,1025);save.disabled=false;
    save.onclick=()=>canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='layover-'+picker.value+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'image/png');
  }catch{statusLine.textContent='The print could not load. Try another concept or reload.'}
}
picker.onchange=()=>{moveIndex=0;render()};window.addEventListener('hashchange',()=>{moveIndex=0;render()});render();
