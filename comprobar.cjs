// Verificación local sin dependencias externas. Ejecutar con npm test.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
async function comprobar(){
 const {salas,paradas,piezas,puntos,guias,origen}=await import('./contenido.js')
 const {detalles,correspondencias}=await import('./encuadres.js')
 const {presentacion,pasajesDe}=await import('./coleccion.js')
 const conservar=require('node:crypto').createHash('sha256').update(fs.readFileSync('modelos/catedral.glb')).digest('hex')
 assert.equal(conservar,'4517a1bc79aa23347137329adf7d82064f736356931dd705f7e2928672d47ad3','Ha cambiado la Catedral de referencia')
 let cuantas=0
 for(const [modelo,lista] of Object.entries(detalles)){
  const parada=paradas.find(p=>p.modelo===modelo||p.alternativo===modelo)
  assert(parada&&lista.length&&new Set(lista.map(d=>d[0])).size===lista.length)
  for(const [nombre,centro,azimut,altura,campo] of lista){
   assert(centro.length===3&&centro.every(n=>Math.abs(n)<=.5)&&[azimut,altura,campo].every(Number.isFinite)&&campo>0)
   const [foto,encuadre]=correspondencias[modelo][nombre]
   assert(parada.fotos.includes(foto))
   if(encuadre)assert(puntos[foto].some(([s])=>s===encuadre))
   cuantas++
  }
 }
 assert.equal(cuantas,17)
 assert.equal(cuantas-detalles.isla_uros.length,14)
 assert.equal(piezas.length,42)
 assert(fs.existsSync('GUIA.html'))
 const guia=read('GUIA.html')
 for(const slug of ['arco','lemos','uros']){
  const p=paradas.find(x=>x.slug===slug)
  assert(guia.includes('index.html#'+p.ruta+'?pieza='+p.id))
  assert(guia.includes('COMPARAR.html#'+slug))
 }
 assert.equal(fs.readdirSync('modelos').length,9)
 assert(fs.readdirSync('modelos').every(f=>f.endsWith('.glb')))
 for(const doc of [read('plantilla.html'),read('red.html')])assert(doc.includes('id="verIsla"')&&doc.includes('id="verBalsa"'))
 assert.equal(piezas.filter(o=>o.modelo).length,20)
 for(const [id,modelo] of [['arquitectura-06','arco'],['arquitectura-07','lemos'],['lago-01','isla_uros']])assert.equal(paradas.find(p=>p.id===id).modelo,modelo)
 assert.equal(paradas.find(p=>p.slug==='uros').alternativo,'balsa')
 for(const lado of ['antes','despues'])for(const codigo of ['p1','s1','g1','p2','s2','g2','b2','p3','s3','g3','p4','s4','g4']){
  assert(fs.statSync('comparativa/'+lado+'/'+codigo+'.jpg').size>5000)
 }
 assert(read('COMPARAR.html').includes('comparativa/antes/'))
 console.log('Correcto · Catedral original, 17 detalles 3D con referencia y 13 pares de capturas.')
 const {perfiles}=await import('./siluetas.js')
 const fotos=require('./fotografias.json')
 assert.equal(salas.length,5);assert.equal(paradas.length,9)
 assert.equal(piezas.length,new Set(piezas.map(o=>o.id)).size)
 const pagina=read('red.html'), indice=read('index.html')
 // En la descarga de GitHub el índice carga partes locales. La compilación autónoma las incrusta.
 const partes=Array.from(indice.matchAll(/<script src="(offline\/[a-z0-9-]+\.js)"><\/script>/g),m=>read(m[1]))
 const local=[indice,...partes].join('\n')
 for(const html of [indice,pagina]){
  for(const id of ['carga','destellos','exhibicion','bajarHistoria','memoria','subirHistoria','activarHistoria']){
   assert(html.includes('id="'+id+'"'),id)
  }
  assert(html.indexOf('id="exhibicion"')<html.indexOf('id="memoria"'))
  assert(html.includes('aria-controls="memoria"')&&html.includes('aria-controls="exhibicion"'))
 }
 const entradas=new Set(),narraciones=new Set()
 const comprobarPista=(h,coleccion)=>{
  const archivo='arte/'+h.pista
  const grabacion=fs.readFileSync(archivo)
  assert(grabacion.length>21000&&pagina.includes(archivo)&&local.includes(archivo),archivo)
  coleccion.add(require('node:crypto').createHash('sha256').update(grabacion).digest('hex'))
 }
 for(const o of piezas){
  const p=origen(o),intro=presentacion(o),lista=pasajesDe(o)
  assert(intro.texto.length>50,o.titulo)
  comprobarPista(intro,entradas)
  assert.equal(lista.length,3,o.titulo)
  assert.equal(new Set([intro,...lista].map(h=>h.pista)).size,4,o.id)
  assert.equal(new Set([intro,...lista].map(h=>h.texto)).size,4,o.id)
  assert(new Set(lista.map(h=>h.foto)).size>=2,o.id)
  assert.equal(!!lista[0].modelo,!o.fotos.length,o.id)
  for(const [i,h] of lista.entries()){
   if(i>0)assert(lista[i-1].modelo||h.foto!==lista[i-1].foto||h.aumento!==lista[i-1].aumento,'Se repite el encuadre de '+o.titulo)
  }
  for(const h of lista){
   comprobarPista(h,narraciones)
   assert(h.epoca&&h.titulo&&h.texto.length>25&&h.pie)
   assert(Number.isFinite(h.duracion)&&h.duracion>0,h.titulo)
   assert(p.fotos.includes(h.foto)&&fotos[h.foto]?.by)
   if(h.zona)assert(puntos[h.foto]?.some(([nombre])=>nombre===h.zona))
   for(const html of [pagina,indice]){
    assert(html.includes('id="historia"')&&html.includes('id="imagenHistoria"')&&html.includes('id="leerHistoria"'))
    assert(html.includes(h.titulo.replace(/[^\x00-\x7f]/g,c=>'\\x'+c.charCodeAt(0).toString(16).toUpperCase()))||html.includes(h.titulo),h.titulo)
   }
  }
 }
 assert.equal(entradas.size,42)
 assert.equal(narraciones.size,60)
 assert.equal(new Set([...entradas,...narraciones]).size,102)
 console.log('Correcto · 42 presentaciones de Ana María y 42 pedestales con tres pasajes cada uno. Hay 60 pasajes distintos.')
 const {comprobarLectura}=await import('./prueba-lectura.js')
 await comprobarLectura()
 console.log('Correcto · inicio automático, sincronización, pausa, cierre y avance sin sonido.')
 const qr=require('./servidor.cjs').panel(['192.168.2.33'],5188)
 const tours=Object.entries(require('./visitas.cjs'))
 assert.equal(tours.length,18)
 assert.equal(new Set(tours.map(([,v])=>v.visor)).size,tours.length)
 assert.equal(tours.filter(([ruta])=>paradas.some(p=>p.ruta===ruta)).length,4)
 for(const [ruta,visita] of tours){
  assert(paradas.some(p=>p.ruta===ruta)||ruta.startsWith('visitas/'))
  assert(visita.lugar && visita.grupo && visita.visor.startsWith('https://') && visita.pagina.startsWith('https://puno360.com/'))
  assert(qr.includes('http://192.168.2.33:5188/#'+ruta+'?visita=360'))
  assert(pagina.includes(visita.visor)&&local.includes(visita.visor))
 }
 console.log('Correcto · 18 visitas panorámicas y sus rutas QR directas.')
 for(const s of salas)assert(s.paradas.length)
 for(const p of paradas){
  assert(qr.includes('http://192.168.2.33:5188/#'+p.ruta))
  assert(fs.statSync('arte/'+(p.slug==='arco'?'deustua':p.slug)+'-resumen.mp3').size>45000)
  assert(guias[p.slug]&&p.texto&&p.url.startsWith('https://'))
  assert(p.piezas.filter(o=>o.fotos.length).length>=2)
 }
 for(const audio of ['agua','inicio'])assert(fs.statSync('arte/'+audio+'.mp3').size>45000)
 console.log('Correcto · bienvenida, nueve relatos y ambiente local.')
 const relatos=require('./relatos.json')
 const extras=piezas.filter(o=>!o.principal).map(o=>o.id)
 const pistas=['catedral-pista','deustua-pista','lemos-pista','uros-pista']
 assert.deepEqual(Object.keys(relatos).sort(),[...extras,...pistas].sort())
 for(const [id,texto] of Object.entries(relatos)){
  assert(texto.length>25,id)
  assert(fs.statSync('arte/'+id+'.mp3').size>21000,id)
 }
 for(const doc of [pagina,local])assert(!doc.includes('speechSynthesis')&&!doc.includes('SpeechSynthesisUtterance'))
 console.log('Correcto · '+extras.length+' piezas y '+pistas.length+' pistas complementarias con voz local y texto.')
 const modelosNativos=['campana','aldaba','flor','clave','celosia','umbral','cesta','mascara','matraca','candelero','corona']
 for(const o of piezas){
  if(o.perfil)assert.equal(perfiles[o.perfil][0],o.fotos[0])
  for(const n of o.fotos)assert(fotos[n])
  for(const clave of [o.modelo,o.alternativo])if(clave&&!modelosNativos.includes(clave)){
   const b=fs.readFileSync('modelos/'+clave+'.glb')
   assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length)
   const j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
   assert(j.meshes.length>0&&![...j.images||[],...j.buffers].some(r=>r.uri&&!r.uri.startsWith('data:')))
  }
 }
 for(const [n,f] of Object.entries(fotos)){
  assert(f.by&&f.lic&&f.url.startsWith('https://')&&f.w>0)
  assert(fs.statSync('arte/f'+n+'.webp').size>2048)
 }
 for(const [n,pts] of Object.entries(puntos))for(const [name,x,y,z] of pts)assert(fotos[n]&&name&&x>=0&&x<=1&&y>=0&&y<=1&&z>1&&z<=6)
 const tags=[...read('plantilla.html').matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(tags.length,new Set(tags).size)
 let n=0
 for(const d of ['arte','modelos'])for(const f of fs.readdirSync(d)){
  if(/txt$/.test(f))continue; if(f.endsWith('woff2')){assert(qr.includes(d+'/'+f));continue}
  const path=d+'/'+f
  assert(pagina.includes(path),path)
  assert(local.includes(fs.readFileSync(path).toString('base64')),path+' sin incrustar o desactualizado')
  n++
 }
 console.log('Correcto · '+salas.length+' salas, '+paradas.length+' rutas QR, '+piezas.length+' fichas y '+piezas.filter(x=>x.modelo).length+' fichas 3D y una maqueta alternativa.')
 console.log('Correcto · '+Object.keys(fotos).length+' fotos con créditos, '+Object.values(puntos).flat().length+' acercamientos y '+n+' recursos incluidos en ambas compilaciones.')
}
comprobar().catch(e=>{console.error(e);process.exitCode=1})
