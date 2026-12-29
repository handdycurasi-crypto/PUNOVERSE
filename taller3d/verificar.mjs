// Prueba de desarrollo. Se ejecuta con npm run verificar3d después de npm ci.
import * as T from 'three'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {patrimonio} from '../patrimonio.js'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const add=(g,h,m,x,y,z)=>{const obj=new T.Mesh(h,m);obj.position.set(x,y,z);g.add(obj);return obj}
const box=(g,m,x,y,z,w,h,d)=>add(g,new T.BoxGeometry(w,h,d),m,x,y,z)
const col=(g,m,x,y,z,r,h)=>add(g,new T.CylinderGeometry(r,r,h,20),m,x,y,z)
const ring=(g,m,x,y,z,r,d)=>add(g,new T.TorusGeometry(r,d,8,32),m,x,y,z)
const group=(g,x,y,z)=>{const a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
const mapa=ruta=>{assert(fs.existsSync(ruta));return new T.Texture()}
const modelos=patrimonio(T,add,box,col,ring,null,group,mapa,new T.MeshStandardMaterial())
for(const [nombre,fn] of Object.entries(modelos)){
 const local=new T.Group()
 fn(local)
 const mats=new Set()
 let triangulos=0
 local.traverse(m=>{
  if(!m.isMesh)return
  const g=m.geometry
  mats.add(m.material)
  for(const c of ['normal','uv','position']){
   assert(g.attributes[c].array.every(Number.isFinite),nombre+' · '+c)
   assert.equal(g.attributes[c].count,g.attributes.position.count)
  }
  if(g.index)assert(g.index.array.every(i=>i<g.attributes.position.count))
  triangulos+=(g.index?.count??g.attributes.position.count)/3
 })
 const caja=new T.Box3().setFromObject(local)
 assert(caja.getSize(new T.Vector3()).toArray().every(x=>x>1))
 if(nombre==='arco'){
  for(const x of [0,.83,-.83])for(const y of [1,2.2,3.05]){
   const r=new T.Raycaster(new T.Vector3(x,y,3),new T.Vector3(0,0,-1))
   assert.equal(r.intersectObject(local,true).length,0,'El paso debe quedar libre')
  }
 }
 console.log('Referencia por código',nombre,triangulos,'triángulos,',mats.size,'materiales')
}
for(const f of ['chullpa','balsa']){
 const b=fs.readFileSync('modelos/'+f+'.glb'),n=b.readUInt32LE(12)
 const glb=JSON.parse(b.subarray(20,20+n))
 const inicio=28+n
 assert.equal(inicio+glb.buffers[0].byteLength,b.length)
 for(const v of glb.bufferViews)assert(inicio+v.byteOffset+v.byteLength<=b.length)
 const leer=i=>{
  const a=glb.accessors[i],v=glb.bufferViews[a.bufferView]
  const tipo=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType]
  const l=a.count*({SCALAR:1,VEC2:2,VEC3:3,VEC4:4})[a.type]
  assert.equal(l*tipo.BYTES_PER_ELEMENT,v.byteLength)
  return new tipo(b.buffer,b.byteOffset+inicio+v.byteOffset,l)
 }
 let tri=0
 for(const p of glb.meshes[0].primitives){
  const nv=glb.accessors[p.attributes.POSITION].count,idx=leer(p.indices)
  assert(idx.every(i=>i<nv));assert.equal(idx.length%3,0);tri+=idx.length/3
  for(const id of Object.values(p.attributes)){
   assert.equal(glb.accessors[id].count,nv)
   assert(leer(id).every(Number.isFinite))
  }
  const n=leer(p.attributes.NORMAL)
  for(let i=0;i<n.length;i+=3)assert(Math.abs(Math.hypot(n[i],n[i+1],n[i+2])-1)<.001)
 }
 console.log(f,tri,'triángulos,',glb.materials.length,'materiales')
}

await import('./importados.mjs')
