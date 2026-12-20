import {paint,random,canvas} from './pixel.js'
import {athlete,rig} from './player.js'
import {hall} from './venues.js'
const palettes=[
  {
    sky:['#322060','#6742a3','#a752ad','#ed6294','#ff896c','#ffbc66','#ffe68a','#ed8974'],
    sun:'#ffffb5',halo:'#ffdf5699',skyline:['#dc6983','#ae547f','#77457b','#4a3769','#2b2851'],
    cloud:[['#6a3991','#853f9e','#bc55a8','#fb7199'],['#be488e','#e4588b','#ff8681','#ffb278'],['#ef6672','#ff7e68','#ffaa66','#ffdc7c']],
    plant:['#101329','#1b193b','#2d2050','#502661','#843969','#c2536b'],
    ground:['#754365','#563553','#443050','#30243e','#19192f'],rays:'#ff9954',light:'#ffbb62',house:'#995079'
  },{
    sky:['#060d29','#121848','#202369','#333386','#5156ae','#508cd6','#61e4ed','#5283cb'],
    sun:'#deffff',halo:'#43edff88',skyline:['#466ec1','#424f9c','#35387c','#26285c','#171643'],
    cloud:[['#1b1552','#251c61','#272179','#48388f'],['#28217c','#363590','#4848aa','#5861bd'],['#2a459c','#365caf','#438fca','#73bfde']],
    plant:['#090e25','#131538','#1d1d54','#292770','#29419d','#3983c1'],
    ground:['#383e84','#302d65','#27244f','#1a1b40','#12132b'],rays:'#73deff',light:'#75f9ff',house:'#393375'
  },{
    sky:['#0f3163','#16679e','#458fd0','#84b4e2','#faae98','#ffb061','#ffe264','#ffda7c'],
    sun:'#fffde5',halo:'#ffdd6099',skyline:['#d97e6e','#aa5c69','#724265','#463454','#2c223f'],
    cloud:[['#475a9b','#857bbc','#be8dc6','#ffc5ae'],['#926293','#ca7a9c','#ffaf88','#fff1ad'],['#df755d','#ff9464','#ffce7e','#fff39b']],
    plant:['#091825','#142338','#29304d','#613a4c','#a55443','#e6864b'],
    ground:['#8e4e53','#5d3948','#482e43','#292039','#141728'],rays:'#ffb25a',light:'#ffd776',house:'#85455c'
  }
]
function scenery(w,h,id){
  const c=canvas(w,h),g=c.getContext('2d')
  const {origin,box:B,dot:P,oval:E,line:L,poly:F,glow}=paint(g)
  const pal=palettes[id],{plant:pl,skyline:sl,ground:gr,light}=pal
  const rand=random(300+id*820),r=n=>Math.floor(rand()*n),choice=a=>a[r(a.length)]
  const cx=w/2,night=id===1, sunX=Math.round(w*(id===2?.76:.214)), sunY=night?100:137
  const sky=g.createLinearGradient(0,0,0,180)
  pal.sky.forEach((v,i)=>sky.addColorStop([0,.17,.34,.51,.67,.78,.9,1][i],v))
  B(0,0,w,h,sky)
  glow(sunX,sunY,118,pal.halo)
  for(let n=0;n<w*(night?.82:.25);n++){
    const x=r(w),y=r(night?130:86)
    g.globalAlpha=rand()*.65+.16
    P(x,y,'#ffe8da')
    if(n%18===1){L(x-1,y,x+1,y,'#ffe2d3');L(x,y-1,x,y+1,'#fff2dc')}
  }
  g.globalAlpha=1
  // Broken, rim-lit banks of clouds in three depth planes.
  function cloud(x,y,width,height,band) {
    const [shadow,mid,bright,rim]=pal.cloud[band]
    const puff=(a,b,u,v,t)=>{E(a,b,u,v,t);B(a-u*.9,b,u*1.7,y-b,t)}
    const cols=[]
    for(let i=0;i<width;){
      const size=(.38+.67*rand())*height*Math.sin(Math.PI*i/width)
      cols.push([i+x,y-Math.round(size*.41),Math.floor(2+size*(.6+rand())),Math.round(1+size)])
      i+=Math.max(3,r(height)+1)
    }
    for(const [a,b,u,v] of cols)puff(a,b,u,v,mid)
    for(const [a,b,u,v] of cols) {
      puff(a+(a>sunX?-2:2),b+1,u,v-1,shadow)
      E(a,b+2,u+3,Math.max(1,v*.5),mid)
      if(rand()>.36){E(a+4,b+4,u,Math.max(1,v*.35),bright)}
    }
    for(let n=0;n<width*.28;n++){
      const i=r(width),d=r(6)
      const u=Math.max(2,r(width*.35)),col=d>3?rim:bright
      B(x+i-u*.5,y+d-2,u,1+r(2),col)
      if(n%3===0)B(x+i-u,y+d+3,u+r(12),1,col)
    }
  }
  for(const [x,y,a,b,k] of [[-.16,63,.47,21,0],[.7,53,.44,13,0],[.48,41,.16,4,0],[.31,80,.12,3,1],[.76,90,.32,19,1],[-.12,102,.34,15,1],[.49,104,.19,7,1],[.12,117,.13,3,2],[.6,130,.43,10,2],[-.1,140,.25,6,2]]) {
    cloud(Math.round(w*x),y,Math.round(a*w),b,k)
  }
  for(let i=0;i<w*.16;i++){
    const x=r(w),y=58+r(93)
    g.globalAlpha=.35+rand()*.45
    B(x,y,2+r(22),1,pal.cloud[y>114?2:1][r(2)+2])
  }
  g.globalAlpha=1
  glow(sunX,sunY,71,pal.halo)
  glow(sunX,sunY,42,night?'#b9ffff80':'#ffff9cb0')
  E(sunX,sunY,night?17:20,night?17:20,pal.sun)
  if(night) {
    for(let n=0;n<15;n++)E(sunX+r(22)-11,sunY+r(20)-10,r(4),r(3),'#a0e3ff66')
  }else{
    for(let n=0;n<4;n++)B(sunX-24,sunY+3+n*5,48,1+n*.19,['#ffc96c','#ffb55b','#ffa867','#ff9269'][n])
    B(sunX-37,sunY-7,29,1,'#ffec90');B(sunX+11,sunY+1,19,1,'#fff08c')
  }
  function ridge(y,col,scale) {
    let a=0
    for(let x=0;x<w;x++){
      a=a*.9+(rand()-.5)*2.1
      const ty=Math.round(y-a+scale*(Math.sin(x*.042)+Math.cos(x*.093)*.36+Math.sin(x*.013+3)*1.3))
      B(x,ty,1,200-ty,col)
    }
  }
  ridge(153,sl[0],id===2?18:5)
  ridge(160,sl[1],id===2?15:4)
  // Windows, water tanks and the four office towers above the rooftops.
  const lights=night?['#a7ecff','#ffa1bf','#7de0fc','#ffdd8f']:['#ffa076','#ffd375','#f38378','#ffbd6d']
  function building(x,y,b,col,depth,tower=0){
    B(x,y,b,193-y,col)
    const edge=x<sunX?x+b-1:x
    B(edge,y,1,190-y,depth===1?pal.cloud[2][1]:sl[depth-1])
    if(tower){
      B(x+2,y-2,b-4,2,col)
      if(tower===1){
        B(x+2,y-13,b-4,12,col);B(x+3,y-12,b-6,9,sl[1]);B(x+1,y-12,2,20,sl[1])
      } else if(tower===3) {
        for(let i=1;i<5;i++)B(x+i*2,y-i,Math.max(1,b-i*2),i,col)
        L(x+b-2,y-11,x+b-2,y,col)
      } else {B(x+3,y-4,3,4,col);L(x+4,y-8,x+4,y,col);P(x+4,y-8,light)}
    }else if(rand()<.4){
      B(x+2,y-2,b*.45,2,col)
      if(rand()>.45){const j=r(9)+3;L(x+3,y-j,x+3,y,col);B(x+1,y-j+2,5,1,col)}
    }
    const a=depth===1?.2:depth===2?.35:.53
    for(let i=y+2;i<187;i+=3) {
      if(tower){g.globalAlpha=.45;B(x+1,i,b-2,1,sl[1])}
      for(let j=x+2;j<x+b-1;j+=3)if(rand()>.58){
        g.globalAlpha=a+.33*rand();B(j,i,1+r(2),1,choice(lights))
      }
    }
    g.globalAlpha=1
  }
  for(let layer=1;layer<=3;layer++){
    if(layer===2&&id!==2){
      const xx=Math.floor(w*.773)
      building(xx-25,124,10,sl[2],2,4)
      building(xx-10,112,12,sl[2],2,1)
      building(xx+7,107,10,sl[2],2,3)
      building(xx+22,117,12,sl[2],2,2)
    }
    for(let x=-3;x<w;){
      const b=4+r(6+3*layer),y=148+layer*7-r(layer===2?30:19)+Math.max(0,16-Math.abs(x-sunX)*.27)
      building(x,Math.floor(y),b,sl[layer],layer)
      x+=b+r(4)-1
    }
  }
  if(night){
    B(0,167,w,26,'#28205d')
    for(let n=0;n<w*2;n++){B(r(w),168+r(19),2+r(9),1,choice(['#352f83','#5544a4','#407dba','#7055b7']))}
  }
  glow(sunX,147,72,night?'#50f6ff33':'#ffb35577')
  // Tree crowns built from clusters of individual leaves.
  const leaves=(x,y,radius,base)=>{
    E(x,y,radius,radius*.66,pl[base])
    for(let i=0;i<radius*3;i++){
      const dx=r(radius*2+1)-radius
      const dy=Math.floor(Math.sqrt(Math.max(0,radius**2-dx**2))*(rand()-.66)*1.6)
      const k=2+r(4),color=pl[base+(dy<-radius*.44&&rand()>.42?1:0)]
      E(x+dx,y+dy,k,k*.73,color)
      for(let j=0;j<4;j++)B(x+dx+r(k*2+3)-k,y+dy+r(k*2+3)-k-1,1+r(3),1+r(2),color)
    }
  }
  const bushRow=(y,base,max)=>{
    for(let x=-4;x<w;){
      const a=4+r(max)
      leaves(x,y-Math.round(Math.pow(Math.abs(x/cx-1),3)*34),a,base);x+=a
    }
  }
  B(0,185,w,27,pl[2]);bushRow(183,3,10)
  for(let i=0;i<2;i++){
    origin(i?w:0,0,i?-1:1)
    const x=i?w*.105:w*.09, y=i?119:131
    B(x,y,2,70,sl[4]);B(x,y,1,70,sl[3]);L(x,y+5,x+6,y-2,sl[4],2)
    B(x+5,y-2,11,2,sl[4]);B(x+8,y,8,1,light);glow(x+12,y,10,night?'#fff5b877':'#ffaa7e55')
  }
  origin()
  // Backlit wire fence.
  B(0,176,w,1,pal.house);B(0,177,w,2,sl[4])
  g.globalAlpha=.47
  for(let x=-24;x<w+25;x+=6){L(x,179,x+21,200,sl[4]);L(x,179,x-21,200,sl[4])}
  g.globalAlpha=1
  for(let x=cx%41;x<w;x+=41){B(x,175,2,29,pl[1]);B(x,175,1,29,sl[3])}
  B(0,200,w,6,pl[0]);bushRow(201,1,9)
  // A canopy on each side of the court.
  for(let i=0;i<2;i++){
    origin(i?w:0,0,i?-1:1)
    F(pl[0],[0,89,6,87,16,130,39,112,24,132,14,145,17,200,3,204,5,134,-2,111])
    F(pl[1],[6,179,8,124,3,99,10,119,14,156,12,182])
    L(11,138,29,74,pl[0],3);L(13,122,42,103,pl[0],2)
    for(let j=0;j<20;j++){
      const x=r(37)-6,y=53+r(55)+(i?-10:0)
      leaves(x,y,6+r(14),j<9?2:j<14?1:0)
    }
    for(let j=0;j<12;j++)leaves(r(48),79+r(38),5+r(7),j<5?2:1)
    for(let j=0;j<38;j++)B(30+r(38),62+r(57),r(2)+1,1+r(2),pl[1+r(3)])
    for(let j=0;j<7;j++)leaves(r(39),163+r(37),9+r(11),j<3?2:0)
    F(pl[0],[0,89,32,104,57,102,36,108,24,107,5,100])
    for(let j=0;j<19;j++)leaves(r(42),73+r(29),6+r(10),0)
    for(let j=0;j<12;j++)leaves(r(53),27+r(43),11+r(14),j<4?1:0)
    for(let j=0;j<19;j++)leaves(r(w*.25),r(36),12+r(16),j<5?1:0)
    for(let j=0;j<6;j++)leaves(5+r(32),r(40)+36,15,0)
  }
  origin()
  // Concrete court with tile joints and reflected strips of sunset.
  const floor=g.createLinearGradient(0,202,0,h)
  gr.forEach((color,i)=>floor.addColorStop([0,.13,.29,.57,1][i],color))
  B(0,203,w,h-203,floor)
  B(0,202,w,1,pl[1]);B(0,204,w,1,gr[1])
  B(0,206,w,1,gr[3]);B(0,207,w,1,gr[0])
  for(let k=0;k<110;k++){
    const x=r(w),y=203+r(42)
    g.globalAlpha=rand()*.29
    B(x,y,2+r(25),1,rand()>.4?gr[0]:gr[3])
  }
  for(let i=0;i<80;i++){
    const y=207+r(44),x=sunX+r(y-175)-r(y-175)
    g.globalAlpha=rand()*.46*(250-y)/42
    B(x,y,r(32)+3,1,pal.rays)
  }
  g.globalAlpha=.6
  for(let i=-6;i<=6;i++){
    const x=cx+i*44+18
    L(x,207,x+(x-cx)*1.5,h,gr[3])
  }
  for(const y of [213,226,250,294]){B(0,y,w,1,gr[3]);B(0,y+1,w,1,gr[0])}
  g.globalAlpha=1
  for(let i=0;i<280;i++){
    const x=r(w),y=205+r(73)
    B(x,y,1+r(4),1,choice(gr))
    if(i%4===0)B(x+3,y+1,1+r(3),1,gr[3])
  }
  // Secondary stations and worn steel parallel bars.
  function post(x,y,bot){
    B(x,y,4,bot-y,pl[0]);B(x,y,1,bot-y,sl[2]);B(x,y,4,1,pal.house)
    B(x-1,y+3,6,3,pl[1]);B(x,y+3,4,1,sl[3]);B(x-2,bot-2,8,3,pl[0])
  }
  origin(w,0,-1)
  B(-2,158,56,3,pl[0]);B(0,158,55,1,pal.house)
  post(50,155,204);post(23,155,204)
  for(let y=163;y<205;y+=7){B(24,y,27,2,pl[0]);B(26,y,23,1,pl[2])}
  for(let i=0;i<2;i++){
    const x=22+21*i
    post(x+14,181,205);post(x,185,215)
    L(x+1,186,x+17,179,pl[0],4);L(x+1,186,x+17,179,pal.house)
    L(x,215,x-21,218,gr[4],2)
  }
  origin()
  B(0,155,44,3,pl[0]);B(0,155,44,1,pal.house);post(43,152,204)
  // Timber bench, a training bag and water bottle.
  const bx=Math.min(32,cx-120)
  origin(bx,189)
  E(31,26,50,2,gr[4])
  for(const x of [3,50]){B(x,0,3,25,pl[0]);B(x-2,24,7,2,pl[0]);B(x+6,15,3,9,pl[1])}
  for(let j=0;j<3;j++){
    const y=j*5;B(-3,y,63,4,'#271a35');B(-3,y,63,1,'#ac5163');B(-3,y+1,63,2,'#73354f')
    P(4,y+1,gr[4]);P(53,y+1,gr[4])
  }
  B(-3,15,66,4,pl[0]);B(-3,15,66,1,pal.house)
  B(27,8,20,7,'#121329');B(29,6,16,3,'#151326');B(30,7,11,5,'#3b3557')
  B(31,7,10,1,'#c06361');B(29,9,3,4,'#544264');B(40,8,2,7,'#15152b')
  L(32,6,34,3,pl[0]);B(34,3,4,1,pl[0]);L(38,3,40,6,pl[0])
  B(68,18,5,9,pl[0]);B(69,16,3,3,pl[0]);B(69,19,3,6,'#4084a7');B(69,19,1,6,'#98dfde');B(69,17,3,1,'#fc926d')
  origin()
  // Ragged edges and tiny fallen leaves.
  for(const side of [0,1]){
    origin(side?w:0,0,side?-1:1)
    for(let n=0;n<20;n++)leaves(r(32)-18,198+r(23),r(10)+5,n<13?1:0)
    for(let n=0;n<80;n++){
      const x=r(59),y=220+r(35)
      B(x,y,r(4)+1,1,pl[r(3)])
      if(n<17) L(x,y,x-6,y-7-r(6),pl[0],2)
    }
    for(let n=0;n<24;n++){
      const x=r(w*.32),y=208+r(43)
      B(x,y,3,1,pl[1]);B(x+1,y-1,2,1,choice([pl[4],pl[5],pal.rays]))
    }
  }
  return c
}

export function startScene(el,state){
  const h=320,ctx=el.getContext('2d',{alpha:false})
  let w=400,back,mode=-1,previousMove=-1,rigLayer,last=0,phase=0,step=1,queued=false,speed=1
  let dirty=true
  function resize(){
    const rect=el.getBoundingClientRect()
    if(!rect.width||!rect.height)return
    w=Math.round(h*rect.width/rect.height*.5)*2
    el.width=w;el.height=h;ctx.imageSmoothingEnabled=false
    mode=-1;dirty=true
  }
  new ResizeObserver(resize).observe(el)
  resize()
  const rnd=random(8291),dust=Array.from({length:44},()=>[rnd(),rnd(),rnd()])
  function draw(now){
    requestAnimationFrame(draw)
    if(document.hidden)return
    const s=state()
    if(mode!==s.park||previousMove!==s.current){
      if(mode!==s.park)back=s.park<3?scenery(w,h,s.park):hall(w,h,s.park)
      mode=s.park;previousMove=s.current
      rigLayer=canvas(w,h)
      const layer=rigLayer.getContext('2d')
      if([2,8,6].includes(s.current)){
       layer.save()
       layer.translate(w/2,218);const zoom=Math.min(1.6,w/183)
       layer.scale(zoom,zoom);layer.translate(-w/2,-222)
       rig(layer,w,h,s.current,palettes[mode]);layer.restore()
      }else rig(layer,w,h,s.current,palettes[mode])
      dirty=true
    }
    if(!dirty&&(!s.motion||now-last<32))return
    const dt=Math.min(.09,(now-last)/1000)
    last=now;dirty=false
    if(s.motion)phase+=dt
    const t=phase
    ctx.drawImage(back,0,0)
    const {box:B,dot:P,line:L}=paint(ctx)
    if(s.motion&&mode<3){
      for(const [a,b,k] of dust){
        const x=(a*w+t*(.4+k*3))%w
        const y=207-(b*70+t*(.8+k*3))%70
        ctx.globalAlpha=Math.max(0,Math.sin(t*1.5+k*126))*.92
        B(x+Math.sin(t+b*77)*2,y,1+(k>.88),1,mode===1?'#c3fcff':'#ffe184')
      }
      ctx.globalAlpha=1
      for(let j=0;j<7;j++){
        const x=(t*5+Math.floor(w*.309)+j*6)%(w+54)-24
        const y=86+Math.floor(Math.abs(3-j)*3.2)+Math.sin(t*.85+j*.9)*3
        const flap=Math.sin(t*4.8+j*4)>0?-1:1
        L(x-2,y+flap,x,y,'#602954')
        L(x+2,y+flap,x,y,'#602954')
      }
      if(mode===1){
        const x=(t*46)%(w+850)
        L(x,78-x*.12,x+20,76-x*.12,'#bfd6fa66');P(x,78-x*.12,'#fff')
      }
    }
    ctx.drawImage(rigLayer,0,0)
    // Quick taps accelerate the next rep instead of holding the character at the top.
    if(step<1&&s.motion){
      step+=dt*speed/Math.min(1.44,(s.interval||.85)*.85)
      if(step>=1){
        step=queued?step-1:1
        speed=queued?1.45:1
        queued=false
      }
    }
    const lift=s.motion&&step<1?Math.sin(Math.PI*step)**1.45:0
    let pose=lift
    if(s.isSkill){
      const minimal=[5,6,13].includes(s.current)
      pose=s.skill?.elapsed!=null?Math.min(1,.32+s.skill.elapsed*1.6):minimal?.94:.24
      if(s.current===3||s.current===14)pose=s.skill?.elapsed!=null?Math.min(1,.32+s.skill.elapsed*1.6):.4
      if(s.current===4)pose=.1
    }
    ctx.save()
    if([2,8,6].includes(s.current)){
      ctx.translate(w/2,218);const zoom=Math.min(1.6,w/183)
      ctx.scale(zoom,zoom);ctx.translate(-w/2,-222)
    }
    athlete(ctx,w,h,s.current,t,pose,mode)
    ctx.restore()
  }
  requestAnimationFrame(draw)
  return {
    pulse(){
      if(step>=1){step=0;speed=1}
      else {queued=true;speed=1.8}
      dirty=true
    },
    reset(){step=1;speed=1;queued=false;dirty=true}
  }
}
