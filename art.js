const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
c.imageSmoothingEnabled=false
const ink='#130f2b',cream='#fff4cf',gold='#ffcd45',white='#fffdee'
function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,a,b,color){
 for(let j=-b;j<=b;j++){let width=Math.round(a*Math.sqrt(1-j*j/((b+.25)**2)));r(x-width,y+j,width*2+1,1,color)}
}
function line(x,y,X,Y,color,w=1){
 let steps=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let i=0;i<=steps;i++)r(x+(X-x)*i/steps-(w>>1),y+(Y-y)*i/steps-(w>>1),w,w,color)
}
function poly(color,pts,w=0,edge=ink){
 let ys=pts.filter((_,i)=>i%2)
 for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
 let xs=[]
 for(let i=0;i<pts.length;i+=2){
 let j=(i+2)%pts.length,a=pts[i+1],b=pts[j+1]
 if(y>=Math.min(a,b)&&y<Math.max(a,b))xs.push(Math.round(pts[i]+(y-a)*(pts[j]-pts[i])/(b-a)))
 }
 xs.sort((a,b)=>a-b)
 for(let i=0;i<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i]+1,1,color)
 }
 if(w)for(let i=0;i<pts.length;i+=2){let j=(i+2)%pts.length;line(pts[i],pts[i+1],pts[j],pts[j+1],edge,w)}
}
const glyphs={
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'1f04040404041f',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01010e','?':'0e110102040004','!':'04040404040004','.':'00000000000606',':':'00040000000400','-':'0000001f000000','/':'01010204081010','+':'0004041f040400',"'":'04040800000000'}
function txt(str,x,y,s=1,color=cream,h=s,bold=0){
 x=Math.round(x-((str.length*6-1)*s+bold)/2)
 for(let letter of str){
 let g=glyphs[letter]
 if(g)for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(parseInt(g.slice(j*2,j*2+2),16)&(16>>i))r(x+s*i,y+j*h,s+bold,h,color)
 x+=6*s
 }
}
function logo(str,x,y,s,h){
 const draw=(dx,dy,col)=>txt(str,x+dx,y+dy,s,col,h,Math.floor(s/2))
 for(let i=-3;i<=3;i++)for(let j=-3;j<=7;j++)draw(i,j,ink)
 draw(0,4,'#9d3935');draw(0,2,'#ea7029')
 let grad=c.createLinearGradient(0,y,0,y+h*7)
 ;['#fff6a2','#ffe865','#ffcd39','#ffb026'].forEach((color,i)=>{grad.addColorStop(i/4,color);grad.addColorStop((i+1)/4,color)})
 draw(0,0,grad)
}
function sparkle(x,y,s=3,col=cream){r(x-s,y,s*2+1,1,col);r(x,y-s,1,s*2+1,col);if(s>2)r(x-1,y-1,3,3,col)}
function random(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function sky(){
 let rand=random(232)
 for(let i=0;i<18;i++)r(0,i*14,480,14,'hsl('+(229+i*1.8)+' 55% '+(17+i*2.6)+'%)')
 for(let i=0;i<183;i++){let x=rand()*480,y=rand()*177;if(i%12)sparkle(x,y,0,i%2?'#9396ec':cream);else sparkle(x,y,2)}
 for(let i=4;i>0;i--)oval(363,102,76+i*7,76+i*7,'#ffdf8620')
 oval(363,102,78,78,'#ffce65');oval(363,100,77,76,'#ffe592');oval(360,98,74,73,'#fff2b0')
 for(let [x,y,a] of [[320,64,9],[335,47,6],[312,80,4],[404,61,11],[422,84,5],[410,116,12],[309,129,8]])oval(x,y,a,a-1,'#ffe193')
 for(let i=0;i<17;i++){
 let x=rand()*520-40,y=83+rand()*95
 for(let j=0;j<6;j++)r(x+j*9,y-Math.floor(rand()*4)*2,30,3,'#8774cc66')
 }
 for(let l=0;l<3;l++){
 let col=['#514294','#302c6c','#191c48'][l]
 for(let x=-10;x<480;){
 let w=Math.floor(16+rand()*35),y=Math.floor(138+l*26+rand()*44)
 r(x,y,w,100,col);r(x+4,y-5,w-10,6,col);if(rand()>.5)r(x+7,y-17,2,16,col)
 for(let j=y+6;j<224;j+=9)for(let k=x+4;k<x+w-4;k+=7)r(k,j,3,5,rand()>.67?(rand()>.5?'#ffc473':'#ed8f77'):['#6654ac','#49438c','#2e305d'][l])
 x+=w+2
 }}
}
function roof(){
 r(0,223,480,47,ink);r(0,226,480,3,'#bd7690');r(0,229,480,5,'#69436b')
 for(let i=0;i<3;i++)for(let j=-1;j<17;j++)r(j*32+i%2*16,238+i*12,30,10,i%2?'#322244':'#392747')
}
// Pixel portrait, drawn in back-to-front layers.
function detective(){
 c.save();c.translate(287,36)
 const fur='#ed913a',light='#ffbd59',shade='#b85229',brown='#86412b',tan='#c37837',red='#df3034'
 const p=(color,...pts)=>poly(color,pts,4),f=(color,...pts)=>poly(color,pts)
 // tail and coat
 p(light,109,157,134,150,148,138,150,124,160,134,161,150,154,162,137,171,111,172)
 f(cream,144,145,150,128,157,138,159,149,150,146,148,152)
 p(brown,64,113,110,111,128,137,141,169,110,176,72,174,52,164)
 p(fur,76,156,96,158,92,183,60,183,59,176,72,169)
 p(cream,62,173,77,171,82,177,81,184,54,184,54,179)
 p(fur,104,163,124,160,131,177,127,185,97,185,96,177)
 p(cream,103,173,116,174,119,184,92,184,92,179)
 for(let x of [62,70,100,108])line(x,179,x-1,183,brown,2)
 p(tan,67,111,106,113,123,143,130,166,99,171,84,157,79,171,51,168)
 p('#f2b659',69,114,88,141,81,157,62,131,68,130,62,124)
 p('#f2b659',100,113,110,126,103,130,108,134,85,156)
 r(57,154,68,7,brown);r(75,153,12,9,gold);r(78,155,6,5,brown)
 p(tan,112,128,125,134,128,154,116,164,102,157,102,144)
 p(light,105,146,116,149,119,157,113,163,101,162,98,154)
 line(107,158,107,161,brown,2)
 // scarf
 p(red,104,111,131,108,146,98,168,102,159,110,169,119,150,116,134,126,107,124)
 f('#ff6644',124,114,146,101,161,103,151,106,140,107)
 p(red,57,108,116,104,117,118,88,134,58,120)
 f('#ff7640',60,112,108,115,85,124,62,117)
 // ears and head
 p(fur,53,73,37,48,32,20,35,6,47,10,77,36,108,38,138,13,150,8,153,15,151,43,145,61,128,79,132,91,123,91,126,98,112,109,88,116,59,112,44,101,37,86)
 f('#ff9478',42,20,62,43,48,57)
 f(shade,113,52,144,18,146,39,138,59,120,74)
 f('#ff9273',120,53,143,23,140,44,129,61)
 f(light,48,61,82,54,106,60,118,82,125,88,115,89,119,96,97,108,56,106,40,89)
 f(cream,63,86,70,65,78,62,82,82,96,93,114,92,102,106,85,112,61,108,44,97)
 for(let x of [54,93]){
 oval(x,78,9,13,ink);oval(x-1,80,7,10,'#693226');oval(x-2,76,6,9,ink)
 r(x-5,70,5,5,white);r(x+1,77,3,3,white)
 line(x-6,61,x+3,59,cream,4)
 }
 oval(101,92,6,3,'#ff9364')
 oval(57,95,14,10,cream);oval(75,96,14,10,cream)
 p(ink,56,89,60,86,71,86,74,89,66,96,62,96)
 r(60,88,6,2,'#968096')
 line(65,95,65,99,ink,2);line(65,99,59,101,ink,2);line(65,99,73,102,ink,2);line(73,102,80,98,ink,2)
 // checked detective cap
 p(brown,46,43,52,26,67,14,92,12,110,22,121,40,124,55,111,59,87,48,65,52)
 f(tan,49,40,57,25,69,17,89,15,100,22,110,42)
 for(let x of [64,80,96])line(x+4,18+Math.abs(x-80)/4,x-2,42,brown,3)
 r(58,28,48,3,brown);r(53,37,60,3,brown)
 line(67,18,83,15,'#ffca69',3)
 p(tan,73,13,75,7,85,6,89,12)
 p(tan,28,51,49,40,82,39,104,47,111,56,90,52,65,52,44,58,30,57)
 line(34,51,53,43,'#ffd16a',3);line(53,43,79,43,'#f6b750',3)
 // magnifier and paw
 line(29,110,58,153,ink,13);line(29,110,58,153,brown,7)
 for(let [a,col] of [[28,ink],[25,gold],[22,'#bd642c'],[20,ink],[17,'#5eb4d5'],[14,'#93e5ee']])oval(23,93,a,a,col)
 line(12,92,21,82,white,4);line(14,100,29,84,white,2);r(30,99,4,4,white)
 p(light,36,133,39,126,45,124,53,124,60,134,57,143,48,146,40,142)
 line(40,134,45,130,brown,2);line(44,139,49,135,brown,2)
 c.restore()
}
function sprite(rows,palette,x,y,flip=false){
 rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(palette[ch])r(x+(flip?row.length-1-i:i),y+j,1,1,palette[ch])}))
}
const puppy=[
'....kk.....kkkk..........',
'....kfkk.kkttttkk...kk...',
'....kffkktbtbtbttkkkfk...',
'....kpfkttbtbtbttkffpk...',
'....kpfkbbbbbbbbbbkkpk...',
'.....kfktkkkktttttttkkk..',
'.....kkffwwffwwffkkkk....',
'.....kfffkkfffkkffk......',
'.....kfffkwkffkwkfk......',
'.....kfffkkkwwkkkwkkk....',
'......kffwwwfwwwwwkkk....',
'.....kffwwwwwwwwwwwk.....',
'..rrrkkfffwwwwwwwwk......',
'rrr..krrrrrrrrrrkk.......',
'...rrrkkrrrrrrrk.........',
'kkk..ktbtwwtttk..........',
'kwfkktbtbtwttftk.........',
'.kffktbtbtwttwwk.........',
'..kkktbbbbbbkkk..........',
'....kttttbtttk...........']
const bot=[
'..........kk........',
'.........krrk.......',
'..........kk........',
'....kkkkkkkkkkkk....',
'..kkiiiiiiiiiiiikk..',
'.kwwwwwwwwwwwwwwwwk.',
'.kiiiiiiiiiiiiiiiik.',
'.kbbkkkkkkkkkkkkbbk.',
'kkikrrrrkkkkrrrrkikk',
'kyikkyykkkkkkyykkiyk',
'kyibkkkkkkkkkkkkbiyk',
'kkibbbbbbbbbbbbbbikk',
'.kkkiiiiiiiiiiiikkk.',
'...kkkyykkkkyykkk...',
'....kkkkkkkkkkkk....',
'...kbbk......kbbk...',
'..kkkkkk....kkkkkk..']
const palette={k:ink,f:'#ffa63b',w:white,p:'#ff8370',r:'#ff3f36',t:'#d88c41',b:'#544263',i:'#95b8d5',y:gold}
function dog(x,y,left,step){
 sprite(puppy,palette,x-12,y-23,left)
 for(let i of [-1,1]){
 let a=x+(left?3:-3)+i*(step?6:4)
 r(a-4,y-4,8,4,ink);r(a-3,y-3,6,2,cream)
 }
}
function biscuit(x,y){
 oval(x,y,5,5,ink);oval(x,y,4,4,'#df7a35');oval(x,y-1,4,3,gold)
 r(x-2,y-3,3,1,white);r(x+1,y-1,2,2,'#974432');r(x-2,y+1,1,1,'#974432')
}
function bone(x,y){
 for(let [a,col] of [[7,ink],[5,gold],[4,cream]]){
 r(x-12,y-a+1,24,2*a-1,col)
 for(let i of [-1,1])for(let j of [-1,1])oval(x+i*12,y+j*4,a,a,col)
 }
 sparkle(x-10,y-6,4,white)
}
function room(offset){
 r(0,0,480,270,'#624475')
 for(let i=-Math.floor(offset*.45)%240-240;i<480;i+=240){
 for(let j=0;j<240;j+=16){
 r(i+j,0,5,226,'#573b6d')
 for(let k=20;k<215;k+=26)sparkle(i+j+10,k,2,'#795480')
 }
 r(i,193,240,36,'#473053');r(i,191,240,3,'#a46570')
 for(let j=0;j<240;j+=20)r(i+j,197,2,29,'#302641')
 // window, distant skyline, gathered curtains
 r(i+24,43,94,125,ink);r(i+27,46,88,119,'#a36b69');r(i+31,50,80,110,'#203778')
 oval(i+82,77,15,15,'#ffeba6')
 for(let j=0;j<8;j++){
 sparkle(i+35+j*10,60+j*19%57,1)
 let h=20+j*13%34
 r(i+31+j*10,160-h,10,h,'#151e54')
 for(let k=0;k<h-5;k+=9)r(i+34+j*10,164-h+k,3,4,'#d99375')
 }
 r(i+69,50,4,110,'#744757');r(i+30,100,82,5,'#744757')
 for(let j=0;j<2;j++){
 let a=i+16+j*110,d=j?-1:1
 poly('#9e3758',[a,40,a+d*34,40,a+d*12,111,a+d*22,164,a,164],2,'#432343')
 line(a+d*7,45,a+d*5,104,'#dc5664',4);r(a-(j?14:0),109,15,5,gold)
 }
 r(i+11,38,120,4,'#e59d65');r(i+19,165,105,4,'#c57c67')
 // portrait and bookcase
 r(i+161,55,46,51,'#36223f');r(i+163,57,42,47,'#d99154');r(i+166,60,36,41,'#834855')
 dog(i+184,93,false,false)
 r(i+140,123,87,104,'#39213b')
 for(let k=0;k<3;k++){
 for(let j=0;j<10;j++){
 let h=12+(j*3+k*7)%15,x=i+144+j*8,y=155+k*33-h
 r(x,y,7,h,['#af5656','#56828a','#c88a54','#825784'][(j+k)%4]);r(x,y+3,7,2,'#e5af77')
 }
 r(i+137,155+k*33,93,5,'#905155')
 }
 r(i+136,121,95,5,'#d28161')
 }
 r(0,0,480,226,'#100c3055')
}
function platform(x,y,w){
 r(x,y,w,12,ink);r(x+2,y+2,w-4,7,'#aa5236');r(x+2,y+2,w-4,3,'#ffcb74')
 for(let i=6;i<w-4;i+=16)r(x+i,y+6,8,1,'#783539')
 for(let j of [x+5,x+w-12])r(j,y+8,7,7,ink)
}
