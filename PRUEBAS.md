# PUNOVERSE · Control de entrega

**Lago 1.2 · 29 de diciembre de 2026**

Se ensayó en Linux virtualizado con procesador AMD EPYC, Node.js 24.24.0, Chromium 138.0.7204.0 automatizado y WebGL 2 por software mediante SwiftShader. Las pruebas de pantalla y gestos utilizan emulación. El código de la aplicación y los recursos se incluyen en el ZIP. Las herramientas de automatización y las instalaciones de desarrollo se excluyeron.

## Resultados

| Prueba | Resultado | Evidencia o alcance |
|---|---|---|
| Reinstalación | Correcto | npm ci y npm run build reprodujeron index.html y red.html sin diferencia de bytes. |
| Integridad | Correcto | npm test verifica catálogo, hash de la Catedral, modelos, 28 fotos, 26 acercamientos de foto, 17 enfoques de maqueta, 42 presentaciones y 60 pasajes de voz, ambiente y recursos de ambas compilaciones. |
| Historias de Arquitectura | Correcto | Se verificaron el acceso desde la maqueta con rueda, teclado y gesto vertical en pantalla táctil emulada, el inicio automático al llegar a la historia, el cambio de época, imagen y texto al finalizar cada pista, las flechas, la pausa, el regreso del visor y la repetición. Se ensayó el avance sin voz en un enlace directo. |
| Modelos en uso | Correcto | npm run verificar3d lee los tres GLB con GLTFLoader, comprueba índices, normales, atributos finitos, dimensiones, referencias de textura y cabeceras de las imágenes integradas. El Arco dejó pasar nueve rayos en cada dirección y bloqueó los de control sobre la coronación. |
| Validación independiente | Correcto | glTF Validator dio cero errores y cero advertencias en cada copia nueva. Hubo mensajes informativos por las dimensiones de algunas texturas. Véase MODELOS.md. |
| Descargas | Correcto | En la portada no se solicitó ningún GLB. En el ensayo de red se pidió una sola vez cada GLB nuevo y la balsa. El Arco abrió con arco.glb y dovela.glb, sin solicitar el Balcón hasta su visita. |
| Visores | Correcto | Se abrieron las 20 fichas con 3D y la variante Balsa. Se probaron los 17 detalles y la ida y vuelta con V. Entre Isla y Balsa se conservó la selección independiente. |
| Visita | Correcto | Se recorrieron las nueve paradas. Se buscó “balcon” sin tilde, se guardó la ficha y se recuperó desde Guardados. Se verificaron menú, flechas, Esc y botones. |
| Posición de la sala | Correcto | En 1280 × 800 se arrastró de X = 700 a X = 457 con sensibilidad del 15 %, 30 % y 50 %. El expositor se desplazó 71,94, 144,28 y 241,39 px. Tras abrir y cerrar la ficha volvió a la misma coordenada, con diferencia de 0 px. |
| Voz y ambiente | Correcto | Se observó avance del tiempo de reproducción y texto visible en bienvenida, Catedral, sirena, Arco, Balcón y Uros. El volumen del lago bajó de más de 0,42 a menos de 0,18 durante la narración y se recuperó al detenerla. Las otras pistas se validaron como archivos. |
| Sin conexión | Correcto | Se abrió index.html desde disco con la red del navegador deshabilitada. Se probaron los tres modelos, Balsa, fotografías, zoom, información, bienvenida, modo ligero y el aviso de conexión de Puno360. |
| Alternativa fotográfica | Correcto | Se simuló la falta de WebGL 2. El visor informó de la limitación y permitió pasar a la foto del Arco. |
| Servidor | Correcto | npm start funcionó sin compilar. El panel local respondió HTTP 200 y una petición parcial de audio devolvió 206. |
| QR | 27 de 27 | Se generó el panel para una dirección privada de ejemplo, 192.168.2.33. Se rasterizaron los SVG y se decodificaron con jsQR. Las URL coincidieron con las nueve paradas y las 18 visitas de calle. |
| Puno360 | Enlaces comprobados | Se verificaron las rutas, direcciones HTTPS, correspondencia QR y mensaje sin red. No se confirmó la disponibilidad en vivo del proveedor. |
| Presentación | Correcto | Se abrieron las imágenes de los 13 pares de COMPARAR.html y los tres accesos al comparador de GUIA.html. |
| Taller | Correcto | En una copia separada se ejecutó npm run modelos. Los candidatos se guardaron en taller3d/salida y ambas maquetas publicadas quedaron intactas. |

## Pantallas y controles

- **390 × 844.** Se abrieron las tres paradas, las fichas y los visores. Se probaron pulsaciones táctiles, pinza, el cambio Isla/Balsa, los detalles y la vuelta desde la foto. El visor y sus controles no presentaron desbordamiento en las tres aperturas. Véanse [isla](pruebas/uros-movil.jpg), [amarres](pruebas/amarres-movil.jpg) y [celosía](pruebas/celosia-movil.jpg).
- **1920 × 1200.** Prueba con movimiento habilitado. Véanse [reverso](pruebas/reverso-escritorio.jpg), [ménsulas](pruebas/mensulas-escritorio.jpg) y [embarcación](pruebas/balsa-turistica-escritorio.jpg). El aula puede tener una relación de pantalla distinta.
- **1280 × 800.** Las tomas de las tres nuevas maquetas y sus salas están incorporadas en [COMPARAR.html](COMPARAR.html). Para revisar cada modelo por separado, pulsa Antes y Después.

## Peso y rendimiento

Se usa 1 MB = 1 000 000 bytes. El paquete contiene tanto los recursos editables como una copia autónoma del museo.

| Archivo | Lago 1.1 | Lago 1.2 |
|---|---:|---:|
| index.html | 65,31 MB | 101,18 MB |
| red.html | 0,920 MB | 0,924 MB |
| ZIP de entrega | 82,30 MB | 117,09 MB |

La versión de red solicita los recursos por separado. Las cifras siguientes son observaciones de desarrollo en la máquina virtual. Sirven para identificar operaciones costosas. El rendimiento del equipo físico puede ser diferente.

| Acción | Una pasada |
|---|---:|
| Portada local por HTTP hasta que aparece el botón de entrada | 0,91 s |
| Abrir la ficha del Arco por ruta directa | 4,37 s |
| Abrir la ficha del Balcón por ruta directa | 5,59 s |
| Abrir la ficha de los Uros por ruta directa | 6,85 s |

Con movimiento reducido y 1280 × 800, se midió desde el cambio de ruta hasta detectar la sala 3D y el lienzo de la ficha, dejando dos ciclos de dibujo. Las tres fichas se abrieron en ese orden en la misma sesión. No se midió el tiempo de descarga desde una red móvil.

En el ensayo de 1920 × 1200, el navegador informó de 6,9 MB de memoria JavaScript usada en la portada y 9,1 MB después de Uros, Balcón y Arco. La memoria de almacenamiento auxiliar informada por Chromium pasó de 10,3 a 33,3 MB. Son instantáneas de Runtime.getHeapUsage. Excluyen parte de la memoria nativa y de gráficos.

El giro fue lento con gráficos por software. En la versión final, durante un arrastre de 16 pasos del Arco, el búfer pasó de 1789 × 992 a 1004 × 557 y volvió a 1789 × 992 al soltar. La interacción automatizada duró 9,24 s en esa máquina. El resultado incluye la espera del navegador y la automatización. Queda por medir la tasa de fotogramas en equipos físicos.

## Ensayo pendiente en el aula

1. En la laptop con Intel UHD y, si está disponible, en la PC con GTX 1660 SUPER, usar la resolución nativa. Abrir el navegador con aceleración gráfica, recorrer tres salas y registrar los fotogramas por segundo durante diez segundos de giro. Repetir con movimiento reducido. Usar la visita fotográfica si hiciera falta.
2. En la red del aula, iniciar el servidor, abrir el panel QR en la computadora y escanear desde un teléfono. Probar la entrada de Uros, el gesto de pinza y el regreso. Si la red aísla dispositivos, usar un punto de acceso privado.
3. Comprobar con el proyector la legibilidad, la salida de audio y el volumen de la narración. Abrir una visita Puno360 con internet y conservar el archivo autónomo como respaldo.
