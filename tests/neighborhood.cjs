// Run with node tests/neighborhood.cjs. No browser or dependencies needed.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const source = ['cases.js','harbor.js','sky.js','adventures.js','campaign.js','profiles.js','difficulty.js','extras.js','game.js'].map(file => fs.readFileSync(file,'utf8')).join('\n')
const store = new Map()
function steerTower(target){
  keys.run='sprint'
  if(p.x>=tower.mid||p.y===tower.top){
    keys.r='right'
    keys.j=null
    if(p.ground&&p.y>tower.top&&p.y<226)input('down')
  }else{
    if(p.ground){
      const next=tower.up.find(a=>a.y<p.y)
      target=next.x
      if(Math.abs(p.x-target)<95&&(Math.abs(p.vx)<1||(target-p.x)*p.vx>0))input('jump')
    }
    keys.r=target===undefined||Math.abs(target-p.x)<10?null:target>p.x?'right':'left'
    keys.j='jump'
  }
  return target
}
function session(test) {
  const localStorage = {
    setItem(key,value) { store.set(key,value) },
    getItem(key) { return store.get(key) ?? null }
  }
  const context = {
    canvas:{}, navigator:{maxTouchPoints:1}, gold:'gold',ink:'ink',white:'white', assert, console, localStorage,
    sky(){}, roof(){}, detective(){}, logo(){}, txt(){}, r(){},
    document:{createElement:()=>({getContext:()=>({drawImage(){}})})},
    requestAnimationFrame(){}
  }
  vm.runInNewContext(source+'\n'+steerTower.toString()+'\n;('+test.toString()+')()',context)
}

session(function playtest(){
  input('start')
  assert.equal(state,'map')
  for (let i=0;i<cases.length;i++) {
    input('pick'+i)
    assert.equal(state,'intro')
    input('start')
    assert.equal(state,'play')
    if(i) assert(course.length>=cases[0].length*1.2)
    for(const [gapStart,gapEnd] of gaps)for(const speed of ['walk','sprint','touch','power']) {
      for(const jump of [false,true]) {
        reset()
        checkpoint=flags.filter(x=>x<gapStart).at(-1)
        spawn()
        keys.r='right'
        if(speed==='touch')input('run')
        if(speed==='sprint')keys.s='sprint'
        if(speed==='power')p.speed=360
        for(let tick=0;tick<150;tick++){
          if(p.x>gapEnd+18){keys.r=null;keys.j=null;keys.run=null}
          if(jump&&!keys.j&&p.x>=gapStart-14&&p.x<gapStart){input('jump');keys.j='jump'}
          step()
          if(lives<3||p.x>gapEnd&&p.ground)break
        }
        assert.equal(lives,jump?3:2,[i,gapStart,speed,jump,p.x,p.y].join(' '))
        assert(jump?p.x>gapEnd&&p.ground:p.x===checkpoint)
      }
    }
    for(const [index] of course.items){
      reset()
      const pickup=items[course.items.findIndex(([platform])=>platform===index)]
      p.x=pickup.x
      p.y=pickup.y+37
      step()
      assert(pickup.taken)
      if(pickup.kind==='life')assert.equal(lives,4)
      if(pickup.kind==='shield')assert(p.shield)
      if(pickup.kind==='star'||pickup.kind==='speed'){
        assert.equal(p[pickup.kind],360)
        for(let tick=0;tick<360;tick++)step()
        assert.equal(p[pickup.kind],0)
      }
    }
    for(const [x,y,kind] of course.loot||[]){
      reset()
      p.x=x;p.y=y+12
      p.water=!!course.dive;p.flying=!!course.launch
      step()
      assert(items.find(a=>a.x===x&&a.kind===kind).taken)
    }
    // Traverse the entire level from spawn with movement and jump inputs only.
    const newer={34:56,35:56,39:56,49:56,54:56,57:56,60:56,73:56,76:56,78:56,82:56,87:78,88:78,94:56,100:56,48:110,90:78,99:78,
      101:56,102:56,105:56,106:56,119:78,122:56,124:78,126:56,132:110,133:56,136:78,139:56,147:56,149:78,150:56,152:56,156:56,161:110,163:78,170:98,171:56,187:30,189:56,190:56,192:140,195:86,197:86,199:98}
    for(const distance of i<4?[45,80,100]:[({6:30,7:74,8:30,9:98,21:56,25:122,26:110,28:86})[i]||newer[i+1]||33]){
      reset()
      let target
      for(let tick=0;tick<6000&&state==='play';tick++){
        if(tower&&p.x>=tower.start&&p.x<tower.end){
          target=steerTower(target)
          step()
          continue
        }
        keys.r='right'
        if(i>=4)keys.run='sprint'
        if(p.flying){
          const gate=course.lanes.find(([x])=>x>=p.x-32)
          const target=gate?gate[1]:146
          keys.j=p.y-12>target+6?'jump':p.y-12<target-6?'down':null
          step()
          continue
        }
        if(chief?.hp&&p.x>=course.chief){
          keys.j='jump'
          keys.run=null
          const dx=chief.x-p.x
          keys.r=Math.abs(dx)<7?null:dx>0?'right':'left'
          if(p.ground&&Math.abs(dx)<83)input('jump')
          step()
          continue
        }
        if(p.water){
          const gate=course.reefs.find(([x])=>x>=p.x-26)
          const target=gate?gate[1]:146
          keys.j=p.y-12>target+4?'jump':p.y-12<target-4?'down':null
          step()
          continue
        }
        keys.j='jump'
        if(i>=10&&p.y<226&&gaps.some(([a])=>p.x>=a-70&&p.x<a-12))keys.j=null
        if(course.wind&&gaps.some(([,end])=>p.x>end&&p.x<end+78))keys.j=null
        const danger=[...robots,...fruit].some(a=>!a.dead&&a.x>p.x&&a.x-p.x<distance)
        if(p.ground&&p.y===226&&(danger||gaps.some(([x])=>p.x>=x-15&&p.x<x+5)))input('jump')
        step()
      }
      if(course.chief)assert.equal(chief.hp,0)
      assert.equal(checkpoint,flags.at(-1))
      assert.equal(state,'won')
      assert.equal(total(),i+1)
    }
    if(i%10===9){
      input('start')
      assert.equal(state,'ending')
      console.log(course.name,'and ending passed')
      input('start')
      assert.equal(state,'map')
      continue
    }
    input('replay')
    assert.equal(state,'play')
    input('pause')
    input('map')
    assert.equal(state,'map')
    console.log(course.name,'passed')
  }
})
session(function reload(){
  assert.equal(total(),200)
  for(let i=0;i<cases.length;i++){
    assert(progress[i].clue)
    assert(progress[i].best>0)
  }
  console.log('Saved cases, scores and clues passed')
})

session(function harborMechanics(){
  for(current=4;current<=5;current++){
    reset()
    const lift=lifts[0]
    p.x=lift.x
    p.y=lift.y
    p.ride=lift
    for(let i=0;i<20;i++){
      step()
      assert.equal(p.ride,lift)
      assert.equal(p.y,lift.y)
      assert(Math.abs(p.x-lift.x)<1)
    }
    input('down')
    step()
    assert.equal(p.ride,null)
    assert(p.y>lift.y)
  }
  current=6
  reset()
  checkpoint=1330
  spawn()
  assert(p.water)
  for(const x of [1330,...course.currents.map(([a,b])=>(a+b)/2)]){
    p.x=x;p.y=125
    keys.u='jump'
    swim()
    assert(p.y<125)
    const top=p.y
    keys={}
    swim()
    assert(p.y>top&&p.y<top+1)
    const idle=p.y-top
    keys.d='down'
    swim()
    assert(p.y>top+2*idle)
    keys={}
  }
  p.x=1380
  p.y=137
  step()
  assert(p.shield)
  p.safe=0
  hitPlayer()
  assert(!p.shield)
  assert.equal(lives,3)
  p.safe=0
  hitPlayer()
  assert.equal(lives,2)
  assert(p.water)
  assert.equal(p.x,checkpoint)
  p.x=1479
  p.y=210
  keys.r='right'
  for(let i=0;i<20;i++)step()
  assert(p.x<1485)
  keys.up='jump'
  for(let i=0;i<48;i++)step()
  assert(p.x>1510)
  console.log('Moving platforms, dive respawn, bubble shield and reef collisions passed')
})

store.clear()
session(function outOfOrder(){
  progress={}
  current=9
  reset()
  p.x=course.length-50
  step()
  assert.equal(state,'play')
  assert(p.x<course.length-63)
  chief.hp=0
  p.x=course.length-50
  step()
  assert.equal(state,'won')
  input('start')
  assert.equal(state,'map')
  assert.equal(total(),1)
  for(current=0;current<9;current++){
    reset()
    p.x=course.length-50
    if(course.dive||course.launch)p.y=158
    step()
    assert.equal(state,'won')
  }
  input('start')
  assert.equal(state,'ending')
  console.log('Boss gate and out-of-order ending passed')
})

store.clear()
store.set('chico.moonbones.v1',JSON.stringify({5:{won:true,clue:true,best:36}}))
session(function slotCheck(){
 assert.equal(total(),1)
 assert.equal(progress[5].best,36)
 input('slots');input('option1')
 assert.equal(total(),0)
 input('modes');input('option3')
 current=10;reset();record()
 input('pause');input('map');input('slots');input('option2')
 assert.equal(difficulty,1)
 assert.equal(total(),0)
 input('modes');input('option0')
 current=20;reset();record()
 input('pause');input('map');input('slots');input('option1')
 assert.equal(difficulty,3)
 assert.equal(progress[10].won,true)
 input('slots');input('erase');input('back')
 assert.equal(total(),1)
 input('erase');input('confirm')
 assert.equal(total(),0)
})
session(function verifySlots(){
 assert.equal(slot,1)
 assert.equal(total(),0)
 assert.equal(difficulty,3)
 selectSlot(2)
 assert.equal(difficulty,0)
 assert.equal(progress[20].won,true)
 selectSlot(0)
 assert.equal(progress[5].best,36)
 console.log('Existing save, three slots, settings, cancel and start over passed')
})
session(function difficultyCheck(){
 let sprintCount=0,regularCount=0
 for(current=0;current<cases.length;current++){
   let prev=0
   for(difficulty=0;difficulty<4;difficulty++){
     reset()
     const population=robots.length+fruit.length+threats.length
     assert(population>prev,'Population '+[current+1,difficulty,prev,population])
     prev=population
     if(difficulty===1)continue
     for(const [a,b] of gaps){
       const sprint=difficulty===3&&b-a>(course.wind?200:130)
       if(difficulty===3)sprint?sprintCount++:regularCount++
       const tries=difficulty===3?[[sprint,true,0],[sprint,false,13],...(sprint?[[false,false,0]]:[])]:[[false,true,6]]
       for(const [run,expected,early] of tries){
         reset()
         checkpoint=flags.filter(x=>x<a).at(-1)
         spawn()
         keys.r='right'
         if(run)keys.s='sprint'
         for(let tick=0;tick<160;tick++){
           if(!keys.j&&p.x>=a-early&&p.x<a+5){input('jump');keys.j='jump'}
           if(p.x>b+15){keys.r=null;keys.j=null}
           step()
           if(p.x>b&&p.ground||p.x===checkpoint||p.y>231)break
         }
         assert.equal(p.x>b&&p.ground,expected,[current+1,difficulty,a,b,run,early,p.x,p.y].join(' '))
       }
     }
   }
 }
 console.log('All gap checks passed. Extreme regular and sprint jumps:',regularCount,sprintCount)
})

store.clear()
session(function reachCheckpoint(){
 current=23;reset()
 score=7;coins[0].taken=true
 p.x=flags[0];step()
 assert.equal(storedFlag().index,23)
})
session(function restoreCheckpoint(){
 input('slots');input('option1')
 assert.equal(storedFlag(),null)
 input('slots');input('option0')
 input('resume')
 assert.equal(current,23)
 assert.equal(state,'play')
 assert.equal(p.x,flags[0])
 assert(coins[0].taken)
 assert(score>=7)
 input('pause');input('map');input('slots');input('erase');input('confirm')
 assert.equal(storedFlag(),null)
 console.log('Checkpoint resume and reset passed')
})

store.clear()
session(function shopAndSecrets(){
 assert.equal(cases.length,200)
 assert.equal(cases.filter(a=>a.tower).length,60)
 input('library');input('flip');input('book19')
 assert.equal(current,190)
 input('shop');input('buy0')
 assert.equal(wallet.coins,0)
 assert(!equipped('boots'))
 input('back')
 current=0;reset()
 p.x=house;input('down')
 assert(trip.vault)
 assert.equal(trip.loot.length,88)
 keys.r='right'
 for(let i=0;i<180&&trip;i++)step()
 assert(!trip&&p.x>house&&p.x<gaps[0][0])
 assert(wallet.coins>=36&&vaultUsed)
 p.x=house;input('down');assert(!trip)
 input('pause');input('map');input('shop')
 earn(1000-wallet.coins)
 for(let i=0;i<goods.length;i++)input('buy'+i)
 assert.equal(wallet.coins,10)
 input('buy0');assert(!equipped('boots'))
 input('buy0');assert(equipped('boots'))
 input('back')
 current=9;reset()
 assert.equal(lives,4)
 assert(p.big&&pace()>2.55)
 p.safe=0;hitPlayer();assert(!p.big&&lives===4)
 input('ability')
 for(let i=0;i<8;i++)step()
 assert(p.jet&&p.y<210)
 input('ability')
 for(let i=0;i<30;i++)step()
 assert(p.ground&&p.fuel===85)
 p.x=course.chief;input('ability')
 for(let i=0;i<105;i++)step()
 assert.equal(chief.hp,chief.max-2)
 assert(chief.called&&!ability())
 console.log('Vault, gear and swarm passed')
})
session(function walletRestore(){
 assert.equal(wallet.coins,10)
 assert(equipped('rocket'))
 selectSlot(1);assert.equal(wallet.coins,0);assert(!equipped('rocket'))
 selectSlot(0);clearSlot();assert.equal(wallet.coins,0);assert(!equipped('rocket'))
 let doors=0
 for(current=0;current<cases.length;current++){
   reset()
   if(house){
     doors++
     p.x=house;input('down')
     assert(trip.back>house&&trip.back<gaps.at(-1)[0])
     endTrip()
   }
   if(course.tower){
     p.x=tower.start-3;keys.r='right'
     for(let i=0;i<6;i++)step()
     assert(!trip&&p.x>=tower.start&&p.x<tower.start+20)
     resumeFlag()
     assert(!towerDone&&checkpoint===tower.start)
     p.x=tower.end;step();resumeFlag()
     assert(checkpoint===tower.end)
   }
 }
 console.log('Slot wallets, towers and',doors,'doghouse shortcuts passed')
})

session(function climbChecks(){
 let climbs=0
 for(current=100;current<200;current++)if(cases[current].tower){
   for(difficulty=0;difficulty<4;difficulty++){
     reset()
     checkpoint=tower.start;spawn()
     let target
     for(let i=0;i<950&&!towerDone;i++){
       const x=p.x
       target=steerTower(target)
       step()
       assert(!trip&&Math.abs(x-p.x)<5)
     }
     assert(towerDone&&camY<0,'Beacon '+[current+1,difficulty,p.x,p.y])
     climbs++
   }
 }
 console.log('All',climbs,'tower climbs passed')
})

session(function legacyTowerSave(){
 current=100;reset()
 checkpoint=tower.end;towerDone=true;saveFlag()
 const legacy=storedFlag()
 delete legacy.inline
 legacy.checkpoint=tower.start
 writeValue(slotKey(slot)+'.flag',legacy)
 resumeFlag()
 assert(towerDone&&p.x===tower.end)
 console.log('Legacy takeoff checkpoint restored beyond the climb')
})
