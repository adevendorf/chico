const modes=['EASY','NORMAL','HARD','EXTREME']
const modeInfo=[
 ['SHORTER GAPS AND FEWER CATCHERS.','FIVE LIVES. TAKE YOUR TIME.'],
 ['ORIGINAL JUMPS AND PATROLS.','THREE LIVES. FOLLOW THE BISCUITS.'],
 ['WIDER GAPS AND EXTRA PATROLS.','HOLD JUMP FOR THE FULL DISTANCE.'],
 ['DENSE PATROLS. JUMP AT THE VERY EDGE.','RED SPRINT SIGNS NEED RUN OR SHIFT.']
]
const volumes=['MISSING MOONBONE','STAR RAIL','AURORA RESCUE',...books.map(b=>b[0])]
const chapter=()=>Math.floor(current/10)
const chapterCount=()=>cases.slice(chapter()*10,chapter()*10+10).filter((_,i)=>progress[chapter()*10+i]?.won).length
const slotKey=i=>i===0?'chico.moonbones.v1':'chico.slot.'+(i+1)
const memory=[{},{},{}],settings=[1,1,1]
let slot=0,difficulty=1,cursor=0,canSave=true,progress={}
function readValue(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{canSave=false;return null}
}
function writeValue(key,data){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{canSave=false}
}
function readSlot(i){
 const data=readValue(slotKey(i))
 if(!data||typeof data!=='object'||!canSave)return memory[i]
 const rows={}
 for(let j=0;j<cases.length;j++){
   let a=data[j]
   if(a&&typeof a==='object')rows[j]={won:!!a.won,clue:!!a.clue,best:Math.max(0,Number(a.best)||0)}
 }
 return memory[i]=rows
}
function readMode(i){
 const level=readValue(slotKey(i)+'.mode')
 if(canSave&&Number.isInteger(level)&&modes[level])settings[i]=level
 return settings[i]
}
function setMode(level){
 difficulty=settings[slot]=level
 writeValue(slotKey(slot)+'.mode',level)
}
function selectSlot(i){
 slot=i
 loadWallet()
 progress=readSlot(i)
 difficulty=readMode(i)
 writeValue('chico.active',i)
 return Math.max(0,cases.findIndex((_,j)=>!progress[j]?.won))
}
function save(){
 // Merge only this case, so a different tab cannot restore an erased campaign.
 const updated=progress[current]
 const rows=readSlot(slot)
 const old=rows[current]
 rows[current]={won:!!(updated.won||old?.won),clue:!!(updated.clue||old?.clue),best:Math.max(updated.best||0,old?.best||0)}
 progress=memory[slot]=rows
 writeValue(slotKey(slot),progress)
}
function clearSlot(){
 wallet={coins:0};storeWallet()
 forgetFlag()
 progress=memory[slot]={}
 writeValue(slotKey(slot),progress)
 current=0
}
function profileInput(k){
 const start=k==='jump'||k==='start'
 if(state==='library'){
   if(k==='back'||k==='pause')change('map')
   else if(['flip','prev','next'].includes(k))cursor=(cursor+10)%volumes.length
   else if(k==='left'||k==='right')cursor=(cursor+(k==='left'?volumes.length-1:1))%volumes.length
   else if(k==='down'||k==='row')cursor=(cursor+(k==='row'?volumes.length-5:5))%volumes.length
   else if(start||k.startsWith('book')){
     const n=start?cursor:Number(k.slice(4))
     current=n*10
     for(let i=current;i<n*10+10;i++)if(!progress[i]?.won){current=i;break}
     change('map')
   }
   return true
 }
 if(state==='erase'){
   if(k==='confirm'){clearSlot();change('map');tune(60,64,67)}
   else if(k==='pause'||k==='back'||start)change('slots')
   return true
 }
 if(state==='slots'||state==='modes'){
   const slots=state==='slots',count=slots?3:4
   if(k==='pause'||k==='back')change('map')
   else if(k==='erase'&&slots)change('erase')
   else if(k==='left'||k==='row')cursor=(cursor+count-1)%count
   else if(k==='right'||k==='down')cursor=(cursor+1)%count
   else if(start||k.startsWith('option')){
     const i=start?cursor:Number(k.slice(6))
     if(slots)current=selectSlot(i)
     else setMode(i)
     change('map');tune(67,74)
   }
   return true
 }
 if(state!=='map'&&state!=='title')return false
 if(k==='library'){cursor=chapter();change('library');return true}
 if(k==='resume'){resumeFlag();return true}
 if(k==='slots'){cursor=slot;change('slots');return true}
 if(k==='modes'){cursor=difficulty;change('modes');return true}
 if(state==='map'&&['prev','next'].includes(k)){
   const first=(chapter()+(k==='next'?1:volumes.length-1))%volumes.length*10
   current=first
   for(let j=first;j<first+10;j++)if(!progress[j]?.won){current=j;break}
   tone(69);return true
 }
 return false
}
function profileScreen(){
 sky();r(0,0,480,270,'#080920bb')
 if(state==='erase'){
   box(53,44,374,182,'#34203f','#df7e82',ink)
   txt('START OVER?',240,67,2,gold)
   txt('ERASE ALL PROGRESS IN SLOT '+(slot+1)+'?',240,104)
   txt('ALL 100 CASES WILL RESET. THIS CANNOT BE UNDONE.',240,123)
   txt('YOUR OTHER TWO SLOTS WILL STAY SAFE.',240,141)
   button('back',77,166,144,36,'CANCEL',true)
   button('confirm',236,166,168,36,(touch?'':'Y - ')+'ERASE SLOT '+(slot+1))
   return
 }
 const slots=state==='slots'
 button('back',10,10,55,27,'BACK')
 txt(slots?'SAVE SLOTS':'DIFFICULTY',240,15,2,gold)
 txt(slots?'SELECT A SLOT TO PLAY':'SLOT '+(slot+1)+' / CHANGE ANY TIME ON THE MAP',240,39)
 for(let i=0;i<(slots?3:4);i++){
   const x=52,y=57+i*46
   const active=i===cursor||hover==='option'+i
   buttons.push({k:'option'+i,x,y,w:376,h:43})
   box(x,y,376,43,active?'#504269':'#232248',active?gold:'#827abd',ink)
   txt(slots?'SLOT '+(i+1):modes[i],x+61,y+14,2,active?gold:white)
   if(slots){
     const data=Object.values(readSlot(i))
     txt(data.filter(a=>a.won).length+'/200 BONES   '+data.filter(a=>a.clue).length+'/200 CLUES',x+239,y+10)
     txt(modes[readMode(i)]+(i===slot?'   /   ACTIVE':''),x+239,y+24,1,'#97fbb3')
   }else{
     txt(modeInfo[i][0],x+246,y+10)
     txt(modeInfo[i][1],x+246,y+24,1,'#97fbb3')
   }
 }
 if(slots)button('erase',118,201,244,32,(touch?'':'R - ')+'START OVER SLOT '+(slot+1))
 txt(!canSave?'SESSION ONLY / STORAGE UNAVAILABLE':slots?'START OVER ONLY AFFECTS THE ACTIVE SLOT':'ALL MODES SHARE THE SAME MOONBONES',240,248,1,cream)
}

// One resumable flag per slot. Starting a replay does not replace it until
// the player reaches another flag. Restore the course at its saved difficulty.
const checkpointMemory=[null,null,null]
function storedFlag(){
 const run=readValue(slotKey(slot)+'.flag')||(!canSave&&checkpointMemory[slot])
 if(!run||!cases[run.index]||!modes[run.mode]||!Array.isArray(run.biscuits)||!Array.isArray(run.pickups)||!Array.isArray(run.bots))return null
 return run
}
function forgetFlag(){
 checkpointMemory[slot]=null
 writeValue(slotKey(slot)+'.flag',null)
}
function saveFlag(){
 const run={inline:true,vaultUsed,towerDone,big:p.big,palsUsed:chief?.called,index:current,mode:difficulty,checkpoint,lives,score,stomps,found,ticks,
   biscuits:coins.map(a=>!!a.taken),pickups:items.map(a=>!!a.taken),
   bots:[...robots,...fruit].map(a=>!!a.dead),shield:p.shield,chiefHP:chief?.hp}
 checkpointMemory[slot]=run
 writeValue(slotKey(slot)+'.flag',run)
}
function resumeFlag(){
 const run=storedFlag()
 if(!run)return
 current=run.index
 setMode(run.mode)
 reset()
 // Old saves used the takeoff flag before the tower occupied real space.
 if(tower&&!run.inline&&run.checkpoint>=tower.start)run.checkpoint+=tower.end-tower.start
 if(!flags.includes(run.checkpoint))return forgetFlag()
 checkpoint=run.checkpoint
 spawn()
 ticks=run.ticks
 lives=run.lives;score=run.score;stomps=run.stomps;found=run.found
 p.shield=run.shield
 p.big=run.big??p.big;vaultUsed=!!run.vaultUsed;towerDone=!!run.towerDone
 if(chief)chief.called=!!run.palsUsed
 coins.forEach((a,i)=>a.taken=run.biscuits[i])
 items.forEach((a,i)=>a.taken=run.pickups[i])
 const savedBots=[...robots,...fruit]
 const original=tower&&!run.inline?savedBots.filter(a=>!a.perch||a.x<tower.start||a.x>tower.end):savedBots
 original.forEach((a,i)=>a.dead=run.bots[i])
 if(chief)chief.hp=run.chiefHP
 say('BACK AT THE FLAG!')
}
