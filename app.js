import { COMIDAS_COMUNES } from './comidas.js';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

const CLAVE = 'seguimiento-2027';
const ANIO = 2027;
const VERSION = 1;

const OBJETIVOS_BASE = { kcal: 2200, modo: 'mantener', prot: 140, agua: 8, sueno: 7, diasEntreno: 4, pesoMeta: null };

const MOMENTOS = [
  ['desayuno', 'Desayuno'],
  ['almuerzo', 'Almuerzo'],
  ['merienda', 'Merienda'],
  ['cena', 'Cena'],
  ['extras', 'Entre comidas'],
];

// MET aproximados del Compendium of Physical Activities.
const DEPORTES = {
  correr: { nombre: 'Correr', met: 9.8, distancia: true },
  fuerza: { nombre: 'Fuerza', met: 5 },
  bici: { nombre: 'Bici', met: 7.5, distancia: true },
  caminar: { nombre: 'Caminar', met: 3.5, distancia: true },
  natacion: { nombre: 'Natación', met: 7, distancia: true },
  padel: { nombre: 'Pádel', met: 6 },
  futbol: { nombre: 'Fútbol', met: 7 },
  tenis: { nombre: 'Tenis', met: 7.3 },
  yoga: { nombre: 'Yoga', met: 2.5 },
  otro: { nombre: 'Otro', met: 5 },
};

const INTENSIDADES = {
  suave: { nombre: 'Suave', factor: 0.75 },
  media: { nombre: 'Media', factor: 1 },
  fuerte: { nombre: 'Fuerte', factor: 1.25 },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const INICIALES = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

const ICONOS = {
  hoy: [{ c: [12, 12, 4] }, 'M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2', 'M5.6 5.6 7 7', 'M17 17l1.4 1.4', 'M5.6 18.4 7 17', 'M17 7l1.4-1.4'],
  ano: ['M4.5 4.5h6v6h-6z', 'M13.5 4.5h6v6h-6z', 'M4.5 13.5h6v6h-6z', 'M13.5 13.5h6v6h-6z'],
  progreso: ['M4 19.5h16', 'M5 15.5l4.2-4.5 3.3 3 6.5-7.5'],
  ajustes: ['M4 7h8.5', 'M17.5 7H20', { c: [15, 7, 2.3] }, 'M4 17h2.5', 'M11.5 17H20', { c: [9, 17, 2.3] }],
  mas: ['M12 5v14', 'M5 12h14'],
  menos: ['M5 12h14'],
  izq: ['M14.5 5.5 8 12l6.5 6.5'],
  der: ['M9.5 5.5 16 12l-6.5 6.5'],
  calendario: ['M4.5 6.5h15v13h-15z', 'M4.5 10.5h15', 'M8.5 3.5v4', 'M15.5 3.5v4'],
  buscar: [{ c: [11, 11, 6] }, 'M20 20l-4.6-4.6'],
  gota: ['M12 3.8c3.1 4.1 5.6 7.1 5.6 10.1a5.6 5.6 0 0 1-11.2 0c0-3 2.5-6 5.6-10.1z'],
  correr: [{ c: [15.5, 4.6, 1.9] }, 'M14 8.2l-2.5 5', 'M11.5 13.2 8 15.6l-2.6-.4', 'M11.5 13.2l2.6 3-1 4.6', 'M13.6 9.3l3.4 2.3', 'M13.6 9.3 10 8.6l-2 2.3'],
  fuerza: ['M6.5 7v10', 'M17.5 7v10', 'M3.5 9.5v5', 'M20.5 9.5v5', 'M6.5 12h11'],
  bici: [{ c: [6, 16.5, 3.5] }, { c: [18, 16.5, 3.5] }, 'M6 16.5 10 9.5l2 7H6', 'M10 9.5h5.5L12 16.5', 'M15.5 9.5 18 16.5', 'M15.5 9.5 14.8 7H17', 'M8.8 9.5h2.6'],
  caminar: [{ c: [12.5, 4.6, 1.9] }, 'M12 8.2l-.5 5.8', 'M11.5 14 9 20.5', 'M11.5 14l2.5 3 .5 3.5', 'M11.9 9.6 9.4 12', 'M11.9 9.6l2.6 2.4'],
  natacion: [{ c: [16, 6.5, 1.9] }, 'M5 11.5l5-3 4 3', 'M2.5 15.5c1.6 0 1.6-1.2 3.2-1.2s1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2', 'M2.5 19.5c1.6 0 1.6-1.2 3.2-1.2s1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2'],
  padel: ['M12 3a5.5 5.5 0 0 1 5.5 5.5c0 3.2-2.3 5.8-5.5 6.5-3.2-.7-5.5-3.3-5.5-6.5A5.5 5.5 0 0 1 12 3z', 'M12 15v6', { c: [10, 7.8, 0.5] }, { c: [14, 7.8, 0.5] }, { c: [12, 10.6, 0.5] }],
  futbol: [{ c: [12, 12, 8.5] }, 'M12 8.2l3.4 2.5-1.3 4h-4.2l-1.3-4z', 'M12 8.2V3.5', 'M15.4 10.7l4.3-1.5', 'M14.1 14.7l2.7 3.6', 'M9.9 14.7l-2.7 3.6', 'M8.6 10.7 4.3 9.2'],
  tenis: [{ c: [12, 12, 8.5] }, 'M5.2 7.2c2.8 2.6 2.8 7 0 9.6', 'M18.8 7.2c-2.8 2.6-2.8 7 0 9.6'],
  yoga: ['M12 19.5c-1.8-2.2-2.6-4.6-2.6-7.2S10.2 7.1 12 5c1.8 2.1 2.6 4.6 2.6 7.3s-.8 5-2.6 7.2z', 'M12 19.5c-3.5 0-6.6-1.7-8.5-4.7 3 .1 5.6 1.4 7.3 3.6', 'M12 19.5c3.5 0 6.6-1.7 8.5-4.7-3 .1-5.6 1.4-7.3 3.6'],
  otro: ['M12 3.5l1.9 6.6 6.6 1.9-6.6 1.9-1.9 6.6-1.9-6.6-6.6-1.9 6.6-1.9z'],
};

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const NS = 'http://www.w3.org/2000/svg';
const nf0 = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 });
const nf1f = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function h(tag, props, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'style') Object.assign(el.style, v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'value') el.value = v;
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  agregar(el, hijos);
  return el;
}

function s(tag, attrs, ...hijos) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, String(v));
  }
  agregar(el, hijos);
  return el;
}

function agregar(el, hijos) {
  for (const c of hijos.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

function icono(nombre, clase = 'icono') {
  const partes = ICONOS[nombre] || ICONOS.otro;
  return s('svg', { class: clase, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' },
    partes.map((p) => (typeof p === 'string' ? s('path', { d: p }) : s('circle', { cx: p.c[0], cy: p.c[1], r: p.c[2] }))));
}

const pad = (n) => String(n).padStart(2, '0');
const aClave = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const deClave = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};
const sumarDias = (k, n) => {
  const d = deClave(k);
  d.setDate(d.getDate() + n);
  return aClave(d);
};
const hoyClave = () => aClave(new Date());
const lunesDe = (k) => {
  const d = deClave(k);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return aClave(d);
};
const diasEntre = (a, b) => Math.round((deClave(b) - deClave(a)) / 864e5);
const diaDelAnio = (k) => diasEntre(`${ANIO}-01-01`, k) + 1;
const DIAS_ANIO = diasEntre(`${ANIO}-01-01`, `${ANIO + 1}-01-01`);

function fechaLarga(k) {
  const d = deClave(k);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
}
function fechaCorta(k) {
  const d = deClave(k);
  return `${d.getDate()} ${MESES_CORTOS[d.getMonth()]}`;
}
function fechaConDia(k) {
  const d = deClave(k);
  return `${DIAS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MESES_CORTOS[d.getMonth()]}`;
}

const normalizar = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const nuevoId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

function num(v, min, max, dec = 1) {
  if (v === '' || v == null) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const f = 10 ** dec;
  return Math.round(Math.min(max, Math.max(min, n)) * f) / f;
}
const txt = (v, max = 60) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').trim().slice(0, max) : '');

function leerDecimal(texto) {
  const limpio = String(texto).trim().replace(/\s/g, '').replace(',', '.');
  if (limpio === '' || !/^\d*\.?\d*$/.test(limpio)) return null;
  const n = Number(limpio);
  return Number.isFinite(n) ? n : null;
}
function leerEntero(texto) {
  const limpio = String(texto).replace(/\D/g, '');
  return limpio === '' ? null : Number(limpio);
}

// ---------------------------------------------------------------------------
// Datos
// ---------------------------------------------------------------------------

const nuevoDia = () => ({ comidas: Object.fromEntries(MOMENTOS.map(([m]) => [m, []])), agua: 0, entrenos: [], peso: null, sueno: null });

function saneaItem(i) {
  if (!i || typeof i !== 'object') return null;
  const nombre = txt(i.nombre);
  if (!nombre) return null;
  return {
    id: txt(i.id, 64) || nuevoId(),
    nombre,
    porcion: txt(i.porcion, 40),
    kcal: num(i.kcal, 0, 3000, 0) ?? 0,
    prot: num(i.prot, 0, 300, 1) ?? 0,
    cant: num(i.cant, 0.25, 20, 2) ?? 1,
  };
}

function saneaEntreno(e) {
  if (!e || typeof e !== 'object' || !DEPORTES[e.tipo]) return null;
  return {
    id: txt(e.id, 64) || nuevoId(),
    tipo: e.tipo,
    min: num(e.min, 1, 600, 0) ?? 30,
    intensidad: INTENSIDADES[e.intensidad] ? e.intensidad : 'media',
    km: DEPORTES[e.tipo].distancia ? num(e.km, 0, 400, 2) : null,
    nota: txt(e.nota, 80),
  };
}

function sanear(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('formato');
  const ob = o.objetivos && typeof o.objetivos === 'object' ? o.objetivos : {};
  const objetivos = {
    kcal: num(ob.kcal, 800, 6000, 0) ?? OBJETIVOS_BASE.kcal,
    modo: ['bajar', 'mantener', 'subir'].includes(ob.modo) ? ob.modo : 'mantener',
    prot: num(ob.prot, 20, 400, 0) ?? OBJETIVOS_BASE.prot,
    agua: num(ob.agua, 1, 20, 0) ?? OBJETIVOS_BASE.agua,
    sueno: num(ob.sueno, 4, 12, 1) ?? OBJETIVOS_BASE.sueno,
    diasEntreno: num(ob.diasEntreno, 1, 7, 0) ?? OBJETIVOS_BASE.diasEntreno,
    pesoMeta: num(ob.pesoMeta, 30, 250, 1),
  };
  const dias = {};
  const fuente = o.dias && typeof o.dias === 'object' && !Array.isArray(o.dias) ? o.dias : {};
  for (const [f, d] of Object.entries(fuente)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f) || !d || typeof d !== 'object') continue;
    const dia = nuevoDia();
    for (const [m] of MOMENTOS) {
      const lista = d.comidas && Array.isArray(d.comidas[m]) ? d.comidas[m] : [];
      dia.comidas[m] = lista.slice(0, 60).map(saneaItem).filter(Boolean);
    }
    dia.agua = num(d.agua, 0, 40, 0) ?? 0;
    dia.entrenos = (Array.isArray(d.entrenos) ? d.entrenos : []).slice(0, 20).map(saneaEntreno).filter(Boolean);
    dia.peso = num(d.peso, 30, 250, 1);
    dia.sueno = num(d.sueno, 0, 16, 1);
    if (!diaVacio(dia)) dias[f] = dia;
  }
  const vistos = new Set();
  const comidas = [];
  for (const c of (Array.isArray(o.comidas) ? o.comidas : []).slice(0, 500)) {
    if (!c || typeof c !== 'object') continue;
    const nombre = txt(c.nombre);
    if (!nombre || vistos.has(normalizar(nombre))) continue;
    vistos.add(normalizar(nombre));
    comidas.push({ nombre, porcion: txt(c.porcion, 40), kcal: num(c.kcal, 0, 3000, 0) ?? 0, prot: num(c.prot, 0, 300, 1) ?? 0, usos: num(c.usos, 0, 1e6, 0) ?? 0 });
  }
  return { version: VERSION, objetivos, dias, comidas };
}

function diaVacio(d) {
  return d.agua === 0 && d.entrenos.length === 0 && d.peso == null && d.sueno == null && MOMENTOS.every(([m]) => d.comidas[m].length === 0);
}

function cargar() {
  try {
    const t = localStorage.getItem(CLAVE);
    if (t) return sanear(JSON.parse(t));
  } catch (e) {
    console.warn('No se pudieron leer los datos guardados', e);
  }
  return { version: VERSION, objetivos: { ...OBJETIVOS_BASE }, dias: {}, comidas: [] };
}

let datos = cargar();

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch {
    avisar('No se pudo guardar. El teléfono no tiene lugar para más datos.');
  }
}

function diaDe(f) {
  return datos.dias[f] || nuevoDia();
}

function cambiarDia(f, fn) {
  const d = datos.dias[f] || nuevoDia();
  fn(d);
  if (diaVacio(d)) delete datos.dias[f];
  else datos.dias[f] = d;
  guardar();
  render();
}

function totales(d) {
  let kcal = 0;
  let prot = 0;
  for (const [m] of MOMENTOS) for (const i of d.comidas[m]) {
    kcal += i.kcal * i.cant;
    prot += i.prot * i.cant;
  }
  let minutos = 0;
  let km = 0;
  for (const e of d.entrenos) {
    minutos += e.min;
    km += e.km || 0;
  }
  return { kcal: Math.round(kcal), prot: Math.round(prot), minutos, km };
}

function metasDe(f) {
  const d = datos.dias[f];
  if (!d) return null;
  const o = datos.objetivos;
  const t = totales(d);
  const kcal = t.kcal > 0 && (o.modo === 'bajar' ? t.kcal <= o.kcal : o.modo === 'subir' ? t.kcal >= o.kcal : Math.abs(t.kcal - o.kcal) <= o.kcal * 0.1);
  const r = { kcal, prot: t.prot >= o.prot, agua: d.agua >= o.agua, sueno: d.sueno != null && d.sueno >= o.sueno };
  r.cuenta = [r.kcal, r.prot, r.agua, r.sueno].filter(Boolean).length;
  return r;
}

function fechasOrdenadas() {
  return Object.keys(datos.dias).sort();
}

function pesoHasta(f) {
  let ultimo = null;
  for (const k of fechasOrdenadas()) {
    if (k > f) break;
    if (datos.dias[k].peso != null) ultimo = datos.dias[k].peso;
  }
  return ultimo;
}

function kcalQuemadas(e, peso) {
  if (!peso) return null;
  return Math.round(DEPORTES[e.tipo].met * INTENSIDADES[e.intensidad].factor * peso * (e.min / 60));
}

function diasEntrenoSemana(f) {
  const lunes = lunesDe(f);
  let n = 0;
  for (let i = 0; i < 7; i++) {
    const d = datos.dias[sumarDias(lunes, i)];
    if (d && d.entrenos.length) n++;
  }
  return n;
}

function nivelEntreno(min) {
  if (!min) return 0;
  if (min < 30) return 1;
  if (min < 60) return 2;
  if (min < 90) return 3;
  return 4;
}

// ---------------------------------------------------------------------------
// Estado de la vista
// ---------------------------------------------------------------------------

const estado = { tab: 'hoy', fecha: hoyClave(), modoAnio: 'entreno', selAnio: null, rango: '4s' };
const vista = document.getElementById('vista');
const hoja = document.getElementById('hoja');
const avisoEl = document.getElementById('aviso');

function render(opciones = {}) {
  const y = window.scrollY;
  const vistas = { hoy: vistaHoy, ano: vistaAnio, progreso: vistaProgreso, ajustes: vistaAjustes };
  vista.replaceChildren(vistas[estado.tab]());
  for (const b of document.querySelectorAll('.nav-boton')) {
    if (b.dataset.tab === estado.tab) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
  if (opciones.arriba) window.scrollTo(0, 0);
  else window.scrollTo(0, y);
}

function irA(tab, fecha) {
  estado.tab = tab;
  if (fecha) estado.fecha = fecha;
  render({ arriba: true });
}

// ---------------------------------------------------------------------------
// Avisos
// ---------------------------------------------------------------------------

let avisoTimer = null;
function avisar(texto, deshacer) {
  clearTimeout(avisoTimer);
  avisoEl.replaceChildren(...[
    h('span', null, texto),
    deshacer && h('button', { type: 'button', class: 'aviso-boton', onclick: () => { deshacer(); avisoEl.classList.remove('visible'); } }, 'Deshacer'),
  ].filter(Boolean));
  avisoEl.classList.add('visible');
  avisoTimer = setTimeout(() => avisoEl.classList.remove('visible'), deshacer ? 5000 : 2600);
}

// ---------------------------------------------------------------------------
// Hoja inferior
// ---------------------------------------------------------------------------

function abrirHoja(titulo, contenido) {
  hoja.setAttribute('aria-label', titulo);
  hoja.replaceChildren(
    h('div', { class: 'hoja-cuerpo' },
      h('div', { class: 'hoja-asa', 'aria-hidden': 'true' }),
      h('div', { class: 'hoja-cab' },
        h('h2', { class: 'hoja-titulo' }, titulo),
        h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Cerrar', onclick: cerrarHoja }, icono('mas', 'icono girado'))),
      contenido),
  );
  if (!hoja.open) hoja.showModal();
}

function cerrarHoja() {
  if (!hoja.open) return;
  hoja.classList.add('cerrando');
  setTimeout(() => {
    hoja.classList.remove('cerrando');
    hoja.close();
  }, 180);
}

hoja.addEventListener('click', (e) => {
  if (e.target === hoja) cerrarHoja();
});
hoja.addEventListener('cancel', (e) => {
  e.preventDefault();
  cerrarHoja();
});

// ---------------------------------------------------------------------------
// Piezas comunes
// ---------------------------------------------------------------------------

function medidor(valor, meta, etiqueta) {
  const p = meta > 0 ? Math.min(1, valor / meta) : 0;
  return h('div', { class: 'medidor', role: 'meter', 'aria-label': etiqueta, 'aria-valuemin': 0, 'aria-valuemax': meta, 'aria-valuenow': Math.min(valor, meta) },
    h('div', { class: `medidor-relleno${valor > meta && meta > 0 ? ' pasado' : ''}`, style: { width: `${p * 100}%` } }));
}

function paso(valor, texto, { menos, mas, etiqueta }) {
  return h('div', { class: 'paso' },
    h('button', { type: 'button', class: 'paso-boton', 'aria-label': `Restar ${etiqueta}`, onclick: menos }, icono('menos')),
    h('output', { class: 'paso-valor', 'aria-live': 'polite' }, valor == null ? 'Sin dato' : texto),
    h('button', { type: 'button', class: 'paso-boton', 'aria-label': `Sumar ${etiqueta}`, onclick: mas }, icono('mas')));
}

function segmentado(opciones, actual, alElegir, etiqueta) {
  return h('div', { class: 'segmentado', role: 'radiogroup', 'aria-label': etiqueta },
    opciones.map(([valor, texto]) => h('button', {
      type: 'button',
      role: 'radio',
      'aria-checked': String(valor === actual),
      class: valor === actual ? 'activo' : '',
      onclick: () => alElegir(valor),
    }, texto)));
}

function campo(etiqueta, input, sufijo) {
  return h('label', { class: 'campo' },
    h('span', { class: 'campo-etiqueta' }, etiqueta),
    h('span', { class: 'campo-caja' }, input, sufijo && h('span', { class: 'campo-sufijo' }, sufijo)));
}

// ---------------------------------------------------------------------------
// Vista Hoy
// ---------------------------------------------------------------------------

function vistaHoy() {
  const f = estado.fecha;
  const d = diaDe(f);
  const t = totales(d);
  return h('div', { class: 'pantalla hoy' },
    cabeceraDia(f),
    tiraSemana(f),
    tarjetaResumen(f, d, t),
    tarjetaEntreno(f, d),
    tarjetaComidas(f, d, t),
    tarjetaCuerpo(f, d),
  );
}

function cabeceraDia(f) {
  const hoy = hoyClave();
  const diff = diasEntre(hoy, f);
  const titulo = diff === 0 ? 'Hoy' : diff === -1 ? 'Ayer' : diff === 1 ? 'Mañana' : fechaLarga(f).replace(/^./, (c) => c.toUpperCase());
  let sobre;
  if (f.startsWith(`${ANIO}-`)) sobre = `Día ${diaDelAnio(f)} de ${DIAS_ANIO}`;
  else if (f < `${ANIO}-01-01`) {
    const faltan = diasEntre(f, `${ANIO}-01-01`);
    sobre = faltan === 1 ? `Falta 1 día para ${ANIO}` : `Faltan ${faltan} días para ${ANIO}`;
  } else sobre = String(deClave(f).getFullYear());
  const selector = h('input', {
    type: 'date',
    class: 'selector-fecha',
    value: f,
    'aria-label': 'Elegir fecha',
    onchange: (e) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) {
        estado.fecha = e.target.value;
        render();
      }
    },
  });
  return h('header', { class: 'cabecera' },
    h('p', { class: 'sobre cabecera-sobre' }, sobre),
    h('div', { class: 'cabecera-texto' },
      h('h1', { class: 'titulo' }, titulo),
      diff === 0 ? h('p', { class: 'bajada' }, fechaLarga(f)) : h('button', { type: 'button', class: 'enlace', onclick: () => { estado.fecha = hoy; render(); } }, 'Volver a hoy')),
    h('div', { class: 'cabecera-botones' },
      h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Día anterior', onclick: () => { estado.fecha = sumarDias(f, -1); render(); } }, icono('izq')),
      h('span', { class: 'boton-icono boton-fecha' }, icono('calendario'), selector),
      h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Día siguiente', onclick: () => { estado.fecha = sumarDias(f, 1); render(); } }, icono('der'))));
}

function tiraSemana(f) {
  const lunes = lunesDe(f);
  const hoy = hoyClave();
  return h('div', { class: 'semana', role: 'group', 'aria-label': 'Semana' },
    Array.from({ length: 7 }, (_, i) => {
      const k = sumarDias(lunes, i);
      const m = metasDe(k);
      const d = datos.dias[k];
      const entreno = d && d.entrenos.length > 0;
      const clases = ['semana-dia'];
      if (k === f) clases.push('elegido');
      if (k === hoy) clases.push('es-hoy');
      const etiqueta = `${fechaLarga(k)}${m ? `, ${m.cuenta} de 4 metas` : ''}${entreno ? ', con entreno' : ''}`;
      return h('button', { type: 'button', class: clases.join(' '), 'aria-label': etiqueta, 'aria-pressed': String(k === f), onclick: () => { estado.fecha = k; render(); } },
        h('span', { class: 'semana-letra' }, INICIALES[i]),
        h('span', { class: `semana-num n${m ? m.cuenta : 0}${m ? ' con-datos' : ''}` }, deClave(k).getDate()),
        h('span', { class: `semana-punto${entreno ? ' activo' : ''}` }));
    }));
}

function tarjetaResumen(f, d, t) {
  const o = datos.objetivos;
  const resta = o.kcal - t.kcal;
  let nota;
  if (t.kcal === 0) nota = 'Todavía no cargaste comidas.';
  else if (o.modo === 'subir') nota = resta > 0 ? `Te faltan ${nf0.format(resta)} kcal` : `Pasaste la meta por ${nf0.format(-resta)} kcal`;
  else if (resta >= 0) nota = `Te quedan ${nf0.format(resta)} kcal`;
  else nota = `Te pasaste ${nf0.format(-resta)} kcal`;

  const gotas = [];
  const total = Math.max(o.agua, d.agua);
  for (let i = 0; i < total; i++) {
    const llena = i < d.agua;
    gotas.push(h('button', {
      type: 'button',
      class: `gota${llena ? ' llena' : ''}${i >= o.agua ? ' extra' : ''}`,
      'aria-label': `${i + 1} ${i === 0 ? 'vaso' : 'vasos'}`,
      'aria-pressed': String(llena),
      onclick: () => cambiarDia(f, (dd) => { dd.agua = dd.agua === i + 1 ? i : i + 1; }),
    }, icono('gota')));
  }
  gotas.push(h('button', { type: 'button', class: 'gota gota-mas', 'aria-label': 'Sumar un vaso', onclick: () => cambiarDia(f, (dd) => { dd.agua = Math.min(40, dd.agua + 1); }) }, icono('mas')));

  return h('section', { class: 'tarjeta resumen', 'aria-label': 'Resumen del día' },
    h('p', { class: 'etiqueta' }, 'Calorías'),
    h('div', { class: 'heroe' },
      h('span', { class: 'heroe-num' }, nf0.format(t.kcal)),
      h('span', { class: 'heroe-de' }, `de ${nf0.format(o.kcal)} kcal`)),
    medidor(t.kcal, o.kcal, 'Calorías del día'),
    h('p', { class: 'nota' }, nota),
    h('div', { class: 'mini-medidores' },
      h('div', { class: 'mini' },
        h('div', { class: 'mini-cab' }, h('span', { class: 'etiqueta' }, 'Proteína'), h('span', { class: 'mini-valor' }, `${nf0.format(t.prot)}`, h('span', { class: 'mini-de' }, ` / ${o.prot} g`))),
        medidor(t.prot, o.prot, 'Proteína del día')),
      h('div', { class: 'mini' },
        h('div', { class: 'mini-cab' }, h('span', { class: 'etiqueta' }, 'Sueño'), h('span', { class: 'mini-valor' }, d.sueno == null ? 'Sin dato' : nf1.format(d.sueno), d.sueno == null ? null : h('span', { class: 'mini-de' }, ` / ${nf1.format(o.sueno)} h`))),
        medidor(d.sueno || 0, o.sueno, 'Horas de sueño'))),
    h('div', { class: 'agua' },
      h('div', { class: 'mini-cab' }, h('span', { class: 'etiqueta' }, 'Agua'), h('span', { class: 'mini-valor' }, `${d.agua}`, h('span', { class: 'mini-de' }, ` de ${o.agua} vasos`))),
      h('div', { class: 'gotas', style: { gridTemplateColumns: `repeat(${Math.min(gotas.length, 10)}, minmax(0, 1fr))` } }, gotas)));
}

function tarjetaEntreno(f, d) {
  const o = datos.objetivos;
  const hechos = diasEntrenoSemana(f);
  const peso = pesoHasta(f);
  const lista = d.entrenos.map((e) => {
    const dep = DEPORTES[e.tipo];
    const quema = kcalQuemadas(e, peso);
    const detalle = [INTENSIDADES[e.intensidad].nombre];
    if (e.km) detalle.push(`${nf1.format(e.km)} km`);
    if (quema) detalle.push(`unas ${nf0.format(quema)} kcal`);
    return h('button', { type: 'button', class: 'fila-entreno', onclick: () => hojaEntreno(f, e) },
      h('span', { class: 'disco' }, icono(e.tipo)),
      h('span', { class: 'fila-texto' },
        h('span', { class: 'fila-titulo' }, `${dep.nombre} · ${e.min} min`),
        h('span', { class: 'fila-sub' }, detalle.join(' · ')),
        e.nota && h('span', { class: 'fila-nota' }, e.nota)),
      icono('der', 'icono chico'));
  });
  return h('section', { class: 'tarjeta', 'aria-label': 'Entreno' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Entreno'),
      h('span', { class: 'tarjeta-sub' }, `${hechos} de ${o.diasEntreno} días esta semana`)),
    h('div', { class: 'pildoras', 'aria-hidden': 'true' },
      Array.from({ length: Math.max(o.diasEntreno, hechos) }, (_, i) => h('span', { class: `pildora${i < hechos ? ' llena' : ''}` }))),
    lista.length ? h('div', { class: 'lista' }, lista) : h('p', { class: 'vacio' }, 'Sin entreno este día.'),
    h('button', { type: 'button', class: 'boton boton-principal', onclick: () => hojaEntreno(f) }, icono('mas'), 'Registrar entreno'));
}

function tarjetaComidas(f, d, t) {
  return h('section', { class: 'tarjeta', 'aria-label': 'Comidas' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Comidas'),
      h('span', { class: 'tarjeta-sub' }, `${nf0.format(t.kcal)} kcal · ${nf0.format(t.prot)} g de proteína`)),
    MOMENTOS.map(([m, nombre]) => {
      const items = d.comidas[m];
      const kcal = Math.round(items.reduce((a, i) => a + i.kcal * i.cant, 0));
      return h('div', { class: 'momento' },
        h('div', { class: 'momento-cab' },
          h('span', { class: 'momento-nombre' }, nombre),
          kcal > 0 && h('span', { class: 'momento-kcal' }, `${nf0.format(kcal)} kcal`),
          h('button', { type: 'button', class: 'boton-icono chico', 'aria-label': `Agregar a ${nombre.toLowerCase()}`, onclick: () => hojaComida(f, m) }, icono('mas'))),
        items.length > 0 && h('div', { class: 'items' }, items.map((i) => h('button', { type: 'button', class: 'item', onclick: () => hojaItem(f, m, i) },
          h('span', { class: 'item-nombre' }, i.nombre, i.cant !== 1 && h('span', { class: 'item-cant' }, ` ×${nf1.format(i.cant)}`)),
          h('span', { class: 'item-kcal' }, `${nf0.format(Math.round(i.kcal * i.cant))} kcal`)))));
    }));
}

function tarjetaCuerpo(f, d) {
  const o = datos.objetivos;
  const primer = fechasOrdenadas().find((k) => k.startsWith(`${ANIO}-`) && datos.dias[k].peso != null);
  let delta = null;
  if (d.peso != null && primer && primer < f) {
    const dif = d.peso - datos.dias[primer].peso;
    delta = `${dif > 0 ? '+' : dif < 0 ? '−' : ''}${nf1.format(Math.abs(dif))} kg desde el ${fechaCorta(primer)}`;
  }
  const inputPeso = h('input', {
    type: 'text',
    inputmode: 'decimal',
    autocomplete: 'off',
    class: 'campo-input',
    placeholder: 'Sin dato',
    value: d.peso == null ? '' : nf1f.format(d.peso),
    'aria-label': 'Peso en kilos',
    onchange: (e) => {
      const v = leerDecimal(e.target.value);
      cambiarDia(f, (dd) => { dd.peso = v == null ? null : num(v, 30, 250, 1); });
    },
    onkeydown: (e) => { if (e.key === 'Enter') e.target.blur(); },
  });
  const cambiarSueno = (delta) => cambiarDia(f, (dd) => {
    const base = dd.sueno == null ? o.sueno : dd.sueno + delta;
    dd.sueno = num(base, 0, 16, 1);
  });
  return h('section', { class: 'tarjeta', 'aria-label': 'Cuerpo' },
    h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Cuerpo')),
    h('div', { class: 'fila-cuerpo' },
      h('div', null, h('p', { class: 'fila-titulo' }, 'Peso'), delta && h('p', { class: 'fila-sub' }, delta)),
      h('span', { class: 'campo-caja compacto' }, inputPeso, h('span', { class: 'campo-sufijo' }, 'kg'))),
    h('div', { class: 'fila-cuerpo' },
      h('div', null, h('p', { class: 'fila-titulo' }, 'Sueño'), h('p', { class: 'fila-sub' }, `Meta de ${nf1.format(o.sueno)} horas`)),
      paso(d.sueno, `${nf1.format(d.sueno ?? 0)} h`, { etiqueta: 'media hora de sueño', menos: () => cambiarSueno(-0.5), mas: () => cambiarSueno(0.5) })),
    d.sueno != null && h('button', { type: 'button', class: 'enlace chico', onclick: () => cambiarDia(f, (dd) => { dd.sueno = null; }) }, 'Borrar el sueño de este día'));
}

// ---------------------------------------------------------------------------
// Hojas: comidas
// ---------------------------------------------------------------------------

function momentoPorHora() {
  const hr = new Date().getHours();
  if (hr < 11) return 'desayuno';
  if (hr < 15) return 'almuerzo';
  if (hr < 19) return 'merienda';
  return 'cena';
}

function registrarUso(c) {
  const clave = normalizar(c.nombre);
  const existente = datos.comidas.find((x) => normalizar(x.nombre) === clave);
  if (existente) {
    existente.usos += 1;
    existente.kcal = c.kcal;
    existente.prot = c.prot;
    existente.porcion = c.porcion;
  } else datos.comidas.push({ nombre: c.nombre, porcion: c.porcion || '', kcal: c.kcal, prot: c.prot, usos: 1 });
}

function agregarComida(f, m, c) {
  const item = saneaItem({ ...c, id: nuevoId(), cant: 1 });
  registrarUso(item);
  cambiarDia(f, (d) => d.comidas[m].push(item));
  const nombreMomento = MOMENTOS.find(([k]) => k === m)[1].toLowerCase();
  avisar(`${item.nombre} en ${nombreMomento}`, () => cambiarDia(f, (d) => { d.comidas[m] = d.comidas[m].filter((x) => x.id !== item.id); }));
}

function hojaComida(f, momentoInicial) {
  let m = momentoInicial || momentoPorHora();
  let q = '';
  const lista = h('div', { class: 'lista-comidas' });
  const chips = h('div', { class: 'chips' });

  function pintarChips() {
    chips.replaceChildren(...MOMENTOS.map(([k, nombre]) => h('button', {
      type: 'button',
      class: `chip${k === m ? ' activo' : ''}`,
      'aria-pressed': String(k === m),
      onclick: () => { m = k; pintarChips(); },
    }, nombre)));
  }

  function filaComida(c) {
    return h('button', { type: 'button', class: 'fila-comida', onclick: () => { cerrarHoja(); agregarComida(f, m, c); } },
      h('span', { class: 'fila-texto' },
        h('span', { class: 'fila-titulo' }, c.nombre),
        h('span', { class: 'fila-sub' }, [c.porcion, `${nf0.format(c.kcal)} kcal`, `${nf1.format(c.prot)} g prot`].filter(Boolean).join(' · '))),
      h('span', { class: 'disco chico' }, icono('mas')));
  }

  function pintarLista() {
    const nq = normalizar(q);
    const propias = datos.comidas.filter((c) => !nq || normalizar(c.nombre).includes(nq)).sort((a, b) => b.usos - a.usos).slice(0, 30);
    const nombresPropios = new Set(datos.comidas.map((c) => normalizar(c.nombre)));
    const comunes = COMIDAS_COMUNES.filter((c) => !nombresPropios.has(normalizar(c.nombre)) && (!nq || normalizar(c.nombre).includes(nq))).slice(0, 40);
    const partes = [];
    if (q.trim()) {
      partes.push(h('button', { type: 'button', class: 'fila-comida crear', onclick: () => hojaNuevaComida(f, m, q.trim()) },
        h('span', { class: 'fila-texto' }, h('span', { class: 'fila-titulo' }, `Crear "${q.trim()}"`), h('span', { class: 'fila-sub' }, 'Con tus calorías y proteína')),
        h('span', { class: 'disco chico' }, icono('mas'))));
    }
    if (propias.length) partes.push(h('p', { class: 'etiqueta separador' }, 'Tus comidas'), ...propias.map(filaComida));
    if (comunes.length) partes.push(h('p', { class: 'etiqueta separador' }, 'Comunes, valores aproximados'), ...comunes.map(filaComida));
    if (!q.trim()) partes.push(h('button', { type: 'button', class: 'enlace', onclick: () => hojaNuevaComida(f, m, '') }, 'Crear una comida nueva'));
    lista.replaceChildren(...partes);
  }

  const buscador = h('label', { class: 'buscador' },
    icono('buscar'),
    h('input', {
      type: 'search',
      class: 'buscador-input',
      placeholder: 'Buscar o escribir una comida',
      autocomplete: 'off',
      enterkeyhint: 'search',
      'aria-label': 'Buscar comida',
      oninput: (e) => { q = e.target.value.slice(0, 60); pintarLista(); },
    }));

  pintarChips();
  pintarLista();
  abrirHoja('Agregar comida', h('div', { class: 'hoja-contenido' }, chips, buscador, lista));
}

function hojaNuevaComida(f, m, nombreInicial) {
  const valores = { nombre: nombreInicial, porcion: '', kcal: '', prot: '' };
  const error = h('p', { class: 'error', role: 'alert' });
  const entrada = (clave, props) => h('input', {
    class: 'campo-input',
    autocomplete: 'off',
    value: valores[clave],
    oninput: (e) => { valores[clave] = e.target.value; },
    ...props,
  });
  const guardarNueva = () => {
    const nombre = txt(valores.nombre);
    const kcal = leerEntero(valores.kcal);
    if (!nombre) { error.textContent = 'Poné un nombre.'; return; }
    if (kcal == null) { error.textContent = 'Poné las calorías de una porción.'; return; }
    cerrarHoja();
    agregarComida(f, m, { nombre, porcion: txt(valores.porcion, 40), kcal: num(kcal, 0, 3000, 0), prot: num(leerDecimal(valores.prot) ?? 0, 0, 300, 1) });
  };
  abrirHoja('Nueva comida', h('div', { class: 'hoja-contenido formulario' },
    campo('Nombre', entrada('nombre', { type: 'text', placeholder: 'Ensalada de pollo', maxlength: 60 })),
    campo('Porción', entrada('porcion', { type: 'text', placeholder: '1 plato', maxlength: 40 })),
    h('div', { class: 'dos-columnas' },
      campo('Calorías', entrada('kcal', { type: 'text', inputmode: 'numeric', placeholder: '450' }), 'kcal'),
      campo('Proteína', entrada('prot', { type: 'text', inputmode: 'decimal', placeholder: '30' }), 'g')),
    error,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarNueva }, 'Guardar y agregar')));
}

function hojaItem(f, m, item) {
  const v = { cant: item.cant, kcal: String(item.kcal), prot: nf1.format(item.prot) };
  const total = h('p', { class: 'total-item' });
  const valorCant = h('output', { class: 'paso-valor' });
  const pintar = () => {
    const kcal = leerEntero(v.kcal) ?? 0;
    const prot = leerDecimal(v.prot) ?? 0;
    valorCant.textContent = `×${nf1.format(v.cant)}`;
    total.textContent = `${nf0.format(Math.round(kcal * v.cant))} kcal y ${nf0.format(Math.round(prot * v.cant))} g de proteína`;
  };
  const cambiarCant = (d) => { v.cant = Math.min(20, Math.max(0.5, Math.round((v.cant + d) * 2) / 2)); pintar(); };
  const entrada = (clave, props) => h('input', { class: 'campo-input', autocomplete: 'off', value: v[clave], oninput: (e) => { v[clave] = e.target.value; pintar(); }, ...props });
  const guardarItem = () => {
    cerrarHoja();
    cambiarDia(f, (d) => {
      const it = d.comidas[m].find((x) => x.id === item.id);
      if (!it) return;
      it.cant = v.cant;
      it.kcal = num(leerEntero(v.kcal) ?? it.kcal, 0, 3000, 0);
      it.prot = num(leerDecimal(v.prot) ?? it.prot, 0, 300, 1);
    });
  };
  const borrarItem = () => {
    cerrarHoja();
    let copia = null;
    let pos = -1;
    cambiarDia(f, (d) => {
      pos = d.comidas[m].findIndex((x) => x.id === item.id);
      if (pos >= 0) copia = d.comidas[m].splice(pos, 1)[0];
    });
    if (copia) avisar(`Borraste ${copia.nombre}`, () => cambiarDia(f, (d) => d.comidas[m].splice(pos, 0, copia)));
  };
  pintar();
  abrirHoja(item.nombre, h('div', { class: 'hoja-contenido formulario' },
    item.porcion && h('p', { class: 'fila-sub' }, `${item.porcion.replace(/^./, (c) => c.toUpperCase())} por porción`),
    h('div', { class: 'fila-cuerpo' },
      h('p', { class: 'fila-titulo' }, 'Cantidad'),
      h('div', { class: 'paso' },
        h('button', { type: 'button', class: 'paso-boton', 'aria-label': 'Restar media porción', onclick: () => cambiarCant(-0.5) }, icono('menos')),
        valorCant,
        h('button', { type: 'button', class: 'paso-boton', 'aria-label': 'Sumar media porción', onclick: () => cambiarCant(0.5) }, icono('mas')))),
    h('div', { class: 'dos-columnas' },
      campo('Calorías por porción', entrada('kcal', { type: 'text', inputmode: 'numeric' }), 'kcal'),
      campo('Proteína por porción', entrada('prot', { type: 'text', inputmode: 'decimal' }), 'g')),
    total,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarItem }, 'Guardar'),
    h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarItem }, 'Borrar de este día')));
}

// ---------------------------------------------------------------------------
// Hoja: entreno
// ---------------------------------------------------------------------------

function hojaEntreno(f, existente) {
  const ultimo = (() => {
    for (const k of fechasOrdenadas().reverse()) {
      const d = datos.dias[k];
      if (d.entrenos.length) return d.entrenos[d.entrenos.length - 1];
    }
    return null;
  })();
  const v = existente
    ? { ...existente, km: existente.km == null ? '' : nf1.format(existente.km) }
    : { tipo: ultimo ? ultimo.tipo : 'correr', min: ultimo ? ultimo.min : 45, intensidad: 'media', km: '', nota: '' };
  const cuerpo = h('div', { class: 'hoja-contenido formulario' });

  function pintar() {
    const dep = DEPORTES[v.tipo];
    cuerpo.replaceChildren(...[
      h('div', { class: 'grilla-deportes', role: 'radiogroup', 'aria-label': 'Deporte' },
        Object.entries(DEPORTES).map(([k, d]) => h('button', {
          type: 'button',
          role: 'radio',
          'aria-checked': String(k === v.tipo),
          class: `deporte${k === v.tipo ? ' activo' : ''}`,
          onclick: () => { v.tipo = k; pintar(); },
        }, icono(k), h('span', null, d.nombre)))),
      h('div', { class: 'fila-cuerpo' },
        h('p', { class: 'fila-titulo' }, 'Duración'),
        h('div', { class: 'paso' },
          h('button', { type: 'button', class: 'paso-boton', 'aria-label': 'Restar 5 minutos', onclick: () => { v.min = Math.max(5, v.min - 5); pintar(); } }, icono('menos')),
          h('output', { class: 'paso-valor' }, `${v.min} min`),
          h('button', { type: 'button', class: 'paso-boton', 'aria-label': 'Sumar 5 minutos', onclick: () => { v.min = Math.min(600, v.min + 5); pintar(); } }, icono('mas')))),
      h('div', { class: 'chips' }, [20, 30, 45, 60, 90].map((n) => h('button', {
        type: 'button', class: `chip${v.min === n ? ' activo' : ''}`, 'aria-pressed': String(v.min === n), onclick: () => { v.min = n; pintar(); },
      }, `${n} min`))),
      h('p', { class: 'etiqueta' }, 'Intensidad'),
      segmentado(Object.entries(INTENSIDADES).map(([k, i]) => [k, i.nombre]), v.intensidad, (k) => { v.intensidad = k; pintar(); }, 'Intensidad'),
      dep.distancia && campo('Distancia', h('input', {
        type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', placeholder: '0', value: v.km, oninput: (e) => { v.km = e.target.value; },
      }), 'km'),
      campo('Nota', h('input', {
        type: 'text', class: 'campo-input', maxlength: 80, autocomplete: 'off', placeholder: 'Cómo te sentiste, ritmo, rutina', value: v.nota, oninput: (e) => { v.nota = e.target.value; },
      })),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarEntreno }, existente ? 'Guardar' : 'Registrar'),
      existente && h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarEntreno }, 'Borrar entreno'),
    ].filter(Boolean));
  }

  function guardarEntreno() {
    const e = saneaEntreno({ id: existente ? existente.id : nuevoId(), tipo: v.tipo, min: v.min, intensidad: v.intensidad, km: leerDecimal(v.km), nota: v.nota });
    if (!e) return;
    cerrarHoja();
    cambiarDia(f, (d) => {
      const i = d.entrenos.findIndex((x) => x.id === e.id);
      if (i >= 0) d.entrenos[i] = e;
      else d.entrenos.push(e);
    });
    if (!existente) avisar(`${DEPORTES[e.tipo].nombre}, ${e.min} min registrado`, () => cambiarDia(f, (d) => { d.entrenos = d.entrenos.filter((x) => x.id !== e.id); }));
  }

  function borrarEntreno() {
    cerrarHoja();
    let copia = null;
    cambiarDia(f, (d) => {
      const i = d.entrenos.findIndex((x) => x.id === existente.id);
      if (i >= 0) copia = d.entrenos.splice(i, 1)[0];
    });
    if (copia) avisar('Borraste el entreno', () => cambiarDia(f, (d) => d.entrenos.push(copia)));
  }

  pintar();
  abrirHoja(existente ? 'Editar entreno' : 'Registrar entreno', cuerpo);
}

// ---------------------------------------------------------------------------
// Vista Año
// ---------------------------------------------------------------------------

function resumenAnio() {
  const hoy = hoyClave();
  let diasEntreno = 0;
  let minutos = 0;
  let km = 0;
  let diasMetas = 0;
  let diasConDatos = 0;
  const semanas = {};
  let primerPeso = null;
  let ultimoPeso = null;
  for (const k of fechasOrdenadas()) {
    if (!k.startsWith(`${ANIO}-`)) continue;
    const d = datos.dias[k];
    const t = totales(d);
    diasConDatos++;
    if (d.entrenos.length) {
      diasEntreno++;
      const l = lunesDe(k);
      semanas[l] = (semanas[l] || 0) + 1;
    }
    minutos += t.minutos;
    km += t.km;
    if (metasDe(k).cuenta === 4) diasMetas++;
    if (d.peso != null) {
      if (!primerPeso) primerPeso = { k, peso: d.peso };
      ultimoPeso = { k, peso: d.peso };
    }
  }
  const meta = datos.objetivos.diasEntreno;
  const inicio = lunesDe(`${ANIO}-01-01`);
  let semanasPasadas = 0;
  let semanasCumplidas = 0;
  const limite = hoy < `${ANIO}-01-01` ? null : hoy > `${ANIO}-12-31` ? `${ANIO}-12-31` : hoy;
  if (limite) {
    for (let l = inicio; l <= limite; l = sumarDias(l, 7)) {
      const hecho = (semanas[l] || 0) >= meta;
      const enCurso = sumarDias(l, 6) >= limite;
      if (!enCurso || hecho) semanasPasadas++;
      if (hecho) semanasCumplidas++;
    }
  }
  return { diasEntreno, minutos, km, diasMetas, diasConDatos, semanasPasadas, semanasCumplidas, primerPeso, ultimoPeso };
}

function vistaAnio() {
  const hoy = hoyClave();
  const r = resumenAnio();
  let sobre;
  if (hoy < `${ANIO}-01-01`) {
    const faltan = diasEntre(hoy, `${ANIO}-01-01`);
    sobre = faltan === 1 ? 'Arranca mañana' : `Arranca en ${faltan} días`;
  } else if (hoy <= `${ANIO}-12-31`) sobre = `Día ${diaDelAnio(hoy)} de ${DIAS_ANIO}`;
  else sobre = 'Año terminado';

  let pesoValor = 'Sin dato';
  let pesoSub = 'Cargá tu peso en Hoy';
  if (r.ultimoPeso) {
    const dif = r.ultimoPeso.peso - r.primerPeso.peso;
    pesoValor = r.primerPeso.k === r.ultimoPeso.k ? `${nf1.format(r.ultimoPeso.peso)} kg` : `${dif > 0 ? '+' : dif < 0 ? '−' : ''}${nf1.format(Math.abs(dif))} kg`;
    pesoSub = r.primerPeso.k === r.ultimoPeso.k ? 'Primer pesaje' : `${nf1.format(r.primerPeso.peso)} a ${nf1.format(r.ultimoPeso.peso)} kg`;
  }

  const tiles = [
    ['Días con entreno', nf0.format(r.diasEntreno), r.diasConDatos ? `De ${r.diasConDatos} días con datos` : 'Todavía sin datos'],
    ['Horas de entreno', nf1.format(r.minutos / 60), r.diasEntreno ? `${nf0.format(r.minutos / r.diasEntreno)} min por sesión` : 'Todavía sin datos'],
    ['Kilómetros', nf1.format(r.km), 'Correr, bici, caminar y nadar'],
    ['Semanas en meta', `${r.semanasCumplidas}`, r.semanasPasadas ? `De ${r.semanasPasadas}, con ${datos.objetivos.diasEntreno} días por semana` : `Meta de ${datos.objetivos.diasEntreno} días por semana`],
    ['Días con 4 metas', nf0.format(r.diasMetas), 'Calorías, proteína, agua y sueño'],
    ['Peso', pesoValor, pesoSub],
  ];

  const aviso = hoy < `${ANIO}-01-01` && h('p', { class: 'aviso-anio' }, `Lo que cargues antes del 1 de enero queda guardado y aparece en Progreso, pero no suma al ${ANIO}.`);

  return h('div', { class: 'pantalla anio' },
    h('header', { class: 'cabecera-anio' },
      h('p', { class: 'sobre' }, sobre),
      h('h1', { class: 'gigante' }, String(ANIO))),
    aviso,
    h('div', { class: 'tiles' }, tiles.map(([etiqueta, valor, sub]) => h('div', { class: 'tile' },
      h('p', { class: 'etiqueta' }, etiqueta),
      h('p', { class: 'tile-valor' }, valor),
      h('p', { class: 'tile-sub' }, sub)))),
    h('section', { class: 'tarjeta', 'aria-label': 'Calendario del año' },
      h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Calendario')),
      segmentado([['entreno', 'Entreno'], ['metas', 'Metas del día']], estado.modoAnio, (k) => { estado.modoAnio = k; estado.selAnio = null; render(); }, 'Qué mostrar'),
      calendarioAnio(),
      leyendaAnio(),
      lecturaAnio()),
    tablaMeses());
}

function valorCelda(k) {
  const d = datos.dias[k];
  if (estado.modoAnio === 'entreno') {
    const min = d ? totales(d).minutos : 0;
    return { nivel: nivelEntreno(min), conDatos: min > 0, texto: min ? `${min} min de entreno` : 'Sin entreno' };
  }
  const m = metasDe(k);
  return { nivel: m ? m.cuenta : 0, conDatos: !!m, texto: m ? `${m.cuenta} de 4 metas` : 'Sin datos' };
}

function calendarioAnio() {
  const hoy = hoyClave();
  return h('div', { class: 'meses' }, MESES.map((nombre, mi) => {
    const primero = new Date(ANIO, mi, 1, 12);
    const desfase = (primero.getDay() + 6) % 7;
    const dias = new Date(ANIO, mi + 1, 0).getDate();
    const celdas = [];
    for (let i = 0; i < desfase; i++) celdas.push(h('span', { class: 'celda hueco', 'aria-hidden': 'true' }));
    for (let dnum = 1; dnum <= dias; dnum++) {
      const k = `${ANIO}-${pad(mi + 1)}-${pad(dnum)}`;
      const v = valorCelda(k);
      const clases = ['celda', `n${v.nivel}`];
      if (v.conDatos) clases.push('con-datos');
      if (k > hoy) clases.push('futuro');
      if (k === hoy) clases.push('es-hoy');
      if (k === estado.selAnio) clases.push('elegida');
      celdas.push(h('button', {
        type: 'button',
        class: clases.join(' '),
        'aria-label': `${fechaLarga(k)}: ${v.texto}`,
        onclick: () => { estado.selAnio = estado.selAnio === k ? null : k; render(); },
      }));
    }
    return h('div', { class: 'mes' }, h('p', { class: 'mes-nombre' }, nombre.slice(0, 3)), h('div', { class: 'mes-grilla' }, celdas));
  }));
}

function leyendaAnio() {
  const textos = estado.modoAnio === 'entreno'
    ? ['Nada', 'Menos de 30 min', '30 a 59', '60 a 89', '90 o más']
    : ['0 metas', '1', '2', '3', '4 metas'];
  return h('div', { class: 'leyenda' }, textos.map((t, i) => h('span', { class: 'leyenda-item' }, h('span', { class: `muestra n${i}${i > 0 || estado.modoAnio === 'metas' ? ' con-datos' : ''}` }), t)));
}

function lecturaAnio() {
  const k = estado.selAnio;
  if (!k) return h('p', { class: 'lectura vacia' }, 'Tocá un día para ver el detalle.');
  const d = datos.dias[k];
  const partes = [];
  if (d) {
    const t = totales(d);
    if (d.entrenos.length) partes.push(d.entrenos.map((e) => `${DEPORTES[e.tipo].nombre} ${e.min} min`).join(', '));
    if (t.kcal) partes.push(`${nf0.format(t.kcal)} kcal y ${t.prot} g de proteína`);
    const m = metasDe(k);
    partes.push(`${m.cuenta} de 4 metas`);
  } else partes.push('Sin datos');
  return h('div', { class: 'lectura', 'aria-live': 'polite' },
    h('div', null, h('p', { class: 'fila-titulo' }, fechaLarga(k).replace(/^./, (c) => c.toUpperCase())), h('p', { class: 'fila-sub' }, partes.join('. '))),
    h('button', { type: 'button', class: 'boton boton-chico', onclick: () => irA('hoy', k) }, 'Abrir'));
}

function tablaMeses() {
  const filas = MESES.map((nombre, mi) => {
    let dias = 0;
    let min = 0;
    let km = 0;
    let metas = 0;
    const prefijo = `${ANIO}-${pad(mi + 1)}-`;
    for (const k of fechasOrdenadas()) {
      if (!k.startsWith(prefijo)) continue;
      const d = datos.dias[k];
      const t = totales(d);
      if (d.entrenos.length) dias++;
      min += t.minutos;
      km += t.km;
      if (metasDe(k).cuenta === 4) metas++;
    }
    return h('tr', null, h('th', { scope: 'row' }, nombre.replace(/^./, (c) => c.toUpperCase())), h('td', null, dias), h('td', null, nf1.format(min / 60)), h('td', null, nf1.format(km)), h('td', null, metas));
  });
  return h('details', { class: 'tabla-detalle tarjeta' },
    h('summary', null, 'Ver los números por mes'),
    h('div', { class: 'tabla-scroll' }, h('table', { class: 'tabla' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Mes'), h('th', { scope: 'col' }, 'Días con entreno'), h('th', { scope: 'col' }, 'Horas'), h('th', { scope: 'col' }, 'Km'), h('th', { scope: 'col' }, 'Días con 4 metas'))),
      h('tbody', null, filas))));
}

// ---------------------------------------------------------------------------
// Vista Progreso
// ---------------------------------------------------------------------------

const RANGOS = [['4s', '4 semanas'], ['12s', '12 semanas'], ['anio', String(ANIO)]];

function rangoActual() {
  const hoy = hoyClave();
  if (estado.rango === 'anio') {
    const fin = hoy < `${ANIO}-01-01` ? `${ANIO}-01-01` : hoy > `${ANIO}-12-31` ? `${ANIO}-12-31` : hoy;
    return { desde: `${ANIO}-01-01`, hasta: fin, porSemana: true };
  }
  const dias = estado.rango === '4s' ? 28 : 84;
  return { desde: sumarDias(hoy, -(dias - 1)), hasta: hoy, porSemana: estado.rango !== '4s' };
}

function baldes(rango) {
  const lista = [];
  if (rango.porSemana) {
    for (let l = lunesDe(rango.desde); l <= rango.hasta; l = sumarDias(l, 7)) {
      const fin = sumarDias(l, 6);
      const desde = l < rango.desde ? rango.desde : l;
      lista.push({ desde, hasta: fin > rango.hasta ? rango.hasta : fin, etiqueta: `Semana del ${fechaCorta(desde)}` });
    }
  } else {
    for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) lista.push({ desde: k, hasta: k, etiqueta: fechaConDia(k) });
  }
  return lista;
}

function diasDe(b) {
  const r = [];
  for (let k = b.desde; k <= b.hasta; k = sumarDias(k, 1)) if (datos.dias[k]) r.push([k, datos.dias[k]]);
  return r;
}

function vistaProgreso() {
  const rango = rangoActual();
  const bs = baldes(rango);
  // Ancho útil de una tarjeta: la vista menos su margen y el relleno de la tarjeta.
  const ancho = Math.max(240, Math.round(vista.clientWidth - 40 - 38));
  const o = datos.objetivos;

  const entreno = bs.map((b) => {
    const ds = diasDe(b);
    const min = ds.reduce((a, [, d]) => a + totales(d).minutos, 0);
    const dias = ds.filter(([, d]) => d.entrenos.length).length;
    return { etiqueta: b.etiqueta, valor: min, texto: `${nf0.format(min)} min`, extra: rango.porSemana ? `${dias} ${dias === 1 ? 'día' : 'días'}` : null };
  });
  const promedio = (campoTotal) => bs.map((b) => {
    const ds = diasDe(b).map(([, d]) => totales(d)).filter((t) => t.kcal > 0);
    const v = ds.length ? Math.round(ds.reduce((a, t) => a + t[campoTotal], 0) / ds.length) : null;
    return { etiqueta: b.etiqueta, valor: v, texto: v == null ? 'Sin datos' : `${nf0.format(v)} ${campoTotal === 'kcal' ? 'kcal' : 'g'}`, extra: rango.porSemana && ds.length ? `Promedio de ${ds.length} ${ds.length === 1 ? 'día' : 'días'}` : null };
  });
  const kcal = promedio('kcal');
  const prot = promedio('prot');

  const pesos = [];
  for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) if (datos.dias[k] && datos.dias[k].peso != null) pesos.push({ k, valor: datos.dias[k].peso });

  const deportes = {};
  for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) {
    const d = datos.dias[k];
    if (d) for (const e of d.entrenos) deportes[e.tipo] = (deportes[e.tipo] || 0) + e.min;
  }

  const totalMin = entreno.reduce((a, b) => a + b.valor, 0);
  const diasEntreno = (() => { let n = 0; for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) if (datos.dias[k] && datos.dias[k].entrenos.length) n++; return n; })();
  const kcalValidas = kcal.filter((x) => x.valor != null);
  const protValidas = prot.filter((x) => x.valor != null);
  const unidad = rango.porSemana ? 'por semana' : 'por día';

  return h('div', { class: 'pantalla progreso' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('p', { class: 'sobre' }, `${fechaCorta(rango.desde)} al ${fechaCorta(rango.hasta)}`), h('h1', { class: 'titulo' }, 'Progreso'))),
    segmentado(RANGOS, estado.rango, (k) => { estado.rango = k; render(); }, 'Período'),
    tarjetaGrafico('Peso', pesos.length ? `${nf1.format(pesos[pesos.length - 1].valor)} kg en el último pesaje` : null,
      pesos.length ? graficoLinea(pesos, rango, ancho, o.pesoMeta) : null,
      pesos.map((p) => [fechaConDia(p.k), `${nf1.format(p.valor)} kg`])),
    tarjetaGrafico(`Minutos de entreno ${unidad}`, totalMin ? `${diasEntreno} ${diasEntreno === 1 ? 'día' : 'días'} y ${nf1.format(totalMin / 60)} h en total` : null,
      totalMin ? graficoColumnas(entreno, ancho, null) : null,
      entreno.filter((x) => x.valor).map((x) => [x.etiqueta, x.extra ? `${x.texto}, ${x.extra}` : x.texto])),
    tarjetaGrafico(rango.porSemana ? 'Calorías, promedio diario por semana' : 'Calorías por día', kcalValidas.length ? `Meta de ${nf0.format(o.kcal)} kcal` : null,
      kcalValidas.length ? graficoColumnas(kcal, ancho, { valor: o.kcal, nombre: `Meta ${nf0.format(o.kcal)}` }) : null,
      kcalValidas.map((x) => [x.etiqueta, x.texto])),
    tarjetaGrafico(rango.porSemana ? 'Proteína, promedio diario por semana' : 'Proteína por día', protValidas.length ? `Meta de ${o.prot} g` : null,
      protValidas.length ? graficoColumnas(prot, ancho, { valor: o.prot, nombre: `Meta ${o.prot} g` }) : null,
      protValidas.map((x) => [x.etiqueta, x.texto])),
    tarjetaGrafico('Horas por deporte', Object.keys(deportes).length ? `${Object.keys(deportes).length} ${Object.keys(deportes).length === 1 ? 'deporte' : 'deportes'}` : null,
      Object.keys(deportes).length ? graficoBarras(deportes) : null,
      Object.entries(deportes).sort((a, b) => b[1] - a[1]).map(([k, m]) => [DEPORTES[k].nombre, `${nf1.format(m / 60)} h`])));
}

function tarjetaGrafico(titulo, sub, grafico, filas) {
  return h('section', { class: 'tarjeta grafico-tarjeta', 'aria-label': titulo },
    h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, titulo)),
    sub && h('p', { class: 'tarjeta-sub' }, sub),
    grafico || h('p', { class: 'vacio' }, 'Todavía no hay datos en este período.'),
    grafico && filas.length > 0 && h('details', { class: 'tabla-detalle' },
      h('summary', null, 'Ver los datos'),
      h('div', { class: 'tabla-scroll' }, h('table', { class: 'tabla' }, h('tbody', null, filas.map(([a, b]) => h('tr', null, h('th', { scope: 'row' }, a), h('td', null, b))))))));
}

function marcas(max) {
  if (max <= 0) return [0, 1];
  const crudo = max / 3;
  const mag = 10 ** Math.floor(Math.log10(crudo));
  const paso = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((p) => p >= crudo);
  const r = [];
  for (let v = 0; v <= max + paso * 0.001; v += paso) r.push(Math.round(v * 100) / 100);
  if (r[r.length - 1] < max) r.push(Math.round((r[r.length - 1] + paso) * 100) / 100);
  return r;
}

function burbuja(contenedor) {
  const el = h('div', { class: 'burbuja', role: 'status' });
  contenedor.append(el);
  return {
    mostrar(x, y, valor, etiqueta) {
      el.replaceChildren(h('strong', null, valor), h('span', null, etiqueta));
      el.classList.add('visible');
      const w = contenedor.clientWidth;
      const bw = el.offsetWidth;
      el.style.left = `${Math.max(0, Math.min(w - bw, x - bw / 2))}px`;
      el.style.top = `${Math.max(0, y - el.offsetHeight - 10)}px`;
    },
    ocultar() { el.classList.remove('visible'); },
  };
}

function graficoColumnas(serie, ancho, referencia) {
  const alto = 170;
  const m = { arriba: 14, abajo: 26, izq: 40, der: 8 };
  const maxDato = Math.max(...serie.map((x) => x.valor || 0), referencia ? referencia.valor : 0);
  const ticks = marcas(maxDato);
  const tope = ticks[ticks.length - 1];
  const ph = alto - m.arriba - m.abajo;
  const pw = ancho - m.izq - m.der;
  const banda = pw / serie.length;
  const bw = Math.max(2, Math.min(24, banda * 0.62));
  const y = (v) => m.arriba + ph - (v / tope) * ph;
  const cont = h('div', { class: 'grafico' });
  const tip = burbuja(cont);
  const g = s('svg', { width: ancho, height: alto, viewBox: `0 0 ${ancho} ${alto}`, class: 'svg-grafico', role: 'img', 'aria-label': 'Gráfico de columnas' });

  for (const t of ticks) {
    g.append(s('line', { x1: m.izq, x2: ancho - m.der, y1: y(t), y2: y(t), class: t === 0 ? 'eje' : 'grilla' }));
    g.append(s('text', { x: m.izq - 8, y: y(t) + 4, class: 'eje-texto', 'text-anchor': 'end' }, nf0.format(t)));
  }
  const cadaCuanto = Math.ceil(serie.length / 4);
  serie.forEach((p, i) => {
    const cx = m.izq + banda * i + banda / 2;
    if (i % cadaCuanto === 0) g.append(s('text', { x: cx, y: alto - 8, class: 'eje-texto', 'text-anchor': 'middle' }, etiquetaCorta(p.etiqueta)));
    if (p.valor) {
      const top = y(p.valor);
      const altoBarra = m.arriba + ph - top;
      const r = Math.min(4, altoBarra, bw / 2);
      const x0 = cx - bw / 2;
      const base = m.arriba + ph;
      g.append(s('path', { class: 'barra', d: `M${x0},${base}V${top + r}Q${x0},${top} ${x0 + r},${top}H${x0 + bw - r}Q${x0 + bw},${top} ${x0 + bw},${top + r}V${base}Z` }));
    }
    const golpe = s('rect', {
      x: m.izq + banda * i, y: m.arriba, width: banda, height: ph, class: 'golpe', tabindex: 0,
      'aria-label': `${p.etiqueta}: ${p.texto}${p.extra ? `, ${p.extra}` : ''}`,
    });
    const mostrar = () => tip.mostrar(cx, p.valor ? y(p.valor) : m.arriba + ph, p.texto, p.extra ? `${p.etiqueta} · ${p.extra}` : p.etiqueta);
    golpe.addEventListener('pointerenter', mostrar);
    golpe.addEventListener('pointerdown', mostrar);
    golpe.addEventListener('focus', mostrar);
    golpe.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') tip.ocultar(); });
    golpe.addEventListener('blur', () => tip.ocultar());
    g.append(golpe);
  });
  if (referencia) {
    const ry = y(referencia.valor);
    g.append(s('line', { x1: m.izq, x2: ancho - m.der, y1: ry, y2: ry, class: 'referencia' }));
    g.append(s('text', { x: ancho - m.der, y: ry - 6, class: 'referencia-texto', 'text-anchor': 'end' }, referencia.nombre));
  }
  cont.prepend(g);
  return cont;
}

function etiquetaCorta(etiqueta) {
  const m = etiqueta.match(/(\d+ \w+)$/);
  return m ? m[1] : etiqueta;
}

function graficoLinea(puntos, rango, ancho, meta) {
  const alto = 180;
  const m = { arriba: 16, abajo: 26, izq: 40, der: 14 };
  const valores = puntos.map((p) => p.valor).concat(meta ? [meta] : []);
  let min = Math.floor(Math.min(...valores) - 1);
  let max = Math.ceil(Math.max(...valores) + 1);
  if (max - min < 4) { min -= 1; max += 1; }
  const pasoY = max - min > 12 ? 5 : max - min > 6 ? 2 : 1;
  min = Math.floor(min / pasoY) * pasoY;
  max = Math.ceil(max / pasoY) * pasoY;
  const total = Math.max(1, diasEntre(rango.desde, rango.hasta));
  const pw = ancho - m.izq - m.der;
  const ph = alto - m.arriba - m.abajo;
  const x = (k) => m.izq + (diasEntre(rango.desde, k) / total) * pw;
  const y = (v) => m.arriba + ph - ((v - min) / (max - min)) * ph;
  const cont = h('div', { class: 'grafico' });
  const tip = burbuja(cont);
  const g = s('svg', { width: ancho, height: alto, viewBox: `0 0 ${ancho} ${alto}`, class: 'svg-grafico', role: 'img', 'aria-label': 'Gráfico de peso' });
  for (let v = min; v <= max; v += pasoY) {
    g.append(s('line', { x1: m.izq, x2: ancho - m.der, y1: y(v), y2: y(v), class: v === min ? 'eje' : 'grilla' }));
    g.append(s('text', { x: m.izq - 8, y: y(v) + 4, class: 'eje-texto', 'text-anchor': 'end' }, nf0.format(v)));
  }
  [rango.desde, sumarDias(rango.desde, Math.round(total / 2)), rango.hasta].forEach((k, i) => {
    g.append(s('text', { x: x(k), y: alto - 8, class: 'eje-texto', 'text-anchor': i === 0 ? 'start' : i === 2 ? 'end' : 'middle' }, fechaCorta(k)));
  });
  if (meta) {
    const ym = y(meta);
    const izquierda = Math.abs(y(puntos[0].valor) - ym) > 22;
    const cercano = izquierda ? y(puntos[0].valor) : y(puntos[puntos.length - 1].valor);
    const arriba = cercano > ym;
    g.append(s('line', { x1: m.izq, x2: ancho - m.der, y1: ym, y2: ym, class: 'referencia' }));
    g.append(s('text', { x: izquierda ? m.izq + 6 : ancho - m.der, y: arriba ? ym - 7 : ym + 16, class: 'referencia-texto', 'text-anchor': izquierda ? 'start' : 'end' }, `Meta ${nf1.format(meta)} kg`));
  }
  if (puntos.length > 1) {
    const linea = puntos.map((p, i) => `${i ? 'L' : 'M'}${x(p.k).toFixed(1)},${y(p.valor).toFixed(1)}`).join('');
    const area = `${linea}L${x(puntos[puntos.length - 1].k).toFixed(1)},${m.arriba + ph}L${x(puntos[0].k).toFixed(1)},${m.arriba + ph}Z`;
    g.append(s('path', { d: area, class: 'area' }));
    g.append(s('path', { d: linea, class: 'linea' }));
  }
  const ultimo = puntos[puntos.length - 1];
  const radio = puntos.length > 40 ? 0 : 4;
  for (const p of puntos) if (radio || p === ultimo) g.append(s('circle', { cx: x(p.k), cy: y(p.valor), r: p === ultimo ? 5 : radio, class: 'punto' }));
  const cruz = s('line', { y1: m.arriba, y2: m.arriba + ph, class: 'cruz', visibility: 'hidden' });
  const foco = s('circle', { r: 5, class: 'punto foco', visibility: 'hidden' });
  g.append(cruz, foco);
  const capa = s('rect', { x: m.izq, y: 0, width: pw, height: alto, class: 'golpe', tabindex: 0, 'aria-label': `Peso, ${puntos.length} pesajes` });
  let indice = puntos.length - 1;
  const marcar = (i) => {
    indice = i;
    const p = puntos[i];
    const px = x(p.k);
    cruz.setAttribute('x1', px); cruz.setAttribute('x2', px); cruz.setAttribute('visibility', 'visible');
    foco.setAttribute('cx', px); foco.setAttribute('cy', y(p.valor)); foco.setAttribute('visibility', 'visible');
    tip.mostrar(px, y(p.valor), `${nf1.format(p.valor)} kg`, fechaConDia(p.k));
  };
  const cercano = (e) => {
    const caja = g.getBoundingClientRect();
    const px = ((e.clientX - caja.left) / caja.width) * ancho;
    let mejor = 0;
    puntos.forEach((p, i) => { if (Math.abs(x(p.k) - px) < Math.abs(x(puntos[mejor].k) - px)) mejor = i; });
    marcar(mejor);
  };
  capa.addEventListener('pointermove', cercano);
  capa.addEventListener('pointerdown', cercano);
  capa.addEventListener('focus', () => marcar(indice));
  capa.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { marcar(Math.max(0, indice - 1)); e.preventDefault(); }
    if (e.key === 'ArrowRight') { marcar(Math.min(puntos.length - 1, indice + 1)); e.preventDefault(); }
  });
  const ocultar = () => { cruz.setAttribute('visibility', 'hidden'); foco.setAttribute('visibility', 'hidden'); tip.ocultar(); };
  capa.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') ocultar(); });
  capa.addEventListener('blur', ocultar);
  g.append(capa);
  cont.prepend(g);
  return cont;
}

function graficoBarras(deportes) {
  const filas = Object.entries(deportes).sort((a, b) => b[1] - a[1]);
  const max = filas[0][1];
  return h('div', { class: 'barras' }, filas.map(([k, min]) => h('div', { class: 'barra-fila' },
    h('span', { class: 'barra-nombre' }, icono(k, 'icono chico'), DEPORTES[k].nombre),
    h('span', { class: 'barra-pista' }, h('span', { class: 'barra-relleno', style: { width: `${Math.max(2, (min / max) * 100)}%` } })),
    h('span', { class: 'barra-valor' }, `${nf1.format(min / 60)} h`))));
}

// ---------------------------------------------------------------------------
// Vista Ajustes
// ---------------------------------------------------------------------------

function vistaAjustes() {
  const o = datos.objetivos;
  const cambiarObjetivo = (clave, valor) => {
    datos.objetivos[clave] = valor;
    guardar();
    render();
    avisar('Guardado');
  };
  const numerico = (clave, etiqueta, sufijo, min, max, dec, modo = 'numeric') => campo(etiqueta, h('input', {
    type: 'text',
    inputmode: modo,
    class: 'campo-input',
    autocomplete: 'off',
    value: o[clave] == null ? '' : (dec ? nf1.format(o[clave]) : String(o[clave])),
    placeholder: clave === 'pesoMeta' ? 'Opcional' : '',
    onchange: (e) => {
      const crudo = dec ? leerDecimal(e.target.value) : leerEntero(e.target.value);
      if (crudo == null) {
        if (clave === 'pesoMeta') cambiarObjetivo(clave, null);
        else render();
        return;
      }
      cambiarObjetivo(clave, num(crudo, min, max, dec));
    },
    onkeydown: (e) => { if (e.key === 'Enter') e.target.blur(); },
  }), sufijo);

  const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const archivo = h('input', { type: 'file', accept: '.json,application/json', class: 'oculto', onchange: importar });

  return h('div', { class: 'pantalla ajustes' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('p', { class: 'sobre' }, 'Tus metas'), h('h1', { class: 'titulo' }, 'Ajustes'))),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Nutrición' },
      h('h2', { class: 'tarjeta-titulo' }, 'Nutrición'),
      h('p', { class: 'etiqueta' }, 'Con tu peso querés'),
      segmentado([['bajar', 'Bajar'], ['mantener', 'Mantener'], ['subir', 'Subir']], o.modo, (k) => cambiarObjetivo('modo', k), 'Objetivo de calorías'),
      h('p', { class: 'fila-sub' }, o.modo === 'bajar' ? 'El día cuenta si comés la meta o menos.' : o.modo === 'subir' ? 'El día cuenta si llegás a la meta o la pasás.' : 'El día cuenta si quedás a menos de un 10 % de la meta.'),
      h('div', { class: 'dos-columnas' },
        numerico('kcal', 'Calorías por día', 'kcal', 800, 6000, 0),
        numerico('prot', 'Proteína por día', 'g', 20, 400, 0)),
      h('div', { class: 'dos-columnas' },
        numerico('agua', 'Agua por día', 'vasos', 1, 20, 0),
        numerico('sueno', 'Sueño por noche', 'h', 4, 12, 1, 'decimal'))),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Entreno y peso' },
      h('h2', { class: 'tarjeta-titulo' }, 'Entreno y peso'),
      h('div', { class: 'fila-cuerpo' },
        h('div', null, h('p', { class: 'fila-titulo' }, 'Días de entreno por semana')),
        paso(o.diasEntreno, `${o.diasEntreno}`, {
          etiqueta: 'un día de entreno',
          menos: () => cambiarObjetivo('diasEntreno', Math.max(1, o.diasEntreno - 1)),
          mas: () => cambiarObjetivo('diasEntreno', Math.min(7, o.diasEntreno + 1)),
        })),
      numerico('pesoMeta', 'Peso objetivo', 'kg', 30, 250, 1, 'decimal')),
    !instalada && h('section', { class: 'tarjeta', 'aria-label': 'Instalar' },
      h('h2', { class: 'tarjeta-titulo' }, 'Usala como app'),
      h('p', { class: 'texto' }, 'En el iPhone, abrila en Safari, tocá Compartir y después Agregar a inicio. En Android, Chrome la ofrece en su menú como Instalar app.'),
      h('p', { class: 'texto' }, 'Instalada abre sin barra del navegador, funciona sin conexión y Safari no borra sus datos por falta de uso.')),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Tus datos' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus datos'),
      h('p', { class: 'texto' }, 'Todo queda guardado solo en este teléfono. Nada viaja a un servidor. Bajate una copia de vez en cuando por si cambiás o perdés el teléfono.'),
      h('p', { class: 'fila-sub' }, `${Object.keys(datos.dias).length} días con datos y ${datos.comidas.length} comidas guardadas.`),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: exportar }, 'Bajar una copia'),
      h('button', { type: 'button', class: 'boton', onclick: () => archivo.click() }, 'Cargar una copia'),
      archivo,
      h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarTodo }, 'Borrar todo')),
    h('p', { class: 'pie' }, `Versión ${VERSION}. Valores de comidas y calorías quemadas aproximados.`));
}

async function exportar() {
  const nombre = `seguimiento-${ANIO}-${hoyClave()}.json`;
  const blob = new Blob([JSON.stringify(datos, null, 1)], { type: 'application/json' });
  const file = new File([blob], nombre, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: nombre });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = h('a', { href: url, download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function importar(e) {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) { avisar('El archivo es demasiado grande para ser una copia.'); return; }
  try {
    const nuevos = sanear(JSON.parse(await f.text()));
    const n = Object.keys(nuevos.dias).length;
    if (!window.confirm(`La copia tiene ${n} días con datos. Reemplaza todo lo que hay en este teléfono. ¿Seguir?`)) return;
    datos = nuevos;
    guardar();
    render();
    avisar('Copia cargada');
  } catch {
    avisar('Ese archivo no es una copia de esta app.');
  }
}

function borrarTodo() {
  if (!window.confirm('Se borran todos los días, comidas y metas de este teléfono. No se puede deshacer. ¿Seguir?')) return;
  datos = { version: VERSION, objetivos: { ...OBJETIVOS_BASE }, dias: {}, comidas: [] };
  guardar();
  render();
  avisar('Borraste todo');
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------

for (const span of document.querySelectorAll('[data-icono]')) span.append(icono(span.dataset.icono));
for (const b of document.querySelectorAll('.nav-boton')) {
  b.addEventListener('click', () => {
    if (b.dataset.tab === estado.tab && estado.tab === 'hoy') estado.fecha = hoyClave();
    irA(b.dataset.tab);
  });
}

let anchoPrevio = window.innerWidth;
window.addEventListener('resize', () => {
  if (Math.abs(window.innerWidth - anchoPrevio) < 2) return;
  anchoPrevio = window.innerWidth;
  if (estado.tab === 'progreso') render();
});

// Si la app queda abierta de un día para otro, Hoy pasa al día nuevo.
let diaAbierto = hoyClave();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  const ahora = hoyClave();
  if (ahora !== diaAbierto) {
    if (estado.fecha === diaAbierto) estado.fecha = ahora;
    diaAbierto = ahora;
    render();
  }
});

window.addEventListener('storage', (e) => {
  if (e.key === CLAVE) {
    datos = cargar();
    render();
  }
});

render();

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
