// Animaciones compartidas del portal: aparición al hacer scroll, titular por palabras,
// cifras que cuentan, barra de progreso de lectura e inclinación de tarjetas.
(() => {
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Titular: cada palabra sube con un pequeño retraso
  document.querySelectorAll('[data-palabras]').forEach((h) => {
    let i = 0;
    const envolver = (nodo) => {
      if (nodo.nodeType === 3) {
        const frag = document.createDocumentFragment();
        nodo.textContent.split(/(\s+)/).forEach((t) => {
          if (!t.trim()) { frag.append(t); return; }
          const s = document.createElement('span');
          s.className = 'palabra'; s.style.setProperty('--i', i++); s.textContent = t;
          frag.append(s);
        });
        nodo.replaceWith(frag);
      } else if (nodo.nodeType === 1) {
        nodo.classList.add('palabra'); nodo.style.setProperty('--i', i++);
      }
    };
    [...h.childNodes].forEach(envolver);
    requestAnimationFrame(() => h.classList.add('on'));
  });

  // Cifras: cuentan desde 0 hasta su valor cuando aparecen
  const contar = (el) => {
    const m = el.textContent.match(/^(\D*)([\d,]+)(.*)$/);
    if (!m || reducir) return;
    const [, pre, num, suf] = m, fin = +num.replace(/,/g, ''), t0 = performance.now(), dur = 1400;
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      el.textContent = pre + v.toLocaleString('en-US') + suf;
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };

  // Aparición al hacer scroll (y arranque de los contadores)
  const obs = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('on');
    e.target.querySelectorAll('[data-contar]').forEach(contar);
    obs.unobserve(e.target);
  }), { threshold: 0, rootMargin: '0px 0px 15% 0px' });
  document.querySelectorAll('.rev').forEach((el) => obs.observe(el));

  // Barra de progreso de lectura y navegación con borde
  const nav = document.getElementById('nav');

  // Menú en celular: botón que despliega los enlaces de la barra
  const lista = nav && nav.querySelector('ul');
  if (lista) {
    lista.id = lista.id || 'menu-principal';
    const boton = document.createElement('button');
    boton.className = 'menu-btn'; boton.type = 'button';
    boton.setAttribute('aria-controls', lista.id); boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú');
    boton.innerHTML = '<span></span><span></span><span></span>';
    nav.querySelector('.wrap').append(boton);
    const cerrar = () => { nav.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); boton.setAttribute('aria-label', 'Abrir menú'); };
    boton.addEventListener('click', () => {
      const abierto = nav.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
      boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    lista.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  }
  const barra = document.createElement('div');
  barra.className = 'progreso'; barra.setAttribute('aria-hidden', 'true');
  document.body.append(barra);
  const alScroll = () => {
    nav.classList.toggle('solida', scrollY > 40);
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
  };
  addEventListener('scroll', alScroll, { passive: true });
  alScroll();

  // Afiche del inicio: las piezas aparecen y se desplazan con el puntero, cada una a su profundidad
  const poster = document.querySelector('.poster');
  if (poster) {
    requestAnimationFrame(() => poster.classList.add('on'));
    const piezas = [...poster.querySelectorAll('[data-prof]')];
    if (fino && !reducir) poster.addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      piezas.forEach((p) => { const k = +p.dataset.prof; p.style.setProperty('--px', `${(x * k).toFixed(1)}px`); p.style.setProperty('--py', `${(y * k).toFixed(1)}px`); });
    }, { passive: true });
  }

  // Tarjetas de proyecto: se inclinan siguiendo al puntero
  if (fino && !reducir) document.addEventListener('pointermove', (e) => {
    const c = e.target.closest?.('a.proyecto');
    document.querySelectorAll('a.proyecto.inclinada').forEach((x) => { if (x !== c) { x.classList.remove('inclinada'); x.style.transform = ''; } });
    if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.classList.add('inclinada');
    c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    c.style.setProperty('--mx', `${(x + .5) * 100}%`); c.style.setProperty('--my', `${(y + .5) * 100}%`);
  }, { passive: true });
})();
