// El paisaje se mueve detrás del lienzo 3D transparente. En reposo solo se animan
// el agua visible y las motas. No se recalculan los monumentos, las luces ni sus sombras.
const TAU=Math.PI*2
const capa=(padre,nombre,tipo='canvas')=>{
 const nodo=document.createElement(tipo);nodo.id=nombre;nodo.setAttribute('aria-hidden','true')
 padre.append(nodo);return nodo
}
const azar=()=>{
 let n=92141
 return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
}
const acotar=(n,a,b)=>Math.max(a,Math.min(n,b))
const fract=x=>x-Math.floor(x)
function motaLuz(){
 const c=document.createElement('canvas');c.width=c.height=48
 const p=c.getContext('2d'),halo=p.createRadialGradient(24,24,0,24,24,24)
 for(const [pos,tinta] of [[0,'#fffff9'],[.16,'#fffee7'],[.3,'#ffeab4ca'],[.51,'#ffdf9d3b'],[1,'#ffe9b000']])halo.addColorStop(pos,tinta)
 p.fillStyle=halo;p.fillRect(0,0,48,48);return c
}
// Cada zona pertenece únicamente a un paño de agua en la fotografía de fondo.
// Coordenadas relativas a la imagen completa, antes de adaptar la ventana.
const zonas={
 orilla:[[.066,.51,.927,.653]],
 galeria:[[.034,.627,.105,.718],[.858,.627,.944,.714]],
 noche:[[.922,.574,.982,.698]]
}
export function atmosfera(escenario,pared,archivo){
 const paisaje=capa(escenario,'paisaje','div'),agua=capa(paisaje,'ondas'),polvo=capa(escenario,'motas')
 const mar=agua.getContext('2d'),aire=polvo.getContext('2d')
 const halo=motaLuz(),random=azar()
 const motas=Array.from({length:238},()=>({
  x:random(),y:random(),z:random()**1.4,a:random()*TAU,b:random()*TAU,ritmo:.35+random()*.74,
  deriva:(random()-.35)*.009,brillo:.27+random()*.64
 }))
 const foto=new Image(),costa=new Image()
 costa.src=archivo('f35.webp')
 let tipo='galeria',ruta='',w=0,h=0,pr=1,plano=false,despl=0,avance=0,marcos=[],usa=0
 let posicion=0,solicitud=0,anterior=0,t=0,ultimaAgua=-1,visible=false,pausada=false
 // Una estela es la suma de ondas que se propagan en varias direcciones.
 // El ruido periódico evita que todos los reflejos se muevan al mismo ritmo.
 const ruido=new Float32Array(1024)
 for(let i=0;i<1024;i++)ruido[i]=random()*2-1
 function muestra(x){
  const i=Math.floor(x),r=x-i
  return ruido[i&1023]+(ruido[(i+1)&1023]-ruido[i&1023])*r*r*(3-2*r)
 }
 const reflejos=Array.from({length:690},()=>[random(),random(),random()*TAU,random(),random()])
 // Dos frentes cortos de oleaje. La luz y su sombra se dibujan juntas para
 // conservar el volumen incluso al atravesar zonas oscuras de la fotografía.
 function patronAgua(){
  const lienzo=document.createElement('canvas');lienzo.width=760;lienzo.height=196
  const c=lienzo.getContext('2d'),azarLocal=azar()
  for(let j=0;j<2700;j++){
   const x=azarLocal()*760,y=azarLocal()*196,l=3+azarLocal()**2*26
   const a=azarLocal()*1.5-1,op=.02+azarLocal()**3*.21
   for(const i of [0,x+l>760?-760:null]){
    if(i===null)continue
    for(let k=0;k<2;k++){
     c.lineWidth=k?.82:1.25
     c.strokeStyle=k?'rgba(237,251,251,'+op+')':'rgba(11,59,92,'+op*.74+')'
     c.beginPath();c.moveTo(x+i,y+k)
     c.quadraticCurveTo(x+i+l*.5,y+a+k,x+i+l,y+k+.34*a);c.stroke()
    }
   }
  }
  return lienzo
 }
 const ondas=patronAgua()
 function ajustar(){
  w=innerWidth;h=innerHeight;pr=Math.min(devicePixelRatio||1,1.32,1920/w,1280/h)
  polvo.width=Math.round(w*pr);polvo.height=Math.round(h*pr);aire.setTransform(pr,0,0,pr,0,0)
  const img=plano?costa:foto
  if(!img.complete||!img.naturalWidth||!visible)return
  let iw,ih,ix,iy,horizonte,fin
  if(plano){
   iw=Math.max(w*1.97,h*2.87);ih=iw*img.naturalHeight/img.naturalWidth
   ix=w*.5-iw*.59;iy=h*.444-ih*.464
   horizonte=h*.456;fin=Math.min(h*.79,horizonte+ih*.245)
   Object.assign(paisaje.style,{inset:'0 -8%',width:'116%',height:'100%',backgroundImage:'url("'+costa.src+'")',backgroundSize:iw+'px '+ih+'px',backgroundPosition:(ix+.08*w)+'px '+iy+'px'})
   marcos=[[-.07*w,horizonte,w*1.07,fin]]
  }else{
   iw=pared.clientWidth;ih=pared.clientHeight;ix=iy=0
   if(w/h<.94||w<=770){
    const k=Math.max(iw/img.naturalWidth,ih/img.naturalHeight)
    iw=k*img.naturalWidth;ih=k*img.naturalHeight
    ix=(pared.clientWidth-iw)/2;iy=(pared.clientHeight-ih)/2
   }
   marcos=zonas[tipo].map(([x,y,r,b])=>[x*iw+ix,y*ih+iy,r*iw+ix,b*ih+iy]).filter(([x,y,r])=>r>0&&x<pared.clientWidth)
   if(!marcos.length){agua.hidden=true;return}
   horizonte=marcos[0][1];fin=marcos[0][3]
  }
  agua.hidden=false
  const left=plano?-.07*w:0,width=plano?1.14*w:pared.clientWidth,height=fin-horizonte
  agua.width=Math.round(Math.min(1500,width));agua.height=Math.max(1,Math.round(Math.min(330,height)))
  Object.assign(agua.style,{left:(left+(plano?.08*w:0))+'px',top:horizonte+'px',width:width+'px',height:height+'px'})
  const sx=agua.width/width,sy=agua.height/height
  marcos=marcos.map(([x,y,r,b])=>[(x-left)*sx,(y-horizonte)*sy,(r-left)*sx,(b-horizonte)*sy])
  // Muestreo de la misma fotografía para mantener color, horizonte y continuidad.
  const base=document.createElement('canvas');base.width=agua.width+32;base.height=agua.height+32
  const ctx=base.getContext('2d')
  ctx.drawImage(img,(ix-left)*sx+16,(iy-horizonte)*sy+16,iw*sx,ih*sy)
  usa=base;ultimaAgua=-1;dibujarMar()
 }
 function dibujarMar(){
  if(!usa||!marcos.length||agua.hidden)return
  const W=agua.width,H=agua.height
  mar.clearRect(0,0,W,H)
  for(const [x0,y0,x1,y1] of marcos){
   const ancho=x1-x0,alto=y1-y0
   mar.save();mar.beginPath();mar.rect(x0,y0,ancho,alto);mar.clip()
   // Reflejos del cielo refractados por olas pequeñas. Más juntas cerca del horizonte.
   for(let y=0;y<H;y++){
    const q=y/H,prof=.19+q*.81
    const v=Math.log1p(5.2*q)*46
    const s=muestra(v*.56-1.19*t),n=muestra(v*.31+.79*t),r=muestra(v*1.43-.62*t)
    const dy=(2.2*s+2.9*n+.78*r)*prof,dx=(1.8*n+1.1*s)*prof
    mar.drawImage(usa,16+dx,16+y+dy,W,1,0,y,W,1)
    const a=(.8*s+.65*n+.82*r)*(.017+.033*prof)
    mar.fillStyle=a>0?'rgba(224,250,253,'+a+')':'rgba(13,57,89,'+(-a)+')'
    mar.fillRect(0,y,W,1)
   }
   // Cada franja avanza con su propia velocidad y una escala que aumenta
   // hacia el visitante. La textura cabe completa en la memoria del lienzo.
   if(plano||tipo==='orilla'){
    for(let j=0;j<2;j++){
     mar.globalAlpha=j?.43:.68
     const altoOla=H*(j?1.98:1.36)
     const dir=j?-1:1
     for(let k=0;k<12;k++){
      const q=k/12,y=H*q,alto=H/12
      const z=1+q*1.36,tam=Math.max(W*.39,450)*z*(j?.69:1)
      const desde=fract(t*.012*dir+q*.058+.007*Math.sin(t*.66+k*.32)+j*.48)
      const srcY=(12+j*8)+Math.log1p(q*1.1)*196*H/altoOla+Math.sin(q*15+t*.77)*1.3
      const srcH=Math.log1p((1.1/12)/(1+q*1.1))*196*H/altoOla
      for(let x=(desde-1)*tam;x<W;x+=tam)
       mar.drawImage(ondas,0,srcY,760,srcH,x,y,tam+.3,alto+.3)
     }
    }
    mar.globalAlpha=1
   }
   mar.globalCompositeOperation='screen'
   const total=plano?reflejos.length:Math.round(40+210*ancho/W)
   for(let i=0;i<total;i++){
    const [u,v,phase,k,f]=reflejos[i]
    const q=.02+.966*v**1.32
    const x=fract(u+t*(.002+k*.006)+Math.sin(.84*t+phase)*.004)
    const brillo=(.5+.5*Math.sin(t*(1.3+k)+phase+Math.sin(.31*t+phase)))**3
    const haz=Math.exp(-(((x-.18-.016*Math.sin(q*7))/.105)**2))+.64*Math.exp(-(((x-.834+.018*Math.cos(q*6))/.092)**2))
    const intensidad=(.145+haz*.49)*brillo*(.5+.5*f)
    const largo=(.002+k*.011)*ancho*(.47+q*1.52)
    mar.fillStyle='rgba(242,250,255,'+intensidad+')'
    mar.fillRect(x0+x*ancho,y0+q*alto+Math.sin(phase+1.08*t)*.8,Math.max(1,largo),.66+q*.82)
   }
   mar.restore()
  }
  // Bordes suaves. No se mueve la orilla ni se dibujan franjas sobre los muros.
  mar.globalCompositeOperation='destination-in'
  const fade=mar.createLinearGradient(0,0,0,H)
  fade.addColorStop(0,'transparent');fade.addColorStop(.12,'black');fade.addColorStop(.82,'black');fade.addColorStop(1,'transparent')
  mar.fillStyle=fade;mar.fillRect(0,0,W,H);mar.globalCompositeOperation='source-over'
 }
 function dibujarAire(){
  aire.clearRect(0,0,w,h)
  const max=Math.round(acotar(w*h/7300,56,238))
  for(let i=0;i<max;i++){
   const m=motas[i],z=m.z,a=t*m.ritmo
   const u=fract(m.x+Math.cos(m.a+.38*a)*.011+t*m.deriva-posicion*(.145+z*.39))
   const v=fract(m.y-t*(.004+.009*z)+.017*Math.sin(m.b+.41*a))
   const x=(u*1.06-.03)*w,y=(v*1.03-.015)*h
   const haz=.55+.45*Math.cos((u+.28*v)*13+t*.1)
   const op=Math.min(.99,m.brillo*(.70+.52*Math.cos(a+m.a))*(.77+haz*.23))
   const radio=(1.8+z*z*4.7)*acotar(h/830,.8,1.25)
   aire.globalAlpha=op;aire.drawImage(halo,x-radio,y-radio,2*radio,2*radio)
  }
  aire.globalAlpha=1
 }
 function pintar(ms){
  solicitud=0
  if(document.hidden||pausada||!visible)return
  if(ms-anterior>=32){
   const dt=anterior?Math.min(.08,(ms-anterior)*.001):0
   anterior=ms;t+=dt
   dibujarAire()
   if(t-ultimaAgua>=.049){dibujarMar();ultimaAgua=t}
  }
  solicitud=requestAnimationFrame(pintar)
 }
 function actualizar(){
  const activa=document.body.dataset.vista==='sala'
  pausada=document.body.classList.contains('quiet')||!!document.querySelector('dialog[open]')||!activa
  polvo.hidden=!activa||document.body.classList.contains('quiet')
  if(solicitud)cancelAnimationFrame(solicitud)
  anterior=0;solicitud=0
  if(!pausada&&!document.hidden&&visible)solicitud=requestAnimationFrame(pintar)
 }
 function situar(){
  const destino=escenario.parentElement.classList.contains('tresD')
  if(destino!==plano){
   plano=destino;paisaje.hidden=!plano
   ;(plano?paisaje:pared).append(agua)
   usa=null;ajustar()
  }
  posicion=avance;despl=acotar(avance*.026,-.06,.065)
  paisaje.style.transform='translate3d('+(-100*despl/1.16)+'%,0,0)'
 }
 const observador=new MutationObserver(actualizar)
 observador.observe(document.body,{attributes:true,attributeFilter:['class','data-vista']})
 document.querySelectorAll('dialog').forEach(d=>observador.observe(d,{attributes:true,attributeFilter:['open']}))
 document.addEventListener('visibilitychange',actualizar)
 window.addEventListener('resize',ajustar)
 costa.onload=foto.onload=ajustar
 paisaje.hidden=true;pared.append(agua)
 return {
  sala(f){
   visible=true;tipo=f;ruta=f+'.webp';avance=posicion=0;usa=null;agua.hidden=true
   foto.src=archivo(ruta);situar();ajustar();actualizar()
  },
  camara(p){avance=p;situar()},
  ocultar(){visible=false;actualizar()}
 }
}
