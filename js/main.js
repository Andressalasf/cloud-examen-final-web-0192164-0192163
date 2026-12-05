// Pagina de inicio de CODECOMP: contenido dinamico de la version estatica.

const NAV_LINKS = [
  { label: 'Plataforma', id: 'plataforma' },
  { label: 'Herramientas', id: 'herramientas' },
  { label: 'Noticias', id: 'noticias' },
  { label: 'Preguntas', id: 'preguntas' },
];

const LENGUAJES = ['C#', 'Python 3', 'Java', 'C++', 'JavaScript'];

const HERO_STATS = [
  { label: 'envios hoy', value: '1.240' },
  { label: 'veredicto', value: 'AC 98%' },
  { label: 'runtime', value: '0.42s' },
  { label: 'lenguajes', value: String(LENGUAJES.length) },
];

// Cada texto trae su sitio, su tamano y su ritmo. sm: false lo esconde en pantallas angostas.
const HERO_TEXTS = [
  { t: '#include <bits/stdc++.h>', s: 'left:23%;top:8%;--nb-float:om-float-c;--nb-dur:10s;font-size:clamp(8px,0.85vw,14px);color:rgba(255,255,255,0.34)' },
  { t: 'O(n log n)', s: 'right:24%;top:9%;--nb-float:om-float-a;--nb-dur:9s;font-size:clamp(10px,1.1vw,18px);color:rgba(255,255,255,0.4)' },
  { t: 'while (true)', sm: false, s: 'left:17%;top:46%;--nb-float:om-float-b;--nb-dur:8.4s;font-size:clamp(9px,0.95vw,15px);color:rgba(255,255,255,0.3)' },
  { t: 'print(resultado)', sm: false, s: 'right:16%;top:53%;--nb-float:om-float-c;--nb-dur:9.2s;font-size:clamp(8px,0.8vw,13px);color:rgba(255,255,255,0.3)' },
  { t: '{ }', s: 'left:31%;bottom:6%;--nb-float:om-float-a;--nb-dur:8.6s;font-size:clamp(14px,1.8vw,30px);color:rgba(255,255,255,0.28)' },
  { t: 'return 0;', s: 'right:31%;bottom:5%;--nb-float:om-float-b;--nb-dur:7.8s;font-size:clamp(9px,0.9vw,15px);color:rgba(255,255,255,0.32)' },
  { t: '// TODO: optimizar', s: 'left:44%;top:3%;--nb-float:om-float-c;--nb-dur:9.8s;font-size:clamp(8px,0.78vw,13px);color:rgba(255,255,255,0.28);font-weight:400' },
  { t: 'sizeof(int)', sm: false, s: 'right:3.5%;top:58%;--nb-float:om-float-a;--nb-dur:10.4s;font-size:clamp(8px,0.8vw,13px);color:rgba(255,255,255,0.26)' },
  { t: 'Scanner sc = new', sm: false, s: 'left:3.5%;top:57%;--nb-float:om-float-b;--nb-dur:9.6s;font-size:clamp(8px,0.8vw,13px);color:rgba(255,255,255,0.26)' },
];

const NOTICIAS = [
  {
    fecha: '3 OCT 2026',
    etiqueta: 'Convocatoria',
    titulo: 'Abren las inscripciones de la XL Maratón Nacional',
    texto: 'La edición 2026 de la maratón ACIS/REDIS se corre el 3 de octubre, presencial y en seis sedes del país, con equipos de tres estudiantes y un coach. La inscripción temprana va hasta el 10 de septiembre y la regular del 11 al 18.',
    imagen: 'img/noticias/maraton-nacional-2026.jpg',
    alt: 'Afiche de la XL Maratón Nacional de Programación ACIS/REDIS 2026',
  },
  {
    fecha: 'AÑO 2026',
    etiqueta: 'Calendario',
    titulo: 'Once fechas para entrenar durante el año',
    texto: 'La Red de Programación Competitiva ya publicó su calendario: once contests repartidos entre febrero y noviembre, más la Regional ICPC LATAM del 7 de noviembre. Sirve para planear la práctica mes a mes en vez de llegar a improvisar.',
    imagen: 'img/noticias/calendario-rpc-2026.jpg',
    alt: 'Calendario de competencias 2026 de la Red de Programación Competitiva',
  },
  {
    fecha: 'OCT 2025',
    etiqueta: 'Resultados',
    titulo: 'Cuatro problemas resueltos en la Maratón Nacional',
    texto: 'Los equipos ALPACA y FUNDA_CODERS sumaron cuatro soluciones en la XXXIX Maratón ACIS/REDIS. ALPACA resolvió tres, quedó en el puesto 15 del país y se ganó el cupo a la Regional Latinoamericana.',
    imagen: 'img/noticias/equipos-maraton-2025.jpg',
    alt: 'Equipos de la maratón de programación celebrando con globos',
  },
];

const FAQS = [
  { q: '¿Qué es CODECOMP?', a: 'Una plataforma para practicar programación competitiva: eliges un ejercicio, escribes tu solución en el editor, la envías y recibes el veredicto al instante.' },
  { q: '¿Qué lenguajes puedo usar?', a: 'C#, Python 3, Java, C++ y JavaScript. Cada lenguaje trae una plantilla inicial lista para que empieces a escribir sin configurar nada.' },
  { q: '¿Cómo se evalúa mi código?', a: 'Tu solución se ejecuta contra los casos de prueba del ejercicio y se compara la salida esperada con la obtenida. Ves el resultado, el tiempo de ejecución y qué caso falló.' },
  { q: '¿Necesito experiencia previa?', a: 'No. Los ejercicios están organizados por categoría y dificultad, así que puedes arrancar por lo básico e ir subiendo de nivel a tu ritmo.' },
  { q: '¿Qué más hay además de los ejercicios?', a: 'Retos diarios, torneos, grupos de práctica, favoritos para guardar los ejercicios que quieras repetir y un historial con todos tus envíos.' },
  { q: '¿Tiene algún costo?', a: 'No. Crear tu cuenta y resolver ejercicios es gratis; solo necesitas registrarte para que tu progreso quede guardado.' },
];

// Crea un elemento con clase y texto opcionales.
function el(tag, className, text) {
  const nodo = document.createElement(tag);
  if (className) nodo.className = className;
  if (text !== undefined) nodo.textContent = text;
  return nodo;
}

// Baja hasta la seccion; de golpe si el sistema pide menos movimiento.
function irASeccion(id) {
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' });
}

function pintarEnlaces(contenedor, clase) {
  NAV_LINKS.forEach(({ label, id }) => {
    const boton = el('button', clase, label);
    boton.type = 'button';
    boton.addEventListener('click', () => irASeccion(id));
    contenedor.appendChild(boton);
  });
}

function pintarHero() {
  const deco = document.getElementById('hero-deco');
  HERO_TEXTS.forEach(({ t, s, sm = true }) => {
    const span = el('span', sm ? 'nb-hero-text' : 'nb-hero-text hide-sm', t);
    span.setAttribute('style', s);
    deco.appendChild(span);
  });

  const stats = document.getElementById('hero-stats');
  HERO_STATS.forEach(({ label, value }) => {
    const caja = el('div', 'nb-stat');
    caja.append(el('div', 'nb-stat-label', label), el('div', 'nb-stat-value', value));
    stats.appendChild(caja);
  });
}

function pintarLenguajes() {
  document.getElementById('lang-count').textContent = LENGUAJES.length;
  const lista = document.getElementById('lead-langs');
  LENGUAJES.forEach((nombre) => {
    const chip = el('span', 'nb-lead-lang', nombre);
    chip.setAttribute('translate', 'no');
    lista.appendChild(chip);
  });
}

function pintarNoticias() {
  const grid = document.getElementById('news-grid');
  NOTICIAS.forEach((n) => {
    const tarjeta = el('article', 'nb-card is-col nb-news');

    // Si la imagen no carga se oculta la franja entera, no el icono de roto.
    const franja = el('div', 'nb-news-img');
    const img = el('img');
    Object.assign(img, { src: n.imagen, alt: n.alt, width: 1000, height: 563, loading: 'lazy' });
    img.addEventListener('error', () => franja.remove());
    franja.appendChild(img);

    const cuerpo = el('div', 'nb-news-body');
    const meta = el('div', 'nb-news-meta');
    meta.append(el('span', 'nb-chip is-tag', n.etiqueta), el('span', 'nb-news-date', n.fecha));
    cuerpo.append(meta, el('h3', 'nb-card-title is-news', n.titulo), el('p', 'nb-card-text', n.texto));

    tarjeta.append(franja, cuerpo);
    grid.appendChild(tarjeta);
  });
}

function pintarPreguntas() {
  const lista = document.getElementById('faq-list');
  FAQS.forEach((faq, i) => {
    const item = el('div', 'nb-faq-item');

    const boton = el('button', 'nb-faq-q');
    boton.type = 'button';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', `faq-${i}`);
    const marca = el('span', 'nb-faq-mark', '+');
    marca.setAttribute('aria-hidden', 'true');
    boton.append(el('span', '', faq.q), marca);

    // inert: cerrada, la respuesta no se tabula ni se lee.
    const cuerpo = el('div', 'nb-faq-body');
    cuerpo.id = `faq-${i}`;
    cuerpo.inert = true;
    const envoltura = el('div');
    envoltura.appendChild(el('p', 'nb-faq-a', faq.a));
    cuerpo.appendChild(envoltura);

    item.append(boton, cuerpo);
    lista.appendChild(item);
  });

  // Solo una respuesta abierta a la vez.
  lista.addEventListener('click', (e) => {
    const boton = e.target.closest('.nb-faq-q');
    if (!boton) return;
    const abrir = boton.getAttribute('aria-expanded') !== 'true';
    lista.querySelectorAll('.nb-faq-q').forEach((b) => {
      const abierta = abrir && b === boton;
      b.setAttribute('aria-expanded', String(abierta));
      b.querySelector('.nb-faq-mark').textContent = abierta ? '−' : '+';
      const cuerpo = document.getElementById(b.getAttribute('aria-controls'));
      cuerpo.classList.toggle('is-open', abierta);
      cuerpo.inert = !abierta;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  pintarEnlaces(document.getElementById('nav-links'), 'nb-nav-link');
  pintarEnlaces(document.getElementById('foot-links'), 'nb-footer-link nb-footer-btn');
  pintarHero();
  pintarLenguajes();
  pintarNoticias();
  pintarPreguntas();
  document.getElementById('anio').textContent = new Date().getFullYear();
});
