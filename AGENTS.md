# Contexto para agentes

App web para el celular, de una sola persona, que sigue sus metas del cuerpo mes a mes durante 2027 y tiene a mano las ideas de comidas de su plan de nutrición. Leé también el `README.md`, que explica el funcionamiento y el cifrado.

- App: https://breajp.github.io/seguimiento-2027/, publicada por GitHub Pages desde `main` de este repo.
- Datos compartidos: https://github.com/breajp/seguimiento-2027-datos, con un solo archivo cifrado que escribe el teléfono del dueño.
- El link personal es `https://breajp.github.io/seguimiento-2027/#plan=<clave>`. La clave abre el plan y los datos compartidos. No está en el repo ni en este archivo: si hace falta, la pasa el dueño aparte.

## Reglas que no se rompen

- Los datos de salud son privados y el repo es público. El plan va solo cifrado en `plan.cifrado.json`. Nunca subas `plan.json` en claro ni la clave, y no las escribas en archivos del repo, issues o logs.
- Los mensajes de commit, los PRs y este archivo no llevan valores personales: ni medidas, ni metas, ni pesos.
- Para editar el plan, descifralo en una carpeta temporal con `chmod 700` usando `herramientas/descifrar-plan.mjs`, editalo, volvé a cifrarlo con `PLAN_CLAVE=<clave> node herramientas/cifrar-plan.mjs plan.json plan.cifrado.json`, descifralo otra vez para comparar con `cmp` y borrá la carpeta.
- Sin dependencias ni build. Todo texto entra con `textContent` a través de `h()` y `s()` en `app.js`, nunca como HTML. La política de seguridad de contenido de `index.html` solo deja el mismo sitio y `api.github.com`.
- Si cambia un archivo que sirve la app, subí `CACHE` en `sw.js`. Si el plan suma campos que la app vieja descartaría, subí `ESQUEMA_PLAN` en `app.js`.
- Después de cada push, esperá que `gh api repos/breajp/seguimiento-2027/pages/builds/latest` muestre el commit como `built` y compará los archivos publicados con los locales.
- No sumes cosas para cargar todos los días. El dueño lo pidió así: solo se anotan pesajes sueltos y una medición por mes.

## Cómo está armada

- `app.js` tiene toda la lógica, en un solo módulo: constantes, saneo de datos, cálculo de metas, plan cifrado, compartir y una función por vista. Las vistas son Inicio, Evolución, Comidas y Ajustes.
- `styles.css` define los dos temas con variables. El oscuro es negro con un acento brasa, `#f26a2e`, y el claro usa los mismos nombres de variables en `:root[data-tema="claro"]`.
- `tema.js` corre antes de pintar y elige el tema según Ajustes o el modo del teléfono.
- `sw.js` sirve la app sin conexión. Pide la red primero, con 4 segundos de espera, y guarda las fotos de `fotos/` en un cache aparte que no se borra.
- Los datos viven en `localStorage`: `seguimiento-2027` guarda los datos, `seguimiento-2027-plan` la clave, `seguimiento-2027-permiso` el permiso de GitHub y `seguimiento-2027-tema` la apariencia.

## Decisiones del dueño

- Las metas siguen una curva y no una recta. Enero arranca un 5 % peor, de febrero a octubre se sube hasta pasar la meta un 10 % del camino, y noviembre y diciembre ceden hasta cerrar el año justo en la meta. Están en `CURVA` y `PICO`.
- La meta que se pone es la de diciembre. El arranque es el último dato de antes de 2027.
- Cada mes se pinta recién cuando cierra, con el último valor medido en ese mes: cumplido, no cumplido, que va rayado, o sin medición.
- Las metas que no se ponen a mano se calculan de las otras en `metaDe`. La masa ósea no lleva meta.
- Si la meta es igual al arranque, cuenta como mantenerse dentro del 1 %.
- Inicio muestra el somatotipo de Heath y Carter calculado de los pliegues, los perímetros y los diámetros.
- Comidas son ideas que entran en el plan, no un menú por día. Cada idea trae una foto generada con Figma AI, con el mismo estilo: plato de cerámica oscura sobre piedra carbón y luz cálida de costado. También trae macros aproximados.
- Compartir: el teléfono con el permiso publica pesajes, mediciones y metas cifrados en el repo de datos. Los otros teléfonos con el link los ven en solo lectura. El permiso de GitHub alcanza solo a ese repo.

## Probar

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Las pruebas se hacen con Playwright sobre `http://127.0.0.1:8765`, con `service_workers='block'` y la fecha fija reemplazando `window.Date` en un init script, porque casi todo depende del mes. Para compartir, simulá `api.github.com` con `context.route`. Antes de publicar, revisá los dos temas en 360, 390 y 430 px de ancho, sin desborde horizontal ni errores de consola. Apagá el servidor al terminar.

## Cómo escribir

Los textos van en español rioplatense, cortos, sin rayas, sin paréntesis y sin eslóganes. Esto vale para la app, el README y los commits.
