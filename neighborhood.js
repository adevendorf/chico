// Night skyline, shopfronts and park scenery move at different depths.
function outdoors(n,offset,t){
 const park=n===3,market=n===2
 for(let i=0;i<14;i++)r(0,i*17,480,17,'hsl('+([0,232,260,219][n]+i*(park?-3:2))+' 54% '+(16+i*2.7)+'%)')
 let rand=random(277)
 for(let i=0;i<70;i++)sparkle((rand()*480-offset*.04+480)%480,rand()*150,i%6?0:1)
 let mx=382-Math.round(offset*.055)
 for(let j=3;j>0;j--)oval(mx,66,24+j*7,24+j*7,'#ffeb9920')
 oval(mx,66,25,25,'#ffe59e');oval(mx-3,63,21,21,'#fff5bf')
 oval(mx+10,74,5,4,'#f6d592');oval(mx+15,65,3,3,'#f6d592')
 for(let i=0;i<19;i++){
   let x=i*32-Math.round(offset*.14)%32,y=98+Math.floor(rand()*53)
   if(park){
     oval(x,y+52,46,69,'#204866');r(x,y+35,4,86,'#193055')
   }else{
     r(x,y,31,130,'#38346b');r(x+3,y-8,16,8,'#38346b')
     for(let j=0;j<12;j++)r(x+5+j%3*8,y+7+Math.floor(j/3)*11,4,6,rand()>.5?'#af7994':'#52497b')
   }
 }
 for(let i=Math.floor(offset*.43/160)-1;i<=Math.floor(offset*.43/160)+3;i++){
   const x=i*160-Math.round(offset*.43),alt=i%2===0
   if(park){
     const h=alt?80:125
     r(x+33,h,22,226-h,'#402941');r(x+39,h,5,226-h,'#754251')
     line(x+45,167,x+87,119,'#402941',10)
     for(let [dx,dy,a] of [[0,21,33],[74,30,38],[39,6,48]]){
       oval(x+dx,h+dy,a,a-9,'#124354');oval(x+dx,h+dy-9,a-2,a-14,'#197166')
       oval(x+dx-6,h+dy-17,a-15,a-21,'#338865')
     }
     if(alt){
       r(x+13,113,67,43,'#8f4f41');r(x+7,154,82,6,'#43233c')
       poly('#b7494e',[x+5,114,x+46,86,x+88,114],3,'#492642')
       r(x+23,125,16,17,'#ffb960');r(x+30,125,2,18,'#7e4346')
       r(x+51,121,19,33,'#482c46')
       for(let j=0;j<8;j++)r(x+60,161+8*j,21,3,'#b27348')
       for(let a of [59,79])r(x+a,158,3,68,'#724047')
     }
     for(let j=0;j<7;j++)oval(x+j*26,228,19,16+j%3*7,j%2?'#206855':'#165345')
   }else if(market){
     for(let j=0;j<160;j++){
       let y=77+Math.round(20*Math.sin(j*Math.PI/160))
       r(x+j,y,1,2,ink)
       if(j%40===0){
         r(x+j,y,2,12,ink);oval(x+j,y+16,8,10,'#e74b51')
         r(x+j-3,y+8,6,17,'#ff9f51');r(x+j-4,y+26,8,3,ink);r(x+j,y+29,2,5,gold)
       }
     }
     for(let a of [9,135])r(x+a,151,6,75,'#7e4448')
     r(x+8,158,132,68,'#412342')
     for(let j=0;j<12;j++){
       let a=x+j*12,col=j%2?'#ffc383':alt?'#bd3959':'#36868f'
       r(a,142,12,21,col);oval(a+6,162,6,5,col)
       for(let k=0;k<2;k++)oval(a+9,196-k*7,5,5,['#e8514c','#f6ad38','#81b64c'][Math.floor(j/4)])
     }
     r(x+5,198,140,28,'#ab6047');r(x+5,203,140,3,'#512841')
     for(let j=0;j<4;j++)r(x+11+j*42,198,5,28,'#613246')
   }else{
     let y=alt?82:111
     r(x+2,y,115,226-y,alt?'#85465d':'#386083');r(x,y,120,7,'#423150')
     for(let j=0;j<4;j++){
       let a=x+12+j*26
       r(a,y+15,18,27,ink);r(a+2,y+17,14,22,j%3?'#ffa75f':'#5a4b83')
       r(a+8,y+16,2,25,'#593858');r(a,y+24,18,2,'#593858')
     }
     r(x+9,178,101,48,'#29264c');r(x+14,182,56,34,'#4f7097')
     line(x+19,207,x+38,186,'#8190a5',3);line(x+32,207,x+51,186,'#8190a5',2)
     r(x+80,182,23,22,'#966881')
     r(x+4,157,111,21,'#202242');txt(alt?'PAW POST':'MOON CAFE',x+59,164,1,alt?'#ff96b3':'#77f8fc')
     r(x+138,125,5,101,ink);r(x+126,121,18,5,ink)
     oval(x+126,130,21,21,'#ffdb6926');oval(x+126,130,6,7,'#ffda81')
   }
 }
 r(0,0,480,226,'#0e0a305f')
 if(park)for(let j=0;j<30;j++){
   let x=(rand()*480+1440-offset*.62+5*Math.sin(t+j))%480,y=58+rand()*157+4*Math.sin(t*2+j)
   oval(x,y,4,4,'#cbff4425');sparkle(x,y,Math.sin(t*3+j)>.4?1:0,'#e3ff77')
 }
}
function ledge(n,x,y,w){
 if(n===0)return platform(x,y,w)
 r(x,y,w,13,ink)
 if(n===1){
   r(x+2,y+2,w-4,9,'#487eb6');r(x+2,y+2,w-4,3,'#91edff')
   for(let j=6;j<w-4;j+=12)r(x+j,y+7,3,2,'#193254')
   for(let a of [x+6,x+w-15])poly('#264272',[a,y+12,a+8,y+12,a,y+21],2)
 }else if(n===2){
   for(let j=2;j<w-2;j+=12){
     let a=Math.min(w-j-2,12),col=j%24===2?'#ff535c':'#fff1bf'
     r(x+j,y+2,a,9,col)
     if(a>=8){oval(x+j+5,y+11,6,5,ink);oval(x+j+5,y+10,5,4,col)}
   }
   r(x+2,y+2,w-4,2,'#ffce85')
 }else{
   r(x+2,y+3,w-4,8,'#aa5836');r(x+2,y+2,w-4,4,'#82ec59')
   for(let j=6;j<w-9;j+=13){r(x+j,y+6,6,2,'#3ba04e');r(x+j-2,y,3,3,'#a4f566')}
 }
}
function pavement(n,width,start,end){
 r(0,226,width,44,ink);r(0,228,width,5,['#efac62','#a5d2ee','#ff975d','#74d747'][n])
 for(let j=0;j<4;j++)for(let x=-40;x<width;x+=56)r(x+28*(j%2),234+10*j,54,9,[['#814047','#713b42'],['#3e4773','#33375e'],['#85394a','#592948'],['#794139','#513238']][n][j%2])
 if(n===3)for(let x=0;x<width;x+=15)r(x,231,9,4,'#389641')
 r(start,226,end-start,44,'#08071b')
 if(n===3){
   r(start,252,end-start,18,'#225594')
   for(let i=0;i<7;i++)r(start+i*10,252+Math.sin(time*4+i)*2,9,3,'#63dcf6')
   for(let side of [-1,1]){
     let edge=side===-1?start:end
     for(let i=0;i<4;i++){
       let x=edge+side*(6+i*13)
       r(x-6,226,12,9,'#b97240');r(x-6,227,12,2,'#ffd373')
       if(i%2===1)r(x-2,235,5,35,'#593437')
     }
   }
 }
 if(n===1)for(let x of [start-18,end+18]){
   poly('#ff742e',[x-7,225,x,208,x+7,225],2)
   r(x-3,216,7,3,white)
 }
 for(let edge of [start-12,end]){
   r(edge,226,12,8,ink)
   for(let dx of [1,7])line(edge+dx,232,edge+dx+3,227,gold,2)
 }
}
function pickup(a,bob){
 const x=a.x,y=a.y+bob
 oval(x,y,13,13,ink);oval(x,y,11,11,'#443463')
 if(a.kind==='magnet'){
   oval(x,y+1,8,8,'#ff4754');oval(x,y+1,4,4,'#443463')
   r(x-8,y-6,17,7,'#443463')
   for(let j of [-8,4]){r(x+j,y-7,5,9,'#ff4754');r(x+j,y-7,5,4,'#84f4fa')}
 }else if(a.kind==='bubble'){
   oval(x,y,9,9,'#a0faff');oval(x,y,7,7,'#25abda');sparkle(x-3,y-3,3,white)
 }else if(a.kind==='shield'){
   poly('#48dcff',[x-8,y-7,x+8,y-7,x+7,y+3,x,y+9,x-7,y+3])
   sparkle(x,y-1,4,white)
 }else if(a.kind==='life'){
   oval(x-4,y-3,5,5,'#ff446b');oval(x+4,y-3,5,5,'#ff446b')
   poly('#ff446b',[x-9,y-2,x+9,y-2,x,y+8]);r(x-6,y-5,3,2,white)
 }else if(a.kind==='star'){
   poly(gold,[x,y-10,x+3,y-3,x+10,y-3,x+5,y+2,x+6,y+8,x,y+5,x-6,y+8,x-5,y+2,x-10,y-3,x-3,y-3])
 }else if(a.kind==='speed'){
   poly('#68faff',[x,y-9,x+7,y-9,x+1,y-2,x+7,y-2,x-5,y+10,x-2,y+2,x-7,y+2])
 }else{
   oval(x-2,y-2,6,6,gold);oval(x-2,y-2,4,4,'#61abcc')
   line(x+2,y+2,x+7,y+7,gold,3);r(x-4,y-5,2,3,white)
 }
 sparkle(x+9,y-9,2)
}
function drawProps(){
 for(let a of carts){
   let x=a.x
   for(let j of [9,43]){oval(x+j,220,6,6,ink);oval(x+j,220,3,3,'#abb7d4')}
   r(x,196,52,20,ink);r(x+2,198,48,15,'#de6d35');r(x+2,198,48,3,gold)
   txt('POST',x+26,204,1,white)
 }
 for(let a of fruit)if(!a.dead){
   if(current===5||current>=10){
     oval(a.x,216,10,10,ink);oval(a.x,216,8,8,'#eb8641')
     for(let i=0;i<6;i++)line(a.x,216,a.x+8*Math.cos(i*1.047+a.x/9),216+8*Math.sin(i*1.047+a.x/9),'#773941',2)
     oval(a.x,216,3,3,gold);continue
   }
   oval(a.x,216,10,10,ink);oval(a.x,216,8,8,'#ff902e')
   oval(a.x-2,214,4,4,gold);r(a.x-5,211,3,3,white)
   let theta=a.x/8
   oval(a.x+8*Math.cos(theta),216+8*Math.sin(theta),3,2,'#78df43')
 }
 for(let x of course.springs||[]){
   r(x-6,210,13,16,ink);r(x-4,212,9,13,cream)
   oval(x,208,16,7,ink);oval(x,208,14,5,'#ee4265')
   for(let dx of [-8,0,8])oval(x+dx,207,2,2,white)
 }
 for(let a of jets){
   let h=a.height
   r(a.x-8,219,17,7,ink);r(a.x-5,220,11,4,'#54acc7')
   if(h){
     r(a.x-4,220-h,9,h,'#38b1ef');r(a.x-2,220-h,2,h,white)
     for(let j=-2;j<=2;j++)oval(a.x+j*4,219-h+Math.abs(j)*3,2,3,'#89faff')
   }
 }
}
