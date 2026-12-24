const touch=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches
let externalPad=false,mirror=false
function updateControls(){if(typeof syncDevice==='function')syncDevice()}
function preferences(){
 try{localStorage.setItem('chico.preferences',JSON.stringify({mirror,muted}))}catch{}
}
let state='title',previous,muted=false,ac,time=0,buttons=[],hover='',keys={},fingers=new Map()
try{
 const pref=JSON.parse(localStorage.getItem('chico.preferences'))
 mirror=!!pref?.mirror;muted=!!pref?.muted
}catch{}
function audio(){
 if(state==='play'&&!muted&&track?.paused){trackId=null;music()}
 if(!window.AudioContext)return
 ac??=new AudioContext()
 if(ac.state!=='running')ac.resume().catch(()=>{})
}
function tone(note,length=.09,delay=0,type='square',volume=.04){
 if(!ac||muted)return
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay
 o.type=type;o.frequency.value=440*2**((note-69)/12)
 g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+length)
}
function tune(...notes){notes.forEach((n,i)=>tone(n,.17,i*.085))}
let track,trackId
function music(){
 if(state!=='play'||muted){track?.pause();trackId=null;return}
 if(typeof Audio==='undefined')return
 const id=trip?4:chief?.active&&chief.hp?5:p.water?2:p.flying?3:(current+Math.floor(ticks/1440))%5
 if(trackId===id)return
 trackId=id
 track??=new Audio()
 track.src='music/case'+id+'.wav'
 track.volume=.42;track.loop=true
 track.play().catch(()=>{ /* A browser may require another tap to start playback. */ })
}
function change(s){state=s;music();keys={};fingers.clear();hover='';buttons=[];updateControls()}
function input(k){
 if(shopInput(k)||profileInput(k))return
 if(k==='swap'){mirror=!mirror;preferences();updateControls();return}
 if(k==='sound'){muted=!muted;music();preferences();tone(72);return}
 if(k==='help'){previous=state;change('help');return}
 if(state==='help'){if(['back','pause','start'].includes(k))change(previous);return}
 if(state==='ending'&&['start','jump','pause'].includes(k)){change('map');return}
 if(k==='home'){change('title');return}
 if(k==='map'){change('map');return}
 const start=k==='start'||k==='jump'
 if(state==='map'){
   if(k==='pause')return change('title')
   if(k==='left'||k==='right')current=(current+(k==='left'?cases.length-1:1))%cases.length
   if(k==='down'||k==='row')current=chapter()*10+(current+5)%10
   if(k?.startsWith('pick'))current=Number(k.slice(4))
   if(start||k?.startsWith('pick')){change('intro');tune(64,71,76)}
   return
 }
 if(k==='pause'&&state==='play'){change('paused');return}
 if(state==='paused'&&(start||k==='pause')){change('play');return}
 if(start&&state==='title'){change('map');tune(64,71,76);return}
 if(k==='pause'&&['intro','over','won'].includes(state)){change('map');return}
 if(start&&state==='won'){
   if(chapterCount()===10){
     change('ending');endingTime=time;tune(60,64,67,72,76,79,84,79,84,88,91)
   }else if(current%10===9){current=cases.findIndex((_,i)=>Math.floor(i/10)===chapter()&&!progress[i]?.won);change('map')}
   else{current++;change('intro')}
   return
 }
 if(k==='replay'||start&&['intro','over'].includes(state)){reset();return}
 if(state!=='play')return
 if(k==='ability')activateGear()
 if(k==='down'&&atHouse())return enterVault()
 if(k==='run'){autoRun=!autoRun;updateControls()}
 if(k==='jump')buffer=8
 if(k==='down'&&!trip&&tower&&p.y===tower.top&&Math.abs(p.x-tower.mid)<68)return
 if(k==='down'&&p.ground&&p.y<226){p.ride=null;p.y+=3;p.ground=false;coyote=0;p.vy=1}
}
const codes={KeyT:'shop',KeyX:'ability',KeyB:'library',KeyC:'resume',KeyY:'confirm',KeyS:'slots',KeyD:'modes',KeyR:'erase',PageDown:'next',PageUp:'prev',ShiftLeft:'sprint',ShiftRight:'sprint',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',ArrowDown:'down',Space:'jump',Enter:'start',Escape:'pause',KeyP:'pause',KeyM:'sound'}
onkeydown=e=>{
 const k=['slots','modes','map','library','shop'].includes(state)&&e.code==='ArrowUp'?'row':codes[e.code]
 if(!k)return
 e.preventDefault()
 if(!e.repeat){audio();input(k);keys[e.code]=k}
}
onkeyup=e=>delete keys[e.code]
function held(k){return Object.values(keys).includes(k)||[...fingers.values()].some(v=>Array.isArray(v)?v.includes(k):v===k)}
function hit(e){
 const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*480/b.width,y=(e.clientY-b.top)*270/b.height
 const direct=buttons.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)
 if(direct||e.pointerType!=='touch')return direct?.k
 // Expand small menu targets into free space without stealing adjacent taps.
 const margin=Math.min(10,9*480/b.width)
 let closest=margin
 let key
 for(const a of buttons){
   const dist=Math.hypot(Math.max(a.x-x,0,x-a.x-a.w),Math.max(a.y-y,0,y-a.y-a.h))
   if(dist<closest){closest=dist;key=a.k}
 }
 return key
}
canvas.onpointerdown=e=>{
 e.preventDefault()
 const k=hit(e)
 if(k){audio();input(k)}
}
canvas.onpointermove=e=>{
 if(e.pointerType==='touch')return
 hover=hit(e);canvas.style.cursor=hover?'pointer':'default'
}
onblur=()=>{keys={};fingers.clear();if(state==='play')change('paused')}
let autoRun=false
const activeSlot=readValue('chico.active')
let current=selectSlot([0,1,2].includes(activeSlot)?activeSlot:0)
function record(){
 if(storedFlag()?.index===current)forgetFlag()
 const old=progress[current]||{}
 progress[current]={won:true,clue:old.clue||found,best:Math.max(score,old.best||0)}
 save()
}
function total(){return cases.filter((_,i)=>progress[i]?.won).length}
let course,gaps,flags,floors,shelves,items,fruit,jets,carts,found,ticks
let p,robots,coins,lives,score,cam,checkpoint,buffer,coyote,particles,notice,timer,stomps
function spawn(){
 trip=null;camY=0
 p={big:equipped('bone'),fuel:85,x:checkpoint||52,y:226,vx:0,vy:0,ground:true,safe:90,star:0,speed:0,magnet:0}
 if(p.x>=course.dive){p.water=true;p.ground=false;p.y=151}
 if(p.x>=course.launch){p.flying=true;p.ground=false;p.y=148}
 buffer=0;coyote=6;cam=p.x-100;cam=Math.max(0,cam)
}
function reset(){
 course=tuneCourse(cases[current],difficulty)
 gaps=course.gaps||[course.gap]
 flags=course.flags||[course.flag]
 let start=0
 floors=[]
 for(const [left,right] of gaps){
   floors.push([start,226,left-start])
   start=right
 }
 floors.push([start,226,course.length-start])
 shelves=course.platforms
 autoRun=false;checkpoint=false;spawn();resetTrips();lives=(difficulty===0?5:3)+Number(equipped('life'));score=stomps=0;ticks=0
 particles=[];timer=0;found=false
 robots=course.patrols.map(([x,min,max],i)=>({x,min,max,v:(i%2?-.8:-.62)*(current<4?1:1.55+(Math.min(9,current)-4)*.18)}))
 for(const [x,y,w] of course.sentries||[])robots.push({x:x+w/2,y:y-17,min:x+10,max:x+w-10,v:.82,perch:true})
 fruit=(course.fruit||[]).map(([min,max])=>({min,max,x:max,v:current===5||current>=10?-1.95:-1.5}))
 carts=(course.carts||[]).map(([min,max])=>({min,max,x:min,v:.65}))
 jets=(course.jets||[]).map((x,i)=>({x,phase:i*43,height:0}))
 items=course.items.map(([index,kind])=>{
   const [x,y,w]=shelves[index]
   return {kind,x:x+Math.floor(w/2),y:y-37}
 })
 coins=[]
 for(let [x,y,w] of shelves)for(let i=16;i<w-6;i+=24)coins.push({x:x+i,y:y-15})
 if(course.trail)for(let x of course.trail)coins.push({x,y:209})
 else for(let x=85;x<course.length-100;x+=39){
   if(course.tower&&x>=course.climbStart&&x<flags[course.tower+1])continue
   if(x>=course.chief||x>=course.launch||x>=course.dive||gaps.some(([a,b])=>x>a-64&&x<b+64))continue
   if(carts.some(a=>x>a.min-6&&x<a.max+58))continue
   if(course.springs?.some(s=>Math.abs(s-x)<24))continue
   coins.push({x,y:209})
 }
 harborStart()
 skyStart()
 for(let [gapStart,gapEnd] of gaps){
   if(difficulty===3){
     const count=course.wind?8:6
     for(let j=1;j<count;j++){
       const f=j/count
       coins.push({x:gapStart+f*(gapEnd-gapStart),y:211-63*Math.sin(Math.PI*(course.wind?Math.pow(f,.65):f))})
     }
   }else for(let i=-2;i<=2;i++)coins.push({x:(gapStart+gapEnd)/2+i*21,y:155+7*i*i})
 }
 buildTower()
 change('play');tune(60,64,67)
}
function burst(x,y,col=gold){
 for(let i=0;i<12;i++)particles.push({x,y,vx:Math.random()*4-2,vy:Math.random()*-4,col,t:26})
}
function say(str){notice=str;timer=100}
function loseLife(){
 lives--;tune(55,50,43)
 if(!lives){if(storedFlag()?.index===current)forgetFlag();change('over');return}
 spawn();say('TRY AGAIN!')
 // A held direction should not run Chico straight back into the hole.
 keys={};fingers.clear();updateControls()
}
function collect(a){
 a.taken=true;burst(a.x,a.y);tune(67,72,76,79)
 if(a.kind==='magnet'){p.magnet=480;say('BISCUIT MAGNET!')}
 if(a.kind==='bubble'){p.shield=true;say('BUBBLE SHIELD!')}
 if(a.kind==='shield'){p.shield=true;say('SHIELD!')}
 if(a.kind==='life'){lives++;say('EXTRA LIFE!')}
 if(a.kind==='speed'){p.speed=360;say('SUPER SPEED!')}
 if(a.kind==='star'){p.star=360;say('INVINCIBLE!')}
 if(a.kind==='clue'){
   found=true;say(course.clue)
   progress[current]={...progress[current],clue:true};save()
 }
}
function move(a){
 a.x+=a.v
 if(a.x<a.min||a.x>a.max)a.v*=-1
}
function hitPlayer(){
 if(p.safe>0||p.star)return false
 if(p.big){p.big=false;p.safe=100;say('BONE SAVED YOU!');return false}
 if(p.shield){p.shield=false;p.safe=100;burst(p.x,p.y-12,'#75ecff');tune(66,53);return false}
 loseLife()
 return true
}
function step(){
 music()
 ticks++
 if(timer)timer--
 if(p.star)p.star--
 if(p.magnet)p.magnet--
 if(p.speed)p.speed--
 if(trip)return stepTrip()
 tide()
 for(let a of carts){
   if(p.ground&&p.y===196&&p.x>a.x-6&&p.x<a.x+58)p.x+=a.v
   move(a)
 }
 for(let a of jets){
   const phase=(ticks+a.phase)%160
   a.height=Math.max(0,Math.min(46,phase*2,(90-phase)*2))
   if(phase===1&&Math.abs(p.x-a.x)<195)tone(84,.22,0,'sine',.025)
 }
 particles=particles.filter(a=>{a.x+=a.vx;a.y+=a.vy;a.vy+=.18;return --a.t})
 let dir=Number(held('right'))-Number(held('left'))
 const speed=pace()
 const icy=p.ground&&course.ice?.some(([a,b])=>p.x>=a&&p.x<=b)
 p.vx=dir?Math.min(speed,Math.max(-speed,p.vx+dir*(icy?.19:.37))):p.vx*(icy?.956:.72)
 if(dir)p.left=dir<0
 let old=p.y
 p.safe--
 if(p.water){
   swim()
 }else if(p.flying){
   if(soar())return
 }else{
 if(p.ground)coyote=difficulty===3?1:6
 if(buffer>0&&coyote>0){p.vy=-6.55;p.ground=false;coyote=buffer=0;tone(62);tone(74,.11,.06)}
 buffer--;coyote--
 p.x=Math.min(course.length-22,Math.max(10,p.x+p.vx))
 p.vy=Math.min(7,p.vy+(!held('jump')&&p.vy< -3?.62:.31))
 if(p.jet){
   p.vy=held('down')?3:held('jump')||p.fuel>76?-3:0
   if(--p.fuel<=0||p.x>=course.chief||p.x>=course.launch||p.x>=course.dive)p.jet=false
 }else if(course.wind&&!(tower&&p.x>=tower.start&&p.x<tower.end))glide()
 p.y+=p.vy
 if(tower)towerPhysics(old)
 const ceiling=tower?tower.top-90:76
 if((course.wind||p.jet)&&p.y<ceiling){p.y=ceiling;p.vy=0}
 p.ground=false
 if(old>226){
   const hole=gaps.find(([l,r])=>p.x>=l&&p.x<=r)
   if(!hole)return loseLife()
   p.x=Math.max(hole[0]+6,Math.min(hole[1]-6,p.x))
   if(p.y>293)return loseLife()
 }
 if(p.vy>=0)for(let [x,y,w] of [...shelves,...floors])if(old<=y&&p.y>=y&&p.x>x-6&&p.x<x+w+6){p.y=y;p.vy=0;p.ground=true}
 for(let a of carts)if(old<=196&&p.y>=196&&p.x>a.x-6&&p.x<a.x+58){
   if(old<196)tune(52,59)
   p.y=196;p.vy=0;p.ground=true
 }
 for(let x of course.springs||[])if(Math.abs(p.x-x)<18&&(old<=205||old===226)&&p.y>=205){
   p.y=205;p.vy=-8.7;p.ground=false;coyote=0;tune(57,69,81)
 }
 for(let a of jets)if(a.height>10&&p.y>220-a.height&&Math.abs(p.x-a.x)<10&&!p.star&&p.safe<=0){
   p.vy=-4.7;p.vx*=.22;p.safe=32;p.ground=false;coyote=0;tone(85,.18,0,'sine')
 }
 if(p.x>=course.launch){
   p.flying=true;p.ground=false;p.vy=0;p.y=Math.min(215,p.y)
   say('UP / DOWN TO FLY');tune(69,76,81,88)
 }
 if(p.x>=course.dive){
   p.water=true;p.ground=false;p.vy=0;p.y=Math.min(219,p.y)
   say('UP / DOWN TO SWIM');tune(60,67,74,81)
 }
 }
 if(p.ground){p.jet=false;p.fuel=85}
 if(harborContact(old)||skyContact(old)||frontierContact())return
 for(let bot of [...robots,...fruit]){
   if(bot.dead)continue
   if(bot.sub){
     bot.x=bot.home+18*Math.cos(ticks*.027)
     bot.y=bot.base+bot.range*Math.sin(ticks*.027+bot.home)
   }else move(bot)
   const orange=fruit.includes(bot),top=bot.sub||bot.perch?bot.y:orange?206:209
   if((bot.sub||bot.perch)&&p.y>top+36)continue
   const stomp=old<=top+4&&p.vy>0
   if(Math.abs(bot.x-p.x)>(stomp?21:15)||p.y<top)continue
   if(stomp||p.star){
     bot.dead=true
     if(!orange)stomps++
     if(stomp){p.vy=p.water||p.flying?-2.7:-5.4;p.y=top;coyote=0;p.ground=false}
     burst(bot.x,top,orange?'#ff8c31':'#77f5ff');tune(48,69);continue
   }
   if(hitPlayer())return
 }
 for(let a of coins)if(!a.taken&&((p.magnet&&Math.hypot(a.x-p.x,a.y-p.y+11)<86)||(Math.abs(a.x-p.x)<13&&Math.abs(a.y-p.y+11)<16))){a.taken=true;score++;earn(a.bonus?5:1);burst(a.x,a.y);tone(84);tone(91,.1,.06)}
 for(let a of items)if(!a.taken&&Math.abs(p.x-a.x)<18&&Math.abs(p.y-12-a.y)<30)collect(a)
 for(let flag of flags)if(checkpoint<flag&&p.x>=flag-2){checkpoint=flag;saveFlag();say('CHECKPOINT!');tune(72,76,79)}
 // A dead zone keeps ordinary jumps steady. Look down on the descent.
 if(tower){
   const high=Math.max(0,Math.min(1,(145-p.y)/80))
   const across=Math.max(0,Math.min(1,(p.x-tower.mid+60)/120))
   const target=Math.min(0,p.y-123-high*(42-58*across))
   camY+=(target-camY)*.19
 }
 cam+=(Math.min(course.length-480,Math.max(0,p.x-163))-cam)*.14
 if(p.x>=course.length-63&&!chief?.hp&&(!(p.water||p.flying)||Math.abs(p.y-158)<35)){

   record();change('won');tune(60,64,67,72,76,79,84)
   if(current===3)for(let n of [50,57])tone(n,1.1,.75,'triangle',.1)
 }
}
function box(x,y,w,h,col,top,bottom){
 r(x+3,y,w-6,h,ink);r(x,y+3,w,h-6,ink)
 r(x+3,y+3,w-6,h-6,col);r(x+4,y+3,w-8,2,top);r(x+3,y+h-7,w-6,4,bottom)
}
function button(k,x,y,w,h,label='',green=false){
 buttons.push({k,x,y,w,h})
 let active=held(k)||hover===k
 box(x,y,w,h,green?(active?'#93f15a':'#62db4a'):(active?'#515791':'#292952'),green?'#c3ff77':'#7775a9',green?'#278543':'#191a39')
 if(label){
 let s=label.length*12+30>w?1:2
 txt(label,x+w/2+(green?9:0),y+Math.floor((h-7*s)/2)-1,s,green?ink:white)
 if(green){let a=x+14,b=y+Math.floor(h/2)-1;poly(ink,[a,b-6,a+8,b,a,b+6])}
 }
}
function controls(){
 button('sound',413,9,27,26)
 poly(cream,[419,19,422,19,427,15,427,28,422,24,419,24])
 if(muted){line(430,19,434,24,cream);line(430,24,434,19,cream)}
 else{r(429,19,2,5,cream);r(432,17,1,9,cream);r(433,19,1,5,cream)}
 if(state==='play'){button('pause',444,9,27,26);r(452,16,4,11,cream);r(459,16,4,11,cream)}
 else button('help',444,9,27,26,'?')
}
function level(){
 if(trip)return drawTrip()
 const usePad=touch&&!externalPad
 c.save();if(usePad)c.translate(0,-31)
 // Keep Chico between the two thumb zones, including at spawn and the finish.
 const viewX=usePad?Math.round(Math.max(p.x-315,Math.min(p.x-160,cam))):Math.round(cam)
 const backgroundX=Math.max(0,viewX)
 if(current>=10){
   c.save()
   const drift=Math.round(-camY*.16)
   if(drift)r(0,0,480,drift,'hsl('+course.hue+' 59% 13%)')
   c.translate(0,drift);frontier(course,backgroundX,time);c.restore()
 }
 else if(current>=7)skyline(current,backgroundX,time)
 else if(current>=4){
   if(!course.dive||backgroundX<course.dive)harborSky(current,backgroundX,time)
   if(course.dive)seabed(backgroundX,time,course.dive-backgroundX)
 }else if(current)outdoors(current,backgroundX,time);else room(backgroundX)
 c.save();c.translate(-viewX,-Math.round(camY))
 if(usePad){
   for(const x of [-180,course.length]){
     r(x,226,180,44,ink)
     r(x,228,180,4,'#69547a')
     for(let j=0;j<180;j+=18)r(x+j,234,16,26,'#352947')
   }
 }
 if(tower)drawTower()
 for(let s of shelves)ledge(current===4?0:current>=5?1:current,...s)
 if(current>=10){skyFloor();harborProps();frontierProps()}
 else if(current>=7)skyFloor()
 else if(current>=4){harborFloor();harborProps()}
 else pavement(current,course.length,...gaps[0])
 drawProps()
 sprintSign()
 if(house&&!vaultUsed)redHouse(house)
 for(let flag of flags){
   r(flag-3,166,3,60,ink);r(flag,168,30,18,checkpoint>=flag?'#49ce7c':'#e1474b');txt(String(current+1),flag+15,current>=99?173:171,current>=99?1:2)
 }
 let bob=Math.round(Math.sin(time*4)*2)
 for(let a of coins)if(!a.taken&&a.x>viewX-6&&a.x<viewX+486){biscuit(a.x,a.y+bob);if(a.bonus)sparkle(a.x+5,a.y+bob-5,3,white)}
 for(let a of items)if(!a.taken)pickup(a,bob)
 for(let a of robots)if(!a.dead&&a.x>viewX-12&&a.x<viewX+492)sprite(bot,palette,Math.round(a.x)-10,Math.round(a.y??209))
 let end=course.length-48
 let goal=course.dive||course.launch?146:199
 bone(end,goal+bob);sparkle(end-19,goal-16-bob);sparkle(end+18,goal+14+bob)
 if(p.flying||p.gliding)wing()
 if(p.star){
   oval(p.x,p.y-12,19,19,'#ffcd4544')
   for(let i=0;i<5;i++)sparkle(p.x+17*Math.cos(time*6+i*1.26),p.y-12+17*Math.sin(time*6+i*1.26),3,gold)
 }
 if(p.water){
   oval(p.x,p.y-15,14,13,'#b7faff60');r(p.x-8,p.y-25,6,2,white)
   r(p.x+(p.left?7:-12),p.y-9,6,9,'#f7ac22')
 }
 if(p.shield){oval(p.x,p.y-12,17,17,'#56edff60');sparkle(p.x-12,p.y-23)}
 if(p.safe>0&&p.x>=160&&Math.floor(p.safe/5)%2)c.globalAlpha=.55
 if(!p.water&&Math.abs(p.vx)>2.56){
   let back=-Math.sign(p.vx)
   for(let i=0;i<3;i++)r(p.x+back*(16+((Math.floor(time*45)+i*7)%13))-3,p.y-5-i*5,7,1,cream)
 }
 drawPup()
 c.globalAlpha=1
 for(let a of particles)r(a.x,a.y,3,3,a.col)
 c.restore();c.restore()
 if(usePad)r(0,239,480,31,ink)
 box(8,9,114,26,'#272544','#625884','#19182f')
 sprite(['.rr.rr.','rrrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],palette,19,19)
 txt(String(lives),40,14,2);biscuit(68,21);txt(String(score).padStart(2,'0'),95,14,2)
 c.save()
 if(usePad)c.translate(0,226)
 if(p.speed||p.star||p.magnet){
   if(usePad)c.translate(-115,-24)
   else c.translate(-34,28)
   box(314,10,94,24,ink,'#625884','#19182f')
   txt((p.star?'INVINCIBLE ':p.magnet?'MAGNET ':'SPEED ')+Math.ceil((p.star||p.magnet||p.speed)/60)+'S',361,18,1,p.star?gold:'#68faff')
   if(usePad)c.translate(115,24)
   else c.translate(34,-28)
 }
 if(!timer){
   box(162,10,156,23,'#272544','#625884','#19182f')
   txt((current+1)+' / '+course.name,240,17)
   r(166,29,Math.round(148*p.x/(course.length-63)),2,gold)
 }
 if(timer){box(173,11,134,22,'#272544','#625884','#19182f');txt(notice,240,18,1,gold)}
 c.restore()
 if(state==='play'){
   controls()
   const action=ability()
   if(action)button('ability',324,9,83,26,(touch?'':'X ')+action+(p.jet?' '+p.fuel:''))
 }
}
sky();roof();detective()
logo('CHICO',142,36,8,8)
r(21,113,25,2,gold);r(238,113,25,2,gold)
txt('AND THE MISSING',142,108,2,ink);txt('AND THE MISSING',142,106,2,white)
logo('MOONBONE',142,132,5,5)
const titleArt=document.createElement('canvas')
titleArt.width=480;titleArt.height=270;titleArt.getContext('2d').drawImage(canvas,0,0)
function title(){
 c.drawImage(titleArt,0,0)
 for(let [x,y] of [[21,62],[260,105],[278,48],[450,127],[309,20]])sparkle(x,y,Math.round(2+Math.sin(time*3+x)))
 button('start',57,184,170,34,'CASE MAP',true)
 button('slots',10,8,70,25,'SLOT '+(slot+1))
 button('shop',164,8,81,25,touch?'SHOP':'T SHOP')
 button('modes',82,8,79,25,modes[difficulty])
 controls()
 const run=storedFlag()
 if(run){button('resume',111,234,258,30,(touch?'':'C - ')+'RESUME '+(run.index+1)+' / '+modes[run.mode],true);return}
 txt(touch?'TAP CASE MAP TO PLAY  /  LANDSCAPE RECOMMENDED':'ARROWS MOVE   /   SHIFT SPRINTS   /   SPACE JUMPS   /   ENTER STARTS',240,246,1,cream)
}
function panel(title,lines,action){
 r(0,0,480,270,'#08091db8');buttons=[]
 box(65,37,350,196,'#242248','#9383be','#181632')
 txt(title,240,60,2,gold)
 lines.forEach((s,i)=>txt(s,240,91+16*i,1,white))
 button(state==='help'?'back':'start',151,178,178,35,action,true)
 if(['paused','intro','won','over'].includes(state))button('map',366,44,42,24,'MAP')
 if(touch&&['help','paused'].includes(state))button('swap',162,218,156,29,mirror?'JUMP ON LEFT':'JUMP ON RIGHT')
 if(state==='won')button('replay',72,44,52,24,'REPLAY')
}
function caseMap(){
 sky();r(0,0,480,270,'#140e3577')
 button('home',5,7,46,28,'HOME')
 button('slots',53,7,57,28,'SLOT '+(slot+1))
 button('shop',351,7,44,28,'SHOP')
 button('modes',397,7,78,28,modes[difficulty])
 buttons.push({k:'library',x:116,y:2,w:235,h:38})
 txt(volumes[chapter()],233,7,2,gold)
 txt('BOOKS +   '+chapterCount()+'/10 BONES   '+total()+'/200 TOTAL',233,28,1,white)
 for(let i=chapter()*10;i<chapter()*10+10;i++){
   let x=6+i%5*94,y=i%10<5?44:141
   let active=i===current||hover==='pick'+i
   buttons.push({k:'pick'+i,x,y,w:92,h:93})
   box(x,y,92,93,active?'#493154':'#262247',active?gold:'#8782b4','#18152f')
   if(active)r(x+4,y+86,84,3,gold)
   c.save();c.beginPath();c.rect(x+6,y+7,80,35);c.clip()
   c.translate(x+6,y+7);c.scale(.33,.33);c.translate(-20,-83)
   if(i>=30)previewCourse(cases[i],i)
   else if(i>=10)frontier(cases[i],0,time)
   else if(i>=7)skyline(i,0,time)
   else if(i===6)seabed(0,time,0)
   else if(i>=4)harborSky(i,0,time)
   else if(i)outdoors(i,0,time);else room(0)
   c.restore()
   box(x+6,y+7,30,19,ink,'#625884','#19182f')
   txt(String(i+1).padStart(2,'0'),x+21,y+13,1,gold)
   if(progress[i]?.won){
     c.save();c.translate(x+70,y+17);c.scale(.63,.63);bone(0,0);c.restore()
   }
   const lines=cases[i].name.length>14?cases[i].name.split(' '):[cases[i].name]
   for(let j=0;j<lines.length;j++)txt(lines[j],x+46,y+(lines.length>1?45:50)+j*9,1,active?gold:white)
   txt(progress[i]?.won?'BEST '+progress[i].best:cases[i].tower?'TOWER':'PLAY',x+46,y+64,1,'#95fbb4')
   txt(progress[i]?.clue?'CLUE FOUND':'CLUE ?',x+46,y+75,1,progress[i]?.clue?gold:'#bcb7db')
 }
 button('prev',7,237,97,30,'- PREV')
 button('next',376,237,97,30,'NEXT +')
 const run=storedFlag()
 if(run){
   button('resume',113,237,254,30,(touch?'':'C - ')+'RESUME '+(run.index+1)+' / '+modes[run.mode],true)
   return
 }
 txt('BOOK '+(chapter()+1)+' OF '+volumes.length+'   B FOR BOOKS',240,239,1,gold)
 txt(!canSave?'STORAGE UNAVAILABLE':touch?'TAP A CASE TO PLAY':'S SAVES   D DIFFICULTY   ENTER PLAY',240,254,1,cream)
}
function draw(){
 buttons=[]
 if(state==='shop')return shop()
 if(state==='library')return library()
 if(state==='map')return caseMap()
 if(['slots','modes','erase'].includes(state))return profileScreen()
 if(state==='ending')return chapter()?sequelEnding():ending()
 if(['title','intro','help'].includes(state))title();else level()
 let name=String(current+1).padStart(2,'0')+' / '+cases[current].name
 switch(state){
 case 'intro':panel(name,difficulty===3?[...cases[current].intro.slice(0,4),'RED SIGN - SPRINT! JUMP AT THE EDGE.']:cases[current].intro,"LET'S GO");break
 case 'help':panel('DETECTIVE GUIDE',[touch?'TAP LEFT OR RIGHT TO RUN. HOLD UP TO JUMP.':'LEFT AND RIGHT RUN. UP OR SPACE JUMPS.','HOLD FOR A HIGH JUMP. DOWN DROPS OFF PLATFORMS.','DOWN AT RED DOGHOUSES FOR COINS. SHOP IN MAP.',touch?'TAP RUN TO TOGGLE SPRINT. JUMP THE GAP!':'HOLD SHIFT TO SPRINT. JUMP THE GAP!',touch?'TAP PAUSE TO TAKE A BREAK.':'ESC PAUSES. M TURNS SOUND ON OR OFF.'],'BACK');break
 case 'paused':panel('CASE PAUSED',[name,progress[current]?.clue?course.clue:'FIND THE GOLD MAGNIFIER FOR A CLUE.',p.water||p.flying?'HOLD UP TO RISE OR DOWN TO DIVE.':touch?'TAP RUN TO TOGGLE SPRINT.':'HOLD SHIFT TO SPRINT.','',checkpoint?'RESUME FROM YOUR SAVED FLAG ON THE MAP.':'REACH A FLAG TO SAVE THIS RUN.'],'RESUME');break
 case 'over':panel('TRY AGAIN!',['THE CATCHERS GOT YOU THIS TIME.','','HOLD JUMP TO REACH THE HIGH PLATFORMS.','FOLLOW THE BISCUITS OVER THE GAP!'],'RETRY');break
 case 'won':panel('MOONBONE FOUND!',[chapterCount()+' OF 10 BONES IN THIS BOOK','BISCUITS '+score+'/'+coins.length+'    ROBOTS '+stomps+'/'+robots.length,progress[current]?.clue?'CLUE - '+course.clue:'OPTIONAL CLUE STILL HIDDEN',course.exit,chapterCount()===10?'ALL TEN BONES FOUND!':current%10===9?'FIND THE OTHER BONES IN THIS BOOK.':''],chapterCount()===10?['FIX CLOCK','STOP TRAIN','LIGHT UP',...books.map(b=>b[2])][chapter()]:current%10===9?'CASE MAP':'NEXT CASE');break
 }
}
let last=0,acc=0
function frame(now){
 time=now/1000;acc+=Math.min(80,now-last);last=now
 while(acc>=1000/60){if(state==='play')step();acc-=1000/60}
 draw();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
