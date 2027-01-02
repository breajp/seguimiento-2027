# 2027

App web para el celular que sigue las metas del cuerpo mes a mes durante 2027, con el plan de nutrición a mano.

Se publica en GitHub Pages: https://breajp.github.io/seguimiento-2027/

## Cómo funciona

No se registran entrenos, comidas ni agua. El peso se anota cada vez que hay un pesaje, con el botón de Inicio, y una vez por mes se carga la medición: el informe de la nutricionista o las medidas propias. Si el mismo día hay pesaje y medición, vale el pesaje. Una medición con una fecha que ya existe completa la que había, y un número fuera de rango se rechaza mostrando el rango. Los pesajes se borran desde la hoja de peso y las mediciones desde la tabla de Evolución, tocando la fecha.

El arranque de cada métrica es el último dato de antes de 2027, o el primero del año si no hay. La meta que se pone es la de diciembre. Octubre la pasa por un 10 % del camino, el punto más alto de la curva.

- **Inicio** arranca con el objetivo principal partido en doce meses, con la meta del mes y si vas al día. Las metas siguen una curva: enero arranca un poco peor, de febrero a octubre se mejora hasta pasar la meta y en noviembre y diciembre se cede un poco para cerrar el año en la meta. Cada mes se pinta cuando cierra con el último valor medido en ese mes: lleno si llegó a su meta, rayado en rojo si no, y con solo el borde si no hubo medición. Debajo muestra cada métrica con su valor, la meta del mes y la de diciembre, el somatotipo de Heath y Carter en la somatocarta y si ya se cargó la medición del mes.
- **Evolución** grafica el objetivo principal mes a mes: tu línea como un área suave y, punteada, la curva del objetivo. Las demás métricas van en una lista con su línea en chico, y al tocar una se abre su gráfico en una hoja. Abajo, en Mediciones, están los datos de la última: índices, perímetros, pliegues y las cinco masas, con la tabla de todas.
- **Comidas** junta ideas que entran en el plan, sin repetir, para desayuno y merienda, almuerzo, cena y entre comidas. Abre en la comida que toca según la hora. Debajo dice cómo armar el plato y lista los alimentos que entran. Las ideas van en `ideas` del plan cifrado; si un plan no las trae, salen del menú y de las opciones. Cada idea puede traer `foto`, una imagen de `fotos/` con nombre al azar para que el repo no diga qué plato es, y `macros` con proteína, carbohidratos, grasas y calorías aproximados. Las fotos se generaron con Figma AI y el service worker las guarda en el teléfono la primera vez, en un cache aparte que no se borra con cada versión.
- **Ajustes** carga el plan con el link, elige la apariencia clara, oscura o la del teléfono, y baja o carga una copia de los datos.

Las metas se cambian tocando cada métrica. Las que no se ponen a mano salen de las otras: la masa muscular sale del índice músculo/óseo y la masa ósea; la adiposa es el peso meta menos el músculo, el hueso, la piel y la masa residual de la última medición; de ahí salen el índice adiposo/muscular y el IMC.

Los datos quedan en el `localStorage` del teléfono y nunca salen de ahí. No hay servidor, cuentas ni analítica. La copia es un JSON que se baja desde Ajustes. Al cargarla, la app la valida campo por campo y descarta lo que no reconoce. Los días que se cargaron en la versión anterior siguen en la copia aunque la app ya no los muestre.

## El plan cifrado

El plan y las mediciones son datos de salud y el repo es público, así que `plan.cifrado.json` va cifrado con AES-GCM de 256 bits. La clave viaja en el fragmento del link personal, `#plan=<clave>`, que el navegador nunca manda al servidor. Al abrir el link, la app baja el archivo, lo descifra en el teléfono, lo valida, lo guarda en `localStorage` y borra la clave de la barra de direcciones.

En el iPhone, la app instalada en la pantalla de inicio no comparte los datos con Safari. Por eso el link también se puede pegar en Inicio, en Comidas o en Ajustes.

La clave queda guardada en el teléfono. Cada vez que la app abre con conexión, compara la versión de `plan.cifrado.json` con la que tiene y, si cambió, la baja sola. Las mediciones nuevas completan las que tienen la misma fecha. La versión incluye `ESQUEMA_PLAN` de `app.js`, que sube cuando el plan trae campos nuevos, para que un teléfono que lo bajó con una app vieja lo vuelva a bajar entero.

## Compartir con otro teléfono

El teléfono que carga los datos puede publicarlos para que otro teléfono con el link, el de la nutricionista, los vea sin poder cambiarlos. Se activa en Ajustes, en Compartir, pegando un permiso de GitHub de grano fino que solo tiene el repo `breajp/seguimiento-2027-datos` con Contents en lectura y escritura. Ese repo es aparte para que el permiso no pueda tocar el código de esta app.

Cada vez que algo cambia, la app cifra los pesajes, las mediciones y las metas con la misma clave del plan y escribe `datos.cifrado.json` en ese repo con la API de GitHub. Un teléfono sin permiso lee el archivo sin autenticarse, lo descifra y reemplaza con eso sus pesajes, mediciones y metas. Ahí la app esconde lo que sirve para cargar o cambiar datos. La primera vez guarda una copia de lo que ese teléfono tenía, y si después se activa el permiso en él, esa copia se suma a lo publicado. Si dos teléfonos publican, el segundo suma lo que ya estaba antes de escribir.

El permiso queda solo en el `localStorage` del teléfono, no va en la copia de los datos y se borra con Borrar todo. Si vence, Ajustes lo dice y hay que crear otro.

La clave no está en el repo. Para cifrar un plan nuevo:

```sh
node herramientas/cifrar-plan.mjs plan.json plan.cifrado.json
```

Imprime una clave nueva. Para mantener la anterior, y que el link de siempre siga andando, se pasa en la variable `PLAN_CLAVE`. El `plan.json` en claro nunca se sube.

## Archivos

- `index.html`: la estructura y la política de seguridad de contenido.
- `app.js`: toda la lógica, sin dependencias.
- `styles.css`: el diseño, con los dos temas en variables.
- `tema.js`: pone el tema antes de pintar la página, para que no parpadee.
- `plan.cifrado.json`: el plan de nutrición cifrado.
- `herramientas/cifrar-plan.mjs` y `herramientas/descifrar-plan.mjs`: cifran y descifran el plan.
- `AGENTS.md`: el contexto y las reglas para un agente que trabaje en el repo.
- `sw.js`: guarda la app para que abra sin conexión. Pide siempre la red primero, así cada versión nueva llega sola. Si llega una versión con una hoja abierta, la app recarga recién al cerrarla.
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
- La política de seguridad de contenido solo deja cargar scripts, estilos e imágenes del mismo sitio, y conectarse al mismo sitio y a `api.github.com`.
- El permiso de GitHub para compartir alcanza solo al repo de datos, que guarda un archivo cifrado y autenticado con AES-GCM: con el permiso no se puede leer nada ni tocar la app.
