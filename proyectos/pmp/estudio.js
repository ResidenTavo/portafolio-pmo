// Estudio PMP: conceptos por tema, práctica con respuesta al instante y examen con reloj.
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = 'ABCD';
  const EXAMEN = new Date(2027, 0, 10);
  const SEG_POR_PREGUNTA = 230 * 60 / 180; // ritmo de referencia del examen PMP
  const store = {
    get(k, d) { try { const v = localStorage.getItem('pmp8_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pmp8_' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
  };
  const nombre = (id) => (TEMAS.find((t) => t.id === id) || { n: id }).n;
  const totalFichas = Object.values(CONCEPTOS).reduce((a, f) => a + f.length, 0);
  let hechos = store.get('hechos', {});
  let hist = store.get('hist', { ok: 0, tot: 0 });

  // Mezcla las opciones de una pregunta y recalcula cuál es la correcta
  const mezclar = (arr) => arr.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const preparar = (q) => {
    const orden = mezclar([0, 1, 2, 3]);
    return { ...q, o: orden.map((i) => q.o[i]), c: orden.indexOf(q.c) };
  };

  // Cifras de la cabecera
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  $('#dias').textContent = Math.max(0, Math.round((EXAMEN - hoy) / 864e5));
  $('#nFichas').textContent = totalFichas;
  $('#nBanco').textContent = BANCO.length;
  $('#anio').textContent = new Date().getFullYear();
  const cifras = () => { $('#acierto').textContent = hist.tot ? Math.round((hist.ok / hist.tot) * 100) + ' %' : '–'; };
  const sumar = (ok) => { hist.tot++; if (ok) hist.ok++; store.set('hist', hist); cifras(); };
  cifras();

  // Pestañas
  const VISTAS = ['conceptos', 'practica', 'examen'];
  const tabs = [...document.querySelectorAll('.pm-tabs [role=tab]')];
  function vista(v, foco) {
    if (!VISTAS.includes(v)) return;
    tabs.forEach((b) => { const on = b.dataset.v === v; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && foco) b.focus(); });
    document.querySelectorAll('.pm-vista').forEach((s) => { const on = s.id === 'v-' + v; s.hidden = !on; s.classList.toggle('on', on); });
    if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => vista(b.dataset.v));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); vista(tabs[(i + d + tabs.length) % tabs.length].dataset.v, true); }
    });
  });
  document.querySelectorAll('[data-ir]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); vista(a.dataset.ir); document.querySelector('.pm-tabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  addEventListener('hashchange', () => vista(location.hash.slice(1)));

  // Pregunta con opciones: muestra la correcta al responder (si mostrar = true)
  const qHTML = (q, cls = '') => `<div class="pm-q ${cls}" data-c="${q.c}"><p>${esc(q.p)}</p><div class="pm-ops">${q.o.map((o, i) => `<button type="button" class="pm-op" data-i="${i}"><span class="pm-l">${L[i]}</span><span>${esc(o)}</span></button>`).join('')}</div><div class="pm-exp" hidden>${esc(q.e || '')}</div></div>`;
  function revelar(div, i) {
    const c = +div.dataset.c;
    div.querySelectorAll('.pm-op').forEach((b, j) => { b.disabled = true; if (j === c) b.classList.add('ok'); else if (j === i) b.classList.add('mal'); });
    div.querySelector('.pm-exp').hidden = false;
    return i === c;
  }

  /* ---------- Conceptos ---------- */
  let temaAct = store.get('tema', 'fund');
  if (!CONCEPTOS[temaAct]) temaAct = 'fund';
  const fichasDe = (id) => (CONCEPTOS[id] || []).map(preparFicha);
  function preparFicha(f) { return { ...f, preguntas: f.preguntas.map(preparar) }; }
  function navTemas() {
    $('#temas').innerHTML = TEMAS.map((t) => {
      const f = CONCEPTOS[t.id] || []; const d = f.filter((x, i) => hechos[t.id + '-' + i]).length;
      return `<button type="button" class="pm-tema" data-t="${t.id}" aria-current="${t.id === temaAct}"><span>${esc(t.n)}</span><small class="${d === f.length && f.length ? 'hecho' : ''}">${d}/${f.length}</small></button>`;
    }).join('');
  }
  function fichas() {
    const t = TEMAS.find((x) => x.id === temaAct) || TEMAS[0];
    $('#fichas').innerHTML = `<div class="pm-cabeza"><h2>${esc(t.n)}</h2><span>Fuente: ${esc(t.ref)}</span></div>` +
      fichasDe(t.id).map((f, i) => `<article class="pm-ficha"><h3>${esc(f.titulo)}</h3><p class="pm-res">${esc(f.resumen)}</p>
      <ul class="pm-claves">${f.claves.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <div class="pm-chk"><h4>Comprueba tu comprensión</h4>${f.preguntas.map((q) => qHTML(q)).join('')}
      <label class="pm-marca"><input type="checkbox" data-h="${t.id}-${i}" ${hechos[t.id + '-' + i] ? 'checked' : ''}> Entendí esta ficha</label></div></article>`).join('');
  }
  $('#temas').addEventListener('click', (e) => {
    const b = e.target.closest('.pm-tema'); if (!b) return;
    temaAct = b.dataset.t; store.set('tema', temaAct); navTemas(); fichas();
    if (innerWidth < 900) $('#fichas').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#fichas').addEventListener('click', (e) => { const b = e.target.closest('.pm-op'); if (!b || b.disabled) return; revelar(b.closest('.pm-q'), +b.dataset.i); });
  $('#fichas').addEventListener('change', (e) => { const c = e.target.closest('[data-h]'); if (!c) return; hechos[c.dataset.h] = c.checked; store.set('hechos', hechos); navTemas(); });

  /* ---------- Práctica ---------- */
  const opcionesTema = (sel) => {
    const cnt = (id) => BANCO.filter((q) => id === 'todos' || q.t === id).length;
    sel.innerHTML = `<option value="todos">Todos los temas (${cnt('todos')})</option>` + TEMAS.map((t) => `<option value="${t.id}">${esc(t.n)} (${cnt(t.id)})</option>`).join('');
  };
  opcionesTema($('#pTema'));
  $('#pDisp').textContent = BANCO.length + ' preguntas en el banco';
  const elegir = (tema, cant, azar = true) => {
    let qs = BANCO.filter((q) => tema === 'todos' || q.t === tema);
    if (azar) qs = mezclar(qs);
    return qs.slice(0, Math.max(1, cant)).map(preparar);
  };

  let P = null;
  function practicar() {
    const qs = elegir($('#pTema').value, +$('#pCant').value || 10, $('#pOrden').value === 'azar');
    P = { qs, i: 0, resp: [] }; pintarP();
  }
  function pintarP() {
    const q = P.qs[P.i]; const ok = P.resp.filter((r) => r && r.ok).length; const n = P.resp.filter(Boolean).length;
    $('#practica').innerHTML = `<div class="pm-tarjeta"><div class="pm-meta"><span>Pregunta ${P.i + 1} de ${P.qs.length} · <span class="pm-etq">${esc(nombre(q.t))}</span></span><span>Aciertos: ${ok}/${n}</span></div>
      <div class="pm-medidor"><i style="width:${(n / P.qs.length) * 100}%"></i></div>
      ${qHTML(q, 'grande')}
      <div class="pm-acciones"><button type="button" class="btn btn-morado" id="pSig" ${P.resp[P.i] ? '' : 'disabled'}>${P.i + 1 < P.qs.length ? 'Siguiente pregunta' : 'Ver resultado'}</button><button type="button" class="btn" id="pFin">Terminar</button></div></div>`;
  }
  $('#practica').addEventListener('click', (e) => {
    const b = e.target.closest('.pm-op');
    if (b && !b.disabled) { const i = +b.dataset.i; const ok = revelar(b.closest('.pm-q'), i); P.resp[P.i] = { i, ok }; sumar(ok); $('#pSig').disabled = false; $('#pSig').focus(); return; }
    if (e.target.id === 'pSig') { if (P.i + 1 < P.qs.length) { P.i++; pintarP(); } else resultado($('#practica'), P.qs, P.resp, 'pOtra'); }
    if (e.target.id === 'pFin') resultado($('#practica'), P.qs, P.resp, 'pOtra');
    if (e.target.id === 'pOtra') practicar();
  });
  $('#pIr').addEventListener('click', practicar);

  /* ---------- Resultado (práctica y examen) ---------- */
  function resultado(caja, qs, resp, idOtra, extra = '') {
    const tot = qs.length; const ok = resp.filter((r) => r && r.ok).length; const pct = tot ? Math.round((ok / tot) * 100) : 0;
    const porTema = {};
    qs.forEach((q, k) => { const t = (porTema[q.t] ||= { ok: 0, tot: 0 }); t.tot++; if (resp[k] && resp[k].ok) t.ok++; });
    const filas = Object.entries(porTema).sort((a, b) => a[1].ok / a[1].tot - b[1].ok / b[1].tot).map(([id, r]) => {
      const p = Math.round((r.ok / r.tot) * 100);
      return `<tr><th scope="row">${esc(nombre(id))}</th><td>${r.ok}/${r.tot}</td><td><span class="pm-barrita ${p >= 75 ? 'bien' : p >= 50 ? 'medio' : 'bajo'}"><i style="width:${p}%"></i></span>${p} %</td></tr>`;
    }).join('');
    const repaso = qs.map((q, k) => {
      const r = resp[k]; if (r && r.ok) return '';
      return `<li><span class="pm-etq">${esc(nombre(q.t))}</span> <b class="${r ? 'txt-mal' : 'txt-sin'}">${r ? 'Incorrecta' : 'Sin responder'}</b><p>${esc(q.p)}</p>
        <p class="pm-nota">${r ? `Tu respuesta: ${L[r.i]}. ${esc(q.o[r.i])}<br>` : ''}Correcta: ${L[q.c]}. ${esc(q.o[q.c])}</p><div class="pm-exp">${esc(q.e || '')}</div></li>`;
    }).join('');
    caja.innerHTML = `<div class="pm-tarjeta"><h2>Resultado</h2>
      <div class="pm-puntaje"><div><b>${pct} %</b>de acierto</div><div><b>${ok}/${tot}</b>correctas</div>${extra}</div>
      <p class="pm-nota">Como referencia propia (no oficial), apunta a 75 % o más de forma constante antes del examen.</p>
      <h3>Por tema</h3><div class="pm-tabla-caja"><table class="pm-tabla"><thead><tr><th scope="col">Tema</th><th scope="col">Correctas</th><th scope="col">Acierto</th></tr></thead><tbody>${filas}</tbody></table></div>
      ${repaso ? `<h3>Para repasar</h3><ul class="pm-repaso">${repaso}</ul>` : '<p><b>Respondiste todo bien.</b></p>'}
      <div class="pm-acciones"><button type="button" class="btn btn-morado" id="${idOtra}">Otra ronda</button></div></div>`;
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Examen con reloj ---------- */
  let X = null; let reloj = null;
  const mmss = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const ss = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`; };
  function configExamen() {
    clearInterval(reloj); X = null;
    const mejor = store.get('mejorExamen', null);
    $('#examen').innerHTML = `<div class="pm-tarjeta pm-config">
      <h2>Examen con reloj</h2>
      <p>Simula el examen: respondes sin ver la solución, puedes marcar preguntas para revisarlas y cambiar tus respuestas hasta terminar. El reloj va al ritmo del examen real, unos 77 segundos por pregunta. Al final ves tu puntaje por tema y la explicación de cada error.</p>
      <div class="pm-barra">
        <label>Preguntas<select id="xCant"><option value="20">20 preguntas · 26 min</option><option value="40" selected>40 preguntas · 51 min</option><option value="81">Banco completo · 81 preguntas · 1 h 44 min</option></select></label>
        <label>Tema<select id="xTema"></select></label>
        <button type="button" class="btn btn-morado" id="xIr">Empezar examen</button>
      </div>
      ${mejor ? `<p class="pm-nota">Tu mejor resultado en este navegador: <b>${mejor.pct} %</b> en ${mejor.tot} preguntas.</p>` : ''}
    </div>`;
    opcionesTema($('#xTema'));
  }
  function empezarExamen() {
    const tema = $('#xTema').value; const qs = elegir(tema, +$('#xCant').value);
    const dur = Math.round(qs.length * SEG_POR_PREGUNTA);
    X = { qs, i: 0, resp: [], marca: [], fin: Date.now() + dur * 1000, dur, inicio: Date.now() };
    pintarX();
    clearInterval(reloj); reloj = setInterval(tic, 1000);
  }
  function tic() {
    if (!X) return;
    const r = (X.fin - Date.now()) / 1000;
    const el = $('#xReloj'); if (el) { el.textContent = mmss(r); el.classList.toggle('poco', r <= 300); }
    if (r <= 0) terminarExamen(true);
  }
  function pintarX() {
    const q = X.qs[X.i]; const r = X.resp[X.i]; const resp = X.resp.filter((x) => x !== undefined).length;
    $('#examen').innerHTML = `<div class="pm-tarjeta pm-x">
      <div class="pm-xbarra"><span class="pm-reloj" aria-label="Tiempo restante"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg><span id="xReloj">${mmss((X.fin - Date.now()) / 1000)}</span></span>
        <span>Respondidas ${resp}/${X.qs.length}</span><button type="button" class="btn" id="xFin">Terminar examen</button></div>
      <div class="pm-medidor"><i style="width:${(resp / X.qs.length) * 100}%"></i></div>
      <div class="pm-meta"><span>Pregunta ${X.i + 1} de ${X.qs.length}</span><label class="pm-revisar"><input type="checkbox" id="xMarca" ${X.marca[X.i] ? 'checked' : ''}> Marcar para revisar</label></div>
      <div class="pm-q grande"><p>${esc(q.p)}</p><div class="pm-ops" role="radiogroup" aria-label="Opciones">${q.o.map((o, i) => `<button type="button" class="pm-op ${r === i ? 'sel' : ''}" role="radio" aria-checked="${r === i}" data-i="${i}"><span class="pm-l">${L[i]}</span><span>${esc(o)}</span></button>`).join('')}</div></div>
      <div class="pm-acciones"><button type="button" class="btn" id="xAnt" ${X.i ? '' : 'disabled'}>Anterior</button><button type="button" class="btn btn-morado" id="xSig">${X.i + 1 < X.qs.length ? 'Siguiente' : 'Revisar y terminar'}</button></div>
      <div class="pm-paleta" aria-label="Ir a una pregunta">${X.qs.map((_, k) => `<button type="button" data-k="${k}" class="${k === X.i ? 'act' : ''} ${X.resp[k] !== undefined ? 'resp' : ''} ${X.marca[k] ? 'marc' : ''}" aria-label="Pregunta ${k + 1}${X.resp[k] !== undefined ? ', respondida' : ''}${X.marca[k] ? ', marcada' : ''}">${k + 1}</button>`).join('')}</div>
      <p class="pm-nota pm-leyenda"><span class="ley resp"></span>Respondida <span class="ley marc"></span>Marcada para revisar</p>
    </div>`;
  }
  function terminarExamen(porTiempo = false) {
    if (!X) return;
    const pendientes = X.qs.length - X.resp.filter((x) => x !== undefined).length;
    const marcadas = X.marca.filter(Boolean).length;
    if (!porTiempo && (pendientes || marcadas)) {
      const aviso = [pendientes ? `${pendientes} sin responder` : '', marcadas ? `${marcadas} marcadas para revisar` : ''].filter(Boolean).join(' y ');
      if (!confirm(`Tienes ${aviso}. ¿Terminar el examen de todas formas?`)) return;
    }
    clearInterval(reloj);
    const resp = X.qs.map((q, k) => (X.resp[k] === undefined ? null : { i: X.resp[k], ok: X.resp[k] === q.c }));
    resp.forEach((r) => { if (r) sumar(r.ok); });
    const usado = Math.min(X.dur, (Date.now() - X.inicio) / 1000);
    const ok = resp.filter((r) => r && r.ok).length; const pct = Math.round((ok / X.qs.length) * 100);
    const mejor = store.get('mejorExamen', null);
    if (!mejor || pct > mejor.pct) store.set('mejorExamen', { pct, tot: X.qs.length });
    const qs = X.qs; X = null;
    resultado($('#examen'), qs, resp, 'xOtra', `<div><b>${mmss(usado)}</b>${porTiempo ? 'se acabó el tiempo' : 'tiempo usado'}</div>`);
  }
  $('#examen').addEventListener('click', (e) => {
    if (e.target.id === 'xIr') return empezarExamen();
    if (e.target.id === 'xOtra') return configExamen();
    if (!X) return;
    const op = e.target.closest('.pm-op');
    if (op) { X.resp[X.i] = +op.dataset.i; pintarX(); return; }
    const k = e.target.closest('[data-k]');
    if (k) { X.i = +k.dataset.k; pintarX(); return; }
    if (e.target.id === 'xAnt' && X.i > 0) { X.i--; pintarX(); }
    if (e.target.id === 'xSig') { if (X.i + 1 < X.qs.length) { X.i++; pintarX(); } else terminarExamen(); }
    if (e.target.id === 'xFin') terminarExamen();
  });
  $('#examen').addEventListener('change', (e) => { if (e.target.id === 'xMarca' && X) { X.marca[X.i] = e.target.checked; pintarX(); } });
  addEventListener('beforeunload', (e) => { if (X) { e.preventDefault(); e.returnValue = ''; } });

  navTemas(); fichas(); configExamen();
  vista(location.hash.slice(1) || 'conceptos');
})();
