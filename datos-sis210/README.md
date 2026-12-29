# PUNOVERSE · Datos del museo virtual

**SIS210 · Segunda unidad · 2026-II**  
Handdy Ronald Curasi Zevallos · Universidad Nacional del Altiplano de Puno

El conjunto principal contiene 42 fichas culturales de cinco salas del museo. Las nueve paradas agrupan 33 fichas complementarias. La unidad de registro es una ficha, por lo que un mismo lugar puede aparecer en varias filas.

| Sala | Fichas |
|---|---:|
| Arquitectura | 16 |
| Arqueología | 5 |
| Lago Titicaca | 5 |
| Danzas | 8 |
| Festividades | 8 |
| **Total** | **42** |

## Entrega

- **Archivo 2** contiene los cinco archivos originales del catálogo digital. Consulta [Procedencia](PROCEDENCIA.md) para identificar la versión y las fuentes.
- **Archivo 3** incluye esos insumos, [el script](preparar.mjs), [el diccionario](DICCIONARIO.md) y las siete tablas de [procesado](procesado) en CSV y en un único JSON. Para ver las piezas empieza por [fichas.csv](procesado/fichas.csv).

## Reproducir la preparación

Extrae el archivo 3 completo. Abre una terminal en la carpeta que contiene `preparar.mjs` y ejecuta con Node.js 24.

```sh
node preparar.mjs
```

El script funciona sin instalar paquetes ni conectarse a internet. Lee los módulos del museo y sus dos JSON, agrupa las piezas por parada y conserva las fuentes de contexto. Normaliza los textos en Unicode NFC y elimina espacios sobrantes en los extremos. Comprueba claves, cantidades, referencias, coordenadas y formato de enlaces. Los valores ausentes se mantienen vacíos. Al finalizar regenera los CSV y el JSON dentro de `procesado` sin modificar los insumos.

## Interpretación

Las 42 fichas cubren una selección didáctica del patrimonio de Puno. Algunas describen detalles de un mismo objeto. Los modelos son aproximaciones visuales. Una consulta de las fuentes históricas debe partir del enlace de cada parada. Las panorámicas son externas y su disponibilidad puede variar.
