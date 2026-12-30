# PUNOVERSE

Museo virtual del patrimonio cultural de Puno · Lago 1.2

Recorre cinco salas con 42 fichas, audioguías y maquetas interactivas. Abre **GUIA.html** para ir directamente al Arco Deustua, al Balcón del Conde de Lemos o a las islas de los Uros.

## Escuchar a Ana María

Abre una de las 42 fichas de las cinco salas. Ana María presenta la pieza al entrar. Si ya la estaba presentando en la sala, continúa desde ese punto. Pulsa su retrato para detener la explicación o volver a escucharla. Las barras de sonido te permiten silenciar la voz.

Baja con la rueda, desliza el dedo hacia arriba o pulsa **Desliza para conocer la historia**. También puedes usar la flecha hacia abajo o Av Pág. La explicación inicial da paso al relato del pedestal. Al final de cada grabación se actualizan la imagen, el título, la fecha o tema y el texto.

- Las nueve paradas tienen tres capítulos propios. En los 33 detalles, la primera lectura describe la pieza y las otras dos cuentan la historia de su entorno.
- Sube para volver a la pieza. La lectura se pausa hasta que regreses al pedestal.
- Toca el texto o el botón circular para pausar y continuar. El anillo indica el avance de la narración. Al finalizar puedes repetir la historia.
- Para elegir otra fecha, usa las flechas del pedestal o desliza el dedo. Con el foco en el pedestal también puedes usar las flechas del teclado.
- Toca la foto para ampliarla. Al cerrar el visor, la lectura continúa si estaba en marcha.
- Las barras de sonido permiten silenciar la voz sin detener el avance. Si el navegador bloquea el audio al abrir un enlace directo, toca **Activar voz** para escuchar desde el inicio del pasaje visible.

Las historias, las imágenes y el audio funcionan sin conexión. Las referencias externas se abren en una pestaña nueva y requieren internet.

Al abrir el museo aparece el emblema del sol sobre el Titicaca mientras se preparan las vistas. Los destellos, rombos y chakanas pueden desactivarse en **Menú → Preferencias → Reducir movimiento**.

## Abrir el museo en Windows

1. En GitHub, elige **Code → Download ZIP**.
2. Haz clic derecho sobre el ZIP y selecciona **Extraer todo**.
3. Abre la carpeta extraída y haz doble clic en **index.html**. Pulsa **F11** para usar la pantalla completa.

El recorrido local funciona sin instalar programas ni conectarte a internet. Conserva la carpeta `offline` junto a `index.html` para cargar las maquetas, las fotografías, los audios y los materiales. Las visitas panorámicas externas requieren conexión.

## Compartir por QR

Con Node.js 24 instalado, abre **INICIAR-WINDOWS.bat** en Windows o ejecuta `bash iniciar-linux.sh` en Linux. Conecta el teléfono a la misma red que la computadora. Consulta [00-EMPEZAR.txt](00-EMPEZAR.txt) para elegir una parada.

## Desarrollo

Ejecuta `npm test` para comprobar el catálogo y los recursos. Para generar un `index.html` autónomo que incluya las maquetas en un solo archivo, ejecuta `npm ci` y después `npm run build` en una copia del proyecto. La compilación también regenera `red.html`.

Para reproducir la distribución de GitHub con los recursos separados, ejecuta `npm run build -- --github`. Las presentaciones y los pasajes se organizan en [coleccion.js](coleccion.js). Los tres recorridos de Arquitectura están en [historias.js](historias.js) y las lecturas de detalle en [relatos.json](relatos.json). Si modificas el texto o el orden, actualiza también la grabación correspondiente en `arte/historia-<lugar>-<número>.mp3` y su duración en segundos antes de compilar. El avance sin voz utiliza esa duración. El reproductor está en [lectura.js](lectura.js).

[Guía técnica](LEEME.md) · [Maquetas](MODELOS.md) · [Créditos](CREDITOS.md) · [Pruebas](PRUEBAS.md)
