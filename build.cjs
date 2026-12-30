const fs=require('node:fs'),esbuild=require('esbuild')
const tipos={webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',ttf:'font/ttf',woff2:'font/woff2',hdr:'application/octet-stream',glb:'model/gltf-binary'}
const files=[...['arte','modelos'].flatMap(d=>fs.readdirSync(d).map(f=>d+'/'+f))].filter(f=>tipos[f.split('.').at(-1)])
let code=esbuild.buildSync({entryPoints:['museo.js'],bundle:true,minify:true,write:false,legalComments:'eof',target:'es2021'}).outputFiles[0].text
function read(f){return fs.readFileSync(f,'utf8')}
for(const standalone of [false,true]){
 const assets=Object.fromEntries(files.map(f=>[f,standalone?'data:'+tipos[f.split('.').at(-1)]+';base64,'+fs.readFileSync(f).toString('base64'):f+(f.endsWith('-pista.mp3')?'?voz=ana2':'')]))
 let css=read('estilo.css').replace(/ASSET\(([^)]+)\)/g,(_,f)=>'url("'+assets['arte/'+f]+'")')
 for(const f of Object.keys(assets))if(/ttf|woff2/.test(f))delete assets[f]
 // La distribución de GitHub abre desde disco sin fetch ni un servidor.
 // Los recursos grandes permanecen separados de la interfaz que se actualiza.
 let partes=''
 if(standalone&&process.argv.includes('--github')){
  fs.mkdirSync('offline',{recursive:true})
  function escribir(nombre,lote){
   const ruta='offline/'+nombre+'.js'
   const datos=Object.fromEntries(lote.map(k=>[k,assets[k]]))
   fs.writeFileSync(ruta,'Object.assign(ASSETS,'+JSON.stringify(datos)+');\n')
   for(const clave of lote)delete assets[clave]
   partes+='<script src="'+ruta+'"></script>\n'
  }
  const modelos=Object.keys(assets).filter(k=>k.startsWith('modelos/'))
  for(let i=0;i<modelos.length;i+=5)escribir('modelos-'+(i/5+1),modelos.slice(i,i+5))
  // Agrupar por formato conserva los demás archivos cuando cambia una fotografía.
  for(const [grupo,patron] of [['historias',/^arte\/historia-.*\.mp3$/],['audio',/\.mp3$/],['fotos',/\.webp$/],['materiales',/\.(jpg|hdr)$/]]){
   let lote=[],peso=0,numero=1
   for(const k of Object.keys(assets).filter(k=>patron.test(k))){
    if(lote.length&&peso+assets[k].length>10500000){
     escribir(grupo+'-'+numero++,lote);lote=[];peso=0
    }
    lote.push(k);peso+=assets[k].length
   }
   if(lote.length)escribir(grupo+'-'+numero,lote)
  }
  if(Object.keys(assets).length)throw Error('Faltan recursos en la distribución local')
 }
 let script='const ASSETS='+JSON.stringify(assets)+(partes?';</script>\n'+partes+'<script>':';\n')+code.replace(/<\/script/gi,'<\\/script')
 fs.writeFileSync(standalone?'index.html':'red.html',read('plantilla.html').replace('/*ESTILO*/',()=>css).replace('/*MUSEO*/',()=>script))
}
console.log('Compilación completa · '+files.length+' recursos')
