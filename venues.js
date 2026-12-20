import {paint,canvas,random} from './pixel.js'
export function hall(w,h,id){
 const c=canvas(w,h),ctx=c.getContext('2d')
 const {box:b,oval:e,line:l,poly:f,glow,origin:o}=paint(ctx)
 const rnd=random(3124+id),r=m=>Math.floor(rnd()*m)
 const gym=id===3,arena=id===5
 const [dark,wall,metal,color,accent,cream]=gym?['#121529','#26233c','#4f4163','#14405d','#27d4c2','#acfafa']:arena?
  ['#11122b','#211845','#4a3578','#6233a5','#ff5283','#ffbd5b']:
  ['#101833','#203661','#5472a1','#3067bd','#4ec8ff','#d7feff']
 const grad=ctx.createLinearGradient(0,0,0,218)
 ;[dark,color,metal].forEach((col,i)=>grad.addColorStop(i*.5,col))
 b(0,0,w,h,grad)
 if(!arena){
  for(let i=0;i<205;i+=8){
   for(let x=-15+(i%16);x<w;x+=26)b(x,i,25,7,r(4)===1?wall:dark)
  }
  for(let x=w/2-40-84*Math.ceil(w/168);x<w;x+=84){
   b(x-5,20,90,158,dark)
   b(x,23,80,150,wall)
   const sky=ctx.createLinearGradient(0,40,0,160)
   sky.addColorStop(0,gym?'#223059':'#195fa7');sky.addColorStop(.63,gym?'#584d92':'#64cdef');sky.addColorStop(1,gym?'#ed8c72':'#f6daa8')
   b(x+3,33,74,129,sky)
   for(let a=3;a<69;){
    const y=95+r(54),bw=6+r(10)
    b(x+a,y,Math.min(bw,77-a),162-y,metal)
    for(let i=y+3;i<155;i+=5)for(let k=1;k+2<bw;k+=4)if(r(3)===0)b(x+a+k,i,2,2,cream+'aa')
    a+=bw
   }
   for(let i=0;i<3;i++){b(x+20+i*20,30,3,134,wall);b(x+21+i*20,31,1,132,metal)}
   for(let y=43;y<165;y+=34)b(x,y,80,4,wall)
   b(x+75,28,5,142,wall)
   f('#efffff15',[x+34,34,x+48,34,x+6,117,x+5,84])
   b(x+2,166,76,2,metal);b(x+3,167,73,1,accent)
   b(x+81,25,3,150,dark)
  }
  for(let a=0;a<2;a++){
   o(a?w:0,0,a?-1:1)
   for(const x of [14,68]){
    b(x,15,7,190,dark);b(x,20,1,185,metal);l(x,58,x+20,26,dark,5)
   }
   for(let i=0;i<3;i++){
    b(3,158+i*16,60,4,metal);b(3,160+i*16,60,2,dark)
    for(let j=0;j<4;j++){
     const x=6+j*14,y=152+i*16
     b(x,y,12,4,metal);b(x,y-2,4,9,dark);b(x+8,y-2,4,9,dark)
     b(x,y-1,2,4,i===1?accent:wall)
    }
   }
   if(gym)for(let j=0;j<2;j++){
    const x=30+j*21
    b(x,15,3,81,dark);b(x+1,19,1,78,metal)
    e(x,101,8,9,dark);e(x,100,7,8,'#e69b54');e(x,100,5,6,wall)
    b(x-1,91,5,3,'#ffecb3')
   }
   if(!gym){
    b(25,60,36,23,dark);b(27,62,32,19,wall)
    for(let i=0;i<30;i++)b(28+i,74-Math.sin(i*.48)*3-r(3),1,2,accent)
    b(31,77,16,1,metal);b(50,77,6,1,cream)
   }
  }
  o()
  b(0,15,w,21,dark);b(0,36,w,2,metal)
  for(let x=0;x<w;x+=42){
   l(x,16,x+18,33,wall,3);l(x+21,33,x+42,16,wall,3)
   b(x+6,37,32,2,accent);b(x+7,37,29,1,cream);glow(x+20,40,24,accent+'44')
  }
 }else{
  for(let j=0;j<110;j++)b(r(w),r(100),1,1,cream)
  for(let x=0;x<w;x++){
   const height=91+Math.sin(Math.PI*x/w)*32
   b(x,height,1,206-height,dark)
   b(x,height,1,3,accent);b(x,height+3,1,4,metal)
   for(let i=0;i<7;i++){
    const y=height+10+r(50)
    b(x,y,r(2)+1,2,[wall,metal,'#f47498','#f9ab6a','#55d0fc'][r(5)])
   }
  }
  for(let j=0;j<2;j++){
   o(j?w:0,0,j?-1:1)
   const x=w*.13
   b(x,55,4,57,dark);b(x-18,49,39,19,dark)
   for(let k=0;k<6;k++)for(let y=0;y<3;y++){
    b(x-16+k*6,51+y*5,4,3,'#edffff')
    glow(x-14+k*6,53+y*5,12,'#b3eeff33')
   }
   f('#dde6ff28',[x-16,65,x+18,64,w*.66,216,w*.31,216])
   glow(x,58,50,'#fff6f644')
  }
  o()
  b(0,171,w,30,dark);b(0,171,w,2,accent)
  for(let i=0;i<w;i+=28){
   f(i%56?metal:color,[i,196,i+16,176,i+28,176,i+12,196])
   b(i,198,20,1,cream)
  }
 }
 const floor=ctx.createLinearGradient(0,202,0,h)
 floor.addColorStop(0,metal);floor.addColorStop(.42,wall);floor.addColorStop(1,dark)
 b(0,202,w,h,floor)
 for(let x=w/2-560;x<w;x+=40)l(x,202,x+(x-w/2)*1.3,315,dark)
 for(const y of [204,211,221,238,265,305]){b(0,y,w,1,dark);b(0,y+1,w,1,metal+'84')}
 b(0,201,w,2,accent);b(0,201,w,1,cream)
 for(let j=0;j<2;j++){
  const x=w/2+(j?1:-1)*77
  l(x,204,x+(j?1:-1)*84,320,accent,2)
  glow(x,205,44,accent+'44')
 }
 return c
}
