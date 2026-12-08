/* =========================================================================
   Landing de startup — main.js (base técnica: no depende del diseño elegido)
   1. Configuración (enlaces)        5. Fondo WebGL
   2. Lo funcional (sin librerías)   6. Cursor y aviso de scroll
   3. Idioma                         7. Animaciones (GSAP + ScrollTrigger + Lenis)
   4. Red de partículas (tracción)
   Lo funcional corre SIEMPRE; las animaciones solo si cargaron las librerías.
   ========================================================================= */
(() => {
  'use strict';

  // --- 1. CONFIGURACIÓN ---------------------------------------------------
  // Un solo lugar para todos los destinos. null = el botón sale deshabilitado con
  // "(próximamente)". Nunca dejes un href="#" vivo (SKILL.md §5.11).
  const DESCARGAS = {
    android: null,        // 'app/producto-v0.1.0.apk'
    web: null,            // 'https://app.example.com'
    windows: null,        // 'app/producto-desktop.zip'
    contacto: null,       // 'mailto:hola@example.com?subject=Alianza%20B2B'
    investigacion: null,  // 'https://github.com/usuario/caso-de-estudio'
    repo: null,           // 'https://github.com/usuario/app'
    deck: null            // 'docs/pitch-deck.pdf'
  };
  const DESCARGA_NOMBRE = { android: 'producto.apk', windows: 'producto-desktop.zip' };

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = root.classList.contains('reduced');
  const finePointer = matchMedia('(pointer: fine)').matches;

  // Videos (hero y frases fijadas). Llevan autoplay en el HTML para que se vean aun sin
  // JS; aquí solo: con movimiento reducido se detienen y queda el poster, y fuera de pantalla
  // se pausan para no gastar batería decodificando algo que nadie ve.
  $$('[data-bgvideo]').forEach((v) => {
    if (reduced) { v.autoplay = false; v.pause(); v.preload = 'none'; return; }
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { rootMargin: '25% 0px' }).observe(v.closest('section') || v);
  });
  let lang = root.dataset.lang || root.lang || 'es';
  let lenis = null;
  let suppressST = false; // ver §7: saltos del menú

  // --- 2. LO FUNCIONAL ----------------------------------------------------
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  const applyLinks = () => {
    $$('[data-link]').forEach((el) => {
      const url = DESCARGAS[el.dataset.link];
      el.querySelector('.soon')?.remove();
      if (url) {
        el.href = url;
        el.removeAttribute('aria-disabled');
        el.removeAttribute('tabindex');
        if (DESCARGA_NOMBRE[el.dataset.link]) el.setAttribute('download', DESCARGA_NOMBRE[el.dataset.link]);
        if (/^https?:/.test(url)) { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
      } else {
        el.removeAttribute('href');
        el.setAttribute('aria-disabled', 'true');
        el.setAttribute('role', 'link');
        const s = document.createElement('span');
        s.className = 'soon';
        s.textContent = lang === 'en' ? '(coming soon)' : '(próximamente)';
        el.appendChild(s);
      }
    });
  };

  // Menú móvil
  const burger = $('[data-burger]');
  const menu = $('#menu-movil');
  const setMenu = (open) => {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };
  burger?.addEventListener('click', () => setMenu(menu.hidden));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); burger.focus(); }
  });

  // Diálogos de descarga (<dialog> nativo)
  $$('[data-open]').forEach((btn) => btn.addEventListener('click', () => {
    const dlg = document.getElementById(btn.dataset.open);
    if (dlg && !dlg.open) { dlg.showModal(); lenis?.stop(); }
  }));
  $$('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => lenis?.start());
  });

  // Nav: vidrio al bajar
  const nav = $('[data-nav]');
  const onScrollNav = () => nav?.classList.toggle('nav--floating', scrollY > 50);
  addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  // --- 3. IDIOMA ----------------------------------------------------------
  // Cada texto traducible lleva data-es y data-en. <title> y <meta> también.
  const textNodes = () => $$('[data-es][data-en]').filter((el) => !el.hasAttribute('data-statement-text'));
  const setTexts = (l) => {
    textNodes().forEach((el) => {
      const v = el.getAttribute(`data-${l}`);
      if (el.tagName === 'META') el.setAttribute('content', v);
      else if (el.tagName === 'TITLE') document.title = v;
      else el.innerHTML = v;
    });
    $$('[data-lang-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.langBtn === l)));
    root.lang = l;
    root.dataset.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) { /* modo privado */ }
  };
  const statementEl = $('[data-statement-text]');
  const setStatementText = (l) => {
    if (!statementEl) return;
    const v = statementEl.getAttribute(`data-${l}`);
    statementEl.textContent = v;
    statementEl.setAttribute('aria-label', v);
  };

  let switching = false;
  let onLangChanged = () => {}; // §7 la reemplaza para reconstruir manifiesto y espiral
  const switchLang = (l) => {
    if (l === lang || switching) return;
    const finish = () => {
      setTexts(l); setStatementText(l); lang = l; applyLinks(); onLangChanged();
    };
    if (!window.gsap || reduced) { finish(); return; }
    switching = true;
    // Barrido solo de lo que se ve (decenas de elementos fuera de pantalla no lo necesitan)
    const visible = textNodes().filter((el) => {
      if (el.tagName === 'META' || el.tagName === 'TITLE') return false;
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.width > 0;
    });
    gsap.to(visible, {
      clipPath: 'inset(0% 0% 0% 100%)', duration: .4, ease: 'sine.inOut', stagger: .01,
      onComplete: () => {
        finish();
        gsap.fromTo(visible, { clipPath: 'inset(0% 100% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: .5, ease: 'sine.inOut', stagger: .01,
          onComplete: () => { gsap.set(visible, { clearProps: 'clipPath' }); switching = false; }
        });
      }
    });
  };
  $$('[data-lang-btn]').forEach((b) => b.addEventListener('click', () => switchLang(b.dataset.langBtn)));
  if (lang !== 'es') { setTexts(lang); setStatementText(lang); } else setStatementText('es');
  applyLinks();

  // --- 4. RED DE PARTÍCULAS (tracción) -------------------------------------
  // Canvas 2D (sin Three.js): 4 cúmulos en espiral de girasol, uno por contador,
  // líneas entre vecinos cercanos, paralaje con el mouse. Solo dibuja en pantalla.
  const initParticles = () => {
    const canvas = $('[data-particles]');
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    const color = getComputedStyle(root).getPropertyValue('--accent').trim() || '#FFD3E6';
    const fg = (getComputedStyle(root).getPropertyValue('--fg').trim() || '255 255 255').split(/[\s,]+/).join(',');
    const PER = innerWidth < 640 ? 16 : 26;
    const pts = [];
    let W = 0, H = 0, mx = 0, my = 0, cx = 0, cy = 0, raf = null, t = 0;
    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts.length = 0;
      const cols = W < 640 ? [.5, .5, .5, .5] : [.14, .38, .62, .86];
      const rows = W < 640 ? [.2, .4, .6, .8] : [.55, .5, .55, .5];
      const R = Math.min(W, H) * (W < 640 ? .12 : .16);
      for (let c = 0; c < 4; c++) for (let i = 0; i < PER; i++) {
        const r = R * Math.sqrt(i / PER), a = i * 2.399963;
        const bx = W * cols[c] + r * Math.cos(a), by = H * rows[c] + r * Math.sin(a);
        pts.push({ bx, by, x: bx, y: by, ph: Math.random() * 6.28, z: Math.random() });
      }
    };
    const draw = () => {
      t += 1;
      cx += (mx - cx) * .04; cy += (my - cy) * .04;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x = p.bx + Math.sin(t * .01 + p.ph) * 6 + cx * (10 + p.z * 14);
        p.y = p.by + Math.cos(t * .012 + p.ph) * 6 + cy * (8 + p.z * 10);
      }
      const max = Math.min(W, H) * .09, max2 = max * max;
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
        if (d < max2) {
          ctx.strokeStyle = `rgba(${fg},${(1 - d / max2) * .45})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
      ctx.fillStyle = color;
      for (const p of pts) { ctx.globalAlpha = .55 + p.z * .4; ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 + p.z * 1.6, 0, 6.283); ctx.fill(); }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    const start = () => { if (raf === null && !document.hidden) draw(); };
    const stop = () => { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } };
    build();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
    });
    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));
  };

  // --- 5. FONDO WEBGL -----------------------------------------------------
  // Un quad a pantalla completa con dos capas de ruido simplex que mezclan --bg-1,
  // --bg-2 y --bg-3 (los 3 tonos de fondo de la dirección de arte). WebGL puro (sin Three.js). Se dibuja a media resolución:
  // el ruido es suave y no se nota, y cuesta 1/4.
  const initBackground = () => {
    const canvas = $('[data-bg-canvas]');
    if (!canvas || reduced) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return;
    const css = getComputedStyle(root);
    // Acepta cualquier color CSS (hex, rgb(), hsl(), oklch()…): el canvas 2D lo normaliza a #rrggbb.
    const norm = document.createElement('canvas').getContext('2d');
    const rgb = (v) => { norm.fillStyle = '#000'; norm.fillStyle = css.getPropertyValue(v).trim() || '#000'; const h = norm.fillStyle.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `precision mediump float;
      uniform float t;uniform float s;uniform vec2 r;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
      vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec2 m289(vec2 x){return x-floor(x*(1./289.))*289.;}
      vec3 perm(vec3 x){return m289(((x*34.)+1.)*x);}
      float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
        vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
        vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=m289(i);
        vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
        vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
        vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
        m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
        vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
      void main(){vec2 st=gl_FragCoord.xy/r;st.x*=r.x/r.y;vec2 q=st*1.2;
        float n=sn(q+t*.1+s*.8);float n2=sn(q+t*.2+vec2(10.)-s*.3);
        vec3 col=mix(c1,c2,n*.5+.5);col=mix(col,c3,n2*.4);gl_FragColor=vec4(col,1.);}`;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    gl.uniform3fv(u('c1'), rgb('--bg-1')); gl.uniform3fv(u('c2'), rgb('--bg-2')); gl.uniform3fv(u('c3'), rgb('--bg-3'));
    const SCALE = .5;
    let scrollMax = 1, cur = 0, raf = null;
    const size = () => {
      canvas.width = Math.round(innerWidth * SCALE); canvas.height = Math.round(innerHeight * SCALE);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('r'), canvas.width, canvas.height);
      scrollMax = Math.max(document.documentElement.scrollHeight - innerHeight, 1); // cacheado: nunca en cada frame
    };
    const frame = (ms) => {
      cur += (scrollY / scrollMax - cur) * .05;
      gl.uniform1f(u('t'), ms * .001); gl.uniform1f(u('s'), cur);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    size();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });
    window.ScrollTrigger?.addEventListener('refresh', size);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; } else if (raf === null) raf = requestAnimationFrame(frame);
    });
    raf = requestAnimationFrame(frame);
    canvas.classList.add('is-on');
  };

  // --- 6. CURSOR Y AVISO DE SCROLL ----------------------------------------
  const initCursor = () => {
    if (!finePointer || reduced) return;
    const dot = $('.cursor-dot'), ring = $('.cursor-ring');
    if (!dot || !ring) return;
    root.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    const tick = () => {
      // Una escritura por frame. El punto va 1:1; el anillo con lerp 0.45.
      rx += (x - rx) * .45; ry += (y - ry) * .45;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(tick);
    };
    tick();
    document.addEventListener('mouseover', (e) => {
      root.classList.toggle('cursor-hover', !!e.target.closest('a, button, .glass.card'));
    });
  };

  const initScrollHint = () => {
    const hint = $('.scroll-hint'), text = $('[data-scroll-hint]'), hero = $('#hero');
    if (!hint || !text || !hero) return;
    const L = { hero: { es: 'Empieza a scrolear', en: 'Start scrolling' }, rest: { es: 'Sigue scroleando', en: 'Keep scrolling' } };
    let last = performance.now();
    addEventListener('scroll', () => { last = performance.now(); }, { passive: true });
    setInterval(() => {
      const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const dialogOpen = !!$('dialog[open]');
      const inHero = hero.getBoundingClientRect().bottom > innerHeight * .5;
      // En pantallas táctiles solo en el hero: en celular el aviso tapa las tarjetas.
      const show = performance.now() - last > 1000 && !atBottom && !dialogOpen && (inHero || finePointer);
      hint.classList.toggle('is-on', show);
      if (show) text.textContent = L[inHero ? 'hero' : 'rest'][lang];
    }, 200);
  };

  initParticles();
  initCursor();
  initScrollHint();

  // --- 7. ANIMACIONES -----------------------------------------------------
  const libs = window.gsap && window.ScrollTrigger && window.Lenis;
  if (!libs) {
    // CDN caído: la página queda completa y usable, solo sin movimiento.
    root.classList.remove('anim');
    root.classList.add('no-gsap');
    initBackground();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  initBackground();
  if (reduced) {
    // Movimiento reducido: sin Lenis ni scrub; solo los contadores ya muestran su número.
    return;
  }
  scrollTo(0, 0);

  // Lenis con un solo reloj (gsap.ticker)
  lenis = new Lenis({ autoRaf: false, duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', () => { if (!suppressST) ScrollTrigger.update(); });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Saltos del menú: sin reproducir todas las animaciones de en medio
  const easeInOutCubic = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id.length > 1 && document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    suppressST = true;
    lenis.scrollTo(target, {
      duration: 1.4, easing: easeInOutCubic,
      onComplete: () => {
        suppressST = false; ScrollTrigger.update();
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  }));

  const isMobile = () => innerWidth < 768;

  // Hero: al bajar crece y se desvanece ("entrar")
  gsap.to('[data-hero-content]', {
    scale: 1.5, opacity: 0, ease: 'power2.in',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  // Entradas genéricas
  $$('[data-up]').forEach((el) => gsap.fromTo(el, { y: 40, opacity: 0 }, {
    y: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 80%', scrub: .6 }
  }));

  // Bento del ecosistema: las piezas convergen
  $$('#ecosistema [data-assemble] > *').forEach((card, i) => {
    const from = [{ x: -40, y: 30 }, { x: 40, y: 30 }, { y: 60 }][i % 3];
    gsap.fromTo(card, { ...from, opacity: 0, scale: .96 }, {
      x: 0, y: 0, opacity: 1, scale: 1, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 70%', scrub: .6 }
    });
  });

  // Cifras del problema: la dominante se asienta, las otras entran de lado
  $$('[data-stats] > *').forEach((card, i) => {
    const from = i === 0 ? { scale: .92, opacity: 0 } : { x: i === 1 ? 40 : 0, y: i === 2 ? 50 : 0, opacity: 0 };
    gsap.fromTo(card, from, {
      x: 0, y: 0, scale: 1, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 65%', scrub: .6 }
    });
  });

  // "Por qué falló": el texto entra de la izquierda y las barras crecen en orden
  const failed = $('[data-failed]');
  if (failed) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: failed, start: 'top bottom-=40', end: 'top 45%', scrub: .6 } });
    tl.fromTo($('.failed__text', failed), { x: -30, opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
    // Las barras son opcionales (sin estudio citado se borran): solo se animan si existen.
    const fills = $$('.bar__fill', failed), vals = $$('.bar__val', failed);
    if (fills.length) tl.fromTo(fills, { scaleY: 0 }, { scaleY: 1, stagger: .12, ease: 'none' }, .1);
    if (vals.length) tl.fromTo(vals, { opacity: 0 }, { opacity: 1, stagger: .12, ease: 'none' }, .3);
  }

  // Filas de tecnología: número → icono → título → texto
  $$('[data-row]').forEach((row) => {
    const [num, icon, title, text] = row.children;
    const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top bottom-=60', end: 'top 55%', scrub: .6 } });
    tl.fromTo(num, { opacity: 0, x: -20 }, { opacity: 1, x: 0, ease: 'none' }, 0)
      .fromTo(icon, { opacity: 0, scale: .6, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, ease: 'none' }, .1)
      .fromTo(title, { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: 'none' }, .2)
      .fromTo(text, { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: 'none' }, .3);
  });

  // B2B: giro 3D de las tarjetas
  $$('#organizaciones [data-assemble] > *').forEach((card, i) => {
    gsap.fromTo(card, { rotationY: i % 2 ? 25 : -25, opacity: 0, transformPerspective: 900 }, {
      rotationY: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: card, start: `top bottom-=${i * 40}`, end: 'top 70%', scrub: .6 }
    });
  });

  // Tracción: suben en cascada + contadores
  $$('#traccion [data-assemble] > *').forEach((card, i) => {
    gsap.fromTo(card, { y: 60 + i * 12, opacity: 0 }, {
      y: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 75%', scrub: .6 }
    });
  });
  // El HTML ya trae el número real; aquí solo se anima de 0 a ese número.
  $$('[data-count-to]').forEach((el) => {
    const to = parseInt(el.dataset.countTo, 10);
    if (!Number.isFinite(to)) return;
    const prefix = el.dataset.prefix ?? '+';
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = prefix + Math.round(o.v); } })
    });
  });

  // Equipo: fundadores laterales entran girando, el del centro sube
  const founders = $('[data-founders]');
  if (founders) {
    const [a, b, c] = founders.children;
    const tl = gsap.timeline({ scrollTrigger: { trigger: founders, start: 'top bottom-=40', end: 'top 45%', scrub: .6 } });
    if (isMobile()) tl.fromTo([a, b, c].filter(Boolean), { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: .15, ease: 'none' });
    else {
      tl.fromTo(b, { y: 80, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0);
      if (a) tl.fromTo(a, { x: -60, rotation: -6, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, ease: 'none' }, .15);
      if (c) tl.fromTo(c, { x: 60, rotation: 6, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, ease: 'none' }, .15);
    }
  }
  $$('[data-crew] > *').forEach((item, i) => gsap.fromTo(item, { rotation: i % 2 ? 9 : -9, y: 40, opacity: 0 }, {
    rotation: 0, y: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: item, start: `top bottom-=${i * 30}`, end: 'top 75%', scrub: .6 }
  }));

  // Descarga: demo y mosaicos desde las esquinas
  $$('[data-demo], [data-demo-cards] > *').forEach((el) => gsap.fromTo(el, { y: 40, opacity: 0 }, {
    y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom-=30', end: 'top 75%', scrub: .6 }
  }));
  const corners = [[-30, -20], [30, -20], [-30, 20], [30, 20]];
  $$('[data-tiles] > *').forEach((t, i) => gsap.fromTo(t, { x: corners[i % 4][0], y: corners[i % 4][1], opacity: 0 }, {
    x: 0, y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom-=10', end: 'top 75%', scrub: .6 }
  }));

  // Frases fijadas (promo): cada frase en su tramo, fundido del 18 % al entrar y salir
  const promo = $('[data-promo]');
  if (promo) {
    const steps = $$('[data-promo-step]', promo);
    const video = $('[data-promo-video]', promo);
    const bgCanvas = $('[data-promo-bg]', promo);
    const band = 1 / steps.length, fade = band * .18;
    ScrollTrigger.create({
      trigger: promo, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress;
        steps.forEach((el, i) => {
          const a = i * band, b = a + band;
          let o = 0;
          if (p >= a && p <= b) o = Math.min(1, (p - a) / fade, (b - p) / fade);
          if (i === 0 && p < fade) o = Math.max(o, 0); // la primera no aparece antes de tiempo
          el.style.opacity = o;
        });
      }
    });
    // Video, como en Taylor: cada cuadro se dibuja en dos canvas, la tarjeta nítida y el fondo de
    // detrás en chico (160×90, el CSS lo difumina y agranda). El <video> sigue reproduciéndose
    // solo, en bucle, pero invisible: es la fuente. Así el video no queda como capa aparte encima
    // del fondo WebGL. Al dibujarse solo mientras la sección está en pantalla, no gasta de más. (No
    // se adelanta con el scroll: buscar cuadros con currentTime se ve a saltos.)
    const frameCanvas = $('[data-promo-canvas]', promo);
    if (video && bgCanvas && frameCanvas) {
      const bctx = bgCanvas.getContext('2d');
      const fctx = frameCanvas.getContext('2d');
      const sizeFrame = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        frameCanvas.width = Math.round(frameCanvas.clientWidth * dpr) || 1280;
        frameCanvas.height = Math.round(frameCanvas.clientHeight * dpr) || 720;
      };
      promo.classList.add('promo--live');
      sizeFrame();
      window.addEventListener('resize', sizeFrame);
      // Recorte tipo "cover": la tarjeta puede ser 16:9, a pantalla completa o vertical según la
      // variante de las frases (references/variantes.md); el video nunca se deforma.
      const cover = (ctx, src, w, h) => {
        const sw = src.videoWidth || src.naturalWidth || w, sh = src.videoHeight || src.naturalHeight || h;
        const k = Math.max(w / sw, h / sh), dw = sw * k, dh = sh * k;
        ctx.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
      };
      const paint = (src) => {
        cover(fctx, src, frameCanvas.width, frameCanvas.height);
        bctx.drawImage(src, 0, 0, bgCanvas.width, bgCanvas.height);
      };
      if (video.poster) { const img = new Image(); img.onload = () => { if (video.readyState < 2) paint(img); }; img.src = video.poster; }
      let raf = null;
      const draw = () => {
        if (video.readyState >= 2) paint(video);
        raf = requestAnimationFrame(draw);
      };
      ScrollTrigger.create({
        trigger: promo, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => {
          if (self.isActive && raf === null) draw();
          else if (!self.isActive && raf !== null) { cancelAnimationFrame(raf); raf = null; }
        }
      });
    }
  }

  // Manifiesto: letras que se encienden y zoom que atraviesa
  let statementTL = null;
  const buildStatement = () => {
    if (!statementEl) return;
    const text = statementEl.textContent.trim();
    statementEl.setAttribute('aria-label', text);
    statementEl.innerHTML = '';
    text.split(/\s+/).forEach((word, wi, arr) => {
      const w = document.createElement('span');
      w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch) => {
        const c = document.createElement('span');
        c.className = 'c'; c.textContent = ch;
        c.style.opacity = '.1'; c.style.transform = 'translateY(10px)'; // estado inicial al crearlas
        w.appendChild(c);
      });
      statementEl.appendChild(w);
      if (wi < arr.length - 1) statementEl.appendChild(document.createTextNode(' '));
    });
  };
  const initStatement = () => {
    const sec = $('[data-statement]');
    if (!sec || !statementEl) return;
    statementTL?.scrollTrigger?.kill(); statementTL?.kill();
    buildStatement();
    const wrap = $('.statement__wrap', sec);
    gsap.set(wrap, { scale: 1, opacity: 1 });
    statementTL = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 1.3 } });
    statementTL.to($$('.c', statementEl), { opacity: 1, y: 0, stagger: .02, ease: 'power2.out', duration: 3 })
      .to(wrap, { scale: 1, duration: 1.5 })
      .to(wrap, { scale: 60, ease: 'power4.in', duration: 4 })
      .to(wrap, { opacity: 0, ease: 'power2.in', duration: 2 }, '<');
  };

  // Espiral 3D de palabras — mismas medidas que apptaylor.com (js/animations.js):
  // cada palabra sube 90 px y gira 35° respecto a la anterior, radio 380 px (180 en
  // celular), perspectiva 1200 px, y en toda la sección el anillo da 2 vueltas (-720°)
  // y sube 3000 px (2000 en celular) con scrub 2.4.
  // Dos arreglos que no cambian cómo se ve:
  //  · Taylor crea 35 palabras centradas en 0: las de arriba nunca entran a cuadro y
  //    las de abajo se acaban a la mitad del recorrido (la segunda mitad quedaba
  //    vacía). Aquí se crean solo las que pasan por pantalla, de la primera visible al
  //    0 % hasta la última visible al 100 % (≈47 en escritorio, ≈34 en celular), con la
  //    misma fórmula de altura y giro: cada cuadro es el de Taylor, pero nunca vacío.
  //  · Cada palabra tiene dos caras (la de atrás girada 180°), así que la que pasa por
  //    detrás del cilindro se lee al derecho en vez de verse en espejo.
  let spiralTween = null, spiralW = 0;
  const initSpiral = () => {
    const sec = $('[data-spiral]'), ring = $('[data-spiral-ring]');
    if (!sec || !ring) return;
    spiralTween?.scrollTrigger?.kill(); spiralTween?.kill();
    const words = (sec.getAttribute(`data-words-${lang}`) || '').split('|').filter(Boolean);
    if (!words.length) return;
    ring.innerHTML = '';
    spiralW = innerWidth;
    const mobile = isMobile();
    const radius = mobile ? 180 : 380, step = 90, turn = 35, travel = mobile ? 2000 : 3000;
    const center = 35 * 45;                    // el centrado original de Taylor (35 palabras)
    const reach = innerHeight / 2 + 2 * step;  // media pantalla + margen para la palabra que entra
    const from = Math.ceil((center - reach) / step), to = Math.floor((center + travel + reach) / step);
    for (let i = from; i <= to; i++) {
      const el = document.createElement('span');
      el.className = 'spiral__word' + (i % 2 ? ' spiral__word--outline' : '');
      const text = words[((i % words.length) + words.length) % words.length];
      el.innerHTML = '<span class="spiral__face"></span><span class="spiral__face spiral__face--back"></span>';
      el.children[0].textContent = el.children[1].textContent = text;
      el.style.transform = `translate(-50%,-50%) rotateY(${i * turn}deg) translateZ(${radius}px) translateY(${i * step - center}px)`;
      ring.appendChild(el);
    }
    gsap.set(ring, { rotationY: 0, y: 0 });
    spiralTween = gsap.to(ring, {
      rotationY: -720, y: -travel, ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 2.4 }
    });
  };
  // El radio, el recorrido y cuántas palabras hacen falta dependen del ancho y del alto.
  let spiralRt;
  addEventListener('resize', () => {
    clearTimeout(spiralRt);
    spiralRt = setTimeout(() => { if (innerWidth !== spiralW || !isMobile()) { initSpiral(); ScrollTrigger.refresh(); } }, 250);
  });

  initStatement();
  initSpiral();
  onLangChanged = () => {
    initStatement(); initSpiral();
    lenis.resize(); ScrollTrigger.refresh();
  };

  // Si algo cambia la altura (fuentes, imágenes), recalcula
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
