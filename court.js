const room=document.getElementById('court')
function enterCourt(){
 room.showModal()
 syncPlayback()
 courtScene.start()
}
const courtScene=(()=>{
 const el=id=>document.getElementById(id)
 const audio=document.querySelector('#court audio')
 const pan=el('pan'), view=pan.querySelector('img'), range=el('position')
 const looks=el('looks'), listen=el('listen'), explore=el('explore')
 const places=[
  [.24,'The bench','The figure in red represents the judge. The voice you hear from this side belongs to the Queen’s attorney, outside the frame. The pamphlet names both men.'],
  [.48,'The clerk’s table','The indictment concerns William Fynee’s death. The questions about the cat survive in print. A pamphlet publisher chose which words readers would see.'],
  [.77,'Agnes Waterhouse','Agnes was about 64. The gaoler lifts her head covering and the attorney questions her again. Imagine trying to answer with strangers inspecting your face.']
 ]
 const frames=[.74,.74,.42,.29,.76,.29,.72,.29,.76,.49,.67,.75,.51]
 let index=-1,focus=.5,drag=null,resume=false,hiddenPause=false
 function look(x){
  focus=x
  const width=view.offsetWidth, viewport=pan.clientWidth
  const offset=Math.max(0,Math.min(width-viewport,width*x-viewport/2))
  view.style.transform='translateX('+(-offset)+'px)'
 }
 function say(title,text){
  el('who').textContent=title
  el('line').textContent=text
 }
 function show(){
  const t=audio.currentTime
  range.value=t
  range.style.setProperty('--filled',100*t/range.max+'%')
  el('elapsed').textContent=clock(t)+' / '+clock(+range.max)
  if(!looks.hidden)return
  const n=Math.max(0,hearing.findLastIndex(c=>c[0]<=t))
  if(index===n||audio.ended)return
  index=n
  const [,role,text]=hearing[n]
  say(['From the gallery','Queen’s attorney · off screen','Agnes Waterhouse'][role],text)
  look(frames[n])
 }
 function buttons(){
  listen.innerHTML=audio.paused?play:'Ⅱ'
  listen.setAttribute('aria-label',audio.ended?'Replay hearing':audio.paused?'Play hearing':'Pause hearing')
  el('hear').textContent=audio.muted?'Sound off':'Sound on'
  el('hear').setAttribute('aria-pressed',String(!audio.muted))
 }
 function run(){
  audio.play().catch(e=>{
   if(e.name==='AbortError')return
   buttons()
   say('Audio unavailable','Use the timeline or the arrow keys to read the hearing.')
  })
 }
 function leaveLook(){
  looks.hidden=true
  explore.textContent='Look around'
  index=-1
  show()
 }
 function select(n){
  if(looks.hidden){
   resume=!audio.paused
   audio.pause()
   looks.hidden=false
   explore.textContent='Back to hearing'
  }
  const [x,title,text]=places[n]
  Array.from(looks.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
  look(x)
  say(title,text)
 }
 Array.from(looks.children).forEach((b,i)=>b.onclick=()=>select(i))
 explore.onclick=()=>{
  if(looks.hidden)select(focus<.36?0:focus>.6?2:1)
  else{leaveLook();if(resume)run()}
 }
 listen.onclick=()=>{
  if(!looks.hidden)leaveLook()
  if(audio.paused)run()
  else audio.pause()
 }
 el('hear').onclick=()=>{audio.muted=!audio.muted;buttons()}
 el('leave').onclick=()=>room.close()
 function seek(t){
  audio.currentTime=t
  leaveLook()
 }
 function step(by){
  if(!looks.hidden){
   const n=Array.from(looks.children).indexOf(looks.querySelector('[aria-pressed=true]'))
   select(Math.min(2,Math.max(0,n+by)))
  }else seek(hearing[Math.min(hearing.length-1,Math.max(0,index+by))][0])
 }
 el('backLine').onclick=()=>step(-1)
 range.oninput=()=>seek(+range.value)
 room.onkeydown=e=>{
  if(e.target===range)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   step(e.key==='ArrowLeft'?-1:1)
  }
 }
 pan.onpointerdown=e=>{
  pan.setPointerCapture(e.pointerId)
  pan.classList.add('dragging')
  drag=[e.clientX,new DOMMatrix(getComputedStyle(view).transform).m41]
 }
 pan.onpointermove=e=>{
  if(!drag)return
  const x=(pan.clientWidth/2-drag[1]+drag[0]-e.clientX)/view.offsetWidth
  if(!looks.hidden)select(x<.36?0:x>.6?2:1)
  look(x)
 }
 pan.onlostpointercapture=()=>{drag=null;pan.classList.remove('dragging')}
 view.onload=()=>look(focus)
 window.addEventListener('resize',()=>{if(room.open)look(focus)})
 audio.ontimeupdate=show
 audio.onplay=audio.onpause=buttons
 audio.onloadedmetadata=()=>{range.max=audio.duration}
 audio.onended=()=>{
  buttons()
  say('Chelmsford · 29 July 1566','Agnes Waterhouse was hanged. Her daughter Joan was acquitted. Return to the story or replay the hearing.')
 }
 document.addEventListener('visibilitychange',()=>{
  if(!room.open)return
  if(document.hidden){hiddenPause=!audio.paused;audio.pause()}
  else if(hiddenPause)run()
 })
 room.onclose=()=>{audio.pause();syncPlayback()}
 return {start(){
  audio.muted=!sound
  hiddenPause=false
  seek(0)
  buttons()
  run()
 }}
})()
