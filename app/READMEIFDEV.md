# Crear temas y extensiones para Fennec

Fennec usa archivos JSON de texto plano con extensiones propias (`.fct` y `.fcx`). Puedes escribirlos en cualquier editor, guardar el archivo con codificación UTF-8 e importarlo desde **Menú → Extensiones y temas → Importar archivos .fct o .fcx**, arrastrándolo sobre el diálogo de **Extensiones y temas**, o abriéndolo en `fennec://viewer` y pulsando **Instalar**. No son archivos ZIP ni ejecutan código JavaScript arbitrario.

## Temas `.fct`

Un tema `.fct` define colores de la interfaz de Fennec. `name` (o `id`) y los colores `accent`, `page`, `surface` y `text` son obligatorios; si omites `id`, `format` o `version`, Fennec los genera automáticamente. Los colores aceptan hexadecimal `#RGB`, `#RRGGBB` o `#RRGGBBAA`.

```json
{
  "format": "fennec-theme",
  "version": 1,
  "id": "mi-tema-azul",
  "name": "Azul tranquilo",
  "description": "Azul oscuro con acento celeste",
  "colors": {
    "accent": "#66D9EF",
    "page": "#101820",
    "surface": "#1D2B36",
    "surface2": "#29404E",
    "selected": "#2E4756",
    "tab": "#18242D",
    "line": "#3C5968",
    "text": "#F2FAFC",
    "muted": "#A9C1C9",
    "shield": "#52E5A8"
  }
}
```

Guarda el ejemplo como `mi-tema.fct`. Al importarlo, el tema se activa al instante y aparece como tarjeta seleccionable directamente en la cuadrícula de **Temas** además de en la lista de paquetes instalados.

> **Nuevo en `.fct` v2 (`fendev://theme`)**: también puedes crear temas desde **Fendev Hub → `fendev://theme`** con `version: 2`, añadiendo `"colorScheme"`, `"fontPreset"`, `"radius"`, `"blur"`, `"surfaceAlpha"`, `"background"` (`animation`, `animationSpeed`, `gradientColors`, `image`, `imageSize`, `imageOpacity`, `applyToChrome`), `"icons"` (slots `back`, `forward`, `reload`, `home`, `newTab`, `tabGroups`, `bookmark`, `extensions`, `menu`, `lock`, `search`, `homeHero` con SVG sanitizado o `data:image/`), `"iconAnimation"` (`idle`, `hover`, `loading`, `speed`, `glowColor`, `css`) y `"uiCss"`. Por el CSP de ChromeOS IWA y la firma del bundle, el icono de instalación de la app en el sistema no puede modificarse.

## Extensiones `.fcx`

Usa JSON corto: pon un nombre y una o varias funciones. Guarda el archivo como `mi-extension.fcx` e impórtalo en **Menú → Extensiones y temas** o desde el botón de extensiones (icono de pieza de puzle en la barra superior).

```json
{"name":"Oculta anuncios","hide":[".advertisement","[class*=sponsor i]"]}
```

Funciones disponibles en `.fcx`:
- `hide` (o `selectors`): lista de hasta 80 selectores CSS que se ocultan automáticamente en la página.
- `css` (o `styles` / `style`): hoja de estilos CSS personalizada que se inyecta en vivo en las páginas coincidentes.
- `summarize`: `true` (o `{"maxSentences": 4}`) para añadir el botón **Resumir página** tanto en el menú de extensiones de la barra como en la lista de paquetes.
- `darkMode`: `true` para aplicar modo oscuro inteligente en los sitios indicados.
- `readerMode`: `true` para aplicar tipografía y márgenes de lectura limpia.
- `boostMedia`: `true` para destacar y centrar el reproductor de vídeo o audio principal.
- `sites`: lista opcional de dominios (`["pinterest.com", "*.pinterest.com"]`); sin `sites`, funciona en todas las páginas.

```json
{
  "name": "Lectura enfocada",
  "description": "Oculta barras laterales y aplica estilo de lectura",
  "sites": ["*"],
  "hide": ["aside", ".newsletter-popup"],
  "readerMode": true,
  "css": "article { line-height: 1.8 !important; }",
  "summarize": { "maxSentences": 4 }
}
```

Tras importar o activar/desactivar una extensión, los cambios se aplican **en vivo sin necesidad de recargar la página**.

## Límites del formato

`.fcx` es un formato declarativo propio de Fennec, no una extensión `.crx` ni `.xpi`: no ejecuta JavaScript arbitrario ni lee contraseñas. Las muestras incluidas con Fennec están en `examples/`: `aurora.fct`, `oculta-anuncios.fcx` y `resumen-local.fcx`, y vienen preinstaladas en el primer inicio (o pueden reinstalarse con un clic desde el diálogo **Extensiones y temas**).
