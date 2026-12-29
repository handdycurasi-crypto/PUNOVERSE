# Diccionario de datos · PUNOVERSE

Cada tabla se entrega como CSV en UTF-8 con BOM, encabezado y separador de coma. El archivo `catalogo.json` contiene las siete tablas como listas con los mismos campos. Un valor ausente se expresa con una celda vacía o `null`. Los códigos de ficha y de foto son texto. Los números de foto conservan los identificadores del museo y pueden presentar saltos.

## Fichas · 42 filas

Una fila representa una parada principal o una de sus piezas complementarias. La clave es `id_ficha`.

| Campo | Tipo | Significado |
|---|---|---|
| id_ficha | Texto | Código único de la ficha, por ejemplo arquitectura-01 |
| id_sala | Texto | Clave de la sala |
| id_parada | Texto | Identificador de la ficha principal. En una parada coincide con id_ficha |
| tipo | Categoría | principal o complemento |
| titulo | Texto | Nombre de la pieza o lugar |
| descripcion | Texto | Contenido para el visitante |
| pregunta | Texto opcional | Pregunta de observación de la parada |
| contexto | Texto opcional | Información adicional de la parada |
| ruta | Texto | Ruta interna que comparten las fichas de la parada |
| fuente_parada | Texto | Institución o referencia de la parada principal |
| url_fuente | URL | Enlace de contexto de la parada. Las piezas de interpretación comparten esta fuente general |
| modelo | Texto opcional | Identificador del modelo o del generador 3D |
| modelo_alternativo | Texto opcional | Segunda maqueta seleccionable en la misma ficha |
| nota | Texto opcional | Aclaración de alcance o limitación del modelo |

## Salas · 5 filas

| Campo | Tipo | Significado |
|---|---|---|
| id_sala | Texto | Clave única de sala |
| nombre | Texto | Nombre visible |
| lema | Texto | Subtítulo de entrada |
| descripcion | Texto | Introducción de la sala |
| id_foto_fondo | Texto | Fotografía empleada como fondo, vinculada a fotografias |

## Fotografías · 28 filas

| Campo | Tipo | Significado |
|---|---|---|
| id_foto | Texto | Clave con prefijo f y número del catálogo original |
| titulo | Texto | Nombre de la fotografía |
| autor | Texto | Autor o nombre de usuario acreditado |
| licencia | Texto | Licencia específica registrada para la imagen |
| url_original | URL | Ficha de origen en Wikimedia Commons |
| ancho_px | Entero | Ancho en píxeles consignado en el catálogo |
| alto_px | Entero | Alto en píxeles consignado en el catálogo |
| archivo_web | Texto | Ruta relativa de la copia WebP en el museo |

## Ficha_foto · 50 filas

Cada fila enlaza una ficha y una fotografía. Las imágenes pueden repetirse entre fichas. La foto f32 se emplea como fondo de sala.

| Campo | Tipo | Significado |
|---|---|---|
| id_ficha | Texto | Identificador de ficha |
| id_foto | Texto | Identificador de la fotografía |
| orden | Entero | Posición de la foto en la ficha desde 1 |

## Acercamientos · 26 filas

| Campo | Tipo | Significado |
|---|---|---|
| id_foto | Texto | Fotografía de referencia |
| orden | Entero | Posición del detalle en la fotografía desde 1 |
| detalle | Texto | Elemento destacado |
| x | Decimal | Posición horizontal entre 0 y 1 en la foto completa |
| y | Decimal | Posición vertical entre 0 y 1 en la foto completa |
| zoom | Decimal | Factor de ampliación |

## Panoramas · 18 filas

| Campo | Tipo | Significado |
|---|---|---|
| ruta | Texto | Clave de navegación de una parada o de una visita independiente |
| lugar | Texto | Nombre del sitio |
| grupo | Texto | Agrupación temática |
| url_pagina | URL | Página de Puno360 |
| url_visor | URL | Acceso externo al reproductor de la panorámica |

## Guiones · 46 filas

Se reúnen 9 guías y 37 textos de relatos. El audio de bienvenida queda fuera de estas dos fuentes de texto.

| Campo | Tipo | Significado |
|---|---|---|
| clave | Texto | Identificador único del guion en los insumos |
| id_ficha | Texto | Ficha a la que se asocia el guion |
| tipo | Categoría | guia para una parada, complemento para una pieza o pista para una narración adicional |
| texto | Texto | Guion del museo |
