/* Plantilla base: experiencia 3D educativa (Three.js como módulo ES, sin build).
   Orden: 1) CONTENIDO  2) UI que no depende de 3D (lista, panel, quiz)  3) escena 3D.
   Si Three.js o WebGL fallan, 1 y 2 siguen funcionando (ver SKILL.md §5).

   PARA ADAPTAR A OTRO TEMA: cambia solo CONTENIDO y la función construirModelo().
   Cada objeto clicable lleva userData.id igual al id de su entrada en CONTENIDO.partes.
   Contrato de construirModelo (ver SKILL.md §1.1): devuelve
     { grupo, clicables, radio }                       obligatorio
     acercamiento: { id: factor }                       opcional (1 = vista completa)
     medidas(aspect) → { ancho, alto }                  opcional: modelos alargados (encuadre de caja)
     orientar(vista, aspect)                            opcional: gira el grupo según la vista/pantalla
     y lo que el tema necesite (p. ej. moverLuna) para que lo use la UI. */

// ============================================================================
// 1. CONTENIDO — todos los textos y datos en un solo lugar
// ============================================================================
// Datos de NASA (Planetary Fact Sheet y Sun Fact Sheet, NSSDCA) y USGS. Redondeados para
// 6.º de primaria ("about"). Formato de números: inglés de EE. UU. (en-US) en todo.
const FUENTE_PLANETAS = 'Source: NASA Planetary Fact Sheet (nssdc.gsfc.nasa.gov/planetary/factsheet).';
const CONTENIDO = {
  notaEscala: 'Not to scale: the Sun and planets are drawn much bigger so you can see them. Distances from the Sun and planet sizes are correct compared with each other. Positions are examples, not today’s sky.',
  fuente: FUENTE_PLANETAS,
  partes: [
    {
      id: 'sol',
      nombre: 'Sun',
      color: '#ffb547',
      periodo: null,
      resumen: 'A star: a huge ball of very hot gas that makes its own light and heat. Its gravity keeps the planets going around it.',
      datos: [['Width', 'about 1.4 million km (109 Earths side by side)'], ['Surface temperature', 'about 5,500 °C']],
      fuente: 'Source: NASA Sun Fact Sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html).',
    },
    {
      id: 'mercurio',
      nombre: 'Mercury',
      color: '#a39e98',
      periodo: 88.0,
      resumen: 'The smallest planet and the closest to the Sun. It is rocky and has almost no air, so its days are hot and its nights freezing.',
      datos: [['Distance from the Sun', 'about 58 million km'], ['One year', '88 Earth days'], ['Temperature', 'about 430 °C by day, −180 °C at night']],
      fuente: 'Source: NASA Planetary Fact Sheet; NASA Science, “Mercury Facts” (science.nasa.gov/mercury/facts).',
    },
    {
      id: 'venus',
      nombre: 'Venus',
      color: '#e3c78b',
      periodo: 224.7,
      resumen: 'A rocky planet under thick clouds. Its air is mostly carbon dioxide, which traps heat, so it is the hottest planet, hotter than Mercury.',
      datos: [['Distance from the Sun', 'about 108 million km'], ['One year', '225 Earth days'], ['Average temperature', 'about 464 °C']],
      fuente: 'Source: NASA Planetary Fact Sheet; NASA Science, “Venus Facts” (science.nasa.gov/venus/facts).',
    },
    {
      id: 'tierra',
      nombre: 'Earth',
      color: '#3f86c9',
      periodo: 365.2,
      resumen: 'Our rocky planet. It is the only planet known to have liquid water on its surface and living things.',
      datos: [['Distance from the Sun', 'about 150 million km'], ['One year', '365 days'], ['Covered by water', 'about 71% of the surface']],
      fuente: 'Source: NASA Planetary Fact Sheet; USGS Water Science School, “How Much Water is There on Earth?”.',
    },
    {
      id: 'marte',
      nombre: 'Mars',
      color: '#c8623a',
      periodo: 687.0,
      resumen: 'A cold, rocky planet. Its dust has iron oxide (rust), which makes it look red. It has two small moons.',
      datos: [['Distance from the Sun', 'about 228 million km'], ['One year', '687 Earth days'], ['Average temperature', 'about −65 °C']],
      fuente: 'Source: NASA Planetary Fact Sheet; NASA Science, “Mars Facts” (science.nasa.gov/mars/facts).',
    },
  ],
  quiz: [
    {
      tipo: 'tocar',
      pregunta: 'Tap the planet that is closest to the Sun.',
      correcta: 'mercurio',
      explicacion: 'Mercury is the first planet from the Sun, then Venus, Earth and Mars.',
    },
    {
      tipo: 'opcion',
      pregunta: 'Which planet is the hottest?',
      opciones: ['Mercury, because it is the closest to the Sun', 'Venus, because its thick air traps heat', 'Mars, because it is red'],
      correcta: 1,
      explicacion: 'Venus is farther than Mercury, but its thick carbon dioxide air traps the heat like a blanket.',
    },
    {
      tipo: 'ajustar',
      pregunta: 'Move the “Days passed” slider until Earth has gone around the Sun exactly once.',
      pista: 'Move the slider (watch Earth), then tap “Check”.',
      alEmpezar: () => ponerDias(0),
      comprobar: () => Math.abs(estado.dias - 365.2) <= 15,   // tolerancia generosa (primaria)
      alFallar: () => ponerDias(365),                            // muestra la respuesta
      explicacion: (bien) => `${bien ? '' : `You left it at day ${fmtEntero(estado.dias)}. `}One lap takes Earth about 365 days: one year. In that time Mercury goes around more than 4 times and Mars only about halfway.`,
    },
  ],
  textos: {
    instruccion: 'Tap the Sun or a planet. Drag to turn. Move time to compare their years.',
    instruccionSin3D: 'Choose the Sun or a planet with the buttons below.',
    quizTitulo: 'Check what you learned',
    pregunta: (n, total) => `Question ${n} of ${total}`,
    correcto: 'Correct.',
    incorrecto: 'Almost.',
    tocaPista: 'Tap the model or use the buttons below.',
    ajustarPista: 'Move the control, then tap “Check”.',
    comprobar: 'Check',
    tocaPistaSin3D: 'Choose your answer with the buttons below.',
    siguiente: 'Next',
    verResultado: 'See result',
    resultado: (b, t) => `You got ${b} of ${t} right.`,
    repetir: 'Try again',
    laRespuesta: (nombre) => `The answer was: ${nombre}.`,
    vueltas: (lista) => `Laps around the Sun: ${lista}`,
    diaTexto: (d) => `Day ${fmtEntero(d)}, about ${fmtDecimal(d / 365.2)} Earth years`,
  },
};

const LOCALE = 'en-US';
const fmtEntero = (n) => Math.round(n).toLocaleString(LOCALE);
const fmtDecimal = (n) => n.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const parte = (id) => CONTENIDO.partes.find((p) => p.id === id);

// ============================================================================
// 2. UI — funciona con o sin 3D
// ============================================================================
const estado = { seleccion: null, modo: 'explorar', quizIndex: 0, aciertos: 0, respondida: false, dias: 0 };
let escena = null; // se llena si el 3D arranca: { seleccionar(id), enfocar(id) }

const panel = $('#panel');
const quiz = $('#quiz');

function initUI() {
  $('#nota-escala').textContent = CONTENIDO.notaEscala;

  const lista = $('#chips-lista');
  CONTENIDO.partes.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.objeto = p.id;
    b.style.setProperty('--chip-color', p.color);
    b.setAttribute('aria-pressed', 'false');
    b.textContent = p.nombre;
    b.addEventListener('click', () => elegir(p.id, { desdeBoton: true }));
    lista.appendChild(b);
  });

  document.querySelectorAll('[data-cerrar]').forEach((b) => b.addEventListener('click', cerrarTodo));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarTodo(); });
  $('[data-quiz-abrir]').addEventListener('click', abrirQuiz);
  $('#quiz-siguiente').addEventListener('click', siguientePregunta);

  // Control de tiempo: un solo punto de cambio (ponerDias), lo usan el control y el quiz.
  $('#dias').addEventListener('input', (e) => {
    if (estado.modo === 'explorar' && !panel.hidden) cerrarTodo(); // en celular el panel taparía el efecto
    ponerDias(Number(e.target.value), { desdeControl: true });
  });
  ponerDias(0);

  // Reserva el alto real de la botonera para que los paneles nunca la tapen.
  const chips = $('#objetos');
  const medir = () => document.documentElement.style.setProperty('--chips-alto', `${chips.offsetHeight}px`);
  new ResizeObserver(medir).observe(chips);
  medir();
}

/** Punto único de cambio del tiempo: control, quiz y escena 3D. El texto de vueltas funciona sin 3D. */
function ponerDias(d, { desdeControl = false } = {}) {
  const t = CONTENIDO.textos;
  const control = $('#dias');
  estado.dias = Math.max(0, Math.min(Number(control.max), d));
  if (!desdeControl) control.value = String(estado.dias);
  control.setAttribute('aria-valuetext', t.diaTexto(estado.dias));
  $('#dias-valor').textContent = fmtEntero(estado.dias);
  $('#vueltas').textContent = t.vueltas(CONTENIDO.partes.filter((p) => p.periodo)
    .map((p) => `${p.nombre} ${fmtDecimal(estado.dias / p.periodo)}`).join(' · '));
  escena?.ponerDias(estado.dias);
}

/** Punto único de entrada al elegir una parte: desde el modelo 3D o desde un botón. */
function elegir(id, { desdeBoton = false } = {}) {
  if (estado.modo === 'quiz') {
    const q = CONTENIDO.quiz[estado.quizIndex];
    if (q && q.tipo === 'tocar' && !estado.respondida) responderTocar(id);
    return;
  }
  estado.seleccion = id;
  marcarChips(id);
  escena?.seleccionar(id);
  mostrarPanel(id, desdeBoton);
  escena?.enfocar(id); // después de abrir el panel: encuadra en el hueco que queda libre
}

function marcarChips(id) {
  document.querySelectorAll('[data-objeto]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.objeto === id)));
}

function mostrarPanel(id, moverFoco) {
  const p = parte(id);
  if (!p) return;
  quiz.hidden = true;
  $('#panel-titulo').textContent = p.nombre;
  $('#panel-resumen').textContent = p.resumen;
  const dl = $('#panel-datos');
  dl.replaceChildren(...p.datos.flatMap(([k, v]) => {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    return [dt, dd];
  }));
  $('#panel-fuente').textContent = p.fuente ?? CONTENIDO.fuente;
  panel.hidden = false;
  escena?.reencuadrar();
  if (moverFoco) $('#panel-titulo').focus({ preventScroll: true });
}

function cerrarTodo() {
  panel.hidden = true;
  quiz.hidden = true;
  estado.modo = 'explorar';
  document.body.dataset.modo = 'explorar';
  estado.seleccion = null;
  marcarChips(null);
  escena?.seleccionar(null);
  escena?.reencuadrar();
}

// ----- Quiz -----
function abrirQuiz() {
  panel.hidden = true;
  estado.modo = 'quiz';
  estado.quizIndex = 0;
  estado.aciertos = 0;
  marcarChips(null);
  escena?.seleccionar(null);
  pintarPregunta();
  quiz.hidden = false;
  escena?.reencuadrar();
  $('#quiz-titulo').focus({ preventScroll: true });
}

function pintarPregunta() {
  const t = CONTENIDO.textos;
  const q = CONTENIDO.quiz[estado.quizIndex];
  estado.respondida = false;
  document.body.dataset.modo = `quiz-${q.tipo}`; // el CSS reorganiza la pantalla en celular
  $('#quiz-progreso').textContent = t.pregunta(estado.quizIndex + 1, CONTENIDO.quiz.length);
  $('#quiz-titulo').textContent = q.pregunta;
  $('#quiz-feedback').replaceChildren();
  $('#quiz-siguiente').hidden = true;
  quiz.classList.toggle('modo-tocar', q.tipo === 'tocar');
  q.alEmpezar?.();
  const cont = $('#quiz-opciones');
  cont.replaceChildren();

  if (q.tipo === 'opcion') {
    q.opciones.forEach((texto, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opcion';
      b.dataset.opcion = String(i);
      b.textContent = texto;
      b.addEventListener('click', () => responderOpcion(i));
      cont.appendChild(b);
    });
  } else if (q.tipo === 'ajustar') {
    // Se responde moviendo un control o el modelo; q.comprobar() dice si quedó bien.
    const p = document.createElement('p');
    p.className = 'tocar-pista';
    p.textContent = q.pista ?? t.ajustarPista;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.dataset.comprobar = '';
    b.textContent = t.comprobar;
    b.addEventListener('click', () => {
      if (estado.respondida) return;
      b.disabled = true;
      const bien = q.comprobar();
      const texto = typeof q.explicacion === 'function' ? q.explicacion(bien) : q.explicacion; // antes de alFallar
      q.alFallar && !bien && q.alFallar();         // p. ej. mostrar la posición correcta
      cerrarPregunta(bien, texto);
    });
    cont.append(p, b);
  } else {
    const p = document.createElement('p');
    p.className = 'tocar-pista';
    p.textContent = escena ? t.tocaPista : t.tocaPistaSin3D;
    cont.appendChild(p);
  }
  if (!quiz.hidden) escena?.reencuadrar();
}

function responderOpcion(i) {
  if (estado.respondida) return;
  const q = CONTENIDO.quiz[estado.quizIndex];
  const bien = i === q.correcta;
  document.querySelectorAll('.opcion').forEach((b, j) => {
    b.disabled = true;
    if (j === q.correcta) { b.classList.add('es-correcta'); b.textContent = `✓ ${b.textContent}`; }
    else if (j === i) { b.classList.add('es-incorrecta'); b.textContent = `✗ ${b.textContent}`; }
  });
  cerrarPregunta(bien, q.explicacion);
}

function responderTocar(id) {
  const q = CONTENIDO.quiz[estado.quizIndex];
  const bien = id === q.correcta;
  marcarChips(q.correcta);
  escena?.seleccionar(q.correcta);
  const extra = bien ? '' : ` ${CONTENIDO.textos.laRespuesta(parte(q.correcta).nombre)}`;
  cerrarPregunta(bien, q.explicacion + extra);
}

function cerrarPregunta(bien, explicacion) {
  const t = CONTENIDO.textos;
  estado.respondida = true;
  if (bien) estado.aciertos++;
  const fb = $('#quiz-feedback');
  const s = document.createElement('span');
  s.className = bien ? 'ok' : 'no';
  s.textContent = `${bien ? '✓ ' + t.correcto : '✗ ' + t.incorrecto} `;
  fb.replaceChildren(s, document.createTextNode(explicacion));
  const sig = $('#quiz-siguiente');
  sig.textContent = estado.quizIndex === CONTENIDO.quiz.length - 1 ? t.verResultado : t.siguiente;
  sig.hidden = false;
  sig.focus({ preventScroll: true });
  sig.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); // dentro de la hoja
}

function siguientePregunta() {
  const t = CONTENIDO.textos;
  if (estado.quizIndex >= CONTENIDO.quiz.length) return abrirQuiz(); // botón "Repetir"
  marcarChips(null);
  escena?.seleccionar(null);
  if (estado.quizIndex < CONTENIDO.quiz.length - 1) {
    estado.quizIndex++;
    pintarPregunta();
    $('#quiz-titulo').focus({ preventScroll: true });
    return;
  }
  // Resultado final
  document.body.dataset.modo = 'quiz-fin';
  quiz.classList.remove('modo-tocar');
  $('#quiz-progreso').textContent = '';
  $('#quiz-titulo').textContent = t.quizTitulo;
  const r = document.createElement('p');
  r.className = 'resultado';
  r.dataset.quizResultado = '';
  r.textContent = t.resultado(estado.aciertos, CONTENIDO.quiz.length);
  $('#quiz-opciones').replaceChildren(r);
  $('#quiz-feedback').replaceChildren();
  const sig = $('#quiz-siguiente');
  sig.textContent = t.repetir;
  estado.quizIndex = CONTENIDO.quiz.length; // marca "terminado": el botón ahora reinicia
  sig.hidden = false;
  escena?.reencuadrar();
  $('#quiz-titulo').focus({ preventScroll: true });
}

function sin3D(motivo) {
  console.info('[3D desactivado]', motivo);
  document.documentElement.classList.add('no-3d');
  $('#fallback').hidden = false;
  $('#stage').hidden = true;
  $('#instruccion').textContent = CONTENIDO.textos.instruccionSin3D;
  $('#nota-escala').textContent = '';
  escena = null;
}

// ============================================================================
// 3. ESCENA 3D
// ============================================================================
async function init3D() {
  const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('CDN tardó demasiado')), ms));
  let THREE, OrbitControls;
  try {
    [THREE, { OrbitControls }] = await Promise.race([
      Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')]),
      timeout(12000),
    ]);
  } catch (err) { return sin3D(err); }

  const stage = $('#stage');
  const tactil = matchMedia('(pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, tactil ? 1.5 : 2);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: dpr < 2, powerPreference: 'high-performance' });
  } catch (err) { return sin3D(err); }
  renderer.setPixelRatio(dpr);
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); sin3D('contexto WebGL perdido'); });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--color-fondo').trim());
  const camera = new THREE.PerspectiveCamera(40, stage.clientWidth / stage.clientHeight, 0.1, 100);

  // La luz sale del Sol (está dentro del modelo, ver construirModelo): el lado iluminado de cada
  // planeta mira al Sol, no a la cámara. Luz ambiente baja para que el lado de noche se intuya.
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  scene.add(camera);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 1.2;
  controls.maxDistance = 7;
  controls.rotateSpeed = tactil ? 0.7 : 1;

  const modelo = construirModelo(THREE, { segmentos: tactil ? 48 : 64 });
  const { grupo, clicables, radio: radioModelo = 1, medidas, orientar, acercamiento = {}, centroDe } = modelo;
  scene.add(grupo);

  // --- Zona libre: el hueco que no tapan encabezado, botonera ni panel ---
  // El modelo se centra ahí con setViewOffset (no se mueve la cámara ni se pierde el giro).
  const zonaLibre = (conPanel) => {
    const W = stage.clientWidth, H = stage.clientHeight;
    let top = $('.topbar').getBoundingClientRect().bottom + 8;
    let bottom = $('#objetos').getBoundingClientRect().top - 8;
    let right = W;
    const hoja = conPanel && document.querySelector('.sheet:not([hidden])');
    if (hoja) {
      const r = hoja.getBoundingClientRect();
      if (r.left > W / 2) right = r.left - 8;   // panel lateral (escritorio)
      else bottom = Math.min(bottom, r.top - 8); // hoja inferior (celular)
    }
    if (bottom - top < H * 0.25) top = Math.max(0, bottom - H * 0.25); // nunca menos de 1/4 de alto
    return { W, H, cx: right / 2, cy: (top + bottom) / 2, w: right, h: bottom - top };
  };

  const distanciaBase = (conPanel = false) => {
    const z = zonaLibre(conPanel);
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    const tv = t * (z.h / z.H);                           // fov vertical efectivo de la zona libre
    const th = t * (z.W / z.H) * (z.w / z.W);             // fov horizontal efectivo
    if (medidas) {                                        // modelo alargado: encuadre de caja
      const m = medidas(z.W / z.H);                       // semiancho y semialto en pantalla
      return Math.max(m.ancho / th, m.alto / tv) * 1.08 + (m.fondo ?? 0);
    }
    const radio = radioModelo * 1.05;                     // modelo redondo: esfera envolvente + margen
    return radio / Math.sin(Math.atan(Math.min(tv, th)));
  };

  const desfase = { x: 0, y: 0, tx: 0, ty: 0 };
  function aplicarDesfase() {
    camera.setViewOffset(stage.clientWidth, stage.clientHeight, desfase.x, desfase.y, stage.clientWidth, stage.clientHeight);
  }
  function reencuadrar() {
    const z = zonaLibre(true);
    desfase.tx = -(z.cx - z.W / 2);
    desfase.ty = -(z.cy - z.H / 2);
    if (reduceMotion) { desfase.x = desfase.tx; desfase.y = desfase.ty; aplicarDesfase(); }
  }

  // Vista inicial: de frente y desde arriba (55°), para ver las órbitas y el orden de los planetas.
  const VISTA = new THREE.Vector3(0, Math.sin(THREE.MathUtils.degToRad(55)), Math.cos(THREE.MathUtils.degToRad(55)));
  orientar?.(VISTA, stage.clientWidth / stage.clientHeight);
  camera.position.copy(VISTA).multiplyScalar(distanciaBase());
  controls.maxDistance = Math.max(7, distanciaBase() * 1.6);
  reencuadrar();
  desfase.x = desfase.tx; desfase.y = desfase.ty; aplicarDesfase();

  // --- Selección y hover ---
  const raycaster = new THREE.Raycaster();
  const puntero = new THREE.Vector2();
  let hoverId = null;
  let seleccionId = null;
  let enfocado = false; // la cámara está acercada a un cuerpo

  function pintarEstados() {
    clicables.forEach((m) => {
      const id = m.userData.id;
      const base = m.userData.colorBase;
      const activo = id === seleccionId;
      const hover = id === hoverId;
      if (!m.material.emissive) return; // zonas de toque invisibles (MeshBasicMaterial)
      m.userData.emisivoBase ??= m.material.emissive.clone(); // respeta lo que ya brilla (estrellas, lámparas)
      m.material.emissive.copy(base).multiplyScalar(activo ? 0.4 : hover ? 0.2 : 0).add(m.userData.emisivoBase);
      // Oscurecer en vez de volver transparente: sin errores de orden de dibujo en capas anidadas.
      m.material.color.copy(base).multiplyScalar(seleccionId && !activo ? 0.45 : 1);
    });
  }

  function idBajo(clientX, clientY) {
    const r = renderer.domElement.getBoundingClientRect();
    puntero.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(puntero, camera);
    const hit = raycaster.intersectObjects(clicables, false)[0];
    return hit ? hit.object.userData.id : null;
  }

  // Tap vs. arrastre: solo es "clic" si el dedo/ratón casi no se movió.
  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down) return;
    const movio = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8;
    const lento = performance.now() - down.t > 600;
    down = null;
    if (movio || lento) return;
    const id = idBajo(e.clientX, e.clientY);
    if (id) elegir(id);
  });

  // Hover solo con ratón; se procesa una vez por frame.
  const tooltip = $('#tooltip');
  let ultimoMove = null;
  renderer.domElement.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') ultimoMove = e; });
  renderer.domElement.addEventListener('pointerleave', () => { ultimoMove = null; hoverId = null; tooltip.hidden = true; stage.classList.remove('is-hover'); pintarEstados(); });

  function procesarHover() {
    if (!ultimoMove) return;
    const e = ultimoMove; ultimoMove = null;
    const id = idBajo(e.clientX, e.clientY);
    if (id !== hoverId) { hoverId = id; pintarEstados(); }
    stage.classList.toggle('is-hover', !!id);
    tooltip.hidden = !id;
    if (id) {
      tooltip.textContent = parte(id).nombre;
      const r = stage.getBoundingClientRect();
      tooltip.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, calc(-100% - 14px))`;
    }
  }

  // --- Transición de cámara (sin librerías) ---
  let anim = null;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  // Mueve la cámara y el punto que mira (controls.target): acercarse a un planeta lo centra.
  function moverCamara(destino, objetivo = new THREE.Vector3(), ms = 900) {
    if (reduceMotion) { camera.position.copy(destino); controls.target.copy(objetivo); controls.update(); return; }
    anim = { desde: camera.position.clone(), hasta: destino.clone(), tDesde: controls.target.clone(), tHasta: objetivo.clone(), t0: performance.now(), ms };
  }
  const vistaGeneral = () => moverCamara(VISTA.clone().multiplyScalar(distanciaBase(true)));

  escena = {
    reencuadrar,
    seleccionar(id) {
      const antes = seleccionId;
      seleccionId = id; pintarEstados();
      if (!id && antes && enfocado) { enfocado = false; vistaGeneral(); } // al cerrar, vuelve a ver el sistema
    },
    ponerDias(d) { modelo.ponerDias(d); },
    /** Punto de pantalla donde un toque cae sobre la parte `id` (o null). Lo usa verificar.cjs. */
    dondeEsta(id) {
      const r = renderer.domElement.getBoundingClientRect();
      const v = new THREE.Vector3();
      const t = new THREE.Matrix4();
      for (const m of clicables) {
        if (m.userData.id !== id || !m.visible) continue;
        const pts = [];
        if (m.isInstancedMesh) {
          for (let i = 0; i < Math.min(m.count, 30); i++) { m.getMatrixAt(i, t); pts.push(new THREE.Vector3().setFromMatrixPosition(t).applyMatrix4(m.matrixWorld)); }
        } else {
          // Centro + algunos vértices: en formas huecas (anillos, tubos) el centro está vacío.
          m.geometry.computeBoundingSphere();
          pts.push(m.localToWorld(m.geometry.boundingSphere.center.clone()));
          const pos = m.geometry.attributes.position;
          for (let i = 0; i < pos.count; i += Math.max(1, Math.floor(pos.count / 24))) pts.push(m.localToWorld(new THREE.Vector3().fromBufferAttribute(pos, i)));
        }
        for (const p of pts) {
          v.copy(p).project(camera);
          const x = r.left + (v.x + 1) / 2 * r.width, y = r.top + (1 - v.y) / 2 * r.height;
          // Solo puntos firmes: el punto y sus vecinos a ±3 px caen en la misma parte (no en un borde).
          const firme = [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]].every(([dx, dy]) => idBajo(x + dx, y + dy) === id);
          if (v.z < 1 && x > r.left + 3 && x < r.right - 3 && y > r.top + 3 && y < r.bottom - 3 && firme) return { x, y };
        }
      }
      return null;
    },
    enfocar(id) {
      // Centra el cuerpo elegido y se acerca (más a los pequeños), con la misma inclinación.
      const centro = centroDe(id);
      enfocado = true;
      moverCamara(VISTA.clone().multiplyScalar(distanciaBase(true) * (acercamiento[id] ?? 1)).add(centro), centro);
    },
  };
  pintarEstados();
  escena.ponerDias(estado.dias);

  // --- Tamaño ---
  function ajustar() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    renderer.setSize(w, h);
    orientar?.(VISTA, w / h);
    reencuadrar();
    desfase.x = desfase.tx; desfase.y = desfase.ty;
    aplicarDesfase(); // también actualiza la proyección
  }
  new ResizeObserver(ajustar).observe(stage);

  // --- Bucle: se detiene con la pestaña oculta ---
  let corriendo = false;
  function frame(now) {
    if (!corriendo) return;
    if (anim) {
      const k = Math.min(1, (now - anim.t0) / anim.ms);
      camera.position.lerpVectors(anim.desde, anim.hasta, ease(k));
      controls.target.lerpVectors(anim.tDesde, anim.tHasta, ease(k));
      if (k === 1) anim = null;
    }
    if (Math.abs(desfase.tx - desfase.x) > 0.5 || Math.abs(desfase.ty - desfase.y) > 0.5) {
      desfase.x += (desfase.tx - desfase.x) * 0.15;
      desfase.y += (desfase.ty - desfase.y) * 0.15;
      aplicarDesfase();
    }
    procesarHover();
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  const arrancar = () => { if (!corriendo && !document.hidden) { corriendo = true; requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) corriendo = false; else arrancar(); });
  controls.addEventListener('start', () => { anim = null; }); // el usuario manda sobre la animación
  arrancar();

  window.__experiencia = { escena }; // gancho de pruebas: verificar.cjs toca cada parte en 3D
  document.documentElement.classList.add('webgl-ok');
}

/** Construye el modelo: el Sol y los cuatro planetas interiores en sus órbitas (círculos).
 *  Escala: 1 UA = 3 unidades (distancias reales entre órbitas) y planetas con su tamaño real
 *  entre ellos (Tierra = 0.36), mucho más grandes que a la escala de las distancias; el Sol no
 *  está a escala (sería 109 veces la Tierra). La nota de escala lo dice en pantalla. */
function construirModelo(THREE, { segmentos }) {
  const grupo = new THREE.Group();
  const clicables = [];
  const UA = 3;
  const TIERRA = 0.36;
  // Distancia media en UA y diámetro relativo a la Tierra (NASA Planetary Fact Sheet).
  const cuerpos = {
    mercurio: { ua: 0.387, d: 0.383, angulo0: 0.7 },
    venus: { ua: 0.723, d: 0.949, angulo0: 2.5 },
    tierra: { ua: 1.0, d: 1.0, angulo0: 4.1 },
    marte: { ua: 1.524, d: 0.532, angulo0: 5.5 },
  };

  // Aleatoriedad con semilla fija: la misma textura en todas las pantallas del aula.
  const azar = (semilla) => () => { semilla |= 0; semilla = (semilla + 0x6d2b79f5) | 0; let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // Texturas procedurales (sin imágenes ni mapas reales: son dibujos simplificados).
  function textura(dibujar, semilla) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    dibujar(c.getContext('2d'), c.width, c.height, azar(semilla));
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const manchas = (g, W, H, r, n, colores, tam, alfa) => {
    for (let i = 0; i < n; i++) {
      g.globalAlpha = alfa * (0.4 + r() * 0.6);
      g.fillStyle = colores[Math.floor(r() * colores.length)];
      g.beginPath(); g.ellipse(r() * W, r() * H, tam * (0.3 + r()), tam * (0.2 + r() * 0.6), 0, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
  };
  const casquetes = (g, W, H, color, alto) => { g.fillStyle = color; g.fillRect(0, 0, W, alto); g.fillRect(0, H - alto, W, alto); };
  const dibujos = {
    sol: (g, W, H, r) => { g.fillStyle = '#ffb02e'; g.fillRect(0, 0, W, H); manchas(g, W, H, r, 900, ['#ffd36b', '#ff9a1f', '#fff0b0'], 10, 0.5); },
    mercurio: (g, W, H, r) => {
      g.fillStyle = '#9c968f'; g.fillRect(0, 0, W, H);
      manchas(g, W, H, r, 260, ['#7f7a74', '#b3aea7'], 14, 0.6);
      for (let i = 0; i < 140; i++) { // cráteres
        const x = r() * W, y = r() * H, rad = 2 + r() * 9;
        g.strokeStyle = 'rgba(70,66,62,.55)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.stroke();
      }
    },
    venus: (g, W, H, r) => {
      g.fillStyle = '#e2c88f'; g.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 6) { g.globalAlpha = 0.25 + r() * 0.3; g.fillStyle = r() > 0.5 ? '#f3e2b8' : '#c9a865'; g.fillRect(0, y, W, 4 + r() * 6); }
      g.globalAlpha = 1; manchas(g, W, H, r, 200, ['#f6e9c8', '#d1b273'], 30, 0.25);
    },
    tierra: (g, W, H, r) => { // océano y nubes: sin continentes inventados
      g.fillStyle = '#2b6cb0'; g.fillRect(0, 0, W, H);
      manchas(g, W, H, r, 160, ['#2f7ac4', '#235a96'], 40, 0.5);
      manchas(g, W, H, r, 220, ['#ffffff', '#e8f1fb'], 18, 0.55);
      casquetes(g, W, H, '#f4f8fc', 16);
    },
    marte: (g, W, H, r) => {
      g.fillStyle = '#c1562e'; g.fillRect(0, 0, W, H);
      manchas(g, W, H, r, 260, ['#8f3a1f', '#d8794a', '#a8472a'], 24, 0.5);
      casquetes(g, W, H, '#f2e9e2', 8);
    },
  };

  const geo = (radio) => new THREE.SphereGeometry(radio, segmentos, Math.round(segmentos / 2));
  const piezas = {};

  // --- Sol: brilla por sí mismo (emissive) y es la fuente de luz del modelo ---
  const texSol = textura(dibujos.sol, 11);
  const sol = new THREE.Mesh(geo(0.6), new THREE.MeshStandardMaterial({ color: 0xffffff, map: texSol, emissive: 0xffffff, emissiveMap: texSol, emissiveIntensity: 0.9 }));
  sol.userData = { id: 'sol', colorBase: new THREE.Color(0xffffff) };
  grupo.add(sol); clicables.push(sol); piezas.sol = sol;
  grupo.add(new THREE.PointLight(0xffffff, 3, 0, 0)); // en el centro del Sol, sin caída: se ve en todo el sistema

  // --- Planetas, órbitas y zonas de toque ---
  const matOrbita = new THREE.MeshBasicMaterial({ color: 0x9fb3cc, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
  const zonaMat = new THREE.MeshBasicMaterial({ visible: false });
  Object.entries(cuerpos).forEach(([id, c], i) => {
    const r = c.ua * UA;
    const orbita = new THREE.Mesh(new THREE.RingGeometry(r - 0.012, r + 0.012, 160), matOrbita);
    orbita.rotation.x = -Math.PI / 2;
    grupo.add(orbita);

    const radio = TIERRA * c.d;
    const tex = textura(dibujos[id], 101 + i * 17);
    const planeta = new THREE.Mesh(geo(radio), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0x000000, roughness: 0.9, metalness: 0 }));
    planeta.userData = { id, colorBase: new THREE.Color(0xffffff) }; // blanco: el color lo da la textura (y el resaltado, vía emissiveMap)
    // Zona de toque invisible y más grande: Mercurio mide pocos píxeles en un celular.
    const zona = new THREE.Mesh(new THREE.SphereGeometry(Math.max(radio * 1.8, 0.3), 16, 8), zonaMat);
    zona.userData = { id };
    const cuerpo = new THREE.Group();
    cuerpo.add(planeta, zona);
    grupo.add(cuerpo);
    clicables.push(planeta, zona);
    piezas[id] = cuerpo;
    c.r = r; c.cuerpo = cuerpo;
  });

  // Posición de cada planeta tras `dias`: ángulo = inicial + 360° · días / periodo, en sentido
  // contrario a las agujas del reloj visto desde arriba (desde el norte), como en el sistema real.
  function ponerDias(dias) {
    Object.entries(cuerpos).forEach(([id, c]) => {
      const a = c.angulo0 + (2 * Math.PI * dias) / parte(id).periodo;
      c.cuerpo.position.set(c.r * Math.cos(a), 0, -c.r * Math.sin(a));
    });
  }
  ponerDias(0);

  const centroDe = (id) => piezas[id].getWorldPosition(new THREE.Vector3());
  const R = cuerpos.marte.r + TIERRA * cuerpos.marte.d;
  const elev = THREE.MathUtils.degToRad(55);
  // Disco inclinado: semiancho R; semialto R·sen(elevación). "fondo" compensa la perspectiva del borde cercano.
  const medidas = () => ({ ancho: R * 1.04, alto: R * Math.sin(elev) * 1.15, fondo: R * 0.08 });
  const acercamiento = { sol: 0.5, mercurio: 0.22, venus: 0.3, tierra: 0.3, marte: 0.25 };
  return { grupo, clicables, radio: R, medidas, acercamiento, centroDe, ponerDias };
}

// ============================================================================
initUI();
init3D();
