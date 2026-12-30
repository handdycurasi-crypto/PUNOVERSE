# PUNOVERSE

Museo virtual del patrimonio cultural de Puno · Lago 1.2

Recorre cinco salas con 42 fichas, audioguías y maquetas interactivas. Abre **GUIA.html** para ir directamente al Arco Deustua, al Balcón del Conde de Lemos o a las islas de los Uros.

## Historia de la arquitectura

En **Arquitectura**, abre la Catedral de Puno, el Arco Deustua o el Balcón del Conde de Lemos. Ana María empieza a narrar al entrar. Cuando termina cada grabación, el pedestal cambia la época, la foto, el título y el texto. El último pasaje queda visible.

- Toca el texto o el botón circular para pausar y continuar. El anillo indica el avance de la narración. Al finalizar puedes repetir la historia.
- Para elegir otra fecha, usa las flechas del pedestal o desliza el dedo. Con el foco en el pedestal también puedes usar las flechas del teclado.
- Toca la foto para ampliarla. Al cerrar el visor, la lectura continúa si estaba en marcha.
- Las barras de sonido permiten silenciar la voz sin detener el avance. Si el navegador bloquea el audio al abrir un enlace directo, toca **Activar voz** para escuchar desde el inicio del pasaje visible.

Las historias, las imágenes y el audio funcionan sin conexión. Las referencias de MINCETUR y PROMPERÚ se abren en una pestaña nueva y requieren internet.

## Abrir el museo en Windows

1. En GitHub, elige **Code → Download ZIP**.
2. Haz clic derecho sobre el ZIP y selecciona **Extraer todo**.
3. Abre la carpeta extraída y haz doble clic en **index.html**. Pulsa **F11** para usar la pantalla completa.

El recorrido local funciona sin instalar programas ni conectarte a internet. Conserva la carpeta `offline` junto a `index.html` para cargar las maquetas, las fotografías, los audios y los materiales. Las visitas panorámicas externas requieren conexión.

## Compartir por QR

Con Node.js 24 instalado, abre **INICIAR-WINDOWS.bat** en Windows o ejecuta `bash iniciar-linux.sh` en Linux. Conecta el teléfono a la misma red que la computadora. Consulta [00-EMPEZAR.txt](00-EMPEZAR.txt) para elegir una parada.

## Desarrollo

Ejecuta `npm test` para comprobar el catálogo y los recursos. Para generar un `index.html` autónomo que incluya las maquetas en un solo archivo, ejecuta `npm ci` y después `npm run build` en una copia del proyecto. La compilación también regenera `red.html`.

Para reproducir la distribución de GitHub con los recursos separados, ejecuta `npm run build -- --github`. Los nueve textos y sus vínculos a las fotos se editan en [historias.js](historias.js). Si modificas el texto o el orden, actualiza también la grabación correspondiente en `arte/historia-<lugar>-<número>.mp3` y su duración en segundos antes de compilar. El avance sin voz utiliza esa duración. El reproductor está en [lectura.js](lectura.js).

[Guía técnica](LEEME.md) · [Maquetas](MODELOS.md) · [Créditos](CREDITOS.md) · [Pruebas](PRUEBAS.md)
