const $=s=>document.querySelector(s)
const main=$('main'),nav=$('nav'),dialog=$('dialog'),art=$('#art'),toggle=$('#toggle')
const arrow='<svg width="23" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 11H21M13 3L21 11L13 19"/></svg>'
const play='<svg width="16" height="18" fill="currentColor" viewBox="0 0 16 18"><path d="M2 1Q2 0 4 1L15 8Q16 9 15 10L4 17Q2 18 2 16Z"/></svg>'
$('#prev').innerHTML=$('#next').innerHTML=arrow
let chapter=0,beat=0,playing=false,ended=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
for(let i=0;i<10;i++)art.insertAdjacentHTML('beforeend','<img alt="" src="assets/'+i+'.webp">')
chapters.forEach(([name],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<span>'+(i?'<b>'+chapters[i][5].slice(-4)+'</b>':'')+name+'</span>'
 btn.setAttribute('aria-label',i?chapters[i][5]+' '+name:name)
 btn.onclick=()=>go(i)
 nav.append(btn)
})
function controls(){
 $('#prev').disabled=!chapter
 $('#next').disabled=chapter===chapters.length-1&&beat===1
 toggle.innerHTML=!chapter?'':playing?'<svg width="14" height="18" stroke="currentColor" stroke-width="4"><path d="M3 1V17M11 1V17"/></svg>':play
 toggle.setAttribute('aria-label',playing?'Pause':ended?'Replay':'Play')
 document.body.classList.toggle('paused',!!chapter&&!playing)
}
function go(i,b=0,run=true){
 chapter=i;beat=b;playing=!!i&&run;ended=false
 const c=chapters[i]
 const date=!b&&i===1?'Essex · 1560–1645':!b&&i===6?'1604–1645':i===7?(b?'24 June 1736':'1646–1712'):c[5]
 voice.pause()
 track=(i-1)*2+b
 fallback=false
 seconds=0
 if(i){
  voice.src='narration/'+track+'.mp3'
  if(!context&&window.AudioContext)ambience()
  sceneSound()
 }
 document.body.classList.toggle('reading',!!i)
 Array.from(art.children).forEach((img,j)=>img.classList.toggle('show',j===(beat?[0,2,1,3,8,5,4,0][i]:c[1])))
 Array.from(nav.children).forEach((btn,j)=>{btn.classList.toggle('active',i===j);btn.setAttribute('aria-current',i===j?'step':'false')})
 main.innerHTML='<section>'+(i?
 '<div class="tag">'+date+'</div><h2>'+c[2+b]+'</h2><p id="caption"></p><button class="study">Case notes & transcript &nbsp; +</button><div class="transport"><input type="range" aria-label="Passage position" min="0" max="1000" value="0"><small></small></div>':
 '<div class="tag">Essex, England &nbsp; · &nbsp; 1560–1736</div><h1>The Chelmsford<br><em>Witch Trials</em></h1><p>These women were not witches. How did neighbours come to blame them for illness and death, and why did the courts believe them?</p><button class="primary">'+play+'Begin the story</button><div class="runtime">AI narration &nbsp; · &nbsp; '+clock(tracks.reduce((t,x)=>t+x.duration,0))+' min</div>')+'</section>'
 $('main button').onclick=i?()=>notes(i):()=>go(1)
 if(!i||i===3){
  const enter=document.createElement('button')
  enter.className='enter'
  enter.innerHTML='Enter the courtroom <span aria-hidden="true">↗</span>'
  enter.onclick=enterCourt
  $('main button').after(enter)
 }
 controls()
 camera=chapter && !reduced.matches ? art.querySelector('.show').getAnimations().find(a=>a.animationName==='drift') : null
 if(camera)camera.pause()
 if(chapter)subtitles()
 syncPlayback()
}
function panel(content){
 $('article').innerHTML=content
 dialog.showModal();syncPlayback();dialog.scrollTop=0
}
$('#openAtlas').onclick=()=>exploreEssex()
$('#menu').onclick=()=>{
 panel('<div class="tag">Chapters</div><br>'+chapters.map(([name],i)=>'<button><small>0'+i+'</small>'+(i?chapters[i][4]:name)+'</button>').join('')+'<button>History &amp; sources</button>')
 document.querySelectorAll('article button').forEach((btn,i)=>btn.onclick=()=>{
 if(i===chapters.length)sources()
 else{dialog.close();go(i)}
 })
 $('article').insertAdjacentHTML('beforeend','<button class="courtLink">Enter the courtroom ↗</button>')
 $('article').insertAdjacentHTML('beforeend','<button id="mapLink">Map, verdicts &amp; Hansard ↗</button>')
 $('#mapLink').onclick=()=>exploreEssex()
 $('.courtLink').onclick=()=>{dialog.close();enterCourt()}
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
$('#home').onclick=()=>go(0)
$('#next').onclick=()=>chapter&&!beat?go(chapter,1):go(chapter+1)
$('#prev').onclick=()=>beat?go(chapter):go(chapter-1,chapter>1?1:0)
toggle.onclick=()=>{if(ended)return go(1);playing=!playing;controls();syncPlayback()}
document.onkeydown=e=>{
 if(room.open||dialog.open||e.target.type==='range')return
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();chapter?toggle.click():go(1)}
}
const voice=$('#voice'), cc=$('#cc'), soundButton=$('#sound')
let camera, track=-1, fallback=false, seconds=0, captions=true, sound=true
function clock(seconds){
 const n=Math.round(seconds)
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
function subtitles(){
 const {duration,cues}=tracks[track]
 const cue=cues.findLast(([time])=>time<=seconds) || cues[0]
 const caption=$('#caption')
 if(caption.textContent!==cue[1]){
  caption.textContent=cue[1]
  if(!reduced.matches)caption.animate([{opacity:.25},{opacity:1}],{duration:400})
 }
 caption.hidden=!captions&&!fallback
 const range=$('.transport input')
 const progress=Math.min(seconds/duration,1)
 if(camera)camera.currentTime=(beat+progress)*55000
 range.value=Math.round(progress*1000)
 range.style.setProperty('--progress',progress*100+'%')
 const label=clock(seconds)+' / '+clock(duration)
 if(range.getAttribute('aria-valuetext')!==label)range.setAttribute('aria-valuetext',label)
 const info=$('.transport small')
 if(info.textContent!==label)info.textContent=label
}
main.addEventListener('input',event=>{
 if(event.target.type!=='range')return
 seconds=event.target.value/1000*tracks[track].duration
 if(!fallback)voice.currentTime=seconds
 if(ended){ended=false;controls()}
 subtitles()
})
function advance(){
 if(!playing)return
 if(!beat)go(chapter,1)
 else if(chapter<chapters.length-1)go(chapter+1)
 else{
  playing=false;ended=true
  seconds=tracks[track].duration
  subtitles();controls();syncPlayback()
 }
}
voice.onended=advance
function syncPlayback(){
 const run=playing&&!room.open&&!dialog.open&&!document.hidden
 if(run&&sound)context?.resume()
 else context?.suspend()
 if(!run){voice.pause();return}
 if(!fallback&&voice.paused){
  const current=track
  voice.play().catch(error=>{
   if(current!==track||error.name==='AbortError')return
   if(error.name==='NotAllowedError'){playing=false;controls();context?.suspend()}
   else fallbackMode()
  })
 }
}
function fallbackMode(){
 if(!chapter)return
 fallback=true
 captions=true
 cc.setAttribute('aria-pressed','true')
 subtitles()
}
voice.onerror=fallbackMode
document.addEventListener('visibilitychange',syncPlayback)
dialog.onclose=syncPlayback
cc.onclick=()=>{
 captions=!captions
 if(!captions&&!sound)soundButton.click()
 cc.setAttribute('aria-pressed',captions)
 if(chapter)subtitles()
}
soundButton.onclick=()=>{
 sound=!sound
 voice.muted=!sound
 if(!sound&&!captions)cc.click()
 $('#state').textContent=sound?'Sound on':'Sound off'
 soundButton.setAttribute('aria-pressed',sound)
 syncPlayback()
}

go(0)
const canvas=$('canvas'),ctx=canvas.getContext('2d')
let w,h,last=0,t=0
function resize(){
 w=innerWidth;h=innerHeight
 const d=Math.min(2,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
}
resize();window.addEventListener('resize',resize)
const motes=Array.from({length:46},()=>[Math.random(),Math.random(),Math.random()])
function animate(now){
 requestAnimationFrame(animate)
 const dt=Math.min(100,now-last);last=now
 if(room.open||dialog.open||document.hidden||chapter&&!playing)return
 if(playing){
  if(fallback)seconds+=dt/1000
  else seconds=voice.currentTime
  subtitles()
  if(fallback&&seconds>=tracks[track].duration)advance()
 }

 ctx.clearRect(0,0,w,h)
 if(reduced.matches)return
 t+=dt/1000
 const sky=art.clientHeight
 for(const [x,y,z] of motes){
 ctx.save()
 const leaf=z>.895
 const f=(y+t*(leaf?.043:.014)*(1+z))%1
 ctx.translate(w*x+Math.sin(t*.7+y*60)*(leaf?53:21)-(leaf?f*110:0),sky*(leaf?f:1-f))
 ctx.globalAlpha=Math.sin(f*Math.PI)*(.46+.33*Math.sin(t*1.8+x*45))
 if(leaf)ctx.globalAlpha*=.2
 ctx.fillStyle='#ffdb86';ctx.shadowColor='#ffb343';ctx.shadowBlur=7
 ctx.beginPath();ctx.arc(0,0,.4+z*1.8,0,7);ctx.fill()
  ctx.restore()
 }
 if(!chapter)for(let j=0;j<7;j++){
 const u=((t+8-j*.62)%29)/29
 const flap=Math.sin(t*5+j*3)*3-1
 ctx.save();ctx.translate(w*(.38+u*.46),sky*(.39-.13*u+.028*Math.sin(j*5+t*.32)))
 ctx.scale(.45+j*.084,.55+j*.084)
 ctx.globalAlpha=Math.sin(Math.PI*u)*.85;ctx.strokeStyle='#231c1b';ctx.lineWidth=1.45
 ctx.beginPath();ctx.moveTo(-7,flap);ctx.quadraticCurveTo(-3,flap-1,0,1);ctx.quadraticCurveTo(3,flap-1,7,flap);ctx.stroke();ctx.restore()
 }
}
requestAnimationFrame(animate)
