# 2027

App web para el celular que sigue el plan de nutrición y los entrenos del 2027.

Se publica en GitHub Pages: https://breajp.github.io/seguimiento-2027/

## Cómo funciona

- **Hoy** arranca con el objetivo principal: el valor de hoy, la meta, de dónde arrancó y cuánto falta. Después muestra el menú del día según el plan y registra cada comida como lo del menú, otra opción del plan o fuera del plan. También lleva el agua, las frutas, los pasos, la palta de la semana, los entrenos, el peso y el sueño. Las cuatro metas del día son las cuatro comidas dentro del plan, las frutas, el agua y los pasos.
- **Plan** muestra los horarios, el menú de las dos semanas con el día de hoy marcado, las opciones de cada comida, qué comer entre comidas, las listas de alimentos y las recomendaciones.
- **Año** suma el porcentaje de comidas en plan, los días con las cuatro metas, las sesiones de fuerza, las semanas que llegaron a la meta de fuerza, los días con entreno, los kilómetros y el cambio de peso. Muestra el calendario del año con las metas o el entreno de cada día.
- **Progreso** arranca con las metas y los datos de la última medición: básicos, índices, perímetros, pliegues y las cinco masas. Los índices músculo/óseo, adiposo/muscular, cintura/cadera y el IMC se calculan de cada medición. Abajo grafica el peso, las comidas en plan, los pasos, los minutos de entreno y las horas por deporte en las últimas 4 semanas, las últimas 12 o el año.
- **Ajustes** cambia las metas, elige qué semana del menú toca y baja o carga una copia de los datos.

Los datos quedan en el `localStorage` del teléfono y nunca salen de ahí. No hay servidor, cuentas ni analítica. La copia es un JSON que se baja desde Ajustes. Al cargarla, la app la valida campo por campo y descarta lo que no reconoce.

Las calorías que se queman en cada entreno son aproximadas. Salen de los MET del Compendium of Physical Activities, multiplicados por el último peso cargado y por la duración.

## El plan cifrado

El plan y las mediciones son datos de salud y el repo es público, así que `plan.cifrado.json` va cifrado con AES-GCM de 256 bits. La clave viaja en el fragmento del link personal, `#plan=<clave>`, que el navegador nunca manda al servidor. Al abrir el link, la app baja el archivo, lo descifra en el teléfono, lo valida, lo guarda en `localStorage` y borra la clave de la barra de direcciones.

En el iPhone, la app instalada en la pantalla de inicio no comparte los datos con Safari. Por eso el link también se puede pegar en Plan o en Ajustes.

La clave queda guardada en el teléfono. Cada vez que la app abre con conexión, compara la versión de `plan.cifrado.json` con la que tiene y, si cambió, la baja sola. Las mediciones nuevas completan las que tienen la misma fecha.

La clave no está en el repo. Para cifrar un plan nuevo:

```sh
node herramientas/cifrar-plan.mjs plan.json plan.cifrado.json
```

Imprime una clave nueva. Para mantener la anterior, y que el link de siempre siga andando, se pasa en la variable `PLAN_CLAVE`. El `plan.json` en claro nunca se sube.

## Archivos

- `index.html`: la estructura y la política de seguridad de contenido.
- `app.js`: toda la lógica, sin dependencias.
- `styles.css`: el diseño.
- `plan.cifrado.json`: el plan de nutrición cifrado.
- `herramientas/cifrar-plan.mjs`: cifra el plan.
- `sw.js`: guarda la app para que abra sin conexión. Pide siempre la red primero, así cada versión nueva llega sola.
- `manifest.webmanifest` e `icons/`: para instalarla en la pantalla de inicio.

## Probarla en local

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Y abrir http://localhost:8765. El service worker solo se registra en https o en `localhost`.

## Publicar

GitHub Pages publica la rama `main` desde la raíz. Al cambiar algún archivo, conviene subir la versión de `CACHE` en `sw.js` para que el teléfono descarte la copia vieja.

## Seguridad

- No tiene dependencias ni build, así que Dependabot no tiene manifests que revisar y no hay `.github/dependabot.yml`.
- El repo tiene prendidas las alertas de Dependabot, sus PRs de seguridad, el secret scanning y el push protection.
- Todo el texto, el del usuario y el del plan, se inserta con `textContent`, nunca como HTML.
- La política de seguridad de contenido solo deja cargar scripts, estilos e imágenes del mismo sitio.
