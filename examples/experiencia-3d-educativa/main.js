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
  scene.background = crearFondo(THREE, getComputedStyle(document.documentElement).getPropertyValue('--color-fondo').trim());
  scene.add(crearEstrellas(THREE, tactil ? 1200 : 2600)); // ≤ 5 000 puntos en celular
  const camera = new THREE.PerspectiveCamera(40, stage.clientWidth / stage.clientHeight, 0.1, 200);

  // La luz sale del Sol (está dentro del modelo, ver construirModelo): el lado iluminado de cada
  // planeta mira al Sol, no a la cámara. Luz ambiente baja para que el lado de noche se intuya.
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  scene.add(camera);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 1.2;
  controls.maxDistance = 7;
  controls.rotateSpeed = tactil ? 0.7 : 1;

  const modelo = construirModelo(THREE, { segmentos: tactil ? 48 : 64, texturaAncho: tactil ? 512 : 1024 });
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
  // Se interpola en coordenadas esféricas alrededor del punto que mira: la cámara describe un
  // arco (no atraviesa el sistema en línea recta) y la distancia cambia en escala logarítmica,
  // así acercarse y alejarse se sienten igual de suaves.
  let anim = null;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const esferica = new THREE.Spherical();
  function moverCamara(destino, objetivo = new THREE.Vector3(), ms = 1400) {
    if (reduceMotion) { camera.position.copy(destino); controls.target.copy(objetivo); controls.update(); return; }
    const a = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const b = new THREE.Spherical().setFromVector3(destino.clone().sub(objetivo));
    const d = b.theta - a.theta;
    b.theta = a.theta + Math.atan2(Math.sin(d), Math.cos(d)); // por el lado corto
    anim = { a, b, tDesde: controls.target.clone(), tHasta: objetivo.clone(), t0: performance.now(), ms };
  }
  const vistaGeneral = () => moverCamara(VISTA.clone().multiplyScalar(distanciaBase(true)));

  escena = {
    reencuadrar,
    seleccionar(id) {
      const antes = seleccionId;
      seleccionId = id; pintarEstados();
      modelo.resaltar?.(id);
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

  // Entrada: la cámara llega desde lejos y de lado hasta la vista inicial (solo una vez).
  if (!reduceMotion) {
    const llegada = camera.position.clone();
    camera.position.copy(new THREE.Vector3().setFromSpherical(new THREE.Spherical(llegada.length() * 2.2, 1.25, -0.9)));
    moverCamara(llegada, new THREE.Vector3(), 2600);
  }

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
  let antes = 0;
  function frame(now) {
    if (!corriendo) return;
    const dt = Math.min(0.1, (now - (antes || now)) / 1000);
    antes = now;
    if (anim) {
      const k = Math.min(1, Math.max(0, (now - anim.t0) / anim.ms)), e = ease(k);
      controls.target.lerpVectors(anim.tDesde, anim.tHasta, e);
      esferica.set(
        Math.exp(THREE.MathUtils.lerp(Math.log(anim.a.radius), Math.log(anim.b.radius), e)),
        THREE.MathUtils.lerp(anim.a.phi, anim.b.phi, e),
        THREE.MathUtils.lerp(anim.a.theta, anim.b.theta, e));
      camera.position.setFromSpherical(esferica).add(controls.target);
      if (k === 1) anim = null;
    }
    if (!reduceMotion) modelo.animar?.(dt);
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
  const arrancar = () => { if (!corriendo && !document.hidden) { corriendo = true; antes = 0; requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) corriendo = false; else arrancar(); });
  controls.addEventListener('start', () => { anim = null; }); // el usuario manda sobre la animación
  arrancar();

  window.__experiencia = { escena }; // gancho de pruebas: verificar.cjs toca cada parte en 3D
  document.documentElement.classList.add('webgl-ok');
}

/** Construye el modelo: el Sol y los cuatro planetas interiores en sus órbitas (círculos).
 *  Escala: 1 UA = 3 unidades (distancias reales entre órbitas) y planetas con su tamaño real
 *  entre ellos (Tierra = 0.36), mucho más grandes que a la escala de las distancias; el Sol no
 *  está a escala (sería 109 veces la Tierra). La nota de escala lo dice en pantalla.
 *  Todo se dibuja con código (sin imágenes descargadas): texturas con ruido fractal, halo del
 *  Sol con un sprite, estelas que muestran hacia dónde avanza cada planeta. */
function construirModelo(THREE, { segmentos, texturaAncho = 1024 }) {
  const grupo = new THREE.Group();
  const clicables = [];
  const UA = 3;
  const TIERRA = 0.36;
  // Distancia media en UA y diámetro relativo a la Tierra (NASA Planetary Fact Sheet).
  const cuerpos = {
    mercurio: { ua: 0.387, d: 0.383, angulo0: 0.7, giro: 0.12 },
    venus: { ua: 0.723, d: 0.949, angulo0: 2.5, giro: -0.06 },   // Venus gira al revés
    tierra: { ua: 1.0, d: 1.0, angulo0: 4.1, giro: 0.35 },
    marte: { ua: 1.524, d: 0.532, angulo0: 5.5, giro: 0.33 },
  };

  // ---------- Texturas procedurales (semilla fija: la misma en todas las pantallas del aula) ----------
  // Son dibujos simplificados: no hay mapas reales ni geografía inventada (la Tierra: océano y nubes).
  const azar = (semilla) => () => { semilla |= 0; semilla = (semilla + 0x6d2b79f5) | 0; let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // Ruido de valor periódico en x (la textura da la vuelta a la esfera sin costura).
  function ruido(semilla) {
    const r = azar(semilla);
    const val = new Float32Array(256), perm = new Uint8Array(512);
    for (let i = 0; i < 256; i++) { val[i] = r(); perm[i] = i; }
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    for (let i = 0; i < 256; i++) perm[256 + i] = perm[i];
    const h = (x, y) => val[perm[perm[x & 255] + (y & 255)]];
    const n = (x, y, px) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const a = h(x0, yi), b = h(x1, yi), c = h(x0, yi + 1), d = h(x1, yi + 1);
      const ab = a + (b - a) * sx;
      return ab + (c + (d - c) * sx - ab) * sy;
    };
    // fbm(u, v, frecuencia, octavas): u, v en [0, 1); suma de octavas, resultado ≈ 0…1.
    return (u, v, f, oct = 5) => {
      let s = 0, amp = 0.5, norm = 0;
      for (let o = 0; o < oct; o++) { s += amp * n(u * f, v * f * 0.5, f); norm += amp; amp *= 0.5; f *= 2; }
      return s / norm;
    };
  }
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const W = texturaAncho, H = texturaAncho / 2;
  function textura(pixel, despues, { alfa = false } = {}) {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const img = g.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      const v = y / H;
      for (let x = 0; x < W; x++) {
        const p = pixel(x / W, v);
        const k = (y * W + x) * 4;
        img.data[k] = p[0]; img.data[k + 1] = p[1]; img.data[k + 2] = p[2]; img.data[k + 3] = alfa ? p[3] : 255;
      }
    }
    g.putImageData(img, 0, 0);
    despues?.(g);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  const casquete = (v, alto) => suave(alto, alto * 0.4, Math.min(v, 1 - v)); // 1 en los polos

  const dibujos = {
    sol: () => { const f = ruido(11), g = ruido(12);
      return textura((u, v) => {
        const grano = f(u, v, 96, 3), manchas = g(u, v, 10, 4);
        return mezcla([236, 104, 18], [255, 238, 170], Math.min(1, Math.max(0, 0.3 + (grano - 0.5) * 1.1 + manchas * 0.6)));
      }); },
    mercurio: () => { const f = ruido(21), r = azar(22);
      return textura((u, v) => mezcla([92, 88, 84], [196, 190, 182], f(u, v, 10, 6)), (g) => {
        for (let i = 0; i < 220; i++) { // cráteres: fondo oscuro y borde iluminado
          const x = r() * W, y = H * (0.08 + r() * 0.84), rad = (1.5 + Math.pow(r(), 3) * 18) * W / 1024;
          g.fillStyle = 'rgba(40,38,36,.35)'; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
          g.strokeStyle = 'rgba(225,220,212,.35)'; g.lineWidth = Math.max(1, rad * 0.25); g.beginPath(); g.arc(x - rad * 0.12, y - rad * 0.12, rad, Math.PI * 0.9, Math.PI * 1.9); g.stroke();
        }
      }); },
    venus: () => { const f = ruido(31), g = ruido(32);
      return textura((u, v) => {
        const giro = f(u, v, 6, 4);
        const banda = Math.sin((v + giro * 0.3) * 30) * 0.5 + 0.5;
        return mezcla([176, 132, 70], [248, 230, 186], 0.5 * banda + 0.5 * g(u + giro * 0.2, v, 16, 4));
      }); },
    tierra: () => { const f = ruido(41);
      return textura((u, v) => {
        const mar = mezcla([10, 40, 92], [36, 104, 172], f(u, v, 10, 5));
        return mezcla(mar, [236, 244, 250], casquete(v, 0.07));
      }); },
    nubes: () => { const f = ruido(43), g = ruido(44);
      return textura((u, v) => {
        const c = f(u + g(u, v, 4, 3) * 0.25, v, 8, 6);
        return [255, 255, 255, 235 * suave(0.5, 0.72, c)];
      }, null, { alfa: true }); },
    marte: () => { const f = ruido(51), g = ruido(52);
      return textura((u, v) => {
        let c = mezcla([138, 54, 28], [222, 128, 78], f(u, v, 12, 6));
        c = mezcla(c, [92, 40, 26], 0.55 * suave(0.55, 0.72, g(u, v, 5, 4)));
        return mezcla(c, [242, 234, 226], casquete(v, 0.05));
      }); },
  };

  // Degradado radial para halos y estrellas.
  function halo(paradas) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    paradas.forEach(([t, col]) => gr.addColorStop(t, col));
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const geo = (radio) => new THREE.SphereGeometry(radio, segmentos, Math.round(segmentos / 2));
  const piezas = {};
  const giran = [];

  // --- Sol: brilla por sí mismo (emissive) y es la fuente de luz del modelo ---
  const texSol = dibujos.sol();
  const sol = new THREE.Mesh(geo(0.6), new THREE.MeshStandardMaterial({ color: 0xffffff, map: texSol, emissive: 0xffffff, emissiveMap: texSol, emissiveIntensity: 1 }));
  sol.userData = { id: 'sol', colorBase: new THREE.Color(0xffffff) };
  grupo.add(sol); clicables.push(sol); piezas.sol = sol;
  giran.push([sol, 0.04]);
  grupo.add(new THREE.PointLight(0xfff4e0, 3.2, 0, 0)); // en el centro del Sol, sin caída: se ve en todo el sistema
  // Brillo suave: dos sprites aditivos (no reciben toques: no están en `clicables`).
  const brillo = (tam, paradas) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(paradas), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    s.scale.setScalar(tam); s.renderOrder = -1;
    grupo.add(s);
    return s;
  };
  const CORONA = 3.1;
  const corona = brillo(CORONA, [[0, 'rgba(255,240,200,1)'], [0.36, 'rgba(255,214,130,1)'], [0.5, 'rgba(255,160,60,.55)'], [0.72, 'rgba(255,120,30,.16)'], [1, 'rgba(255,100,20,0)']]);
  const resplandor = brillo(8, [[0, 'rgba(255,200,120,.55)'], [0.2, 'rgba(255,160,70,.22)'], [0.5, 'rgba(255,120,40,.06)'], [1, 'rgba(255,100,30,0)']]);

  // --- Órbitas (más visibles), estelas, planetas y zonas de toque ---
  const zonaMat = new THREE.MeshBasicMaterial({ visible: false });
  const ESTELA = 1.1; // radianes de órbita recorridos que muestra la estela
  Object.entries(cuerpos).forEach(([id, c], i) => {
    const r = c.ua * UA;
    const color = new THREE.Color(parte(id).color);
    const matOrbita = new THREE.MeshBasicMaterial({ color: 0x9db4d2, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false });
    const orbita = new THREE.Mesh(new THREE.RingGeometry(r - 0.016, r + 0.016, 256), matOrbita);
    orbita.rotation.x = -Math.PI / 2;
    grupo.add(orbita);
    c.orbita = orbita;

    // Estela: un arco detrás del planeta que se desvanece (muestra el sentido del giro).
    const geoEstela = new THREE.RingGeometry(r - 0.035, r + 0.035, 96, 1, -ESTELA, ESTELA);
    const pos = geoEstela.attributes.position;
    const colores = new Float32Array(pos.count * 4);
    for (let k = 0; k < pos.count; k++) {
      const t = (Math.atan2(pos.getY(k), pos.getX(k)) + ESTELA) / ESTELA; // 0 al final de la estela, 1 junto al planeta
      colores.set([color.r, color.g, color.b, 0.75 * Math.pow(Math.min(1, Math.max(0, t)), 1.6)], k * 4);
    }
    geoEstela.setAttribute('color', new THREE.BufferAttribute(colores, 4));
    const estela = new THREE.Mesh(geoEstela, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    estela.rotation.x = -Math.PI / 2;
    const guia = new THREE.Group(); // gira en y con el planeta: la estela siempre termina en él
    guia.add(estela);
    grupo.add(guia);
    c.guia = guia;

    const radio = TIERRA * c.d;
    const tex = dibujos[id]();
    const planeta = new THREE.Mesh(geo(radio), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0x000000, roughness: 0.85, metalness: 0 }));
    planeta.userData = { id, colorBase: new THREE.Color(0xffffff) }; // blanco: el color lo da la textura (y el resaltado, vía emissiveMap)
    planeta.rotation.z = 0.2;
    const cuerpo = new THREE.Group();
    cuerpo.add(planeta);
    giran.push([planeta, c.giro]);
    if (id === 'tierra') { // capa de nubes, un poco más grande y girando a otro ritmo
      const nubes = new THREE.Mesh(geo(radio * 1.025), new THREE.MeshStandardMaterial({ map: dibujos.nubes(), transparent: true, depthWrite: false, roughness: 1, emissive: 0x000000 }));
      nubes.userData = { id, colorBase: new THREE.Color(0xffffff) };
      cuerpo.add(nubes); clicables.push(nubes); giran.push([nubes, 0.45]);
    }
    // Zona de toque invisible y más grande: Mercurio mide pocos píxeles en un celular.
    const zona = new THREE.Mesh(new THREE.SphereGeometry(Math.max(radio * 1.8, 0.3), 16, 8), zonaMat);
    zona.userData = { id };
    cuerpo.add(zona);
    grupo.add(cuerpo);
    clicables.push(planeta, zona);
    piezas[id] = cuerpo;
    c.r = r; c.cuerpo = cuerpo; c.color = color;
  });

  // Posición de cada planeta tras `dias`: ángulo = inicial + 360° · días / periodo, en sentido
  // contrario a las agujas del reloj visto desde arriba (desde el norte), como en el sistema real.
  function ponerDias(dias) {
    Object.entries(cuerpos).forEach(([id, c]) => {
      const a = c.angulo0 + (2 * Math.PI * dias) / parte(id).periodo;
      c.cuerpo.position.set(c.r * Math.cos(a), 0, -c.r * Math.sin(a));
      c.guia.rotation.y = a;
    });
  }
  ponerDias(0);

  // Órbita del cuerpo elegido en su color: se ve su camino completo alrededor del Sol.
  function resaltar(id) {
    Object.entries(cuerpos).forEach(([k, c]) => {
      const m = c.orbita.material;
      if (k === id) { m.color.copy(c.color); m.opacity = 0.95; } else { m.color.set(0x9db4d2); m.opacity = id ? 0.22 : 0.42; }
    });
  }

  // Movimiento decorativo (no cambia posiciones): giro sobre su eje y latido suave del halo.
  let t = 0;
  function animar(dt) {
    t += dt;
    giran.forEach(([m, v]) => { m.rotation.y += v * dt; });
    corona.scale.setScalar(CORONA * (1 + 0.025 * Math.sin(t * 1.3)));
    resplandor.material.opacity = 0.9 + 0.1 * Math.sin(t * 0.7);
  }

  const centroDe = (id) => piezas[id].getWorldPosition(new THREE.Vector3());
  const R = cuerpos.marte.r + TIERRA * cuerpos.marte.d;
  const elev = THREE.MathUtils.degToRad(55);
  // Disco inclinado: semiancho R; semialto R·sen(elevación). "fondo" compensa la perspectiva del borde cercano.
  const medidas = () => ({ ancho: R * 1.04, alto: R * Math.sin(elev) * 1.15, fondo: R * 0.08 });
  const acercamiento = { sol: 0.5, mercurio: 0.22, venus: 0.3, tierra: 0.3, marte: 0.25 };
  return { grupo, clicables, radio: R, medidas, acercamiento, centroDe, ponerDias, resaltar, animar };
}

/** Fondo de estrellas (decorativo, semilla fija). Puntos fijos en una esfera lejana. */
function crearEstrellas(THREE, cantidad) {
  let s = 7;
  const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const punto = new THREE.CanvasTexture(c);
  const tonos = [[1, 1, 1], [0.78, 0.86, 1], [1, 0.9, 0.76], [0.9, 0.94, 1]];
  const capa = (n, tam, brillo) => {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = 55 + r() * 25, q = Math.sqrt(1 - u * u);
      pos.set([rad * q * Math.cos(th), rad * u, rad * q * Math.sin(th)], i * 3);
      const t = tonos[Math.floor(r() * tonos.length)], b = brillo * (0.45 + r() * 0.55);
      col.set([t[0] * b, t[1] * b, t[2] * b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({ size: tam, sizeAttenuation: false, map: punto, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  };
  const estrellas = new THREE.Group();
  estrellas.add(capa(Math.round(cantidad * 0.85), 2, 0.85), capa(Math.round(cantidad * 0.15), 3.6, 1));
  return estrellas;
}

/** Fondo del espacio: degradado radial (azul muy oscuro al centro, casi negro en los bordes). */
function crearFondo(THREE, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 230, 20, 256, 256, 380);
  gr.addColorStop(0, color); gr.addColorStop(1, '#03060c');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
initUI();
init3D();
