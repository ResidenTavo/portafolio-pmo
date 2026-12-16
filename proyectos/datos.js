// Proyectos del portal. Para sumar uno nuevo, agrega un objeto a esta lista:
// aparece solo en la galería (/proyectos) y, si es destacado, también en el inicio.
const PROYECTOS = [
  {
    id: 'orbit',
    nombre: 'Orbit',
    estado: 'Demo en vivo',
    tipo: 'Herramienta propia',
    resumen: 'Tracker de portafolio de proyectos: priorización, Business Case, plan vs. real, carga de horas y documentación por fase en <b>una sola fuente de verdad</b>.',
    resultado: 'Diez módulos que reemplazan hojas de cálculo, correos y reportes manuales.',
    etiquetas: ['Gestión de portafolio', 'PMI + Agile', 'KPIs', 'Gobierno de proyectos'],
    portada: '/vistas/inicio.jpg',
    url: '/proyectos/orbit',
    destacado: true,
  },
];

function tarjetaProyecto(p, i = 0) {
  return `<a class="proyecto rev" href="${p.url}" style="--d:${(i % 2) * 80}ms">
    <div class="portada"><img src="${p.portada}" alt="Vista de ${p.nombre}" width="1800" height="1080" loading="lazy" decoding="async"></div>
    <div class="cuerpo">
      <span class="estado-p">${p.estado} · ${p.tipo}</span>
      <h3>${p.nombre}</h3>
      <p>${p.resumen}</p>
      <p>${p.resultado}</p>
      <div class="etqs">${p.etiquetas.map((e) => `<span>${e}</span>`).join('')}</div>
      <span class="ir">Ver el proyecto <span class="flecha" aria-hidden="true">→</span></span>
    </div>
  </a>`;
}

// Espacio que anuncia el siguiente proyecto mientras la galería crece.
function tarjetaProxima(i = 0) {
  return `<div class="proyecto pronto rev" style="--d:${(i % 2) * 80}ms">
    <div class="portada"><span>Próximo proyecto</span></div>
    <div class="cuerpo">
      <span class="mono">En construcción</span>
      <h3>Lo que viene</h3>
      <p>Cada herramienta y caso que desarrolle se publica aquí. Sígueme en LinkedIn para verlos primero.</p>
      <a class="ir" href="https://www.linkedin.com/in/gustavo-copara" target="_blank" rel="noopener">Seguir en LinkedIn <span class="flecha" aria-hidden="true">→</span></a>
    </div>
  </div>`;
}
