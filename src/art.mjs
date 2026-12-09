// Thin-line product drawings used as stand-ins until the product photos exist.
// Product only, no people, no logos, no data on screens (blueprint section 12).
const s = (vb, inner) =>
  `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const art = {
  server: s('0 0 240 180', `
    <path d="M40 60l90-28 70 22v20l-90 28-70-22z"/><path d="M40 60v20l70 22v-20"/><path d="M110 82l90-28"/>
    <path d="M40 86v20l70 22 90-28V80"/><path d="M110 102v26"/>
    <path d="M40 112v20l70 22 90-28v-20"/><path d="M110 128v26"/>
    <g stroke-width="1.2"><path d="M50 72l10 3M50 98l10 3M50 124l10 3"/><path d="M68 77l30 9M68 103l30 9M68 129l30 9" stroke-dasharray="2 3"/></g>
    <circle cx="104" cy="86" r="1.6" fill="currentColor"/><circle cx="104" cy="112" r="1.6" fill="currentColor"/><circle cx="104" cy="138" r="1.6" fill="currentColor"/>`),
  cart: s('0 0 240 180', `
    <rect x="86" y="22" width="72" height="48" rx="4"/><path d="M122 70v12"/><path d="M96 86h52l6 10H90z"/>
    <path d="M90 96h64v14H90z"/><path d="M98 110l-6 40M146 110l6 40"/><path d="M92 128h60"/><rect x="100" y="112" width="44" height="14" rx="2"/>
    <circle cx="90" cy="156" r="6"/><circle cx="154" cy="156" r="6"/><path d="M78 150h24M142 150h24"/>`),
  plc: s('0 0 240 180', `
    <path d="M30 70h180M30 110h180" stroke-width="1.2"/><rect x="30" y="62" width="180" height="56" rx="2" stroke-dasharray="3 4" stroke-width="1"/>
    <rect x="44" y="50" width="38" height="80" rx="4"/><rect x="88" y="50" width="26" height="80" rx="3"/><rect x="120" y="50" width="26" height="80" rx="3"/><rect x="152" y="50" width="26" height="80" rx="3"/>
    <rect x="52" y="60" width="22" height="14" rx="1.5"/><path d="M52 84h22M52 92h14"/>
    <g fill="currentColor" stroke="none"><circle cx="95" cy="62" r="1.8"/><circle cx="101" cy="62" r="1.8"/><circle cx="127" cy="62" r="1.8"/><circle cx="159" cy="62" r="1.8"/><circle cx="165" cy="62" r="1.8"/></g>
    <path d="M94 76h14M94 84h14M94 92h14M126 76h14M126 84h14M126 92h14M158 76h14M158 84h14M158 92h14"/>
    <path d="M94 118v6M101 118v6M108 118v6M126 118v6M133 118v6M140 118v6M158 118v6M165 118v6M172 118v6" stroke-width="1.2"/>`),
  reader: s('0 0 240 180', `
    <path d="M92 30h56a8 8 0 0 1 8 8v104a10 10 0 0 1-10 10H94a10 10 0 0 1-10-10V38a8 8 0 0 1 8-8z"/>
    <rect x="96" y="42" width="48" height="34" rx="3"/>
    <g><rect x="98" y="86" width="12" height="9" rx="2"/><rect x="114" y="86" width="12" height="9" rx="2"/><rect x="130" y="86" width="12" height="9" rx="2"/>
    <rect x="98" y="100" width="12" height="9" rx="2"/><rect x="114" y="100" width="12" height="9" rx="2"/><rect x="130" y="100" width="12" height="9" rx="2"/>
    <rect x="98" y="114" width="12" height="9" rx="2"/><rect x="114" y="114" width="12" height="9" rx="2"/><rect x="130" y="114" width="12" height="9" rx="2"/>
    <rect x="114" y="128" width="12" height="9" rx="2"/></g>
    <path d="M104 152v6h32v-6" /><path d="M60 160h120" stroke-width="1.2"/>`),
  scanner: s('0 0 240 180', `
    <path d="M70 52l60-18a10 10 0 0 1 12 6l6 20a10 10 0 0 1-7 12l-34 10-6 54a10 10 0 0 1-10 9h-6a8 8 0 0 1-8-9l6-52-10 3a8 8 0 0 1-10-6l-2-8a8 8 0 0 1 6-10z"/>
    <path d="M140 40l20-6M146 60l22-6" stroke-width="1.2" stroke-dasharray="3 4"/><path d="M104 92l10-3"/>`),
  box: s('0 0 240 180', `
    <path d="M50 70l70-26 70 26v64l-70 26-70-26z"/><path d="M50 70l70 26 70-26"/><path d="M120 96v64"/><path d="M85 57l70 26v20"/>
    <path d="M140 124l30-11M140 132l20-7" stroke-width="1.2"/>`),
};

// Hero still life: several products and boxes together, no people (slide 9 product image).
export const stillLife = `<svg viewBox="0 0 560 420" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <ellipse cx="290" cy="352" rx="250" ry="34" fill="url(#gFloor)" stroke="none"/>
  <defs><radialGradient id="gFloor"><stop offset="0" stop-color="#1f4fe0" stop-opacity=".14"/><stop offset="1" stop-color="#1f4fe0" stop-opacity="0"/></radialGradient></defs>
  <!-- boxes -->
  <g><path d="M330 150l90-32 90 32v90l-90 32-90-32z" fill="#fff"/><path d="M330 150l90 32 90-32"/><path d="M420 182v90"/><path d="M372 135l90 32v24"/>
  <path d="M440 222l40-14M440 232l26-9" stroke-width="1.2"/></g>
  <g><path d="M350 254l70-25 70 25v70l-70 25-70-25z" fill="#fff"/><path d="M350 254l70 25 70-25"/><path d="M420 279v70"/></g>
  <!-- server stack -->
  <g><path d="M150 214l130-40 110 34v26l-130 40-110-34z" fill="#fff"/><path d="M150 214v26l110 34v-26"/><path d="M260 248l130-40"/>
  <path d="M150 246v26l110 34 130-40v-26" fill="#fff"/><path d="M260 280v26"/>
  <path d="M150 278v26l110 34 130-40v-26" fill="#fff"/><path d="M260 312v26"/>
  <g stroke-width="1.1"><path d="M164 230l14 4M164 262l14 4M164 294l14 4"/><path d="M188 238l50 15M188 270l50 15M188 302l50 15" stroke-dasharray="2 3"/></g>
  <g fill="#1f4fe0" stroke="none"><circle cx="250" cy="257" r="2.2"/><circle cx="250" cy="289" r="2.2"/><circle cx="250" cy="321" r="2.2"/></g></g>
  <!-- card reader -->
  <g transform="translate(70 150) rotate(-6)"><path d="M18 0h52a8 8 0 0 1 8 8v120a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10V8a8 8 0 0 1 8-8z" fill="#fff"/>
  <rect x="22" y="12" width="44" height="34" rx="3"/>
  <g><rect x="24" y="56" width="11" height="9" rx="2"/><rect x="39" y="56" width="11" height="9" rx="2"/><rect x="54" y="56" width="11" height="9" rx="2"/>
  <rect x="24" y="70" width="11" height="9" rx="2"/><rect x="39" y="70" width="11" height="9" rx="2"/><rect x="54" y="70" width="11" height="9" rx="2"/>
  <rect x="24" y="84" width="11" height="9" rx="2"/><rect x="39" y="84" width="11" height="9" rx="2"/><rect x="54" y="84" width="11" height="9" rx="2"/></g></g>
  <!-- handheld scanner -->
  <g transform="translate(250 92) rotate(8)"><path d="M0 30l60-18a10 10 0 0 1 12 6l6 20a10 10 0 0 1-7 12l-34 10-6 50a10 10 0 0 1-10 9h-6a8 8 0 0 1-8-9l6-48-10 3a8 8 0 0 1-10-6l-2-8a8 8 0 0 1 6-10z" fill="#fff"/></g>
</svg>`;
