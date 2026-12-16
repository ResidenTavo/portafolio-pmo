// Ilustraciones isométricas en SVG (las mismas de la página de Orbit), para las tarjetas de servicios.
/* ---------- Maquetas isométricas (SVG) ---------- */
const COS = Math.cos(Math.PI / 6), SIN = Math.sin(Math.PI / 6);
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const tinte = (h, f) => { const m = (v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))); return '#' + rgb(h).map((v) => m(v).toString(16).padStart(2, '0')).join(''); };
const BASE = '#E2E8F0', GRIS = '#CBD5E1';
function maqueta(tipo, color) {
  const U = 13.5, ox = 100, oy = 92, cajas = [];
  const pt = (x, y, z) => [ox + (x - y) * COS * U, oy + (x + y) * SIN * U - z * U];
  const caja = (x, y, z, w, d, h, col = color, op = 1) => cajas.push({ x, y, z, w, d, h, col, op });
  const claro = tinte(color, .55);
  switch (tipo) {
    case 'inicio': caja(-3, -3, 0, 6, 6, .35, BASE); [[-2.4, -2.4, 1.6], [-.6, -2.4, 2.6], [1.2, -2.4, 1.1], [-2.4, -.4, .8], [-.6, -.4, 3.6], [1.2, -.4, 2.0]].forEach(([x, y, h], i) => caja(x, y, .35, 1.2, 1.4, h, i === 4 ? color : claro)); break;
    case 'portafolio': [0, 1, 2, 3].forEach((i) => caja(-2.6 + i * .25, -2.6 + i * .25, i * .95, 5.2 - i * .5, 5.2 - i * .5, .45, i === 3 ? color : tinte(color, .7 - i * .15))); break;
    case 'priorizacion': caja(-3.2, -3.2, 0, 6.4, 6.4, .25, BASE); [[-2.6, -2.6, 1.0, GRIS], [.4, -2.6, 3.8, color], [-2.6, .4, .6, GRIS], [.4, .4, 2.0, claro]].forEach(([x, y, h, c]) => caja(x, y, .25, 2.2, 2.2, h, c)); break;
    case 'business': [[-2.6, -1.4, 1.2], [-1.1, -1.4, 2.0], [.4, -1.4, 2.8], [1.9, -1.4, 4.0]].forEach(([x, y, h], i) => { const n = Math.round(h / .4); for (let k = 0; k < n; k++) caja(x, y, k * .4, 1.2, 1.2, .32, i === 3 ? color : (k % 2 ? claro : tinte(color, .35))); }); break;
    case 'monitoreo': caja(-3.4, -2, 0, 6.8, 4, .2, BASE); [0, 1, 2, 3].forEach((i) => { const p = [2.2, 3.0, 3.6, 2.8][i], q = [2.4, 2.6, 3.4, 1.6][i]; caja(-3 + i * 1.7, -1.4, .2, .7, .9, p, GRIS); caja(-3 + i * 1.7, -.2, .2, .7, .9, q, i === 3 ? '#E11D48' : color); }); break;
    case 'costeo': { const H = [.3, .6, 1, .5, .8, 1.4, .4, .7, 2.8, .9, .5, .6, 1.1, .4, .3, .8, .6, .9, .5, .4]; for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) { const h = H[x * 4 + y]; caja(-3 + x * 1.25, -2.5 + y * 1.25, 0, 1.05, 1.05, h, h > 2 ? color : tinte('#2563EB', .75 - h * .3)); } break; }
    case 'documentos': for (let i = 0; i < 8; i++) caja(-2.2 + i * .26, -1.8 - i * .12, i * .44, 3.2, 4, .12, i === 7 ? color : tinte(color, .8 - i * .07)); break;
    case 'tareas': [-3.2, -1.2, .8, 2.8].forEach((x, i) => caja(x, -1.6, 0, 1.6, 3.2, i === 1 ? 1.6 : i === 0 ? .9 : .45, i < 2 ? color : GRIS)); break;
    case 'solicitudes': [5.4, 4.2, 3.0, 1.8, .9].forEach((w, i) => caja(-w / 2, -w / 2, (4 - i) * .78, w, w, .35, i === 4 ? '#D97706' : tinte(color, .75 - i * .15))); break;
    case 'seguridad': caja(-2.4, -2.4, 0, 4.8, 4.8, .5, BASE); caja(-1, -1, 1.2, 2, 2, 2, color); caja(-2, -2, .5, 4, 4, 3.8, color, .14); break;
  }
  cajas.sort((a, b) => (a.x + a.w / 2 + a.y + a.d / 2 + a.z) - (b.x + b.w / 2 + b.y + b.d / 2 + b.z));
  const f = (p) => p.map((v) => v.toFixed(1)).join(','), poly = (ps) => ps.map(f).join(' ');
  let svg = `<ellipse cx="${ox}" cy="${oy + 34}" rx="80" ry="22" fill="#0F172A" opacity=".05"/>`;
  for (const { x, y, z, w, d, h, col, op } of cajas) {
    const A = pt(x, y, z + h), B = pt(x + w, y, z + h), C = pt(x + w, y + d, z + h), D = pt(x, y + d, z + h);
    const Bb = pt(x + w, y, z), Cb = pt(x + w, y + d, z), Db = pt(x, y + d, z);
    svg += `<polygon points="${poly([D, C, Cb, Db])}" fill="${tinte(col, -.12)}" fill-opacity="${op}"/>`;
    svg += `<polygon points="${poly([C, B, Bb, Cb])}" fill="${tinte(col, -.28)}" fill-opacity="${op}"/>`;
    svg += `<polygon points="${poly([A, B, C, D])}" fill="${tinte(col, .18)}" fill-opacity="${op}"/>`;
    svg += `<polyline points="${poly([D, A, B])}" fill="none" stroke="rgba(255,255,255,.7)" stroke-width=".7"/>`;
  }
  return `<svg class="maqueta" viewBox="0 0 200 160" aria-hidden="true">${svg}</svg>`;
}
