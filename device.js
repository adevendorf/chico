const deck=document.querySelector('#deck')
const stage=document.querySelector('#stage')
const screenButton=document.querySelector('#screen')
const screenNotice=document.querySelector('#notice')
const keysOnDeck=[...deck.querySelectorAll('button')]
const contacts=new Map()
const isFullscreen=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
let noticeTimer
function showNotice(text){
 clearTimeout(noticeTimer)
 screenNotice.textContent=text;screenNotice.hidden=false
 noticeTimer=setTimeout(()=>screenNotice.hidden=true,6500)
}
async function toggleScreen(){
 screenButton.blur()
 screenNotice.hidden=true
 const root=document.documentElement
 try{
   if(isFullscreen()){
     const exit=document.exitFullscreen||document.webkitExitFullscreen
     await exit.call(document)
   }else{
     const request=root.requestFullscreen||root.webkitRequestFullscreen
     if(!request)throw new Error('Unavailable')
     await request.call(root)
   }
 }catch{
   if(state==='play')change('paused')
   showNotice('Fullscreen is unavailable here. Try opening the game in your browser, or use Add to Home Screen and launch it from there.')
 }
 fitScreen()
}
screenButton.onclick=toggleScreen
function fitScreen(){
 const style=getComputedStyle(document.body)
 const width=document.body.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
 const height=document.body.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
 const portrait=touch&&height>=width
 if(portrait!==externalPad){
   externalPad=portrait
   if(state==='play')change('paused')
 }
 document.body.classList.toggle('portrait',portrait)
 stage.style.width=Math.floor(Math.min(width,height*16/9))+'px'
 const active=isFullscreen()
 const label=active?'Exit fullscreen':'Enter fullscreen'
 screenButton.title=label+' (F)'
 screenButton.setAttribute('aria-label',label)
 screenButton.setAttribute('aria-pressed',String(active))
}
function paintKeys(){
 for(const button of keysOnDeck){
   const key=button.dataset.key
   button.classList.toggle('pressed',key==='up'?[...fingers.values()].some(v=>Array.isArray(v)&&v.includes('jump')):held(key))
   if(key==='run'){
     button.classList.toggle('active',autoRun)
     button.setAttribute('aria-pressed',String(autoRun))
   }
 }
}
function syncDevice(){
 document.body.classList.toggle('playing',state==='play')
 document.body.classList.toggle('map',state==='map')
 deck.classList.toggle('mirror',mirror)
 screenButton.hidden=!['title','play','paused','map'].includes(state)
 if(!fingers.size)contacts.clear()
 paintKeys()
}
// The cross accepts diagonal holds and keeps tracking the same thumb over seams.
function slide(e){
 const contact=contacts.get(e.pointerId)
 if(!contact||!contact.pad)return
 const bounds=contact.pad.getBoundingClientRect()
 const dx=3*((e.clientX-bounds.left)/bounds.width-.5)
 const dy=3*((e.clientY-bounds.top)/bounds.height-.5)
 const x=Math.abs(dx),y=Math.abs(dy)
 const previous=fingers.get(e.pointerId)||[]
 const next=[]
 if(Math.max(x,y)<2.08){
   const horizontal=dx<0?'left':'right'
   const vertical=dy<0?'jump':'down'
   if(x>Math.max(.31,y*(previous.includes(horizontal)?.42:.55)))next.push(horizontal)
   if(y>Math.max(.31,x*(previous.includes(vertical)?.42:.55)))next.push(vertical)
 }
 if(previous.join()===next.join())return
 const activate=next.filter(k=>!held(k))
 fingers.set(e.pointerId,next)
 for(const k of activate)input(k)
 paintKeys()
}
function release(e){
 if(!contacts.delete(e.pointerId))return
 fingers.delete(e.pointerId)
 paintKeys()
}
deck.onpointerdown=e=>{
 if(state!=='play'||(e.pointerType==='mouse'&&e.button!==0))return
 const pad=e.target.closest('.directions')
 const key=e.target.dataset.key
 if(!pad&&!key)return
 e.preventDefault()
 deck.setPointerCapture(e.pointerId)
 contacts.set(e.pointerId,{pad})
 if(pad)slide(e)
 else {
   const activate=!held(key)
   fingers.set(e.pointerId,key)
   if(activate)input(key)
   paintKeys()
 }
 audio()
}
deck.onpointermove=slide
deck.onlostpointercapture=deck.onpointerup=deck.onpointercancel=release
deck.oncontextmenu=e=>e.preventDefault()
document.body.classList.toggle('touch',touch)
fitScreen()
syncDevice()
addEventListener('resize',fitScreen)
document.addEventListener('fullscreenchange',fitScreen)
document.addEventListener('webkitfullscreenchange',fitScreen)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
   onblur()
   if(ac?.state==='running')ac.suspend().catch(()=>{})
 }
})
addEventListener('pagehide',()=>onblur())
if(location.protocol!=='file:'){
 const link=document.createElement('link')
 link.rel='manifest';link.href='chico.webmanifest';document.head.append(link)
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./offline.js'+new URL(document.currentScript.src).search,{updateViaCache:'none'}).catch(()=>{})
}
