# 2027

App web para el celular que lleva el registro de comidas, agua, sueño, peso y entrenos del 2027.

Se publica en GitHub Pages: https://breajp.github.io/seguimiento-2027/

## Cómo funciona

- **Hoy** carga las comidas del día con calorías y proteína, los vasos de agua, los entrenos, el peso y las horas de sueño.
- **Año** suma los días con entreno, las horas, los kilómetros, las semanas que cumplieron la meta de días de entreno y los días con las cuatro metas del día. Muestra el calendario del año con el entreno o las metas de cada día.
- **Progreso** grafica el peso, los minutos de entreno, las calorías, la proteína y las horas por deporte en las últimas 4 semanas, las últimas 12 o el año.
- **Ajustes** cambia las metas y baja o carga una copia de los datos.

Los datos quedan en el `localStorage` del teléfono y nunca salen de ahí. No hay servidor, cuentas ni analítica. La copia es un JSON que se baja desde Ajustes. Al cargarla, la app la valida campo por campo y descarta lo que no reconoce.

Las calorías de las comidas comunes y las que se queman en cada entreno son aproximadas. Las de entreno salen de los MET del Compendium of Physical Activities, multiplicados por el último peso cargado y por la duración.

## Archivos

- `index.html`: la estructura y la política de seguridad de contenido.
- `app.js`: toda la lógica, sin dependencias.
- `comidas.js`: la lista de comidas comunes con sus valores por porción.
- `styles.css`: el diseño.
- `sw.js`: guarda la app para que abra sin conexión. Pide siempre la red primero, así cada versión nueva llega sola.
- `manifest.webmanifest` e `icons/`: para instalarla en la pantalla de inicio.

## Probarla en local

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Y abrir http://127.0.0.1:8765. El service worker solo se registra en https o en `localhost`.

## Publicar

GitHub Pages publica la rama `main` desde la raíz. Al cambiar algún archivo, conviene subir la versión de `CACHE` en `sw.js` para que el teléfono descarte la copia vieja.

## Seguridad

- No tiene dependencias ni build, así que Dependabot no tiene manifests que revisar y no hay `.github/dependabot.yml`.
- El repo tiene prendidas las alertas de Dependabot, sus PRs de seguridad, el secret scanning y el push protection.
- Todo el texto que escribe el usuario se inserta con `textContent`, nunca como HTML.
- La política de seguridad de contenido solo deja cargar scripts, estilos e imágenes del mismo sitio.
