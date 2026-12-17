// Proyectos del portal. Para sumar uno nuevo, agrega un objeto a esta lista:
// aparece solo en la galería (/proyectos) y, si es destacado, también en el inicio.
const PROYECTOS = [
  {
    id: 'orbit',
    nombre: 'Orbit',
    estado: 'Demo guiada',
    tipo: 'Herramienta propia',
    resumen: 'Tracker de portafolio de proyectos: priorización, Business Case, plan vs. real, carga de horas y documentación por fase en <b>una sola fuente de verdad</b>.',
    resultado: 'Diez módulos que reemplazan hojas de cálculo, correos y reportes manuales.',
    etiquetas: ['Gestión de portafolio', 'PMI + Agile', 'KPIs', 'Gobierno de proyectos'],
    portada: '/vistas/inicio.jpg',
    url: '/proyectos/orbit',
    destacado: true,
  },
  {
    id: 'pmp',
    nombre: 'Estudio PMP',
    estado: 'Abierto',
    tipo: 'Material de estudio',
    resumen: 'Mi preparación para el examen PMP con el <b>PMBOK 8</b>: 65 fichas por tema, 81 preguntas situacionales con explicación y un examen con reloj.',
    resultado: 'Puedes usarlo tú también: tu avance se guarda en tu navegador.',
    etiquetas: ['PMBOK 8', 'Examen PMP', 'Preguntas situacionales', 'Aprendizaje continuo'],
    portada: '/vistas/pmp.jpg',
    url: '/proyectos/pmp',
    destacado: false,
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

// Casos reales: problema, qué hice y resultado. Sin montos ni datos internos.
const CASOS = [
  {
    ilu: 'pmo', sector: 'Retail · Multi Top S.A.C.', titulo: 'PMO desde cero',
    cifra: '25', cifraTxt: 'proyectos en portafolio · 17 cerrados por año',
    problema: 'La empresa no tenía una PMO: los proyectos estratégicos avanzaban sin una priorización ni un seguimiento comunes.',
    hice: 'Implementé la PMO, prioricé el portafolio con business cases y llevé el avance a un Comité de Portafolio mensual ante 5 gerencias.',
    resultado: '25 proyectos gestionados en un solo portafolio y 17 cerrados por año.',
  },
  {
    ilu: 'telefono', sector: 'Retail · Operaciones de almacén', titulo: 'Almacenes con equipos móviles',
    cifra: '−50 %', cifraTxt: 'en tiempo de respuesta',
    problema: 'Los operarios de almacén trabajaban sin herramientas móviles, lo que alargaba los tiempos de respuesta.',
    hice: 'Lideré la implementación de equipos móviles para 100 operarios de almacén.',
    resultado: '100 operarios con equipos móviles y 50 % menos tiempo de respuesta.',
  },
  {
    ilu: 'procesos', sector: 'Sector público · Proyecto Especial Legado (MTC)', titulo: 'Centros de vacunación',
    cifra: '+150 %', cifraTxt: 'de disponibilidad de atención',
    problema: 'Centros de vacunación con más de 30,000 atenciones mensuales necesitaban atender a más personas.',
    hice: 'Definí KPIs operativos y rediseñé los layouts de atención junto al equipo de soporte logístico.',
    resultado: '150 % más disponibilidad de atención.',
  },
];

function tarjetaCaso(c, i = 0) {
  return `<article class="caso rev" style="--d:${i * 80}ms">
    <div class="caso-cab"><div class="caso-ilu">${typeof ilu3d === 'function' ? ilu3d(c.ilu) : ''}</div>
      <div><strong>${c.cifra}</strong><span>${c.cifraTxt}</span></div></div>
    <div class="caso-cuerpo">
      <span class="caso-sector">${c.sector}</span>
      <h3>${c.titulo}</h3>
      <dl>
        <dt>Problema</dt><dd>${c.problema}</dd>
        <dt>Qué hice</dt><dd>${c.hice}</dd>
        <dt>Resultado</dt><dd><b>${c.resultado}</b></dd>
      </dl>
    </div>
  </article>`;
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
