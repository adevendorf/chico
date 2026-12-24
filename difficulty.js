// Shift whole landing zones with their actors, keeping takeoff runways intact.
const tuned=new WeakMap()
function tuneCourse(base,mode){
 if(!tuned.has(base))tuned.set(base,[])
 return tuned.get(base)[mode]??=buildCourse(base,mode)
}
function shiftActors(c,shift){
 for(const k of ['length','launch','dive','chief'])if(c[k])c[k]=shift(c[k])
 for(const k of ['springs','jets','trail','wind','rotors','gears','bats','pulse'])if(c[k])c[k]=c[k].map(shift)
 for(const k of ['tricks','sentries','platforms','lifts','swimmers','gulls','puffers','loot','reefs','lanes','fruit','carts','ice','currents','patrols']){
   for(const row of c[k]||[]){
     row[0]=shift(row[0])
     if(['fruit','carts','ice','currents','patrols'].includes(k))row[1]=shift(row[1])
     if(k==='patrols')row[2]=shift(row[2])
   }
 }
}
// Insert the climb after tuning so gap widths and patrol clearances are
// unchanged. Keep both a foothill checkpoint and the original takeoff flag.
function buildCourse(base,mode){
 const courseData=tuneGaps(base,mode)
 if(!base.tower)return courseData
 const c=JSON.parse(JSON.stringify(courseData))
 const start=c.climbStart=c.flags[c.tower]
 const shift=x=>x>=start?x+624:x
 c.flags=c.flags.map(shift)
 c.flags.splice(c.tower,0,start)
 c.gaps=c.gaps.map(([a,b])=>[shift(a),shift(b)])
 shiftActors(c,shift)
 return c
}
function tuneGaps(base,mode){
 if(mode===1)return base
 const c=JSON.parse(JSON.stringify(base))
 const original=base.gaps||[base.gap]
 const sprint=i=>mode===3&&i%3===1
 const widths=original.map(([a,b],i)=>mode===0?Math.round((b-a)*.58):mode===2?98+i%4: base.wind?(sprint(i)?269:179):(sprint(i)?165:111))
 function shift(x){
   let out=x
   original.forEach(([a,b],i)=>{if(x>=b)out+=widths[i]-(b-a)})
   return out
 }
 c.gaps=original.map(([a],i)=>[shift(a),shift(a)+widths[i]])
 c.flags=(base.flags||[base.flag]).map(shift)
 shiftActors(c,shift)
 if(mode===0){
   for(let k of ['patrols','fruit','gulls','swimmers','puffers','bats','pulse','gears','rotors'])if(c[k])c[k]=c[k].filter((_,i)=>i%2===0)
   for(const gate of c.reefs||[])gate[2]+=8
   return c
 }
 const end=(c.dive||c.launch||c.chief||c.length)-70
 const extra=Math.ceil(c.patrols.length*(mode===3?.95:.32))
 const clearance=mode===3?66:90
 // Use the widest free spaces first. Leave all flag and pit approaches open.
 for(let i=0;i<extra;i++){
   let best=0,distance=clearance
   for(let x=145;x<end;x+=8){
     if(c.gaps.some(([a,b])=>x>a-92&&x<b+94)||c.flags.some(f=>Math.abs(f-x)<56))continue
     const d=Math.min(...c.patrols.map(([pos])=>Math.abs(pos-x)),...(c.fruit||[]).map(([a,b])=>Math.max(a-x,x-b)))
     if(d>distance){best=x;distance=d}
   }
   if(!best)break
   c.patrols.push([best,best-19,best+19])
 }
 // Add upper-route sentries where the floor has no safe patrol room.
 const shortage=base.patrols.length+extra-c.patrols.length
 const perches=c.platforms.filter((s,i)=>!c.items.some(([j])=>j===i))
 c.sentries=perches.filter((s,i)=>i%(mode===3?2:4)===0).slice(0,shortage+(mode===3?2:0))
 if(c.sentries.length<shortage)c.sentries=perches.slice(0,shortage)
 const gates=c.reefs||c.lanes
 if(gates)for(let i=1;i<gates.length;i+=mode===3?2:5){
   const x=(gates[i-1][0]+gates[i][0])/2
   if(!c.swimmers.some(([a])=>Math.abs(a-x)<45))c.swimmers.push([x,140,45])
 }
 return c
}
function sprintSign(){
 if(difficulty!==3)return
 for(let [a,b] of gaps){
   if(a<cam-5||a>cam+540)continue
   const sprint=b-a>(course.wind?200:130)
   r(a-46,171,3,55,ink)
   box(a-77,149,67,23,sprint?'#a42143':'#15456a',sprint?'#ff8673':'#63defa',ink)
   txt(sprint?'SPRINT':'JUMP',a-44,157,1,white)
   r(a-6,225,6,6,sprint?'#ff475c':'#56f7ff')
 }
}
