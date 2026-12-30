// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

const CLAVE = 'seguimiento-2027';
const ANIO = 2027;
const VERSION = 2;

const OBJETIVOS_BASE = {
  agua: 8,
  pasos: 8000,
  frutasMin: 2,
  frutasMax: 4,
  fuerza: 3,
  diasEntreno: 4,
  palta: 2,
  sueno: 7,
  inicioMenu: '2026-12-14',
};

const MOMENTOS = [
  ['desayuno', 'Desayuno'],
  ['almuerzo', 'Almuerzo'],
  ['merienda', 'Merienda'],
  ['cena', 'Cena'],
];

const ESTADOS = {
  menu: { nombre: 'Lo del menú', enPlan: true },
  opcion: { nombre: 'Otra opción del plan', enPlan: true },
  fuera: { nombre: 'Fuera del plan', enPlan: false },
};

// MET aproximados del Compendium of Physical Activities.
const DEPORTES = {
  fuerza: { nombre: 'Fuerza', met: 5 },
  correr: { nombre: 'Correr', met: 9.8, distancia: true },
  caminar: { nombre: 'Caminar', met: 3.5, distancia: true },
  bici: { nombre: 'Bici', met: 7.5, distancia: true },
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

// grupo ordena dónde se muestra cada dato; formulario dice si se carga a mano en una medición nueva.
const CAMPOS_MEDICION = {
  peso: { nombre: 'Peso', unidad: 'kg', min: 30, max: 250, dec: 1, formulario: true },
  talla: { nombre: 'Talla', unidad: 'cm', min: 100, max: 230, dec: 1 },
  cintura: { nombre: 'Cintura', unidad: 'cm', min: 40, max: 200, dec: 1, formulario: true, grupo: 'perimetros' },
  cadera: { nombre: 'Cadera', unidad: 'cm', min: 40, max: 200, dec: 1, formulario: true, grupo: 'perimetros' },
  brazoFlex: { nombre: 'Brazo flexionado en tensión', unidad: 'cm', min: 10, max: 80, dec: 1, formulario: true, grupo: 'perimetros' },
  brazoRelajado: { nombre: 'Brazo relajado', unidad: 'cm', min: 10, max: 80, dec: 1, formulario: true, grupo: 'perimetros' },
  antebrazo: { nombre: 'Antebrazo', unidad: 'cm', min: 10, max: 60, dec: 1, grupo: 'perimetros' },
  torax: { nombre: 'Tórax', unidad: 'cm', min: 50, max: 200, dec: 1, formulario: true, grupo: 'perimetros' },
  musloSup: { nombre: 'Muslo superior', unidad: 'cm', min: 20, max: 120, dec: 1, formulario: true, grupo: 'perimetros' },
  musloMed: { nombre: 'Muslo medial', unidad: 'cm', min: 20, max: 120, dec: 1, grupo: 'perimetros' },
  pantorrilla: { nombre: 'Pantorrilla', unidad: 'cm', min: 15, max: 80, dec: 1, formulario: true, grupo: 'perimetros' },
  pliegues: { nombre: 'Suma de 6 pliegues', unidad: 'mm', min: 10, max: 400, dec: 1, formulario: true },
  pTriceps: { nombre: 'Tríceps', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  pSubescapular: { nombre: 'Subescapular', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  pSupraespinal: { nombre: 'Supraespinal', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  pAbdominal: { nombre: 'Abdominal', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  pMuslo: { nombre: 'Muslo medial', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  pPantorrilla: { nombre: 'Pantorrilla', unidad: 'mm', min: 1, max: 80, dec: 1, grupo: 'pliegues' },
  muscular: { nombre: 'Masa muscular', unidad: 'kg', min: 5, max: 120, dec: 2, formulario: true },
  adiposa: { nombre: 'Masa adiposa', unidad: 'kg', min: 1, max: 150, dec: 2, formulario: true },
  osea: { nombre: 'Masa ósea', unidad: 'kg', min: 1, max: 30, dec: 2, formulario: true },
  residual: { nombre: 'Masa residual', unidad: 'kg', min: 1, max: 40, dec: 2, grupo: 'masas' },
  piel: { nombre: 'Masa de la piel', unidad: 'kg', min: 0.5, max: 10, dec: 2, grupo: 'masas' },
  imc: { nombre: 'IMC', unidad: '', min: 10, max: 60, dec: 1 },
  basal: { nombre: 'Metabolismo basal', unidad: 'kcal', min: 800, max: 4000, dec: 0 },
  pesoIdeal: { nombre: 'Peso ideal según la OMS', unidad: 'kg', min: 30, max: 200, dec: 1 },
  pesoIdealMin: { nombre: 'Mínimo', unidad: 'kg', min: 30, max: 200, dec: 1 },
  pesoIdealMax: { nombre: 'Máximo', unidad: 'kg', min: 30, max: 200, dec: 1 },
};

// Lo que se puede poner como objetivo. La dirección sale de la meta: si queda arriba del arranque, mejora subiendo.
const METRICAS = {
  imo: { nombre: 'Índice músculo/óseo', corto: 'Músculo/óseo', unidad: '', dec: 2, min: 2, max: 7 },
  muscular: { nombre: 'Masa muscular', unidad: 'kg', dec: 1, min: 10, max: 100 },
  peso: { nombre: 'Peso', unidad: 'kg', dec: 1, min: 40, max: 200 },
  imc: { nombre: 'IMC', unidad: '', dec: 1, min: 15, max: 40 },
  adiposa: { nombre: 'Masa adiposa', unidad: 'kg', dec: 1, min: 2, max: 80 },
  adm: { nombre: 'Índice adiposo/muscular', corto: 'Adiposo/muscular', unidad: '', dec: 2, min: 0.1, max: 2 },
  pliegues: { nombre: 'Suma de 6 pliegues', corto: '6 pliegues', unidad: 'mm', dec: 0, min: 20, max: 300 },
  brazoFlex: { nombre: 'Bíceps', unidad: 'cm', dec: 1, min: 20, max: 60, detalle: 'Brazo flexionado en tensión' },
  cintura: { nombre: 'Cintura', unidad: 'cm', dec: 1, min: 50, max: 150 },
  icc: { nombre: 'Índice cintura/cadera', corto: 'Cintura/cadera', unidad: '', dec: 2, min: 0.5, max: 1.5 },
  osea: { nombre: 'Masa ósea', unidad: 'kg', dec: 1, min: 3, max: 25 },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const INICIALES = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

const ICONOS = {
  hoy: [{ c: [12, 12, 4] }, 'M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2', 'M5.6 5.6 7 7', 'M17 17l1.4 1.4', 'M5.6 18.4 7 17', 'M17 7l1.4-1.4'],
  plan: ['M7 3.5v17', 'M4.5 3.5v4.5a2.5 2.5 0 0 0 5 0V3.5', 'M17 20.5V3.5c-2 1.2-3 3.4-3 6.5 0 2.4 1 4 3 4'],
  ano: ['M4.5 4.5h6v6h-6z', 'M13.5 4.5h6v6h-6z', 'M4.5 13.5h6v6h-6z', 'M13.5 13.5h6v6h-6z'],
  progreso: ['M4 19.5h16', 'M5 15.5l4.2-4.5 3.3 3 6.5-7.5'],
  ajustes: ['M4 7h8.5', 'M17.5 7H20', { c: [15, 7, 2.3] }, 'M4 17h2.5', 'M11.5 17H20', { c: [9, 17, 2.3] }],
  mas: ['M12 5v14', 'M5 12h14'],
  menos: ['M5 12h14'],
  izq: ['M14.5 5.5 8 12l6.5 6.5'],
  der: ['M9.5 5.5 16 12l-6.5 6.5'],
  calendario: ['M4.5 6.5h15v13h-15z', 'M4.5 10.5h15', 'M8.5 3.5v4', 'M15.5 3.5v4'],
  gota: ['M12 3.8c3.1 4.1 5.6 7.1 5.6 10.1a5.6 5.6 0 0 1-11.2 0c0-3 2.5-6 5.6-10.1z'],
  fruta: ['M12 7.5c-1.6-1.2-4.6-1.3-6 .9-1.7 2.6-.6 7.6 2 10.4 1.3 1.4 2.6 1.6 4 .9 1.4.7 2.7.5 4-.9 2.6-2.8 3.7-7.8 2-10.4-1.4-2.2-4.4-2.1-6-.9z', 'M12 7.5c0-2 .8-3.4 2.5-4'],
  check: ['M5.5 12.5l4 4 9-9.5'],
  cruz: ['M7 7l10 10', 'M17 7 7 17'],
  candado: ['M6.5 10.5h11v9h-11z', 'M9 10.5V8a3 3 0 0 1 6 0v2.5'],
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
const nf2f = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function h(tag, props, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'style') Object.assign(el.style, v);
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
    el.setAttribute(k, String(v));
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

function reemplazar(el, ...hijos) {
  el.replaceChildren();
  agregar(el, hijos);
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
const esFecha = (k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k) && aClave(deClave(k)) === k;
const mayuscula = (t) => t.replace(/^./, (c) => c.toUpperCase());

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
function fechaConAnio(k) {
  const d = deClave(k);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

const nuevoId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

function num(v, min, max, dec = 1) {
  if (v === '' || v == null || typeof v === 'boolean') return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const f = 10 ** dec;
  return Math.round(Math.min(max, Math.max(min, n)) * f) / f;
}
const txt = (v, max = 80) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '');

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

function horas(min) {
  const cant = Math.round((min / 60) * 10) / 10;
  return `${nf1.format(cant)} ${cant === 1 ? 'hora' : 'horas'}`;
}

function conSigno(n, dec = 1) {
  if (Math.abs(n) < 10 ** -dec / 2) return '0';
  return `${n > 0 ? '+' : '−'}${(dec === 2 ? nf2f : dec ? nf1 : nf0).format(Math.abs(n))}`;
}

// ---------------------------------------------------------------------------
// Datos
// ---------------------------------------------------------------------------

const nuevoDia = () => ({
  comidas: Object.fromEntries(MOMENTOS.map(([m]) => [m, null])),
  agua: 0,
  frutas: 0,
  pasos: null,
  palta: false,
  entrenos: [],
  peso: null,
  sueno: null,
});

function saneaComida(c) {
  if (!c || typeof c !== 'object' || !ESTADOS[c.estado]) return null;
  return { estado: c.estado, detalle: txt(c.detalle, 160), nota: txt(c.nota, 160) };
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

function saneaMedicion(m) {
  if (!m || typeof m !== 'object' || !esFecha(m.fecha)) return null;
  const r = { id: txt(m.id, 64) || nuevoId(), fecha: m.fecha, nota: txt(m.nota, 80) };
  let alguno = false;
  for (const [k, c] of Object.entries(CAMPOS_MEDICION)) {
    r[k] = num(m[k], c.min, c.max, c.dec);
    if (r[k] != null) alguno = true;
  }
  return alguno ? r : null;
}

function saneaPlan(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  const lista = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
  const plan = {
    profesional: txt(p.profesional, 80),
    desde: esFecha(p.desde) ? p.desde : null,
    horarios: {},
    opciones: {},
    notas: {},
    menu: [],
    entreComidas: lista(p.entreComidas, 20).map((t) => txt(t, 160)).filter(Boolean),
    alimentos: lista(p.alimentos, 12).map((a) => (a && typeof a === 'object' ? { titulo: txt(a.titulo, 80), texto: txt(a.texto, 900) } : null)).filter((a) => a && a.titulo),
    recomendaciones: lista(p.recomendaciones, 20).map((t) => txt(t, 200)).filter(Boolean),
  };
  for (const [m] of MOMENTOS) {
    const hora = txt(p.horarios && p.horarios[m], 5);
    plan.horarios[m] = /^\d{1,2}:\d{2}$/.test(hora) ? hora : '';
    const fuente = m === 'merienda' && !(p.opciones && p.opciones.merienda) ? 'desayuno' : m;
    plan.opciones[m] = lista(p.opciones && p.opciones[fuente], 12)
      .map((o) => (o && typeof o === 'object' ? { titulo: txt(o.titulo, 60), detalle: txt(o.detalle, 400) } : null))
      .filter((o) => o && o.titulo);
    const notaFuente = m === 'merienda' && !(p.notas && p.notas.merienda) ? 'desayuno' : m;
    plan.notas[m] = txt(p.notas && p.notas[notaFuente], 600);
  }
  for (const semana of lista(p.menu, 4)) {
    const dias = lista(semana, 7).map((d) => Object.fromEntries(MOMENTOS.map(([m]) => [m, txt(d && d[m], 200)])));
    if (dias.length === 7) plan.menu.push(dias);
  }
  const ob = p.objetivos && typeof p.objetivos === 'object' ? p.objetivos : {};
  plan.objetivos = {
    agua: num(ob.agua, 1, 20, 0),
    pasos: num(ob.pasos, 1000, 40000, 0),
    frutasMin: num(ob.frutasMin, 0, 10, 0),
    frutasMax: num(ob.frutasMax, 1, 12, 0),
    fuerza: num(ob.fuerza, 0, 7, 0),
    palta: num(ob.palta, 0, 7, 0),
  };
  plan.mediciones = lista(p.mediciones, 50).map(saneaMedicion).filter(Boolean);
  plan.metas = saneaMetas(p.metas);
  plan.quitarMetas = p.metas && typeof p.metas === 'object' ? Object.keys(METRICAS).filter((k) => p.metas[k] === null) : [];
  plan.principal = METRICAS[p.principal] ? p.principal : null;
  return plan;
}

function saneaObjetivos(ob) {
  const o = ob && typeof ob === 'object' ? ob : {};
  const r = {
    agua: num(o.agua, 1, 20, 0) ?? OBJETIVOS_BASE.agua,
    pasos: num(o.pasos, 1000, 40000, 0) ?? OBJETIVOS_BASE.pasos,
    frutasMin: num(o.frutasMin, 0, 10, 0) ?? OBJETIVOS_BASE.frutasMin,
    frutasMax: num(o.frutasMax, 1, 12, 0) ?? OBJETIVOS_BASE.frutasMax,
    fuerza: num(o.fuerza, 0, 7, 0) ?? OBJETIVOS_BASE.fuerza,
    diasEntreno: num(o.diasEntreno, 1, 7, 0) ?? OBJETIVOS_BASE.diasEntreno,
    palta: num(o.palta, 0, 7, 0) ?? OBJETIVOS_BASE.palta,
    sueno: num(o.sueno, 4, 12, 1) ?? OBJETIVOS_BASE.sueno,
    inicioMenu: esFecha(o.inicioMenu) ? o.inicioMenu : OBJETIVOS_BASE.inicioMenu,
    metas: saneaMetas(o.metas),
    principal: METRICAS[o.principal] ? o.principal : 'imc',
  };
  if (r.frutasMax < r.frutasMin) r.frutasMax = r.frutasMin;
  // La versión 2 guardaba la meta de peso aparte.
  if (r.metas.peso == null && o.pesoMeta != null) {
    const pm = num(o.pesoMeta, METRICAS.peso.min, METRICAS.peso.max, 1);
    if (pm != null) r.metas.peso = pm;
  }
  return r;
}

function saneaMetas(m) {
  const fuente = m && typeof m === 'object' && !Array.isArray(m) ? m : {};
  const r = {};
  for (const [k, d] of Object.entries(METRICAS)) {
    const v = num(fuente[k], d.min, d.max, d.dec);
    if (v != null) r[k] = v;
  }
  return r;
}

function sanear(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('formato');
  const dias = {};
  const fuente = o.dias && typeof o.dias === 'object' && !Array.isArray(o.dias) ? o.dias : {};
  for (const [f, d] of Object.entries(fuente)) {
    if (!esFecha(f) || !d || typeof d !== 'object') continue;
    const dia = nuevoDia();
    for (const [m] of MOMENTOS) {
      const c = d.comidas && d.comidas[m];
      if (Array.isArray(c)) {
        // Versión 1: lista de alimentos con calorías.
        const nombres = c.map((i) => txt(i && i.nombre, 40)).filter(Boolean);
        dia.comidas[m] = nombres.length ? { estado: 'opcion', detalle: nombres.join(', ').slice(0, 160), nota: '' } : null;
      } else dia.comidas[m] = saneaComida(c);
    }
    dia.agua = num(d.agua, 0, 40, 0) ?? 0;
    dia.frutas = num(d.frutas, 0, 20, 0) ?? 0;
    dia.pasos = num(d.pasos, 0, 100000, 0);
    dia.palta = d.palta === true;
    dia.entrenos = (Array.isArray(d.entrenos) ? d.entrenos : []).slice(0, 20).map(saneaEntreno).filter(Boolean);
    dia.peso = num(d.peso, 30, 250, 1);
    dia.sueno = num(d.sueno, 0, 16, 1);
    if (!diaVacio(dia)) dias[f] = dia;
  }
  const mediciones = (Array.isArray(o.mediciones) ? o.mediciones : []).slice(0, 200).map(saneaMedicion).filter(Boolean).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const planVersion = typeof o.planVersion === 'string' && /^[A-Za-z0-9_-]{8,40}$/.test(o.planVersion) ? o.planVersion : null;
  return { version: VERSION, objetivos: saneaObjetivos(o.objetivos), dias, mediciones, plan: saneaPlan(o.plan), planVersion };
}

function diaVacio(d) {
  return d.agua === 0 && d.frutas === 0 && d.pasos == null && !d.palta && d.entrenos.length === 0 && d.peso == null && d.sueno == null
    && MOMENTOS.every(([m]) => !d.comidas[m]);
}

const datosVacios = () => ({ version: VERSION, objetivos: saneaObjetivos({}), dias: {}, mediciones: [], plan: null, planVersion: null });

function cargar() {
  try {
    const t = localStorage.getItem(CLAVE);
    if (t) return sanear(JSON.parse(t));
  } catch (e) {
    console.warn('No se pudieron leer los datos guardados', e);
  }
  return datosVacios();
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

function fechasOrdenadas() {
  return Object.keys(datos.dias).sort();
}

function comidasEnPlan(d) {
  return MOMENTOS.filter(([m]) => d.comidas[m] && ESTADOS[d.comidas[m].estado].enPlan).length;
}
function comidasRegistradas(d) {
  return MOMENTOS.filter(([m]) => d.comidas[m]).length;
}

function metasDe(f) {
  const d = datos.dias[f];
  if (!d) return null;
  const o = datos.objetivos;
  const r = {
    comidas: comidasEnPlan(d) === MOMENTOS.length,
    frutas: d.frutas >= o.frutasMin && d.frutas <= o.frutasMax,
    agua: d.agua >= o.agua,
    pasos: d.pasos != null && d.pasos >= o.pasos,
  };
  r.cuenta = [r.comidas, r.frutas, r.agua, r.pasos].filter(Boolean).length;
  return r;
}

function minutosDe(d) {
  return d.entrenos.reduce((a, e) => a + e.min, 0);
}
function kmDe(d) {
  return d.entrenos.reduce((a, e) => a + (e.km || 0), 0);
}

// Pesos del día y de las mediciones, uno por fecha.
function pesosOrdenados() {
  const porFecha = new Map();
  // Si el mismo día hay pesaje y medición, vale la balanza de la medición.
  for (const [k, d] of Object.entries(datos.dias)) if (d.peso != null) porFecha.set(k, d.peso);
  for (const m of datos.mediciones) if (m.peso != null) porFecha.set(m.fecha, m.peso);
  return [...porFecha.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, valor]) => ({ k, valor }));
}

function tallaActual() {
  const m = [...datos.mediciones].reverse().find((x) => x.talla != null);
  return m ? m.talla : null;
}

function fmtMetrica(k, v, conUnidad = true) {
  const d = METRICAS[k];
  const n = (d.dec === 2 ? nf2f : d.dec === 1 ? nf1 : nf0).format(v);
  return conUnidad && d.unidad ? `${n} ${d.unidad}` : n;
}

// Lo que significa una meta en algo más concreto: el IMC en kilos y el músculo/óseo en kilos de músculo.
function equivalenciaMeta(k, v) {
  const talla = tallaActual();
  if (k === 'imc' && talla) return `${nf1.format(v * (talla / 100) ** 2)} kg`;
  if (k === 'imo') {
    const m = [...datos.mediciones].reverse().find((x) => x.osea != null);
    if (m) return `${nf1.format(v * m.osea)} kg de músculo`;
  }
  return null;
}

function serieMetrica(k) {
  if (k === 'peso') return pesosOrdenados();
  if (k === 'imc') {
    const t = tallaActual();
    if (t) return pesosOrdenados().map((p) => ({ k: p.k, valor: p.valor / (t / 100) ** 2 }));
    return datos.mediciones.filter((m) => m.imc != null).map((m) => ({ k: m.fecha, valor: m.imc }));
  }
  const calculos = {
    imo: (m) => (m.muscular != null && m.osea ? m.muscular / m.osea : null),
    adm: (m) => (m.adiposa != null && m.muscular ? m.adiposa / m.muscular : null),
    icc: (m) => (m.cintura != null && m.cadera ? m.cintura / m.cadera : null),
  };
  const valor = calculos[k] || ((m) => m[k]);
  return datos.mediciones.map((m) => ({ k: m.fecha, valor: valor(m) })).filter((p) => p.valor != null);
}

// Las metas que no se pusieron a mano salen de las otras. El hueso, la piel y la masa
// residual quedan como en la última medición, así que la grasa es lo que sobra del peso.
function metaDe(k) {
  const metas = datos.objetivos.metas;
  if (metas[k] != null) return { valor: metas[k], derivada: false };
  const ultimaCon = (...campos) => [...datos.mediciones].reverse().find((x) => campos.every((c) => x[c] != null));
  const derivada = (valor, origen) => (valor > METRICAS[k].min && valor < METRICAS[k].max ? { valor, derivada: true, origen } : null);
  if (k === 'muscular' && metas.imo != null) {
    const m = ultimaCon('osea');
    if (m) return derivada(metas.imo * m.osea, 'tu meta de índice músculo/óseo');
  }
  if (k === 'adiposa' && metas.peso != null) {
    const musculo = metaDe('muscular');
    const m = ultimaCon('osea', 'residual', 'piel');
    if (musculo && m) return derivada(metas.peso - musculo.valor - m.osea - m.residual - m.piel, 'tus metas de peso y de músculo');
  }
  if (k === 'adm') {
    const grasa = metaDe('adiposa');
    const musculo = metaDe('muscular');
    if (grasa && musculo) return derivada(grasa.valor / musculo.valor, 'tus metas de grasa y de músculo');
  }
  if (k === 'imc' && metas.peso != null) {
    const talla = tallaActual();
    if (talla) return derivada(metas.peso / (talla / 100) ** 2, 'tu meta de peso y tu talla');
  }
  return null;
}

function estadoMetrica(k) {
  const serie = serieMetrica(k);
  if (!serie.length) return null;
  const inicio = serie[0];
  const actual = serie[serie.length - 1];
  const md = metaDe(k);
  const meta = md ? md.valor : null;
  const r = { k, inicio, actual, meta, derivada: md ? md.derivada : false, origen: md ? md.origen : null, avance: null, falta: null, cumplida: false, enContra: false };
  if (meta == null) return r;
  const total = meta - inicio.valor;
  r.falta = meta - actual.valor;
  const escala = 10 ** METRICAS[k].dec;
  if (Math.round(Math.abs(r.falta) * escala) === 0 || (total !== 0 && Math.sign(r.falta) !== Math.sign(total))) r.cumplida = true;
  if (r.cumplida) r.avance = 1;
  else if (total === 0) r.avance = 0;
  else {
    const crudo = (actual.valor - inicio.valor) / total;
    r.enContra = crudo < 0;
    r.avance = Math.max(0, Math.min(1, crudo));
  }
  return r;
}

function textoFalta(e) {
  if (e.meta == null) return 'Sin meta';
  if (e.cumplida) return 'Meta cumplida';
  const falta = fmtMetrica(e.k, Math.abs(e.falta));
  return e.enContra ? `Faltan ${falta}, más que al arrancar` : `Faltan ${falta}`;
}

// El camino a la meta se parte en doce escalones iguales, uno por cada mes del año.
function escalones(e) {
  if (!e || e.meta == null) return null;
  const hoy = hoyClave();
  const mes = hoy < `${ANIO}-01-01` ? 0 : hoy >= `${ANIO + 1}-01-01` ? 11 : deClave(hoy).getMonth();
  const escala = 10 ** METRICAS[e.k].dec;
  const redondo = (v) => Math.round(v * escala) / escala;
  const total = e.meta - e.inicio.valor;
  const sentido = Math.sign(total) || 1;
  const metas = Array.from({ length: 12 }, (_, i) => redondo(e.inicio.valor + (total * (i + 1)) / 12));
  const actual = redondo(e.actual.valor);
  const llego = (v) => sentido * (actual - v) >= -1e-9;
  const logrados = metas.filter(llego).length;
  const metaMes = metas[mes];
  const faltaMes = Math.abs(metaMes - actual);
  return { mes, metas, logrados, metaMes, faltaMes, cumplioMes: llego(metaMes), atraso: Math.max(0, mes - logrados) };
}

function ritmo(esc) {
  if (esc.atraso > 0) return `Atrasado ${esc.atraso} ${esc.atraso === 1 ? 'mes' : 'meses'}`;
  if (esc.logrados > esc.mes + 1) return 'Adelantado';
  return 'Al día';
}

function pesoHasta(f) {
  let ultimo = null;
  for (const p of pesosOrdenados()) {
    if (p.k > f) break;
    ultimo = p.valor;
  }
  return ultimo;
}

function kcalQuemadas(e, peso) {
  if (!peso) return null;
  return Math.round(DEPORTES[e.tipo].met * INTENSIDADES[e.intensidad].factor * peso * (e.min / 60));
}

function semanaDe(f) {
  const lunes = lunesDe(f);
  let dias = 0;
  let fuerza = 0;
  let palta = 0;
  for (let i = 0; i < 7; i++) {
    const d = datos.dias[sumarDias(lunes, i)];
    if (!d) continue;
    if (d.entrenos.length) dias++;
    fuerza += d.entrenos.filter((e) => e.tipo === 'fuerza').length;
    if (d.palta) palta++;
  }
  return { dias, fuerza, palta };
}

function nivelEntreno(min) {
  if (!min) return 0;
  if (min < 30) return 1;
  if (min < 60) return 2;
  if (min < 90) return 3;
  return 4;
}

function menuDe(f) {
  const plan = datos.plan;
  if (!plan || !plan.menu.length) return null;
  const semanas = Math.floor(diasEntre(lunesDe(datos.objetivos.inicioMenu), lunesDe(f)) / 7);
  const indice = ((semanas % plan.menu.length) + plan.menu.length) % plan.menu.length;
  const dia = (deClave(f).getDay() + 6) % 7;
  return { semana: indice + 1, dia, comidas: plan.menu[indice][dia] };
}

// ---------------------------------------------------------------------------
// Plan cifrado: el link trae la clave en el fragmento, que nunca llega al servidor.
// ---------------------------------------------------------------------------

function b64aBytes(t) {
  const normal = t.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(normal + '='.repeat((4 - (normal.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

// La clave queda en el teléfono para que el plan se actualice solo cuando se publica uno nuevo.
const CLAVE_PLAN = 'seguimiento-2027-plan';

async function bajarPlanCifrado() {
  const resp = await fetch('plan.cifrado.json', { cache: 'no-store' });
  if (!resp.ok) throw new Error('sin archivo');
  return resp.json();
}

async function descifrarPlan(sobre, claveTexto) {
  const clave = await crypto.subtle.importKey('raw', b64aBytes(claveTexto), { name: 'AES-GCM' }, false, ['decrypt']);
  const plano = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64aBytes(sobre.iv) }, clave, b64aBytes(sobre.datos));
  const plan = saneaPlan(JSON.parse(new TextDecoder().decode(plano)));
  if (!plan) throw new Error('plan vacío');
  return plan;
}

function aplicarPlan(plan, version) {
  datos.plan = plan;
  datos.planVersion = version || null;
  const o = datos.objetivos;
  for (const [k, v] of Object.entries(plan.objetivos)) if (v != null) o[k] = v;
  if (o.frutasMax < o.frutasMin) o.frutasMax = o.frutasMin;
  if (plan.desde) o.inicioMenu = lunesDe(plan.desde);
  // Las mediciones de la nutricionista completan las que ya estaban con la misma fecha.
  for (const m of plan.mediciones) {
    const previa = datos.mediciones.find((x) => x.fecha === m.fecha);
    if (!previa) {
      datos.mediciones.push({ ...m, id: nuevoId() });
      continue;
    }
    for (const k of Object.keys(CAMPOS_MEDICION)) if (m[k] != null) previa[k] = m[k];
    if (m.nota) previa.nota = m.nota;
  }
  datos.mediciones.sort((a, b) => a.fecha.localeCompare(b.fecha));
  // Las metas del plan pisan las del teléfono y una meta en null se quita.
  Object.assign(o.metas, plan.metas);
  for (const k of plan.quitarMetas) delete o.metas[k];
  if (plan.principal) o.principal = plan.principal;
  guardar();
}

function recordarClave(clave) {
  try { localStorage.setItem(CLAVE_PLAN, clave); } catch { /* sin lugar: se vuelve a pegar el link */ }
}

async function actualizarPlan() {
  let clave = null;
  try { clave = localStorage.getItem(CLAVE_PLAN); } catch { return; }
  if (!clave || !/^[A-Za-z0-9_-]{43}$/.test(clave) || navigator.onLine === false) return;
  try {
    const sobre = await bajarPlanCifrado();
    if (sobre.iv === datos.planVersion) return;
    aplicarPlan(await descifrarPlan(sobre, clave), sobre.iv);
    render();
    avisar('Tu plan se actualizó');
  } catch (e) {
    console.warn('No se pudo actualizar el plan', e);
  }
}

function extraerClave(texto) {
  const t = String(texto || '').trim();
  const m = t.match(/plan=([A-Za-z0-9_-]{43})(?![A-Za-z0-9_-])/) || t.match(/^([A-Za-z0-9_-]{43})$/);
  return m ? m[1] : null;
}

async function cargarPlanConClave(clave) {
  const sobre = await bajarPlanCifrado();
  aplicarPlan(await descifrarPlan(sobre, clave), sobre.iv);
  recordarClave(clave);
  estado.tab = 'plan';
  estado.semanaMenu = null;
  render({ arriba: true });
  avisar('Tu plan quedó guardado en este teléfono');
}

async function revisarLinkDelPlan() {
  const clave = extraerClave(location.hash);
  if (!location.hash.includes('plan=')) return;
  history.replaceState(null, '', location.pathname + location.search);
  if (!clave) { avisar('No se pudo abrir el plan con ese link.'); return; }
  try {
    await cargarPlanConClave(clave);
  } catch (e) {
    console.warn(e);
    avisar('No se pudo abrir el plan con ese link.');
  }
}

// La app instalada en el iPhone no ve lo que guardó Safari, así que el link también se puede pegar adentro.
function formularioLink(textoBoton) {
  let texto = '';
  const error = h('p', { class: 'error', role: 'alert' });
  const boton = h('button', {
    type: 'button',
    class: 'boton boton-principal',
    onclick: async () => {
      const clave = extraerClave(texto);
      if (!clave) { error.textContent = 'Ese texto no tiene la clave. Copiá el link completo.'; return; }
      error.textContent = '';
      boton.disabled = true;
      try {
        await cargarPlanConClave(clave);
      } catch (e) {
        console.warn(e);
        error.textContent = navigator.onLine === false ? 'Hace falta conexión para abrir el plan la primera vez.' : 'No se pudo abrir el plan con ese link.';
        boton.disabled = false;
      }
    },
  }, textoBoton);
  return [
    campo('Tu link', h('input', {
      type: 'url', class: 'campo-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'https://breajp.github.io/…',
      oninput: (e) => { texto = e.target.value; },
    })),
    error,
    boton,
  ];
}

// ---------------------------------------------------------------------------
// Estado de la vista
// ---------------------------------------------------------------------------

const estado = { tab: 'hoy', fecha: hoyClave(), modoAnio: 'metas', selAnio: null, rango: '4s', semanaMenu: null };
const vista = document.getElementById('vista');
const hoja = document.getElementById('hoja');
const avisoEl = document.getElementById('aviso');

function render(opciones = {}) {
  const y = window.scrollY;
  const vistas = { hoy: vistaHoy, plan: vistaPlan, ano: vistaAnio, progreso: vistaProgreso, ajustes: vistaAjustes };
  vista.replaceChildren(vistas[estado.tab]());
  for (const b of document.querySelectorAll('.nav-boton')) {
    if (b.dataset.tab === estado.tab) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
  window.scrollTo(0, opciones.arriba ? 0 : y);
}

function irA(tab, fecha) {
  estado.tab = tab;
  if (fecha) estado.fecha = fecha;
  render({ arriba: true });
}

// ---------------------------------------------------------------------------
// Avisos y hoja inferior
// ---------------------------------------------------------------------------

let avisoTimer = null;
function avisar(texto, deshacer) {
  clearTimeout(avisoTimer);
  reemplazar(avisoEl,
    h('span', null, texto),
    deshacer && h('button', { type: 'button', class: 'aviso-boton', onclick: () => { deshacer(); avisoEl.classList.remove('visible'); } }, 'Deshacer'));
  avisoEl.classList.add('visible');
  avisoTimer = setTimeout(() => avisoEl.classList.remove('visible'), deshacer ? 5000 : 2800);
}

function abrirHoja(titulo, contenido, sub) {
  hoja.setAttribute('aria-label', titulo);
  reemplazar(hoja,
    h('div', { class: 'hoja-cuerpo' },
      h('div', { class: 'hoja-asa', 'aria-hidden': 'true' }),
      h('div', { class: 'hoja-cab' },
        h('div', null, sub && h('p', { class: 'sobre' }, sub), h('h2', { class: 'hoja-titulo' }, titulo)),
        h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Cerrar', onclick: cerrarHoja }, icono('cruz'))),
      contenido));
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

hoja.addEventListener('click', (e) => { if (e.target === hoja) cerrarHoja(); });
hoja.addEventListener('cancel', (e) => { e.preventDefault(); cerrarHoja(); });

// ---------------------------------------------------------------------------
// Piezas comunes
// ---------------------------------------------------------------------------

function medidor(valor, meta, etiqueta, pasado = false) {
  const p = meta > 0 ? Math.min(1, valor / meta) : 0;
  return h('div', { class: 'medidor', role: 'meter', 'aria-label': etiqueta, 'aria-valuemin': 0, 'aria-valuemax': meta, 'aria-valuenow': Math.min(valor, meta) },
    h('div', { class: `medidor-relleno${pasado ? ' pasado' : ''}`, style: { width: `${p * 100}%` } }));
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

function marcaEstado(c) {
  if (!c) return h('span', { class: 'marca vacia', 'aria-hidden': 'true' });
  if (ESTADOS[c.estado].enPlan) return h('span', { class: 'marca ok', 'aria-hidden': 'true' }, icono('check'));
  return h('span', { class: 'marca fuera', 'aria-hidden': 'true' }, icono('cruz'));
}

// ---------------------------------------------------------------------------
// Vista Hoy
// ---------------------------------------------------------------------------

function vistaHoy() {
  const f = estado.fecha;
  const d = diaDe(f);
  return h('div', { class: 'pantalla hoy' },
    cabeceraDia(f),
    tiraSemana(f),
    tarjetaObjetivo(),
    tarjetaMetricas(),
    tarjetaResumen(f, d),
    tarjetaComidas(f, d),
    tarjetaHabitos(f, d),
    tarjetaEntreno(f, d),
    tarjetaCuerpo(f, d),
  );
}

function cabeceraDia(f) {
  const hoy = hoyClave();
  const diff = diasEntre(hoy, f);
  const titulo = diff === 0 ? 'Hoy' : diff === -1 ? 'Ayer' : diff === 1 ? 'Mañana' : mayuscula(fechaLarga(f));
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
      if (esFecha(e.target.value)) {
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

function tarjetaObjetivo() {
  const o = datos.objetivos;
  const e = estadoMetrica(o.principal);
  if (!e) return null;
  const def = METRICAS[e.k];
  const eq = e.meta != null ? equivalenciaMeta(e.k, e.meta) : null;
  const equivale = eq ? `, que son ${eq}` : '';
  const esc = escalones(e);
  return h('section', { class: 'tarjeta objetivo', 'aria-label': 'Tu objetivo' },
    h('div', { class: 'tarjeta-cab' }, h('p', { class: 'etiqueta' }, 'Tu objetivo'), h('span', { class: 'tarjeta-sub' }, def.nombre)),
    h('div', { class: 'heroe' },
      h('span', { class: 'heroe-num' }, fmtMetrica(e.k, e.actual.valor, false)),
      h('span', { class: 'heroe-de' }, e.meta != null ? `meta de ${fmtMetrica(e.k, e.meta)}${equivale}` : (def.unidad || 'hoy'))),
    esc
      ? [
        tiraEscalones(e, esc),
        h('div', { class: 'mes-meta' },
          h('div', { class: 'mes-meta-texto' },
            h('p', { class: 'etiqueta' }, `Meta de ${MESES[esc.mes]}`),
            h('p', { class: 'fila-sub' }, esc.cumplioMes ? `La cumpliste. ${ritmo(esc)}.` : `Faltan ${fmtMetrica(e.k, esc.faltaMes)}. ${ritmo(esc)}.`)),
          h('span', { class: 'mes-meta-valor' }, fmtMetrica(e.k, esc.metaMes))),
        h('button', { type: 'button', class: 'enlace', onclick: () => hojaMeta(e.k) }, 'Ver mes a mes'),
      ]
      : h('button', { type: 'button', class: 'boton', onclick: () => hojaMeta(e.k) }, 'Poné tu meta'));
}

// Doce tramos, uno por mes: llenos los que ya pasaste y a medias el que estás subiendo.
function tiraEscalones(e, esc) {
  const parcial = Math.max(0, Math.min(0.99, e.avance * 12 - esc.logrados));
  return h('div', { class: 'escalones', role: 'img', 'aria-label': `Llevás ${esc.logrados} de 12 escalones. Estás en ${MESES[esc.mes]}.` },
    esc.metas.map((_, i) => h('span', { class: `escalon${i === esc.mes ? ' actual' : ''}` },
      h('span', { class: 'escalon-barra' }, h('span', { class: 'escalon-relleno', style: { width: `${(i < esc.logrados ? 1 : i === esc.logrados ? parcial : 0) * 100}%` } })),
      h('span', { class: 'escalon-mes' }, MESES[i][0].toUpperCase()))));
}

function tarjetaMetricas() {
  const o = datos.objetivos;
  const estados = Object.keys(METRICAS).filter((k) => k !== o.principal).map(estadoMetrica).filter(Boolean);
  if (!estados.length) return null;
  const ultima = datos.mediciones[datos.mediciones.length - 1];
  return h('section', { class: 'tarjeta', 'aria-label': 'Tus métricas' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus métricas'),
      ultima && h('span', { class: 'tarjeta-sub' }, `Medido el ${fechaCorta(ultima.fecha)}`)),
    h('div', { class: 'metricas' }, estados.map((e) => {
      const def = METRICAS[e.k];
      const esc = escalones(e);
      return h('button', { type: 'button', class: 'metrica', onclick: () => hojaMeta(e.k) },
        // La barra deja cortar el nombre ahí y no a mitad de palabra.
        h('span', { class: 'etiqueta' }, (def.corto || def.nombre).replace('/', '/\u200b')),
        h('span', { class: 'metrica-valor' }, fmtMetrica(e.k, e.actual.valor)),
        esc
          ? [
            medidor(e.avance, 1, `Avance hacia la meta de ${def.nombre}`),
            h('span', { class: 'metrica-pie' }, `${mayuscula(MESES[esc.mes])}: ${fmtMetrica(e.k, esc.metaMes, false)}`),
            h('span', { class: 'metrica-pie' }, `Meta: ${fmtMetrica(e.k, e.meta, false)}`),
          ]
          : h('span', { class: 'metrica-pie poner' }, 'Poner meta'));
    })),
    h('button', { type: 'button', class: 'enlace', onclick: () => irA('progreso') }, 'Ver el detalle de tus datos'));
}

function tarjetaResumen(f, d) {
  const o = datos.objetivos;
  const m = metasDe(f) || { cuenta: 0 };
  const enPlan = comidasEnPlan(d);
  const items = [
    ['Comidas', `${enPlan}`, ` de ${MOMENTOS.length}`, enPlan, MOMENTOS.length, false],
    ['Frutas', `${d.frutas}`, ` de ${o.frutasMin} a ${o.frutasMax}`, d.frutas, o.frutasMin, d.frutas > o.frutasMax],
    ['Agua', `${d.agua}`, ` de ${o.agua} vasos`, d.agua, o.agua, false],
    ['Pasos', d.pasos == null ? 'Sin dato' : nf0.format(d.pasos), d.pasos == null ? '' : ` de ${nf0.format(o.pasos)}`, d.pasos || 0, o.pasos, false],
  ];
  return h('section', { class: 'tarjeta resumen', 'aria-label': 'Metas del día' },
    h('p', { class: 'etiqueta' }, 'Metas del día'),
    h('div', { class: 'heroe' },
      h('span', { class: 'heroe-num' }, String(m.cuenta)),
      h('span', { class: 'heroe-de' }, 'de 4 cumplidas')),
    h('div', { class: 'mini-medidores' }, items.map(([nombre, valor, de, actual, meta, pasado]) => h('div', { class: 'mini' },
      h('div', { class: 'mini-cab' }, h('span', { class: 'etiqueta' }, nombre), h('span', { class: 'mini-valor' }, valor, de && h('span', { class: 'mini-de' }, de))),
      medidor(actual, meta, nombre, pasado)))));
}

function tarjetaComidas(f, d) {
  const menu = menuDe(f);
  const plan = datos.plan;
  return h('section', { class: 'tarjeta', 'aria-label': 'Comidas' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Comidas'),
      h('span', { class: 'tarjeta-sub' }, menu ? `Menú de la semana ${menu.semana}` : 'Tocá cada comida para registrarla')),
    h('div', { class: 'comidas' }, MOMENTOS.map(([m, nombre]) => {
      const c = d.comidas[m];
      let sub;
      if (c) sub = [ESTADOS[c.estado].nombre, c.detalle].filter(Boolean).join(': ');
      else if (menu && menu.comidas[m]) sub = menu.comidas[m];
      else sub = 'Sin registrar';
      return h('button', { type: 'button', class: `fila-comida-plan${c ? ' registrada' : ''}`, onclick: () => hojaComida(f, m) },
        h('span', { class: 'hora' }, (plan && plan.horarios[m]) || ''),
        h('span', { class: 'fila-texto' },
          h('span', { class: 'fila-titulo' }, nombre),
          h('span', { class: `fila-sub${c ? '' : ' sugerencia'}` }, sub)),
        marcaEstado(c));
    })));
}

function tarjetaHabitos(f, d) {
  const o = datos.objetivos;
  const semana = semanaDe(f);

  const gotas = [];
  const totalGotas = Math.max(o.agua, d.agua);
  for (let i = 0; i < totalGotas; i++) {
    const llena = i < d.agua;
    gotas.push(h('button', {
      type: 'button',
      class: `ficha${llena ? ' llena' : ''}`,
      'aria-label': `${i + 1} ${i === 0 ? 'vaso' : 'vasos'}`,
      'aria-pressed': String(llena),
      onclick: () => cambiarDia(f, (dd) => { dd.agua = dd.agua === i + 1 ? i : i + 1; }),
    }, icono('gota')));
  }
  gotas.push(h('button', { type: 'button', class: 'ficha ficha-mas', 'aria-label': 'Sumar un vaso', onclick: () => cambiarDia(f, (dd) => { dd.agua = Math.min(40, dd.agua + 1); }) }, icono('mas')));

  const frutas = [];
  const totalFrutas = Math.max(o.frutasMax, d.frutas);
  for (let i = 0; i < totalFrutas; i++) {
    const llena = i < d.frutas;
    frutas.push(h('button', {
      type: 'button',
      class: `ficha${llena ? ' llena' : ''}${i >= o.frutasMax ? ' pasada' : ''}`,
      'aria-label': `${i + 1} ${i === 0 ? 'fruta' : 'frutas'}`,
      'aria-pressed': String(llena),
      onclick: () => cambiarDia(f, (dd) => { dd.frutas = dd.frutas === i + 1 ? i : i + 1; }),
    }, icono('fruta')));
  }
  frutas.push(h('button', { type: 'button', class: 'ficha ficha-mas', 'aria-label': 'Sumar una fruta', onclick: () => cambiarDia(f, (dd) => { dd.frutas = Math.min(20, dd.frutas + 1); }) }, icono('mas')));

  const columnas = (n) => ({ gridTemplateColumns: `repeat(${Math.min(n, 10)}, minmax(0, 1fr))` });
  const inputPasos = h('input', {
    type: 'text',
    inputmode: 'numeric',
    autocomplete: 'off',
    class: 'campo-input',
    placeholder: 'Sin dato',
    value: d.pasos == null ? '' : nf0.format(d.pasos),
    'aria-label': 'Pasos del día',
    onchange: (e) => {
      const v = leerEntero(e.target.value);
      cambiarDia(f, (dd) => { dd.pasos = v == null ? null : num(v, 0, 100000, 0); });
    },
    onkeydown: (e) => { if (e.key === 'Enter') e.target.blur(); },
  });

  return h('section', { class: 'tarjeta', 'aria-label': 'Hábitos' },
    h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Hábitos')),
    h('div', { class: 'habito' },
      h('div', { class: 'mini-cab' }, h('span', { class: 'fila-titulo' }, 'Agua'), h('span', { class: 'mini-de' }, `${d.agua} de ${o.agua} vasos, ${nf1.format((d.agua * 250) / 1000)} de ${nf1.format((o.agua * 250) / 1000)} litros`)),
      h('div', { class: 'fichas', style: columnas(gotas.length) }, gotas)),
    h('div', { class: 'habito' },
      h('div', { class: 'mini-cab' }, h('span', { class: 'fila-titulo' }, 'Frutas'), h('span', { class: 'mini-de' }, `${d.frutas}, la meta es de ${o.frutasMin} a ${o.frutasMax}`)),
      h('div', { class: 'fichas', style: columnas(frutas.length) }, frutas)),
    h('div', { class: 'habito fila-cuerpo' },
      h('div', null, h('p', { class: 'fila-titulo' }, 'Pasos'), h('p', { class: 'fila-sub' }, `Meta de ${nf0.format(o.pasos)}. Copialos de Salud.`)),
      h('span', { class: 'campo-caja compacto' }, inputPasos)),
    h('div', { class: 'habito fila-cuerpo' },
      h('div', null, h('p', { class: 'fila-titulo' }, 'Palta'), h('p', { class: 'fila-sub' }, `${semana.palta} de ${o.palta} esta semana`)),
      h('button', {
        type: 'button',
        class: `interruptor${d.palta ? ' activo' : ''}`,
        role: 'switch',
        'aria-checked': String(d.palta),
        'aria-label': 'Comí palta hoy',
        onclick: () => cambiarDia(f, (dd) => { dd.palta = !dd.palta; }),
      }, h('span', { class: 'interruptor-bola' }))));
}

function tarjetaEntreno(f, d) {
  const o = datos.objetivos;
  const semana = semanaDe(f);
  const peso = pesoHasta(f);
  const lista = d.entrenos.map((e) => {
    const quema = kcalQuemadas(e, peso);
    const detalle = [INTENSIDADES[e.intensidad].nombre];
    if (e.km) detalle.push(`${nf1.format(e.km)} km`);
    if (quema) detalle.push(`unas ${nf0.format(quema)} kcal`);
    return h('button', { type: 'button', class: 'fila-entreno', onclick: () => hojaEntreno(f, e) },
      h('span', { class: 'disco' }, icono(e.tipo)),
      h('span', { class: 'fila-texto' },
        h('span', { class: 'fila-titulo' }, `${DEPORTES[e.tipo].nombre} · ${e.min} min`),
        h('span', { class: 'fila-sub' }, detalle.join(' · ')),
        e.nota && h('span', { class: 'fila-nota' }, e.nota)),
      icono('der', 'icono chico'));
  });
  return h('section', { class: 'tarjeta', 'aria-label': 'Entreno' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Entreno'),
      h('span', { class: 'tarjeta-sub' }, `${semana.dias} de ${o.diasEntreno} días esta semana`)),
    o.fuerza > 0 && h('div', { class: 'meta-semana' },
      h('div', { class: 'mini-cab' }, h('span', { class: 'etiqueta' }, 'Fuerza esta semana'), h('span', { class: 'mini-valor' }, `${semana.fuerza}`, h('span', { class: 'mini-de' }, ` de ${o.fuerza}`))),
      h('div', { class: 'pildoras', 'aria-hidden': 'true' },
        Array.from({ length: Math.max(o.fuerza, semana.fuerza) }, (_, i) => h('span', { class: `pildora${i < semana.fuerza ? ' llena' : ''}` })))),
    lista.length ? h('div', { class: 'lista' }, lista) : h('p', { class: 'vacio' }, 'Sin entreno este día.'),
    h('button', { type: 'button', class: 'boton boton-principal', onclick: () => hojaEntreno(f) }, icono('mas'), 'Registrar entreno'));
}

function tarjetaCuerpo(f, d) {
  const o = datos.objetivos;
  const pesos = pesosOrdenados();
  let delta = null;
  if (d.peso != null && pesos.length && pesos[0].k < f) {
    delta = `${conSigno(d.peso - pesos[0].valor)} kg desde el ${fechaCorta(pesos[0].k)}`;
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
  const cambiarSueno = (dif) => cambiarDia(f, (dd) => {
    dd.sueno = num(dd.sueno == null ? o.sueno : dd.sueno + dif, 0, 16, 1);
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
// Hoja: comida
// ---------------------------------------------------------------------------

function hojaComida(f, m) {
  const nombre = MOMENTOS.find(([k]) => k === m)[1];
  const plan = datos.plan;
  const menu = menuDe(f);
  const actual = diaDe(f).comidas[m];
  let nota = actual && actual.estado === 'fuera' ? actual.detalle : '';

  const registrar = (c) => {
    const previa = diaDe(f).comidas[m];
    cerrarHoja();
    cambiarDia(f, (d) => { d.comidas[m] = saneaComida(c); });
    avisar(`${nombre}: ${ESTADOS[c.estado].nombre.toLowerCase()}`, () => cambiarDia(f, (d) => { d.comidas[m] = previa; }));
  };

  const partes = [];
  const menuHoy = menu && menu.comidas[m];
  if (menuHoy) {
    partes.push(h('div', { class: 'bloque-menu' },
      h('p', { class: 'etiqueta' }, `Menú del día, semana ${menu.semana}`),
      h('p', { class: 'bloque-menu-texto' }, menuHoy),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: () => registrar({ estado: 'menu', detalle: menuHoy }) }, icono('check'), 'Comí esto')));
  }
  const opciones = plan ? plan.opciones[m] : [];
  if (opciones.length) {
    partes.push(h('p', { class: 'etiqueta separador' }, menuHoy ? 'O una opción del plan' : 'Opciones del plan'));
    partes.push(...opciones.map((o) => h('button', {
      type: 'button',
      class: `fila-opcion${actual && actual.estado === 'opcion' && actual.detalle === o.titulo ? ' activa' : ''}`,
      onclick: () => registrar({ estado: 'opcion', detalle: o.titulo }),
    },
    h('span', { class: 'fila-texto' }, h('span', { class: 'fila-titulo' }, o.titulo), h('span', { class: 'fila-sub' }, o.detalle)),
    h('span', { class: 'disco chico' }, icono('check')))));
  } else if (!menuHoy) {
    partes.push(h('button', { type: 'button', class: 'boton boton-principal', onclick: () => registrar({ estado: 'opcion', detalle: '' }) }, icono('check'), 'Comí según lo planeado'));
  }
  if (plan && plan.notas[m]) partes.push(h('p', { class: 'nota-plan' }, plan.notas[m]));

  partes.push(h('p', { class: 'etiqueta separador' }, 'Si te saliste del plan'));
  partes.push(campo('Qué comiste', h('input', {
    type: 'text', class: 'campo-input', maxlength: 160, autocomplete: 'off', placeholder: 'Asado con amigos', value: nota, oninput: (e) => { nota = e.target.value; },
  })));
  partes.push(h('button', { type: 'button', class: 'boton', onclick: () => registrar({ estado: 'fuera', detalle: nota }) }, 'Registrar fuera del plan'));
  if (actual) {
    partes.push(h('button', {
      type: 'button',
      class: 'boton boton-peligro',
      onclick: () => {
        cerrarHoja();
        cambiarDia(f, (d) => { d.comidas[m] = null; });
        avisar(`Borraste el registro de ${nombre.toLowerCase()}`, () => cambiarDia(f, (d) => { d.comidas[m] = actual; }));
      },
    }, 'Borrar el registro'));
  }

  const hora = plan && plan.horarios[m];
  abrirHoja(nombre, h('div', { class: 'hoja-contenido formulario' }, partes), [hora, fechaConDia(f)].filter(Boolean).join(' · '));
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
    : { tipo: ultimo ? ultimo.tipo : 'fuerza', min: ultimo ? ultimo.min : 60, intensidad: 'media', km: '', nota: '' };
  const cuerpo = h('div', { class: 'hoja-contenido formulario' });

  function pintar() {
    const dep = DEPORTES[v.tipo];
    reemplazar(cuerpo,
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
      h('div', { class: 'chips' }, [30, 45, 60, 75, 90].map((n) => h('button', {
        type: 'button', class: `chip${v.min === n ? ' activo' : ''}`, 'aria-pressed': String(v.min === n), onclick: () => { v.min = n; pintar(); },
      }, `${n}`))),
      h('p', { class: 'etiqueta' }, 'Intensidad'),
      segmentado(Object.entries(INTENSIDADES).map(([k, i]) => [k, i.nombre]), v.intensidad, (k) => { v.intensidad = k; pintar(); }, 'Intensidad'),
      dep.distancia && campo('Distancia', h('input', {
        type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', placeholder: '0', value: v.km, oninput: (e) => { v.km = e.target.value; },
      }), 'km'),
      campo('Nota', h('input', {
        type: 'text', class: 'campo-input', maxlength: 80, autocomplete: 'off', placeholder: 'Rutina, ritmo, cómo te sentiste', value: v.nota, oninput: (e) => { v.nota = e.target.value; },
      })),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarEntreno }, existente ? 'Guardar' : 'Registrar'),
      existente && h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarEntreno }, 'Borrar entreno'));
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
    if (!existente) avisar(`${DEPORTES[e.tipo].nombre}, ${e.min} min`, () => cambiarDia(f, (d) => { d.entrenos = d.entrenos.filter((x) => x.id !== e.id); }));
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
  abrirHoja(existente ? 'Editar entreno' : 'Registrar entreno', cuerpo, fechaConDia(f));
}

// ---------------------------------------------------------------------------
// Vista Plan
// ---------------------------------------------------------------------------

function vistaPlan() {
  const plan = datos.plan;
  if (!plan) {
    return h('div', { class: 'pantalla plan' },
      h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('p', { class: 'sobre' }, 'Nutrición'), h('h1', { class: 'titulo' }, 'Plan'))),
      h('section', { class: 'tarjeta vacia-plan formulario' },
        h('span', { class: 'disco' }, icono('candado')),
        h('h2', { class: 'tarjeta-titulo' }, 'Todavía no hay un plan en este teléfono'),
        h('p', { class: 'texto' }, 'El plan se abre con tu link personal. Copialo, pegalo acá y queda guardado en este teléfono.'),
        formularioLink('Abrir el plan')));
  }
  const hoy = hoyClave();
  const menuHoy = menuDe(hoy);
  const semana = estado.semanaMenu || (menuHoy ? menuHoy.semana : 1);
  const diaHoy = (deClave(hoy).getDay() + 6) % 7;
  const esHoy = (i) => menuHoy && semana === menuHoy.semana && i === diaHoy;

  return h('div', { class: 'pantalla plan' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' },
      h('p', { class: 'sobre' }, 'Nutrición'),
      h('h1', { class: 'titulo' }, 'Plan'),
      h('p', { class: 'bajada' }, [plan.profesional, plan.desde && `plan del ${fechaConAnio(plan.desde)}`].filter(Boolean).join(', ')))),
    h('section', { class: 'tarjeta', 'aria-label': 'Horarios' },
      h('h2', { class: 'tarjeta-titulo' }, 'Horarios'),
      h('div', { class: 'horarios' }, MOMENTOS.map(([m, nombre]) => h('div', { class: 'horario' },
        h('span', { class: 'horario-hora' }, plan.horarios[m] || '·'),
        h('span', { class: 'horario-nombre' }, nombre))))),
    plan.menu.length > 0 && h('section', { class: 'tarjeta', 'aria-label': 'Menú semanal' },
      h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Menú semanal'), menuHoy && h('span', { class: 'tarjeta-sub' }, `Esta semana toca la ${menuHoy.semana}`)),
      plan.menu.length > 1 && segmentado(plan.menu.map((_, i) => [i + 1, `Semana ${i + 1}`]), semana, (k) => { estado.semanaMenu = k; render(); }, 'Semana del menú'),
      h('div', { class: 'menu-dias' }, plan.menu[semana - 1].map((dia, i) => h('details', { class: 'menu-dia', open: esHoy(i) },
        h('summary', null, h('span', null, DIAS_SEMANA[i]), esHoy(i) && h('span', { class: 'chip-hoy' }, 'Hoy')),
        h('dl', { class: 'menu-lista' }, MOMENTOS.map(([m, nombre]) => [h('dt', null, nombre), h('dd', null, dia[m] || 'Libre dentro del plan')])))))),
    MOMENTOS.filter(([m]) => m !== 'merienda' && plan.opciones[m].length).map(([m, nombre]) => h('section', { class: 'tarjeta', 'aria-label': `Opciones de ${nombre}` },
      h('div', { class: 'tarjeta-cab' },
        h('h2', { class: 'tarjeta-titulo' }, m === 'desayuno' ? 'Desayuno y merienda' : nombre),
        h('span', { class: 'tarjeta-sub' }, m === 'desayuno' ? [plan.horarios.desayuno, plan.horarios.merienda].filter(Boolean).join(' y ') : plan.horarios[m])),
      h('ol', { class: 'opciones' }, plan.opciones[m].map((o) => h('li', null, h('p', { class: 'fila-titulo' }, o.titulo), h('p', { class: 'fila-sub' }, o.detalle)))),
      plan.notas[m] && h('p', { class: 'nota-plan' }, plan.notas[m]))),
    plan.entreComidas.length > 0 && h('section', { class: 'tarjeta', 'aria-label': 'Entre comidas' },
      h('h2', { class: 'tarjeta-titulo' }, 'Entre comidas, si tenés hambre'),
      h('ul', { class: 'lista-simple' }, plan.entreComidas.map((t) => h('li', null, t)))),
    plan.alimentos.map((a) => h('details', { class: 'tarjeta tabla-detalle' },
      h('summary', null, a.titulo),
      h('p', { class: 'texto' }, a.texto))),
    plan.recomendaciones.length > 0 && h('section', { class: 'tarjeta', 'aria-label': 'Recomendaciones' },
      h('h2', { class: 'tarjeta-titulo' }, 'Recomendaciones'),
      h('ul', { class: 'lista-simple' }, plan.recomendaciones.map((t) => h('li', null, t)))));
}

// ---------------------------------------------------------------------------
// Vista Año
// ---------------------------------------------------------------------------

function resumenAnio() {
  const hoy = hoyClave();
  const r = { diasEntreno: 0, minutos: 0, km: 0, fuerza: 0, diasMetas: 0, comidas: 0, comidasEnPlan: 0 };
  const fuerzaSemana = {};
  for (const k of fechasOrdenadas()) {
    if (!k.startsWith(`${ANIO}-`)) continue;
    const d = datos.dias[k];
    if (d.entrenos.length) r.diasEntreno++;
    r.minutos += minutosDe(d);
    r.km += kmDe(d);
    const f = d.entrenos.filter((e) => e.tipo === 'fuerza').length;
    r.fuerza += f;
    const l = lunesDe(k);
    fuerzaSemana[l] = (fuerzaSemana[l] || 0) + f;
    if (metasDe(k).cuenta === 4) r.diasMetas++;
    r.comidas += comidasRegistradas(d);
    r.comidasEnPlan += comidasEnPlan(d);
  }
  r.semanasPasadas = 0;
  r.semanasCumplidas = 0;
  const meta = datos.objetivos.fuerza;
  const limite = hoy < `${ANIO}-01-01` ? null : hoy > `${ANIO}-12-31` ? `${ANIO}-12-31` : hoy;
  if (limite && meta > 0) {
    for (let l = lunesDe(`${ANIO}-01-01`); l <= limite; l = sumarDias(l, 7)) {
      const hecho = (fuerzaSemana[l] || 0) >= meta;
      const enCurso = sumarDias(l, 6) >= limite;
      if (!enCurso || hecho) r.semanasPasadas++;
      if (hecho) r.semanasCumplidas++;
    }
  }
  return r;
}

function vistaAnio() {
  const hoy = hoyClave();
  const r = resumenAnio();
  const o = datos.objetivos;
  let sobre;
  if (hoy < `${ANIO}-01-01`) {
    const faltan = diasEntre(hoy, `${ANIO}-01-01`);
    sobre = faltan === 1 ? 'Arranca mañana' : `Arranca en ${faltan} días`;
  } else if (hoy <= `${ANIO}-12-31`) sobre = `Día ${diaDelAnio(hoy)} de ${DIAS_ANIO}`;
  else sobre = 'Año terminado';

  const pesos = pesosOrdenados().filter((p) => p.k <= `${ANIO}-12-31`);
  let pesoValor = 'Sin dato';
  let pesoSub = 'Cargá tu peso en Hoy';
  if (pesos.length) {
    const primero = pesos[0];
    const ultimo = pesos[pesos.length - 1];
    pesoValor = primero.k === ultimo.k ? `${nf1.format(ultimo.valor)} kg` : `${conSigno(ultimo.valor - primero.valor)} kg`;
    pesoSub = primero.k === ultimo.k ? `Medido el ${fechaCorta(primero.k)}` : `De ${nf1.format(primero.valor)} el ${fechaCorta(primero.k)} a ${nf1.format(ultimo.valor)}`;
  }
  const pctPlan = r.comidas ? Math.round((r.comidasEnPlan / r.comidas) * 100) : null;

  const tiles = [
    ['Comidas en plan', pctPlan == null ? 'Sin dato' : `${pctPlan} %`, r.comidas ? `${r.comidasEnPlan} de ${r.comidas} registradas` : 'Todavía sin registros'],
    ['Días con 4 metas', nf0.format(r.diasMetas), 'Comidas, frutas, agua y pasos'],
    ['Sesiones de fuerza', nf0.format(r.fuerza), o.fuerza ? `${r.semanasCumplidas} de ${r.semanasPasadas} ${r.semanasPasadas === 1 ? 'semana' : 'semanas'} con ${o.fuerza} o más` : 'Sin meta semanal'],
    ['Días con entreno', nf0.format(r.diasEntreno), `${horas(r.minutos)} en total`],
    ['Kilómetros', nf1.format(r.km), 'Correr, caminar, bici y nadar'],
    ['Peso', pesoValor, pesoSub],
  ];

  return h('div', { class: 'pantalla anio' },
    h('header', { class: 'cabecera-anio' },
      h('p', { class: 'sobre' }, sobre),
      h('h1', { class: 'gigante' }, String(ANIO))),
    hoy < `${ANIO}-01-01` && h('p', { class: 'aviso-anio' }, `Lo que cargues antes del 1 de enero queda guardado y aparece en Progreso, pero no suma al ${ANIO}.`),
    h('div', { class: 'tiles' }, tiles.map(([etiqueta, valor, sub]) => h('div', { class: 'tile' },
      h('p', { class: 'etiqueta' }, etiqueta),
      h('p', { class: 'tile-valor' }, valor),
      h('p', { class: 'tile-sub' }, sub)))),
    h('section', { class: 'tarjeta', 'aria-label': 'Calendario del año' },
      h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Calendario')),
      segmentado([['metas', 'Metas del día'], ['entreno', 'Entreno']], estado.modoAnio, (k) => { estado.modoAnio = k; estado.selAnio = null; render(); }, 'Qué mostrar'),
      calendarioAnio(),
      leyendaAnio(),
      lecturaAnio()),
    tablaMeses());
}

function valorCelda(k) {
  const d = datos.dias[k];
  if (estado.modoAnio === 'entreno') {
    const min = d ? minutosDe(d) : 0;
    return { nivel: nivelEntreno(min), conDatos: min > 0, texto: min ? `${min} min de entreno` : 'Sin entreno' };
  }
  const m = metasDe(k);
  return { nivel: m ? m.cuenta : 0, conDatos: !!m, texto: m ? `${m.cuenta} de 4 metas` : 'Sin datos' };
}

function calendarioAnio() {
  const hoy = hoyClave();
  return h('div', { class: 'meses' }, MESES.map((nombre, mi) => {
    const desfase = (new Date(ANIO, mi, 1, 12).getDay() + 6) % 7;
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
  return h('div', { class: 'leyenda' }, textos.map((t, i) => h('span', { class: 'leyenda-item' },
    h('span', { class: `muestra n${i}${i > 0 || estado.modoAnio === 'metas' ? ' con-datos' : ''}` }), t)));
}

function lecturaAnio() {
  const k = estado.selAnio;
  if (!k) return h('p', { class: 'lectura vacia' }, 'Tocá un día para ver el detalle.');
  const d = datos.dias[k];
  const partes = [];
  if (d) {
    const m = metasDe(k);
    partes.push(`${m.cuenta} de 4 metas`);
    partes.push(`${comidasEnPlan(d)} de 4 comidas en plan`);
    if (d.entrenos.length) partes.push(d.entrenos.map((e) => `${DEPORTES[e.tipo].nombre} ${e.min} min`).join(', '));
  } else partes.push('Sin datos');
  return h('div', { class: 'lectura', 'aria-live': 'polite' },
    h('div', null, h('p', { class: 'fila-titulo' }, mayuscula(fechaLarga(k))), h('p', { class: 'fila-sub' }, partes.join('. '))),
    h('button', { type: 'button', class: 'boton boton-chico', onclick: () => irA('hoy', k) }, 'Abrir'));
}

function tablaMeses() {
  const filas = MESES.map((nombre, mi) => {
    const r = { dias: 0, min: 0, fuerza: 0, enPlan: 0, comidas: 0, metas: 0 };
    const prefijo = `${ANIO}-${pad(mi + 1)}-`;
    for (const k of fechasOrdenadas()) {
      if (!k.startsWith(prefijo)) continue;
      const d = datos.dias[k];
      if (d.entrenos.length) r.dias++;
      r.min += minutosDe(d);
      r.fuerza += d.entrenos.filter((e) => e.tipo === 'fuerza').length;
      r.enPlan += comidasEnPlan(d);
      r.comidas += comidasRegistradas(d);
      if (metasDe(k).cuenta === 4) r.metas++;
    }
    return h('tr', null,
      h('th', { scope: 'row' }, mayuscula(nombre)),
      h('td', null, r.comidas ? `${Math.round((r.enPlan / r.comidas) * 100)} %` : 'Sin dato'),
      h('td', null, r.metas),
      h('td', null, r.dias),
      h('td', null, r.fuerza),
      h('td', null, nf1.format(r.min / 60)));
  });
  return h('details', { class: 'tabla-detalle tarjeta' },
    h('summary', null, 'Ver los números por mes'),
    h('div', { class: 'tabla-scroll' }, h('table', { class: 'tabla' },
      h('thead', null, h('tr', null, ['Mes', 'Comidas en plan', 'Días con 4 metas', 'Días con entreno', 'Fuerza', 'Horas'].map((t) => h('th', { scope: 'col' }, t)))),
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
      const desde = l < rango.desde ? rango.desde : l;
      const fin = sumarDias(l, 6);
      lista.push({ desde, hasta: fin > rango.hasta ? rango.hasta : fin, etiqueta: `Semana del ${fechaCorta(desde)}` });
    }
  } else {
    for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) lista.push({ desde: k, hasta: k, etiqueta: fechaConDia(k) });
  }
  return lista;
}

function diasDe(b) {
  const r = [];
  for (let k = b.desde; k <= b.hasta; k = sumarDias(k, 1)) if (datos.dias[k]) r.push(datos.dias[k]);
  return r;
}

function vistaProgreso() {
  const rango = rangoActual();
  const bs = baldes(rango);
  const ancho = Math.max(240, Math.round(vista.clientWidth - 40 - 38));
  const o = datos.objetivos;
  const unidad = rango.porSemana ? 'por semana' : 'por día';

  let comidasTot = 0;
  let comidasEn = 0;
  const entreno = [];
  const plan = [];
  const pasos = [];
  for (const b of bs) {
    const ds = diasDe(b);
    const min = ds.reduce((a, d) => a + minutosDe(d), 0);
    const dias = ds.filter((d) => d.entrenos.length).length;
    entreno.push({ etiqueta: b.etiqueta, valor: min, texto: `${nf0.format(min)} min`, extra: rango.porSemana ? `${dias} ${dias === 1 ? 'día' : 'días'}` : null });

    const total = ds.reduce((a, d) => a + comidasRegistradas(d), 0);
    const en = ds.reduce((a, d) => a + comidasEnPlan(d), 0);
    comidasTot += total;
    comidasEn += en;
    const pct = total ? Math.round((en / total) * 100) : null;
    plan.push({ etiqueta: b.etiqueta, valor: pct, texto: pct == null ? 'Sin datos' : `${pct} %`, extra: total ? `${en} de ${total} comidas` : null });

    const conPasos = ds.filter((d) => d.pasos != null);
    const prom = conPasos.length ? Math.round(conPasos.reduce((a, d) => a + d.pasos, 0) / conPasos.length) : null;
    pasos.push({ etiqueta: b.etiqueta, valor: prom, texto: prom == null ? 'Sin datos' : `${nf0.format(prom)} pasos`, extra: rango.porSemana && conPasos.length ? `promedio de ${conPasos.length} ${conPasos.length === 1 ? 'día' : 'días'}` : null });
  }

  const pesos = pesosOrdenados().filter((p) => p.k >= rango.desde && p.k <= rango.hasta);
  const deportes = {};
  let diasEntreno = 0;
  for (let k = rango.desde; k <= rango.hasta; k = sumarDias(k, 1)) {
    const d = datos.dias[k];
    if (!d) continue;
    if (d.entrenos.length) diasEntreno++;
    for (const e of d.entrenos) deportes[e.tipo] = (deportes[e.tipo] || 0) + e.min;
  }
  const totalMin = entreno.reduce((a, b) => a + b.valor, 0);
  const pasosValidos = pasos.filter((x) => x.valor != null);
  const nDeportes = Object.keys(deportes).length;
  const conTexto = (x) => (x.extra ? `${x.texto}, ${x.extra}` : x.texto);

  return h('div', { class: 'pantalla progreso' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('p', { class: 'sobre' }, `${fechaCorta(rango.desde)} al ${fechaCorta(rango.hasta)}`), h('h1', { class: 'titulo' }, 'Progreso'))),
    tarjetaObjetivos(),
    tarjetaMediciones(),
    h('h2', { class: 'subtitulo' }, 'Hábitos y entreno'),
    segmentado(RANGOS, estado.rango, (k) => { estado.rango = k; render(); }, 'Período'),
    tarjetaGrafico('Peso', pesos.length ? `${nf1.format(pesos[pesos.length - 1].valor)} kg en el último pesaje` : null,
      pesos.length ? graficoLinea(pesos, rango, ancho, o.metas.peso) : null,
      pesos.map((p) => [fechaConDia(p.k), `${nf1.format(p.valor)} kg`])),
    tarjetaGrafico(`Comidas en plan ${unidad}`, comidasTot ? `${Math.round((comidasEn / comidasTot) * 100)} % de las ${comidasTot} comidas registradas` : null,
      comidasTot ? graficoColumnas(plan, ancho, null, { tope: 100, sufijo: ' %' }) : null,
      plan.filter((x) => x.valor != null).map((x) => [x.etiqueta, conTexto(x)])),
    tarjetaGrafico(rango.porSemana ? 'Pasos, promedio diario por semana' : 'Pasos por día', pasosValidos.length ? `Meta de ${nf0.format(o.pasos)} por día` : null,
      pasosValidos.length ? graficoColumnas(pasos, ancho, { valor: o.pasos, nombre: `Meta ${nf0.format(o.pasos)}` }) : null,
      pasosValidos.map((x) => [x.etiqueta, conTexto(x)])),
    tarjetaGrafico(`Minutos de entreno ${unidad}`, totalMin ? `${diasEntreno} ${diasEntreno === 1 ? 'día' : 'días'} y ${horas(totalMin)} en total` : null,
      totalMin ? graficoColumnas(entreno, ancho, null) : null,
      entreno.filter((x) => x.valor).map((x) => [x.etiqueta, conTexto(x)])),
    tarjetaGrafico('Horas por deporte', nDeportes ? `${nDeportes} ${nDeportes === 1 ? 'deporte' : 'deportes'}` : null,
      nDeportes ? graficoBarras(deportes) : null,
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
  const pasoY = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((p) => p >= crudo);
  const r = [];
  for (let v = 0; v <= max + pasoY * 0.001; v += pasoY) r.push(Math.round(v * 100) / 100);
  if (r[r.length - 1] < max) r.push(Math.round((r[r.length - 1] + pasoY) * 100) / 100);
  return r;
}

function burbuja(contenedor) {
  const el = h('div', { class: 'burbuja', role: 'status' });
  contenedor.append(el);
  return {
    mostrar(x, y, valor, etiqueta) {
      reemplazar(el, h('strong', null, valor), h('span', null, etiqueta));
      el.classList.add('visible');
      const w = contenedor.clientWidth;
      const bw = el.offsetWidth;
      el.style.left = `${Math.max(0, Math.min(w - bw, x - bw / 2))}px`;
      el.style.top = `${Math.max(0, y - el.offsetHeight - 10)}px`;
    },
    ocultar() { el.classList.remove('visible'); },
  };
}

function etiquetaCorta(etiqueta) {
  const m = etiqueta.match(/(\d+ \S+)$/);
  return m ? m[1] : etiqueta;
}

function graficoColumnas(serie, ancho, referencia, opciones = {}) {
  const alto = 170;
  const m = { arriba: 14, abajo: 26, izq: 44, der: 8 };
  const maxDato = Math.max(...serie.map((x) => x.valor || 0), referencia ? referencia.valor : 0);
  const ticks = opciones.tope ? [0, opciones.tope / 2, opciones.tope] : marcas(maxDato);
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
    g.append(s('text', { x: m.izq - 8, y: y(t) + 4, class: 'eje-texto', 'text-anchor': 'end' }, `${nf0.format(t)}${opciones.sufijo || ''}`));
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
    // El nombre va en la punta donde las columnas quedan más bajas, para no taparlas.
    const ry = y(referencia.valor);
    const cuarto = Math.max(1, Math.ceil(serie.length / 4));
    const pico = (lista) => Math.max(0, ...lista.map((x) => x.valor || 0));
    const izquierda = pico(serie.slice(0, cuarto)) < pico(serie.slice(-cuarto));
    g.append(s('line', { x1: m.izq, x2: ancho - m.der, y1: ry, y2: ry, class: 'referencia' }));
    g.append(s('text', { x: izquierda ? m.izq + 4 : ancho - m.der, y: ry - 6, class: 'referencia-texto', 'text-anchor': izquierda ? 'start' : 'end' }, referencia.nombre));
  }
  cont.prepend(g);
  return cont;
}

function graficoLinea(puntos, rango, ancho, meta) {
  const alto = 180;
  const m = { arriba: 16, abajo: 26, izq: 44, der: 14 };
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
    const cerca = izquierda ? y(puntos[0].valor) : y(puntos[puntos.length - 1].valor);
    const arriba = cerca > ym;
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

function valorMedicion(m, k) {
  const c = CAMPOS_MEDICION[k];
  if (m[k] == null) return null;
  const valor = `${(c.dec ? nf1 : nf0).format(m[k])}${c.unidad ? ` ${c.unidad}` : ''}`;
  return valor;
}

function tarjetaObjetivos() {
  const o = datos.objetivos;
  const estados = Object.keys(METRICAS).map(estadoMetrica).filter(Boolean);
  if (!estados.length) return null;
  const conMeta = estados.filter((e) => e.meta != null).sort((a, b) => (b.k === o.principal) - (a.k === o.principal));
  const sinMeta = estados.filter((e) => e.meta == null);
  return h('section', { class: 'tarjeta', 'aria-label': 'Tus metas' },
    h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, 'Tus metas'), h('span', { class: 'tarjeta-sub' }, 'Tocá una para cambiarla')),
    conMeta.length
      ? h('div', { class: 'objetivos' }, conMeta.map((e) => h('button', { type: 'button', class: 'fila-objetivo', onclick: () => hojaMeta(e.k) },
        h('span', { class: 'mini-cab' },
          h('span', { class: 'fila-titulo' }, METRICAS[e.k].nombre, e.k === o.principal && h('span', { class: 'chip-principal' }, 'Principal')),
          h('span', { class: 'mini-valor' }, fmtMetrica(e.k, e.actual.valor, false), h('span', { class: 'mini-de' }, ` → ${fmtMetrica(e.k, e.meta)}`))),
        medidor(e.avance, 1, `Avance hacia la meta de ${METRICAS[e.k].nombre}`),
        h('span', { class: 'escala' },
          h('span', null, `Desde ${fmtMetrica(e.k, e.inicio.valor)} el ${fechaCorta(e.inicio.k)}`),
          h('span', { class: 'escala-falta' }, textoFalta(e))))))
      : h('p', { class: 'vacio' }, 'Todavía no pusiste ninguna meta.'),
    sinMeta.length > 0 && [
      h('p', { class: 'etiqueta separador' }, 'Sin meta todavía'),
      h('div', { class: 'sin-meta' }, sinMeta.map((e) => h('button', { type: 'button', class: 'fila-sin-meta', onclick: () => hojaMeta(e.k) },
        h('span', { class: 'fila-texto' },
          h('span', { class: 'fila-titulo' }, METRICAS[e.k].nombre, e.k === o.principal && h('span', { class: 'chip-principal' }, 'Principal')),
          h('span', { class: 'fila-sub' }, `Hoy ${fmtMetrica(e.k, e.actual.valor)}`)),
        h('span', { class: 'chip' }, 'Poner meta')))),
    ]);
}

function hojaMeta(k) {
  const def = METRICAS[k];
  const e = estadoMetrica(k);
  const o = datos.objetivos;
  let texto = o.metas[k] != null ? fmtMetrica(k, o.metas[k], false) : '';
  const error = h('p', { class: 'error', role: 'alert' });
  const equivalencia = h('p', { class: 'fila-sub' });
  const pintarEquivalencia = () => {
    const v = leerDecimal(texto);
    const eq = v ? equivalenciaMeta(k, v) : null;
    const base = k === 'imc' ? 'Con tu talla, un IMC de' : 'Con tu masa ósea, un índice de';
    equivalencia.textContent = eq ? `${base} ${fmtMetrica(k, v)} son ${eq}.` : '';
  };
  pintarEquivalencia();
  const guardarMeta = (principal) => {
    const v = leerDecimal(texto);
    if (v == null && !principal) { error.textContent = 'Escribí la meta en números.'; return; }
    if (v != null) o.metas[k] = num(v, def.min, def.max, def.dec);
    if (principal) o.principal = k;
    guardar();
    cerrarHoja();
    render();
    avisar(principal ? `${def.nombre} es tu objetivo principal` : 'Meta guardada');
  };
  const esc = escalones(e);
  abrirHoja(def.nombre, h('div', { class: 'hoja-contenido formulario' },
    e && h('p', { class: 'texto' }, `Hoy ${fmtMetrica(k, e.actual.valor)}. Arrancaste en ${fmtMetrica(k, e.inicio.valor)} el ${fechaCorta(e.inicio.k)}.`),
    def.detalle && h('p', { class: 'fila-sub' }, `Se mide como ${def.detalle.toLowerCase()}.`),
    esc && [
      h('p', { class: 'etiqueta separador' }, 'Mes a mes'),
      e.derivada && h('p', { class: 'fila-sub' }, `La meta de ${fmtMetrica(k, e.meta)} sale de ${e.origen}.`),
      h('dl', { class: 'lista-medidas mes-a-mes' }, esc.metas.map((v, i) => [
        h('dt', { class: i === esc.mes ? 'actual' : '' }, mayuscula(MESES[i])),
        h('dd', { class: i < esc.logrados ? 'logrado' : '' }, fmtMetrica(k, v), i < esc.logrados && h('span', { class: 'medida-dif' }, '  Cumplida')),
      ])),
    ],
    campo('Meta', h('input', {
      type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', value: texto,
      oninput: (ev) => { texto = ev.target.value; error.textContent = ''; pintarEquivalencia(); },
    }), def.unidad),
    equivalencia,
    error,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: () => guardarMeta(false) }, 'Guardar la meta'),
    o.principal !== k && h('button', { type: 'button', class: 'boton', onclick: () => guardarMeta(true) }, 'Que sea mi objetivo principal'),
    o.metas[k] != null && h('button', {
      type: 'button',
      class: 'boton boton-peligro',
      onclick: () => {
        delete o.metas[k];
        guardar();
        cerrarHoja();
        render();
        avisar('Quitaste la meta');
      },
    }, 'Quitar la meta')), 'Meta');
}

function tarjetaMediciones() {
  const lista = datos.mediciones;
  const ultima = lista[lista.length - 1];
  const anterior = lista[lista.length - 2];
  // La talla y los datos de la nutricionista no se repiten en cada medición: vale el último que haya.
  const ultimaCon = (k) => [...lista].reverse().find((m) => m[k] != null);
  const talla = tallaActual();
  const principales = ['peso', 'talla', 'cintura', 'cadera', 'pliegues', 'muscular', 'adiposa', 'osea'];

  const medidas = principales.map((k) => {
    const fuente = k === 'talla' ? ultimaCon(k) : ultima;
    if (!fuente || fuente[k] == null) return null;
    const dif = k !== 'talla' && anterior && anterior[k] != null ? ultima[k] - anterior[k] : null;
    return h('div', { class: 'medida' },
      h('p', { class: 'etiqueta' }, CAMPOS_MEDICION[k].nombre),
      h('p', { class: 'medida-valor' }, valorMedicion(fuente, k)),
      ['muscular', 'adiposa', 'osea'].includes(k) && fuente.peso && h('p', { class: 'medida-dif' }, `${nf1.format((fuente[k] / fuente.peso) * 100)} % del peso`),
      dif != null && h('p', { class: 'medida-dif' }, `${conSigno(dif)} ${CAMPOS_MEDICION[k].unidad} desde la anterior`));
  });

  const INDICES = [
    ['IMC', 1, (m) => (m.peso != null && talla ? m.peso / (talla / 100) ** 2 : m.imc)],
    ['Músculo/óseo', 2, (m) => (m.muscular != null && m.osea ? m.muscular / m.osea : null)],
    ['Adiposo/muscular', 2, (m) => (m.adiposa != null && m.muscular ? m.adiposa / m.muscular : null)],
    ['Cintura/cadera', 2, (m) => (m.cintura != null && m.cadera ? m.cintura / m.cadera : null)],
  ];
  const indices = ultima ? INDICES.map(([nombre, dec, f]) => {
    const v = f(ultima);
    if (v == null) return null;
    const previo = anterior ? f(anterior) : null;
    const formato = dec === 2 ? nf2f : nf1;
    return h('div', { class: 'medida' },
      h('p', { class: 'etiqueta' }, nombre),
      h('p', { class: 'medida-valor' }, formato.format(v)),
      previo != null && h('p', { class: 'medida-dif' }, `${conSigno(v - previo, dec)} desde la anterior`));
  }).filter(Boolean) : [];

  const grupo = (g, titulo) => {
    const filas = Object.entries(CAMPOS_MEDICION).filter(([k, c]) => c.grupo === g && !principales.includes(k) && ultima[k] != null);
    if (!filas.length) return null;
    return h('details', { class: 'tabla-detalle' },
      h('summary', null, titulo),
      h('dl', { class: 'lista-medidas' }, filas.map(([k, c]) => {
        const dif = anterior && anterior[k] != null ? ultima[k] - anterior[k] : null;
        return [h('dt', null, c.nombre), h('dd', null, valorMedicion(ultima, k), dif != null && h('span', { class: 'medida-dif' }, `  ${conSigno(dif)}`))];
      })));
  };

  const basal = ultimaCon('basal');
  const ideal = ultimaCon('pesoIdeal');
  const nota = [
    basal && `Metabolismo basal de ${nf0.format(basal.basal)} kcal.`,
    ideal && `Peso ideal según la OMS: ${nf1.format(ideal.pesoIdeal)} kg${ideal.pesoIdealMin != null && ideal.pesoIdealMax != null ? `, con un rango de ${nf1.format(ideal.pesoIdealMin)} a ${nf1.format(ideal.pesoIdealMax)}` : ''}.`,
  ].filter(Boolean);

  return h('section', { class: 'tarjeta', 'aria-label': 'Tus datos' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus datos'),
      ultima && h('span', { class: 'tarjeta-sub' }, `${lista.length} ${lista.length === 1 ? 'medición' : 'mediciones'}`)),
    ultima
      ? [
        h('p', { class: 'fila-sub' }, [`Última medición, el ${fechaConAnio(ultima.fecha)}`, ultima.nota].filter(Boolean).join('. ')),
        h('div', { class: 'medidas' }, medidas),
        indices.length > 0 && [h('p', { class: 'etiqueta separador' }, 'Índices'), h('div', { class: 'medidas' }, indices)],
        grupo('perimetros', 'Perímetros'),
        grupo('pliegues', 'Pliegues uno por uno'),
        grupo('masas', 'Masa residual y de la piel'),
        nota.length > 0 && h('p', { class: 'nota-plan' }, nota.join(' ')),
        lista.length > 1 && tablaMediciones(lista, principales),
      ]
      : h('p', { class: 'vacio' }, 'Cuando te midan, cargá los números acá para ver cómo cambian.'),
    h('button', { type: 'button', class: 'boton', onclick: hojaMedicion }, icono('mas'), 'Agregar una medición'));
}

function tablaMediciones(lista, campos) {
  const cabecera = h('tr', null, h('th', { scope: 'col' }, 'Fecha'), campos.map((k) => h('th', { scope: 'col' }, CAMPOS_MEDICION[k].nombre)));
  const filas = [...lista].reverse().map((m) => h('tr', null,
    h('th', { scope: 'row' }, fechaCorta(m.fecha)),
    campos.map((k) => h('td', null, m[k] == null ? '' : (CAMPOS_MEDICION[k].dec ? nf1 : nf0).format(m[k])))));
  return h('details', { class: 'tabla-detalle' },
    h('summary', null, 'Ver todas'),
    h('div', { class: 'tabla-scroll' }, h('table', { class: 'tabla' }, h('thead', null, cabecera), h('tbody', null, filas))));
}

function hojaMedicion() {
  const v = { fecha: hoyClave(), nota: '' };
  const error = h('p', { class: 'error', role: 'alert' });
  const campos = Object.entries(CAMPOS_MEDICION).filter(([, c]) => c.formulario).map(([k, c]) => campo(c.nombre, h('input', {
    type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', oninput: (e) => { v[k] = leerDecimal(e.target.value); },
  }), c.unidad));
  const guardarMedicion = () => {
    const m = saneaMedicion(v);
    if (!m) { error.textContent = 'Cargá la fecha y al menos un número.'; return; }
    datos.mediciones = datos.mediciones.filter((x) => x.fecha !== m.fecha);
    datos.mediciones.push(m);
    datos.mediciones.sort((a, b) => a.fecha.localeCompare(b.fecha));
    guardar();
    cerrarHoja();
    render();
    avisar('Medición guardada');
  };
  abrirHoja('Nueva medición', h('div', { class: 'hoja-contenido formulario' },
    campo('Fecha', h('input', { type: 'date', class: 'campo-input', value: v.fecha, onchange: (e) => { v.fecha = e.target.value; } })),
    h('div', { class: 'dos-columnas' }, campos),
    campo('Nota', h('input', { type: 'text', class: 'campo-input', maxlength: 80, autocomplete: 'off', placeholder: 'Medición 2', oninput: (e) => { v.nota = e.target.value; } })),
    error,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarMedicion }, 'Guardar medición')), 'Antropometría');
}

// ---------------------------------------------------------------------------
// Vista Ajustes
// ---------------------------------------------------------------------------

function vistaAjustes() {
  const o = datos.objetivos;
  const cambiarObjetivo = (clave, valor) => {
    datos.objetivos[clave] = valor;
    datos.objetivos = saneaObjetivos(datos.objetivos);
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
    onchange: (e) => {
      const crudo = dec ? leerDecimal(e.target.value) : leerEntero(e.target.value);
      if (crudo == null) {
        render();
        return;
      }
      cambiarObjetivo(clave, num(crudo, min, max, dec));
    },
    onkeydown: (e) => { if (e.key === 'Enter') e.target.blur(); },
  }), sufijo);
  const pasoObjetivo = (clave, etiqueta, min, max) => h('div', { class: 'fila-cuerpo' },
    h('div', null, h('p', { class: 'fila-titulo' }, etiqueta)),
    paso(o[clave], String(o[clave]), {
      etiqueta: etiqueta.toLowerCase(),
      menos: () => cambiarObjetivo(clave, Math.max(min, o[clave] - 1)),
      mas: () => cambiarObjetivo(clave, Math.min(max, o[clave] + 1)),
    }));

  const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const archivo = h('input', { type: 'file', accept: '.json,application/json', class: 'oculto', onchange: importar });
  const menuHoy = menuDe(hoyClave());

  return h('div', { class: 'pantalla ajustes' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('p', { class: 'sobre' }, 'Tus metas'), h('h1', { class: 'titulo' }, 'Ajustes'))),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Metas del día' },
      h('h2', { class: 'tarjeta-titulo' }, 'Metas del día'),
      h('div', { class: 'dos-columnas' },
        numerico('agua', 'Agua', 'vasos', 1, 20, 0),
        numerico('pasos', 'Pasos', '', 1000, 40000, 0)),
      h('div', { class: 'dos-columnas' },
        numerico('frutasMin', 'Frutas, mínimo', '', 0, 10, 0),
        numerico('frutasMax', 'Frutas, máximo', '', 1, 12, 0)),
      h('p', { class: 'fila-sub' }, 'Un vaso son 250 ml. Las cuatro metas del día son las cuatro comidas dentro del plan, las frutas, el agua y los pasos.')),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Metas de la semana' },
      h('h2', { class: 'tarjeta-titulo' }, 'Metas de la semana'),
      pasoObjetivo('fuerza', 'Sesiones de fuerza', 0, 7),
      pasoObjetivo('diasEntreno', 'Días con entreno', 1, 7),
      pasoObjetivo('palta', 'Palta, como máximo', 0, 7)),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Cuerpo' },
      h('h2', { class: 'tarjeta-titulo' }, 'Cuerpo'),
      h('div', { class: 'dos-columnas' },
        numerico('sueno', 'Sueño por noche', 'h', 4, 12, 1, 'decimal')),
      h('p', { class: 'fila-sub' }, 'Las metas de peso, índices y medidas se cambian en Progreso.')),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Plan' },
      h('h2', { class: 'tarjeta-titulo' }, 'Plan'),
      datos.plan
        ? [
          h('p', { class: 'texto' }, [datos.plan.profesional, datos.plan.desde && `Plan del ${fechaConAnio(datos.plan.desde)}`].filter(Boolean).join('. ')),
          menuHoy && datos.plan.menu.length > 1 && [
            h('p', { class: 'etiqueta' }, 'Esta semana del menú toca'),
            segmentado(datos.plan.menu.map((_, i) => [i + 1, `Semana ${i + 1}`]), menuHoy.semana, (k) => {
              if (k !== menuHoy.semana) cambiarObjetivo('inicioMenu', sumarDias(lunesDe(datos.objetivos.inicioMenu), 7 * (menuHoy.semana - k)));
            }, 'Semana del menú'),
          ],
          h('details', { class: 'tabla-detalle' }, h('summary', null, 'Cargar un plan nuevo'), h('div', { class: 'hoja-contenido formulario plegado' }, formularioLink('Cargar el plan'))),
        ]
        : [h('p', { class: 'texto' }, 'Pegá tu link personal para cargar el plan y las mediciones.'), formularioLink('Abrir el plan')]),
    !instalada && h('section', { class: 'tarjeta', 'aria-label': 'Instalar' },
      h('h2', { class: 'tarjeta-titulo' }, 'Usala como app'),
      h('p', { class: 'texto' }, 'En el iPhone, abrila en Safari, tocá Compartir y después Agregar a inicio. En Android, Chrome la ofrece en su menú como Instalar app.'),
      h('p', { class: 'texto' }, 'Instalada abre sin barra del navegador, funciona sin conexión y Safari no borra sus datos por falta de uso.')),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Tus datos' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus datos'),
      h('p', { class: 'texto' }, 'Todo queda guardado solo en este teléfono. Nada viaja a un servidor. Bajate una copia de vez en cuando por si cambiás o perdés el teléfono.'),
      h('p', { class: 'fila-sub' }, `${Object.keys(datos.dias).length} días con datos y ${datos.mediciones.length} ${datos.mediciones.length === 1 ? 'medición' : 'mediciones'}.`),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: exportar }, 'Bajar una copia'),
      h('button', { type: 'button', class: 'boton', onclick: () => archivo.click() }, 'Cargar una copia'),
      archivo,
      h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarTodo }, 'Borrar todo')),
    h('p', { class: 'pie' }, `Versión ${VERSION}. Las calorías de cada entreno son aproximadas.`));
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
  if (!window.confirm('Se borran todos los días, las mediciones, las metas y el plan de este teléfono. No se puede deshacer. ¿Seguir?')) return;
  datos = datosVacios();
  try { localStorage.removeItem(CLAVE_PLAN); } catch { /* nada que borrar */ }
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
window.addEventListener('hashchange', revisarLinkDelPlan);

render();
if (location.hash.includes('plan=')) revisarLinkDelPlan();
else actualizarPlan();

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
