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
// The second hundred. Each district has a route motif, two excursions
// beyond the ground course and its own ten-step trail of evidence.
const districts=[
 ['CLOCKWORK BAY','THE TIDE CLOCK IS RUNNING BACKWARDS!','SET TIME','THE FISHING BOATS CAN COME HOME AT LAST.', 'AJMOCNEHB',
 'Quay Steps|Dial Tower|Brass Pier|Bell Dive|Cog Loft|Tick Alley|Pendulum|Kite Ferry|High Chimes|Time Keeper',
 'a bent hand|a salt stain|a brass pin|a wet cog|a bell rope|a spring|a kite tail|a clock key|a gold dial|the minute hand'],
 ['JELLY JUNGLE','WHO TRAPPED THE TREE PUPS IN JELLY?','FREE PUPS','THE PUPS SWING HOME ON LICORICE VINES.', 'PCFMJHBNA',
 'Berry Trail|Vine Climb|Jam Rapids|Mango Falls|Lime Canopy|Gumdrop|Cocoa Crag|Parrot Peak|Hive Rise|Jam Maker',
 'a red seed|a vine knot|a jar lid|a lime leaf|a wrapper|a cocoa bean|a feather|a honeycomb|a sticky paw|a giant spoon'],
 ['LANTERN LAKE','THE FESTIVAL LANTERNS HAVE DRIFTED AWAY.','RELIGHT','A THOUSAND LITTLE LIGHTS FLOAT ON THE LAKE.', 'NKJAHMPOF',
 'Paper Dock|Lamp Spire|Glow Garden|Carp Canal|Bamboo Rise|Firefly Row|Tea Terrace|Silk Sail|Moon Arch|Wick Warden',
 'a red wick|a glass bead|a fish scale|a reed|a tiny light|a tea cup|a silk bow|a white petal|a matchbox|a lost flame'],
 ['FROST PEAKS','A SNOW MACHINE HAS BURIED THE SKI LODGE.','MELT SNOW','HOT COCOA IS READY FOR THE RESCUE TEAM.', 'DJMQACFKE',
 'Sled Run|Ice Falls|Frost Bridge|Seal Pool|Snow Stack|Yeti Track|Chair Lift|Snow Kite|Peak Pass|Blizzard Bot',
 'a sled bell|an icicle|a flipper|a snow cap|a big print|a ski pass|a blue kite|a ski pole|a cold wire|a warm plug'],
 ['DINO DIG','THE MUSEUM SKELETONS WALKED OUT LAST NIGHT.','REBUILD','THE DINOSAURS ARE BACK IN THE GREAT HALL.', 'QEBJHMOCA',
 'Dust Camp|Rib Ridge|Claw Road|Fossil Sea|Muddy Mesa|Amber Run|Tusk Trail|Wing Span|Skull Bluff|Rex Reactor',
 'a fossil|a claw|a shell|a mud print|a gold bug|a tooth|a wing tip|a tiny horn|a steel jaw|a magnet'],
 ['NEON ARCADE','THE ARCADE HAS SWALLOWED EVERY HIGH SCORE.','REBOOT','ALL THE PLAYERS GET THEIR TROPHIES BACK.', 'OIMENACJB',
 'Token Town|Pinball Peak|Prize Dash|Pixel Pool|Laser Loft|Tilt Street|Bonus Bank|Turbo Wings|Combo Climb|Game Master',
 'a token|a pinball|a ticket|a light pen|a joystick|a coin roll|a wing badge|a red button|a game chip|a trophy'],
 ['STORM POST','THE THUNDER CLOUDS STOLE THE MAILBAGS.','SEND MAIL','EVERY LETTER LANDS ON THE RIGHT DOORSTEP.', 'GFAHJNPMC',
 'Stamp Yard|Cloud Stairs|Drizzle Row|Flood Drain|Rain Gauge|Parcel Run|Storm Shaft|Cloud Mail|Wind Crown|Thunder Paw',
 'a stamp|a grey cloud|a wet note|a rain drop|a parcel|a torn bag|a postmark|a wind sock|a black bolt|a letter'],
 ['TOY FACTORY','A WINDUP ARMY HAS LOCKED THE TOYMAKERS IN.','WIND DOWN','THE TOYS AND THEIR MAKERS HAVE A PARADE.', 'AOMJCEBNI',
 'Toy Tracks|Block Fort|Tin Parade|Duck Pond|Doll House|Yo Yo Lane|Spring Box|Toy Plane|Jack Tower|Tin General',
 'a wood cube|a tin hat|a yellow bill|a doll shoe|a red string|a rusty coil|a propeller|a box key|a medal|a windup key'],
 ['CRYSTAL CAVES','A THIEF TOOK THE COLORS OUT OF THE CRYSTALS.','ADD COLOR','RAINBOWS SHINE ACROSS THE UNDERGROUND LAKE.', 'NKHQJMCDE',
 'Quartz Gate|Ruby Rise|Echo Road|Blue Grotto|Opal Spire|Gem Line|Jade Steps|Bat Flight|Prism Peak|Mirror Beast',
 'a ruby|an echo|a blue stone|a pale opal|a mine map|a green dot|a bat wing|a prism|a silver chip|a rainbow'],
 ['LUNAR CAPITAL','THE LAST TEN BONES POWER THE MOON ITSELF.','LIGHT MOON','CHICO HANGS THE MOON BACK IN THE NIGHT SKY.', 'GQIOJMCEN',
 'Star Street|Orbit Tower|Comet Run|Moon Pool|Solar Stack|Nova Rails|Rocket Rise|Milky Way|Lunar Crown|Eclipse King',
 'a star pin|a comet tail|a moon rock|a sun ray|a train pass|a fuel cell|a star chart|a crown|a dark lens|the moon key']
]
for(const [n,[title,start,action,ending,motif,names,trail]] of districts.entries()){
 const evidence=trail.split('|')
 const scenes=names.split('|').map((name,j)=>{
   const mode=({3:'swim',7:'fly',9:'boss'})[j]
   const rotated=motif.slice(j)+motif.slice(0,j)
   const route=j%2?[...rotated].reverse().join(''):rotated
   return [name,route.slice(0,mode==='fly'||mode==='swim'?3:8+(n+j)%2),evidence[j],mode]
 })
 books.push([title,start,action,'CASE CLOSED!',ending,scenes])
}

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
   if(book>=7&&[0,1,4,6,8,9].includes(j)){
     data.tower=1+(book+j)%4
     data.intro[4]='CLIMB TO THE BEACON. DESCEND THE OTHER SIDE.'
   }
   if(mode==='swim'){const [x,y]=data.reefs[9];data.loot.push([x,y,'bubble'])}
   data.hue=[266,201,248,173,354,234,216][book%7]+j*3+(book>=7?87:0)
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
// Repeat distant landmarks at the slow parallax speed.
function districtBackdrop(book,x,t,rand){
 const dusk='#332655',ice='#93daec'
 switch(book){
 case 7:{
   r(x,175,156,51,'#326284');r(x+16,90,61,136,dusk)
   poly('#a85455',[x+8,93,x+46,45,x+85,93])
   oval(x+46,121,26,26,'#bb7447');oval(x+46,121,22,22,'#f5cb82')
   line(x+46,121,x+34,119,dusk,3)
   line(x+46,121,x+46+18*Math.sin(t),121-18*Math.cos(t),dusk,3)
   for(let j=0;j<12;j++)r(x+rand()*156,178+rand()*43,16,2,ice)
   break
 }
 case 8:
   for(let k=0;k<3;k++){
     const a=x+52*k,y=60+rand()*66
     r(a,y,13,226-y,'#392643');oval(a,y,54,33,'#145758')
     oval(a+14,y-18,33,21,'#38936b')
     for(let j=0;j<3;j++){r(a-28+j*26,y,3,37+j*12,'#246654');oval(a-28+j*26,y+37+j*12,5,8,'#f57193')}
   }
   break
 case 9:
   r(x,148,156,78,'#2d5581')
   for(let j=0;j<3;j++){
     const a=x+26+j*52,y=72+Math.sin(t+j)*6+j*19
     r(a,0,2,y,dusk);oval(a,y,14,18,'#ff6a49');oval(a,y,7,17,'#ffbf68')
     r(a-8,y-18,16,4,dusk);r(a-8,y+15,16,4,dusk)
     for(let k=0;k<8;k++)r(a-8+Math.sin(t*3+k)*7,157+k*6,16,2,'#cc7781')
   }
   break
 case 10:
   poly('#455988',[x-61,226,x+72,52,x+192,226])
   poly(ice,[x+27,111,x+72,52,x+112,110,x+80,95,x+70,119,x+54,92])
   for(let j=0;j<34;j++)r(x+rand()*156,(t*21+rand()*226)%226,2,2,white)
   break
 case 11:
   oval(x+84,241,114,104,'#a45b53')
   for(let k=0;k<6;k++){
     const a=x+k*18,y=124-26*Math.sin(k*.61)
     oval(a,y,11,9,'#f0c290');r(a-3,y,7,59,'#e9b883')
   }
   oval(x+115,110,25,17,'#f2c090');oval(x+111,105,7,7,dusk)
   for(let k=0;k<4;k++)r(x+115+6*k,123,4,9,cream)
   break
 case 12:
   for(let j=0;j<3;j++){
     const a=x+j*52,y=89+Math.round(rand()*54),neon=['#e563ff','#6ad3fb','#ff717e'][j]
     r(a,y,49,226-y,dusk);r(a+4,y+4,41,9,neon)
     box(a+5,y+17,39,38,ink,neon,neon)
     sparkle(a+24,y+36,8+Math.round(Math.sin(t*3+j)*3),neon)
     r(a+6,y+62,38,6,neon)
   }
   break
 case 13:
   for(let j=0;j<4;j++)oval(x+45*j,77+rand()*30,39,31,'#545e97')
   poly('#f6d88d',[x+83,102,x+56,146,x+75,146,x+61,180,x+103,134,x+81,134])
   for(let j=0;j<24;j++)r(x+rand()*156,(t*98+rand()*226)%226,1,9,ice)
   break
 case 14:
   for(let j=0;j<4;j++)for(let k=0;k<1+(j%3);k++){
     const a=x+j*39,y=186-k*40,col=['#bb496d','#25819d','#b67a43'][(k+j)%3]
     box(a,y,38,39,col,cream,dusk)
     txt('PUP'[k],a+19,y+12,2,cream)
   }
   break
 case 15:
   for(let j=0;j<4;j++){
     const a=x+39*j,y=68+rand()*85
     poly('#755ad2',[a-26,226,a-20,y+26,a,y,a+22,y+28,a+17,226])
     poly('#58c0ca',[a-20,y+26,a,y,a+6,y+43,a,226])
     sparkle(a,y,3,ice)
   }
   break
 case 16:
   for(let j=0;j<3;j++){
     const a=x+52*j,y=105+rand()*58
     r(a+20,y-52,3,52,ice);sparkle(a+21,y-52,3,gold)
     oval(a+21,y,21,20,'#6595c6');r(a,y,43,226-y,dusk)
     for(let k=0;k<5;k++)r(a+6,y+6+k*14,31,4,k%2?ice:'#9474c1')
   }
 }
}

function panorama(data,offset,t){
 const n=data.book%7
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
   if(data.book>=7)districtBackdrop(data.book,x,t,rand)
   else if(n===0){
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
 const page=Math.floor(cursor/10)
 button('flip',361,7,109,30,page?'1-100':'101-200')
 for(let i=page*10;i<page*10+10;i++){
   const x=12+(i%5)*92,y=i%10<5?51:151,active=cursor===i||hover==='book'+i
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
 txt(total()===cases.length?'ALL 200 MOONBONES! MASTER DETECTIVE!':total()+' / 200 MOONBONES FOUND',240,229,1,'#8ef5bc')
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
