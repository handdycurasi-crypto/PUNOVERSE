// PUNOVERSE · Lago 1.2 · SIS210. Ejecutar con Node.js 24 desde cualquier directorio.
import assert from 'node:assert/strict'
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs'
import {salas, paradas, piezas, origen, guias, puntos} from './original/contenido.js'
import visitas from './original/visitas.cjs'

const ruta = archivo => new URL(archivo, import.meta.url)
const leer = archivo => JSON.parse(readFileSync(ruta('original/' + archivo), 'utf8'))
const fotos = leer('fotografias.json')
const relatos = leer('relatos.json')
const limpio = x => typeof x === 'string' ? x.normalize('NFC').trim() : x ?? null
const idFoto = n => 'f' + n
const verificarURL = x => assert.equal(new URL(x).protocol, 'https:')
const unica = lista => assert.equal(new Set(lista).size, lista.length, 'Clave duplicada')
const codigos = new Set(piezas.map(p => p.id))
const clavesFotos = new Set(Object.keys(fotos).map(idFoto))

// Comprobar los registros antes de escribir. Una inconsistencia interrumpe la ejecución.
assert.deepEqual([salas.length, paradas.length, piezas.length, codigos.size], [5,9,42,42])
unica(salas.map(s => s.id))
unica(paradas.map(p => p.ruta))
for (const p of piezas) {
  const principal = origen(p)
  assert(principal && principal.sala.id === p.sala.id && p.titulo && p.texto)
  verificarURL(principal.url)
  unica(p.fotos)
  for (const n of p.fotos) assert(clavesFotos.has(idFoto(n)))
}
for (const f of Object.values(fotos)) {
  verificarURL(f.url)
  assert(f.nombre && f.by && f.lic && f.w > 0 && f.h > 0)
}
for (const s of salas) assert(clavesFotos.has(idFoto(s.fondo)))
for (const v of Object.values(visitas)) { verificarURL(v.pagina); verificarURL(v.visor) }

// Una fila por ficha. Los complementos heredan la referencia contextual de su parada.
const fichas = piezas.map(p => {
  const q = origen(p)
  return {
    id_ficha:p.id, id_sala:p.sala.id, id_parada:q.id, tipo:p.principal?'principal':'complemento',
    titulo:p.titulo, descripcion:p.texto, pregunta:p.pregunta, contexto:p.contexto,
    ruta:p.ruta, fuente_parada:q.fuente, url_fuente:q.url,
    modelo:p.modelo, modelo_alternativo:p.alternativo, nota:p.nota
  }
})
const listadoSalas = salas.map(s => ({
  id_sala:s.id, nombre:s.titulo, lema:s.lema, descripcion:s.texto, id_foto_fondo:idFoto(s.fondo)
}))
const fotografias = Object.entries(fotos).map(([n,f]) => ({
  id_foto:idFoto(n), titulo:f.nombre, autor:f.by, licencia:f.lic, url_original:f.url,
  ancho_px:f.w, alto_px:f.h, archivo_web:'arte/f'+n+'.webp'
}))
const relaciones = piezas.flatMap(p => p.fotos.map((n,i) => ({
  id_ficha:p.id, id_foto:idFoto(n), orden:i+1
})))
const enfoques = Object.entries(puntos).flatMap(([n,lista]) => {
  assert(clavesFotos.has(idFoto(n)))
  return lista.map(([detalle,x,y,zoom],i) => {
    assert(x>=0 && x<=1 && y>=0 && y<=1 && zoom>1)
    return {id_foto:idFoto(n), orden:i+1, detalle, x, y, zoom}
  })
})
const panoramas = Object.entries(visitas).map(([ruta,v]) => ({
  ruta, lugar:v.lugar, grupo:v.grupo, url_pagina:v.pagina, url_visor:v.visor
}))
// La pista del Arco se guarda como "deustua-pista" y su ruta usa "arco".
const guiones = paradas.map(p => ({
  clave:p.slug, id_ficha:p.id, tipo:'guia', texto:guias[p.slug]
}))
for (const [clave,texto] of Object.entries(relatos)) {
  const slug = clave.replace(/-pista$/, '').replace(/^deustua$/, 'arco')
  const id_ficha = codigos.has(clave) ? clave : paradas.find(p=>p.slug===slug)?.id
  assert(codigos.has(id_ficha))
  guiones.push({clave, id_ficha, tipo:codigos.has(clave)?'complemento':'pista', texto})
}
assert(guiones.every(g=>g.texto))
unica(guiones.map(g=>g.clave))
assert.deepEqual([fotografias.length,enfoques.length,panoramas.length,guiones.length],[28,26,18,46])
assert.equal(fichas.filter(f=>f.modelo).length,20)
assert.equal(fichas.filter(f=>f.tipo==='complemento').length,33)

const tablas = {fichas,salas:listadoSalas,fotografias,ficha_foto:relaciones,acercamientos:enfoques,panoramas,guiones}
const salida = (f,datos) => writeFileSync(ruta('procesado/'+f),datos,'utf8')
const celda = v => '"' + String(v ?? '').replaceAll('"','""') + '"'
mkdirSync(ruta('procesado/'), {recursive:true})
for(const [nombre,filas] of Object.entries(tablas)) {
  const campos=Object.keys(filas[0])
  for(const fila of filas) {
    assert.deepEqual(Object.keys(fila),campos)
    for(const c of campos) fila[c]=limpio(fila[c])
  }
  const datos=[campos,...filas.map(f=>campos.map(c=>f[c]))]
  salida(nombre+'.csv','\uFEFF'+datos.map(f=>f.map(celda).join(',')).join('\r\n')+'\r\n')
  console.log(nombre,filas.length)
}
salida('catalogo.json',JSON.stringify(tablas,null,2)+'\n')
