// Route letters are hand-arranged challenges. Each has a low path and an
// optional high path. A flag and a running jump separate the sections.
const routes={
 // [platform offsets, patrol centers, special feature]
 A:[[[92,182,83],[230,144,71],[362,106,90]],[173,405],'cart'],
 B:[[[98,174,65],[208,125,84],[380,162,72]],[134,438],'barrel'],
 C:[[[115,187,75],[262,137,81],[397,99,76]],[203,369],'spring'],
 D:[[[109,183,77],[224,135,76],[402,166,66]],[163,313,453],'ice'],
 E:[[[128,182,79],[260,136,65],[382,97,71]],[167,412],'gear'],
 F:[[[88,178,80],[216,127,82],[390,153,72]],[137,342],'gull'],
 G:[[[118,187,78],[291,106,72],[409,144,68]],[142,403],'wind'],
 H:[[[109,184,74],[233,143,82],[382,115,65]],[210,365],'jet'],
 I:[[[105,182,71],[230,134,69],[380,172,76]],[165,339,448],'pulse'],
 J:[[[98,187,75],[212,141,82],[425,118,76]],[135,363],'lift'],
 K:[[[108,179,79],[255,142,72],[394,99,82]],[173,432],'bat'],
 L:[[[90,185,69],[223,134,83],[350,159,82]],[137,279,417],'gear']
}
// [name, landscape, route, clue, opening, discovery, mode]
const chapters=[
 ['WHISTLE STOP',0,'AAJBHA','A BRASS TICKET','THE STAR RAIL LEFT WITHOUT ITS DRIVER!','A TICKET POINTS TO THE APPLE ORCHARD.'],
 ['APPLE EXPRESS',1,'BCBHCA','A CHEWED LEAF','CARGO IS TUMBLING OFF THE RUNAWAY TRAIN.','A TINY PAWPRINT LEADS TO THE OLD MILL.'],
 ['COPPER MILL',2,'JEAEJB','A COPPER TOOTH','THE MILL MADE THE MISSING BRAKE GEARS.','THE BRAKE LEVER FELL INTO THE CANAL.'],
 ['CANAL DIVE',3,'BH','A RUSTY LEVER','FIND THE BRAKE LEVER BELOW THE LOCKS.','ITS HANDLE IS DUSTED WITH RED SAND.','swim'],
 ['RED ROCK PASS',4,'FGCBGF','A RED FEATHER','THE RAILS CURL UP THE RED CLIFFS.','THE BRIDGE IS OUT. FOLLOW THE MAIL BIRDS!'],
 ['KITE COURIER',5,'CA','A MAIL STAMP','CATCH THE MAILBAG ABOVE THE DESERT.','A LETTER SAYS THE TRAIN IS HEADED NORTH.','fly'],
 ['FROST SIDING',6,'DADJDF','AN ICY BOLT','SNOW HAS BURIED THE SIGNAL SWITCHES.','A BLUE LAMP FLICKERS INSIDE A CAVE.'],
 ['ECHO TUNNELS',7,'KJIKBE','A CRYSTAL LENS','FIND THE LAMP BEFORE THE BATS DO!','THE LENS REVEALS A HIDDEN SERVICE TRACK.'],
 ['SWITCHBACK',0,'IHEAJFL','A SIGNAL KEY','RACE THE ENGINE TO THE LAST JUNCTION.','THE ENGINE HAS A CATCHER AT THE CONTROLS!'],
 ['ENGINE NINE',2,'ELBJIE','A BRAKE SPRING','THE STOKER BOT HAS JAMMED THE BRAKE.','THE TRAIN CAN STOP WITH TEN POWER BONES.','boss'],
 ['POLAR POST',6,'DHKIDCA','A DISTRESS NOTE','A LETTER ARRIVES ON THE RESCUED TRAIN.','TEN BEACONS WENT DARK. PUPS ARE STRANDED!'],
 ['PINE NEEDLES',1,'CFCBKHG','A WOOL SCARF','TRACK THE MISSING SCOUTS THROUGH THE PINES.','THEIR RAFT SLIPPED UNDER THE ICE.'],
 ['GLACIER LAKE',3,'DH','A RAFT PADDLE','SEARCH THE BLUE CHANNELS FOR THE RAFT.','A TRAIL OF BUBBLES LEADS TO A HOT SPRING.','swim'],
 ['STEAM STEPS',8,'HHGJFIG','A THERMAL MAP','RIDE THE STEAM TO THE VOLCANO RIM.','THE MAP SHOWS FOOTPRINTS ACROSS THE SKY.'],
 ['AURORA AIR',9,'FG','A GREEN RIBBON','CHASE THE RIBBON THROUGH THE AURORA.','THE SCOUTS LEFT MARKS AT THE OBSERVATORY.','fly'],
 ['STAR LAB',2,'EILKJIE','A STAR CHART','A TELESCOPE TRACKS THE LOST PUPS.','THEY ARE SAFE INSIDE A FLOATING ISLAND.'],
 ['COMET CRAGS',4,'IGFLGCK','A COMET SHARD','A COMET HAS BROKEN THE ISLAND LOOSE.','A RADIO CRACKLES ABOVE THE CLOUDS.'],
 ['RADIO RIDGE',5,'KB','A RADIO DIAL','REACH THE TRANSMITTER BEFORE THE STORM.','THE PUPS CAN HEAR CHICO BARK!','fly'],
 ['FROZEN RELAY',7,'DIKLEHDJ','A BEACON FUSE','RESTORE THE RELAY IN THE GLASS CAVERNS.','A GUARD BOT IS BLOCKING THE RESCUE LIGHT.'],
 ['NORTHERN LIGHT',9,'LJIKFLE','A RESCUE BADGE','THE LAST BEACON NEEDS ITS POWER BACK.','LIGHT ALL TEN BEACONS TO GUIDE THE PUPS HOME.','boss']
]
const tips={cart:'RIDE MAIL CARTS TO THE HIGH ROAD.',barrel:'BOUNCE ON ROLLING CARGO.',spring:'RED MUSHROOMS LAUNCH YOU HIGH.',ice:'ICE IS SLIPPERY. BRAKE EARLY!',gear:'AVOID THE RED COGS.',gull:'WATCH FOR DIVING BIRDS.',wind:'HOLD JUMP IN BLUE WIND TO GLIDE.',jet:'WATER JETS WILL TOSS YOU UP.',pulse:'JUMP OVER THE FLASHING ELECTRIC RAILS.',lift:'RIDE THE MOVING PLATFORMS.',bat:'DODGE THE PURPLE BATS.'}
function adventure(index){
 const [name,theme,route,clue,opening,exit,mode]=chapters[index]
 const hard=index>=10,air=mode==='fly',sea=mode==='swim'
 const section=735+index%4*17+(hard?34:0)
 const data={name,theme,clue,exit,mode,route,flags:[],gaps:[],platforms:[],patrols:[],items:[],loot:[],
   carts:[],fruit:[],jets:[],springs:[],gulls:[],lifts:[],ice:[],pulse:[],bats:[],swimmers:[],
   tricks:[],gears:[],tempo:.114+((index*7)%17)*.002}
 let warnings=[]
 let start=0
 for(let j=0;j<route.length;j++){
   const [steps,patrols,feature]=routes[route[j]]
   const shift=(index*13+j*11)%28
   const base=start+shift
   const flag=start+section-182
   data.flags.push(flag)
   const left=flag+96,right=left+77+(index+3*j)%10+(hard?3:0)
   data.gaps.push([left,right])
   let top=data.platforms.length
   for(const [x,y,w] of steps)data.platforms.push([base+x,y,w])
   // Put the clue on the highest reachable platform in a middle section.
   const kind=j===0?'shield':j===2&&!air&&!sea?'clue':['life','magnet','speed','shield','star'][(j+index)%5]
   const high=steps.findIndex(a=>a[1]===Math.min(...steps.map(b=>b[1])))
   data.items.push([top+(kind==='clue'?high:j%2),kind])
   for(const x of patrols){
     const pos=base+x
     data.patrols.push([pos,pos-38,Math.min(pos+42,flag-44)])
   }
   if(!warnings.includes(feature))warnings.push(feature)
   switch(feature){
     case 'trampoline':case 'belt':case 'lantern':case 'bee':case 'meteor':
       data.tricks.push([base+290,feature]);break
     case 'cart':data.carts.push([base+226,base+301]);break
     case 'barrel':data.fruit.push([base+220,base+344]);break
     case 'spring':data.springs.push(base+266);break
     case 'ice':data.ice.push([base+85,flag-18]);break
     case 'gear':data.gears.push(base+305);break
     case 'gull':data.gulls.push([base+281,142,57]);break
     case 'wind':(data.wind??=[]).push(base+233);break
     case 'jet':data.jets.push(base+131,base+305,base+460);break
     case 'pulse':data.pulse.push(base+244,base+395);break
     case 'lift':data.lifts.push([base+345,135,33,61]);break
     case 'bat':data.bats.push(base+274,base+439);break
   }
   start=right
 }
 data.length=start+(mode==='boss'?805:410)
 if(mode==='boss'){
   data.chief=data.length-460
   data.flags.push(data.chief)
   data.platforms.push([start+155,184,86])
   data.items.push([data.platforms.length-1,'shield'])
 }
 if(air||sea){
   const begin=start+255
   data[air?'launch':'dive']=begin
   const gates=[]
   const count=index<20?16+Math.floor(index/3):18+index%6
   for(let j=0;j<count;j++){
     const x=begin+260+j*(air?194:221)
     let y=([0,1,1,0,1,0,0,1][(j+index)%8]?108:171)+(j*11+index)%13-6
     gates.push([x,y,Math.max(38,52-j)])
     if(j%4===0)data.flags.push(x-158)
     if(j%3===1)data.swimmers.push([x-86,144,30+(index+j)%23])
     if(j%4===2)data.loot.push([x,y,j%8===2?'shield':'life'])
     if(j===7)data.loot.push([x+77,213-y*.7,'clue'])
     if(sea){
       (data.currents??=[]).push([x+46,x+139,j%2?1.18:-1.1])
       if(j%3===0)(data.puffers??=[]).push([x+92,140,46])
     }
   }
   data[air?'lanes':'reefs']=gates
   data.length=gates.at(-1)[0]+280
 }
 const hint=mode==='boss'?'STOMP THE GUARD THREE TIMES TO FREE THE BONE.':air?'FLY WITH UP AND DOWN. AVOID BALLOONS.':sea?'HOLD UP TO SWIM. RELEASE TO SINK.':tips[warnings[1]]
 data.intro=[opening,'',tips[warnings[0]],hint,'LOOK FOR THE GOLD MAGNIFIER!']
 const scale=hard?[0,2,3,5,7,8,10,12]:[0,2,4,5,7,9,11,12]
 const root=60+(index*5)%12
 data.melody=Array.from({length:32},(_,j)=>j%8===7||((j+index)%11===0)?0:root+scale[(j*(index%3+1)+Math.floor(j/4)*3+index)%8])
 data.bass=Array.from({length:16},(_,j)=>root-24+scale[([0,3,5,4][Math.floor(j/4)]+(j%2?4:0))%8])
 return data
}
cases.push(...chapters.map((_,i)=>adventure(i)))

function train(x,y){
 for(let j=0;j<4;j++){
   let a=x+j*54
   r(a,y,51,32,ink);r(a+2,y+3,47,23,j%2?'#943856':'#275b82')
   for(let k=0;k<4;k++)r(a+5+k*11,y+7,7,9,'#ffc668')
   for(let dx of [10,40]){oval(a+dx,y+31,6,6,ink);oval(a+dx,y+31,3,3,'#ae786c')}
 }
 r(x+218,y-9,28,42,ink);r(x+222,y-4,20,12,gold)
 r(x+245,y+9,40,22,'#b54348');r(x+266,y-7,10,20,ink);r(x+263,y-10,16,5,ink)
 for(let i=0;i<3;i++)oval(x+230+i*21,y+30,8,8,ink)
 for(let i=0;i<5;i++)oval(x+270-i*11,y-18-i*6,5+i,5+i,'#ecdcef63')
}
function frontier(data,offset,t){
 if(data.book!==undefined)return panorama(data,offset,t)
 const n=data.theme
 let hue=[236,211,257,197,278,225,220,249,268,237][n]
 const colors=['#da8a63','#54bc72','#bd8051','#6ad4dd','#ef8056','#ffac74','#a2ddff','#9d8af8','#fa5558','#54ebcb']
 const bright=colors[n]
 const cold=n===6||n===9
 let rand=random(135+n)
 for(let i=0;i<16;i++)r(0,i*17,480,17,'hsl('+(hue+i*[8,-2,6,1,6,8,-1,1,6,-5][n])+' 57% '+(15+i*(n===7?1.4:3.5))+'%)')
 for(let i=0;i<50;i++)sparkle(rand()*480,rand()*146,i%5?0:1,cream)
 const sun=329-Math.round(offset*.032)
 oval(sun,86,43,43,'#ffda9633');oval(sun,86,32,32,cold?'#fffacb':'#ffdc95')
 if(n===9)for(let j=0;j<480;j+=4){
   let y=60+32*Math.sin(j*.019+t)
   r(j,y,4,30+Math.round(22*Math.sin(j*.047+t)),'#5bf3d955')
 }
 for(let i=-1;i<6;i++){
   let x=i*134-Math.round(offset*.17)%134,h=65+i%3*22
   poly('#423c70',[x-88,226,x,h,x+142,226])
   poly('#302957',[x,h,x+142,226,x+72,226])
   if(cold)poly('#a5cfea',[x-17,h+32,x,h,x+32,h+36,x+11,h+27,x+6,h+38])
 }
 for(let i=-1;i<=4;i++){
   let x=i*162-Math.round(offset*.5)%162
   if(n===0||n===2){
     r(x,175,162,9,ink)
     line(x,182,x+81,230,ink,4);line(x+81,230,x+162,182,ink,4)
     r(x+79,182,8,50,ink)
     if(n===2){
       r(x+26,119,97,57,'#6b3951');r(x+27,67,21,77,'#5c2d48')
       for(let j=0;j<6;j++)r(x+32+j*15,130,9,22,'#d98f58')
       cog(x+122,106,31,t*.55,'#98604f')
     }
   }else if(n===1||cold){
     for(let j=0;j<4;j++){
       let a=x+j*41,h=91+(j*37)%70
       r(a-4,h,9,226-h,'#4a2c41')
       for(let k=0;k<3;k++){
         let b=h+23*k
         poly(cold?'#286179':'#245a54',[a,b-32,a-31,b+22,a+31,b+22])
         if(cold)poly('#8cb9d0',[a,b-32,a-15,b-8,a,b-14,a+13,b-9])
         else oval(a+10,b+4,4,4,'#f6604e')
       }
     }
   }else if(n===3||n===5){
     cloud(x+36,125+Math.cos(i)*36,'#f5cda8')
     if(n===3){r(x,176,162,50,'#2695ac');r(x+12,112,10,114,ink);r(x+9,109,16,8,bright)}
     else cloud(x+95,204,'#c888ab')
   }else if(n===4){
     r(x+8,112,77,114,'#8e4159');r(x+2,100,92,17,'#c95d51')
     for(let j=0;j<4;j++)r(x+10,124+j*21,75,5,'#af5251')
     r(x+124,133,11,93,'#224956');r(x+106,160,42,9,'#224956');r(x+106,145,8,18,'#224956')
   }else{
     for(let j=0;j<4;j++){
       let a=x+j*44
       poly('#37224f',[a,226,a+23,80+25*j,a+45,226])
       poly(bright,[a+18,192,a+23,80+j*25,a+35,184])
       if(n===7)poly('#614692',[a,0,a+12,48+j*23,a+26,0])
     }
     if(n===8){r(x,209,162,20,'#ec493d');r(x,208,162,3,gold)}
   }
 }
 if(n===0)train(480-((offset*.36+t*31+490)%800),138)
 if(cold)for(let i=0;i<50;i++)r(rand()*480,(rand()*230+t*16)%230,2,2,cream)
 r(0,0,480,270,'#100d365c')
 if(data.dive)seabed(offset,t,data.dive-offset)
}
function batPos(x){return 150+Math.sin(ticks*.05+x)*55}
function liveRail(x){return (ticks+x)%160<79}
function frontierContact(){
 if(!course.route)return false
 if(campaignContact())return true
 for(let x of course.bats)if(Math.abs(x-p.x)<14&&Math.abs(batPos(x)-p.y+12)<16&&hitPlayer())return true
 for(let x of course.pulse)if(liveRail(x)&&Math.abs(x-p.x)<18&&p.y>206&&hitPlayer())return true
 return false
}
function frontierProps(){
 campaignProps()
 for(let [a,b] of course.ice){
   r(a,226,b-a,8,'#76dffa')
   for(let x=a;x<b-5;x+=13)line(x,233,x+6,227,white,2)
 }
 for(let x of course.pulse){
   r(x-18,219,36,7,ink);r(x-14,221,28,3,liveRail(x)?'#ff5037':gold)
   if(liveRail(x))for(let j=0;j<4;j++)line(x-16+j*8,216-j%2*8,x-8+j*8,208+j%2*8,'#ff695d',4)
   else if((ticks+x)%160>128)sparkle(x,213,4,gold)
 }
 for(let x of course.bats){
   let y=Math.round(batPos(x)),f=Math.sin(ticks*.34)*7
   for(let i of [-1,1])poly('#bf74fa',[x,y,x+20*i,y-6+f,x+11*i,y+6,x,y+3],2)
   oval(x,y,9,8,ink);r(x-6,y-3,4,3,gold);r(x+2,y-3,4,3,gold)
 }
}
function sequelEnding(){
 if(chapter()>=3)return campaignEnding()
 let t=time-endingTime,rail=chapter()===1
 frontier(cases[rail?10:24],0,t)
 if(rail)train(Math.min(98,-300+t*140),130)
 else for(let i=0;i<5;i++){
   let x=80+i*80
   r(x-2,93,5,85,ink);oval(x,93,17,17,'#ffe67344');sparkle(x,93,11,gold)
   dog(x+14,171,i%2,Math.floor(t*3)%2)
 }
 for(let i=0;i<10;i++){
   c.save();c.translate(42+i*44,53+Math.sin(t*4+i)*5);c.scale(.8,.8);bone(0,0);c.restore()
 }
 r(0,183,480,87,ink)
 txt(rail?'TRAIN RESCUED!':'RESCUE COMPLETE!',240,193,2,gold)
 txt(rail?'TEN POWER BONES STOP THE STAR RAIL IN TIME.':'ALL TEN BEACONS SHINE. THE SCOUTS ARE HOME!',240,214)
 txt(rail?'A LETTER FROM THE NORTH IS WAITING FOR CHICO.':total()===cases.length?'100 MOONBONES FOUND! MASTER DETECTIVE!':'CHICO EARNS THE NORTHERN RESCUE BADGE.',240,229,1,'#95fbb4')
 button('map',182,241,116,26,'CASE MAP')
}
