// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

const CLAVE = 'seguimiento-2027';
const ANIO = 2027;
const VERSION = 2;
// Sube cuando el plan trae campos nuevos. Así un teléfono que bajó el plan con una versión vieja
// de la app, que descarta lo que no conoce, lo vuelve a bajar entero con la nueva.
const ESQUEMA_PLAN = 3;
const versionDelPlan = (iv) => `${iv}-e${ESQUEMA_PLAN}`;

const MOMENTOS = [
  ['desayuno', 'Desayuno'],
  ['almuerzo', 'Almuerzo'],
  ['merienda', 'Merienda'],
  ['cena', 'Cena'],
];

// Así se agrupan las ideas de comidas. El desayuno y la merienda comparten opciones en el plan.
const COMIDAS = [
  ['desayuno', 'Desayuno', 'Desayuno y merienda'],
  ['almuerzo', 'Almuerzo', 'Almuerzo'],
  ['cena', 'Cena', 'Cena'],
  ['snacks', 'Snacks', 'Entre comidas'],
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
  tallaSentado: { nombre: 'Talla sentado', unidad: 'cm', min: 50, max: 130, dec: 1, grupo: 'diametros' },
  dBiacromial: { nombre: 'Biacromial', unidad: 'cm', min: 20, max: 60, dec: 1, grupo: 'diametros' },
  dToraxT: { nombre: 'Tórax transverso', unidad: 'cm', min: 15, max: 50, dec: 1, grupo: 'diametros' },
  dToraxAP: { nombre: 'Tórax anteroposterior', unidad: 'cm', min: 10, max: 40, dec: 1, grupo: 'diametros' },
  dBiiliocrestideo: { nombre: 'Bi-iliocrestídeo', unidad: 'cm', min: 15, max: 50, dec: 1, grupo: 'diametros' },
  dHumeral: { nombre: 'Humeral', unidad: 'cm', min: 4, max: 12, dec: 1, grupo: 'diametros' },
  dFemoral: { nombre: 'Femoral', unidad: 'cm', min: 6, max: 15, dec: 1, grupo: 'diametros' },
  cabeza: { nombre: 'Cabeza', unidad: 'cm', min: 40, max: 70, dec: 1, grupo: 'perimetros' },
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
  // En un adulto la masa ósea sale de la talla y del ancho de los huesos, que no cambian. No lleva meta.
  osea: { nombre: 'Masa ósea', unidad: 'kg', dec: 1, min: 3, max: 25, fija: true },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const ICONOS = {
  inicio: [{ c: [12, 12, 8.5] }, { c: [12, 12, 4.5] }, { c: [12, 12, 1] }],
  plan: ['M7 3.5v17', 'M4.5 3.5v4.5a2.5 2.5 0 0 0 5 0V3.5', 'M17 20.5V3.5c-2 1.2-3 3.4-3 6.5 0 2.4 1 4 3 4'],
  progreso: ['M4 19.5h16', 'M5 15.5l4.2-4.5 3.3 3 6.5-7.5'],
  ajustes: ['M4 7h8.5', 'M17.5 7H20', { c: [15, 7, 2.3] }, 'M4 17h2.5', 'M11.5 17H20', { c: [9, 17, 2.3] }],
  mas: ['M12 5v14', 'M5 12h14'],
  cruz: ['M7 7l10 10', 'M17 7 7 17'],
  candado: ['M6.5 10.5h11v9h-11z', 'M9 10.5V8a3 3 0 0 1 6 0v2.5'],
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
const hoyClave = () => aClave(new Date());
const diasEntre = (a, b) => Math.round((deClave(b) - deClave(a)) / 864e5);
const esMomento = (t) => typeof t === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/.test(t) && !Number.isNaN(Date.parse(t));
const esFecha = (k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k) && aClave(deClave(k)) === k;
const mayuscula = (t) => t.replace(/^./, (c) => c.toUpperCase());

function fechaLarga(k) {
  const d = deClave(k);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
}
function fechaCorta(k) {
  const d = deClave(k);
  return `${d.getDate()} ${MESES_CORTOS[d.getMonth()]}`;
}function fechaConAnio(k) {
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

function saneaMacros(m) {
  if (!m || typeof m !== 'object') return null;
  const r = { p: num(m.p, 0, 300, 0), c: num(m.c, 0, 500, 0), g: num(m.g, 0, 300, 0), kcal: num(m.kcal, 0, 5000, 0) };
  return r.p == null || r.kcal == null ? null : r;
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
    ideas: {},
  };
  for (const [k] of COMIDAS) {
    plan.ideas[k] = lista(p.ideas && p.ideas[k], 40)
      .map((o) => (o && typeof o === 'object' ? {
        titulo: txt(o.titulo, 80),
        detalle: txt(o.detalle, 400),
        foto: typeof o.foto === 'string' && /^fotos\/[a-f0-9]{12}\.webp$/.test(o.foto) ? o.foto : null,
        macros: saneaMacros(o.macros),
      } : null))
      .filter((o) => o && o.titulo);
  }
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
  plan.mediciones = lista(p.mediciones, 50).map(saneaMedicion).filter(Boolean);
  plan.metas = saneaMetas(p.metas);
  plan.quitarMetas = p.metas && typeof p.metas === 'object' ? Object.keys(METRICAS).filter((k) => p.metas[k] === null) : [];
  plan.principal = METRICAS[p.principal] && !METRICAS[p.principal].fija ? p.principal : null;
  return plan;
}

function saneaObjetivos(ob) {
  const o = ob && typeof ob === 'object' ? ob : {};
  const r = {
    metas: saneaMetas(o.metas),
    principal: METRICAS[o.principal] && !METRICAS[o.principal].fija ? o.principal : 'imc',
  };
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
    if (d.fija) continue;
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
  const espejo = o.espejo && typeof o.espejo === 'object' && esMomento(o.espejo.actualizado)
    ? { actualizado: o.espejo.actualizado, version: typeof o.espejo.version === 'string' && /^[a-f0-9]{40}$/.test(o.espejo.version) ? o.espejo.version : null }
    : null;
  return { version: VERSION, objetivos: saneaObjetivos(o.objetivos), dias, mediciones, plan: saneaPlan(o.plan), planVersion, espejo };
}

function diaVacio(d) {
  return d.agua === 0 && d.frutas === 0 && d.pasos == null && !d.palta && d.entrenos.length === 0 && d.peso == null && d.sueno == null
    && MOMENTOS.every(([m]) => !d.comidas[m]);
}

const datosVacios = () => ({ version: VERSION, objetivos: saneaObjetivos({}), dias: {}, mediciones: [], plan: null, planVersion: null, espejo: null });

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
    return;
  }
  if (hayPermiso()) marcarCambio();
}

// Pesos del día y de las mediciones, uno por fecha.
function pesosOrdenados() {
  const porFecha = new Map();
  // Si el mismo día hay pesaje y medición, vale el pesaje: es lo último que anotaste a mano.
  for (const m of datos.mediciones) if (m.peso != null) porFecha.set(m.fecha, m.peso);
  for (const [k, d] of Object.entries(datos.dias)) if (d.peso != null) porFecha.set(k, d.peso);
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
  if (METRICAS[k].fija) return null;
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

// El arranque es como estabas al empezar el año: el último dato de antes de enero, o el primero del año si no hay.
function estadoMetrica(k) {
  const serie = serieMetrica(k);
  if (!serie.length) return null;
  const antes = serie.filter((p) => p.k < `${ANIO}-01-01`);
  const inicio = antes.length ? antes[antes.length - 1] : serie[0];
  const actual = serie[serie.length - 1];
  const md = metaDe(k);
  return { k, inicio, actual, meta: md ? md.valor : null, derivada: md ? md.derivada : false, origen: md ? md.origen : null };
}

// Cuánto del camino a la meta tiene que estar hecho al cerrar cada mes. La meta es la de diciembre.
// Enero arranca un poco peor, de febrero a octubre se mejora parejo hasta pasarla un 10 % del camino,
// y en noviembre y diciembre se cede un poco para cerrar el año justo en la meta.
const MES_PICO = 9;
const PICO = 1.1;
const CURVA = [-0.05, ...Array.from({ length: MES_PICO }, (_, i) => -0.05 + ((PICO + 0.05) * (i + 1)) / MES_PICO), 1.05, 1];
const TEXTO_CURVA = 'Enero arranca un poco peor, de febrero a octubre mejora hasta pasar la meta y en noviembre y diciembre cede un poco para cerrar el año en la meta.';

function escalones(e) {
  if (!e || e.meta == null) return null;
  const hoy = hoyClave();
  const previo = hoy < `${ANIO}-01-01`;
  const mes = previo ? 0 : hoy >= `${ANIO + 1}-01-01` ? 11 : deClave(hoy).getMonth();
  const escala = 10 ** METRICAS[e.k].dec;
  const redondo = (v) => Math.round(v * escala) / escala;
  const total = e.meta - e.inicio.valor;
  const sentido = Math.sign(total);
  const metas = CURVA.map((f) => redondo(e.inicio.valor + total * f));
  const actual = redondo(e.actual.valor);
  // Con la meta igual al arranque, la meta es mantenerse: vale quedar a menos del 1 % de ese valor.
  const banda = Math.max(1 / escala, Math.abs(e.meta) * 0.01);
  const alcanza = (v, objetivo) => (sentido === 0 ? Math.abs(v - objetivo) <= banda + 1e-9 : sentido * (v - objetivo) >= -1e-9);
  const llego = (v) => alcanza(actual, v);
  const metaMes = metas[mes];
  const cumplioMes = llego(metaMes);
  // Los meses de atraso cuentan hasta el último mes cuya meta ya alcanzás. En noviembre y diciembre la meta
  // baja, así que se comparan con el mes de la subida que pedía lo mismo.
  const equivalente = mes > MES_PICO && sentido !== 0 ? metas.findIndex((v, i) => i <= MES_PICO && sentido * (v - metaMes) >= -1e-9) : mes;
  let ultimo = -1;
  for (let i = 0; i <= equivalente; i++) if (llego(metas[i])) ultimo = i;
  const atraso = cumplioMes ? 0 : Math.max(1, equivalente - ultimo);
  const adelantado = sentido !== 0 && cumplioMes && (mes < MES_PICO ? llego(metas[mes + 1]) : mes > MES_PICO && llego(metas[MES_PICO]));
  const faltaMes = Math.abs(metaMes - actual);
  // Un mes cuenta recién cuando cierra, con el último valor que había ese día.
  const cerrados = hoy < `${ANIO}-01-01` ? 0 : hoy >= `${ANIO + 1}-01-01` ? 12 : mes;
  const serie = serieMetrica(e.k);
  // El valor del mes es el último que se midió dentro de ese mes. Sin medición no se cuenta como fallado.
  const delMes = (i) => {
    const prefijo = `${ANIO}-${pad(i + 1)}`;
    let v = null;
    for (const p of serie) if (p.k.startsWith(prefijo)) v = p.valor;
    return v;
  };
  const cierres = metas.map((m, i) => {
    if (i >= cerrados) return i === mes && cerrados < 12 ? 'actual' : 'futuro';
    const v = delMes(i);
    if (v == null) return 'sin';
    return alcanza(redondo(v), m) ? 'cumplido' : 'no';
  });
  const cumplidos = cierres.filter((c) => c === 'cumplido').length;
  const sinMedir = cierres.filter((c) => c === 'sin').length;
  return { previo, mantener: sentido === 0, mes, metas, metaMes, faltaMes, cumplioMes, atraso, adelantado, cerrados, cierres, cumplidos, sinMedir };
}

function textoCierres(esc) {
  if (!esc.cerrados) return 'Todavía no cerró ningún mes';
  const base = `Cumpliste ${esc.cumplidos} de ${esc.cerrados} ${esc.cerrados === 1 ? 'mes cerrado' : 'meses cerrados'}`;
  if (!esc.sinMedir) return base;
  return `${base}. ${esc.sinMedir === 1 ? 'Uno quedó' : `${esc.sinMedir} quedaron`} sin medición`;
}

function ritmo(esc) {
  if (esc.previo) return 'Empieza el 1 de enero';
  if (esc.mantener) return esc.cumplioMes ? 'En la meta' : 'Fuera de la meta';
  if (esc.atraso > 0) return `Atrasado ${esc.atraso} ${esc.atraso === 1 ? 'mes' : 'meses'}`;
  if (esc.adelantado) return 'Adelantado';
  return 'Al día';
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

function bytesAb64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

const claveAes = (claveTexto, uso) => crypto.subtle.importKey('raw', b64aBytes(claveTexto), { name: 'AES-GCM' }, false, [uso]);

async function cifrarSobre(objeto, claveTexto) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await claveAes(claveTexto, 'encrypt'), new TextEncoder().encode(JSON.stringify(objeto)));
  return { v: 1, iv: bytesAb64(iv), datos: bytesAb64(new Uint8Array(cifrado)) };
}

async function descifrarSobre(sobre, claveTexto) {
  if (!sobre || typeof sobre.iv !== 'string' || typeof sobre.datos !== 'string') throw new Error('sobre');
  const plano = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64aBytes(sobre.iv) }, await claveAes(claveTexto, 'decrypt'), b64aBytes(sobre.datos));
  return JSON.parse(new TextDecoder().decode(plano));
}

async function descifrarPlan(sobre, claveTexto) {
  const plan = saneaPlan(await descifrarSobre(sobre, claveTexto));
  if (!plan) throw new Error('plan vacío');
  return plan;
}

function aplicarPlan(plan, version) {
  datos.plan = plan;
  datos.planVersion = version || null;
  const o = datos.objetivos;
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

function leerClavePlan() {
  try {
    const c = localStorage.getItem(CLAVE_PLAN) || '';
    return /^[A-Za-z0-9_-]{43}$/.test(c) ? c : null;
  } catch { return null; }
}
const hayClave = () => Boolean(leerClavePlan());

function recordarClave(clave) {
  try { localStorage.setItem(CLAVE_PLAN, clave); } catch { /* sin lugar: se vuelve a pegar el link */ }
}

async function actualizarPlan() {
  let clave = null;
  try { clave = localStorage.getItem(CLAVE_PLAN); } catch { return; }
  if (!clave || !/^[A-Za-z0-9_-]{43}$/.test(clave) || navigator.onLine === false) return;
  try {
    const sobre = await bajarPlanCifrado();
    if (versionDelPlan(sobre.iv) === datos.planVersion) return;
    aplicarPlan(await descifrarPlan(sobre, clave), versionDelPlan(sobre.iv));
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

async function cargarPlanConClave(clave, irAInicio = false) {
  const sobre = await bajarPlanCifrado();
  aplicarPlan(await descifrarPlan(sobre, clave), versionDelPlan(sobre.iv));
  recordarClave(clave);
  if (irAInicio) estado.tab = 'inicio';
  render({ arriba: irAInicio });
  avisar('Tu plan quedó guardado en este teléfono');
  actualizarCompartidos();
}

async function revisarLinkDelPlan() {
  const clave = extraerClave(location.hash);
  if (!location.hash.includes('plan=')) return;
  history.replaceState(null, '', location.pathname + location.search);
  if (!clave) { avisar('No se pudo abrir el plan con ese link.'); return; }
  try {
    await cargarPlanConClave(clave, true);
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
// Compartir: el teléfono que carga los datos los publica cifrados con la clave del plan, y los otros
// teléfonos con el link los leen y los muestran sin poder cambiarlos. El permiso de GitHub alcanza solo
// al repo de datos, así que no puede tocar el código de la app.
// ---------------------------------------------------------------------------

const REPO_DATOS = 'breajp/seguimiento-2027-datos';
const API_DATOS = `https://api.github.com/repos/${REPO_DATOS}/contents/datos.cifrado.json`;
const CLAVE_PERMISO = 'seguimiento-2027-permiso';
const CLAVE_PUBLICADO = 'seguimiento-2027-publicado';
const CLAVE_RESPALDO = 'seguimiento-2027-respaldo';
// Crea un permiso que vence en un año y solo escribe contenidos. El repo se elige a mano en el formulario.
const LINK_PERMISO = 'https://github.com/settings/personal-access-tokens/new?name=Seguimiento+2027&description=Publica+los+datos+cifrados+de+la+app&expires_in=366&contents=write';
const FORMATO_PERMISO = /^github_pat_[A-Za-z0-9_]{20,250}$/;

function leerPermiso() {
  try {
    const t = localStorage.getItem(CLAVE_PERMISO) || '';
    return FORMATO_PERMISO.test(t) ? t : null;
  } catch { return null; }
}
const hayPermiso = () => Boolean(leerPermiso());
const esEspejo = () => !hayPermiso() && Boolean(datos.espejo);

function momentoCorto(iso) {
  const d = new Date(iso);
  return `${d.getDate()} ${MESES_CORTOS[d.getMonth()]} a las ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Un error con un texto que se puede mostrar tal cual.
function fallo(texto) {
  const e = new Error(texto);
  e.paraMostrar = true;
  return e;
}

function falloGitHub(status, escribiendo) {
  if (status === 401) return fallo('El permiso de GitHub venció o no es válido. Creá uno nuevo.');
  if (escribiendo && (status === 403 || status === 404)) return fallo('El permiso no deja escribir en seguimiento-2027-datos. Revisá que tenga ese repo y Contents en Read and write.');
  return fallo('GitHub no respondió. Se reintenta solo.');
}

function estadoPublicacion() {
  try {
    const e = JSON.parse(localStorage.getItem(CLAVE_PUBLICADO) || '{}');
    return {
      cambio: esMomento(e.cambio) ? e.cambio : null,
      publicado: esMomento(e.publicado) ? e.publicado : null,
      error: typeof e.error === 'string' ? txt(e.error, 200) : null,
    };
  } catch { return { cambio: null, publicado: null, error: null }; }
}

function anotarPublicacion(cambios) {
  try { localStorage.setItem(CLAVE_PUBLICADO, JSON.stringify({ ...estadoPublicacion(), ...cambios })); } catch { /* sin lugar */ }
}

const hayCambiosSinPublicar = () => {
  const e = estadoPublicacion();
  return Boolean(e.cambio && (!e.publicado || e.cambio > e.publicado));
};

let publicarTimer = null;
function marcarCambio() {
  anotarPublicacion({ cambio: new Date().toISOString() });
  clearTimeout(publicarTimer);
  publicarTimer = setTimeout(publicar, 1500);
}

// Lo que se publica: los pesajes, las mediciones y las metas. El plan ya lo tiene cada teléfono.
function paqueteDeDatos() {
  return {
    v: 1,
    actualizado: new Date().toISOString(),
    pesajes: Object.entries(datos.dias).filter(([, d]) => d.peso != null).map(([k, d]) => [k, d.peso]),
    mediciones: datos.mediciones,
    metas: datos.objetivos.metas,
    principal: datos.objetivos.principal,
  };
}

function saneaPaquete(p) {
  if (!p || typeof p !== 'object' || !esMomento(p.actualizado)) return null;
  const c = CAMPOS_MEDICION.peso;
  const pesajes = {};
  for (const par of (Array.isArray(p.pesajes) ? p.pesajes : []).slice(0, 3000)) {
    if (!Array.isArray(par) || !esFecha(par[0])) continue;
    const peso = num(par[1], c.min, c.max, c.dec);
    if (peso != null) pesajes[par[0]] = peso;
  }
  return {
    actualizado: p.actualizado,
    pesajes,
    mediciones: (Array.isArray(p.mediciones) ? p.mediciones : []).slice(0, 200).map(saneaMedicion).filter(Boolean).sort((a, b) => a.fecha.localeCompare(b.fecha)),
    metas: saneaMetas(p.metas),
    principal: METRICAS[p.principal] && !METRICAS[p.principal].fija ? p.principal : null,
  };
}

function pedirGitHub(metodo, cuerpo, permiso) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (permiso) {
    headers.Authorization = `Bearer ${permiso}`;
    headers['X-GitHub-Api-Version'] = '2022-11-28';
  }
  if (cuerpo) headers['Content-Type'] = 'application/json';
  return fetch(API_DATOS, { method: metodo, headers, body: cuerpo ? JSON.stringify(cuerpo) : undefined, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
}

// Devuelve el sobre cifrado y su versión en GitHub, o null si todavía no se publicó nada.
async function leerRemoto(permiso) {
  const r = await pedirGitHub('GET', null, permiso);
  if (r.status === 404) return null;
  if (!r.ok) throw falloGitHub(r.status, false);
  const j = await r.json();
  const texto = new TextDecoder().decode(b64aBytes(String(j.content || '').replace(/\s/g, '')));
  return { sha: typeof j.sha === 'string' ? j.sha : null, sobre: JSON.parse(texto) };
}

let publicando = false;
let publicarOtraVez = false;
let shaRemoto = null;

async function publicar() {
  clearTimeout(publicarTimer);
  const permiso = leerPermiso();
  const clave = leerClavePlan();
  if (!permiso || !clave) return false;
  if (publicando) { publicarOtraVez = true; return false; }
  publicando = true;
  const momento = new Date().toISOString();
  try {
    const contenido = btoa(JSON.stringify(await cifrarSobre(paqueteDeDatos(), clave)));
    // Si otro teléfono publicó en el medio, GitHub rechaza la versión vieja: se relee y se vuelve a intentar.
    for (let intento = 0; intento < 2; intento++) {
      if (shaRemoto == null || intento > 0) {
        const remoto = await leerRemoto(permiso);
        shaRemoto = remoto ? remoto.sha : null;
      }
      const r = await pedirGitHub('PUT', { message: 'Datos actualizados', content: contenido, ...(shaRemoto ? { sha: shaRemoto } : {}) }, permiso);
      if (r.ok) {
        const j = await r.json();
        shaRemoto = j.content && typeof j.content.sha === 'string' ? j.content.sha : null;
        anotarPublicacion({ publicado: momento, error: null });
        return true;
      }
      if (r.status !== 409 && r.status !== 422) throw falloGitHub(r.status, true);
    }
    throw fallo('GitHub no respondió. Se reintenta solo.');
  } catch (e) {
    const texto = e && e.paraMostrar ? e.message : navigator.onLine === false ? 'Sin conexión. Se publica cuando vuelva.' : 'No se pudo publicar. Se reintenta solo.';
    anotarPublicacion({ error: texto });
    return false;
  } finally {
    publicando = false;
    if (publicarOtraVez) {
      publicarOtraVez = false;
      publicar();
    }
  }
}

// En un teléfono sin permiso, lo publicado reemplaza los pesajes, las mediciones y las metas.
async function actualizarCompartidos() {
  const clave = leerClavePlan();
  if (hayPermiso() || !clave || navigator.onLine === false) return;
  try {
    const remoto = await leerRemoto(null);
    if (!remoto) {
      // Si se dejó de publicar, el teléfono se queda con lo último que vio y vuelve a cargar por su cuenta.
      if (datos.espejo) {
        datos.espejo = null;
        guardar();
        render();
      }
      return;
    }
    // Cada publicación tiene una versión distinta en GitHub, aunque dos salgan en el mismo segundo.
    if (datos.espejo && remoto.sha && datos.espejo.version === remoto.sha) return;
    const p = saneaPaquete(await descifrarSobre(remoto.sobre, clave));
    if (!p) return;
    // La primera vez se guarda una copia de lo que este teléfono tenía cargado por su cuenta.
    if (!datos.espejo) {
      try { if (!localStorage.getItem(CLAVE_RESPALDO)) localStorage.setItem(CLAVE_RESPALDO, JSON.stringify(datos)); } catch { /* sin lugar */ }
    }
    datos.dias = Object.fromEntries(Object.entries(p.pesajes).map(([k, peso]) => [k, { ...nuevoDia(), peso }]));
    datos.mediciones = p.mediciones;
    datos.objetivos.metas = p.metas;
    if (p.principal) datos.objetivos.principal = p.principal;
    datos.espejo = { actualizado: p.actualizado, version: remoto.sha && /^[a-f0-9]{40}$/.test(remoto.sha) ? remoto.sha : null };
    guardar();
    render();
  } catch (e) {
    console.warn('No se pudieron leer los datos compartidos', e);
  }
}

// Lo ya publicado se suma a lo de este teléfono antes de publicar, para no pisar nada.
function sumarPaquete(p) {
  for (const [k, peso] of Object.entries(p.pesajes)) {
    if (datos.dias[k] && datos.dias[k].peso != null) continue;
    if (!datos.dias[k]) datos.dias[k] = nuevoDia();
    datos.dias[k].peso = peso;
  }
  for (const m of p.mediciones) {
    const previa = datos.mediciones.find((x) => x.fecha === m.fecha);
    if (!previa) {
      datos.mediciones.push({ ...m, id: nuevoId() });
      continue;
    }
    for (const k of Object.keys(CAMPOS_MEDICION)) if (previa[k] == null && m[k] != null) previa[k] = m[k];
  }
  datos.mediciones.sort((a, b) => a.fecha.localeCompare(b.fecha));
  for (const [k, v] of Object.entries(p.metas)) if (datos.objetivos.metas[k] == null) datos.objetivos.metas[k] = v;
}

// Lo que este teléfono tenía cargado antes de pasar a mostrar lo publicado.
function respaldoComoPaquete() {
  try {
    const t = localStorage.getItem(CLAVE_RESPALDO);
    if (!t) return null;
    const r = sanear(JSON.parse(t));
    const pesajes = Object.fromEntries(Object.entries(r.dias).filter(([, d]) => d.peso != null).map(([k, d]) => [k, d.peso]));
    return { pesajes, mediciones: r.mediciones, metas: r.objetivos.metas };
  } catch { return null; }
}

async function activarPermiso(texto) {
  const permiso = String(texto || '').trim();
  if (!FORMATO_PERMISO.test(permiso)) throw fallo('Ese texto no es un permiso de GitHub. Empieza con github_pat_.');
  const clave = leerClavePlan();
  if (!clave) throw fallo('Primero abrí tu plan con el link personal.');
  const remoto = await leerRemoto(permiso);
  if (remoto) {
    let p = null;
    try { p = saneaPaquete(await descifrarSobre(remoto.sobre, clave)); } catch { throw fallo('Lo publicado no abre con la clave de este link.'); }
    if (p) sumarPaquete(p);
  }
  const respaldo = respaldoComoPaquete();
  if (respaldo) sumarPaquete(respaldo);
  shaRemoto = remoto ? remoto.sha : null;
  try { localStorage.setItem(CLAVE_PERMISO, permiso); } catch { throw fallo('No se pudo guardar el permiso en este teléfono.'); }
  datos.espejo = null;
  guardar();
  if (await publicar()) {
    try { localStorage.removeItem(CLAVE_RESPALDO); } catch { /* nada que borrar */ }
    return;
  }
  const error = estadoPublicacion().error;
  try { localStorage.removeItem(CLAVE_PERMISO); } catch { /* nada que borrar */ }
  throw fallo(error || 'No se pudo publicar.');
}

function quitarPermiso() {
  clearTimeout(publicarTimer);
  try {
    localStorage.removeItem(CLAVE_PERMISO);
    localStorage.removeItem(CLAVE_PUBLICADO);
  } catch { /* nada que borrar */ }
}

async function sincronizar() {
  await actualizarPlan();
  if (hayPermiso()) {
    if (hayCambiosSinPublicar()) publicar();
  } else await actualizarCompartidos();
}

// ---------------------------------------------------------------------------
// Estado de la vista
// ---------------------------------------------------------------------------

const estado = { tab: 'inicio', comida: comidaDeLaHora() };
const vista = document.getElementById('vista');
const hoja = document.getElementById('hoja');
const avisoEl = document.getElementById('aviso');
const navEl = document.querySelector('.nav');

function render(opciones = {}) {
  const y = window.scrollY;
  const vistas = { inicio: vistaInicio, evolucion: vistaEvolucion, plan: vistaPlan, ajustes: vistaAjustes };
  vista.replaceChildren(vistas[estado.tab]());
  // Al cambiar de pestaña la pantalla nueva entra con un fundido corto. Con datos nuevos se redibuja quieta.
  if (opciones.entrar && vista.firstElementChild) vista.firstElementChild.classList.add('entrando');
  [...document.querySelectorAll('.nav-boton')].forEach((b, i) => {
    if (b.dataset.tab === estado.tab) {
      b.setAttribute('aria-current', 'page');
      // La marca del menú se desliza hasta la pestaña actual.
      navEl.style.setProperty('--pestana', String(i));
    } else b.removeAttribute('aria-current');
  });
  window.scrollTo(0, opciones.arriba ? 0 : y);
}

function irA(tab) {
  const cambia = tab !== estado.tab;
  estado.tab = tab;
  render({ arriba: true, entrar: cambia });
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
  if (!hoja.open) {
    hoja.style.transform = '';
    hoja.showModal();
  }
}

function cerrarHoja() {
  if (!hoja.open) return;
  hoja.classList.add('cerrando');
  setTimeout(() => {
    hoja.classList.remove('cerrando');
    hoja.close();
    hoja.style.transform = '';
  }, 180);
}

hoja.addEventListener('click', (e) => { if (e.target === hoja) cerrarHoja(); });
hoja.addEventListener('cancel', (e) => { e.preventDefault(); cerrarHoja(); });

// La hoja se cierra deslizándola hacia abajo, como las del iPhone. Desde el contenido vale solo si está arriba de todo,
// así no le gana al scroll. Los gráficos y los campos quedan afuera porque usan el dedo para otra cosa.
let arrastre = null;
hoja.addEventListener('touchstart', (e) => {
  arrastre = null;
  if (!hoja.open || e.touches.length !== 1 || e.target.closest('input, textarea, .golpe')) return;
  const cuerpo = hoja.querySelector('.hoja-cuerpo');
  const t = e.touches[0];
  arrastre = { x0: t.clientX, y0: t.clientY, dy: 0, activo: false, arriba: !cuerpo || cuerpo.scrollTop <= 0, ultY: t.clientY, ultT: e.timeStamp, vel: 0 };
}, { passive: true });
hoja.addEventListener('touchmove', (e) => {
  if (!arrastre) return;
  const t = e.touches[0];
  const dx = t.clientX - arrastre.x0;
  const dy = t.clientY - arrastre.y0;
  if (!arrastre.activo) {
    if (dy === 0 && dx === 0) return;
    if (!arrastre.arriba || dy <= 0 || Math.abs(dx) > dy || !e.cancelable) { arrastre = null; return; }
    arrastre.activo = true;
    hoja.classList.add('arrastrando');
  }
  e.preventDefault();
  const dt = e.timeStamp - arrastre.ultT;
  if (dt > 0) arrastre.vel = (t.clientY - arrastre.ultY) / dt;
  arrastre.ultY = t.clientY;
  arrastre.ultT = e.timeStamp;
  arrastre.dy = Math.max(0, dy);
  hoja.style.transform = `translateY(${arrastre.dy}px)`;
}, { passive: false });
function soltarHoja() {
  const a = arrastre;
  arrastre = null;
  if (!a || !a.activo) return;
  hoja.classList.remove('arrastrando');
  // Se cierra si bajó un tercio o si el gesto fue un tirón rápido hacia abajo.
  if (a.dy > Math.min(160, hoja.offsetHeight / 3) || (a.vel > 0.5 && a.dy > 24)) cerrarHoja();
  else hoja.style.transform = '';
}
hoja.addEventListener('touchend', soltarHoja);
hoja.addEventListener('touchcancel', soltarHoja);

// ---------------------------------------------------------------------------
// Piezas comunes
// ---------------------------------------------------------------------------

function segmentado(opciones, actual, alElegir, etiqueta, clase = '') {
  return h('div', { class: `segmentado ${clase}`.trim(), role: 'radiogroup', 'aria-label': etiqueta },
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
// Vista Inicio
// ---------------------------------------------------------------------------

function vistaInicio() {
  const hoy = hoyClave();
  // El momento del año va abajo de la fecha, sin una etiqueta aparte arriba del título.
  let momento;
  if (hoy < `${ANIO}-01-01`) {
    const faltan = diasEntre(hoy, `${ANIO}-01-01`);
    momento = faltan === 1 ? `falta 1 día para ${ANIO}` : `faltan ${faltan} días para ${ANIO}`;
  } else if (hoy.startsWith(`${ANIO}-`)) momento = `mes ${deClave(hoy).getMonth() + 1} de 12`;
  else momento = `${ANIO} terminó`;
  return h('div', { class: 'pantalla inicio' },
    h('header', { class: 'cabecera' },
      h('div', { class: 'cabecera-texto' },
        h('h1', { class: 'titulo' }, String(ANIO)),
        h('p', { class: 'bajada' }, mayuscula(fechaLarga(hoy))),
        h('p', { class: 'bajada bajada-pegada' }, mayuscula(momento))),
      !esEspejo() && h('div', { class: 'cabecera-botones' },
        h('button', { type: 'button', class: 'boton boton-chico boton-principal', onclick: hojaPeso }, icono('mas'), 'Anotar peso'))),
    esEspejo() && h('p', { class: 'fila-sub nota-espejo' }, `Se actualiza solo con lo que se carga en el otro teléfono. Último cambio el ${momentoCorto(datos.espejo.actualizado)}.`),
    !hayClave() && tarjetaSinClave(),
    tarjetaObjetivo(),
    tarjetaMetricas(),
    tarjetaSomatotipo(),
    tarjetaMedicionMes());
}

// Sin la clave guardada el plan no se actualiza solo. Pasa en la app instalada, que no ve lo que guardó Safari,
// y en los teléfonos que abrieron el link antes de que la app guardara la clave.
function tarjetaSinClave() {
  return h('section', { class: 'tarjeta formulario aviso-clave', 'aria-label': 'Abrí tu plan' },
    h('h2', { class: 'tarjeta-titulo' }, datos.plan ? 'Tus metas no se actualizan solas acá' : 'Falta abrir tu plan acá'),
    h('p', { class: 'texto' }, 'Pegá tu link personal una vez. Así se cargan tus metas y tus mediciones, y después se actualizan solas.'),
    formularioLink('Abrir el plan'));
}

// El peso se anota cada vez que se pesa, sin esperar a la medición del mes. Va al día de la fecha.
function hojaPeso() {
  const v = { fecha: hoyClave(), texto: '' };
  const pesos = pesosOrdenados();
  const ultimo = pesos[pesos.length - 1];
  const c = CAMPOS_MEDICION.peso;
  const error = h('p', { class: 'error', role: 'alert' });
  const guardarPeso = () => {
    const n = leerDecimal(v.texto);
    if (!esFecha(v.fecha)) { error.textContent = 'Elegí la fecha del pesaje.'; return; }
    if (v.fecha > hoyClave()) { error.textContent = 'La fecha no puede ser después de hoy.'; return; }
    if (n == null) { error.textContent = 'Escribí el peso en kilos, por ejemplo 78,4.'; return; }
    if (n < c.min || n > c.max) { error.textContent = `El peso tiene que estar entre ${c.min} y ${c.max} kg.`; return; }
    const peso = num(n, c.min, c.max, c.dec);
    const previo = datos.dias[v.fecha] ? datos.dias[v.fecha].peso : null;
    if (!datos.dias[v.fecha]) datos.dias[v.fecha] = nuevoDia();
    datos.dias[v.fecha].peso = peso;
    guardar();
    cerrarHoja();
    render();
    avisar(`Anotaste ${nf1.format(peso)} kg`, () => ponerPesaje(v.fecha, previo));
  };
  const input = h('input', {
    type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', placeholder: ultimo ? nf1.format(ultimo.valor) : '',
    oninput: (e) => { v.texto = e.target.value; error.textContent = ''; },
    onkeydown: (e) => { if (e.key === 'Enter') guardarPeso(); },
  });
  const anotados = Object.entries(datos.dias).filter(([, d]) => d.peso != null).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 5);
  const borrarPesaje = (k) => {
    const previo = datos.dias[k].peso;
    ponerPesaje(k, null);
    cerrarHoja();
    avisar(`Borraste el pesaje del ${fechaCorta(k)}`, () => ponerPesaje(k, previo));
  };
  abrirHoja('Anotar peso', h('div', { class: 'hoja-contenido formulario' },
    ultimo && h('p', { class: 'texto' }, `El último fue ${nf1.format(ultimo.valor)} kg, el ${fechaCorta(ultimo.k)}.`),
    campo('Peso', input, 'kg'),
    campo('Fecha', h('input', { type: 'date', class: 'campo-input', value: v.fecha, max: hoyClave(), onchange: (e) => { v.fecha = e.target.value; error.textContent = ''; } })),
    error,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarPeso }, 'Guardar'),
    anotados.length > 0 && [
      h('p', { class: 'etiqueta separador' }, 'Tus últimos pesajes'),
      h('ul', { class: 'pesajes' }, anotados.map(([k, d]) => h('li', null,
        h('span', { class: 'pesaje-fecha' }, fechaCorta(k)),
        h('span', { class: 'pesaje-valor' }, `${nf1.format(d.peso)} kg`),
        h('button', { type: 'button', class: 'enlace chico', 'aria-label': `Borrar el pesaje del ${fechaCorta(k)}`, onclick: () => borrarPesaje(k) }, 'Borrar')))),
    ]), 'Pesaje');
  input.focus();
}

// Deja el peso de un día como estaba. Sirve para deshacer y para borrar.
function ponerPesaje(k, peso) {
  if (!datos.dias[k]) {
    if (peso == null) return;
    datos.dias[k] = nuevoDia();
  }
  datos.dias[k].peso = peso;
  if (diaVacio(datos.dias[k])) delete datos.dias[k];
  guardar();
  render();
}

// Se carga una vez por mes: el informe de la nutricionista o las medidas propias.
function tarjetaMedicionMes() {
  const hoy = hoyClave();
  const delMes = [...datos.mediciones].reverse().find((m) => m.fecha.startsWith(hoy.slice(0, 7)));
  return h('section', { class: 'tarjeta medicion-mes', 'aria-label': 'Medición del mes' },
    h('div', { class: 'mes-meta-texto' },
      h('p', { class: 'etiqueta' }, `Medición de ${MESES[deClave(hoy).getMonth()]}`),
      h('p', { class: 'fila-sub' }, delMes ? `Cargada el ${fechaCorta(delMes.fecha)}.` : esEspejo() ? 'Todavía no se cargó.' : 'Todavía no la cargaste.')),
    !esEspejo() && h('button', { type: 'button', class: `boton boton-chico${delMes ? '' : ' boton-principal'}`, onclick: hojaMedicion }, delMes ? 'Cargar otra' : 'Cargar'));
}

function tarjetaObjetivo() {
  const o = datos.objetivos;
  const e = estadoMetrica(o.principal);
  if (!e) {
    // Sin la clave ya hay una tarjeta que pide el link. Con la clave, falta la primera medición.
    if (!hayClave()) return null;
    return h('section', { class: 'tarjeta objetivo', 'aria-label': 'Tu objetivo' },
      h('div', { class: 'tarjeta-cab' }, h('p', { class: 'etiqueta' }, 'Tu objetivo'), h('span', { class: 'tarjeta-sub' }, METRICAS[o.principal].nombre)),
      h('p', { class: 'texto' }, 'Todavía no hay datos para calcularlo. Cargá una medición y acá vas a ver cómo vas contra la meta.'));
  }
  const def = METRICAS[e.k];
  const eq = e.meta != null ? equivalenciaMeta(e.k, e.meta) : null;
  const equivale = eq ? `, que son ${eq}` : '';
  const esc = escalones(e);
  return h('section', { class: 'tarjeta objetivo', 'aria-label': 'Tu objetivo' },
    h('div', { class: 'tarjeta-cab' }, h('p', { class: 'etiqueta' }, 'Tu objetivo'), h('span', { class: 'tarjeta-sub' }, def.nombre)),
    h('div', { class: 'heroe' },
      h('span', { class: 'heroe-num' }, fmtMetrica(e.k, e.actual.valor, false)),
      h('span', { class: 'heroe-de' }, e.meta != null ? `meta de ${fmtMetrica(e.k, e.meta)} para diciembre${equivale}` : (def.unidad || 'hoy'))),
    esc
      ? [
        tiraEscalones(esc),
        h('p', { class: 'cierres-texto' }, `${textoCierres(esc)}.`),
        h('div', { class: 'mes-meta' },
          h('div', { class: 'mes-meta-texto' },
            h('p', { class: 'etiqueta' }, `Meta de ${MESES[esc.mes]}`),
            h('p', { class: 'fila-sub' }, esc.previo || (esc.mantener && esc.cumplioMes) ? `${ritmo(esc)}.` : esc.cumplioMes ? `La cumpliste. ${ritmo(esc)}.` : `Faltan ${fmtMetrica(e.k, esc.faltaMes)}. ${ritmo(esc)}.`)),
          h('span', { class: 'mes-meta-valor' }, fmtMetrica(e.k, esc.metaMes))),
        h('button', { type: 'button', class: 'enlace', onclick: () => hojaMeta(e.k) }, 'Ver mes a mes'),
      ]
      : !esEspejo() && h('button', { type: 'button', class: 'boton', onclick: () => hojaMeta(e.k) }, 'Poné tu meta'));
}

// Doce tramos, uno por mes. Cada uno se pinta cuando el mes cierra: lleno si llegaste a la meta de ese mes.
function tiraEscalones(esc) {
  const enCurso = esc.cerrados < 12 && !esc.previo ? ` Estás en ${MESES[esc.mes]}.` : '';
  return h('div', { class: 'escalones', role: 'img', 'aria-label': `${textoCierres(esc)}.${enCurso}` },
    esc.cierres.map((c, i) => h('span', { class: `escalon ${c}` },
      h('span', { class: 'escalon-barra' }),
      h('span', { class: 'escalon-mes' }, MESES[i][0].toUpperCase()))));
}

function tiraMini(esc) {
  return h('span', { class: 'tira-mini', role: 'img', 'aria-label': textoCierres(esc) }, esc.cierres.map((c) => h('span', { class: c })));
}

function tarjetaMetricas() {
  const o = datos.objetivos;
  const estados = Object.keys(METRICAS).filter((k) => k !== o.principal).map(estadoMetrica).filter(Boolean);
  if (!estados.length) return null;
  // Cada mosaico muestra su último dato. El peso puede ser de un pesaje posterior a la medición.
  const ultimoDato = estados.reduce((max, e) => (e.actual.k > max ? e.actual.k : max), '');
  return h('section', { class: 'tarjeta', 'aria-label': 'Tus métricas' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus métricas'),
      ultimoDato && h('span', { class: 'tarjeta-sub' }, `Datos al ${fechaCorta(ultimoDato)}`)),
    h('div', { class: 'metricas' }, estados.map((e) => {
      const def = METRICAS[e.k];
      const esc = escalones(e);
      if (def.fija) {
        return h('div', { class: 'metrica fija' },
          h('span', { class: 'etiqueta' }, def.corto || def.nombre),
          h('span', { class: 'metrica-valor' }, fmtMetrica(e.k, e.actual.valor)),
          h('span', { class: 'metrica-pie' }, 'Sin meta, es la base del índice'));
      }
      return h('button', { type: 'button', class: 'metrica', onclick: () => hojaMeta(e.k) },
        // La barra deja cortar el nombre ahí y no a mitad de palabra.
        h('span', { class: 'etiqueta' }, (def.corto || def.nombre).replace('/', '/\u200b')),
        h('span', { class: 'metrica-valor' }, fmtMetrica(e.k, e.actual.valor)),
        esc
          ? [
            tiraMini(esc),
            esc.mes !== 11 && h('span', { class: 'metrica-pie' }, `${mayuscula(MESES[esc.mes])}: ${fmtMetrica(e.k, esc.metaMes, false)}`),
            h('span', { class: 'metrica-pie' }, `Diciembre: ${fmtMetrica(e.k, e.meta, false)}`),
          ]
          : h('span', { class: `metrica-pie${esEspejo() ? '' : ' poner'}` }, esEspejo() ? 'Sin meta' : 'Poner meta'));
    })),
    h('button', { type: 'button', class: 'enlace', onclick: () => irA('evolucion') }, 'Ver la evolución'));
}

// ---------------------------------------------------------------------------
// Vista Plan
// ---------------------------------------------------------------------------

function comidaDeLaHora() {
  const hora = new Date().getHours();
  if (hora < 11) return 'desayuno';
  if (hora < 16) return 'almuerzo';
  if (hora < 19) return 'desayuno';
  return 'cena';
}

// Si el plan no trae ideas armadas, salen del menú y de las opciones, sin repetir.
function ideasDe(plan, k) {
  if (plan.ideas[k] && plan.ideas[k].length) return plan.ideas[k];
  const delMenu = (momentos) => [...new Set(plan.menu.flat().flatMap((d) => momentos.map((m) => d[m])).filter(Boolean))].map((t) => ({ titulo: t, detalle: '' }));
  if (k === 'snacks') return plan.entreComidas.map((t) => ({ titulo: t, detalle: '' }));
  if (k === 'desayuno') return plan.opciones.desayuno.length ? plan.opciones.desayuno : delMenu(['desayuno', 'merienda']);
  return delMenu([k]);
}

function listaIdeas(items) {
  return h('ul', { class: 'ideas' }, items.map((o) => h('li', null,
    h('p', { class: 'fila-titulo' }, o.titulo),
    o.detalle && h('p', { class: 'fila-sub' }, o.detalle))));
}

// Cada idea con foto va como una tarjeta con la proteína encima; al tocarla se abre con todos los macros.
function platos(items, comida) {
  return h('ul', { class: 'platos' }, items.map((o) => h('li', null,
    h('button', { type: 'button', class: `plato${o.foto ? '' : ' sin-foto'}`, onclick: () => hojaPlato(o, comida) },
      o.foto && h('img', { src: o.foto, alt: '', loading: 'lazy', decoding: 'async', width: 720, height: 720 }),
      h('span', { class: 'plato-velo', 'aria-hidden': 'true' }),
      o.macros && h('span', { class: 'plato-prote' }, h('b', null, String(o.macros.p)), ' g prote'),
      h('span', { class: 'plato-pie' },
        h('span', { class: 'plato-titulo' }, o.titulo),
        o.macros && h('span', { class: 'plato-macros' }, `${o.macros.c} g carbos · ${o.macros.kcal} kcal`))))));
}

function hojaPlato(o, comida) {
  const m = o.macros;
  abrirHoja(o.titulo, h('div', { class: 'hoja-contenido' },
    o.foto && h('img', { class: 'plato-foto', src: o.foto, alt: '', decoding: 'async', width: 720, height: 720 }),
    m && h('div', { class: 'macros' },
      [['Proteína', `${m.p} g`, true], ['Carbos', `${m.c} g`], ['Grasas', `${m.g} g`], ['Calorías', String(m.kcal)]].map(([nombre, valor, fuerte]) =>
        h('div', { class: `macro${fuerte ? ' fuerte' : ''}` }, h('span', { class: 'macro-valor' }, valor), h('span', { class: 'macro-nombre' }, nombre)))),
    o.detalle && h('p', { class: 'texto' }, o.detalle),
    m && h('p', { class: 'nota-macros' }, 'Son aproximados, con la porción de proteína del plan.')), comida);
}

function armadoDe(plan, k) {
  if (k === 'snacks') return null;
  const partes = [];
  if (k === 'almuerzo' && plan.opciones.almuerzo.length) partes.push(h('p', { class: 'etiqueta' }, 'El carbohidrato, uno de estos'), listaIdeas(plan.opciones.almuerzo));
  if (k === 'cena' && plan.opciones.cena.length) partes.push(listaIdeas(plan.opciones.cena));
  if (plan.notas[k]) partes.push(h('p', { class: 'nota-plan' }, plan.notas[k]));
  if (!partes.length) return null;
  return h('section', { class: 'tarjeta', 'aria-label': 'Cómo armar el plato' }, h('h2', { class: 'tarjeta-titulo' }, 'Cómo armar el plato'), partes);
}

function vistaPlan() {
  const plan = datos.plan;
  if (!plan) {
    return h('div', { class: 'pantalla plan' },
      h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('h1', { class: 'titulo' }, 'Comidas'))),
      h('section', { class: 'tarjeta vacia-plan formulario' },
        h('span', { class: 'disco' }, icono('candado')),
        h('h2', { class: 'tarjeta-titulo' }, 'Todavía no hay un plan en este teléfono'),
        h('p', { class: 'texto' }, 'El plan se abre con tu link personal. Copialo, pegalo acá y queda guardado en este teléfono.'),
        formularioLink('Abrir el plan')));
  }
  const k = COMIDAS.some(([c]) => c === estado.comida) ? estado.comida : 'desayuno';
  const titulo = COMIDAS.find(([c]) => c === k)[2];
  const ideas = ideasDe(plan, k);
  let cuando = plan.horarios[k] || '';
  if (k === 'desayuno') cuando = [plan.horarios.desayuno, plan.horarios.merienda].filter(Boolean).join(' y ');
  if (k === 'snacks') cuando = 'Si tenés hambre';

  return h('div', { class: 'pantalla plan' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' },
      h('h1', { class: 'titulo' }, 'Comidas'),
      h('p', { class: 'bajada' }, plan.profesional ? `Todas entran en el plan de ${plan.profesional}` : 'Todas entran en tu plan'))),
    segmentado(COMIDAS.map(([c, corto]) => [c, corto]), k, (c) => { estado.comida = c; render(); }, 'Comida', 'compacto'),
    ideas.some((o) => o.foto)
      ? h('section', { class: 'galeria', 'aria-label': titulo },
        h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, titulo), cuando && h('span', { class: 'tarjeta-sub' }, cuando)),
        platos(ideas, titulo),
        ideas.some((o) => o.macros) && h('p', { class: 'nota-macros' }, 'Macros aproximados, con la porción de proteína del plan.'))
      : h('section', { class: 'tarjeta', 'aria-label': titulo },
        h('div', { class: 'tarjeta-cab' }, h('h2', { class: 'tarjeta-titulo' }, titulo), cuando && h('span', { class: 'tarjeta-sub' }, cuando)),
        ideas.length ? listaIdeas(ideas) : h('p', { class: 'vacio' }, 'El plan no trae ideas para esta comida.')),
    armadoDe(plan, k),
    plan.alimentos.map((a) => h('details', { class: 'tarjeta tabla-detalle' },
      h('summary', null, a.titulo),
      h('p', { class: 'texto' }, a.texto))),
    plan.recomendaciones.length > 0 && h('details', { class: 'tarjeta tabla-detalle' },
      h('summary', null, 'Recomendaciones'),
      h('ul', { class: 'lista-simple' }, plan.recomendaciones.map((t) => h('li', null, t)))));
}

// ---------------------------------------------------------------------------
// Vista Evolución
// ---------------------------------------------------------------------------

function vistaEvolucion() {
  const o = datos.objetivos;
  const ancho = Math.max(240, Math.round(vista.clientWidth - 40 - 38));
  const estados = Object.keys(METRICAS).filter((k) => !METRICAS[k].fija).map(estadoMetrica).filter(Boolean)
    .sort((a, b) => (b.k === o.principal) - (a.k === o.principal) || (b.meta != null) - (a.meta != null));
  return h('div', { class: 'pantalla evolucion' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' },
      h('h1', { class: 'titulo' }, 'Evolución'),
      h('p', { class: 'bajada' }, 'Mes a mes, tu línea contra la del objetivo'))),
    // El objetivo principal va con su gráfico grande. El resto, en una lista que abre cada gráfico en una hoja.
    estados.length
      ? [tarjetaEvolucion(estados[0], ancho), estados.length > 1 && tarjetaDemasMetricas(estados.slice(1))]
      : h('p', { class: 'vacio' }, 'Cuando cargues una medición, acá vas a ver cómo cambia cada mes.'),
    tarjetaMediciones());
}

function tarjetaDemasMetricas(estados) {
  return h('section', { class: 'tarjeta', 'aria-label': 'Las demás métricas' },
    h('h2', { class: 'tarjeta-titulo' }, 'Las demás métricas'),
    h('ul', { class: 'filas-metricas' }, estados.map((e) => {
      const esc = escalones(e);
      return h('li', null, h('button', { type: 'button', class: 'fila-metrica', onclick: () => hojaEvolucion(e.k) },
        h('span', { class: 'fila-metrica-texto' },
          h('span', { class: 'fila-titulo' }, METRICAS[e.k].nombre),
          h('span', { class: 'fila-sub' }, esc ? ritmo(esc) : 'Sin meta')),
        lineaChica(e, esc),
        h('span', { class: 'mini-valor' }, fmtMetrica(e.k, e.actual.valor))));
    })));
}

// La misma línea del gráfico grande, en chico y sin ejes: alcanza para ver para dónde va.
function lineaChica(e, esc) {
  const ancho = 72;
  const alto = 30;
  const borde = 3;
  const puntos = puntosMensuales(e);
  const objetivo = esc ? [e.inicio.valor, ...esc.metas] : [];
  const valores = puntos.map((p) => p.valor).concat(objetivo);
  let lo = Math.min(...valores);
  let hi = Math.max(...valores);
  if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  const x = (i) => borde + (i / 12) * (ancho - 2 * borde);
  const y = (v) => borde + (1 - (v - lo) / (hi - lo)) * (alto - 2 * borde);
  const pts = puntos.map((p) => [x(p.i), y(p.valor)]);
  const [ux, uy] = pts[pts.length - 1];
  return s('svg', { class: 'linea-chica', width: ancho, height: alto, viewBox: `0 0 ${ancho} ${alto}`, 'aria-hidden': 'true', focusable: 'false' },
    esc && s('path', { class: 'linea-objetivo', d: curvaSuave(objetivo.map((v, i) => [x(i), y(v)])) }),
    pts.length > 1 && s('path', { class: 'linea', d: curvaSuave(pts) }),
    s('circle', { class: 'punto', cx: ux.toFixed(1), cy: uy.toFixed(1), r: 2.75 }));
}

function hojaEvolucion(k) {
  const e = estadoMetrica(k);
  if (!e) return;
  const esc = escalones(e);
  const ancho = Math.max(240, Math.min(document.documentElement.clientWidth, 560) - 42);
  abrirHoja(METRICAS[k].nombre, h('div', { class: 'hoja-contenido' },
    h('p', { class: 'texto' }, `Hoy ${fmtMetrica(k, e.actual.valor)}.`),
    cuerpoEvolucion(e, esc, ancho)), 'Evolución');
}

// ---------------------------------------------------------------------------
// Somatotipo de Heath y Carter, el mismo cálculo del informe de la nutricionista
// ---------------------------------------------------------------------------

// Sale de los pliegues, los perímetros y los diámetros de cada medición. La talla y los
// diámetros de los huesos valen los últimos que haya, porque no cambian.
function somatotipos() {
  const lista = datos.mediciones;
  const ultimoAntes = (i, k) => { for (let j = i; j >= 0; j--) if (lista[j][k] != null) return lista[j][k]; return null; };
  return lista.map((m, i) => {
    const t = ultimoAntes(i, 'talla');
    const hum = ultimoAntes(i, 'dHumeral');
    const fem = ultimoAntes(i, 'dFemoral');
    const faltan = [m.pTriceps, m.pSubescapular, m.pSupraespinal, m.pPantorrilla, m.brazoFlex, m.pantorrilla, m.peso, t, hum, fem].some((v) => v == null);
    if (faltan) return null;
    const x = ((m.pTriceps + m.pSubescapular + m.pSupraespinal) * 170.18) / t;
    const endo = -0.7182 + 0.1451 * x - 0.00068 * x ** 2 + 0.0000014 * x ** 3;
    const meso = 0.858 * hum + 0.601 * fem + 0.188 * (m.brazoFlex - m.pTriceps / 10) + 0.161 * (m.pantorrilla - m.pPantorrilla / 10) - 0.131 * t + 4.5;
    const icp = t / m.peso ** (1 / 3);
    const ecto = icp >= 40.75 ? 0.732 * icp - 28.58 : icp > 38.25 ? 0.463 * icp - 17.63 : 0.1;
    const r = (v) => Math.max(0.1, Math.round(v * 10) / 10);
    return { fecha: m.fecha, endo: r(endo), meso: r(meso), ecto: r(ecto), x: ecto - endo, y: 2 * meso - endo - ecto };
  }).filter(Boolean);
}

// Las trece categorías de Carter, con los valores redondeados como en el informe.
function categoriaSomatotipo(st) {
  const NOMBRE = { endo: 'endomorfo', meso: 'mesomorfo', ecto: 'ectomorfo' };
  const ADJETIVO = { endo: 'endomórfico', meso: 'mesomórfico', ecto: 'ectomórfico' };
  const [a, b, c] = ['endo', 'meso', 'ecto'].map((k) => [k, st[k]]).sort((p, q) => q[1] - p[1]);
  const cerca = (u, v) => Math.abs(u - v) <= 0.5 + 1e-9;
  if (a[1] - c[1] <= 1 + 1e-9) return 'Central';
  if (cerca(a[1], b[1])) return mayuscula(`${a[0]}-${NOMBRE[b[0]]}`);
  if (cerca(b[1], c[1])) return mayuscula(`${NOMBRE[a[0]]} balanceado`);
  return mayuscula(`${NOMBRE[a[0]]} ${ADJETIVO[b[0]]}`);
}

function somatocarta(lista, ancho) {
  // Los polos son 7-1-1, 1-7-1 y 1-1-7. El eje Y va comprimido por raíz de 3 para que el triángulo sea equilátero.
  const k = Math.min(22, (ancho - 8) / 15.3);
  const raiz3 = Math.sqrt(3);
  const margenArriba = 24;
  const cx = ancho / 2;
  const cy = margenArriba + (12 * k) / raiz3;
  const p = (x, y) => [cx + x * k, cy - (y * k) / raiz3];
  const [mx, my] = p(0, 12);
  const [ex, ey] = p(-6, -6);
  const [cxx, cyy] = p(6, -6);
  const radio = 12 * k;
  const fondo = cy + (6 * k) / raiz3 + radio * (1 - Math.cos(Math.PI / 6));
  const alto = fondo + 26;
  const f = (n) => n.toFixed(1);
  const contorno = `M${f(mx)} ${f(my)} A${f(radio)} ${f(radio)} 0 0 0 ${f(ex)} ${f(ey)} A${f(radio)} ${f(radio)} 0 0 0 ${f(cxx)} ${f(cyy)} A${f(radio)} ${f(radio)} 0 0 0 ${f(mx)} ${f(my)} Z`;
  // Cada eje sale de un polo, pasa por el centro y toca el lado de enfrente.
  const eje = (vx, vy) => s('line', { class: 'soma-eje', x1: f(vx), y1: f(vy), x2: f(vx + (cx - vx) * raiz3), y2: f(vy + (cy - vy) * raiz3) });
  const puntos = lista.map((st) => p(st.x, st.y));
  const actual = puntos[puntos.length - 1];
  return s('svg', { class: 'somatocarta', viewBox: `0 0 ${f(ancho)} ${f(alto)}`, width: f(ancho), height: f(alto), role: 'img',
    'aria-label': `Somatocarta. Tu punto está en X ${nf2f.format(lista[lista.length - 1].x)} e Y ${nf2f.format(lista[lista.length - 1].y)}.` },
    s('path', { class: 'soma-contorno', d: contorno }),
    eje(mx, my), eje(ex, ey), eje(cxx, cyy),
    s('text', { class: 'soma-polo', x: f(mx), y: f(my - 10), 'text-anchor': 'middle' }, 'Mesomorfo'),
    s('text', { class: 'soma-polo', x: f(ex - 4), y: f(fondo + 18), 'text-anchor': 'start' }, 'Endomorfo'),
    s('text', { class: 'soma-polo', x: f(cxx + 4), y: f(fondo + 18), 'text-anchor': 'end' }, 'Ectomorfo'),
    puntos.length > 1 && s('polyline', { class: 'soma-recorrido', points: puntos.map(([x, y]) => `${f(x)},${f(y)}`).join(' ') }),
    puntos.slice(0, -1).map(([x, y]) => s('circle', { class: 'soma-previo', cx: f(x), cy: f(y), r: 4 })),
    s('circle', { class: 'soma-halo', cx: f(actual[0]), cy: f(actual[1]), r: 11 }),
    s('circle', { class: 'soma-punto', cx: f(actual[0]), cy: f(actual[1]), r: 6 }));
}

function tarjetaSomatotipo() {
  const lista = somatotipos();
  if (!lista.length) return null;
  const st = lista[lista.length - 1];
  const ancho = Math.max(240, Math.min(360, Math.round(vista.clientWidth - 40 - 38)));
  return h('section', { class: 'tarjeta grafico-tarjeta', 'aria-label': 'Somatotipo' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Somatotipo'),
      h('span', { class: 'mini-valor' }, [st.endo, st.meso, st.ecto].map((v) => nf1f.format(v)).join(' · '))),
    h('p', { class: 'tarjeta-sub' }, `${categoriaSomatotipo(st)}. Con más músculo y menos grasa, el punto sube.`),
    h('div', { class: 'soma-marco' }, somatocarta(lista, ancho)),
    h('div', { class: 'macros tres' },
      [['Endomorfia', st.endo], ['Mesomorfia', st.meso, true], ['Ectomorfia', st.ecto]].map(([nombre, v, fuerte]) =>
        h('div', { class: `macro${fuerte ? ' fuerte' : ''}` }, h('span', { class: 'macro-valor' }, nf1f.format(v)), h('span', { class: 'macro-nombre' }, nombre)))),
    h('p', { class: 'nota-macros' }, 'La endomorfia mide la grasa relativa, la mesomorfia el músculo y el hueso, y la ectomorfia qué tan longilíneo sos. Heath y Carter, como en el informe.'));
}

// Un punto por mes con la última medición de ese mes. El arranque va en la columna cero.
function puntosMensuales(e) {
  const serie = serieMetrica(e.k);
  const puntos = [{ i: 0, valor: e.inicio.valor, k: e.inicio.k }];
  for (let m = 0; m < 12; m++) {
    const delMes = serie.filter((p) => p.k.startsWith(`${ANIO}-${pad(m + 1)}`));
    if (delMes.length) puntos.push({ i: m + 1, ...delMes[delMes.length - 1] });
  }
  return puntos;
}

function tarjetaEvolucion(e, ancho) {
  const def = METRICAS[e.k];
  return h('section', { class: 'tarjeta grafico-tarjeta', 'aria-label': def.nombre },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, def.nombre),
      h('span', { class: 'mini-valor' }, fmtMetrica(e.k, e.actual.valor))),
    cuerpoEvolucion(e, escalones(e), ancho));
}

// El gráfico con su lectura y su leyenda. Lo usan la tarjeta del objetivo y la hoja de cada métrica.
function cuerpoEvolucion(e, esc, ancho) {
  const lectura = esc
    ? `${ritmo(esc)}. Meta de ${MESES[esc.mes]}: ${fmtMetrica(e.k, esc.metaMes)}.`
    : 'Sin meta todavía.';
  return [
    h('p', { class: 'tarjeta-sub' }, lectura),
    graficoMensual(e, esc, puntosMensuales(e), ancho),
    h('div', { class: 'leyenda' },
      h('span', { class: 'leyenda-item' }, h('span', { class: 'muestra vos' }), 'Vos'),
      esc && h('span', { class: 'leyenda-item' }, h('span', { class: 'muestra objetivo' }), `Objetivo, ${fmtMetrica(e.k, e.meta)} en diciembre`)),
    (esc || !esEspejo()) && h('button', { type: 'button', class: 'enlace chico', onclick: () => hojaMeta(e.k) }, esc ? 'Ver mes a mes' : 'Poner meta'),
  ];
}

function marcasEje(lo, hi) {
  const crudo = (hi - lo) / 3;
  const mag = 10 ** Math.floor(Math.log10(crudo));
  const paso = [1, 2, 5, 10].map((m) => m * mag).find((x) => x >= crudo);
  const desde = Math.floor(lo / paso) * paso;
  const r = [];
  for (let v = desde; v <= hi + paso * 0.999; v += paso) r.push(Math.round(v * 1e6) / 1e6);
  const dec = Math.max(0, -Math.floor(Math.log10(paso) + 1e-9));
  return { valores: r, formato: new Intl.NumberFormat('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) };
}

// Trece columnas: el arranque y el cierre de cada mes. La línea punteada es el objetivo repartido en doce.
// Curva suave que pasa por cada punto sin pasarse de largo entre uno y otro.
function curvaSuave(pts) {
  const f = (n) => n.toFixed(1);
  const n = pts.length;
  if (n < 2) return '';
  const dx = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1][0] - pts[i][0];
    m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
  }
  const t = [m[0]];
  for (let i = 1; i < n - 1; i++) {
    t[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  }
  t[n - 1] = m[n - 2];
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const tercio = dx[i] / 3;
    d += `C${f(x0 + tercio)},${f(y0 + t[i] * tercio)} ${f(x1 - tercio)},${f(y1 - t[i + 1] * tercio)} ${f(x1)},${f(y1)}`;
  }
  return d;
}

let graficosDibujados = 0;

function graficoMensual(e, esc, puntos, ancho) {
  const alto = 180;
  const m = { arriba: 14, abajo: 24, izq: 34, der: 10 };
  const nombre = METRICAS[e.k].nombre;
  const objetivo = (i) => (i === 0 ? e.inicio.valor : esc.metas[i - 1]);
  const valores = puntos.map((p) => p.valor).concat(esc ? [e.inicio.valor, ...esc.metas] : []);
  let lo = Math.min(...valores);
  let hi = Math.max(...valores);
  const margen = (hi - lo) * 0.12 || Math.abs(hi) * 0.04 || 1;
  lo -= margen;
  hi += margen;
  const eje = marcasEje(lo, hi);
  lo = eje.valores[0];
  hi = eje.valores[eje.valores.length - 1];
  const pw = ancho - m.izq - m.der;
  const ph = alto - m.arriba - m.abajo;
  const piso = m.arriba + ph;
  const x = (i) => m.izq + (i / 12) * pw;
  const y = (v) => m.arriba + ph - ((v - lo) / (hi - lo)) * ph;
  const cont = h('div', { class: 'grafico' });
  const tip = burbuja(cont);
  const resumen = esc ? `${nombre}: arrancaste en ${fmtMetrica(e.k, e.inicio.valor)}, hoy ${fmtMetrica(e.k, e.actual.valor)}, meta ${fmtMetrica(e.k, e.meta)} en diciembre` : `${nombre}: hoy ${fmtMetrica(e.k, e.actual.valor)}`;
  const g = s('svg', { width: ancho, height: alto, viewBox: `0 0 ${ancho} ${alto}`, class: 'svg-grafico', role: 'img', 'aria-label': resumen });
  const id = `relleno-${++graficosDibujados}`;
  g.append(s('defs', null, s('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 },
    s('stop', { offset: '0', class: 'relleno-alto' }),
    s('stop', { offset: '1', class: 'relleno-bajo' }))));
  // Sin grilla: solo los valores del eje, apenas marcados.
  for (const v of eje.valores) g.append(s('text', { x: m.izq - 8, y: y(v) + 4, class: 'eje-texto', 'text-anchor': 'end' }, eje.formato.format(v)));
  [[0, 'arranque'], [4, 'abr'], [8, 'ago'], [12, 'dic']].forEach(([i, t]) => {
    g.append(s('text', { x: x(i), y: alto - 6, class: 'eje-texto', 'text-anchor': i === 0 ? 'start' : i === 12 ? 'end' : 'middle' }, t));
  });
  if (esc) {
    g.append(s('path', { d: curvaSuave(Array.from({ length: 13 }, (_, i) => [x(i), y(objetivo(i))])), class: 'linea-objetivo' }));
    g.append(s('circle', { cx: x(esc.mes + 1), cy: y(esc.metaMes), r: 3.5, class: 'punto-meta' }));
  }
  const pts = puntos.map((p) => [x(p.i), y(p.valor)]);
  if (pts.length > 1) {
    const linea = curvaSuave(pts);
    g.append(s('path', { d: `${linea}L${pts[pts.length - 1][0].toFixed(1)},${piso}L${pts[0][0].toFixed(1)},${piso}Z`, class: 'area', fill: `url(#${id})` }));
    g.append(s('path', { d: linea, class: 'linea' }));
  }
  const [ux, uy] = pts[pts.length - 1];
  g.append(s('circle', { cx: ux, cy: uy, r: 10, class: 'punto-halo' }));
  g.append(s('circle', { cx: ux, cy: uy, r: 5, class: 'punto-hueco' }));

  // Al tocar, una guía baja desde el valor y un círculo hueco lo marca.
  const guia = s('line', { y2: piso, class: 'cruz', visibility: 'hidden' });
  const foco = s('circle', { r: 5.5, class: 'punto-hueco foco', visibility: 'hidden' });
  g.append(guia, foco);
  const nombreColumna = (i) => (i === 0 ? `Arranque, ${fechaCorta(e.inicio.k)}` : mayuscula(MESES[i - 1]));
  const marcar = (i) => {
    const p = puntos.find((q) => q.i === i);
    const meta = esc ? objetivo(i) : null;
    const fila = [nombreColumna(i), meta != null && i > 0 && `objetivo ${fmtMetrica(e.k, esc.metas[i - 1])}`].filter(Boolean).join(', ');
    const valor = p ? p.valor : meta;
    if (valor == null) { ocultar(); return; }
    const cy = y(valor);
    guia.setAttribute('x1', x(i)); guia.setAttribute('x2', x(i)); guia.setAttribute('y1', cy); guia.setAttribute('visibility', 'visible');
    foco.setAttribute('cx', x(i)); foco.setAttribute('cy', cy); foco.setAttribute('visibility', 'visible');
    foco.classList.toggle('sin-dato', !p);
    tip.mostrar(x(i), cy, p ? fmtMetrica(e.k, p.valor) : 'Sin medición', fila);
  };
  const capa = s('rect', { x: m.izq - 10, y: 0, width: pw + 20, height: alto, class: 'golpe', tabindex: 0, 'aria-label': `${nombre}, mes a mes` });
  let indice = puntos[puntos.length - 1].i;
  const cercano = (ev) => {
    const caja = g.getBoundingClientRect();
    const px = ((ev.clientX - caja.left) / caja.width) * ancho;
    indice = Math.max(0, Math.min(12, Math.round(((px - m.izq) / pw) * 12)));
    marcar(indice);
  };
  function ocultar() { guia.setAttribute('visibility', 'hidden'); foco.setAttribute('visibility', 'hidden'); tip.ocultar(); }
  capa.addEventListener('pointermove', cercano);
  capa.addEventListener('pointerdown', cercano);
  capa.addEventListener('focus', () => marcar(indice));
  capa.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') { indice = Math.max(0, indice - 1); marcar(indice); ev.preventDefault(); }
    if (ev.key === 'ArrowRight') { indice = Math.min(12, indice + 1); marcar(indice); ev.preventDefault(); }
  });
  capa.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') ocultar(); });
  capa.addEventListener('blur', ocultar);
  g.append(capa);
  cont.prepend(g);
  return cont;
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

function valorMedicion(m, k) {
  const c = CAMPOS_MEDICION[k];
  if (m[k] == null) return null;
  const valor = `${(c.dec ? nf1 : nf0).format(m[k])}${c.unidad ? ` ${c.unidad}` : ''}`;
  return valor;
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
    if (v != null && (v < def.min || v > def.max)) { error.textContent = `La meta tiene que estar entre ${fmtMetrica(k, def.min, false)} y ${fmtMetrica(k, def.max)}.`; return; }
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
      h('p', { class: 'fila-sub' }, TEXTO_CURVA),
      e.derivada && h('p', { class: 'fila-sub' }, `La meta de ${fmtMetrica(k, e.meta)} sale de ${e.origen}.`),
      h('dl', { class: 'lista-medidas mes-a-mes' }, esc.metas.map((v, i) => [
        h('dt', { class: i === esc.mes ? 'actual' : '' }, mayuscula(MESES[i])),
        h('dd', { class: esc.cierres[i] === 'cumplido' ? 'logrado' : '' }, fmtMetrica(k, v),
          esc.cierres[i] === 'cumplido' && h('span', { class: 'medida-dif' }, '  Cumplida'),
          esc.cierres[i] === 'no' && h('span', { class: 'medida-dif' }, '  No llegaste'),
          esc.cierres[i] === 'sin' && h('span', { class: 'medida-dif' }, '  Sin medición')),
      ])),
    ],
    esEspejo() && h('p', { class: 'fila-sub' }, 'La meta se cambia desde el teléfono que carga los datos.'),
    !esEspejo() && [
      campo('Meta para diciembre', h('input', {
        type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', value: texto,
        oninput: (ev) => { texto = ev.target.value; error.textContent = ''; pintarEquivalencia(); },
      }), def.unidad),
      equivalencia,
      error,
      h('button', { type: 'button', class: 'boton boton-principal', onclick: () => guardarMeta(false) }, 'Guardar la meta'),
      o.principal !== k && h('button', { type: 'button', class: 'boton', onclick: () => guardarMeta(true) }, 'Que sea mi objetivo principal'),
    ],
    !esEspejo() && o.metas[k] != null && h('button', {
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
      h('p', { class: 'etiqueta' }, nombre.replace('/', '/\u200b')),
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

  return h('section', { class: 'tarjeta', 'aria-label': 'Mediciones' },
    h('div', { class: 'tarjeta-cab' },
      h('h2', { class: 'tarjeta-titulo' }, 'Mediciones'),
      ultima && h('span', { class: 'tarjeta-sub' }, `${lista.length} ${lista.length === 1 ? 'medición' : 'mediciones'}`)),
    ultima
      ? [
        h('p', { class: 'fila-sub' }, [`Última medición, el ${fechaConAnio(ultima.fecha)}`, ultima.nota].filter(Boolean).join('. ')),
        h('div', { class: 'medidas' }, medidas),
        indices.length > 0 && [h('p', { class: 'etiqueta separador' }, 'Índices'), h('div', { class: 'medidas' }, indices)],
        grupo('perimetros', 'Perímetros'),
        grupo('diametros', 'Diámetros y talla sentado'),
        grupo('pliegues', 'Pliegues uno por uno'),
        grupo('masas', 'Masa residual y de la piel'),
        nota.length > 0 && h('p', { class: 'nota-plan' }, nota.join(' ')),
        lista.length > 1 && tablaMediciones(lista, principales),
      ]
      : h('p', { class: 'vacio' }, 'Cuando te midan, cargá los números acá para ver cómo cambian.'),
    !esEspejo() && h('button', { type: 'button', class: 'boton', onclick: hojaMedicion }, icono('mas'), 'Agregar una medición'));
}

function tablaMediciones(lista, campos) {
  const cabecera = h('tr', null, h('th', { scope: 'col' }, 'Fecha'), campos.map((k) => h('th', { scope: 'col' }, CAMPOS_MEDICION[k].nombre)));
  const filas = [...lista].reverse().map((m) => h('tr', null,
    h('th', { scope: 'row' }, h('button', { type: 'button', class: 'fecha-fila', onclick: () => hojaUnaMedicion(m.id) }, fechaCorta(m.fecha))),
    campos.map((k) => h('td', null, m[k] == null ? '' : (CAMPOS_MEDICION[k].dec ? nf1 : nf0).format(m[k])))));
  return h('details', { class: 'tabla-detalle' },
    h('summary', null, 'Ver todas'),
    h('p', { class: 'fila-sub' }, esEspejo() ? 'Tocá una fecha para ver esa medición completa.' : 'Tocá una fecha para ver esa medición completa o borrarla.'),
    h('div', { class: 'tabla-scroll' }, h('table', { class: 'tabla' }, h('thead', null, cabecera), h('tbody', null, filas))));
}

function hojaUnaMedicion(id) {
  const m = datos.mediciones.find((x) => x.id === id);
  if (!m) return;
  const delPlan = datos.plan && datos.plan.mediciones.some((x) => x.fecha === m.fecha);
  const filas = Object.entries(CAMPOS_MEDICION).filter(([k]) => m[k] != null);
  const borrar = () => {
    const i = datos.mediciones.indexOf(m);
    datos.mediciones.splice(i, 1);
    guardar();
    cerrarHoja();
    render();
    avisar(`Borraste la medición del ${fechaCorta(m.fecha)}`, () => {
      datos.mediciones.push(m);
      datos.mediciones.sort((a, b) => a.fecha.localeCompare(b.fecha));
      guardar();
      render();
    });
  };
  abrirHoja(fechaConAnio(m.fecha), h('div', { class: 'hoja-contenido formulario' },
    m.nota && h('p', { class: 'texto' }, m.nota),
    h('dl', { class: 'lista-medidas' }, filas.map(([k, c]) => [h('dt', null, c.nombre), h('dd', null, valorMedicion(m, k))])),
    delPlan && h('p', { class: 'fila-sub' }, 'Viene del informe de tu nutricionista. Si la borrás, vuelve la próxima vez que se actualice el plan.'),
    !esEspejo() && h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrar }, 'Borrar esta medición')), 'Medición');
}

function hojaMedicion() {
  const v = { fecha: hoyClave(), nota: '' };
  const textos = {};
  const error = h('p', { class: 'error', role: 'alert' });
  const yaHay = h('p', { class: 'fila-sub' });
  const avisarSiYaHay = () => {
    yaHay.textContent = datos.mediciones.some((x) => x.fecha === v.fecha) ? 'Ese día ya tiene una medición. Lo que cargues la completa y pisa solo los números que escribas.' : '';
  };
  avisarSiYaHay();
  const enFormulario = Object.entries(CAMPOS_MEDICION).filter(([, c]) => c.formulario);
  const campos = enFormulario.map(([k, c]) => campo(c.nombre, h('input', {
    type: 'text', inputmode: 'decimal', class: 'campo-input', autocomplete: 'off', oninput: (e) => { textos[k] = e.target.value; error.textContent = ''; },
  }), c.unidad));
  const guardarMedicion = () => {
    if (!esFecha(v.fecha)) { error.textContent = 'Elegí la fecha de la medición.'; return; }
    if (v.fecha > hoyClave()) { error.textContent = 'La fecha no puede ser después de hoy.'; return; }
    // Un número fuera de rango se rechaza con el rango a la vista, en vez de recortarlo sin avisar.
    for (const [k, c] of enFormulario) {
      const texto = (textos[k] || '').trim();
      v[k] = null;
      if (!texto) continue;
      const n = leerDecimal(texto);
      if (n == null) { error.textContent = `${c.nombre} tiene que ser un número.`; return; }
      if (n < c.min || n > c.max) { error.textContent = `${c.nombre} tiene que estar entre ${c.min} y ${c.max} ${c.unidad}.`; return; }
      v[k] = n;
    }
    const m = saneaMedicion(v);
    if (!m) { error.textContent = 'Cargá al menos un número.'; return; }
    // Si ese día ya hay una medición, los números nuevos la completan, como hace el plan.
    const previa = datos.mediciones.find((x) => x.fecha === m.fecha);
    const copia = previa ? { ...previa } : null;
    if (previa) {
      for (const k of Object.keys(CAMPOS_MEDICION)) if (m[k] != null) previa[k] = m[k];
      if (m.nota) previa.nota = m.nota;
    } else {
      datos.mediciones.push(m);
      datos.mediciones.sort((a, b) => a.fecha.localeCompare(b.fecha));
    }
    guardar();
    cerrarHoja();
    render();
    avisar(previa ? 'Medición completada' : 'Medición guardada', () => {
      if (copia) Object.assign(previa, copia);
      else datos.mediciones = datos.mediciones.filter((x) => x.id !== m.id);
      guardar();
      render();
    });
  };
  abrirHoja('Nueva medición', h('div', { class: 'hoja-contenido formulario' },
    campo('Fecha', h('input', { type: 'date', class: 'campo-input', value: v.fecha, max: hoyClave(), onchange: (e) => { v.fecha = e.target.value; error.textContent = ''; avisarSiYaHay(); } })),
    yaHay,
    h('div', { class: 'dos-columnas' }, campos),
    campo('Nota', h('input', { type: 'text', class: 'campo-input', maxlength: 80, autocomplete: 'off', placeholder: 'Medición 2', oninput: (e) => { v.nota = e.target.value; } })),
    error,
    h('button', { type: 'button', class: 'boton boton-principal', onclick: guardarMedicion }, 'Guardar medición')), 'Antropometría');
}

// ---------------------------------------------------------------------------
// Vista Ajustes
// ---------------------------------------------------------------------------

function vistaAjustes() {
  const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const archivo = h('input', { type: 'file', accept: '.json,application/json', class: 'oculto', onchange: importar });

  return h('div', { class: 'pantalla ajustes' },
    h('header', { class: 'cabecera' }, h('div', { class: 'cabecera-texto' }, h('h1', { class: 'titulo' }, 'Ajustes'))),
    h('p', { class: 'fila-sub' }, 'Las metas se cambian tocando cada métrica en Inicio o en Evolución.'),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Plan' },
      h('h2', { class: 'tarjeta-titulo' }, 'Plan'),
      datos.plan
        ? [
          h('p', { class: 'texto' }, [datos.plan.profesional, datos.plan.desde && `Plan del ${fechaConAnio(datos.plan.desde)}`].filter(Boolean).join('. ')),
          h('details', { class: 'tabla-detalle' }, h('summary', null, 'Cargar un plan nuevo'), h('div', { class: 'hoja-contenido formulario plegado' }, formularioLink('Cargar el plan'))),
        ]
        : [h('p', { class: 'texto' }, 'Pegá tu link personal para cargar el plan y las mediciones.'), formularioLink('Abrir el plan')]),
    tarjetaCompartir(),
    window.tema && h('section', { class: 'tarjeta', 'aria-label': 'Apariencia' },
      h('h2', { class: 'tarjeta-titulo' }, 'Apariencia'),
      segmentado([['auto', 'Automática'], ['claro', 'Clara'], ['oscuro', 'Oscura']], window.tema.elegido(), (v) => { window.tema.elegir(v); render(); }, 'Apariencia'),
      h('p', { class: 'fila-sub' }, 'La automática sigue el modo del teléfono.')),
    !instalada && h('section', { class: 'tarjeta', 'aria-label': 'Instalar' },
      h('h2', { class: 'tarjeta-titulo' }, 'Usala como app'),
      h('p', { class: 'texto' }, 'En el iPhone, abrila en Safari, tocá Compartir y después Agregar a inicio. En Android, Chrome la ofrece en su menú como Instalar app.'),
      h('p', { class: 'texto' }, 'Instalada abre sin barra del navegador, funciona sin conexión y Safari no borra sus datos por falta de uso.')),
    h('section', { class: 'tarjeta formulario', 'aria-label': 'Tus datos' },
      h('h2', { class: 'tarjeta-titulo' }, 'Tus datos'),
      h('p', { class: 'texto' }, 'Todo queda guardado solo en este teléfono. Nada viaja a un servidor. Bajate una copia de vez en cuando por si cambiás o perdés el teléfono.'),
      h('p', { class: 'fila-sub' }, `${datos.mediciones.length} ${datos.mediciones.length === 1 ? 'medición guardada' : 'mediciones guardadas'}.`),
      h('button', { type: 'button', class: 'boton boton-principal', onclick: exportar }, 'Bajar una copia'),
      h('button', { type: 'button', class: 'boton', onclick: () => archivo.click() }, 'Cargar una copia'),
      archivo,
      h('button', { type: 'button', class: 'boton boton-peligro', onclick: borrarTodo }, 'Borrar todo')));
}

function tarjetaCompartir() {
  if (!hayClave()) return null;
  if (hayPermiso()) {
    const e = estadoPublicacion();
    return h('section', { class: 'tarjeta formulario', 'aria-label': 'Compartir' },
      h('h2', { class: 'tarjeta-titulo' }, 'Compartir'),
      h('p', { class: 'texto' }, 'Este teléfono publica cifrado todo lo que cargás. Quien abra tu link lo ve a los pocos minutos, sin poder cambiarlo.'),
      e.error ? h('p', { class: 'error' }, e.error) : h('p', { class: 'fila-sub' }, e.publicado ? `Publicado el ${momentoCorto(e.publicado)}.` : 'Todavía no se publicó.'),
      h('button', {
        type: 'button',
        class: 'boton',
        onclick: async (ev) => {
          ev.currentTarget.disabled = true;
          const ok = await publicar();
          render();
          avisar(ok ? 'Publicado' : 'No se pudo publicar');
        },
      }, 'Publicar ahora'),
      h('button', {
        type: 'button',
        class: 'boton boton-peligro',
        onclick: () => {
          if (!window.confirm('Este teléfono deja de publicar. Lo ya publicado queda y los otros teléfonos lo siguen viendo. ¿Seguir?')) return;
          quitarPermiso();
          render();
          avisar('Este teléfono dejó de publicar');
        },
      }, 'Dejar de publicar desde acá'));
  }
  let texto = '';
  const error = h('p', { class: 'error', role: 'alert' });
  const boton = h('button', {
    type: 'button',
    class: 'boton boton-principal',
    onclick: async () => {
      error.textContent = '';
      boton.disabled = true;
      try {
        await activarPermiso(texto);
        render();
        avisar('Listo. Este teléfono publica lo que cargás');
      } catch (e) {
        error.textContent = e && e.paraMostrar ? e.message : 'No se pudo activar. Probá de nuevo.';
        boton.disabled = false;
      }
    },
  }, 'Activar');
  const pasos = h('ol', { class: 'pasos' },
    h('li', null, 'Abrí GitHub con este botón. El permiso ya viene armado.'),
    h('li', null, 'En Repository access elegí Only select repositories y marcá seguimiento-2027-datos.'),
    h('li', null, 'Tocá Generate token, copialo y pegalo acá.'));
  const formulario = [
    pasos,
    h('a', { class: 'boton', href: LINK_PERMISO, target: '_blank', rel: 'noopener noreferrer' }, 'Crear el permiso en GitHub'),
    campo('Permiso', h('input', {
      type: 'password', class: 'campo-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'github_pat_…',
      oninput: (ev) => { texto = ev.target.value; error.textContent = ''; },
    })),
    error,
    boton,
  ];
  return h('section', { class: 'tarjeta formulario', 'aria-label': 'Compartir' },
    h('h2', { class: 'tarjeta-titulo' }, 'Compartir'),
    esEspejo()
      ? [
        h('p', { class: 'texto' }, `Este teléfono muestra lo que se carga en el otro, sin poder cambiarlo. Último cambio el ${momentoCorto(datos.espejo.actualizado)}.`),
        h('details', { class: 'tabla-detalle' }, h('summary', null, 'Cargar desde este teléfono'), h('div', { class: 'hoja-contenido formulario plegado' }, formulario)),
      ]
      : [
        h('p', { class: 'texto' }, 'Para que tu nutricionista vea lo que cargás, este teléfono lo puede publicar cifrado. Ella lo ve abriendo tu link. Hace falta un permiso de GitHub, que se crea una vez.'),
        formulario,
      ]);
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
    const n = nuevos.mediciones.length;
    if (!window.confirm(`La copia tiene ${n} ${n === 1 ? 'medición' : 'mediciones'}. Reemplaza todo lo que hay en este teléfono. ¿Seguir?`)) return;
    datos = nuevos;
    guardar();
    render();
    avisar('Copia cargada');
  } catch {
    avisar('Ese archivo no es una copia de esta app.');
  }
}

function borrarTodo() {
  if (!window.confirm('Se borran las mediciones, las metas y el plan de este teléfono, y deja de publicar. Lo ya publicado queda en GitHub. No se puede deshacer. ¿Seguir?')) return;
  // El permiso se va primero, así guardar no publica los datos vacíos.
  quitarPermiso();
  datos = datosVacios();
  try {
    localStorage.removeItem(CLAVE_PLAN);
    localStorage.removeItem(CLAVE_RESPALDO);
  } catch { /* nada que borrar */ }
  guardar();
  render();
  avisar('Borraste todo');
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------

for (const span of document.querySelectorAll('[data-icono]')) span.append(icono(span.dataset.icono));
for (const b of document.querySelectorAll('.nav-boton')) {
  b.addEventListener('click', () => irA(b.dataset.tab));
}

let anchoPrevio = window.innerWidth;
window.addEventListener('resize', () => {
  if (Math.abs(window.innerWidth - anchoPrevio) < 2) return;
  anchoPrevio = window.innerWidth;
  if (estado.tab === 'evolucion') render();
});

// Si la app queda abierta de un día para otro, Inicio pasa al mes y a la fecha nuevos.
let diaAbierto = hoyClave();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (hoyClave() !== diaAbierto) {
    diaAbierto = hoyClave();
    render();
  }
  // El iPhone deja la app abierta en segundo plano por horas: al volver se buscan el plan, los datos y la versión nuevos.
  sincronizar();
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistration().then((r) => r && r.update()).catch(() => {});
});

window.addEventListener('storage', (e) => {
  if (e.key === CLAVE) {
    datos = cargar();
    render();
  }
});
window.addEventListener('hashchange', revisarLinkDelPlan);

window.addEventListener('online', sincronizar);

render();
if (location.hash.includes('plan=')) revisarLinkDelPlan();
else sincronizar();

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // Cuando llega una versión nueva de la app, se recarga una vez. La primera instalación no recarga.
  // Si hay una hoja abierta espera a que se cierre, para no perder lo que se estaba escribiendo.
  const habiaVersion = Boolean(navigator.serviceWorker.controller);
  let recargando = false;
  const recargar = () => {
    if (recargando) return;
    recargando = true;
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!habiaVersion || recargando) return;
    if (hoja.open) hoja.addEventListener('close', recargar, { once: true });
    else recargar();
  });
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
