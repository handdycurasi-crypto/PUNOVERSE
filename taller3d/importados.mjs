// Verifica las mallas GLB que realmente leen la galería y el visor.
// Para Node, validamos los mapas binarios aparte y cargamos la misma geometría
// con GLTFLoader sin tener que instalar un lienzo o un navegador.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const modelos={
 arco:[94364,18,3,[9.36,10.32,11.17]],
 lemos:[79992,21,12,[17.8,8.94,15.35]],
 isla_uros:[113482,24,16,[32.7,7.086,32.7]]
}
for(const [nombre,[total,mallas,mapas,dimensiones]] of Object.entries(modelos)){
 const b=fs.readFileSync(new URL('../modelos/'+nombre+'.glb',import.meta.url))
 const fin=20+b.readUInt32LE(12),j=JSON.parse(b.subarray(20,fin)),bin=b.subarray(fin+8)
 assert.equal(j.buffers.length,1);assert(!j.buffers[0].uri)
 assert.equal(j.meshes.length,mallas);assert.equal(j.images.length,mapas)
 assert.equal(b.readUInt32LE(fin),bin.length)
 assert(j.extensionsRequired.includes('KHR_mesh_quantization'))
 for(const v of j.bufferViews)assert((v.byteOffset||0)+v.byteLength<=bin.length)
 for(const t of j.images){
  const v=j.bufferViews[t.bufferView]
  assert(v&&!t.uri&&v.byteLength>1000)
  const a=v.byteOffset||0
  assert.equal(bin.subarray(a,a+3).toString('hex'),({'image/png':'89504e','image/jpeg':'ffd8ff'})[t.mimeType])
 }
 for(const m of j.materials){
  const pbr=m.pbrMetallicRoughness
  if(!pbr.metallicRoughnessTexture)assert(m.name==="Vidrio"&&Number.isFinite(pbr.roughnessFactor))
  for(const t of [m.normalTexture,pbr.baseColorTexture,...(pbr.metallicRoughnessTexture?[pbr.metallicRoughnessTexture]:[])])assert(j.images[j.textures[t.index].source])
 }
 // Conserva los offsets, los índices, los atributos y las matrices originales.
 for(const mesh of j.meshes)for(const p of mesh.primitives)delete p.material
 for(const k of ['materials','images','textures','samplers'])delete j[k]
 const data=Buffer.alloc(fin-20,32);const cabecera=Buffer.from(JSON.stringify(j))
 assert(cabecera.length<=data.length);cabecera.copy(data)
 assert.equal(data.length,fin-20);data.copy(b,20)
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 let tri=0
 const vec=new T.Vector3()
 scene.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,idx=g.index,n=g.attributes.position.count
  assert(idx&&idx.count%3===0&&idx.array.every(i=>i<n));tri+=idx.count/3
  for(const [clave,dim] of Object.entries({normal:3,position:3,uv:2,tangent:4,color:4})){
   const a=g.attributes[clave];assert(a&&a.count===n&&a.itemSize===dim,clave)
   for(let k=0;k<n;k++){
    for(let d=0;d<dim;d++)assert(Number.isFinite(a.getComponent(k,d)))
    if(clave==='normal')assert(Math.abs(vec.fromBufferAttribute(a,k).length()-1)<.015)
   }
  }
  o.material.side=T.DoubleSide
 })
 const caja=new T.Box3().setFromObject(scene,true),size=caja.getSize(vec).toArray()
 console.log('GLB',nombre,tri,'triángulos,',mapas,'mapas, dimensiones',size.map(n=>n.toFixed(3)).join(' × '))
 assert.equal(tri,total)
 assert(size.every((v,i)=>Math.abs(v-dimensiones[i])<.08))
 if(nombre==='arco'){
  for(const signo of [-1,1]){
   const incide=(x,y)=>new T.Raycaster(new T.Vector3(x,y,signo*20),new T.Vector3(0,0,-signo)).intersectObject(scene,true).length
   for(const x of [-.83,0,.83])for(const y of [1,2.2,3.05])assert.equal(incide(x,y),0,'Paso obstruido')
   assert(incide(0,8)>0,'Falta la coronación')
  }
 }
 if(nombre==='isla_uros'){
  assert.deepEqual(new Set(scene.children.map(o=>o.name)),new Set(['Plataforma','Viviendas','Vegetacion','Embarcacion','Agua']))
  const agua=new T.Box3().setFromObject(scene.getObjectByName('Agua'),true)
  console.log('Disco de agua · Y superior',agua.max.y)
  assert(Math.abs(agua.max.y)<.1)
  assert(new T.Box3().setFromObject(scene.getObjectByName('Embarcacion'),true).min.z>0)
 }
}
