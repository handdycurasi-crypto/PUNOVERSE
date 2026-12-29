# Maquetas de Lago 1.2

## Copias para el museo

Las dimensiones están expresadas en unidades de cada malla en el orden X, Y, Z. Son medidas del modelo. Las proporciones históricas y las distancias en el territorio son aproximaciones.

| Ficha | Archivo recibido | Archivo en modelos | Original (bytes) | Web (bytes) | Triángulos | Dimensiones |
|---|---|---|---:|---:|---:|---|
| arquitectura-06 | arco_deustua.glb | arco.glb | 17 033 128 | 9 065 512 | 94 364 | 9,365 × 10,321 × 11,166 |
| arquitectura-07 | balcon_conde_de_lemos.glb | lemos.glb | 15 455 796 | 7 907 880 | 79 992 | 17,814 × 8,941 × 15,355 |
| lago-01 | isla_de_los_uros.glb | isla_uros.glb | 15 914 652 | 9 928 028 | 113 482 | 32,700 × 7,086 × 32,700 |

El conjunto pasa de 48 403 576 a 26 901 420 bytes. La reducción es del 44,4 %. Las copias conservan 287 838 triángulos. Se compararon matrices, posiciones, índices y coordenadas UV con la entrega original. Coinciden en las 74 primitivas. Se eliminaron duplicados, se cuantizaron normales, tangentes y colores de vértice a ocho bits y se recomprimieron los JPEG grandes con un ancho máximo de 1536 px. Los PNG se conservaron. El cambio puede suavizar texturas muy ampliadas. Three.js lee KHR_mesh_quantization sin instalar un decodificador adicional.

El Arco tiene 18 mallas y 3 mapas. El Balcón tiene 21 mallas y 12 mapas. La isla conserva 24 mallas y 16 mapas únicos tras la deduplicación. Plataforma, Viviendas, Vegetacion, Embarcacion y Agua son los cinco grupos de la isla. La superficie tiene una ondulación leve alrededor del nivel local Y = 0. El frente del GLB mira hacia +Z.

## Archivos efectivos

| Archivo | Uso | Bytes | SHA-256 |
|---|---|---:|---|
| arco.glb | Parada Arco Deustua | 9065512 | 1894af1a5afd50c49d5e277c98248c5f4755acd41cef4e49a67c8fd4b6c0536a |
| balsa.glb | Vista Balsa de la misma ficha | 5562588 | ae0663f8ff060817a141fda957c95de2aa6b9830c3d3c8328f476a86b69ef34a |
| catedral.glb | Catedral protegida | 5320572 | 4517a1bc79aa23347137329adf7d82064f736356931dd705f7e2928672d47ad3 |
| chullpa.glb | Sillustani | 3299680 | 0df5cdc835e48096507cb2bdc4a8cb5c6072751dd57bddd5ac50efbfffd18c35 |
| dovela.glb | Dovela con flor | 2376376 | 788eae55bd95c5bda26212069ebb1a59824aaf8f30ec6dfab7b2b86efa4c08d6 |
| hiladas.glb | Hiladas de piedra | 2992020 | 9d7be73633b38a82c9bc0b054555a091ac2e20139de9f0dde6dc75fa1a4e21e1 |
| isla_uros.glb | Parada Islas de los Uros | 9928028 | 048df34ca4a8d6eaa2360154947ba86380ca9a8c57fc21f01c879e4d5df37ecd |
| lemos.glb | Parada Balcón del Conde de Lemos | 7907880 | 1d9b5059794f1b043227864b164d5719f3292d81483250ee98e62f8138de5391 |
| totora.glb | Haz de totora | 1948688 | 02094dd1c1cbd4895ce17991109a716cebcdd3ee2396d94f34cdf412c7b1e761 |

El archivo catedral-base.glb en taller3d es una referencia del generador histórico. El museo sirve únicamente los nueve GLB de modelos. Las otras doce vistas se generan por código, incluyendo dos aldabas. Las tres copias originales de trabajo y los maestros de Blender quedan fuera del paquete web.

Las referencias y licencias están en CREDITOS.md. El comparador utiliza las capturas 1 para el Balcón, 2 para el Arco, 3 para Sillustani y 4 para los Uros. En la carpeta comparativa, p identifica la maqueta, s la sala, g el giro y b el reverso.
