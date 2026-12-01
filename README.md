# andresguanipa.github.io

Mi sitio web personal: https://andresguanipa.github.io/

Sitio estático (HTML, CSS y JavaScript sin frameworks) publicado con GitHub Pages.

## Estructura

```
index.html            # Contenido (inglés por defecto)
assets/css/main.css   # Estilos, temas claro/oscuro y animaciones
assets/js/i18n.js     # Traducciones al español y textos del typewriter
assets/js/main.js     # Interacciones: idioma, tema, scroll, filtros, canvas del hero
```

## Editar contenido

- Los textos en inglés están en `index.html`. Cada texto traducible lleva `data-i18n="clave"`.
- La versión en español de esa clave va en `assets/js/i18n.js`.
- Las frases del efecto de escritura del hero están en `I18N.roles`.

## Probar en local

```bash
python3 -m http.server 8000
```

Luego abrir http://localhost:8000
