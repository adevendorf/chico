const deck=document.querySelector('#deck')
function fitScreen(){
 const style=getComputedStyle(document.body)
 const width=document.body.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
 const height=document.body.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
 canvas.style.width=Math.floor(Math.min(width,height*16/9))+'px'
 externalPad=getComputedStyle(document.querySelector('#tip')).display!=='none'
}
fitScreen()
addEventListener('resize',fitScreen)
function syncDevice(){
 document.body.classList.toggle('playing',state==='play')
 deck.classList.toggle('mirror',mirror)
 deck.querySelector('[data-key=run]').classList.toggle('active',autoRun)
}
syncDevice()
deck.onpointerdown=e=>{
 const k=e.target.dataset.key
 if(!k||state!=='play')return
 e.preventDefault()
 e.target.setPointerCapture(e.pointerId)
 audio()
 fingers.set(e.pointerId,k)
 input(k)
}
deck.onlostpointercapture=deck.onpointerup=deck.onpointercancel=e=>fingers.delete(e.pointerId)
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
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./offline.js').catch(()=>{})
}
