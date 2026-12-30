# PUNOVERSE

Museo virtual del patrimonio cultural de Puno · Lago 1.2

Recorre cinco salas con 42 fichas, audioguías y maquetas interactivas. Abre **GUIA.html** para ir directamente al Arco Deustua, al Balcón del Conde de Lemos o a las islas de los Uros.

## Historia de la arquitectura

Entra en **Arquitectura** y elige la Catedral de Puno, el Arco Deustua o el Balcón del Conde de Lemos. Cada maqueta aparece junto a un pedestal con tres pasajes ilustrados. Pulsa las flechas del pedestal o desliza el dedo sobre la historia. Toca la imagen para ampliarla y consultar su autoría. Al cerrar el visor retomas la lectura en el mismo pasaje.

**Toca «Historia», el título, el texto o «Escuchar»** para que Ana María lea el pasaje visible, incluida la época. Funciona sin conexión incluso con la audioguía automática apagada. Vuelve a tocar el texto o pulsa **Detener** para parar. Al cambiar de pasaje la lectura se detiene. Toca el nuevo texto para escuchar su historia.

En computadora puedes recorrer los pasajes con las flechas del teclado cuando el foco esté en el pedestal. Los relatos y las fotografías funcionan sin conexión. Las referencias de MINCETUR y PROMPERÚ se abren en una pestaña nueva y requieren internet.

## Abrir el museo en Windows

1. En GitHub, elige **Code → Download ZIP**.
2. Haz clic derecho sobre el ZIP y selecciona **Extraer todo**.
3. Abre la carpeta extraída y haz doble clic en **index.html**. Pulsa **F11** para usar la pantalla completa.

El recorrido local funciona sin instalar programas ni conectarte a internet. Conserva la carpeta `offline` junto a `index.html` para cargar las maquetas, las fotografías, los audios y los materiales. Las visitas panorámicas externas requieren conexión.

## Compartir por QR

Con Node.js 24 instalado, abre **INICIAR-WINDOWS.bat** en Windows o ejecuta `bash iniciar-linux.sh` en Linux. Conecta el teléfono a la misma red que la computadora. Consulta [00-EMPEZAR.txt](00-EMPEZAR.txt) para elegir una parada.

## Desarrollo

Ejecuta `npm test` para comprobar el catálogo y los recursos. Para generar un `index.html` autónomo que incluya las maquetas en un solo archivo, ejecuta `npm ci` y después `npm run build` en una copia del proyecto. La compilación también regenera `red.html`.

Para reproducir la distribución de GitHub con los recursos separados, ejecuta `npm run build -- --github`. Los nueve textos y sus vínculos a las fotos se editan en [historias.js](historias.js). Si modificas el texto o el orden, actualiza también la grabación correspondiente en `arte/historia-<lugar>-<número>.mp3` antes de compilar.

[Guía técnica](LEEME.md) · [Maquetas](MODELOS.md) · [Créditos](CREDITOS.md) · [Pruebas](PRUEBAS.md)
