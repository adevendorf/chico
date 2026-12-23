// Run with node tests/neighborhood.cjs. No browser or dependencies needed.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const source = ['cases.js','harbor.js','sky.js','adventures.js','campaign.js','profiles.js','difficulty.js','game.js'].map(file => fs.readFileSync(file,'utf8')).join('\n')
const store = new Map()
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
  vm.runInNewContext(source+'\n;('+test.toString()+')()',context)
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
    const newer={34:56,35:56,39:56,49:56,54:56,57:56,60:56,73:56,76:56,78:56,82:56,87:78,88:78,94:56,100:56,48:110,90:78,99:78}
    for(const distance of i<4?[45,80,100]:[({6:30,7:74,8:30,9:98,21:56,25:122,26:110,28:86})[i]||newer[i+1]||33]){
      reset()
      for(let tick=0;tick<3000&&state==='play';tick++){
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
  assert.equal(total(),100)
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
