const fs=require('node:fs'),esbuild=require('esbuild')
const tipos={webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',ttf:'font/ttf',woff2:'font/woff2',hdr:'application/octet-stream',glb:'model/gltf-binary'}
const files=[...['arte','modelos'].flatMap(d=>fs.readdirSync(d).map(f=>d+'/'+f))].filter(f=>tipos[f.split('.').at(-1)])
let code=esbuild.buildSync({entryPoints:['museo.js'],bundle:true,minify:true,write:false,legalComments:'eof',target:'es2021'}).outputFiles[0].text
function read(f){return fs.readFileSync(f,'utf8')}
for(const standalone of [false,true]){
 const assets=Object.fromEntries(files.map(f=>[f,standalone?'data:'+tipos[f.split('.').at(-1)]+';base64,'+fs.readFileSync(f).toString('base64'):f+(f.endsWith('-pista.mp3')?'?voz=ana2':'')]))
 let css=read('estilo.css').replace(/ASSET\(([^)]+)\)/g,(_,f)=>'url("'+assets['arte/'+f]+'")')
 for(const f of Object.keys(assets))if(/ttf|woff2/.test(f))delete assets[f]
 let script='const ASSETS='+JSON.stringify(assets)+';\n'+code.replace(/<\/script/gi,'<\\/script')
 fs.writeFileSync(standalone?'index.html':'red.html',read('plantilla.html').replace('/*ESTILO*/',()=>css).replace('/*MUSEO*/',()=>script))
}
console.log('Compilación completa · '+files.length+' recursos')
