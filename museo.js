import {bienvenida} from './bienvenida.js'
import {crearLectura} from './lectura.js'
import {presentacion,pasajesDe} from './coleccion.js'
import {detalles,correspondencias} from './encuadres.js'
import relatos from './relatos.json'
import {salas,paradas,piezas,origen,puntos as acercamientos} from './contenido.js'
import {perfiles} from './siluetas.js'
import {crearSol} from './sol.js'
import {atmosfera} from './atmosfera.js'
import {paisaje} from './sonido.js'
import visitas from './visitas.cjs'
import fotos from './fotografias.json'
import {ver360,visitar,en360,cerrar360,globo} from './panorama.js'
import {montar} from './galeria.js'
import {estudio} from './estudio.js'

const $=id=>document.getElementById(id), body=document.body, root=document.documentElement
const {inicio,sala,escenario,pared,obras,umbral,detalle,cajon,interior,visor,ventana}=Object.fromEntries([...document.querySelectorAll('[id]')].map(e=>[e.id,e]))
const ico={
 menu:'M3 8H21M3 15H21',volver:'M20 12H4m7-7-7 7 7 7',ir:'M4 12H20m-7-7 7 7-7 7',x:'M5 5L19 19M5 19L19 5',
 sonido:'M3 10v5m4-9v12m5-15v18m5-15v12m4-8v5',mute:'M4 10v4m4-8v12m4-14v16m4-10 6 6m0-6-6 6',play:'M6 4L20 12 6 20Z',pause:'M8 5V19M16 5V19',
 drag:'M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4M12 6v12',info:'M12 5V19M5 12H19',minus:'M5 12h14',
 guardar:'M6 3h12v18l-6-4-6 4z',ok:'m4 12 5 5L20 6',foto:'M3 5h18v14H3zM3 16l6-6 5 5 3-3 4 4M16 9h.1',
 rotar:'M4 10a8 8 0 1 1 2 8M4 4v6h6',cub:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
 share:'M8 12H3v9h18v-9h-5M12 16V2m-5 5 5-5 5 5',lupa:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',full:'M3 9V3H9M15 3h6v6M21 15v6h-6M9 21H3v-6',
 sol:'M12 1v3m0 16v3M1 12h3m16 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0'}
const icon=k=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+ico[k]+'"/></svg>'
const asset=f=>ASSETS['arte/'+f],img=n=>asset('f'+n+'.webp'),num=i=>String(i).padStart(2,'0')
function boton(id,html,fn,label){let e=$(id);e.innerHTML=html;e.onclick=fn;if(label)e.setAttribute('aria-label',label)}
const btn=(id,html,cl='',label='')=>'<button class="'+cl+'" id="'+id+'" '+(label?'aria-label="'+label+'"':'')+'>'+html+'</button>'
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), match=matchMedia('(prefers-reduced-motion: reduce)')
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{aviso('Cambios disponibles solo durante esta visita')}}
let fav=lee('puno.favoritos',{}), vistas=new Set(lee('puno.visita.1',[]).filter(r=>paradas.some(p=>p.ruta===r))),sens=clamp(+lee('punoverse.sensibilidad',30)||30,10,100)
let quiet=lee('museo.pausa',match.matches),cc=lee('museo.cc',false),timer,slide=0,S,P,O,pos=0,target=0,lim=0,marcha=0,raf=0,stamp=0,focusPrev
const poses=new Map()
let retorno=null
let vozEnVisor=false,regresando=false,voz=false,narra=null,speaking=null,vozId=0,lastTip,gesto,clickLibre=true,lista=[]
let lectura=null,vozHistorias=true,enMemoria=false,vozPendiente=false
const mobile=()=>innerWidth/innerHeight<.94
function aviso(t){clearTimeout(timer);$('aviso').textContent=t;$('aviso').hidden=false;timer=setTimeout(()=>$('aviso').hidden=true,2700)}
const aire=atmosfera(escenario,pared,asset)
const ambiente=paisaje($('agua'),asset('agua.mp3'),clamp(lee('puno.agua',48),0,100),n=>save('puno.agua',n),aviso)
const solPortada=crearSol($('portada'),asset('vestibulo.webp'),
 ()=>!S&&!slide&&!en360()&&!lee('puno.foto',false),()=>quiet||cajon.open)
 cajon.addEventListener('close',solPortada)
 new MutationObserver(solPortada).observe($('panorama'),{attributes:true,attributeFilter:['open']})
function motion(){if(body.dataset.atriovisible)solPortada();body.classList.toggle('quiet',quiet);root.style.setProperty('--ms',quiet?'0s':'.68s')}
motion()
function header(){
 $('marca').onclick=home
 boton('menu','<span>Menú</span>'+icon('menu'),menu,'Abrir menú')
 boton('fin',icon('x'),()=>cajon.close(),'Cerrar menú')
 boton('salir',icon('x'),()=>visor.close(),'Cerrar visor')
 let b=$('borde')
 if(!S){b.innerHTML=btn('pausa',icon(quiet?'play':'pause')+'<span>'+(quiet?'Animar':'Pausar')+'</span>','glass',quiet?'Activar movimiento':'Pausar movimiento');$('pausa').onclick=()=>{quiet=!quiet;save('museo.pausa',quiet);motion();header()}}
 else{b.innerHTML=btn('back',icon('volver')+(O?'Volver a la sala':'Inicio'),'glass');$('back').onclick=O?cerrar:home}
 audioUI()
}
function audioUI(){
 const enCurso=lectura?.activa,conVoz=lectura?.audible
 ambiente.voces(!!speaking||!!(enCurso&&conVoz))
 const enHistoria=lectura&&enMemoria&&!speaking
 $('activarHistoria').hidden=!enHistoria||conVoz
 const activa=lectura?(enMemoria?conVoz:vozHistorias&&!vozPendiente):voz
 const titulo=activa?'Silenciar a Ana María':'Activar voz de Ana María'
 boton('sonido',icon(activa?'sonido':'mute'),()=>{
  if(lectura){
   vozHistorias=!activa
   if(!vozHistorias){voz=false;silencio()}
   lectura.voz(vozHistorias)
   if(vozHistorias&&!enMemoria)guiar()
   return
  }
  voz=!activa
  vozHistorias=voz
  if(!voz){silencio();return}
  if(P)guiar()
  else hablar('Hola, soy Ana María. Te invito a recorrer Puno conmigo. Elige una sala y, cuando algo te llame la atención, acércate con un clic.','inicio.mp3')
 },titulo)
 $('sonido').setAttribute('aria-pressed',String(activa));$('sonido').title=titulo;$('sonido').className=activa?'on':''
 const accion=lectura?.finalizada?'Repetir historia':enCurso?'Pausar historia':'Continuar historia'
 const simbolo=lectura?.finalizada?'rotar':enCurso?'pause':'play'
 if(lectura){
  const leer=$('leerHistoria')
  leer.innerHTML=icon(simbolo)
  leer.setAttribute('aria-label',accion);leer.title=accion
  leer.setAttribute('aria-pressed',String(enCurso))
  $('relatoHistoria').setAttribute('aria-live',enCurso?'off':'polite')
 }
 const ana=$('ana')
 if(ana){
  const texto=lectura&&!activa&&!speaking?'Activar voz':'Ana María'
  ana.innerHTML='<img src="'+asset('ana-maria.webp')+'" alt="">'+texto+icon(speaking?'pause':enHistoria&&conVoz?simbolo:'play')
  ana.title=speaking?'Detener voz de Ana María':enHistoria&&conVoz?accion+' con Ana María':'Escuchar a Ana María'
  ana.setAttribute('aria-pressed',String(!!speaking))
  ana.classList.toggle('pendiente',vozPendiente)
  ana.setAttribute('aria-label',ana.title)
 }
 const control=$('guiaVisor')
 if(control){
  control.innerHTML=icon(speaking?'pause':'play')+'<span>'+(speaking?'Detener':'Ana María')+'</span>'
  control.setAttribute('aria-label',speaking?'Detener voz':'Escuchar a Ana María')
  control.setAttribute('aria-pressed',!!speaking)
 }
}
function subtitulo(texto,forzar=false){
 for(const id of ['cc','ccVisor']){
  const el=$(id),destino=visor.open?'ccVisor':'cc'
  el.hidden=!texto||!(cc||forzar)||id!==destino
  el.textContent=id===destino?(texto||''):''
 }
}
function silencio(){
 ++vozId;vozPendiente=false
 if(narra){narra.onended=narra.onerror=null;narra.pause();narra=null}
 speaking=null;subtitulo('');audioUI()
}
// Una grabación local por pieza. Al cambiar de objeto se descartan las
// respuestas tardías de la reproducción anterior, incluso si la red va lenta.
function hablar(texto,file){
 if(!visor.open&&enMemoria){irAHistoria(false);lectura?.ocultar(true)}
 silencio()
 const id=vozId,src=asset(file)
 vozEnVisor=visor.open
 function fallo(error){
  if(id!==vozId)return
  silencio()
  if(error?.name==='NotAllowedError'){
   vozPendiente=true;audioUI()
   aviso('Toca a Ana María para escuchar la explicación')
   return
  }
  const turno=vozId
  subtitulo('Audio no disponible. '+texto,true)
  setTimeout(()=>{if(turno===vozId)subtitulo('')},Math.max(8000,texto.length*65))
 }
 if(!src){fallo();return}
 speaking=texto;subtitulo(texto);audioUI()
 narra=new Audio(src)
 narra.onended=()=>{if(id===vozId)silencio()}
 narra.onerror=fallo
 narra.play().catch(fallo)
}
const baseAudio=p=>p.slug==='arco'?'deustua':p.slug
function guiar(o=O||P){
 if(!o)return
 const {texto,pista}=presentacion(o)
 hablar(texto,pista)
}
function toggleGuia(){
 if(speaking){silencio();return}
 if(enMemoria){tocarHistoria();return}
 if(lectura&&!lectura.audible){vozHistorias=true;lectura.voz(true)}
 guiar()
}
function url(hash=''){try{history.replaceState(null,'',location.href.split('#')[0]+(hash?'#'+hash:''))}catch{}}
function clean(){
 retirarHistoria();cerrar360()
 limpiarDetalle();retirar()
 if(visor.open)visor.close();if(cajon.open)cajon.close()
 cancelAnimationFrame(raf);raf=0;gesto=null;silencio();detalle.hidden=true;$('foco').replaceChildren();$('rotulo').hidden=true
 O=null;P=null;retorno=null;poses.clear();lista=[];obras.replaceChildren()
}
function home(){
 clean();aire.ocultar();S=null;slide=0;url();body.dataset.vista='inicio';sala.hidden=true;inicio.hidden=false;document.title='Punoverse · Museo virtual de Puno';header();carrusel(0)
}
$('portada').style.backgroundImage='url("'+asset('vestibulo.webp')+'")'
$('polvo').innerHTML=Array.from({length:42},(_,i)=>'<i style="left:'+((i*37)%96)+'%;top:'+((i*43)%88+10)+'%;animation-delay:-'+i*1.37+'s"></i>').join('')
function carrusel(i){
 slide=(i+6)%6;body.dataset.atriovisible=String(!slide);solPortada();const s=salas[slide-1]
 const label=j=>salas[(j+6)%6-1]?.titulo||'Portada'
 $('alterno').style.backgroundImage=s?'url("'+img(s.fondo)+'")':'none';$('alterno').style.opacity=s?1:0
 $('sub').textContent=s?'Sala  '+num(slide)+'   /   05':'Altiplano peruano   ·   Lago Titicaca'
 $('titular').textContent=s?s.titulo:'Museo de Puno'
 $('titular').style.fontSize=''
 $('portadaTexto').classList.toggle('larga',slide===5||slide===1||slide===0)
 boton('entrar',(s?'Entrar a la sala':'Explorar el museo')+'<i>'+icon('ir')+'</i>',()=>entrar(s||salas[0]))
 boton('izq','<i>'+icon('volver')+'</i><span>'+label(slide-1)+'</span>',()=>carrusel(slide-1),'Anterior · '+label(slide-1))
 boton('der','<span>'+label(slide+1)+'</span><i>'+icon('ir')+'</i>',()=>carrusel(slide+1),'Siguiente · '+label(slide+1))
 $('puntos').innerHTML=Array.from({length:6},(_,i)=>'<button class="'+(i===slide?'sel':'')+'" aria-label="'+label(i)+'" data-portada="'+i+'"></button>').join('')
 $('puntos').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>carrusel(j))
 if(!quiet)$('portadaTexto').animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'})
}
let swipe=0,scrollt=0
inicio.onpointerdown=e=>swipe=e.clientX
inicio.onpointerup=e=>{if(Math.abs(e.clientX-swipe)>60&&!e.target.closest('button'))carrusel(slide+Math.sign(swipe-e.clientX))}
inicio.onwheel=e=>{let d=e.deltaY||e.deltaX;if(Date.now()-scrollt>780&&Math.abs(d)>5){scrollt=Date.now();carrusel(slide+Math.sign(d))}}
window.addEventListener('pointermove',e=>{
 if(quiet||O||visor.open||cajon.open||e.pointerType!=='mouse')return
 root.style.setProperty('--px',((e.clientX/innerWidth-.5)*-15).toFixed(2)+'px')
 root.style.setProperty('--py',((e.clientY/innerHeight-.5)*-10).toFixed(2)+'px')
},{passive:true})
let serial=0,espacio=null,guiaDetalle=null,ticketVista=0
function limpiarDetalle(){ticketVista++;guiaDetalle?.cerrar();guiaDetalle=null}
function retirar(){espacio?.cerrar();espacio=null;sala.classList.remove('tresD','cargando');for(let a of lista){delete a.real;a.b.removeAttribute('style');a.b.setAttribute('aria-label',a.o.titulo)}}
function obra(o,detalle=false){
 if(!o.fotos.length)o=origen(o)
 const pf=perfiles[o.perfil]
 if(!pf)return '<span class="marco" style="--ratio:'+fotos[o.fotos[0]].w/fotos[o.fotos[0]].h+'"><img alt="" draggable="false" src="'+img(o.fotos[0])+'"></span>'
 const [n,w,h,[x,y,a,b],d]=pf,clip='c'+(++serial)
 return '<svg preserveAspectRatio="'+(detalle?'xMidYMid':'xMidYMax')+' meet" class="recorte '+o.perfil+'" viewBox="'+[x,y,a,b].join(' ')+'" width="'+a+'" height="'+b+'" aria-hidden="true"><defs><clipPath id="'+clip+'"><path d="'+d+'" clip-rule="evenodd"/></clipPath></defs><image clip-path="url(#'+clip+')" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="'+img(n)+'"/></svg>'
}
function entrar(s,p=null,reproducir=true){
 delete body.dataset.atriovisible
 clean();S=s;slide=s.i+1;inicio.hidden=true;solPortada();sala.hidden=false;sala.inert=false;body.dataset.vista='sala';body.dataset.sala=s.id
 document.title=s.titulo+' · Punoverse'
 header();pared.style.backgroundImage='url("'+asset(['galeria.webp','orilla.webp','orilla.webp','noche.webp','noche.webp'][s.i])+'")'
 $('inicioSala').innerHTML='<div class="small">Sala '+num(s.i+1)+'　/　05</div><h1>'+s.titulo+'</h1><p>'+s.texto+'</p>'+btn('primera','Iniciar recorrido '+icon('ir'),'claro')
 $('primera').onclick=()=>viajar(0)
 aire.sala(['galeria','orilla','orilla','noche','noche'][s.i])
 const bloques=[]
 s.paradas.forEach((p,i)=>{
  let group=p.piezas.filter(o=>o.fotos.length)
  group.forEach((o,k)=>{
   let b=document.createElement('button');b.className='expositor '+(k?'lado lado'+k:'principal')
   b.setAttribute('aria-label',o.titulo);b.dataset.forma=o.perfil||'foto'
   b.innerHTML='<span class="pedestal"><i></i><b></b></span><span class="pieza">'+obra(o)+'</span><em>+</em>'
   if(!perfiles[o.perfil]){
    b.classList.add('cuadro')
    const foto=fotos[o.fotos[0]]
    b.querySelector('.pieza').style.setProperty('--proporcion',foto.w/foto.h)
   }
   const item={b,i,k,o};b.onclick=()=>{if(clickLibre&&!O)abrir(item.real||o,b)}
   b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!gesto)tip(b,item.real||o)}
   b.onfocus=()=>{if(!regresando&&b.matches(':focus-visible')){viajar(i);tip(b,item.real||o)}}
   b.onblur=b.onpointerleave=()=>$('rotulo').hidden=true
   bloques.push(item);obras.append(b)
  })
 })
 lista=bloques;lim=s.paradas.length-1+(s.paradas.length===1?.33:.13)
 pos=target=p?s.paradas.indexOf(p):-.64
 $('avance').innerHTML=btn('atras',icon('volver'),'circulo','Retroceder')+'<span id="pasos"></span>'+btn('adelante',icon('ir'),'circulo','Avanzar')
 $('atras').onclick=()=>paso(-1);$('adelante').onclick=()=>paso(1)
 $('instruccion').innerHTML=icon('drag')+'<span>Arrastra o usa la rueda</span>'
 $('pasos').innerHTML=s.paradas.map((v,i)=>btn('p'+i,num(i+1),'',v.titulo)).join('')
 s.paradas.forEach((v,i)=>$('p'+i).onclick=()=>viajar(i))
 draw(reproducir)
 if(s.i<3&&!lee('puno.foto',false)){
  sala.classList.add('cargando')
  const falla=()=>{retirar();draw();aviso('Visita fotográfica activa')}
  try{espacio=montar(escenario,s,lista,()=>{
   sala.classList.remove('cargando');sala.classList.add('tresD');draw()
  },falla,Math.max(0,Math.round(pos)))}catch(e){console.warn(e);falla()}
 }
 if(!quiet)sala.animate([{opacity:0},{opacity:1}],{duration:570})
}
function tip(b,o){
 let t=$('rotulo'),r=b.getBoundingClientRect()
 if(pos<-.42||O)return
 t.hidden=false;t.textContent=o.titulo+'   ↗';t.style.left=clamp(r.left+r.width/2,t.offsetWidth/2+8,innerWidth-t.offsetWidth/2-8)+'px';t.style.top=clamp(r.top-40,68,innerHeight-90)+'px'
}
function draw(reproducir=true){
 const w=innerWidth,h=innerHeight,m=mobile(),i=clamp(Math.round(pos),0,S.paradas.length-1)
 const intro=pos<-.41,distance=(m?1.16:1.01)*w
 const apertura=clamp(-pos/.64,0,1)
 umbral.hidden=apertura<.01;umbral.inert=!intro
 umbral.style.transform='translateX('+((apertura-1)*106)+'%)'
 aire.camara(pos+.64*apertura)
 const bg=((pos+.65)/(lim+.65)-.5)*-10
 pared.style.transform='translate3d('+bg+'%,0,0)'
 if(espacio?.activa){espacio.dibujar(pos,apertura,w,h)}else for(const {b,i:j,k,o} of lista){
  const dx=j-pos,side=k===1?-1:k===2?1:k>2?-.675:0
  const x=(dx<0?dx:dx-.64*apertura)*distance+apertura*w*(m?0:.29)
  const deep=k===1?.89:k===2?1.08:k>2?1.14:1
  const posX=x*deep+side*Math.min(w*(m?.357:.342),h*.66)
  const sc=(1-apertura*(m?.32:.27))*(1-Math.min(.11,Math.abs(dx)*.087))
  const angle=clamp(-posX/w*18,-14,14)
  b.style.transform='translate3d('+posX.toFixed(2)+'px,'+(apertura*(m?-.162:.02)*h)+'px,0) scale('+sc+') perspective(1700px) rotateY('+angle.toFixed(2)+'deg)'
  b.style.visibility=Math.abs(posX)>w*.95||m&&intro&&k>0||k>2&&(w/h<1.33||w<900||intro)?'hidden':'visible'
  b.style.opacity=clamp(1-Math.max(0,Math.abs(posX)/w-.46)*4,0,1)
  b.inert=intro||Math.abs(posX)>.57*w
  b.style.zIndex=(Math.round(30-10*Math.abs(dx))+(k>2?3:k===1?-2:k===2?1:0))
 }
 if(O)return
 const p=S.paradas[i],old=P
 if(p!==P||intro!==body.classList.contains('intro')){
  P=p;body.classList.toggle('intro',intro)
  const hay=ver360(p)&&!intro
  $('instruccion').innerHTML=hay?btn('tour',globo+'Vista 360°','glass','Vista 360° · '+ver360(p).lugar):icon('drag')+'<span>Arrastra o usa la rueda</span>'
  if(hay)$('tour').onclick=()=>visitaPanoramica(p)
  $('lugar').innerHTML='<span class="small">'+S.titulo+'</span><strong>'+p.titulo+'</strong>'
  $('pasos').querySelectorAll('button').forEach((e,k)=>e.classList.toggle('sel',k===i))
  $('atras').disabled=intro
  const end=!intro&&i===S.paradas.length-1; $('adelante').title=end?'Siguiente sala · '+salas[(S.i+1)%5].titulo:'Avanzar'; $('adelante').innerHTML=end?'<span class="aOtra">Sala siguiente</span>'+icon('ir'):icon('ir'); $('adelante').classList.toggle('otra',end)
  $('adelante').setAttribute('aria-label',end?'Sala siguiente':'Avanzar')
  if(!intro&&voz&&reproducir)guiar();else if(old&&intro)silencio()
  url(intro?S.id:p.ruta)
 }
}
function visitaPanoramica(p,directo=false){
 if(!ver360(p))return
 if(cajon.open)cajon.close()
 silencio();if(p.sala){vistas.add(p.ruta);save('puno.visita.1',[...vistas])}visitar(p,directo)
}
function loop(ms){
 let dt=clamp(ms-stamp,1,50);stamp=ms
 pos+=(target-pos)*(1-Math.exp(-dt/marcha))
 if(Math.abs(target-pos)<.00015)pos=target
 draw();raf=target!==pos?requestAnimationFrame(loop):0
}
function ir(a,speed){
 target=clamp(a,-.64,lim);marcha=speed
 $('rotulo').hidden=true
 if(quiet||!speed){cancelAnimationFrame(raf);raf=0;pos=target;draw()}
 else if(!raf){stamp=performance.now();raf=requestAnimationFrame(loop)}
}
function viajar(i){ir(i<0?-.64:i,190)}
function paso(d){
 const i=Math.round(pos)
 if(i+d>=S.paradas.length){entrar(salas[(S.i+1)%5]);return}
 viajar(i+d)
}
escenario.onwheel=e=>{
 if(e.ctrlKey||O||cajon.open)return
 e.preventDefault();let d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
 if(e.deltaMode)d*=e.deltaMode===1?18:320
 ir(target+clamp(d,-180,180)*sens/49000,135)
}
escenario.onpointerdown=e=>{
 if(e.button||O||e.target.closest('#umbral button'))return
 gesto={x:e.clientX,y:e.clientY,p:pos,id:e.pointerId};target=pos;clickLibre=true
}
escenario.onpointermove=e=>{
 if(!gesto||e.pointerId!==gesto.id)return
 const dx=gesto.x-e.clientX,dy=gesto.y-e.clientY
 if(clickLibre&&Math.hypot(dx,dy)<6)return
 if(clickLibre){escenario.setPointerCapture(e.pointerId);escenario.classList.add('agarrado');clickLibre=false}
 // Se fija el eje del gesto para que una diagonal no cambie de dirección de golpe.
 if(!gesto.eje)gesto.eje=Math.abs(dy)>Math.abs(dx)?'y':'x'
 let d=gesto.eje==='y'?dy:dx
 ir(gesto.p+d/(mobile()?innerWidth:Math.min(innerWidth,innerHeight*1.8))*(sens/30)*(mobile()?.87:.55),43)
}
function soltar(){
 if(!gesto)return
 if(!clickLibre){if(Math.abs(target-pos)>.0001)ir(pos+(target-pos)*.35,0);target=pos;setTimeout(()=>clickLibre=true,60)}
 gesto=null;escenario.classList.remove('agarrado')
}
window.addEventListener('pointerup',soltar);window.addEventListener('pointercancel',soltar)
window.addEventListener('resize',()=>{if(S)draw()})


// El pedestal comparte la ficha y su visor. La navegación de sala se mantiene independiente.
function retirarHistoria(){
 lectura?.cerrar();lectura=null;enMemoria=false
 body.classList.remove('enFicha','enMemoria')
 detalle.classList.remove('conHistoria')
 detalle.scrollTo({top:0,behavior:'instant'})
}
// Una página para inspeccionar la maqueta y otra para la narración.
function irAHistoria(abajo,teclado=false){
 if(!lectura)return
 const destino=abajo?$('memoria').offsetTop:0
 detalle.scrollTo({top:destino,behavior:quiet?'instant':'smooth'})
 if(teclado)$(abajo?'subirHistoria':'bajarHistoria').focus({preventScroll:true})
}
$('bajarHistoria').onclick=e=>irAHistoria(true,e.detail===0)
$('subirHistoria').onclick=e=>irAHistoria(false,e.detail===0)
$('activarHistoria').onclick=()=>tocarHistoria()
// Con dos páginas de altura completa, un paso corto de la rueda no debe
// rebotar hacia la misma página. En fichas altas se permite la lectura libre.
let gestoRueda=0,ultimaRueda=0
detalle.addEventListener('wheel',e=>{
 if(!lectura||e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return
 const destino=$('memoria').offsetTop
 if(detalle.scrollTop>destino+2||enMemoria&&e.deltaY>0&&$('memoria').offsetHeight>detalle.clientHeight+2)return
 e.preventDefault()
 const ahora=performance.now()
 if(ahora-ultimaRueda>160||Math.sign(gestoRueda)!==Math.sign(e.deltaY))gestoRueda=0
 ultimaRueda=ahora
 const antes=gestoRueda
 gestoRueda+=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?detalle.clientHeight:1)
 if(Math.abs(antes)<18&&Math.abs(gestoRueda)>=18)irAHistoria(gestoRueda>0)
},{passive:false})
detalle.addEventListener('scroll',()=>{
 if(!lectura)return
 const abajo=detalle.scrollTop>=$('memoria').offsetTop*.5
 if(abajo===enMemoria)return
 enMemoria=abajo
 body.classList.toggle('enMemoria',abajo)
 if(abajo&&speaking)silencio()
 vozPendiente=false
 ocultarHistoria()
 audioUI()
},{passive:true})
function tocarHistoria(){
 if(!lectura)return
 if(speaking)silencio()
 if(!lectura.audible){vozHistorias=true;lectura.voz(true)}
 else lectura.alternar()
}
// El texto y su audio se detienen juntos cuando el visitante mira otra vista.
function ocultarHistoria(){
 lectura?.ocultar(!enMemoria||document.hidden||visor.open||cajon.open||en360()||!!speaking)
}
document.addEventListener('visibilitychange',ocultarHistoria)
const observarDialogos=new MutationObserver(ocultarHistoria)
for(const dialogo of [visor,cajon,$('panorama')])observarDialogos.observe(dialogo,{attributes:true,attributeFilter:['open']})
function colocarHistoria(o,reproducir){
 const el=$('historia'),p=origen(o),lista=pasajesDe(o)
 detalle.classList.add('conHistoria')
 el.hidden=false
 body.classList.add('enFicha')
 $('nombreHistoria').textContent=o.titulo
 $('subirHistoria').lastChild.textContent=o.modelo?'Volver a la pieza':'Volver a la fotografía'
 let indice=-1,origenGesto=null
 const foto=$('imagenHistoria'),imagen=$('documentoHistoria')
 const fuente=$('fuenteHistoria'),leer=$('leerHistoria'),grabado=el.querySelector('.grabado')
 leer.onclick=()=>{
  if(speaking)silencio()
  lectura.alternar()
 }
 grabado.onclick=e=>{
  if(e.composedPath().includes(leer))return
  if(e.detail===1&&getSelection()?.toString())return
  tocarHistoria()
 }
 fuente.href=p.url;fuente.title=p.fuente
 const entidad=p.fuente.split(' · ')[0]
 fuente.textContent=(entidad==='Ministerio de Cultura'?'Cultura':entidad)+' ↗'
 fuente.setAttribute('aria-label','Fuente de '+p.titulo+' en '+p.fuente+' (nueva pestaña)')
 foto.querySelector('i').innerHTML=icon('full')
 const mostrar=i=>{
  const animar=indice!==-1&&indice!==i&&!quiet
  indice=i
  const h=lista[indice]
  $('epoca').textContent=h.epoca
  $('tituloHistoria').textContent=h.titulo
  $('textoHistoria').textContent=h.texto
  foto.classList.remove('estudio')
  foto.toggleAttribute('data-modelo',!!h.modelo)
  $('pieHistoria').textContent=h.pie
  $('numeroHistoria').textContent=num(indice+1)+' / '+num(lista.length)
  imagen.src=img(h.foto);imagen.alt=h.pie
  imagen.style.objectPosition=h.posicion;imagen.style.transformOrigin=h.posicion
  imagen.style.transform='scale('+(h.aumento||1)+')'
  foto.setAttribute('aria-label','Ampliar foto · '+h.pie)
  foto.title=h.pie+' · '+fotos[h.foto].by+' · '+fotos[h.foto].lic
  if(h.modelo&&guiaDetalle)mostrarEstudio(o)
  grabado.scrollTop=0
  if(animar)for(const pieza of [imagen,grabado]){
   pieza.getAnimations().forEach(a=>a.cancel())
   pieza.animate([{opacity:.4},{opacity:1}],{duration:250,easing:'ease-out'})
  }
 }
 const cambiarPasaje=paso=>{
  if(speaking)silencio()
  lectura.cambiar(paso)
 }
 boton('historiaAnterior',icon('volver'),()=>cambiarPasaje(-1))
 boton('historiaSiguiente',icon('ir'),()=>cambiarPasaje(1))
 foto.onclick=()=>{
  const h=lista[indice]
  if(foto.classList.contains('estudio')){mostrarModelo(o);return}
  mostrarFoto(p,p.fotos.indexOf(h.foto),h.zona)
 }
 // En el pedestal las flechas recorren su historia. Fuera de él cambian de pieza.
 el.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return
  e.stopPropagation();e.preventDefault();cambiarPasaje(e.key==='ArrowRight'?1:-1)
 }
 el.ontouchstart=e=>{origenGesto=e.touches.length===1?e.touches[0]:null}
 el.ontouchend=e=>{
  if(!origenGesto)return
  const fin=e.changedTouches[0],dx=fin.clientX-origenGesto.clientX,dy=fin.clientY-origenGesto.clientY
  origenGesto=null
  // Un toque inmediatamente después de un deslizamiento puede perder el clic
  // sintético en el móvil. Completarlo aquí una vez y cancelar el duplicado.
  const control=e.target.closest('button')||(grabado.contains(e.target)&&grabado)
  if(control&&Math.hypot(dx,dy)<9&&e.cancelable){
   e.preventDefault();control.focus({preventScroll:true});control.click();return
  }
  if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy)){
   if(e.cancelable)e.preventDefault()
   cambiarPasaje(dx<0?1:-1)
  }
 }
 lectura=crearLectura({
  pasajes:lista,fuente:i=>asset(lista[i].pista),conVoz:vozHistorias,
  mostrar,estado:audioUI,
  progreso:f=>leer.style.setProperty('--avance',Math.min(1,f)*360+'deg')
 })
 ocultarHistoria()
 lectura.iniciar(reproducir)
}
function abrir(o,b,reproducir=true){
 if(!o)return
 if(cajon.open)cajon.close()
 if(visor.open)visor.close()
 let p=origen(o)
 if(!p)return
 if(S===p.sala&&(b||O)&&!body.classList.contains('intro')){
  if(!O)retorno={pos,foco:b}
  cancelAnimationFrame(raf);raf=0;target=pos;P=p
 }else if(p!==P||body.classList.contains('intro'))entrar(p.sala,p,false)
 if(o!==O)poses.clear()
 const continua=narra&&!vozEnVisor&&speaking===presentacion(o).texto&&reproducir&&vozHistorias
 limpiarDetalle()
 if(!O)focusPrev=b||document.activeElement
 retirarHistoria()
 if(!continua)silencio()
 target=pos;O=o;vistas.add(P.ruta);save('puno.visita.1',[...vistas]);url(P.ruta+'?pieza='+o.id)
 const r=(espacio?.activa?b:b?.querySelector('.pieza'))?.getBoundingClientRect()
 $('rotulo').hidden=true;sala.inert=true;body.dataset.vista='pieza';detalle.hidden=false
 detalle.scrollTop=0;colocarHistoria(o,reproducir)
 const caja=$('foco')
 caja.innerHTML='<button id="ampliar" aria-label="Ampliar fotografía">'+obra(o,true)+'</button>'
 $('ampliar').onclick=()=>mostrarFoto(o)
 const f=$('ampliar').getBoundingClientRect()
 const enVolumen=usarModelo(o)
 if(enVolumen)enfocarModelo(o)
 if(!quiet&&r&&r.width>1){
  const x=r.x+r.width/2-f.x-f.width/2,y=r.y+r.height/2-f.y-f.height/2,k=Math.min(.94,r.height/f.height)
  caja.animate([{transform:'translate('+x+'px,'+y+'px) scale('+k+')'},{transform:'none'}],{duration:790,easing:'cubic-bezier(.2,.7,.16,1)'})
 }else if(!quiet)caja.animate([{opacity:.15,transform:'scale(.88)'},{opacity:1,transform:'none'}],{duration:490})
 $('datos').innerHTML='<div class="small">'+S.titulo+'　/　'+num(S.paradas.indexOf(P)+1)+'</div><h2>'+o.titulo+'</h2><div class="acciones">'+btn('guardar','','circulo','Guardar pieza')+btn('compartir',icon('share'),'circulo','Compartir enlace')+btn('ana','','glass')+'</div>'
 $('centro').innerHTML=btn('foto',icon('lupa')+(o.fotos.length?'Foto':'Contexto'),'glass',o.fotos.length?'Foto completa':'Fotografías de '+p.titulo)+(o.modelo?btn('modelo',icon('cub')+(o.alternativo?'3D · Isla y balsa':'3D'),'glass','Ampliar maqueta 3D'):'')
 if(ver360(p)&&o.principal){
  $('centro').insertAdjacentHTML('beforeend',btn('tourFicha',globo+'360°','glass','Vista 360° · '+ver360(p).lugar))
  $('tourFicha').onclick=()=>visitaPanoramica(p)
 }
 $('foto').onclick=()=>mostrarFoto(o);if(o.modelo)$('modelo').onclick=()=>mostrarModelo(o)
 $('ana').onclick=toggleGuia
 const favorito=()=>{$('guardar').innerHTML=icon(fav[o.id]?'ok':'guardar');$('guardar').setAttribute('aria-pressed',!!fav[o.id]);$('guardar').title=fav[o.id]?'Retirar de guardados':'Guardar pieza'}
 favorito()
 $('guardar').onclick=()=>{if(fav[o.id])delete fav[o.id];else fav[o.id]={nombre:o.titulo,ruta:o.ruta};save('puno.favoritos',fav);favorito();aviso(fav[o.id]?'Pieza guardada':'Se retiró de guardados')}
 $('compartir').onclick=compartir
 boton('info','Información y piezas '+icon('info'),ficha)
 boton('anterior',icon('volver'),()=>cambiar(-1),'Pieza anterior');boton('siguiente',icon('ir'),()=>cambiar(1),'Pieza siguiente')
 header();if(b||focusPrev!==body)$('back').focus({preventScroll:true})
 // Aprovechar el clic del visitante. La carga de la maqueta es independiente.
 if(reproducir&&vozHistorias&&!continua)guiar(o)
}
function cambiar(d){
 let l=S.paradas.flatMap(v=>v.piezas),n=l[(l.indexOf(O)+d+l.length)%l.length]
 abrir(n)
}
function cerrar(){
 limpiarDetalle()
 if(visor.open)visor.close();if(cajon.open)cajon.close()
 retirarHistoria();silencio();O=null;detalle.hidden=true;body.dataset.vista='sala';sala.inert=false
 $('foco').replaceChildren();$('datos').replaceChildren();poses.clear()
 if(retorno){
  pos=target=retorno.pos;focusPrev=retorno.foco;retorno=null
 }
 P=null;draw(false);header()
 regresando=true;if(focusPrev?.isConnected&&focusPrev!==body)focusPrev.focus({preventScroll:true})
 focusPrev=null;regresando=false
}
async function compartir(){
 const link=location.href
 if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){
  panel('Visita local','<h2>'+O.titulo+'</h2><p>Para abrir esta parada en un teléfono, conecta ambos equipos a la misma red y elige la parada en el panel QR de la computadora.</p>'+(location.protocol==='file:'?'<p>Abre la terminal en la carpeta del museo y ejecuta <b>npm start</b>.</p>':'<a href="/qr" target="_blank" rel="noopener">Abrir panel QR ↗</a>'));return
 }
 try{if(navigator.share){await navigator.share({title:O.titulo,url:link});return}
 await navigator.clipboard.writeText(link);aviso('Enlace local copiado')}
 catch(e){if(e.name!=='AbortError'){panel('Compartir en la misma red','<h2>'+O.titulo+'</h2><input aria-label="Enlace" id="copiar" readonly>');$('copiar').value=link;$('copiar').select()}}
}
function panel(t,html){
 $('etiqueta').textContent=t;interior.innerHTML=html
 if(!cajon.open){cajon.showModal();solPortada()}
 interior.scrollTop=0
 if(!quiet)interior.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:300})
}
cajon.onclick=e=>{if(e.target===cajon&&e.clientX<cajon.getBoundingClientRect().left)cajon.close()}
const row=(o)=>'<button class="item" data-id="'+o.id+'"><span>'+o.titulo+'<small>'+o.sala.titulo+' · '+(o.principal?'Parada':o.fotos.length?'Fotografía':'Estudio 3D')+'</small></span>'+icon(o.fotos.length?'ir':'cub')+'</button>'
function conectar(){interior.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>abrir(piezas.find(o=>o.id===b.dataset.id)))}
const ext=(href,nombre)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+nombre+' ↗</a>'
function ficha(){
 const p=P,o=O,extra=baseAudio(p)+'-pista',local=o.principal&&relatos[extra]
 panel('Ficha de sala','<h2>'+o.titulo+'</h2>'+(o.principal?'<h3>'+p.pregunta+'</h3>':'')+'<p>'+o.texto+'</p>'+(o.principal?'<p>'+p.contexto+'</p>':'<button class="line" id="verParada">Ver '+p.titulo+icon('ir')+'</button>')+
  (o.nota?'<p class="nota">'+o.nota+'</p>':'')+
  '<details><summary>Escuchar y leer el relato</summary><p>'+presentacion(o).texto+'</p>'+btn('leer',icon('sonido')+' Reproducir','oscuro')+(local?btn('pista','Otra pista','line'):'')+'</details><p>'+ext(p.url,p.fuente)+'</p>'+
  '<h3>En esta parada</h3>'+p.piezas.filter(v=>v!==o&&!v.principal).map(row).join('')+
  '<p class="nota">Las fotografías documentan el lugar o la práctica. Las maquetas y los estudios 3D son interpretaciones didácticas.</p>')
 if($('verParada'))$('verParada').onclick=()=>abrir(p)
 $('leer').onclick=()=>{cajon.close();guiar(o)}
 if(local)$('pista').onclick=()=>{cajon.close();hablar(relatos[extra],extra+'.mp3')}
 conectar()
}
function indice360(){
 const todos=Object.entries(visitas)
 const grupos=[...new Set(todos.map(([,v])=>v.grupo))]
 panel('Visitas panorámicas',btn('indice',icon('volver')+'Menú','line')+'<h2>Puno en 360°</h2><p>'+todos.length+' recorridos de Puno360. Necesitas internet para abrirlos.</p><div class="busca">'+icon('lupa')+'<input id="buscarVisita" type="search" aria-label="Buscar una visita" placeholder="Buscar por lugar"></div><div id="seleccion360"></div>')
 $('indice').onclick=menu
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const buscar=()=>{
  const q=norm($('buscarVisita').value)
  const tabla=$('seleccion360')
  tabla.innerHTML=grupos.map(g=>{
   const items=todos.filter(([,v])=>v.grupo===g&&norm(v.lugar+' '+g+' '+(v.lugar==='Plaza Mayor de Puno'?'catedral':'')).includes(q))
   return items.length?'<h3>'+g+'</h3>'+items.map(([k,v])=>'<button class="item" data-visita="'+k+'"><span>'+v.lugar+(k==='arquitectura/catedral'?'<small>Exterior de la Catedral</small>':'')+'</span>'+globo+'</button>').join(''):''
  }).join('')||'<p>No se encontraron visitas.</p>'
  for(let b of tabla.querySelectorAll('[data-visita]'))b.onclick=()=>{
   const r=b.dataset.visita,p=paradas.find(x=>x.ruta===r)
   if(p&&P!==p)entrar(p.sala,p,false)
   visitaPanoramica(p||{ruta:r})
  }
 }
 $('buscarVisita').oninput=buscar;buscar()
}
function menu(){
 panel('Punoverse · Índice','<h2>Salas</h2><div class="busca">'+icon('lupa')+'<input id="buscar" placeholder="Buscar una pieza o un lugar" aria-label="Buscar una pieza o un lugar" type="search"></div><div id="resultados"></div><div id="normal">'+salas.map(s=>'<button data-s="'+s.i+'" class="tema"><small>'+num(s.i+1)+'</small>'+s.titulo+icon('ir')+'</button>').join('')+
 '<div class="lineas">'+btn('sitios360','Visitas 360° '+globo)+btn('catalogo','Todas las piezas '+icon('ir'))+btn('favoritas','Guardados · '+piezas.filter(o=>fav[o.id]).length+icon('guardar'))+btn('opciones','Preferencias '+icon('sol'))+btn('acerca','Sobre el museo '+icon('info'))+btn('casa','Inicio '+icon('volver'))+btn('pantalla',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa '+icon('full'))+'</div><p>'+vistas.size+' de 9 paradas visitadas</p><progress max="9" value="'+vistas.size+'"></progress></div>')
 interior.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>entrar(salas[b.dataset.s]))
 $('sitios360').onclick=indice360
 $('opciones').onclick=ajustes;$('casa').onclick=home;$('acerca').onclick=creditos
 $('pantalla').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();cajon.close()}catch{alert('Utiliza la opción de pantalla completa del navegador.')}}
 const indice=only=>{let l=piezas.filter(o=>!only||fav[o.id]);panel('Colección',btn('indice',icon('volver')+'Menú','line')+'<h2>'+(only?'Guardados':'Todas las piezas')+'</h2>'+(l.length?l.map(row).join(''):'<p>Abre una pieza y pulsa el marcador para guardarla en este navegador.</p>'));$('indice').onclick=menu;conectar()}
 $('favoritas').onclick=()=>indice(true);$('catalogo').onclick=()=>indice(false)
 const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 $('buscar').oninput=e=>{
  let q=norm(e.target.value)
  $('normal').hidden=!!q
  const x=piezas.filter(o=>norm(o.titulo+' '+o.sala.titulo+' '+origen(o).titulo+' '+o.texto).includes(q))
  $('resultados').innerHTML=q?(x.map(row).join('')||'<p>No se encontraron piezas.</p>'):''
  conectar()
 }
}
function ajustes(){
 panel('Preferencias',btn('indice',icon('volver')+'Menú','line')+'<h2>Recorrido</h2><label class="item">Recorrido fotográfico ligero<input type="checkbox" id="ligero"></label><label for="sens">Sensibilidad · <b id="nivel">'+sens+' %</b></label><input type="range" id="sens" min="10" max="100" value="'+sens+'"><label class="item">Reducir movimiento<input id="pausar" type="checkbox"></label><label class="item">Mostrar transcripciones<input id="subtit" type="checkbox"></label>'+btn('reset','Restablecer sensibilidad','line')+'<h3>Controles</h3><p>Arrastra o desliza la rueda para recorrer la sala. Las flechas pasan de una parada a otra. Pulsa una pieza para verla de cerca. Esc cierra la vista activa. La tecla M abre el menú.</p><p>Ana María presenta cada pieza al abrirla. Toca su retrato para repetir la explicación o desliza hacia abajo para escuchar la historia. El botón de sonido activa o silencia la voz. Las ondas horizontales activan el sonido del agua. Al reducir el movimiento se detienen las partículas y las olas.</p><label for="aguaVol">Sonido del lago · <b id="nivelAgua"></b></label><input type="range" min="0" max="100" id="aguaVol">'+btn('reinicio','Reiniciar el progreso de visita','line'))
 $('indice').onclick=menu;$('pausar').checked=quiet;$('subtit').checked=cc
 $('pausar').onchange=e=>{quiet=e.target.checked;save('museo.pausa',quiet);motion();header()}
 $('subtit').onchange=e=>{cc=e.target.checked;save('museo.cc',cc);subtitulo(speaking)}
 $('sens').oninput=()=>{sens=+$('sens').value;$('nivel').textContent=sens+' %';save('punoverse.sensibilidad',sens)}
 $('ligero').checked=lee('puno.foto',false)
 $('ligero').onchange=e=>{save('puno.foto',e.target.checked);if(S){const antes=pos,sel=O;entrar(S,P,!sel);ir(antes,0);if(sel)abrir(sel)}else {cajon.close();solPortada()}}
 $('reset').onclick=()=>{$('sens').value=30;$('sens').oninput()}
 ambiente.conectar($('aguaVol'),$('nivelAgua'))
 $('reinicio').onclick=()=>{vistas.clear();save('puno.visita.1',[]);menu()}
}
function creditos(){
 panel('Proyecto académico',btn('indice',icon('volver')+'Menú','line')+'<h2>Punoverse</h2><h3>Museo virtual de Puno</h3><p>Universidad Nacional del Altiplano de Puno<br>Ingeniería de Sistemas<br>Algoritmos y Estructuras de Datos</p><p>Autor<br>'+ext('https://orcid.org/0009-0003-3055-4178','CURASI ZEVALLOS HANDDY RONALD')+'</p><p>Docente<br>'+ext('https://orcid.org/0000-0003-3314-8768','ALDO HERNÁN ZANABRIA GÁLVEZ')+'</p><h3>La exposición</h3><p>Las siluetas proceden de fotografías con recortes de exposición. Usa «Foto completa» para ver el encuadre original. Las maquetas son interpretaciones. La imagen de fondo del atrio y las decoraciones son interpretaciones artísticas con IA. El disco solar y las primeras tres salas emplean geometría 3D. Ana María es una guía virtual con voz sintética. El sonido de agua es una recreación. Las visitas externas pertenecen a Puno360.</p><details><summary>Fotografías y licencias</summary>'+Object.values(fotos).map(f=>'<p>'+ext(f.url,f.nombre)+'<br>'+f.by+' · '+f.lic+'</p>').join('')+'</details><p class="nota">Texturas e iluminación de Poly Haven. Tipografías Syne y Outfit. Visor con Three.js. Referencia de interacción · '+ext('https://museum.unesco.org/es','Museo Virtual de la UNESCO')+'. Proyecto estudiantil independiente.</p>')
 $('indice').onclick=menu
}


let liberar=()=>{},avanzaFoto,actualVisor=0
function ventanaBase(o,modo,tools='',cambio=null,modelo=false){
 limpiarDetalle()
 liberar();liberar=()=>{};avanzaFoto=null;actualVisor++
 if(vozEnVisor&&speaking)silencio()
 $('variantes').hidden=true
 $('modo').textContent=modo;$('vt').textContent=o.titulo
 ventana.replaceChildren()
 $('mandos').innerHTML=btn('guiaVisor','')+tools+btn('menos',icon('minus'),'','Alejar')+btn('reponer',icon('rotar'),'','Restablecer')+btn('mas',icon('info'),'','Acercar')
 const alternar=$('alternarVista')
 alternar.hidden=!cambio
 alternar.innerHTML=icon(modelo?'lupa':'cub')+'<span>'+(modelo?'Ver foto':'Ver maqueta')+'</span>'
 alternar.onclick=cambio
 alternar.setAttribute('aria-label',modelo?'Ver fotografía completa':'Ver maqueta 3D')
 if(!visor.open)visor.showModal()
 $('guiaVisor').onclick=()=>{if(speaking){silencio();return}guiar(o)}
 subtitulo(speaking)
 audioUI()
}
visor.onclose=()=>{if(visor.open)return;if(vozEnVisor)silencio();ocultarHistoria();$('mandos').replaceChildren();actualVisor++;liberar();liberar=()=>{};ventana.replaceChildren();avanzaFoto=null
 subtitulo(speaking)
 if(usarModelo(O)&&!guiaDetalle)enfocarModelo(O)
}
const usarModelo=o=>o?.modelo&&(!o.fotos.length||!lee('puno.foto',false))
// El primer pasaje de los estudios sin foto muestra la pieza real del visor.
// Si no hay WebGL se conserva la foto contextual con su pie de foto.
function mostrarEstudio(o){
 if(!guiaDetalle||!$('imagenHistoria').hasAttribute('data-modelo'))return
 const vista=guiaDetalle.imagen()
 if(!vista)return
 const foto=$('imagenHistoria'),imagen=$('documentoHistoria')
 foto.classList.add('estudio');imagen.src=vista;imagen.alt=o.titulo
 foto.title='Abrir modelo 3D · '+o.titulo
 foto.setAttribute('aria-label',foto.title)
 $('pieHistoria').textContent=o.titulo+' · Estudio 3D'
}
async function enfocarModelo(o){
 const id=++ticketVista,el=$('foco')
 const vigente=()=>id===ticketVista&&o===O&&!visor.open
 el.innerHTML='<div class="verModelo" id="enMano" aria-label="Arrastra para girar '+o.titulo+'"><span>Preparando vista 3D…</span></div>'
 try{
  let ctrl=await estudio(o,$('enMano'),vigente,true,null,()=>quiet)
  if(vigente()){guiaDetalle=ctrl;mostrarEstudio(o)}else ctrl?.cerrar()
 }catch(e){
  if(!vigente())return
  el.innerHTML='<button id="ampliar" aria-label="Ver fotografía">'+obra(o,true)+'</button>'
  $('ampliar').onclick=()=>mostrarFoto(o)
 }
}
function mostrarFoto(o,k=0,zona=null,clave=o.modelo){
 if(!o.fotos.length)return mostrarFoto(origen(o))
 const n=o.fotos[k],f=fotos[n],max=o.fotos.length
 ventanaBase(o,'Fotografía · '+num(k+1)+' / '+num(max),max>1?btn('prevF',icon('volver'),'','Foto anterior')+btn('nextF',icon('ir'),'','Foto siguiente'):'',o.modelo?()=>mostrarModelo(o,k,clave):null)
 $('credito').innerHTML=ext(f.url,f.nombre)+'　·　'+f.by+'　·　'+f.lic
 let el=new Image();el.draggable=false;el.src=img(n);el.alt=f.nombre;ventana.append(el)
 let x=0,y=0,z=1,puntos=new Map(),d=0
 const pintar=()=>{
  let mx=Math.max(0,(el.width*z-ventana.clientWidth)/2),my=Math.max(0,(el.height*z-ventana.clientHeight)/2)
  x=clamp(x,-mx,mx);y=clamp(y,-my,my)
  el.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
 }
 const zoom=(factor,cx=0,cy=0)=>{let a=z;z=clamp(z*factor,1,6);x=cx+(x-cx)*z/a;y=cy+(y-cy)*z/a;pintar()}
 const coord=e=>{let r=ventana.getBoundingClientRect();return [e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2]}
 $('mas').onclick=()=>zoom(1.42);$('menos').onclick=()=>zoom(1/1.42);$('reponer').onclick=()=>zoom(1/z)
 const mover=e=>{
  if(!puntos.has(e.pointerId))return
  let [a,b]=puntos.get(e.pointerId),[u,v]=coord(e)
  puntos.set(e.pointerId,[u,v])
  if(puntos.size===1){x+=u-a;y+=v-b;pintar()}
  else{let [[h,i],[j,k]]=[...puntos.values()],dist=Math.hypot(h-j,i-k);if(d)zoom(dist/d,(h+j)/2,(i+k)/2);d=dist}
 }
 ventana.onpointerdown=e=>{puntos.set(e.pointerId,coord(e));ventana.setPointerCapture(e.pointerId)}
 ventana.onpointermove=mover;ventana.onpointercancel=ventana.onpointerup=e=>{d=0;puntos.delete(e.pointerId)}
 ventana.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...coord(e))}
 ventana.ondblclick=e=>zoom(z>1?1/z:2.4,...coord(e))
 const puntosFoto=acercamientos[n]||[],turno=actualVisor
 if(puntosFoto.length){
  let zonas=document.createElement('div')
  zonas.id='zonas'
  puntosFoto.forEach(([t,u,v,a])=>{
   const b=document.createElement('button')
   b.textContent=t;b.onclick=()=>{
    z=a;x=(.5-u)*el.width*z;y=(.5-v)*el.height*z
    if(!quiet)el.style.transition='transform .52s cubic-bezier(.15,.7,.25,1)'
    pintar()
    setTimeout(()=>el.style.transition='',540)
   }
   zonas.append(b)
   if(zona===t)el.decode().then(()=>{if(visor.open&&turno===actualVisor&&el.isConnected)b.click()}).catch(()=>{})
  })
  $('mandos').append(zonas)
 }
 window.addEventListener('resize',pintar)
 if(max>1){avanzaFoto=i=>mostrarFoto(o,(k+i+max)%max,null,clave);$('prevF').onclick=()=>avanzaFoto(-1);$('nextF').onclick=()=>avanzaFoto(1)}
 liberar=()=>{window.removeEventListener('resize',pintar);for(let n of ['pointerdown','pointermove','pointerup','pointercancel','wheel','dblclick'])ventana['on'+n]=null}
}
async function mostrarModelo(o,k=0,clave=o.modelo){
 let v
 const alternar=()=>{
  const zona=v?.estado().seleccion
  const destino=correspondencias[clave]?.[zona?.[0]]
  const i=destino?o.fotos.indexOf(destino[0]):-1
  mostrarFoto(o,i>=0?i:k,destino?.[1],clave)
 }
 ventanaBase(o,'Taller · Maqueta 3D','',o.fotos.length?alternar:null,true)
 let id=actualVisor
 if(o.alternativo){
  $('variantes').hidden=false
  for(const [boton,destino] of [['verIsla',o.modelo],['verBalsa',o.alternativo]]){
   const control=$(boton)
   control.setAttribute('aria-pressed',String(clave===destino))
   control.onclick=()=>{if(id===actualVisor&&clave!==destino)mostrarModelo(o,0,destino)}
  }
 }
 $('credito').textContent=o.fotos.length?'Interpretación didáctica · Arrastra para girar y usa la rueda para ampliar':o.texto+'  ·  Arrastra para girar'
 ventana.innerHTML='<span>Preparando la maqueta…</span>'
 try{
  const pasos=detalles[clave]
  if(pasos){
   let grupo=document.createElement('div');grupo.id='zonas';grupo.setAttribute('role','group');grupo.setAttribute('aria-label','Detalles en 3D')
   for(let datos of pasos){
    const b=document.createElement('button');b.textContent=datos[0]
    b.onclick=()=>v?.enfoque(datos)
    grupo.append(b)
   }
   $('mandos').append(grupo)
  }
  if(o.fotos.length&&matchMedia('(pointer:coarse)').matches)$('credito').textContent='Interpretación didáctica · Arrastra para girar y separa dos dedos para acercar.'
  if(clave==='isla_uros')$('credito').textContent='Isla de totora · Distribución interpretativa con una embarcación turística amarilla.'
  if(clave==='lemos')$('credito').textContent='Corte de dos fachadas · Gira la esquina para seguir la celosía de una calle a la otra.'
  if(clave==='balsa')$('credito').textContent='Estudio de totora natural · La fotografía muestra una embarcación turística distinta.'
  function resaltar(zona){
   if(actualVisor!==id)return
   for(const b of document.querySelectorAll('#zonas button'))b.setAttribute('aria-pressed',String(b.textContent===zona?.[0]))
  }
  v=await estudio({...o,modelo:clave},ventana,()=>actualVisor===id&&visor.open,false,poses.get(clave),()=>quiet,resaltar)
  if(!v)return
  resaltar(v.estado().seleccion)
  liberar=()=>{poses.set(clave,v.estado());v.cerrar()};$('mas').onclick=()=>v.zoom(.81);$('menos').onclick=()=>v.zoom(1.24);$('reponer').onclick=v.reset
 }catch(e){if(actualVisor===id){$('zonas')?.remove();ventana.textContent='Se necesita WebGL 2 para girar la maqueta. Puedes seguir explorando las fotografías.';console.warn(e)}}
}
function ruta(){
 const [r,q]=location.hash.slice(1).split('?'),p=paradas.find(p=>p.ruta===r),s=p?.sala||salas.find(s=>s.id===r)
 if(!s){
  home()
  if(r.startsWith('visitas/')&&Object.hasOwn(visitas,r)){url(r+'?visita=360');visitaPanoramica({ruta:r},true)}
  return
 }
 const pieza=new URLSearchParams(q).get('pieza')
 entrar(s,p,!pieza&&!q?.includes('visita=360'))
 if(p&&new URLSearchParams(q).get('visita')==='360'&&ver360(p)){url(p.ruta+'?visita=360');visitaPanoramica(p,true);return}
 if(pieza&&p)abrir(p.piezas.find(o=>o.id===pieza))
}
addEventListener('hashchange',ruta)
addEventListener('keydown',e=>{
 if(en360()||cajon.open||e.altKey||e.ctrlKey||e.metaKey)return
 let d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(visor.open){if(d&&avanzaFoto)avanzaFoto(d);if(e.key.toLowerCase()==='v'&&!$('alternarVista').hidden&&!e.repeat)$('alternarVista').click();return}
 if(e.key.toLowerCase()==='p'&&ver360(P)){visitaPanoramica(P);return}
 if(lectura&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)){
  const abajo=['ArrowDown','PageDown','End'].includes(e.key)
  if(abajo!==enMemoria){
   e.preventDefault();irAHistoria(abajo,true);return
  }
 }
 if(lectura&&enMemoria&&d){
  e.preventDefault();$(d>0?'historiaSiguiente':'historiaAnterior').click();return
 }
 if(e.key==='Escape'){if(lectura&&enMemoria)irAHistoria(false,true);else if(O)cerrar();else if(S)home();return}
 if(e.key.toLowerCase()==='m'){menu();return}
 if(d){e.preventDefault();if(O)cambiar(d);else if(S)paso(d);else carrusel(slide+d)}
})
bienvenida(()=>quiet)
ruta()

