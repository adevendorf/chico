let chief,spinners,endingTime=0
function skyStart(){
 chief=course.chief?{x:course.chief+250,hp:4+difficulty,max:4+difficulty,immune:0,dir:-1,active:false}:null
 spinners=(course.rotors||course.gears||[]).map(x=>({home:x,x,y:145}))
 if(course.launch){
   const trail=[[course.launch,185],...course.lanes,[course.length-48,146]]
   for(let i=1;i<trail.length;i++){
     const [x,y]=trail[i-1],[X,Y]=trail[i]
     const steps=Math.ceil((X-x)/39)
     for(let k=0;k<steps;k++)coins.push({x:x+(X-x)*k/steps,y:y+(Y-y)*k/steps})
   }
 }
}
function soar(){
 let dir=Number(held('down'))-Number(held('jump'))
 p.vy=p.vy*.73+dir*.82
 p.y=Math.max(78,Math.min(222,p.y+p.vy))
 p.x=Math.max(course.launch,Math.min(course.length-22,p.x+p.vx))
 for(let [x,y] of course.lanes){
   if(Math.hypot((x-p.x)/32,(Math.abs(p.y-12-y)-73)/39)<1&&hitPlayer())return true
 }
 return false
}
function glide(){
 p.gliding=false
 if(course.wind.some(x=>Math.abs(x-p.x)<33)&&p.y>94&&!p.ground&&held('jump')){
   if(p.vy>0)tone(82,.14,0,'sine')
   p.vy=Math.min(p.vy,-3.2)
 }
 if(p.vy>1.45&&held('jump')){p.vy=1.45;p.gliding=true}
}
function skyContact(old){
 for(let a of spinners){
   const angle=ticks*(course.gears?.042:.034)+a.home
   a.x=a.home+Math.cos(angle)*49
   a.y=153+Math.sin(angle)*53
   if(Math.hypot(p.x-a.x,p.y-12-a.y)<(course.gears?23:17)&&hitPlayer())return true
 }
 if(!chief||!chief.hp||p.x<course.chief)return false
 if(!chief.active){
   chief.active=true;say(chief.hp+' STOMPS TO WIN!');tune(48,47,43)
 }
 p.x=Math.min(p.x,course.length-113)
 if(chief.swarm){
   chief.swarm--
   if([70,30].includes(chief.swarm)){
     chief.hp--;burst(chief.x,180);chief.immune=24
     say(chief.hp?chief.hp+' HITS LEFT!':'PALS WIN!')
   }
 }
 if(chief.immune>0){chief.immune--;return false}
 if(chief.x<course.chief+85)chief.dir=1
 if(chief.x>course.length-156)chief.dir=-1
 chief.x+=chief.dir*(1.05+.19*(chief.max-chief.hp))
 if(Math.abs(chief.x-p.x)>36||p.y<174)return false
 if(old<=180&&p.vy>0){
   chief.hp--;chief.immune=44
   p.vy=-7;p.y=174;p.ground=false;coyote=0
   burst(chief.x,189,'#ff9c36')
   if(chief.hp){say(chief.hp===1?'ONE MORE!':chief.hp+' MORE!');tune(43,60,72)}
   else{say('SWITCHED OFF!');tune(55,59,62,67,71,74);burst(chief.x,208)}
 }else if(p.y>180)return hitPlayer()
 return false
}
function cog(x,y,size,angle,col){
 x=Math.round(x);y=Math.round(y)
 let tooth=Math.round(size*.38)
 for(let i=0;i<10;i++){
   const a=angle+i*Math.PI/5
   r(x+Math.cos(a)*size-tooth/2,y+Math.sin(a)*size-tooth/2,tooth,tooth,col)
 }
 oval(x,y,size,size,col)
 oval(x,y,Math.round(size*.72),Math.round(size*.72),ink)
 for(let j=0;j<6;j++){
   let a=angle+j*Math.PI/3
   line(x,y,x+Math.cos(a)*size*.8,y+Math.sin(a)*size*.8,col,Math.max(2,Math.round(size*.16)))
 }
 oval(x,y,Math.ceil(size*.3),Math.ceil(size*.3),col)
}
function clockFace(x,y,s,angle){
 oval(x,y,s+6,s+6,ink);oval(x,y,s+3,s+3,'#cb7c47')
 oval(x,y,s,s,'#f8c876');oval(x,y,s-4,s-4,'#483464')
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   line(x+Math.cos(a)*(s-12),y+Math.sin(a)*(s-12),x+Math.cos(a)*(s-6),y+Math.sin(a)*(s-6),cream,3)
 }
 line(x,y,x+Math.cos(angle)*s*.7,y+Math.sin(angle)*s*.7,gold,3)
 line(x,y,x+Math.cos(angle/12+2)*s*.46,y+Math.sin(angle/12+2)*s*.46,cream,4)
 oval(x,y,5,5,'#ff9f49')
}
function cloud(x,y,col){
 oval(x,y,47,8,col);oval(x-16,y-8,18,13,col);oval(x+7,y-14,22,20,col);oval(x+28,y-6,13,11,col)
}
function skyline(n,offset,t){
 const tower=n===7,clock=n===9
 for(let i=0;i<16;i++)r(0,i*17,480,17,'hsl('+((clock?249:tower?213:221)+i*(clock?2:tower?.7:5))+' 57% '+((clock?13:19)+i*(clock?1.3:3.5))+'%)')
 let rand=random(432)
 for(let j=0;j<64;j++)sparkle(rand()*480,rand()*150,j%9===0?1:0,'#edd8fa')
 if(clock){
   for(let i=-1;i<3;i++){
     const x=i*298-Math.round(offset*.42)%298
     r(x+3,0,9,270,'#63395b');r(x+17,0,3,270,'#9e5862')
     cog(x+53,81,45,t*.24,'#8f5059');cog(x+80,174,40,-t*.24,'#995d58')
     clockFace(x+195,124,69,t*.38)
     for(let j=0;j<6;j++)r(x+j*50,211,43,7,'#955250')
   }
 }else{
   let x=335-Math.round(offset*.038)
   for(let j=4;j>=1;j--)oval(x,97,28+j*8,28+j*8,'#ffe79816')
   oval(x,97,30,30,'#fff1b1')
   for(let i=-1;i<6;i++){
     let a=i*132-Math.round(offset*.23)%132
     cloud(a,178+Math.sin(i*5)*31,tower?'#65689e':'#e7b1c5')
     cloud(a+34,228+Math.cos(i*3)*17,tower?'#383e75':'#ad88c3')
   }
   if(tower){
     r(0,194,480,76,'#184174')
     for(let j=0;j<50;j++)r(rand()*470,196+rand()*27,12,1,'#5f95bc')
     for(let i=-1;i<3;i++){
       let a=i*330+192-Math.round(offset*.48)%330
       poly('#eee3ce',[a-14,94,a+14,94,a+31,203,a-31,203],3)
       for(let j=0;j<3;j++)r(a-15-5*j,108+j*34,31+10*j,16,'#bb4057')
       r(a-20,65,41,32,ink);r(a-15,69,31,23,gold)
       poly('#ffe68768',[a,79,a+218*Math.cos(t),41,a+218*Math.cos(t),117])
       poly('#cb465d',[a-26,65,a,44,a+26,65],3)
       r(a-26,93,53,7,ink)
     }
   }else for(let j=0;j<4;j++){
     const a=j*176-Math.round(offset*.13)%176
     oval(a,89+16*j,13,16,'#c85276');oval(a,89+16*j,6,16,'#ffba75');r(a-5,108+16*j,10,7,ink)
   }
 }
 r(0,0,480,270,clock?'#0f092859':'#1b123856')
}
function skyFloor(){
 for(let [x,y,w] of floors){
   const end=Math.min(course.dive||course.launch||course.length,x+w)
   r(x,y,end-x,44,ink)
   for(let j=x;j<end;j+=32){
     const wide=Math.min(31,end-j)
     r(j,y+2,wide,5,course.gears?.length?gold:'#8de7fc')
     r(j,y+8,wide,9,course.gears?.length?'#b86a3a':'#6378a0')
     r(j,y+19,wide,24,course.gears?.length?'#673748':'#394571')
     if(wide>10)r(j+5,y+11,3,3,cream)
   }
 }
 for(let [a,b] of gaps){
   r(a,226,b-a,44,'#100e29')
   for(let x of [a-16,b])for(let j=1;j<15;j+=6)line(x+j,237,x+j+3,227,gold,3)
 }
 for(let x of course.wind||[]){
   r(x-31,80,62,146,'#74ffef26')
   for(let j=0;j<5;j++){
     let y=94+(j*26+130-ticks*2%130)%130
     for(let k=-1;k<2;k++){
       let a=x+17*k
       line(a-5,y,a,y-5,'#99faff',2);line(a,y-5,a+5,y,'#99faff',2)
     }
   }
   r(x-26,222,52,6,ink)
   for(let j=-20;j<=20;j+=8)r(x+j,223,3,4,'#76f6ff')
 }
 for(let a of spinners){
   if(Math.abs(a.home-cam-240)>320)continue
   line(a.home,153,a.x,a.y,'#2c1a41',7)
   line(a.home,153,a.x,a.y,course.gears?'#b58a65':'#ffdc96',3)
   oval(a.home,153,7,7,ink);oval(a.home,153,4,4,gold)
   if(course.gears)cog(a.x,a.y,14,ticks*.07,'#fd644a')
   else {oval(a.x,a.y,10,10,ink);oval(a.x,a.y,8,8,'#ff3449');sparkle(a.x,a.y,5,white)}
 }
 if(course.launch){
   r(course.launch-38,144,72,20,ink);txt('TAKE OFF',course.launch-2,150,1,gold)
   for(let [x,y] of course.lanes){
     if(x<cam-40||x>cam+520)continue
     for(let d of [-1,1]){
       const h=y+d*73
       oval(x,h,26,34,ink);oval(x,h,23,31,d===1?'#f4504f':'#ce497d')
       oval(x,h,13,31,'#ffd16e');oval(x,h,6,31,'#f67b42')
       line(x-10,h+28,x-7,h+39,ink,2);line(x+10,h+28,x+7,h+39,ink,2)
       r(x-9,h+37,18,9,ink);r(x-7,h+39,14,5,'#b5744b')
     }
   }
 }
 if(chief&&chief.hp){
   const x=Math.round(chief.x)
   r(course.length-92,66,5,160,'#eb4561')
   for(let i=0;i<7;i++)sparkle(course.length-90,72+i*23,4,white)
   c.save();c.translate(x-26,182);c.scale(2.6,2.6)
   sprite(bot,palette,0,0);c.restore()
   r(x-23,180,46,8,ink);r(x-18,172,36,12,ink)
   r(x-15,174,30,8,chief.immune?'#68ff98':'#ff393c')
   r(x-11,175,22,2,white)
   for(let j=0;j<chief.max;j++){
     const left=x+(j-(chief.max-1)/2)*11
     r(left-5,156,10,10,ink)
     r(left-3,158,6,6,j<chief.hp?'#ff5965':'#464769')
   }
   if(chief.swarm)for(let i=0;i<6;i++){
     const angle=i*Math.PI/3+ticks*.12
     const dx=Math.cos(angle)*(36+Math.max(0,chief.swarm-72)*5)
     dog(Math.round(x+dx),Math.round(202+Math.sin(angle)*30),dx>0,ticks%10<5)
   }
 }
}
function wing(){
 const x=Math.round(p.x),y=Math.round(p.y)-29
 line(x-21,y,x,y+18,ink,2);line(x+21,y,x,y+18,ink,2)
 poly('#f94b47',[x-36,y+5,x,y-11,x+36,y+5,x,y+1],2)
 poly('#ffe07c',[x-22,y+2,x,y-9,x+22,y+2,x,y-2])
}
function ending(){
 let t=time-endingTime
 for(let j=0;j<16;j++)r(0,j*17,480,17,'hsl('+(228+j*9)+' 59% '+(24+j*3.5)+'%)')
 for(let j=0;j<5;j++)cloud(j*117,195+Math.sin(j)*19,'#f8b29f')
 clockFace(240,96,61,t*.9)
 for(let i=0;i<10;i++){
   let a=i*Math.PI/5-.5*Math.PI
   let radius=82+Math.max(0,1+i*.12-t)*124
   c.save();c.translate(240+Math.cos(a)*radius,96+Math.sin(a)*radius);c.scale(.72,.72)
   bone(0,0);c.restore()
 }
 let rand=random(155)
 for(let j=0;j<50;j++)sparkle(rand()*480,(rand()*270+t*19)%270,1,j%2?gold:white)
 for(let j of [0,1]){
   c.save();c.translate(j?340:86,118);c.scale(2,2)
   if(j){sprite(bot,{...palette,r:'#52ee9a',y:'#b9ffb3'},0,1);sparkle(10,-6,4,'#85ff98')}
   else dog(12,18,false,Math.floor(t*4)%2)
   c.restore()
 }
 r(0,191,480,79,ink)
 txt('CASE CLOSED!',240,198,2,gold)
 txt('TEN MOONBONES RESTORED. THE CLOCK TICKS AGAIN!',240,218)
 txt('THE CATCHERS NOW GUIDE LOST PUPS HOME.',240,231)
 button('map',183,241,114,26,'CASE MAP')
}
