import {paint} from './pixel.js'
import {meets} from './engine.js'
import {left} from './panels.js'
import {icon} from './icons.js'
const shirts=['#ffcb39','#65e8c1','#72baff','#e99bff']
function track(ctx,r,motion){
 const {box:b,oval:e,line:l,origin:o}=paint(ctx)
 const ink='#121326',track=['#3c2945','#472b53','#382640','#49304e']
 b(0,0,320,158,ink)
 for(let i=0;i<4;i++){
  const y=8+36*i
  b(1,y,318,33,track[i])
  for(let n=0;n<11;n++)b(6+n*27,y+30,10,1,'#755573')
  b(18,y,2,33,'#c89dbb');b(297,y,2,33,'#efffff')
  for(let j=0;j<7;j++)b(299+j%2*4,y+j*5,4,4,'#fff')
  const dist=i?r.rivals[i-1]*r.age:r.meters
  const x=Math.round(17+280*Math.min(1,dist/r.distance))
  const swing=motion&&dist<r.distance?Math.round(Math.sin(r.age*14+i)*5):0
  o(x,y+21)
  e(0,9,10,2,'#241831')
  for(const dir of [-1,1]){
    l(0,0,swing*dir,5,'#c16550',3);l(swing*dir,5,swing*dir-3,8,'#df8767',2)
    b(swing*dir-3,8,5,2,'#f1e4ff')
    l(1,-5,-swing*dir,-2,'#e88a69',2);l(-swing*dir,-2,-swing*dir+3,-5,'#fea77a',2)
  }
  b(-2,-9,7,9,shirts[i]);b(-3,-1,7,4,ink);b(-1,-16,7,7,'#f18a5c')
  b(-2,-17,8,3,ink);b(-3,-15,8,1,shirts[i]);b(4,-13,1,1,ink)
  if(i===0){b(-6,-14,5,2,'#ff432b');b(-1,-10,5,2,'#ff432b')}
  o()
 }
}
export function raceSheet(s,id){
 const [name,,distance]=meets[id]
 return [name,`<div class="raceInfo"><p>Corre ${distance} m contra tres rivales simulados. Tu atleta lleva la camiseta amarilla. Pulsa <b>Impulso</b> o la barra espaciadora cuando el indicador pase por el centro verde.</p>
 <canvas width="320" height="158" id="track" aria-label="Pista de cuatro calles"></canvas>
 <div class="pace"><div id="timing"></div></div>
 <div class="pair"><b id="laneStatus">0 / ${distance} m</b><span id="raceClock">0,0 s</span></div>
 <div id="standings" hidden></div>
 <button class="primary" data-act="goRace" data-arg="${id}" id="raceButton">${icon('flag')} Salir a pista</button></div>`]
}
export function drawRace(r,animation){
 const $=id=>document.getElementById(id)
 if(!$('track'))return
 track($('track').getContext('2d'),r,animation)
 $('timing').style.left=(Math.sin(r.age/.84*Math.PI)*.5+.5)*100+'%'
 $('timing').classList.toggle('perfect',Math.abs(r.age/.84-Math.round(r.age/.84))<.18)
 $('raceClock').textContent=left(r.age)+' s'
 $('laneStatus').textContent=Math.floor(r.meters)+' / '+r.distance+' m · '+r.taps+' impulsos'
 if(r.done){
   $('laneStatus').textContent=r.place+'.º puesto · +'+r.fg+' FG · +'+r.xp+' XP'
   const list=$('standings')
   const times=[r.age,...r.rivals.map(v=>r.distance/v)].map((t,lane)=>({t,lane})).sort((a,b)=>a.t-b.t)
   $('track').previousElementSibling.hidden=true
   $('timing').parentNode.hidden=true
   list.innerHTML=`<div class="minor">Clasificación${r.personalBest?'<b>Récord personal</b>':''}</div>`+
    times.map(({t,lane},i)=>`<div class="pair"><span style="color:${shirts[lane]}">${i+1}.º · ${lane?'Rival '+lane:'Tú'}</span><b>${t.toFixed(2).replace('.',',')} s</b></div>`).join('')
   list.hidden=false
   $('raceButton').textContent='Mis mejores tiempos';$('raceButton').dataset.act='podium'
 }
}
