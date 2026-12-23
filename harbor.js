// Harbor simulation. World positions use the same 480 by 270 grid as the manor.
let lifts,threats
function harborStart(){
 lifts=(course.lifts||[]).map(([x,y,range,w])=>({x,y,range,w,home:x,base:y}))
 threats=[]
 for(let [kind,list] of [['gull',course.gulls],['fish',course.puffers]]){
   for(let [x,y,range] of list||[])threats.push({x,y,base:y,home:x,range,kind})
 }
 for(let [x,y,range] of course.swimmers||[])robots.push({x,y,home:x,base:y,range,sub:true})
 for(let [x,y,kind] of course.loot||[])items.push({x,y,kind})
 if(course.dive){
   const path=[[course.dive,205],...course.reefs,[course.length-48,146]]
   for(let i=1;i<path.length;i++){
     const [x,y]=path[i-1],[X,Y]=path[i]
     const count=Math.ceil((X-x)/41)
     for(let j=0;j<count;j++)coins.push({x:x+(X-x)*j/count,y:y+(Y-y)*j/count})
   }
 }
}
function tide(){
 for(let a of lifts){
   const phase=ticks*.033+a.home
   const dx=current===4?a.range*Math.sin(phase):0
   const x=a.home+dx,y=a.base+(current===4?dx*dx/210:a.range*Math.sin(phase))
   if(p.ride===a){p.x+=x-a.x;p.y=y}
   a.x=x;a.y=y
 }
 for(let a of threats){
   let phase=ticks*(a.kind==='fish'?.033:.041)+a.home
   a.x=a.home+(a.kind==='fish'?9:56)*Math.cos(phase)
   a.y=a.base+a.range*Math.sin(phase)
 }
}
function harborContact(old){
 p.ride=null
 for(let a of lifts)if(p.vy>=0&&old<=a.y+1&&p.y>=a.y&&Math.abs(p.x-a.x)<a.w/2+5){
   p.y=a.y;p.vy=0;p.ground=true;p.ride=a
 }
 for(let a of threats){
   if(Math.abs(p.x-a.x)>17||Math.abs(p.y-12-a.y)>17||p.safe>0||p.star)continue
   if(hitPlayer())return true
 }
 return false
}
function swim(){
 const currentZone=course.currents.find(([l,h])=>p.x>=l&&p.x<=h)
 // Rise only while paddling. Even an upward current just slows an idle descent.
 const vertical=Number(held('down'))-Number(held('jump'))
 const flow=currentZone?.[2]||0
 const target=vertical?vertical*2.65+flow:Math.max(.16,.42+flow*.19)
 if(!vertical)p.vy=target
 else p.vy=p.vy*target<0?target*.45:p.vy*.68+target*.32
 const dy=p.vy
 const nextX=Math.max(course.dive,Math.min(course.length-22,p.x+p.vx))
 const gate=course.reefs.find(([x])=>Math.abs(nextX-x)<26)
 // Stop at the side of the reef until the entire dog fits through.
 if(!gate||Math.abs(p.y-12-gate[1])<=gate[2]-12)p.x=nextX
 else p.vx=0
 const inside=course.reefs.find(([x])=>Math.abs(p.x-x)<26)
 const top=inside?inside[1]-inside[2]+24:77
 const bottom=inside?inside[1]+inside[2]:223
 p.y=Math.max(top,Math.min(bottom,p.y+dy))
 if(ticks%40===0){
   particles.push({x:p.x+(p.left?-10:10),y:p.y-15,vx:.16,vy:-3.6,col:'#97f5ff',t:18})
   tone(75+ticks/40%5,.11,0,'sine',.017)
 }
}
function harborSky(n,cam,t){
 let boat=n===5
 for(let j=0;j<15;j++)r(0,j*12,480,12,'hsl('+(boat?218+j*3:244+j*6)+' 54% '+(17+j*2.9)+'%)')
 let rnd=random(95)
 for(let j=0;j<58;j++)sparkle(rnd()*480,rnd()*116,j%5?0:1,'#d8dfff')
 let moon=365-Math.floor(cam*.048)
 for(let j=4;j>0;j--)oval(moon,78,25+j*6,25+j*6,'#fff78319')
 oval(moon,78,26,26,'#ffdc96');oval(moon-3,75,22,22,'#fff7c9')
 for(let j=0;j<22;j++){
   let x=j*28-30-Math.floor(cam*.15)%28
   oval(x,177,42,18+Math.round(rnd()*38),'#342e60')
 }
 r(0,171,480,99,boat?'#124272':'#284080')
 for(let i=0;i<133;i++){
   let x=(rnd()*480+2400-cam*.36+8*Math.sin(t+i))%480
   r(x,174+rnd()*90,5+i%12,2,Math.abs(x-moon)<32?'#f6cb92':i%2?'#3584a2':'#444b92')
 }
 for(let i=-1;i<4;i++){
   let x=i*265-Math.round(cam*.38)%265
   if(boat){
     let y=161+Math.round(Math.sin(t*2+i)*3)
     poly('#513551',[x,y,x+85,y,x+71,y+14,x+13,y+14])
     r(x+20,y-62,3,63,ink)
     poly('#b9a9cf',[x+25,y-59,x+66,y-5,x+25,y-5])
     poly('#cc735d',[x+16,y-42,x+16,y-5,x,y-5])
   }else{
     r(x+85,99,9,75,'#352340');line(x+57,100,x+166,77,'#352340',7)
     line(x+90,130,x+140,84,'#352340',4);r(x+156,81,2,41,ink)
     r(x+138,121,40,25,'#813f4f')
     for(let j=0;j<4;j++)r(x+142+j*10,123,3,20,'#c56d57')
     r(x+87,88,5,6,'#ff8356')
   }
 }
 if(boat)for(let i=-1;i<4;i++){
   let x=i*343-Math.round(cam*.76)%343
   r(x+40,59,9,167,'#442846')
   line(x+40,65,x-34,223,'#604466',3);line(x+46,65,x+161,222,'#604466',3)
   poly('#e74850',[x+49,60,x+98,65,x+49,79])
   r(x+201,105,32,109,'#953d51');r(x+197,99,40,10,ink);r(x+201,114,32,13,'#e4bfa7')
   r(x+148,152,131,75,'#bd9196');r(x+140,146,146,8,'#54284e')
   for(let j=0;j<4;j++){r(x+157+31*j,163,22,23,ink);r(x+160+31*j,166,16,17,'#517699')}
   for(let j=0;j<5;j++)oval(x+216+j*9,92-11*j+Math.sin(t+j)*3,7+j,5+j,'#a6aac858')
 }
 r(0,0,480,226,'#0d0e3452')
}
function seabed(cam,t,left){
 if(left>=480)return
 c.save();c.beginPath();c.rect(Math.max(0,left),0,480,270);c.clip()
 for(let j=0;j<18;j++)r(0,j*15,480,15,'hsl('+(184+j*2.6)+' 75% '+(37-j*1.55)+'%)')
 for(let i=-1;i<6;i++){
   let x=i*122-Math.round(cam*.24)%122
   poly('#71f6ed18',[x+45,0,x+94,0,x-27,221,x-105,221])
   oval(x,230,73,49+Math.round(24*Math.cos(i)),'#103661')
   // Silhouettes of reef fish behind the biscuit trail.
   const fx=x+65+Math.sin(t*.8+i)*18,fy=95+Math.cos(i*18+t*.3)*24
   oval(fx,fy,10,5,'#0f627e')
   poly('#0f627e',[fx+6,fy,fx+16,fy-6,fx+16,fy+6])
   for(let j=0;j<4;j++){
     let a=x+j*14,h=28+j*13
     for(let k=0;k<h;k+=4)r(a+Math.sin(k*.13+t+j)*4,226-k,5,6,'#137176')
   }
 }
 let rand=random(742)
 for(let i=0;i<49;i++){
   let x=(rand()*480+2000-cam*.35)%480,y=232-(rand()*216+t*9)%218
   oval(x,y,2,2,'#7ae9ee80');r(x,y,2,2,'#0e6689')
 }
 for(let j=0;j<8;j++)r(0,226+j*6,480,6,j?'#262350':'#ce9980')
 for(let j=0;j<12;j++){
   const x=j*51-Math.floor(cam*.88)%51
   oval(x,234,9,5,'#524375')
   if(j%3===1){
     line(x,226,x-1,203,'#bc467b',4);line(x,218,x+9,211,'#bc467b',4)
     line(x,216,x-9,207,'#bc467b',3);r(x-3,201,4,4,'#fd927e')
   }
 }
 c.restore()
}
function harborFloor(){
 for(let [a,y,w] of floors){
   const width=Math.min(w,(course.dive||course.length)-a)
   r(a,226,width,44,ink)
   for(let x=a;x<a+width;x+=28){
     let span=Math.min(27,a+width-x)
     r(x,228,span,12,current===5?'#7289ab':'#aa5b3b')
     r(x,228,span,4,current===5?'#caedff':'#ffc167')
     if(span>6)r(x+4,235,2,2,ink)
   }
   if(current===5){
     r(a,242,width,26,'#883451');r(a,247,width,4,'#f06a59')
     for(let x=a+28;x<a+width-13;x+=62){oval(x,257,9,9,ink);oval(x,257,6,6,'#28768e')}
   }else{
     r(a,244,width,26,'#12224d')
     for(let x=a+8;x<a+width-14;x+=47){r(x,242,13,28,'#4c3040');r(x,243,4,27,'#8b5140')}
   }
 }
 for(let [start,end] of gaps){
   r(start,226,end-start,44,'#080e2c')
   if(current!==5)for(let x=start;x<end-6;x+=7)r(x,249+Math.sin(time*4+x*.2)*3,7,3,'#3bcde3')
   for(let x of [start-16,end])for(let j=1;j<15;j+=6)line(x+j,237,x+j+3,227,gold,3)
 }
}
function harborProps(){
 for(let a of lifts){
   let x=Math.round(a.x-a.w/2),y=Math.round(a.y)
   if(current===4){
     line(a.home,0,a.x,y,'#e3a665',2)
     r(x,y,a.w,35,ink);r(x+3,y+3,a.w-6,29,'#af5b2d')
     for(let k=0;k<2;k++){
       let b=x+5+k*(a.w/2-2)
       line(b,y+6,b+21,y+29,'#f1a956',4);line(b,y+29,b+21,y+6,'#f1a956',4)
     }
     r(x+1,y+1,a.w-2,4,gold)
   }else{
     r(x,y,a.w,15,ink);r(x+2,y+2,a.w-4,4,'#a6fffc')
     for(let j=5;j<a.w-6;j+=10)line(x+j,y+11,x+j+4,y+7,gold,3)
     for(let j of [10,a.w-11]){r(x+j-2,y+15,6,226-y-15,'#374063');r(x+j,y+15,2,226-y-15,'#637597')}
   }
 }
 if(course.dive){
   const x=course.dive
   r(x-10,0,10,226,'#a2ffff55')
   for(let j=0;j<13;j++)r(x-6+Math.sin(j+time)*3,j*18,3,10,'#85fdff')
   r(x-70,157,54,20,ink);txt('DIVE',x-43,163,1,'#67f6fa')
   for(let [a,b,v] of course.currents)for(let i=0;i<6;i++){
     let y=64+((i*28+ticks*v)%168+168)%168
     for(let j=a+16;j<b;j+=23){
       line(j-4,y,j,y+5*Math.sign(v),'#48c4dd',2)
       line(j+4,y,j,y+5*Math.sign(v),'#48c4dd',2)
     }
   }
   for(let [a,b,h] of course.reefs){
     for(let side of [-1,1]){
       let y=b+side*h,top=side<0?0:y
       r(a-17,top,35,side<0?y:229-y,'#151636')
       r(a-14,top,28,side<0?y:229-y,'#483b73')
       for(let i=-1;i<=1;i++)r(a+i*9-3,top,6,side<0?y:229-y,i?'#302b58':'#62487e')
       for(let j=0;j<Math.abs(top-(side<0?y:229))-13;j+=14){
         r(a-16,top+j,32,2,'#242049')
         r(a-10+(j%28?0:14),top+j,2,13,'#29214d')
       }
       r(a-17,y-3,35,6,ink);r(a-15,y-2,31,4,'#fd8a89')
       for(let i=-1;i<=1;i++)r(a+i*9-3,y+side*4-3,6,6,'#d74d73')
     }
   }
 }
 for(let {x,y,kind} of threats){
   if(kind==='gull'){
     let wing=Math.sin(ticks*.24)*10
     for(let j of [-1,1]){
       line(x,y,x+j*12,y-8,ink,7);line(x+j*12,y-8,x+j*22,y+wing,ink,6)
       line(x,y,x+j*12,y-8,cream,4);line(x+j*12,y-8,x+j*22,y+wing,cream,3)
     }
     oval(x,y,9,8,ink);oval(x,y,7,6,white);r(x-9,y,9,3,'#ff7639');r(x-4,y-3,3,3,ink)
   }else{
     for(let i=0;i<8;i++)line(x,y,x+15*Math.cos(i*.785),y+15*Math.sin(i*.785),'#ff9976',3)
     oval(x,y,12,12,ink);oval(x,y,10,10,'#eb4862');oval(x,y+5,8,4,'#ff994c')
     for(let j of [-5,3]){r(x+j-2,y-5,5,6,white);r(x+j-2,y-3,3,4,ink)}
     r(x-4,y+4,6,2,ink)
   }
 }
}
