// Each book contains ten authored routes. The clue left at one scene leads
// to the next. A two-section launch or dive continues beyond the last gap.
const books=[
 ['BELLWOOD FAIR','THE FAIR HAS GONE QUIET. WHO TOOK THE MUSIC?','RING BELLS','THE SHOW GOES ON!','THE BELL TOWER PLAYS THE PUPS THEIR SONG.', [
  ['Ticket Booth','AMCOBJA','a torn ticket'],['Ribbon Road','MCBPQHA','a blue ribbon'],['Popcorn Pass','BCHMBPE','a popcorn bag'],['Duck Pond','HP','a brass duck','swim'],['Carousel','JOMENAC','a wooden pony'],['Big Top','MCGOBFC','a silk rope'],['Kite Race','FM','a music sheet','fly'],['Mirror Maze','IKQJPNB','a silver key'],['Drum Roll','PBAEMJCH','a drumstick'],['Last Encore','EMQPJLC','a golden bell','boss']]],
 ['CORAL CROWN','A TIDAL WAVE SWEPT AWAY THE CORAL CROWN.','CROWN QUEEN','THE QUEEN RETURNS','THE REEF IS SAFE FOR THE TURTLE HATCHLINGS.',[
  ['Shell Beach','HCBMFPJ','a pink shell'],['Sand Castle','BNJHEOA','a tiny crown'],['Tide Pools','HM','a pearl','swim'],['Parrot Point','FQGMCFA','a green feather'],['Salt Works','OJIHEAP','a salt crystal'],['Reef Drift','HQ','a shark tooth','swim'],['Palm Canopy','GCNQMFH','a coconut'],['Sunken Spire','KH','a gold chain','swim'],['Pearl Steps','HFNBGJMI','a royal seal'],['Crab Palace','OMLEHKQ','the crown clasp','boss']]],
 ['GHOST LIBRARY','THE LAST PAGE OF EVERY BOOK HAS VANISHED.','MEND BOOKS','HAPPY ENDINGS','CHICO PUTS THE LAST PAGES BACK IN ORDER.',[
  ['Dusty Hall','KJNAEMB','a bookmark'],['Ink River','BH','a wet page','swim'],['Bookmobile','ABOEKIN','a library card'],['Candle Court','NHJFKQE','a wax seal'],['Paper Plane','GN','a folded note','fly'],['Mouse Tracks','BMKOJPH','a cheese crumb'],['Silent Stacks','IKLNQJM','a tiny quill'],['Attic Bats','KN','a purple stamp','fly'],['Secret Shelf','JINAKLBO','a secret index'],['The Last Page','KQLIENJ','a lost chapter','boss']]],
 ['WILDFLOWER WAY','THE BEE MAIL HAS STOPPED. FIND THE QUEEN.','WAKE HIVE','SPECIAL DELIVERY','THE BEES CARRY SEEDS TO EVERY GARDEN.',[
  ['Petal Square','PCMGFBA','a tulip bulb'],['Honey Run','POACJMH','a honey jar'],['Moss Bridge','GHPKONC','a mossy stone'],['Lilypad Lake','CH','a lily seed','swim'],['Rose Maze','PQCMKIO','a rose hip'],['Orchid Lift','JMGPFNC','a yellow petal'],['Pollen Patrol','GP','a flight plan','fly'],['Thorn Alley','BIKPHJO','a torn glove'],['Garden Shed','APJBEQMC','a hive box'],['Queen Bee','PGOCNJM','a honeycomb','boss']]],
 ['VOLCANO VAULT','THE MOUNTAIN RUMBLES. FIND THE COOLING PUMPS.','COOL LAVA','VALLEY SAVED','STEAM FLOATS GENTLY OVER THE VALLEY AGAIN.',[
  ['Ash Landing','QGEHNBJ','a black pebble'],['Copper Cart','AJOEQPH','a copper pipe'],['Steam Shaft','HHMQIGF','a pressure dial'],['Magma Mine','KLIQJOE','a coal chip'],['Vent Flight','QG','a vent map','fly'],['Lava Ladder','JMQGONH','a bent rung'],['Hidden Spring','NH','a blue valve','swim'],['Basalt Road','DIQJBEL','a basalt tile'],['Pressure Lock','OIQHLEJM','a pump belt'],['Boiler Bot','QLEIONBH','a switch plate','boss']]],
 ['ORBIT EXPRESS','A STRAY SATELLITE IS SCRAMBLING THE STARS.','SET ORBIT','STARS ALIGNED','THE SPACE PUPS CAN NAVIGATE HOME AGAIN.',[
  ['Launch Bay','AOIMNEJ','a space patch'],['Moon Bounce','MCHMGFI','a moon rock'],['Star Sail','GM','a solar cell','fly'],['Rocket Shop','JEQOBAL','a spare nozzle'],['Ice Comet','DNGDFMI','a frozen spark'],['Meteor Belt','FG','a flight badge','fly'],['Lunar Lift','JEMIGPN','a broken cable'],['Dark Matter','KNQILDG','a gravity lens'],['Orbit Ring','GI','a star compass','fly'],['Signal Zero','NMLOJQPE','a radio chip','boss']]],
 ['MOONBONE LEGEND','ONE LAST CALL! EVERY RESCUE STATION IS DARK.','LIGHT CITY','MASTER DETECTIVE','EVERY STATION SHINES. THE WHOLE PACK IS HOME!',[
  ['Homecoming','AMPOKJCB','a porch key'],['River Flash','QH','a ferry pass','swim'],['Canyon Chase','GFBQMPI','a red bandana'],['Forest Echo','PCNKMGFO','a scout whistle'],['Ice Skyline','DG','a snowflake','fly'],['Gear Garden','ELIPQJMC','a winding key'],['Midnight Sea','HK','a rescue buoy','swim'],['Sky Summit','NG','a pilot pin','fly'],['Final Approach','QMDGJIPOE','a beacon prism'],['Century Tower','LJQIMKPEO','a gold paw badge','boss']]]
]
Object.assign(routes,{
 M:[[[105,184,76],[248,130,72],[386,111,68]],[159,384],'trampoline'],
 N:[[[118,179,71],[243,143,64],[364,103,77]],[166,418],'lantern'],
 O:[[[91,179,71],[245,147,88],[389,112,68]],[180,342,444],'belt'],
 P:[[[112,184,78],[227,136,68],[367,119,76]],[140,404],'bee'],
 Q:[[[117,178,75],[250,133,65],[385,163,74]],[201,416],'meteor']
})
Object.assign(tips,{
 trampoline:'BOUNCE ON GOLD DRUMS TO REACH THE HIGH PATH.',
 lantern:'WATCH FOR SWINGING LANTERNS.',
 belt:'CONVEYORS CHANGE YOUR SPEED. WATCH THE ARROWS.',
 bee:'DODGE THE BUZZING BEES.',
 meteor:'FLASHING TARGETS WARN OF FALLING ROCKS.'
})
for(let book=0;book<books.length;book++){
 const [,opening,,,,scenes]=books[book]
 for(let j=0;j<10;j++){
   const [name,route,clue,mode]=scenes[j]
   const index=chapters.length
   const next=scenes[j+1]?.[0]
   const start=j?'FOLLOW '+scenes[j-1][2].toUpperCase()+' TO '+name.toUpperCase()+'.':opening
   const exit=next?'THE TRAIL LEADS TO '+next.toUpperCase()+'!':'THE GUARD IS DOWN. RETURN THE TEN BONES!'
   chapters.push([name.toUpperCase(),10+book,route,clue.toUpperCase(),start,exit,mode])
   const data=adventure(index)
   data.book=book
   if(mode==='swim'){const [x,y]=data.reefs[9];data.loot.push([x,y,'bubble'])}
   data.hue=[266,201,248,173,354,234,216][book]+j*3
   // Alternate high and low detours without changing the launch or landing.
   data.platforms.forEach(([x,y,w],i)=>{
     if(i%3===1)data.platforms[i]=[x+(index*7+i*13)%17-8,y+(index+i)%9-4,w+((i+index)%3)*5]
   })
   cases.push(data)
 }
}
function campaignContact(){
 if(course.book===undefined)return false
 for(let [x,type] of course.tricks){
   if(Math.abs(x-p.x)>100)continue
   if(type==='trampoline'&&Math.abs(x-p.x)<20&&p.y>=211&&p.vy>=0){
     p.y=211;p.vy=-9.2;p.ground=false;coyote=0;tune(62,74,86)
   }
   if(type==='belt'&&p.ground&&p.y===226&&Math.abs(x-p.x)<82)p.x+=beltDirection(x)*.78
   const pos=obstacle(x,type)
   if(pos&&Math.hypot(pos[0]-p.x,pos[1]-p.y+12)<20&&hitPlayer())return true
 }
 return false
}
function beltDirection(x){return x%2?1:-1}
function obstacle(x,type){
 let phase=(ticks+x)%156
 if(type==='bee')return [x+Math.sin(phase*Math.PI/78)*56,160+Math.cos(phase*Math.PI/39)*49]
 if(type==='lantern')return [x+Math.sin(phase*Math.PI/78)*64,165+Math.cos(phase*Math.PI/39)*33]
 if(type==='meteor'&&phase>=90)return [x,(phase-90)*4]
}
function campaignProps(){
 if(course.book===undefined)return
 for(let [x,type] of course.tricks){
   if(x<cam-100||x>cam+580)continue
   if(type==='trampoline'){
     box(x-20,207,40,19,'#df4e35',gold,ink)
     for(let i=-12;i<=12;i+=12)line(x+i,211,x+i+5,220,gold,2)
   }
   if(type==='belt'){
     r(x-82,226,164,13,ink)
     const dir=beltDirection(x)
     for(let j=0;j<10;j++){
       const a=x-72+j*15+dir*(ticks%15)
       line(a,228,a+dir*5,232,'#8debe8',2);line(a,236,a+dir*5,232,'#8debe8',2)
     }
   }
   const pos=obstacle(x,type)
   if(type==='meteor'&&(ticks+x)%156>50){
     r(x-14,222,28,4,'#ff4852')
     if(!pos)txt('!',x,185,2,ticks%12<6?gold:white)
   }
   if(!pos)continue
   const [a,b]=pos
   if(type==='bee'){
     oval(a-5,b-8,5,6,white);oval(a+4,b-8,5,6,white)
     oval(a,b,12,8,ink);oval(a,b,10,6,gold)
     r(a-5,b-6,3,13,ink);r(a+1,b-6,3,13,ink);r(a+7,b-3,2,3,ink)
   }else if(type==='lantern'){
     line(x,0,a,b,ink,2);oval(a,b,11,14,ink);oval(a,b,9,11,'#fe5151');sparkle(a,b,5,gold)
   }else{
     poly('#ff8833',[a-9,b,a,b-28,a+10,b]);oval(a,b,10,10,ink);oval(a,b,8,8,'#bd4345');r(a-5,b-6,6,4,gold)
   }
 }
}
function panorama(data,offset,t){
 const n=data.book
 const accent=['#ffb54a','#72efe3','#ef908d','#f69db7','#ff9237','#8897f9','#fbc762'][n]
 const rand=random(100+n)
 for(let i=0;i<15;i++)r(0,i*18,480,18,'hsl('+(data.hue+i*(n===3?-4:3))+' 59% '+(13+i*3.4)+'%)')
 for(let j=0;j<60;j++)sparkle(rand()*480,rand()*160,j%8?0:1,'#ffe8cf')
 const moon=360-Math.round(offset*.024)
 oval(moon,86,42,42,'#ffe09728');oval(moon,86,31,31,n===5?accent:'#fff5bf')
 if(n===5)line(moon-52,107,moon+52,68,'#eed7f6',5)
 if(n===6){
   for(let j=0;j<3;j++)for(let k=0;k<20;k++){
     let x=j*155+50,y=60+j%2*45
     let rad=4+(t*26+12*j)%44,angle=k*.314
     sparkle(x+Math.cos(angle)*rad,y+Math.sin(angle)*rad,1,j%2?gold:'#ff8e8e')
   }
 }
 for(let i=-1;i<5;i++){
   const x=i*156-Math.round(offset*.29)%156
   if(n===0){
     line(x-40,219,x,112,ink,7);line(x+40,219,x,112,ink,7)
     for(let j=0;j<10;j++){
       let angle=t*.28+j*Math.PI/5
       let a=x+62*Math.cos(angle),b=115+62*Math.sin(angle)
       line(x,115,a,b,'#9d6590',2)
       line(a,b,x+62*Math.cos(angle+.628),115+62*Math.sin(angle+.628),'#fda878',2)
       r(a-7,b,15,12,ink);r(a-5,b+2,11,6,j%2?'#ef7876':'#ffe583')
     }
     oval(x,115,8,8,gold)
   }else if(n===1){
     r(x,157,157,80,'#24778e')
     for(let j=0;j<24;j++)r(x+rand()*151,163+rand()*59,9,2,accent)
     line(x+15,225,x+34,93,'#5a2d52',11)
     for(let j=-2;j<=2;j++){
       let u=x+34+22*j
       poly('#23655b',[x+34,93,u,66+Math.abs(j)*12,u+9,99+Math.abs(j)*10])
     }
     oval(x+30,95,8,7,'#6d3540')
   }else if(n===2){
     r(x,0,151,229,'#342040')
     for(let j=0;j<6;j++){
       for(let k=0;k<15;k++){
         let h=15+Math.round(rand()*16)
         r(x+3+k*10,36*j+32-h,8,h,['#89464f','#86517b','#32808c','#ae7847'][Math.floor(rand()*4)])
         r(x+3+k*10,36*j+36-h,8,2,'#ffce80')
       }
       r(x,36*j+32,152,5,'#642d47')
     }
     oval(x+65,113,19,35,'#f5dbad28')
     oval(x+65,110,10,13,'#ffd595');r(x+57,123,17,5,ink)
   }else if(n===3){
     oval(x,230,112,80,'#266c58')
     for(let k=0;k<3;k++){
       let a=x+50*k,y=100+k*27
       r(a,y,5,226-y,'#1e6246')
       for(let j=0;j<7;j++)oval(a+Math.cos(j*.898)*17,y+Math.sin(j*.898)*17,11,11,k%2?accent:'#ffc14a')
       oval(a,y,15,15,'#a74e42')
     }
   }else if(n===4){
     poly('#402445',[x-35,225,x+51,90,x+92,90,x+180,225])
     poly('#ff744e',[x+51,90,x+92,90,x+121,144,x+75,107,x+60,184,x+52,105,x+7,154])
     for(let j=0;j<12;j++)r(x+52+rand()*40,88-(t*26+j*7)%75,3,4,accent)
     r(x,205,157,21,'#ff6526')
   }else if(n===5){
     for(let k=0;k<3;k++){
       let a=x+k*57,y=140+30*Math.sin(i+k)
       oval(a,y,22,20,'#666092');oval(a-3,y-4,18,16,'#9386ab')
       oval(a-6,y-9,6,5,'#584e84');oval(a+6,y+3,4,4,'#584e84')
     }
   }else{
     for(let j=0;j<4;j++){
       let h=56+Math.floor(rand()*75),a=x+j*39
       r(a,226-h,37,h,'#332c55');r(a+9,212-h,18,14,'#332c55')
       for(let k=0;k<12;k++)r(a+6+(k%3)*10,236-h+Math.floor(k/3)*12,5,7,rand()>.5?accent:'#7065ab')
     }
   }
 }
 r(0,0,480,270,'#100a3666')
 if(data.dive)seabed(offset,t,data.dive-offset)
}
function library(){
 sky();r(0,0,480,270,'#10083299')
 button('back',9,8,60,29,'BACK')
 txt('CASE BOOKS',240,14,2,gold)
 for(let i=0;i<volumes.length;i++){
   const x=12+(i%5)*92,y=i<5?51:151,active=cursor===i||hover==='book'+i
   buttons.push({k:'book'+i,x,y,w:88,h:94})
   box(x,y,88,94,active?'#55456e':'#232443',active?gold:'#8588bb',ink)
   c.save();c.beginPath();c.rect(x+5,y+6,78,38);c.clip()
   c.translate(x+5,y+6);c.scale(.21,.21);c.translate(0,-32)
   if(i===0)room(0);else frontier(cases[i*10],0,time)
   c.restore()
   const parts=volumes[i].split(' ')
   parts.forEach((part,k)=>txt(part,x+44,y+49+k*10,1,active?gold:white))
   const count=cases.slice(i*10,i*10+10).filter((_,k)=>progress[i*10+k]?.won).length
   txt((i*10+1)+'-'+(i+1)*10,x+44,y+71,1,'#7de9ef')
   r(x+9,y+83,70,3,ink);r(x+9,y+83,count*7,3,gold)
 }
}
function campaignEnding(){
 const t=time-endingTime
 const [, , ,headline,story]=books[chapter()-3]
 panorama(cases[chapter()*10],0,t)
 for(let i=0;i<10;i++){
   c.save();c.translate(42+i*44,42+Math.sin(t*4+i)*6);c.scale(.82,.82);bone(0,0);c.restore()
 }
 for(let i=0;i<5;i++){
   let x=64+i*88
   c.save();c.translate(x,165-12*Math.abs(Math.sin(t*3+i)));c.scale(i===2?3:2,i===2?3:2)
   dog(0,0,i>2,Math.floor(t*5)%2);c.restore()
   sparkle(x-24,85+7*Math.cos(i+t),4,gold)
 }
 r(0,186,480,84,ink)
 txt(headline,240,195,2,gold)
 txt(story,240,215)
 txt(total()===cases.length?'ALL 100 MOONBONES! MASTER DETECTIVE!':total()+' / 100 MOONBONES FOUND',240,229,1,'#8ef5bc')
 button('map',182,241,116,26,'CASE MAP')
}

function previewCourse(data,index){
 if(data.dive){
   seabed(index*23,time,0)
   for(let j=0;j<3;j++)oval(75+j*56,135+Math.sin(j+index)*24,11,11,'#ff6078')
   return
 }
 panorama(data,index*87,time)
 if(data.launch){
   for(let j=0;j<3;j++){
     const x=67+j*66,y=132+Math.sin(j*2+index)*29
     oval(x,y,19,23,'#f64b69');oval(x,y,8,23,gold);r(x-8,y+24,16,9,ink)
   }
   return
 }
 if(data.chief){
   c.save();c.translate(104,91);c.scale(4,4)
   sprite(bot,palette,0,0);c.restore()
   return
 }
 const [x]=data.platforms[0]
 for(const [a,y,w] of data.platforms.slice(0,2)){
   ledge(data.book%3+1,a-x+19,y-13,w)
   for(let k=12;k<w;k+=23)biscuit(a-x+19+k,y-29)
 }
}
