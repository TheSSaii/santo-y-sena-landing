<div align="center">

# Santo y Seña — Landing page

**Sitio one-page para la agrupación colombiana de música en vivo Santo y Seña.**  
Dirección de arte editorial, repertorio interactivo y conversión directa a WhatsApp.  
Construido con HTML, CSS y JavaScript puro: sin frameworks, sin build y sin dependencias de producción.

[![Demo en vivo](https://img.shields.io/badge/Demo-GitHub%20Pages-9C4A2D?style=for-the-badge&logo=githubpages&logoColor=F7EEDB)](https://thessaii.github.io/santo-y-sena-landing/)
[![HTML5](https://img.shields.io/badge/HTML5-3B210E?style=for-the-badge&logo=html5&logoColor=F7EEDB)](#stack)
[![CSS3](https://img.shields.io/badge/CSS3-9C4A2D?style=for-the-badge&logo=css&logoColor=F7EEDB)](#stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-A87632?style=for-the-badge&logo=javascript&logoColor=3B210E)](#stack)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-24140A?style=for-the-badge&logo=opensourceinitiative&logoColor=F7EEDB)](LICENSE)

<img src="docs/preview-desktop.jpg" alt="Vista de escritorio de la landing de Santo y Seña: hero editorial con logo, titular y foto grupal completa" width="78%" />
&nbsp;
<img src="docs/preview-mobile.jpg" alt="Vista móvil de la landing de Santo y Seña" width="19%" />

</div>

---

## Demo

**Sitio en vivo:** [thessaii.github.io/santo-y-sena-landing](https://thessaii.github.io/santo-y-sena-landing/)

El proyecto está desplegado con **GitHub Pages** directamente desde la rama `main`. Al ser un sitio estático no requiere servidor, compilación ni variables de entorno.

---

## El reto

Santo y Seña es una agrupación colombiana de música en vivo —salsa, merengue, cumbia, boleros y repertorio decembrino— que necesitaba una presencia web con personalidad propia, lejos de las plantillas genéricas de “agrupación para eventos”.

El sitio debía lograr tres cosas al mismo tiempo:

1. **Transmitir quiénes son** antes de hablar de precios: músicos reales, tarima real, repertorio real.
2. **Resolver la consulta del visitante** sin fricción: qué tocan, para qué tipo de fiesta sirven y cómo reservar.
3. **Convertir sin sonar corporativo**: llevar a WhatsApp con un mensaje ya escrito, en un tono cercano y colombiano.

## La solución

La dirección de arte parte de un concepto sencillo: **un afiche de parranda impreso en papel cálido, cruzado con un programa de mano de concierto**.

- **Paleta:** pergamino (`#EFE3C8`), arena (`#E5D0A5`), tinta café espresso (`#3B210E`), contraste nocturno (`#24140A`) y acentos terracota/bronce (`#9C4A2D`, `#A87632`).
- **Tipografía:** *Fraunces* para titulares editoriales con peso e itálicas expresivas; *Plus Jakarta Sans* para lectura y UI.
- **Textura:** grano de papel generado con un SVG inline (`feTurbulence`) superpuesto al 5.5 %, sin imágenes externas.
- **Composición:** layouts asimétricos, numeración grande, líneas finas, bloques de color desfasados y una cinta de canciones que conecta la sección oscura con el repertorio.
- **Contenido:** copy directo y humano, sin clichés de agencia. La lista de 25 canciones, los nombres y roles de los integrantes y los tres tipos de fiesta son contenido real del proyecto.

El resultado es una página de una sola ruta que va de la conexión humana a la contratación: **hero → integrantes → tipos de fiesta → repertorio → galería → WhatsApp**.

---

## Vista general de la página

| Sección | Objetivo | Implementación |
| --- | --- | --- |
| **Hero** | Presentar marca, propuesta y CTA principal | Logo real integrado, titular en Fraunces, etiqueta de géneros, foto grupal 16:9 sin recortes y bloque de color desfasado |
| **Los que arman la fiesta** | Dar cara humana a la agrupación | Cuatro perfiles 4:5 con sepia cálido que recupera el color al hover; fallback editorial si falta un retrato |
| **¿Para qué tipo de fiesta?** | Ayudar a que cada visitante se reconozca | Bloque oscuro de alto impacto con lista editorial numerada `01 / 02 / 03` |
| **Repertorio** | Responder “¿qué tocan?” | 25 canciones en dos columnas, filtros funcionales y contador dinámico con `aria-live` |
| **Así suena en vivo** | Demostrar con evidencia visual | Mosaico asimétrico en CSS Grid + masonry en móvil, enlazado a `@santo_y_s` |
| **Cierre + footer** | Convertir la intención en conversación | Bloque terracota con CTA de WhatsApp, mensaje prellenado, botón flotante y footer con año automático |

### Capturas

| Bloque de fiestas | Repertorio interactivo |
| --- | --- |
| <img src="docs/preview-fiestas.jpg" alt="Sección oscura ¿Para qué tipo de fiesta? con lista numerada" width="400" /> | <img src="docs/preview-repertorio.jpg" alt="Repertorio con filtros y listado de canciones en dos columnas" width="400" /> |
| **Galería en vivo** | **Cierre y WhatsApp** |
| <img src="docs/preview-galeria.jpg" alt="Galería asimétrica con fotos de la agrupación en tarima" width="400" /> | <img src="docs/preview-cta.jpg" alt="Cierre de conversión con el titular ¿Cuándo es la fiesta? y botón de WhatsApp" width="400" /> |

---

## Características técnicas

### 1. WhatsApp como fuente única de verdad

Todos los puntos de contacto —navbar, hero, repertorio, galería, CTA principal, teléfono visible y botón flotante— se generan en tiempo de ejecución desde una sola constante:

```js
const WHATSAPP_NUMBER = "573005479099"; // Modificable aquí
```

`initWhatsApp()` recorre los elementos `[data-wa]`, construye la URL `https://wa.me/<número>?text=<mensaje>` con `encodeURIComponent`, añade `target="_blank"` y `rel="noopener noreferrer"`, y actualiza el teléfono formateado. El mensaje por defecto puede sobrescribirse por botón con `data-wa-message`.

### 2. Repertorio interactivo sin librerías

- 25 temas definidos en el HTML; cada uno lleva su categoría en `data-category` (`tropical` o `clasicos`).
- Tres filtros con estado `aria-pressed` que muestran u ocultan elementos y actualizan el contador (`role="status"`, `aria-live="polite"`).
- El reflujo tipográfico se resuelve con **CSS Multi-column Layout**: dos columnas en tablet/escritorio, una en móvil.
- Animación de entrada escalonada con `--order` y respeto por `prefers-reduced-motion`.

### 3. Fallbacks de imagen diseñados, no improvisados

Las fotos locales pueden no existir todavía. Cada imagen crítica tiene `onerror` en el HTML y un chequeo adicional en JavaScript para casos en los que el error ocurre antes de que el script esté listo:

```html
<img
  src="./assets/simon-morales.jpg"
  alt="Simón Morales, voz y guitarra de Santo y Seña"
  onerror="this.closest('[data-fallback]').classList.add('is-fallback'); this.hidden = true;"
/>
```

La clase `.is-fallback` oculta la imagen rota y activa un placeholder editorial con el wordmark, iniciales del músico y una textura de rayos. El prototipo nunca muestra el icono de imagen rota.

### 4. Navegación accesible y consciente del scroll

- Header sticky con estado visual al hacer scroll.
- Menú móvil con `aria-expanded`, `aria-controls`, cierre con `Escape`, clic fuera o al elegir un enlace, y cierre automático al pasar a escritorio.
- Enlace activo según la sección visible mediante `IntersectionObserver`.
- `scroll-padding-top` para que el header fijo no tape los títulos al navegar por anclas.

### 5. Sistema de diseño en CSS

- Variables CSS para color, tipografía, radios, easing, reglas y grano.
- `styles.css` organizado por módulos numerados: tokens/base, header, hero, integrantes, fiestas, repertorio, galería, CTA, footer, WhatsApp flotante, responsive y movimiento reducido.
- Mobile-first con breakpoints en `600px`, `640px`, `720px` y `900px`.
- Sin utilidades de terceros ni estilos inline; una sola hoja de estilos para todo el sitio.

### 6. Movimiento con intención

- Una única secuencia de entrada en el hero, escalonada por bloques.
- Marquesina de canciones en CSS, pausada al hover.
- Micro-interacciones en botones, perfiles y galería.
- `@media (prefers-reduced-motion: reduce)` desactiva animaciones y scroll suave.

---

## Stack

| Capa | Tecnología | Uso |
| --- | --- | --- |
| Estructura | **HTML5 semántico** | Landmarks, secciones, metadatos Open Graph/Twitter, canonical y datos en atributos `data-*` |
| Estilos | **CSS3** | Custom properties, Grid, Multi-column, `clamp()`, `aspect-ratio`, `:focus-visible`, animaciones |
| Interacción | **JavaScript (ES6+)** | Módulos por función dentro de una IIFE, sin dependencias |
| Tipografía | **Google Fonts** | Fraunces (variable) + Plus Jakarta Sans |
| Despliegue | **GitHub Pages** | Rama `main`, contenido estático en la raíz, `.nojekyll` |

No hay `node_modules`, bundler, framework CSS ni librería de iconos. Los únicos recursos externos en runtime son las fuentes de Google.

---

## Estructura del proyecto

```text
santo-y-sena-landing/
├── index.html                  # Estructura semántica, contenido y metadatos
├── css/
│   └── styles.css              # Sistema de diseño y módulos de UI
├── js/
│   └── main.js                 # WhatsApp, filtros, navegación y fallbacks
├── assets/
│   ├── logo-santo-y-sena.png   # Logo real con fondo transparente
│   ├── hero-grupo.jpg          # Foto grupal completa (16:9)
│   ├── galeria-1.jpg … galeria-4.jpg
│   └── (pendientes) simon-morales.jpg, diego-pino.jpg,
│       didier-gomez.jpg, oscar-cuenca.jpg
├── docs/                       # Capturas del proyecto para documentación
├── .gitignore                  # Excluye fuentes HEIC/TIFF, .DS_Store, etc.
├── .nojekyll                   # Evita el procesamiento de Jekyll en GitHub Pages
├── LICENSE                     # MIT para el código
└── README.md
```

### Flujo de inicialización

```text
DOMContentLoaded (script defer)
        │
        ├── initWhatsApp()         → [data-wa] + [data-wa-display]
        ├── initYear()             → año actual en el footer
        ├── initHeader()           → estado .is-scrolled
        ├── initMobileMenu()       → menú accesible
        ├── initActiveNav()        → IntersectionObserver
        ├── initRepertoire()       → filtros + contador
        └── initImageFallbacks()   → refuerzo de onerror
```

---

## Decisiones de ingeniería

**Cero dependencias, con arquitectura.** Aunque el sitio es pequeño, el JavaScript está dividido en funciones de inicialización con una sola responsabilidad. Cada una se puede leer, probar o eliminar sin afectar a las demás.

**El contenido vive cerca de su presentación.** Las categorías de las canciones (`data-category`) y los mensajes de WhatsApp (`data-wa-message`) son atributos del HTML. Cambiar una canción de filtro o el texto de un botón no obliga a tocar la lógica.

**Los fallbacks forman parte de la dirección de arte.** En lugar de un `alt` roto o un fondo gris, cada tipo de imagen tiene un placeholder coherente con la marca. Esto permitió construir y desplegar el prototipo antes de tener los retratos finales de los músicos.

**La accesibilidad se diseña desde el marcado.** Los filtros son `<button>` reales, el contador es una región `aria-live`, el menú móvil expone su estado con ARIA, el foco es visible y el contenido tiene un enlace para saltar al `main`.

**CSS legible antes que CSS corto.** Los selectores son explícitos y las secciones están separadas por módulos. Las utilidades se limitan a piezas reutilizables reales (`.container`, `.btn`, `.display-title`, `.text-link`, `.icon`).

---

## Accesibilidad y rendimiento

- **HTML semántico:** `header`, `nav`, `main`, `section`, `article`, `figure`, `footer` y jerarquía de encabezados consistente.
- **Foco visible:** `:focus-visible` con contraste adaptado sobre fondos claros, oscuros y terracota.
- **Contraste:** combinaciones principales de texto verificadas para AA (tinta sobre pergamino, terracota sobre pergamino, crema sobre terracota, dorado sobre espresso nocturno).
- **Teclado:** menú móvil, enlaces, filtros y CTAs operables sin ratón.
- **Imágenes:** `alt` descriptivo en fotos de contenido, `width`/`height` para reservar espacio, `loading="lazy"` fuera del primer pliegue y `fetchpriority="high"` en hero y logo.
- **Peso:** el sitio completo con imágenes ronda los **3 MB**; no carga JavaScript de terceros.
- **Estabilidad visual:** proporciones reservadas para fotos y logo; el hero usa una proporción 16:9 explícita también en su fallback.
- **Privacidad:** sin cookies, sin analítica y sin peticiones a APIs externas más allá de Google Fonts.

---

## Cómo ejecutarlo localmente

No requiere instalación de dependencias ni paso de build:

```bash
git clone https://github.com/TheSSaii/santo-y-sena-landing.git
cd santo-y-sena-landing
python3 -m http.server 4173
```

Abre [http://localhost:4173](http://localhost:4173). También puedes abrir `index.html` directamente en el navegador.

---

## Personalización

### Cambiar el número de WhatsApp

Edita la primera línea de `js/main.js`:

```js
const WHATSAPP_NUMBER = "573005479099"; // Modificable aquí
```

Los siete enlaces `[data-wa]` y el teléfono visible se actualizan automáticamente. Para un mensaje distinto en un botón concreto:

```html
<a href="#reservar" data-wa data-wa-message="Hola, quiero preguntar por el repertorio decembrino.">
  Preguntar por diciembre
</a>
```

### Reclasificar una canción

Cada tema del repertorio es un `<li class="song" data-category="...">`. Cambia `tropical` por `clasicos` (o viceversa) y el filtro y el contador se ajustan solos.

### Fotos

| Archivo | Estado | Notas |
| --- | --- | --- |
| `assets/logo-santo-y-sena.png` | Listo | Logo suministrado, con el pergamino convertido en transparencia |
| `assets/hero-grupo.jpg` | Listo | Foto grupal completa, sin recortes, en proporción 16:9 |
| `assets/galeria-1.jpg` … `galeria-4.jpg` | Listo | Fotos de tarima suministradas; `galeria-3` y `galeria-4` son recortes de las mismas fuentes |
| `assets/simon-morales.jpg` | Pendiente | Retrato 4:5; mientras no exista se muestra el fallback “SM” |
| `assets/diego-pino.jpg` | Pendiente | Retrato 4:5; fallback “DP” |
| `assets/didier-gomez.jpg` | Pendiente | Retrato 4:5; fallback “DG” |
| `assets/oscar-cuenca.jpg` | Pendiente | Retrato 4:5; fallback “ÓC” |

---

## Estado del proyecto y próximos pasos

- [x] Dirección de arte y sistema de diseño en CSS
- [x] Maquetación responsive mobile-first (320 px – 1920 px)
- [x] Repertorio interactivo con filtros y contador accesible
- [x] Enlaces de WhatsApp centralizados y mensaje prellenado
- [x] Menú móvil accesible y navegación con sección activa
- [x] Fallbacks editoriales para imágenes ausentes
- [x] Documentación, capturas y despliegue en GitHub Pages
- [ ] Integrar los retratos finales de los cuatro integrantes
- [ ] Conectar un dominio propio cuando la agrupación lo defina
- [ ] Añadir analítica ligera y respetuosa de la privacidad (opcional)

---

## Autor

**TheSSaii** — Desarrollo web, dirección de arte front-end y despliegue.

- GitHub: [@TheSSaii](https://github.com/TheSSaii)
- Proyecto: [santo-y-sena-landing](https://github.com/TheSSaii/santo-y-sena-landing)

---

## Licencia

El **código fuente** de este proyecto está bajo la [Licencia MIT](LICENSE).

El nombre **Santo y Seña**, su logotipo, sus fotografías y su identidad visual son propiedad de la agrupación y **no están cubiertos** por la licencia MIT. Las imágenes se incluyen en este repositorio con fines de demostración del sitio.

---

<div align="center">
  <sub>Hecho con cariño para la parranda — sin frameworks y sin pistas pregrabadas.</sub>
</div>
