const http=require('node:http'),os=require('node:os'),fs=require('node:fs'),path=require('node:path')
const qr=require('./qr.cjs'),visitas=require('./visitas.cjs')
const sitios={'arquitectura/catedral':'Catedral de Puno','arquitectura/arco':'Arco Deustua','arquitectura/lemos':'Balcón del Conde de Lemos','arqueologia/sillustani':'Sillustani','lago/uros':'Islas de los Uros','danzas/diablada':'Diablada puneña','danzas/morenada':'Morenada puneña','festividades/candelaria':'Santuario de la Candelaria','festividades/altar':'Altar de la Candelaria'}
function redes(){
 try{return Object.values(os.networkInterfaces()).flat().filter(a=>a.family==='IPv4'&&!a.internal&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>a.address)}
 catch{return []}
}
function panel(ips,port){
 const opciones=ips.map(ip=>'<option>'+ip+'</option>').join('')
 const botones=Object.entries(sitios).map(([id,n])=>'<option value="'+id+'">'+n+'</option>').join('')
 let svg={}
 for(const ip of ips)for(const id of [...Object.keys(sitios),...Object.keys(visitas).map(s=>s+'?visita=360')]){
  const url='http://'+ip+':'+port+'/#'+id
  const q=qr(0,'M');q.addData(url);q.make();svg[url]=q.createSvgTag(8,32)
 }
 return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PUNOVERSE · Acceso QR</title>
 <style>
 @font-face{font-family:Fraunces;src:url(/arte/fraunces.woff2)}@font-face{font-family:Manrope;src:url(/arte/manrope.woff2)}
 *{box-sizing:border-box}body{margin:0;background:#f7efe3;color:#402519;font:15px/1.55 Manrope,system-ui}
 header,main{max-width:974px;padding:0 4%;margin:5vh auto;display:flex;gap:5%;align-items:center;justify-content:space-between}
 header{border-bottom:1px solid #ae77555c;padding-bottom:22px}article{width:50%}
 small{font-size:11px;letter-spacing:.32em;font-weight:bold;color:#8c452b;text-transform:uppercase}header small{font-size:15px;color:inherit}
 h1,h2{font:normal 46px/1.06 Fraunces,Georgia;letter-spacing:-.03em;margin:15px 0 26px}
 select,button,a{display:inline-block;font:inherit;color:inherit;padding:10px 17px;border-radius:30px;border:1px solid #ab8067;background:transparent;text-decoration:none}
 select{width:100%;margin:5px 0 15px;cursor:pointer}button,a{cursor:pointer;font-size:14px;margin:4px 2px}header a,#todos{background:#583526;color:white}button:hover,a:hover{background:#994c30;color:white}
 figure{margin:0;text-align:center;width:45%;border:1px solid #a3765333;border-radius:14px;background:#fffcf6;padding:24px 14px;box-shadow:0 9px 48px #3c271411}
 figure h2{font-size:29px;margin:12px auto}svg{width:min(35vh,100%);height:auto;border-radius:3px}#qr{margin:12px auto}p{margin:10px 0 24px}code{display:block;font-size:13px;overflow-wrap:anywhere}
 #hoja{display:none}
 @media(max-width:720px){main{display:block;margin-top:22px}header{margin:20px auto}article,figure{width:100%}figure{margin-top:15px}h1{font-size:35px}}
 @page{size:A4 portrait;margin:10mm}
 @media print{body{background:white;color:black}header,article,button,a,body.multiple main{display:none}main{display:block;margin:0;padding:0}figure{margin:auto;border:1px dashed #888;border-radius:0;box-shadow:none}main figure{width:120mm;padding:10mm}body.multiple #hoja{display:grid;grid-template-columns:repeat(3,1fr)}#hoja figure{padding:6mm 2mm;width:100%;height:84mm;break-inside:avoid}#hoja svg{width:47mm;height:47mm}#hoja h2{font:bold 11pt/1.15 Georgia;margin:1mm auto;height:12mm;display:grid;place-items:center}small{color:black;font-size:8pt}#hoja span{display:block;font-size:8pt}}
 </style>
 <header><small>PUNOVERSE</small><a href="/">Abrir museo →</a></header>
 <main><article><small>Acceso local</small><h1>Visita desde el teléfono</h1>
 ${ips.length?'<label>Parada<select id="site">'+botones+'</select></label><label id="entrada"><input type="checkbox" id="ir360"> Elegir entre 18 visitas 360° de Puno360 <small> · Con internet</small></label><label>Dirección de la computadora<select id="ip">'+opciones+'</select></label><p>Conecta ambos equipos a la misma red privada. Escanea el código con la cámara del teléfono y deja la terminal abierta.</p><button id="todos">Imprimir las 9 paradas del museo</button><button id="uno">Imprimir esta</button><button id="descargar">Descargar SVG</button></article><figure><small>Punoverse</small><h2 id="name"></h2><div id="qr"></div><code></code></figure>':'<p>Conecta la computadora a una red privada o al punto de acceso del teléfono y reinicia el servidor para generar tus códigos. Puedes abrir el museo en esta computadora.</p></article>'}
 </main><section id="hoja"></section>
 <script>const lista=${JSON.stringify(svg)},$=id=>document.getElementById(id),sitio=$('site'),red=$('ip')
 function base(){return 'http://'+red.value+':${port}/#'}
 const modo=$('ir360')
 const museo=${JSON.stringify(sitios)},tours=${JSON.stringify(Object.fromEntries(Object.entries(visitas).map(([k,v])=>[k,v.lugar])))}
 const destino=()=>base()+sitio.value+(modo.checked?'?visita=360':'')
 function cambiar(){
  const prev=sitio.value, datos=modo.checked?tours:museo
  sitio.replaceChildren(...Object.entries(datos).map(([k,n])=>new Option(n,k)))
  if(datos[prev])sitio.value=prev
  $('todos').textContent=modo.checked?'Imprimir las 18 visitas 360°':'Imprimir las 9 paradas del museo'
  mostrar()
 }
 function mostrar(){
  const url=destino();$('name').textContent=sitio.selectedOptions[0].text+(modo.checked?' · 360°':'')
  $('qr').innerHTML=lista[url];document.querySelector('code').textContent=url
 }
 if(red){
  modo.onchange=cambiar;red.onchange=sitio.onchange=mostrar;cambiar()
  $('descargar').onclick=()=>{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lista[destino()]],{type:'image/svg+xml'}))
   a.download='PUNOVERSE-'+sitio.value.split('/')[1]+(modo.checked?'-360':'')+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  }
  $('todos').onclick=()=>{document.body.classList.add('multiple')
   $('hoja').innerHTML=Array.from(sitio.options,o=>'<figure><small>Punoverse</small><h2>'+o.text+(modo.checked?' · 360°':'')+'</h2>'+lista[base()+o.value+(modo.checked?'?visita=360':'')]+'<span>Escanea para explorar</span></figure>').join('')
   window.print()
  }
  $('uno').onclick=()=>{document.body.classList.remove('multiple');window.print()}
 }
 </script></html>`
}
if(require.main===module){
 const ips=redes(),port=5188
 const control=panel(ips,port)
 const tipos={webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',glb:'model/gltf-binary',hdr:'application/octet-stream',ttf:'font/ttf',woff2:'font/woff2',html:'text/html; charset=utf-8'}
 const rutas=new Map([['/','red.html'],['/index.html','red.html'],['/red.html','red.html']])
 for(const dir of ['','arte/','modelos/'])for(const nombre of fs.readdirSync(path.join(__dirname,dir))){
  if(/\.(jpg|mp3|hdr|glb|webp|ttf|woff2)$/.test(nombre))rutas.set('/'+dir+nombre,dir+nombre)
 }
 const handler=(req,res)=>{
  const ruta=req.url.split('?')[0]
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
  if(ruta==='/qr'&&req.socket.localAddress==='127.0.0.1'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(control)}
  if(!rutas.has(ruta)){res.writeHead(404);return res.end()}
  const archivo=path.join(__dirname,rutas.get(ruta)),ext=archivo.split('.').pop()
  if(!fs.existsSync(archivo)){res.writeHead(404);return res.end()}
  const size=fs.statSync(archivo).size
  const headers={'Content-Type':tipos[ext],'Cache-Control':ext==='html'?'no-cache':'private,max-age=600','Content-Length':size}
  let start=0,end=size-1,status=200
  if(ext==='mp3'){
   headers['Accept-Ranges']='bytes'
   const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
   if(m){
    start=Number(m[1]);end=m[2]?Math.min(end,Number(m[2])):end
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
    status=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+size;headers['Content-Length']=end-start+1
   }
  }
  res.writeHead(status,headers)
  if(req.method==='HEAD')return res.end()
  fs.createReadStream(archivo,{start,end}).on('error',()=>res.destroy()).pipe(res)
 }
 for(const ip of ['127.0.0.1',...new Set(ips)]){
  http.createServer(handler).on('error',e=>console.error('Error en '+ip+' '+e.code+' · Revisa si ya abriste el servidor.')).listen(port,ip,()=>{
   console.log('http://'+ip+':'+port+(ip==='127.0.0.1'?'/qr':'/'))
   if(ip==='127.0.0.1'&&process.argv.includes('--abrir')){
    const url='http://127.0.0.1:5188/qr'
    const cmd=process.platform==='win32'?['explorer.exe',url]:['xdg-open',url]
    require('node:child_process').spawn(cmd[0],[cmd[1]],{stdio:'ignore'}).on('error',()=>console.log('Abre '+url))
   }
  })
 }
 console.log('Para terminar, pulsa Ctrl+C. Solo se comparte el museo en la red privada.')
}
module.exports={panel}
