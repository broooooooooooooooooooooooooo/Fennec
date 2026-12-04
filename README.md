# Fennec — navegador IWA inspirado en Firefox

Esta aplicación instala como IWA (Isolated Web App) en ChromeOS compatible. Incluye pestañas, marcadores, accesos rápidos editables, temas, complementos propios, menú y atajos de teclado. Es un prototipo independiente; Mozilla no lo publica ni lo mantiene.

Incluye bloqueo básico de anuncios y rastreadores mediante solicitudes a dominios conocidos, con controles separados en **Configuración → Protección web**. El bloqueo de red requiere la API WebRequest de Controlled Frame de la versión de ChromeOS instalada y usa una lista integrada acotada; no sustituye EasyList/EasyPrivacy. Las páginas pueden solicitar pantalla completa y bloqueo del puntero cuando el sistema lo permite.

Compilación 1.1.27: añade `fendev://chat` y los paquetes locales `.fct` para temas y `.fcx` para extensiones declarativas. La configuración básica sigue disponible desde el menú de Fennec. Las extensiones admiten ocultar selectores de página y crear resúmenes extractivos locales.

Compilación 1.1.28: acepta las solicitudes de descarga del contenido integrado y muestra un aviso para localizar los archivos descargados en ChromeOS.

Compilación 1.1.29: abre las solicitudes de ventanas nuevas como pestañas, incluidas las ventanas `about:blank` que algunos inicios de sesión usan antes de redirigir. El ajuste para bloquear ventanas emergentes sigue disponible.

Compilación 1.1.30: muestra los popups de inicio de sesión en un frame flotante con la partición persistente compartida de la página de origen.

Compilación 1.1.31: añade los temas Rainbow, con animación lenta en reposo y rápida durante cargas, y Automatic, que adapta la barra y los paneles al fondo de la página activa.

Compilación 1.1.36: acepta `.fcx` compactos con nombre, selectores CSS, resumen local y dominios opcionales; los paquetes largos existentes siguen siendo compatibles. La guía está en `app/READMEIFDEV.md`.

Versión 1.1.46: corrige la apertura de Configuración con la gestión de permisos por sitio.

Versión 1.1.47: ensancha el encabezado del grupo de pestañas al pasar el cursor y vuelve a su tamaño al salir, con soporte de teclado y de reducción de movimiento.

Los grupos se administran desde el botón de grupos o el menú contextual; las pestañas nuevas empiezan sin grupo, puedes quitarlas de uno y conservarán su pertenencia al restaurar la sesión. Haz clic derecho en una pestaña para abrirla, cerrarla, plegar su grupo, añadirla a otro grupo o quitarla del grupo actual. Arrastra una pestaña sobre otra para reordenarla o cambiarla de grupo; arrástrala al encabezado de un grupo para añadirla.

## Páginas internas

- `fendev://about` muestra las versiones de Fennec y Fendev, la versión de Chromium expuesta por el sistema, disponibilidad de Controlled Frame, la configuración disponible, origen IWA, partición de datos, compatibilidad de extensiones y formatos del visor.
- `fendev://chat` conecta salas en tiempo real mediante **Supabase** (Realtime, presencia en línea e historial + subida de imágenes y vídeos en Supabase Storage), red local **Direct Sockets** (TCP/UDP) o códigos **WebRTC** P2P.
- `fendev://devos` (o `fendev://account`) permite iniciar sesión y crear tu **Cuenta Fennec (Devos)** mediante **Auth0** (`@auth0/auth0-spa-js` con PKCE y tokens en memoria) o personalizar tu perfil local sincronizado con `fendev://chat`.
- `fendev://README` presenta el contenido completo de este archivo dentro de Fennec.
- Desde `fendev://README` puedes abrir `READMEIFDEV.md`, la guía para crear paquetes `.fct` y `.fcx`.
- `fendev://viewer` permite abrir varios archivos locales y previsualizar imágenes, SVG, PDF, vídeo, audio y texto. HTML y otros formatos de texto se muestran como texto sin ejecutar. Los formatos sin visor integrado se pueden descargar.
- `fendev://audio` reproduce archivos locales `.ogg`, `.mp3` y `.wav` con Web Audio dentro de Fennec. No usa un elemento multimedia HTML ni envía el archivo al reproductor de ChromeOS. La compatibilidad de los códecs depende del dispositivo y los archivos grandes necesitan memoria para decodificarse.
- Las descargas iniciadas desde una página integrada se autorizan en Controlled Frame y se guardan mediante el gestor de descargas de ChromeOS, normalmente en **Descargas**. Fennec muestra un aviso al iniciar la solicitud.
- `fendev://easter-egg` presenta la ballesta animada de lápices y el intento de cierre de ventana.

El visor procesa los archivos en el dispositivo y no los sube a Fennec. El navegador integrado puede no reproducir algunos códecs o previsualizar todos los formatos de oficina y archivo comprimido.

## Compatibilidad real

- Los temas de esta app cambian su interfaz. Las funciones incluidas aplican estilos sencillos a los sitios dentro de la app.
- Los `.fct` son archivos JSON que definen colores. Los `.fcx` son JSON declarativos: pueden ocultar elementos mediante selectores CSS o activar el resumidor local. No ejecutan JavaScript externo ni bloquean solicitudes de red.
- Chrome Web Bluetooth deja elegir dispositivos BLE compatibles tras una acción explícita del usuario y permite conectarse a sus servidores GATT; una IWA como Fennec no puede anunciar un servidor GATT para que otra instalación la encuentre. Por eso el chat usa un intercambio manual de invitaciones WebRTC, no detección Bluetooth.
- Fennec no instala archivos `.crx` de Chrome ni `.xpi` de Firefox. Una extensión de Chrome compañera ya instalada puede intercambiar mensajes con Fennec si su manifiesto autoriza el origen IWA que se muestra en **Extensiones y temas**. El puente no permite que una extensión inyecte código en las páginas de Fennec.
- El bloqueo de anuncios y rastreadores actúa sobre solicitudes de red de dominios conocidos; puede haber falsos positivos y no detiene todo el seguimiento, anuncios servidos desde el mismo dominio ni contenido ya almacenado en caché. Puede desactivarse por separado en Configuración.
- La pantalla completa y el bloqueo del puntero se conceden al sitio bajo petición y dependen de la versión de ChromeOS, de la política del administrador y de que el sitio invoque la API a partir de una acción del usuario.
- Para probar la conexión, pega el ID de la extensión compañera. Debe responder al mensaje `fennec:hello` enviado por Fennec con un objeto como `{ "ok": true, "name": "Mi extensión" }`. Su manifiesto debe incluir el origen de Fennec en `externally_connectable.matches`, por ejemplo `isolated-app://<id-de-la-app>/*`.
- Chrome Web Store se abre en Chrome. Instalar allí una extensión la añade a Chrome; no la convierte en una extensión de las páginas dentro de Fennec.
- Los favicons externos se solicitan sin credenciales para permitir imágenes públicas que no publican cabeceras CORS o CORP. Si un sitio no publica un favicon accesible, Fennec conserva un icono de respaldo.
- La navegación usa Chromium mediante `Controlled Frame`; esto no instala Gecko ni convierte ChromeOS en Firefox. Los bloqueos de ChromeOS, Chrome o de la red también se aplican aquí y no se eluden.
- El paquete está firmado con una clave de desarrollo creada para esta compilación. Para actualizar manteniendo el mismo ID, guarda la clave privada entregada junto al `.swbn`. El ID no pertenece a Mozilla.
- ChromeOS puede exigir modo desarrollador para instalar el bundle local. La instalación y la disponibilidad de IWA dependen de la versión y de las políticas del dispositivo.

## Instalar

En un Chromebook compatible, habilita el modo para desarrolladores de IWA. Abre `chrome://web-app-internals`, selecciona **Install IWA from Signed Web Bundle** e indica `fennec-chromeos.swbn`.

Atajos: `Ctrl+T` pestaña nueva, `Ctrl+W` cerrar pestaña, `Ctrl+L` ir a la barra, `Ctrl+R` recargar, `Ctrl+D` marcador, `Alt+←/→` atrás/adelante.

En la página secreta, el botón **Cerrar** dispara el lápiz hacia el control de cierre y solicita cerrar la ventana. Si ChromeOS no permite que una página cierre la ventana de la app, la propia página muestra cómo cerrarla manualmente.

## Volver a empaquetar

Requiere Node.js y los paquetes npm `wbn` y `wbn-sign`:

```sh
./build.sh
```

El script empaqueta `app/` y firma `fennec-chromeos.swbn`. La clave privada es necesaria para firmar futuras versiones con el mismo ID; guárdala de forma segura.

Versión 1.1.48: rediseña la marca de Fennec, permite personalizar el fondo de inicio y añade widgets locales de reloj, tiempo y noticias RSS.

Versión 1.1.49: conserva el icono PNG de la IWA para evitar interrumpir la descarga del icono durante una actualización; el nuevo SVG sigue en la página de inicio.


Versión 1.1.50: reorganiza la página de inicio con ficha del navegador, buscador expandible con sugerencias y una columna lateral de widgets.


Versión 1.1.51: elimina el emblema de la ficha de inicio, renueva el icono vectorial y anima los iconos de navegación.


Versión 1.1.52: mantiene sugerencias locales visibles aunque el buscador elegido bloquee su servicio de autocompletado y añade pequeñas animaciones interactivas.


Versión 1.1.54: rediseña el autocompletado al estilo Firefox/Chrome, con acción de búsqueda, sugerencias reales del motor y coincidencias de páginas guardadas; elimina las consultas genéricas inventadas y evita duplicados de resultados de búsqueda.

Versión 1.1.55: el tema Automático adapta la barra y los paneles al color de tema o a las superficies dominantes de la página; añade cursores predeterminados del sistema, pelota de tenis animada al cargar y zorro Fennec.

Versión 1.1.56: corrige cursores personalizados que se quedaban visibles al salir de las páginas, asegura que el indicador de carga se oculte aunque una página no cierre la navegación, actualiza el tema Automático al cambiar de página y mejora el aspecto de selectores y barras de desplazamiento en temas oscuros.


Versión 1.1.57: corrige el corte visual de las pestañas en el tema Espacio, acelera las estrellas y añade animaciones elásticas fluidas, cursor estelar Nova automático e integración completa de paquetes .fct y .fcx.


Versión 1.1.58: asegura que el cursor personalizado permanezca siempre al frente sobre menús de configuración y diálogos modales sin ocultarse ni emborronarse tras el backdrop; incorpora el cursor de flecha moderna con interior negro y borde blanco nítido, con halo orbital estelar al cargar, flotación cósmica y respuesta elástica a la pulsación.


Versión 1.1.59: corrige el movimiento del cursor personalizado eliminando la colisión de especificidad CSS que lo mantenía estático; asegura seguimiento en tiempo real con latencia cero a nivel de ventana global; reproduce fielmente el diseño de flecha negra con borde blanco nítido (Windows Aero) con animaciones reactivas al hacer clic, flotación sutil e indicador de carga orbital; refuerza la capa superior (top layer) con observadores dinámicos para que nunca quede oculto detrás de menús ni diálogos.


Versión 1.1.60: renovación integral y enriquecimiento de las animaciones de iconos mediante curvas elásticas de retroceso y rebote orgánico (`cubic-bezier(.34, 1.56, .64, 1)`).


Versión 1.1.61: 
- Ubicación libre de pestañas en los 4 lados: añade soporte para posicionar las pestañas y barras arriba (predeterminado), abajo (modo inferior), a la izquierda (panel vertical estilo Arc/Edge) o a la derecha (panel vertical). Configurable desde Configuración, Personalizar y desde el menú contextual al hacer clic derecho en las pestañas.
- Animaciones refinadas y elegantes: sustituye los movimientos exagerados por microinteracciones sobrias y modernas (giro limpio y suave de una vuelta completa en recargar, sutil inclinación de reloj en el historial, y transiciones fluidas sin distorsión caricaturesca).

Versión 1.1.62:
- Control de pestañas laterales estilo Chrome: botón de cierre (✕) en el encabezado de las pestañas verticales para regresar a pestañas superiores, y botón para contraer la barra en modo delgado de solo iconos (56px) para maximizar el espacio de las páginas.
- Cierre instantáneo del menú contextual de pestañas al hacer clic en cualquier lugar externo o presionar Escape.
- Puntero de Espacio por defecto: el cursor moderno con borde blanco e interior negro es ahora el predeterminado global de Fennec.
- Nuevo tema «Aurora» (Aurora Boreal): diseño atmosférico en noche polar, cian ártico y verde esmeralda con olas luminiscentes. Incluye iluminación interactiva del ratón en verde y cian boreal con halo dinámico en toda la interfaz de Fennec y brillo inyectado en páginas.

Versión 1.1.63:
- Tema Aurora dinámico con espectáculo de luces boreales en la parte superior: cortinas de luz esmeralda, cian y violeta ondeando y replegándose de forma fluida y orgánica con aceleración por hardware en la barra superior de pestañas, acompañadas de estrellas titilantes y rayos de luz boreal (estriaciones verticales luminosas), con adaptación para modo de reducción de movimiento.

Versión 1.1.64 (Code Name: Mountain):
- Eliminadas las pestañas laterales: interfaz limpia y simplificada con soporte para pestañas arriba (predeterminado) y abajo.
- Pestañas modernas estilo Firefox: diseño de cápsula flotante (pill) con bordes redondeados (8px), elevación suave en la pestaña activa, separadores verticales entre pestañas inactivas y transiciones fluidas.
- Tema dinámico «Arcoíris» renovado: espectro prismático vivo, fluido y de alto contraste con animación continua.
- Barra de búsqueda «Mini Arcoíris»: la barra de direcciones y la caja de búsqueda se transforman en un mini arcoíris animado con borde fluido y resplandor dinámico.
- Eliminados los avisos sobre falta de compatibilidad con extensiones CRX y XPI en la interfaz de inicio y en la información del navegador.
- Se establece el Code Name «Mountain» para las actualizaciones.

Versión 1.1.65 (Code Name: Mountain):
- Corrección crítica de inicialización: resuelta la excepción por el elemento eliminado de aviso de compatibilidad que interrumpía la ejecución del script al arrancar, restaurando la creación y visualización de pestañas, la carga del reloj/tiempo en Tu día y la etiqueta de versión.

Versión 1.1.66 (Code Name: Mountain):
- Corrección del bloqueo de descargas sin identificador: resuelto el bloqueo accidental de descargas generadas desde URLs temporales, blobs, data URIs o pestañas sin origen identificable, garantizando que siempre se autoricen las descargas legítimas de archivos.
- Carpeta Cifrada de Fennec (Bóveda privada con contraseña): nueva sección interna (fendev://vault) y opción en el menú principal con cifrado local militar AES-GCM (256 bits) y derivación de clave PBKDF2 (SHA-256). Permite guardar archivos confidenciales y redactar notas secretas que quedan totalmente cifradas e invisibles para el sistema operativo anfitrión (ChromeOS, Windows o macOS), con visor y reproductor integrado dentro de Fennec.

Versión 1.1.67 (Code Name: Mountain):
- Copia de seguridad y migración entre versiones: nueva sección en Configuración para exportar todos los datos guardados en Fennec (`.fennec-backup`) e importarlos en otras versiones o dispositivos (ajustes, tema, paquetes `.fct`/`.fcx`, marcadores, historial, accesos rápidos, grupos, pestañas abiertas, permisos, widgets/fondo de inicio y la Carpeta Cifrada completa manteniendo su contraseña maestra).

Versión 1.1.68 (Code Name: Mountain):
- Setup de inicio para nuevas instalaciones: asistente en 3 pasos en orden (1. Temas con 6 opciones, 2. Idioma con soporte en vivo para Español, English, Français y Português, y 3. Importación opcional de archivo exportado `.fennec-backup`), también accesible desde Configuración.

Versión 1.1.69 (Code Name: Mountain):
- Tipografía Google Sans integrada localmente en el paquete IWA (sin dependencias remotas ni errores de CSP).
- Corrección visual del menú principal: evita que las etiquetas de texto hereden el ancho de icono (`22px`) y añade desplazamiento vertical automático en pantallas bajas.

Versión 1.1.70 (Code Name: Mountain):
- Nuevos temas animados de alta calidad: Frutiger Aero (Aero Glass, cielo, pradera y burbujas flotantes), Cyberpunk (rejilla synthwave y escaneo neón), Sakura (pétalos cayendo en paralaje) y Magma (obsidiana y brasas ascendentes).
- Limpieza de temas planos redundantes (Medianoche, Océano, Bosque, Rosa, Grafito y Atardecer) con migración automática a Firefox si estaban seleccionados.
- Publicación automática de GitHub Release en cada actualización de `main`.

Versión 1.1.71 (Code Name: Mountain):
- Mejora de Frutiger Aero con burbujas interactivas explotables al tocar/hacer clic (con animación de estallido, gotas de agua y sonido sintetizado suave).
- Nuevo tema variante Frutiger Aero Oscuro (`frutiger-aero-dark`) con cristal ahumado nocturno y la misma paleta verde-azul esmeralda/aguamarina.

Versión 1.1.72 (Code Name: Mountain):
- Corrección del bug de cursor duplicado: garantiza que `#fennecCursorOverlay` (interfaz Fennec) y `#__fennecPointer` (páginas web) nunca aparezcan a la vez gracias a la prioridad CSS correcta de `[hidden]`, limpieza de nodos duplicados y ocultado al abrir menús/diálogos o salir del marco web.
- Corrección de persistencia del cursor: permite conservar la opción predeterminada del sistema (`default`) al iniciar o reaplicar el tema Espacio, sin sobreescribir la elección guardada del usuario.
- Nuevo tema animado «Nyan Cat» (`nyan-cat`) de estética 8-bit con cielo estrellado, gato Pop-Tart con estela arcoíris en barra superior y página de inicio (con sonido chiptune al tocarlo) y barra de direcciones/búsqueda con borde arcoíris animado.

Versión 1.1.73 (Code Name: Mountain):
- Mejora importante del tema «Nyan Cat»: estela arcoíris en onda cuadrada escalonada 8-bit por segmentos, sprite pixel-art con patas trotando, cola y cabeza animadas, cielo estrellado en cruz (`+`) con paralaje en dos capas, lluvia de chispas arcoíris pixeladas, modo turbo y melodía chiptune al tocar al gato.
- Mejora importante del tema «Automático»: normalización universal de colores CSS modernos (`oklch`, `hsl`, `color(...)`, `rgb(r g b / a)`), muestreo 7×4 con consenso visual del borde superior (evitando que un `theme-color` desactualizado contradiga el modo oscuro/claro real de la página), contraste WCAG automático para `--accent`, adaptación en vivo al modo claro/oscuro del sistema en la página de inicio, más presets de sitios populares y transiciones visuales más fluidas con acento en la pestaña activa y resplandor en la barra de direcciones.

Versión 1.1.74 (Code Name: Mountain):
- Nuevo spritesheet pixel-art auténtico de 6 frames para Nyan Cat (`app/nyan-cat.png`, 36×23 px por frame, escalado `pixelated` nítido en la barra superior, escena de inicio y miniatura del selector de temas) con contorno negro completo de 1px, orejas puntiagudas, ojos con brillo, mejillas rosadas, boca `w`, Pop-Tart con chispitas, patas trotando y cola ondulando fiel al original.

Versión 1.1.75 (Code Name: Mountain):
- Soporte real para actualizaciones IWA mediante `update_manifest.json`: archivo `update_manifest.json` sincronizado en el repositorio y en cada GitHub Release, `update_manifest_url` corregido en `.well-known/manifest.webmanifest` y detector automático en segundo plano (con aviso superior, punto en el menú, panel en Configuración y fila interactiva en `fendev://about`) para descargar `.swbn` o copiar la URL del manifiesto.
- Rediseño visual de iconos y temas: nuevo emblema `app/icon.svg` y `app/icon.png` (512×512), icono de inicio integrado, iconografía SVG refinada en barra/menú y tarjetas de temas con bisel cristalino e indicador activo `✓`.
- Sistema de extensiones mejorado al estilo Firefox/Chrome: nueva Tienda de Extensiones integrada en 1 clic (`uClean Ad & Banner Blocker`, `Dark Reader Pro`, `Resumen IA & Lectura Local`, `Clean URL & Anti-Rastreo`, `Volver Arriba & Enfoque`, `Lectura Clara`), permisos por sitio directamente desde el botón puzzle (`Pausar aquí` / `Permitir aquí`), creador/editor visual `.fcx`, exportación a `.fcx`, compatibilidad para importar temas `manifest.json` de Chrome/Firefox y nuevas capacidades (`stripTrackingParams`, `floatingTopButton`).

Versión 1.1.76 (Code Name: Mountain):
- Nuevo tema animado «GTA VI · Vice Dusk» (`gta-vi`): cielo crepuscular estilo Leonida/Vice City, sol retro segmentado con resplandor coral-magenta, reflejo oceánico animado, palmeras tropicales meciéndose y acentos neón rosa/cian.
- Nuevo tema animado «Codename: Mountain» (`mountain`): homenaje visual al nombre en clave de Fennec con cordillera alpina multicapa cubiertas de nieve y alba coral, estrellas de alta montaña, niebla flotante en los valles y nieve cayendo con soporte para reducción de movimiento.

Versión 1.1.77 (Code Name: Mountain):
- Mejora completa de «GTA VI · Vice Dusk»: skyline detallado de Vice Beach y edificios Art Deco de Ocean Drive con tiras neón rosa/cian y balizas parpadeantes, puente costero con luces de tráfico circulando en ambos sentidos, helicóptero patrullando el atardecer, bandada en horizonte, pilar de reflejo solar sobre el océano, luciérnagas cálidas y palmeras dobles con iluminación coral.
- Nuevo icono insignia de Fennec (`app/icon.svg` y `app/icon.png` 512×512): zorro fénec escultórico con amplias orejas características, planos geométricos en degradado ámbar-coral-carmesí, ojos expresivos con doble reflejo, anillo orbital y squircle cósmico cristalino.
- Sistema de ramas de actualización (`Mountain` y `Beta`): selector de rama en Configuración y `fendev://about` para alternar entre actualizaciones estables **Mountain** (`main`) y preliminares **Beta** (`beta`), compatibilidad de canales en `update_manifest.json` y compilación automática en GitHub Actions para ambas ramas.

Versión 1.1.78 (Code Name: Mountain):
- Canales oficiales IWA en `update_manifest.json`: definición de `"channels": { "default": { "name": "Mountain" }, "beta": { "name": "Beta" } }` y etiquetado `"channels": ["default"]` / `["beta"]` dentro de `"versions"` conforme a la especificación nativa de Chrome/ChromeOS Isolated Web Apps.

Versión 1.1.79 (Code Name: Mountain):
- Nuevo **Omnibox unificado** en la barra de direcciones superior (`#addressForm`) y buscador de inicio:
  - Chips y prefijos rápidos de motor (`@g` Google, `@d` DuckDuckGo, `@b` Bing, `@yt` YouTube, `@w` Wikipedia, `@gh` GitHub) con indicador visual en la barra.
  - Calculadora instantánea integrada segura (`= 24 * 12`, `15% de 200`, `sqrt(144)`, `2^10`) con copia en 1 clic.
  - Cambio rápido a pestañas ya abiertas («Cambiar a pestaña»), coincidencia inteligente con marcadores, accesos rápidos e historial con resaltado, sugerencias en vivo del motor, detección directa de URLs/`localhost` y acciones internas (`> Ajustes`, `> Temas`, `fendev://...`).
  - Navegación completa con teclado (`↑`/`↓`, `Tab` para autocompletar, `Enter`, `Escape`) y soporte automático para pestañas abajo (`bottom-tabs`).

Versión 1.1.80 (Code Name: Mountain):
- Actualización mayor de la suite interna **`fendev://`** (`1.3.0`):
  - Nuevo portal central **`fendev://`** (`fendev://home`) con directorio interactivo, acceso directo a todas las herramientas internas y lanzamiento instantáneo.
  - Nueva calculadora científica y de programación **`fendev://calc`** con modo `DEG`/`RAD`, funciones trigonométricas, logaritmos, potencias, factoriales, constantes (`π`, `e`), memoria (`MC`/`MR`/`M+`/`M-`), historial clicable y conversión hexadecimal/binario/octal.
  - Nuevo IDE y runtime de extensiones avanzadas **`fendev://extension`** estilo Firefox/Chrome WebExtensions: editor de código JS/CSS/Manifest, inyección real de widgets DOM, botones flotantes, estilos y observadores sobre sitios web reales dentro de Controlled Frame (`fennec.createEl`, `fennec.mountWidget`, `fennec.addStyle`, `fennec.observe`, `fennec.onCleanup`, `chrome.storage.local`, `browser.runtime.getManifest()`), importación de `manifest.json` MV3/JS/`.fcx`, exportación `.fcx`/`.js` y consola de pruebas en vivo.

Versión 1.1.81 (Code Name: Mountain):
- **Omnibox estilo Chrome** renovado para mostrar toda la experiencia completa de búsqueda:
  - Corrección del autocompletado de DuckDuckGo (`type=list`) y motor multiproveedor con respaldo CORS-safe (Wikipedia OpenSearch + entidades enriquecidas con miniatura y descripción, Google `chrome-omni`, YouTube, Bing y repositorios de GitHub) con caché LRU instantánea desde la primera letra.
  - **Historial de búsquedas recientes** persistente (icono `🕒`) con borrado individual (`✕` o `Shift+Supr`) y borrado rápido, visible al enfocar tanto la barra superior como el buscador de nueva pestaña.
  - **Tarjetas de entidad enriquecidas** (miniatura 36×36, título y descripción), **sufijo completado en negrita** estilo Chrome, botón **`↖`** para insertar y refinar búsquedas, favicons reales en sitios/marcadores/pestañas y respuestas instantáneas de conversor de unidades (`100 km a millas`, `30 c a f`), color `#hex`, hora/fecha y calculadora.

Versión 1.1.82 (Code Name: Mountain):
- **Iconos `.svg` customizados con animaciones** en todo Fennec:
  - Nueva biblioteca vectorial de 28 iconos `.svg` animados propios (`/icons/*.svg`) con gradientes duotono, destellos, manecillas en movimiento, ecualizador de audio, radar y soporte de accesibilidad (`prefers-reduced-motion`).
  - Rediseño de barra de herramientas, menú principal y buscador con SVGs multicapa animables (`.ic-bg`, `.ic-main`, `.ic-accent`) y efectos de micro-interacción.
  - Integración completa en `fendev://` Hub, Omnibox, Tienda y Estudio de Extensiones, barra de extensiones y Bóveda cifrada.

Versión 1.1.83 (Code Name: Mountain):
- **Soporte completo de favicons de páginas web**:
  - Extracción priorizada de `<link rel="icon">`, `apple-touch-icon`, SVG y PNG dentro de Controlled Frame, con captura y almacenamiento en caché `data:image/png` / `data:image/svg+xml` desde el propio origen de la página para evitar bloqueos COEP/CORP/CORS.
  - Actualización en vivo de los favicons en la barra de pestañas (`updateTabInStrip`), sin parpadeo ni doble icono, con cadena de respaldo multiproveedor (`iconData` → `<link>` → Google S2 → DuckDuckGo IP3 → `/favicon.ico`).
  - Iconos `.svg` animados para pestañas internas `fendev://` y logo de Fennec en pestañas nuevas, además de favicons unificados en Omnibox, marcadores, historial y accesos rápidos.

Versión 1.1.84 (Code Name: Mountain):
- **Corrección definitiva de favicons y títulos de pestaña**:
  - Reescritura de `runFrameScript` para usar la firma oficial Promise de un argumento en Controlled Frame (`executeScript({ code })`), desempaquetado compatible de `{ result }` y tiempo límite seguro para evitar bloqueos de extracción (`metadataRequestPending`).
  - Aislamiento `try/catch` en la inspección de colores/DOM de `updatePageMetadata` para garantizar que el título real (`document.title`) y `<link rel="icon">` se devuelvan incluso si una página restringe estilos o carga de forma temprana.
  - Captura síncrona mediante caché en página (`window.__fennecFaviconCache`) + re-consulta automática para convertir `<link rel="icon">` a `data:image/png` sin sufrir serialización vacía de `Promise`.
  - Incorporación prioritaria de `t0.gstatic.com/faviconV2` con cabecera `Cross-Origin-Resource-Policy: cross-origin` directa (compatible con aislamiento COEP de ChromeOS IWA sin salto 301) y corrección CSS de `[hidden]` sobre `.shortcut-icon`, `.library-favicon` y `.brand-mark`.

Versión 1.1.85 (Code Name: Mountain):
- **Selector de tipografía de Fennec**:
  - Ahora puedes cambiar la fuente de toda la interfaz (pestañas, barra de direcciones, inicio, widgets, diálogos y herramientas `fendev://`) entre **Google Sans (predeterminado)**, **Inter**, **Roboto** y **Arial** desde **Extensiones y temas** y **Configuración**.
  - Incluye fuentes variables `.woff2` integradas localmente para **Inter** y **Roboto** junto a **Google Sans** en `/fonts/` y `/local-fonts.css`, 100% compatibles sin conexión y con el CSP de IWA (`font-src 'self'`).

Versión 1.1.86 (Code Name: Mountain):
- **Estudio de Temas Externos (`fendev://theme`) y formato `.fct` v2**:
  - Nueva herramienta visual e interactiva **`fendev://theme`** para diseñar, previsualizar en vivo, importar y exportar temas externos `.fct` con **personalización total de la interfaz** (paleta extendida, radios de bordes, desenfoque cristalino, opacidad de paneles, tipografía opcional y CSS libre `uiCss`).
  - **Fondo animado y customizado**: elige entre animaciones integradas (`gradient-wave`, `aurora-drift`, `synth-grid`, `starfield`, `neon-pulse`) o sube tu propia imagen/SVG (`PNG/JPG/WebP/GIF/SVG`) o URL `https:`/`data:image/`.
  - **Iconos customizados y animaciones para iconos**: reemplaza cada slot de icono de la barra y buscador (`back`, `forward`, `reload`, `home`, `newTab`, `tabGroups`, `bookmark`, `extensions`, `menu`, `lock`, `search`, `homeHero`) mediante `<svg>` sanitizado (100% compatible con Trusted Types), biblioteca `/icons/*.svg` o imagen, con animaciones independientes de reposo (`pulse`, `float`, `glow-breathe`, `swing`, `spin-slow`, `neon-flicker`), *hover* (`scale-pop`, `bounce`, `spin-360`, `wobble`, `shake-fun`, `neon-burst`, `flip-y`), carga y `@keyframes` CSS propios.
  - Respeta las restricciones del CSP de Chrome IWA: el icono de instalación de la app ChromeOS en el lanzador se mantiene fijo por seguridad del Web Bundle firmado.

Versión 1.1.87 (Code Name: Mountain):
- **Rediseño y corrección de bugs de UI en `fendev://theme` y `fendev://extensions`**:
  - Corrección de desbordamiento horizontal en CSS Grid (`min-width: 0` en paneles, pestañas de código, `<pre>` y campos de formulario) y ampliación real del contenedor de estudio (`width: min(1260px, 100%)`).
  - Corrección de colisiones CSS sobre botones de subida (`label.ext-import-label`), inputs ocultos `.viewer-input`, checkboxes, selectores de color y botón **Eliminar** inline (antes estirado al 100%).
  - Barra lateral fija (*sticky*), pestañas segmentadas limpias, muestra de color real por tema en la lista lateral, precarga automática del tema `.fct` activo y elevación `z-index` sobre escenas de fondo.

Versión 1.1.88 (Code Name: Mountain):
- **Estudio visual interactivo en `fendev://theme`**:
  - **Mini-navegador Fennec en vivo** con pestañas, barra de iconos animados, Omnibox, tarjeta de inicio con emblema, buscador, accesos rápidos y conmutador **«Vista en vivo»** para probar cada ajuste sobre todo Fennec antes de guardar.
  - **Paletas rápidas en 1 clic** (*Vice Neon*, *Sakura Cream*, *Emerald Matrix*, *Solar Sunset*, *Obsidian Gold*, *Arctic Glass*, *Violet Vapor*, *Monochrome Pro*) y generador **🎲 Aleatorio armónico**.
  - **Galería animada de fondos** con 6 tarjetas que se animan en tiempo real con tus colores + zona *drag & drop* con miniatura para imágenes/SVG.
  - **Selector visual de animaciones de iconos** (tarjetas animadas de reposo y *hover*), **cuadrícula visual de los 12 slots de iconos** y **galería visual de los 29 iconos `.svg` animados** de Fennec con aplicación en 1 clic.

Versión 1.1.89 (Code Name: Mountain):
- **Barra de tareas personalizable (sin requisito de temas)**:
  - Nuevo editor dedicado (`Personalizar barra de tareas` accesible desde Menú, *Extensiones y temas*, *Configuración* o haciendo **clic derecho sobre la barra de tareas**), compatible con todos los temas integrados y `.fct`.
  - Visibilidad individual de botones (*Atrás/Adelante*, *Recargar*, *Inicio*, *Escudo*, *Marcador ★*, *Grupos de pestañas*, *Nueva pestaña +*, *Extensiones*), reordenación de bloques (`◀`/`▶`) y disposición (*Estándar*, *Omnibox centrado*, *Compacta*).
  - Estilo visual (*Del tema*, *Cristal Glass*, *Flotante Dock*, *Sólido*, *Minimalista*), densidad (*Compacta*, *Normal*, *Grande*), forma (*Cápsula*, *Suave*, *Recta*) y colores/opacidad/desenfoque propios opcionales.
  - Accesos y utilidades fijadas en la barra (*Marcadores*, *Historial*, *Carpeta cifrada*, *Calculadora*, *Visor*, *Audio*, *Chat*, *Temas*, *Extensiones*, *Grupos*, *Ajustes*) + URLs personalizadas del usuario.
- **Nuevo estilo unificado de pestañas en todos los temas**:
  - Pestaña activa conectada sin costuras a la barra inferior/superior con bordes superiores redondeados, línea luminosa de acento superior y cápsulas limpias sin doble recuadro para pestañas inactivas en los 15 temas integrados y paquetes `.fct`.

Versión 1.1.90 (Code Name: Mountain):
- **Corrección de bugs críticos visual y de pestañas**:
  - Eliminado un fragmento HTML duplicado fuera de `#googleAccountsDialog` que hacía visible la nota de inicio de sesión de Google en la parte superior del navegador.
  - Reforzado el ciclo de vida de pestañas (`activeTab`, `ensureActiveTab`, `activate`, `navigate`, `closeTab`, `restoreSession`, grupos plegables y arranque) para impedir estados sin pestañas activas o bloqueos al escribir/navegar desde la Omnibox o el buscador.

Versión 1.1.91 (Code Name: Mountain):
- **Apertura robusta de Barra de tareas + ruta `fendev://taskbar`**:
  - Corregido y reforzado `openTaskbarCustomizer()` y `openChromeDialog()` con manejo seguro de diálogos abiertos, protección contra fallos de renderizado, delegación global de clics y respaldo visual CSS para `#taskbarDialog`.
  - Añadida la ruta interna `fendev://taskbar` (`fendev://barra-de-tareas`), acceso en Fendev Hub (`fendev://home`) y comando rápido en la Omnibox.
- **Zona de Créditos en `fendev://about`**:
  - Añadida sección **Créditos** visible en `fendev://about` con `Hecho por: Tartita1637254835`.

Versión 1.1.92 (Code Name: Mountain):
- **Corrección definitiva de Barra de tareas (TDZ + página completa `fendev://taskbar`)**:
  - Solucionado un error `ReferenceError: Cannot access 'TASKBAR_PIN_TOOLS' before initialization` al iniciar con accesos fijados guardados (movidas las constantes de barra de tareas antes de la inicialización).
  - Convertido el editor de **Barra de tareas** en una página completa dedicada (`fendev://taskbar`) sin `<dialog>` modal, para que todos los accesos (Menú, *Extensiones y temas*, *Configuración*, clic derecho, Fendev Hub y Omnibox) abran siempre de forma instantánea y permitan ver los cambios en vivo sobre la barra real.

## Versión 1.1.93 (Code Name: Mountain)
- Nuevo icono de la app (`icon.svg` / `icon.png`) con zorro fénec rediseñado.
- Iconos SVG `fox` y `about` rediseñados con animaciones más suaves.
- Cuatro temas nuevos: Abismo, Esmeralda, Obsidiana y Dunas.

## Versión 1.1.94 (Code Name: Mountain)
- **Nuevo emblema 3D esculpido**: Rediseño completo de `icon.svg` e `icon.png` (512×512) con zorro fénec tridimensional, anillo orbital luminoso y doble bisel de cristal.
- **Iconos `.svg` y animaciones mejoradas**: Colección de iconos vectoriales enriquecida con degradados multicapa, brillo interior y nuevo icono animado `aircast.svg`.
- **Temas integrados mejorados**: Atmósferas y tarjetas glassmorphism mejoradas en Firefox, Claro, Cyberpunk, Magma, Abismo, Esmeralda, Obsidiana y Dunas.
- **Pantalla de inicio y UI renovadas**: Launchpad rápido hacia herramientas `fendev://`, saludo dinámico, atajo `/` de búsqueda, barra de estado en tiempo real y transiciones suaves.
- **Chat con Direct Sockets (`fendev://chat`)**: Salas TCP locales (`TCPServerSocket` + `TCPSocket`), autodescubrimiento LAN por UDP Multicast (`UDPSocket` `239.255.70.69:45870`), indicador de escritura, latencia RTT y respaldo WebRTC.
- **AirCast para Apple TV (`fendev://aircast`)**: Descubrimiento Bonjour/mDNS (`_airplay._tcp.local`), solicitud y verificación criptográfica de código PIN de 4 dígitos en pantalla (`SRP-6a` HomeKit HAP TLV8 + ChaCha20-Poly1305, Legacy SRP-6a `bplist` y Digest) y duplicación de pantalla en directo de Fennec a Apple TV.

## Versión 1.1.95 (Code Name: Mountain)
- **Easter egg oculto**: Añadida una página interna secreta oculta en `fendev://hub` (sin listado visible, con texto oculto copiable en la esquina inferior izquierda) que oculta la interfaz hasta reiniciar Fennec.

## Versión 1.1.96 (Code Name: Mountain)
- **Reproducción de vídeo IWA corregida**: Carga de vídeo mediante `Blob` URL para evitar cortes por peticiones `Range` en bundles WebBundle `isolated-app://`.

## Versión 1.1.97 (Code Name: Mountain)
- **Reproducción automática reforzada en vídeo interno**: Añadido atributo `autoplay`, inicio inmediato tras asignar la fuente, reintento automático con respaldo silenciado si el sistema bloquea autoplay con audio y desbloqueo de sonido al interactuar.

## Versión 1.1.98 (Code Name: Mountain)
- **Pantalla completa y modo glitch al finalizar en `fendev://missingno`**: Al terminar el vídeo, la página solicita pantalla completa (`requestFullscreen`) y activa un modo glitch continuo sobre el último fotograma mediante `<canvas>` 2D, líneas de escaneo CRT, aberración cromática y ráfagas sonoras Web Audio.

## Versión 1.1.99 (Code Name: Mountain)
- **Soporte de portapapeles (copiar)**: Añadidos permisos `clipboard-read` y `clipboard-write` en el manifiesto IWA y `permissions-policy` de `build.sh`, concesión automática de escritura en Controlled Frame, helper unificado `copyTextToClipboard()` con respaldo `execCommand('copy')`, acciones **Copiar URL** (`Ctrl+Shift+C`) y **Copiar selección** en el menú principal y en el menú contextual de pestañas.
- **Diseño Material You (Material Design 3)**: Añadidos los temas **Material You** (claro tonal) y **Material You Oscuro** junto al selector de **Estilo de diseño (UI)** (`Estándar` / `Material You`) con pestañas y Omnibox en píldora, botones redondeados y tarjetas de `28px`.

## Versión 1.2.0 (Code Name: Star)
- **Nuevo codename `Star`**: Actualización de versión principal a `1.2.0` y renombre del canal/codename estable de `Mountain` a `Star` (con migración automática desde `mountain`).
- **Interfaz más sobria y nativa**: Eliminación de halos brillantes y animaciones constantes en la pantalla de inicio, bordes finos de `1px`, superficies más limpias y proporciones de navegador de escritorio más naturales.
- **Overlay de redimensionado de ventana**: Al cambiar el tamaño de Fennec, la ventana muestra un fondo limpio (negro en temas oscuros, blanco en temas claros, o el fondo temático correspondiente en temas como **Espacio**, **Aurora**, **Cyberpunk**, **Frutiger Aero**, **Sakura**, **GTA VI**, **Nyan Cat** o `.fct`) junto con la resolución en píxeles en tiempo real (`ancho × alto px`).

## Versión 1.2.1 (Code Name: Star)
- **Corrección de apertura involuntaria en Chrome (`Controlled Frame`)**: Cambiado el valor predeterminado de `openUnsupportedInChrome` a `false` (con migración única), añadido el interruptor visible **Abrir automáticamente en Chrome** en **Configuración → Contenido** (`#openUnsupportedInChrome`), ampliada la detección en `controlledFrameAvailable()` y corregido `#retryPage` para reintentar dentro de Fennec en lugar de abrir Chrome automáticamente.

## Versión 1.2.2 (Code Name: Star)
- **Rediseño completo y animación de los 30 iconos `.svg`**: Nueva familia de iconos vectoriales limpios (`24×24`, estilo duotone nativo sin degradados neón) en `app/icons/`, cada uno con su propia microanimación CSS y microanimaciones interactivas para todos los iconos `.fsvg-ui` de la interfaz (respetando `prefers-reduced-motion`).
- **Pantalla de inicio abierta y nativa**: Eliminación de tarjetas SaaS, encabezados promocionales y píldoras recargadas en la página de inicio para lograr un aspecto de navegador de escritorio limpio y sobrio.
- **Créditos actualizados**: En `fendev://about` ahora figura únicamente `Hecho por: Tartita1637254835`.

## Versión 1.2.3 (Code Name: Star)
- **Rediseño real de iconos de barra, menú e `icon.svg` + animaciones nativas**: Sustituidos los `<svg>` inline antiguos de la barra de herramientas, barra de pestañas, Omnibox y menú principal en `app/index.html`, añadidas animaciones SMIL visibles en `app/icon.svg` y en los 30 `.svg` de `app/icons/`, y añadidas animaciones continuas e interactivas para todos los iconos `.fsvg-ui` en `app/style.css`.

## Versión 1.2.4 (Code Name: Star)
- **Nuevo icono oficial de la app (`app/icon.png` 512×512)**: Icono generado con IA en squircle índigo nocturno con constelaciones estelares (`Codename: Star`) y zorro fénec estilizado de orejas grandes, recortado con esquinas transparentes y aplicado en el manifiesto IWA, favicon, pestañas e inicio.

## Versión 1.2.5 (Code Name: Star)
- **Nueva UI de `fendev://chat` con Supabase Cloud & Multimedia**: Rediseño moderno con canales (`#general`, `#multimedia`, `#desarrollo`, `#offtopic` y salas personalizadas), pestañas separadas para **Supabase Cloud**, **Direct Sockets LAN** y **WebRTC P2P**, presencia de usuarios en línea, mensajes enriquecidos con avatares, insignias Devos, envío/previsualización/arrastre de **imágenes y vídeos** mediante Supabase Storage (`bucket fennec-chat-media`) y visor Lightbox ampliable.
- **Migración SQL Supabase segura incluida**: `supabase/migrations/20261204083000_fennec_devos_chat.sql` (y botón **Copiar SQL** en la interfaz) con tabla `public.fennec_messages`, `ENABLE ROW LEVEL SECURITY`, `GRANT` explícitos, políticas RLS con `auth.jwt() ->> 'sub'` / `auth.uid()` y políticas de Storage.
- **Cuenta Fennec (Devos) con Auth0 SPA (`@auth0/auth0-spa-js`)**: Acceso directo desde la barra superior, el menú principal y `fendev://devos` para **Iniciar sesión** y **Crear cuenta Fennec (Devos)** mediante OAuth 2.0 + PKCE (`cacheLocation: 'memory'`, `useRefreshTokens: true`, Worker same-origin compatible con `require-trusted-types-for 'script'`), integración Third-Party Auth con Supabase y editor rápido de perfil Devos.
