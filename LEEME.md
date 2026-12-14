# Invitación · Nos Graduamos · 9no B · Promoción 2026

Página estática (HTML, CSS y JavaScript, sin dependencias) para la graduación del 9no B
del Colegio Agustín Fernando de Pinedo: jueves 17/12/2026, 20:00 hs, Complejo José Meza (Ñemby).

## Antes de publicar

1. **Número de WhatsApp para las confirmaciones**: `invitacion.js`, `CONFIG.whatsapp`
   (código del país sin el 0: `0981 123 456` → `'595981123456'`). Mientras esté vacío, el botón
   «Confirmar por WhatsApp» avisa que falta.
2. **Vista previa de WhatsApp**: en `index.html`, `og:url` y `og:image` tienen que ser la dirección completa
   donde quede publicada: hoy `https://nosgraduamos-9nob.github.io/`.

## Dónde está publicada

<https://nosgraduamos-9nob.github.io/>: repositorio `nosgraduamos-9nob/nosgraduamos-9nob.github.io`
(organización gratuita de GitHub a cargo de la cuenta `brahianmoran1-ai`), GitHub Pages desde `main`, carpeta raíz.
Un cambio se publica con `git push`.

## Probar en la PC

    node .claude/servidor.js

y abrir <http://localhost:8790/>. Ese servidor es sólo para probar; GitHub Pages no lo usa
(no publica las carpetas que empiezan con punto).

## Qué hay

| Archivo | Qué es |
|---|---|
| `index.html` | El contenido: sobre de entrada, portada, cuenta regresiva, foto de la promoción, dedicatoria, la celebración (con mapa), galería y confirmación |
| `estilos.css` | El diseño: azul del uniforme, dorado y marfil |
| `invitacion.js` | Sobre, destellos, confeti, cuenta regresiva, visor de fotos, confirmación por WhatsApp |
| `graduacion.ics` | El evento para agendar en iPhone (en Android abre Google Calendar) |
| `img/` | Foto de la promoción, imagen para la vista previa y los 30 retratos (29 del álbum «9NO B» y uno que llegó después) |

Tiene fotos de menores: `robots.txt` les cierra la página a los buscadores (Google, Bing…) por nombre.
No lleva `<meta name="robots" content="noindex">` ni `User-agent: *`: con eso WhatsApp no armaba la tarjeta del enlace.
