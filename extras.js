// Equipment belongs to a save slot. Purchases survive replays and retries.
let wallet,shopBack,shopNote
const purses=[{coins:0},{coins:0},{coins:0}]
function loadWallet(){
 const saved=readValue(slotKey(slot)+'.shop')
 wallet=canSave&&Number.isSafeInteger(saved?.coins)?saved:purses[slot]
}
function storeWallet(){
 purses[slot]=wallet
 writeValue(slotKey(slot)+'.shop',wallet)
}
function earn(n=1){wallet.coins+=n;storeWallet()}
const goods=[
 ['boots',85,'PUPPY BOOTS','RUN AND SPRINT FASTER'],
 ['bone',135,'BIG BONE','GROW BIG AND BLOCK A HIT'],
 ['life',175,'EXTRA LIFE','START EACH CASE WITH +1 LIFE'],
 ['rocket',270,'ROCKET PACK','TAP JET OR X TO FLY. LAND TO REFILL'],
 ['pals',325,'PUPPY PALS','TAP PALS OR X TO HIT A BOSS TWICE']
]
function shopInput(k){
 if(k==='shop'&&['map','title'].includes(state)){
   shopBack=state;shopNote='';cursor=0;change('shop');return true
 }
 if(state!=='shop')return false
 if(k==='back'||k==='pause')change(shopBack)
 else if(['left','row','right','down'].includes(k)){
   cursor=(cursor+(['left','row'].includes(k)?4:1))%goods.length;shopNote=''
 }else if(k==='start'||k==='jump'||k.startsWith('buy')){
   if(k.startsWith('buy'))cursor=Number(k.slice(3))
   const [id,cost,name]=goods[cursor]
   if(wallet[id]){
     wallet[id]=wallet[id]===1?2:1
     shopNote=name+(wallet[id]===1?' ON':' OFF')
   }else if(wallet.coins<cost){
     shopNote='COLLECT '+(cost-wallet.coins)+' MORE COINS';return true
   }else{
     wallet.coins-=cost;wallet[id]=1;shopNote=name+' EQUIPPED!'
   }
   storeWallet();tone(84)
 }
 return true
}
function shop(){
 sky();r(0,0,480,270,'#0b0c29cc')
 button('back',9,8,61,28,'BACK')
 txt('PAW SHOP',220,10,2,gold)
 txt('SLOT '+(slot+1)+' / KEEP YOUR GEAR',220,29,1,cream)
 box(347,7,124,29,'#292044','#725b96',ink)
 biscuit(361,21);txt(wallet.coins+' COINS',417,18,1,gold)
 goods.forEach(([id,cost,name,hint],i)=>{
   const y=43+i*39,active=i===cursor||hover==='buy'+i
   box(18,y,444,36,active?'#483467':'#222344',active?gold:'#605384',ink)
   const x=45
   if(i===1){c.save();c.translate(x,y+18);c.scale(.8,.8);bone(0,0);c.restore()}
   else if(i===2)sprite(['.rr.rr.','rrrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],palette,x-4,y+15)
   else if(i===4)dog(x,y+29,false,1)
   else if(i===3){oval(x,y+16,7,11,'#6ee2ff');r(x-6,y+16,13,6,'#ee4646');sparkle(x,y+26,4,gold)}
   else for(let j of [-9,3]){r(x+j,y+10,8,12,'#fc693f');r(x+j,y+19,12,6,gold);r(x+j,y+24,12,2,white)}
   txt(name,189,y+6,1,active?gold:white);txt(hint,189,y+21,1,'#aae5ff')
   button('buy'+i,324,y+3,133,30,wallet[id]?(wallet[id]===1?'ON / REMOVE':'OFF / EQUIP'):'BUY '+cost,!wallet[id]&&wallet.coins>=cost)
 })
 txt(shopNote||'EACH BISCUIT EARNS 1 COIN   /   ALL UPGRADES ARE PERMANENT',240,248,1,gold)
}
function equipped(id){return wallet[id]===1}
function pace(){return p.speed?4.55:(autoRun||held('sprint')?3.85:2.55)*(equipped('boots')?1.15:1)}
function ability(){
 if(trip||p.flying||p.water)return
 if(chief?.hp&&p.x>=course.chief)return equipped('pals')&&!chief.called?'PALS':''
 return equipped('rocket')&&p.fuel>0?'JET':''
}
function activateGear(){
 const kind=ability()
 if(kind==='PALS'){
   chief.called=true;chief.swarm=105;say('GO PUPPY PALS!')
 }else if(kind==='JET'){
   p.jet=!p.jet
   if(p.jet){p.ground=false;p.vy=-3;buffer=coyote=0}
 }
}
function drawPup(){
 c.save();c.translate(Math.round(p.x),Math.round(p.y))
 if(p.big)c.scale(1.45,1.45)
 dog(0,0,p.left,p.water?Math.floor(time*9)%2:!p.ground||Math.abs(p.vx)>.4&&Math.floor(time*12)%2)
 if(p.jet){
   let x=p.left?7:-10
   r(x,-15,6,11,'#50cefb');r(x,-6,6,3,'#ea4c46');r(x+1,-3,4,6+ticks%6,gold)
 }
 c.restore()
}

let trip,vaultUsed,towerDone,house
function resetTrips(){
 trip=null;vaultUsed=towerDone=false
 house=current%3===0||current%10===1?(current<4?360:flags[0]-74):null
}
function atHouse(){return house&&!vaultUsed&&!trip&&Math.abs(p.x-house)<28&&p.y>=200&&p.y<=226}
function redHouse(x){
 r(x-25,190,50,36,ink);r(x-22,191,44,35,'#db303e')
 for(let j=-20;j<22;j+=7)r(x+j,199,2,27,'#af2039')
 poly(ink,[x-35,197,x,165,x+35,197])
 poly('#ff5041',[x-29,194,x,170,x+29,194])
 r(x-29,193,58,3,'#ff9864')
 oval(x,210,11,11,ink);r(x-11,210,23,16,ink)
 c.save();c.translate(x,186);c.scale(.56,.56);bone(0,0);c.restore()
 if(atHouse()){box(x-41,142,82,19,ink,gold,ink);txt('DOWN / ENTER',x,148,1,gold)}
}
// The tower is solid terrain in world coordinates. Its shelves, biscuits and
// guards participate in the same collisions and checkpoint data as the road.
let tower,camY=0
function buildTower(){
 tower=null
 if(!course.tower)return
 const start=course.climbStart,mid=start+256
 const count=7+current%5,dy=[40,46,51,56][difficulty],width=[112,89,73,56][difficulty]
 const top=226-count*dy
 tower={start,mid,top,end:flags[course.tower+1],up:[]}
 shelves=shelves.slice()
 for(let i=1;i<=count;i++){
   const y=226-i*dy
   const inset=current%3===0?Math.round(10*Math.sin(i*1.4)+10):0
   const x=start+(i===count?188:i%2?96+inset:184-inset)
   tower.up.push({x,y})
   shelves.push([x-Math.floor(width/2),y,width])
   coins.push({x,y:y-15})
   if(i===count)continue
   const right=mid+(i%2?96:174)
   shelves.push([right-49,y,98])
   coins.push({x:right,y:y-15,bonus:true})
   if(i%[8,4,3,2][difficulty]===0){
     robots.push({x:right,y:y-17,min:right-34,max:right+34,v:1+difficulty*.24,perch:true})
   }
 }
 shelves.push([mid-52,top,114])
}
function towerPhysics(old){
 const {mid,top}=tower
 if(Math.abs(p.x-mid)>47)return
 if(old>top){
   p.x=mid+(p.x<mid?-47:47)
   p.vx=0
 }else if(!towerDone&&p.x>=mid){
   towerDone=true;tone(84);burst(mid,top-36);say('BEACON LIT!')
 }
}
function drawTower(){
 const {mid,top}=tower
 if(mid<cam-80||mid>cam+560)return
 const accent=towerDone?'#87ffb5':'#80eaff'
 r(mid-37,top,74,226-top,ink)
 for(let y=top+10;y<226;y+=32){
   r(mid-33,y,66,Math.min(30,226-y),'hsl('+course.hue+' 42% 27%)')
   for(const side of [-1,1])r(mid+side*30-2,y,4,Math.min(26,226-y),'#ffffff35')
   if(y+22<226)poly(accent,[mid-10,y+20,mid,y+10,mid+10,y+20,mid+6,y+20,mid,y+15,mid-6,y+20])
 }
 r(mid-2,top-37,4,37,cream)
 oval(mid,top-39,12,12,ink);sparkle(mid,top-39,8,accent)
}

function enterVault(){
 const t=trip={vault:true,steps:[],loot:[],back:flags.length>1?flags[1]-20:flags[0]-14}
 vaultUsed=true
 for(let j=0;j<4;j++){
   let y=226-j*48
   if(j)for(let i=0;i<3;i++)t.steps.push([15+i*143+(j%2)*22,y,112])
   for(let i=0;i<22;i++)t.loot.push({x:32+i*18,y:y-15})
 }
 Object.assign(p,{x:60,y:226,vy:0,vx:0,ground:true,jet:false,ride:null,gliding:false})
 particles=[];buffer=0;timer=0
}
function endTrip(){
 const {back}=trip
 trip=null
 Object.assign(p,{x:back,y:226,vx:0,vy:0,ground:true,safe:100})
 cam=back-160;buffer=0
 camY=0;say('SECRET EXIT!')
}
function stepTrip(){
 const t=trip
 p.safe--
 const dir=Number(held('right'))-Number(held('left'))
 if(dir)p.left=dir<0
 if(p.ground)coyote=difficulty===3?1:6
 if(buffer>0&&coyote>0){p.vy=-6.55;buffer=coyote=0;tone(62)}
 coyote--;buffer--
 const old=p.y
 p.vx=dir*pace()
 p.x=Math.max(12,Math.min(468,p.x+p.vx))
 p.vy=Math.min(7,p.vy+(!held('jump')&&p.vy< -3?.62:.31))
 p.y+=p.vy;p.ground=false
 for(const [x,y,w] of [...t.steps,[0,226,480]]){
   if(p.vy>=0&&old<=y&&p.y>=y&&p.x>x-6&&p.x<x+w+6){p.ground=true;p.y=y;p.vy=0}
 }
 for(const a of t.loot)if(!a.taken&&Math.hypot(a.x-p.x,a.y-p.y+12)<(p.magnet?86:17)){
   a.taken=true;earn(2);tone(84)
 }
 if(p.y===226&&p.x>435)endTrip()
}
function drawTrip(){
 const t=trip,accent=gold
 r(0,0,480,270,'#381d44')
 // In landscape, pan the room between the two thumb zones.
 const pad=touch&&!externalPad
 const slide=pad?Math.round(Math.max(155-p.x,Math.min(325-p.x,0))):0
 c.save();c.translate(slide,pad?-28:0)
 for(let j=0;j<10;j++){
   for(let x=-40+(j%2)*39;x<480;x+=78){
     r(x,j*32,76,30,'#522852')
     r(x+3,j*32+2,70,2,'#ffffff10')
   }
   if(j%3===0)for(let x of [18,462]){oval(x,j*32,10,16,ink);sparkle(x,j*32,5,accent)}
 }
 for(const [x,y,w] of [...t.steps,[0,226,480]])box(Math.round(x),y,w,y===226?48:12,'#613855',accent,ink)
 const exit=451
 box(exit-22,182,44,44,ink,accent,ink);txt('EXIT',exit,193,1,accent)
 for(const a of t.loot)if(!a.taken){biscuit(a.x,a.y);r(a.x-1,a.y-2,2,5,cream)}
 drawPup();c.restore()
 box(8,9,112,26,'#242348','#645384',ink);biscuit(22,21);txt(wallet.coins+' / '+lives+' HP',73,18,1,gold)
 box(124,9,281,26,ink,accent,ink)
 txt('COIN VAULT   /   DOUBLE GOLD   /   EXIT RIGHT',264,18,1,accent)
 if(state==='play')controls()
}
