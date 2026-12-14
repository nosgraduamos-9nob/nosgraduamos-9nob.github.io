'use strict';

// ===== Lo único que hay que completar =====
const CONFIG = {
  // WhatsApp que recibe las confirmaciones: código del país y número sin el 0 inicial.
  // Ejemplo: 0981 123 456 → '595981123456'. Vacío = el botón avisa que todavía falta.
  whatsapp: '595994251997',
  evento: new Date('2026-12-17T20:00:00-03:00'), // hora de Paraguay (UTC−3)
};

const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// sessionStorage puede fallar en modo privado de algunos navegadores: entonces el sobre aparece siempre.
const recordar = {
  leer: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
  guardar: k => { try { sessionStorage.setItem(k, '1'); } catch { /* sin memoria, no pasa nada */ } },
};

// ---------- El sobre de entrada ----------
function sobre() {
  const capa = document.getElementById('sobre');
  const resto = document.getElementById('invitacion');
  // Sin la clase js (el seguro del <head> ya la quitó) o ya abierto en esta visita: sin sobre.
  if (!document.documentElement.classList.contains('js') || recordar.leer('sobreAbierto')) { capa.remove(); return false; }

  document.body.classList.add('bloqueado');
  resto.inert = true; // con el resto inerte, el botón del sobre es lo único que se alcanza con Tab
  const boton = document.getElementById('sobre-abrir');
  boton.addEventListener('click', () => {
    capa.classList.add('abierto');
    recordar.guardar('sobreAbierto');
    setTimeout(() => {
      capa.classList.add('oculto');
      document.body.classList.remove('bloqueado');
      resto.inert = false;
      document.querySelector('.titulo').focus({ preventScroll: true });
      confeti();
      setTimeout(() => capa.remove(), 1000);
    }, reducido ? 0 : 1600);
  }, { once: true });
  return true;
}

// ---------- Destellos dorados de la portada ----------
function destellos(canvas) {
  if (reducido) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, pedido = 0, activo = true;
  const puntos = [];
  const nuevo = (alAzar) => ({
    x: Math.random() * w,
    y: alAzar ? Math.random() * h : h + 8,
    r: Math.random() * 1.6 + .4,
    v: Math.random() * .35 + .12,
    f: Math.random() * Math.PI * 2,
  });
  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cuantos = Math.round(Math.min(80, w * h / 11000));
    while (puntos.length < cuantos) puntos.push(nuevo(true));
    puntos.length = cuantos;
  }
  function cuadro(t) {
    pedido = 0;
    if (!activo) return;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ecd8a0';
    for (const p of puntos) {
      p.y -= p.v;
      p.x += Math.sin(t / 2200 + p.f) * .18;
      if (p.y < -8) Object.assign(p, nuevo(false));
      ctx.globalAlpha = .25 + .75 * Math.abs(Math.sin(t / 900 + p.f));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    pedido = requestAnimationFrame(cuadro);
  }
  medir();
  addEventListener('resize', medir);
  // Sólo se anima mientras la portada está a la vista.
  new IntersectionObserver(([e]) => {
    activo = e.isIntersecting;
    if (activo && !pedido) pedido = requestAnimationFrame(cuadro);
  }).observe(canvas);
}

// ---------- Confeti al abrir el sobre ----------
function confeti() {
  if (reducido) return;
  const c = document.createElement('canvas');
  c.className = 'confeti';
  c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const ctx = c.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = innerWidth, h = innerHeight;
  c.width = w * dpr; c.height = h * dpr;
  ctx.scale(dpr, dpr);
  const colores = ['#f6e7b8', '#c9a35a', '#ffffff', '#e9d39b', '#8f6c2c'];
  const piezas = Array.from({ length: 130 }, (_, i) => ({
    x: w / 2 + (Math.random() - .5) * w * .35,
    y: h * .5,
    vx: (Math.random() - .5) * 11,
    vy: -Math.random() * 13 - 5,
    a: 5 + Math.random() * 6,
    l: 9 + Math.random() * 8,
    giro: Math.random() * 6,
    vg: (Math.random() - .5) * .35,
    color: colores[i % colores.length],
  }));
  const inicio = performance.now();
  (function cuadro(t) {
    ctx.clearRect(0, 0, w, h);
    for (const p of piezas) {
      p.vy = p.vy * .985 + .22;
      p.vx *= .985;
      p.x += p.vx; p.y += p.vy; p.giro += p.vg;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.a / 2, -p.l / 2, p.a, p.l * Math.abs(Math.cos(p.giro * 1.7)) + 1);
      ctx.restore();
    }
    if (t - inicio < 5000) requestAnimationFrame(cuadro); else c.remove();
  })(inicio);
}

// ---------- Cuenta regresiva ----------
function cuentaRegresiva() {
  const caja = document.getElementById('cuenta');
  const mensaje = document.getElementById('cuenta-mensaje');
  const celdas = ['dias', 'horas', 'minutos', 'segundos'].map(u => caja.querySelector(`[data-u="${u}"]`));
  (function tic() {
    const ms = CONFIG.evento - Date.now();
    if (ms <= 0) {
      caja.hidden = true;
      mensaje.hidden = false;
      mensaje.textContent = ms > -6 * 3600e3 ? '¡Llegó el gran día!' : '¡Gracias por acompañarnos!';
      return;
    }
    const s = Math.floor(ms / 1000);
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((v, i) => { celdas[i].textContent = String(v).padStart(2, '0'); });
    setTimeout(tic, 1000 - (Date.now() % 1000));
  })();
}

// ---------- Visor de fotos (foto grupal y galería) ----------
function visor() {
  const dlg = document.getElementById('visor');
  const img = dlg.querySelector('img');
  const pie = dlg.querySelector('figcaption');
  let lista = [], i = 0;

  function mostrar(n) {
    i = (n + lista.length) % lista.length;
    const foto = lista[i].querySelector('img');
    img.src = foto.currentSrc || foto.src;
    img.alt = foto.alt;
    pie.textContent = lista.length > 1 ? `${i + 1} de ${lista.length}` : '';
  }
  document.querySelectorAll('[data-visor]').forEach(boton => boton.addEventListener('click', () => {
    lista = [...document.querySelectorAll(`[data-visor="${boton.dataset.visor}"]`)];
    dlg.classList.toggle('uno', lista.length === 1);
    mostrar(lista.indexOf(boton));
    dlg.showModal();
  }));
  dlg.querySelector('.visor-cerrar').addEventListener('click', () => dlg.close());
  dlg.querySelector('.visor-ant').addEventListener('click', () => mostrar(i - 1));
  dlg.querySelector('.visor-sig').addEventListener('click', () => mostrar(i + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); // clic en el fondo
  dlg.addEventListener('keydown', e => {
    if (lista.length < 2) return;
    if (e.key === 'ArrowLeft') mostrar(i - 1);
    if (e.key === 'ArrowRight') mostrar(i + 1);
  });
  let x0 = null; // deslizar con el dedo
  dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => {
    const dx = x0 === null ? 0 : e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50 && lista.length > 1) mostrar(i + (dx < 0 ? 1 : -1));
  });
}

// ---------- Confirmar asistencia por WhatsApp ----------
function confirmar() {
  const form = document.getElementById('form-confirmar');
  const aviso = document.getElementById('aviso-confirmar');
  const cantidad = form.elements.cantidad;
  form.querySelectorAll('[data-paso]').forEach(b => b.addEventListener('click', () => {
    cantidad.value = Math.min(20, Math.max(1, (parseInt(cantidad.value, 10) || 1) + Number(b.dataset.paso)));
  }));
  // El navegador ya exige el nombre y la cantidad de 1 a 20 (required, min, max) antes de llegar acá.
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = form.elements.nombre.value.trim().replace(/\s+/g, ' ');
    if (!nombre) { aviso.textContent = 'Escribí tu nombre y apellido.'; form.elements.nombre.focus(); return; }
    if (!CONFIG.whatsapp) { aviso.textContent = 'Todavía falta cargar el número para confirmar. Probá de nuevo más tarde.'; return; }
    aviso.textContent = '';
    const n = parseInt(cantidad.value, 10);
    const texto = `¡Hola! Confirmo mi asistencia a la graduación del 9no B 🎓\n\n`
      + `Nombre: ${nombre}\nCantidad de personas: ${n}\n\n`
      + `Jueves 17/12 · 20:00 hs · Complejo José Meza`;
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
}

// ---------- Aparecer al bajar ----------
function revelar() {
  const io = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }), { threshold: .05, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.revelar').forEach(el => io.observe(el));
}

// En iPhone / iPad, «Agendar» baja el archivo de calendario en vez de abrir Google Calendar.
function agendar() {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!ios) return;
  const a = document.getElementById('agendar');
  a.href = 'graduacion.ics';
  a.removeAttribute('target');
}

sobre();
window.invitacionLista = true;
destellos(document.querySelector('.destellos'));
cuentaRegresiva();
visor();
confirmar();
revelar();
agendar();
