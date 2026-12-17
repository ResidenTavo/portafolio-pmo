// Íconos 3D brillantes (SVG). Uso: ilu3d('robot' | 'chip' | 'pmo' | 'digital' | 'procesos' | 'nube' | 'chat')
let ilu3dN = 0;
function ilu3d(tipo) {
  const k = 'i3' + (++ilu3dN);
  const g = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${k}${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs = `<defs>
    ${g('v', '#3A5F8F', '#172D4D')}${g('vo', '#24426B', '#0B1A2E')}${g('b', '#4A6E9C', '#24426B')}${g('w', '#FFFFFF', '#ECE6D8')}
    ${g('d', '#2A3F5C', '#0F1B2D')}${g('c', '#D9B977', '#B58A45')}${g('m', '#8FA7C4', '#3A5F8F')}${g('a', '#FDE68A', '#F59E0B')}
    <radialGradient id="${k}o" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#EBD3A3"/><stop offset=".6" stop-color="#B58A45"/><stop offset="1" stop-color="#7E5E2A"/></radialGradient>
    <filter id="${k}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#172D4D" flood-opacity=".25"/></filter>
  </defs>`;
  const brillo = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" opacity=".35"/>`;
  const piso = `<ellipse cx="80" cy="134" rx="52" ry="6" fill="#172D4D" opacity=".10"/>`;
  const f = `url(#${k}`;
  const dib = {
    robot: `${piso}<g filter="${f}s)">
      <rect x="77" y="14" width="6" height="16" rx="3" fill="${f}w)"/><circle cx="80" cy="13" r="7" fill="${f}o)"/>
      <rect x="46" y="96" width="68" height="34" rx="16" fill="${f}w)"/><circle cx="80" cy="112" r="7" fill="${f}v)"/>
      <circle cx="36" cy="66" r="12" fill="${f}vo)"/><circle cx="124" cy="66" r="12" fill="${f}vo)"/>
      <rect x="34" y="28" width="92" height="74" rx="34" fill="${f}w)"/>
      <rect x="44" y="44" width="72" height="42" rx="21" fill="${f}d)"/>
      <ellipse cx="65" cy="65" rx="8" ry="9" fill="#D4AE6E"/><ellipse cx="95" cy="65" rx="8" ry="9" fill="#D4AE6E"/>
      <ellipse cx="63" cy="62" rx="3" ry="3.4" fill="#fff"/><ellipse cx="93" cy="62" rx="3" ry="3.4" fill="#fff"/>
      <path d="M70 76q10 6 20 0" stroke="#D4AE6E" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${brillo(64, 36, 22, 5)}</g>`,
    chip: `${piso}<g stroke="#D4AE6E" stroke-width="2.5" fill="none" stroke-linecap="round">
        <path d="M44 50H24V30M44 90H18M116 50h22V28M116 90h20v18M62 32V16M98 32V18M62 108v14M98 108v16"/></g>
      <g fill="${f}o)"><circle cx="24" cy="28" r="5"/><circle cx="16" cy="90" r="5"/><circle cx="138" cy="26" r="5"/><circle cx="136" cy="110" r="5"/><circle cx="62" cy="14" r="5"/><circle cx="98" cy="16" r="5"/><circle cx="62" cy="124" r="5"/><circle cx="98" cy="126" r="5"/></g>
      <g filter="${f}s)"><rect x="40" y="28" width="80" height="84" rx="18" fill="${f}vo)" transform="translate(0 6)"/>
      <rect x="40" y="28" width="80" height="80" rx="18" fill="${f}v)"/>
      <rect x="52" y="40" width="56" height="56" rx="12" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
      <text x="80" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="28" fill="#fff">IA</text>
      ${brillo(66, 36, 20, 4)}</g>`,
    pmo: `${piso}<g filter="${f}s)">
      <path d="M70 112h20l4 16H66z" fill="${f}w)"/><rect x="54" y="126" width="52" height="6" rx="3" fill="#CBD5E1"/>
      <rect x="18" y="22" width="124" height="92" rx="12" fill="${f}d)"/>
      <rect x="25" y="29" width="110" height="78" rx="6" fill="#F8FAFC"/>
      <rect x="25" y="29" width="110" height="14" rx="6" fill="#E2E8F0"/>
      <rect x="34" y="52" width="46" height="8" rx="4" fill="${f}b)"/><rect x="52" y="66" width="52" height="8" rx="4" fill="${f}c)"/>
      <rect x="44" y="80" width="38" height="8" rx="4" fill="${f}v)"/><rect x="76" y="94" width="48" height="8" rx="4" fill="${f}m)"/>
      <circle cx="132" cy="28" r="15" fill="${f}m)"/><path d="M125 28l5 5 9-10" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    digital: `${piso}<g filter="${f}s)">
      <path d="M58 30a16 16 0 0 1 31-6 13 13 0 0 1 19 12 11 11 0 0 1-2 22H60a14 14 0 0 1-2-28z" fill="${f}c)"/>${brillo(80, 26, 14, 3.5)}
      <path d="M82 54V38m-6 6 6-6 6 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="34" y="66" width="92" height="56" rx="8" fill="${f}d)"/><rect x="40" y="72" width="80" height="44" rx="4" fill="#172D4D"/>
      <rect x="46" y="80" width="26" height="4" rx="2" fill="#D4AE6E"/><rect x="76" y="80" width="18" height="4" rx="2" fill="#9FB4CF"/>
      <rect x="52" y="89" width="34" height="4" rx="2" fill="#D4AE6E"/><rect x="52" y="98" width="22" height="4" rx="2" fill="#E9CF9B"/><rect x="46" y="107" width="30" height="4" rx="2" fill="#D4AE6E"/>
      <path d="M22 122h116l-8 10H30z" fill="${f}w)"/></g>`,
    procesos: `${piso}<g stroke="#94A3B8" stroke-width="3" fill="none" stroke-dasharray="5 5"><path d="M48 52h28M98 52q22 0 22 26M120 98H58"/></g>
      <g filter="${f}s)">
      <rect x="16" y="32" width="40" height="40" rx="11" fill="${f}b)"/>${brillo(32, 38, 10, 3)}
      <rect x="76" y="32" width="40" height="40" rx="11" fill="${f}c)"/>${brillo(92, 38, 10, 3)}
      <rect x="104" y="80" width="40" height="40" rx="11" fill="${f}m)"/>${brillo(120, 86, 10, 3)}
      <rect x="22" y="80" width="40" height="40" rx="11" fill="${f}v)"/>${brillo(38, 86, 10, 3)}
      <path d="M28 52h16M36 44v16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="96" cy="52" r="7" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M116 100l4 4 9-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M34 100h16M42 92l8 8-8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    laptop: `<g filter="${f}s)">
      <rect x="22" y="14" width="116" height="80" rx="9" fill="${f}d)"/><rect x="28" y="20" width="104" height="68" rx="5" fill="#172D4D"/>
      <rect x="36" y="30" width="30" height="5" rx="2.5" fill="#D4AE6E"/><rect x="70" y="30" width="20" height="5" rx="2.5" fill="#9FB4CF"/>
      <rect x="44" y="41" width="40" height="5" rx="2.5" fill="#C9B48C"/><rect x="44" y="52" width="26" height="5" rx="2.5" fill="#E9CF9B"/>
      <rect x="52" y="63" width="34" height="5" rx="2.5" fill="#D4AE6E"/><rect x="36" y="74" width="22" height="5" rx="2.5" fill="#9FB4CF"/>
      <rect x="96" y="46" width="28" height="22" rx="6" fill="${f}v)"/><path d="M106 52l-4 5 4 5M114 52l4 5-4 5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M10 98h140l-10 14H20z" fill="${f}w)"/><rect x="62" y="98" width="36" height="4" rx="2" fill="#DCD2BE"/></g>`,
    tablero: `<g filter="${f}s)">
      <rect x="12" y="20" width="136" height="100" rx="12" fill="${f}vo)"/>
      <rect x="12" y="14" width="136" height="100" rx="12" fill="${f}w)"/>
      <path d="M24 14h112a12 12 0 0 1 12 12v8H12v-8a12 12 0 0 1 12-12z" fill="${f}v)"/>
      <circle cx="25" cy="24" r="3" fill="#D4AE6E"/><circle cx="35" cy="24" r="3" fill="#fff" opacity=".55"/><rect x="96" y="21" width="40" height="6" rx="3" fill="#fff" opacity=".35"/>
      <g stroke="#E6DFD0" stroke-width="1.2"><path d="M52 40v66M76 40v66M100 40v66M124 40v66"/></g>
      <g fill="#DCD2BE"><rect x="20" y="45" width="24" height="6" rx="3"/><rect x="20" y="61" width="20" height="6" rx="3"/><rect x="20" y="77" width="24" height="6" rx="3"/><rect x="20" y="93" width="18" height="6" rx="3"/></g>
      <rect x="52" y="43" width="40" height="10" rx="5" fill="${f}v)"/>
      <rect x="66" y="59" width="46" height="10" rx="5" fill="${f}c)"/>
      <rect x="84" y="75" width="36" height="10" rx="5" fill="${f}b)"/>
      <rect x="104" y="91" width="22" height="10" rx="5" fill="${f}m)"/>
      <path d="M96 38v72" stroke="#B58A45" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="128" y="88" width="14" height="14" rx="2.5" transform="rotate(45 135 95)" fill="${f}o)"/>
      ${brillo(80, 40, 40, 2.5)}
      <circle cx="140" cy="16" r="12" fill="${f}o)"/><path d="M134 16l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    telefono: `<g filter="${f}s)"><rect x="52" y="8" width="58" height="116" rx="12" fill="${f}d)"/><rect x="57" y="14" width="48" height="104" rx="8" fill="#F4F1EA"/>
      <rect x="62" y="22" width="38" height="28" rx="5" fill="${f}v)"/><circle cx="72" cy="32" r="4" fill="#fff" opacity=".8"/><path d="M64 46l9-8 7 5 6-4 12 7" stroke="#fff" stroke-width="2" fill="none"/>
      <rect x="62" y="56" width="38" height="5" rx="2.5" fill="#C9B48C"/><rect x="62" y="65" width="26" height="5" rx="2.5" fill="#DCD2BE"/>
      <rect x="62" y="76" width="17" height="17" rx="4" fill="#D4AE6E"/><rect x="83" y="76" width="17" height="17" rx="4" fill="#C9B48C"/><rect x="62" y="97" width="38" height="12" rx="6" fill="${f}vo)"/></g>`,
    engranaje: `<g filter="${f}s)"><rect x="40" y="30" width="80" height="80" rx="20" fill="${f}w)"/>${brillo(80, 38, 24, 4)}
      <g transform="translate(80 70)" fill="${f}v)"><circle r="18"/>${[0,45,90,135,180,225,270,315].map((r)=>`<rect x="-5" y="-27" width="10" height="12" rx="3" transform="rotate(${r})"/>`).join('')}<circle r="7" fill="#fff"/></g></g>`,
    globo: `<g filter="${f}s)"><rect x="40" y="30" width="80" height="80" rx="20" fill="${f}w)"/>${brillo(80, 38, 24, 4)}
      <g fill="none" stroke="url(#${k}v)" stroke-width="4"><circle cx="80" cy="70" r="24"/><ellipse cx="80" cy="70" rx="11" ry="24"/><path d="M57 62h46M57 78h46"/></g></g>`,
    grafico: `<g filter="${f}s)"><rect x="40" y="30" width="80" height="80" rx="20" fill="${f}w)"/>${brillo(80, 38, 24, 4)}
      <rect x="56" y="74" width="11" height="22" rx="3" fill="#C9B48C"/><rect x="74" y="60" width="11" height="36" rx="3" fill="${f}v)"/><rect x="92" y="48" width="11" height="48" rx="3" fill="${f}vo)"/></g>`,
    nube: `<g filter="${f}s)"><path d="M40 92a22 22 0 0 1 4-44 30 30 0 0 1 56-8 22 22 0 0 1 24 30 16 16 0 0 1-4 22z" fill="${f}v)"/>${brillo(78, 34, 18, 4)}
      <path d="M80 82V54m-10 10 10-10 10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    chat: `<g filter="${f}s)"><path d="M28 30h104a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14H70l-24 20v-20H28a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14z" fill="${f}v)"/>${brillo(76, 36, 30, 4)}
      <circle cx="56" cy="64" r="7" fill="#fff"/><circle cx="80" cy="64" r="7" fill="#fff"/><circle cx="104" cy="64" r="7" fill="#fff"/></g>`,
  };
  const svg = `<svg class="ilu3d" viewBox="0 0 160 140" aria-hidden="true">${defs}${dib[tipo] || ''}</svg>`;
  return ILU3D_B() ? ILU3D_MAPA.reduce((t, [a, b]) => t.split(a).join(b), svg) : svg;
}
// Paleta alternativa (menta · azul petróleo · coral): desactivada
const ILU3D_B = () => false;
const ILU3D_MAPA = [['#3A5F8F', '#1C5A78'], ['#172D4D', '#002941'], ['#24426B', '#0B3F5C'], ['#0B1A2E', '#001B2C'], ['#4A6E9C', '#2C6A88'], ['#ECE6D8', '#DDEFE9'],
  ['#2A3F5C', '#0E3550'], ['#0F1B2D', '#001B2C'], ['#D9B977', '#FE9A9A'], ['#B58A45', '#FD6E6E'], ['#8FA7C4', '#8CC9B9'], ['#EBD3A3', '#FFC9C9'], ['#7E5E2A', '#D94B4B'],
  ['#D4AE6E', '#FE8C8C'], ['#C9B48C', '#8CC9B9'], ['#9FB4CF', '#8CC9B9'], ['#E9CF9B', '#FFB8B8'], ['#DCD2BE', '#BFE0D6'], ['#F4F1EA', '#E9F5F1']];
