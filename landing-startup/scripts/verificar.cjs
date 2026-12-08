#!/usr/bin/env node
/* Verificación automática de una landing de startup (SKILL.md §6).
   Recorre la página de arriba a abajo y de regreso a 1440×900 y 375×667 (táctil), y reporta:
   errores/advertencias de consola, excepciones, peticiones fallidas o 4xx/5xx, desborde
   horizontal (scrollWidth y elementos fuera del ancho), si llegó al fondo y si volvió arriba.
   Además, lo propio de esta skill:
     ✗ texto con contraste insuficiente sobre el color de marca (AA: 4.5:1 normal, 3:1 grande);
     ✗ contadores [data-count-to] cuyo HTML no trae el número real (o que no son PENDIENTE);
     ✗ cifras (.num) en una tarjeta sin su .source;
     ✗ texto de relleno visible: PLACEHOLDER, lorem ipsum, "texto de ejemplo";
     ✗ frases fijadas (promo) y hero sin <video> con archivo existente y poster existente (obligatorio);
     · lista los [PENDIENTE: …] visibles y los botones deshabilitados ("próximamente").
   Guarda capturas en <salida>/ para revisarlas a ojo (que no truene no significa que se vea bien).

   Uso:
     node verificar.cjs http://localhost:8000/ [--out capturas] [--reduced] [--nojs] [--libs DIR] [--sin-fuentes] [--chrome RUTA]
   --libs DIR: sirve gsap.min.js, ScrollTrigger.min.js, lenis.min.js y lenis.css desde DIR cuando
               el CDN está bloqueado (sandbox, red corporativa).
   --sin-fuentes: omite Google Fonts si la red no llega (las capturas saldrán con la fuente de respaldo).
   --chrome RUTA: usa ese Chrome/Chromium en vez del de Playwright (o variable CHROME_PATH).
   Requiere Playwright (`npm i -D playwright && npx playwright install chromium`). */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const url = args.find((a) => /^https?:/.test(a));
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const outDir = opt('--out') || 'capturas';
const libsDir = opt('--libs');
const reduced = args.includes('--reduced');
const nojs = args.includes('--nojs');
const borrador = args.includes('--borrador');
const sinFuentes = args.includes('--sin-fuentes');
const chromePath = opt('--chrome') || process.env.CHROME_PATH || undefined;
const MARCA = 'landing-cinematica:placeholder'; // compatible con placeholders.py de landing-cinematica // la escribe placeholders.py en los metadatos
const RELLENO = /\bPLACEHOLDER\b|lorem ipsum|texto de ejemplo|sample text/i;
if (!url) { console.error('Falta la URL. Ej.: node verificar.cjs http://localhost:8000/'); process.exit(2); }
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch(chromePath ? { executablePath: chromePath } : {});
  let failed = false;
  for (const vp of [{ width: 1440, height: 900 }, { width: 375, height: 667 }]) {
    const mobile = vp.width < 500;
    const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile,
      reducedMotion: reduced ? 'reduce' : 'no-preference', javaScriptEnabled: !nojs });
    const page = await ctx.newPage();
    const issues = [];
    // Los avisos "GL Driver Message" los provoca el propio Chrome sin GPU al tomar capturas
    // (ReadPixels); no vienen de la página.
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text())) issues.push(`consola ${m.type()}: ${m.text()}${/Failed to load resource/.test(m.text()) && m.location()?.url ? ` (${m.location().url})` : ''}`); });
    page.on('pageerror', (e) => issues.push(`excepción: ${e.message}`));
    // Chrome corta y vuelve a pedir por rangos los <video> (al pausar, al cambiar de fuente): ese
    // ERR_ABORTED de un medio es normal. Si el archivo no existe, sale como HTTP 404.
    page.on('requestfailed', (r) => {
      if (r.resourceType() === 'media' && /ERR_ABORTED/.test(r.failure()?.errorText || '')) return;
      issues.push(`petición fallida: ${r.url()} (${r.failure()?.errorText})`);
    });
    page.on('response', (r) => { if (r.status() >= 400) issues.push(`HTTP ${r.status()}: ${r.url()}`); });
    // Imágenes de relleno: se revisan los bytes de cada imagen que carga la página.
    const rellenoImg = new Set();
    page.on('response', async (r) => {
      if (r.request().resourceType() !== 'image' || r.status() >= 300) return;
      try { if ((await r.body()).includes(MARCA)) rellenoImg.add(r.url().split('/').pop()); } catch {}
    });
    if (libsDir) {
      await page.route(/(cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net).*\/(gsap\.min\.js|ScrollTrigger\.min\.js|lenis\.min\.js|lenis\.css)$/, (route) => {
        const file = route.request().url().split('/').pop();
        route.fulfill({ path: path.join(libsDir, file), contentType: file.endsWith('.css') ? 'text/css' : 'application/javascript' });
      });
    }
    // Las fuentes son parte de la dirección de arte: se cargan de verdad salvo que la red no
    // llegue a Google Fonts (--sin-fuentes). Sin ellas, las capturas no muestran el diseño real.
    if (sinFuentes) await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const tag = `${vp.width}px${reduced ? '-reduced' : ''}${nojs ? '-nojs' : ''}`;

    const checkOverflow = async (where) => {
      const r = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const off = new Set();
        document.querySelectorAll('body *').forEach((el) => {
          const cs = getComputedStyle(el);
          if (cs.position === 'fixed' || cs.display === 'none') return;
          const b = el.getBoundingClientRect();
          if (!b.width || (b.right <= W + 1 && b.left >= -1)) return;
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const o = getComputedStyle(p);
            if (o.overflowX !== 'visible' || o.position === 'fixed') return; // un ancestro lo recorta
          }
          off.add(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}`);
        });
        return { sw: document.documentElement.scrollWidth, W, off: [...off].slice(0, 5) };
      });
      if (r.sw > r.W) issues.push(`desborde horizontal (${where}): scrollWidth ${r.sw} > ${r.W}`);
      if (r.off.length) issues.push(`fuera del ancho (${where}): ${r.off.join(', ')}`);
    };

    const scroll = async (dir) => {
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      const steps = Math.ceil(max / 300) + 6;
      const every = Math.max(1, Math.floor(steps / 6));
      for (let i = 0, n = 1; i < steps; i++) {
        if (mobile || nojs || reduced) await page.evaluate((d) => window.scrollBy(0, d * 300), dir);
        else await page.mouse.wheel(0, dir * 300); // rueda real: pasa por Lenis
        await page.waitForTimeout(120);
        if (i % every === 0) {
          await page.waitForTimeout(350);
          await checkOverflow(`${dir > 0 ? 'bajando' : 'subiendo'} ${i}`);
          await page.screenshot({ path: path.join(outDir, `${tag}-${dir > 0 ? 'baja' : 'sube'}-${String(n++).padStart(2, '0')}.png`) });
        }
      }
      await page.waitForTimeout(1500);
    };

    await checkOverflow('inicio');
    await scroll(1);
    const atBottom = await page.evaluate(() => Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)) < 4);
    if (!atBottom) issues.push('no llegó al fondo de la página');
    await scroll(-1);
    const top = await page.evaluate(() => Math.round(scrollY));
    if (top > 2) issues.push(`no volvió arriba (scrollY=${top})`);
    const triggers = await page.evaluate(() => (window.ScrollTrigger ? ScrollTrigger.getAll().length : 'sin GSAP'));

    // Material de relleno visible (texto) y cargado (imágenes).
    const notes = [];
    const texto = await page.evaluate(() => document.body.innerText);
    const relleno = [...new Set(texto.split('\n').map((l) => l.trim()).filter((l) => RELLENO.test(l)))];
    if (relleno.length) issues.push(`texto de relleno visible: ${relleno.slice(0, 4).map((l) => `«${l.slice(0, 60)}»`).join(', ')}`);
    const pendientes = [...new Set(texto.match(/\[(PENDIENTE|PENDING)[^\]]*\]/gi) || [])];
    if (pendientes.length) notes.push(`pendientes visibles (enlístalos en la entrega): ${pendientes.join(', ')}`);
    if (rellenoImg.size) {
      const msg = `imágenes de placeholders.py en uso (reemplázalas; ver PLACEHOLDERS.txt): ${[...rellenoImg].join(', ')}`;
      (borrador ? notes : issues).push(msg);
    }

    // --- Revisiones propias de la landing de startup ---
    const extra = await page.evaluate(() => {
      const css = getComputedStyle(document.documentElement);
      // Fondo de la página: --bg de la dirección de arte (o --brand en plantillas viejas). Se
      // normaliza con un canvas para aceptar cualquier formato de color.
      const norm = document.createElement('canvas').getContext('2d');
      norm.fillStyle = '#000';
      norm.fillStyle = (css.getPropertyValue('--bg').trim() || css.getPropertyValue('--brand').trim() || getComputedStyle(document.body).backgroundColor);
      const hex = norm.fillStyle.replace('#', '');
      const brand = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      const parse = (c) => { const m = c.match(/[\d.]+/g) || []; return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]]; };
      const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const over = ([r, g, b, a], bg) => [r * a + bg[0] * (1 - a), g * a + bg[1] * (1 - a), b * a + bg[2] * (1 - a)];
      const bgOf = (el) => {
        for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
          const c = parse(getComputedStyle(p).backgroundColor);
          if (c[3] >= 0.5) return c.slice(0, 3);
        }
        return brand;
      };
      const low = new Map();
      document.querySelectorAll('body *').forEach((el) => {
        if (el.closest('[aria-hidden="true"], dialog:not([open]), .sr-only, .skip, script, style')) return;
        // Las frases fijadas van sobre el video (con velo): su contraste se mide contra el peor
        // cuadro del video, a mano (SKILL.md §3.4), no contra el fondo de la página.
        if (el.closest('[data-promo]')) return;
        const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        if (!own) return;
        const b = el.getBoundingClientRect();
        if (b.width < 2 || b.height < 2) return;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return;
        const col = parse(cs.color);
        if (col[3] === 0) return; // texto con degradado (background-clip)
        const bg = bgOf(el);
        const fg = over(col, bg);
        const l1 = L(fg), l2 = L(bg);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
        const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
        if (ratio < need) {
          const key = `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`;
          if (!low.has(key)) low.set(key, `${key} ${ratio.toFixed(2)}:1 (mín. ${need})`);
        }
      });
      const counters = [];
      document.querySelectorAll('[data-count-to]').forEach((el) => {
        const to = el.dataset.countTo, txt = el.textContent.trim();
        if (to === '' ? !/PENDIENTE|PENDING/i.test(txt) : !txt.includes(to)) counters.push(`«${txt}» (data-count-to="${to}")`);
      });
      const sinFuente = [...document.querySelectorAll('.num')].filter((n) => !n.closest('.card, article')?.querySelector('.source')).map((n) => n.textContent.trim());
      const deshabilitados = [...document.querySelectorAll('[aria-disabled="true"]')].map((el) => el.textContent.trim().replace(/\s+/g, ' '));
      return { low: [...low.values()], counters, sinFuente, deshabilitados, brand: '#' + hex };
    });
    if (extra.low.length) issues.push(`contraste insuficiente sobre el fondo ${extra.brand}: ${extra.low.slice(0, 6).join('; ')}`);
    if (extra.counters.length) issues.push(`contadores sin el número real en el HTML: ${extra.counters.join(', ')}`);
    if (extra.sinFuente.length) issues.push(`cifras sin fuente (.source): ${extra.sinFuente.join(', ')}`);
    if (extra.deshabilitados.length) notes.push(`botones deshabilitados (destino pendiente en DESCARGAS): ${[...new Set(extra.deshabilitados)].join(', ')}`);

    // Videos obligatorios (SKILL.md §3.4): las frases fijadas (promo) y el hero, las dos secciones
    // donde Taylor lleva video. El manifiesto no lleva video. Cada uno necesita un <video> con
    // archivo que exista y un poster que exista. Las peticiones fallidas de esos mismos archivos
    // se resumen en esta línea.
    const videos = await page.evaluate(() => [['frases', '[data-promo], .promo'], ['hero', '#hero, .hero']].map(([name, sel]) => {
      const sec = document.querySelector(sel);
      if (!sec) return { name, sec: false };
      const v = sec.querySelector('[data-promo-video]') || sec.querySelector('video');
      if (!v) return { name, sec: true, video: false };
      const srcs = [v.getAttribute('src') && v.src, ...[...v.querySelectorAll('source[src]')].map((s) => s.src)].filter(Boolean);
      const vis = getComputedStyle(v).display !== 'none' && getComputedStyle(v).visibility !== 'hidden';
      return { name, sec: true, video: true, srcs, poster: v.getAttribute('poster') ? v.poster : '', playing: vis && !v.paused };
    }));
    const existe = async (u) => {
      try { const r = await ctx.request.fetch(u, { method: 'HEAD' }); return r.status() < 400; } catch { return false; }
    };
    const faltan = [], urlsFaltantes = [];
    for (const v of videos) {
      if (!v.sec) { if (v.name === 'frases') faltan.push('no hay sección de frases fijadas (promo)'); continue; }
      if (!v.video) { faltan.push(`${v.name}: sin <video>`); continue; }
      if (!v.srcs.length) faltan.push(`${v.name}: <video> sin archivo`);
      for (const u of v.srcs) if (!(await existe(u))) { faltan.push(`${v.name}: falta ${new URL(u).pathname.replace(/^\//, '')}`); urlsFaltantes.push(u); }
      if (!v.poster) faltan.push(`${v.name}: <video> sin poster`);
      else if (!(await existe(v.poster))) { faltan.push(`${v.name}: falta el poster ${new URL(v.poster).pathname.replace(/^\//, '')}`); urlsFaltantes.push(v.poster); }
      if (reduced && v.playing) faltan.push(`${v.name}: con movimiento reducido el video sigue reproduciéndose (debe quedar solo el poster)`);
    }
    if (faltan.length) {
      for (let i = issues.length - 1; i >= 0; i--) if (urlsFaltantes.some((u) => issues[i].includes(u))) issues.splice(i, 1);
      issues.push(`video obligatorio — ${faltan.join('; ')}. Sin video no se publica: genera el clip con el prompt de SKILL.md §3.4`);
    }

    const uniq = [...new Set(issues)];
    failed ||= uniq.length > 0;
    console.log(`\n== ${tag} · ScrollTriggers: ${triggers}`);
    notes.forEach((n) => console.log(`  · ${n}`));
    console.log(uniq.length ? uniq.map((s) => `  ✗ ${s}`).join('\n') : '  ✓ sin errores de consola ni desborde ni relleno; bajó y regresó completo');
    await ctx.close();
  }
  await browser.close();
  console.log(`\nCapturas en ${path.resolve(outDir)} — revísalas: que no truene no significa que se vea bien.`);
  process.exit(failed ? 1 : 0);
})();
