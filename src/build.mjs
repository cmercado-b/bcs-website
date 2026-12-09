import { mkdirSync, writeFileSync, copyFileSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Industry icons: 24px stroke icons, same weight as the rest of the icon set.
const IND_IC = (() => { const w = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  return {
    technology: w('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>'),
    'health-care': w('<rect x="4" y="3" width="16" height="11" rx="2"/><path d="M12 5.8v5.4M9.3 8.5h5.4M8 14v4.5M16 14v4.5M5.5 18.5h13"/><circle cx="7" cy="21" r="1"/><circle cx="17" cy="21" r="1"/>'),
    manufacturing: w('<path d="M3 21V10.5l5 3.2v-3.2l5 3.2v-3.2l5 3.2V4h3v17z"/><path d="M7 17.5h2M11.5 17.5h2M16 17.5h1"/>'),
    retail: w('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="8.5" y="5" width="7" height="5" rx="1"/><path d="M9.5 13.5h.01M12 13.5h.01M14.5 13.5h.01M9.5 16.5h.01M12 16.5h.01M14.5 16.5h.01"/>'),
  }; })();
import * as C from './content.mjs';
const { tbc, tbcBlock, ic, services, svc, industries, stages, solutions, quotes, redirects, PHONE, TEL, EMAIL, PORTAL, ADDRESS } = C;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site');
rmSync(OUT, { recursive: true, force: true });

const CTA = (cls = '') => `<a class="btn ${cls}" href="/contact/">Talk to our team ${ic.arrow}</a>`;
const ind = Object.fromEntries(industries.map(x => [x.slug, x]));

// Logo stand-in until the brand file is supplied (item 15: which logo is current).
const logo = `<svg viewBox="0 0 150 64" aria-hidden="true"><ellipse cx="72" cy="33" rx="66" ry="25" fill="none" stroke="currentColor" stroke-width="3.2" transform="rotate(-9 72 33)"/><text x="72" y="44" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="34" fill="currentColor" letter-spacing="-1">BCS</text></svg>`;

const header = cur => `
<a class="skip" href="#main">Skip to content</a>
<div class="util"><div class="wrap util-in">
  <a href="${TEL}">${ic.phone}${PHONE}</a><span class="sep"></span>
  <a href="${PORTAL}" target="_blank" rel="noopener">Client Portal ${ic.ext}</a>
</div></div>
<header class="nav"><div class="nav-bar">
  <a class="logo" href="/" aria-label="BCS home" style="color:#0b1b3f">${logo}</a>
  <nav aria-label="Main"><ul class="menu">
    <li><a href="/solutions/"${cur === 'solutions' ? ' aria-current="page"' : ''}>Solutions</a></li>
    <li><a href="/services/"${cur === 'services' ? ' aria-current="page"' : ''}>Services</a></li>
    <li class="has-dd${cur === 'industries' ? ' cur' : ''}"><button type="button" aria-expanded="false" aria-controls="dd-ind">Industries ${ic.chev}</button>
      <div class="dd" id="dd-ind">${industries.map(x => `<a href="/industries/${x.slug}/"><span class="ic">${IND_IC[x.slug]}</span><span><b>${x.name}</b><small>${x.card.split('.')[0]}.</small></span></a>`).join('')}</div></li>
    <li><a href="/asset-lifecycle/"${cur === 'lifecycle' ? ' aria-current="page"' : ''}>Asset Lifecycle</a></li>
    <li><a href="/case-studies/"${cur === 'cases' ? ' aria-current="page"' : ''}>Case Studies</a></li>
    <li><a href="/about-us/"${cur === 'about' ? ' aria-current="page"' : ''}>About Us</a></li>
    <li><a href="/contact/"${cur === 'contact' ? ' aria-current="page"' : ''}>Contact</a></li>
  </ul></nav>
  ${CTA('desk')}
  <button class="burger" type="button" data-drawer aria-expanded="false" aria-controls="drawer" aria-label="Open menu">${ic.menu}</button>
</div></header>
<div class="drawer" id="drawer" role="dialog" aria-label="Menu">
  <div class="drawer-top"><a class="logo" href="/" style="color:#0b1b3f">${logo}</a><button class="burger" style="display:grid" type="button" data-drawer aria-label="Close menu">${ic.close}</button></div>
  <nav aria-label="Mobile">
    <a href="/solutions/">Solutions</a><a href="/services/">Services</a>
    <details><summary>Industries</summary>${industries.map(x => `<a href="/industries/${x.slug}/">${x.name}</a>`).join('')}</details>
    <a href="/asset-lifecycle/">Asset Lifecycle</a><a href="/case-studies/">Case Studies</a><a href="/about-us/">About Us</a><a href="/contact/">Contact</a>
  </nav>
  ${CTA()}
  <div class="util-m"><a href="${TEL}">${PHONE}</a><a href="${PORTAL}" target="_blank" rel="noopener">Client Portal (opens in a new tab)</a></div>
</div>`;

const footer = () => `
<footer class="foot">
<svg class="foot-arc" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="250" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 7" opacity=".6"/><circle cx="123" cy="123" r="7"/><circle cx="550" cy="300" r="7"/><circle cx="300" cy="550" r="5"/></svg>
<div class="wrap">
  <div class="foot-top">
    <div class="foot-brand"><a class="logo" href="/" aria-label="BCS home">${logo}</a>
      <p class="about">Asset management and logistics for high-value and high-volume equipment, across every site you run.</p>
      <div class="foot-since"><span class="foot-dot"></span>In business since 1990 · Springdale, Arkansas</div></div>
    <div class="foot-tiles">
      <a class="foot-tile" href="${TEL}"><span class="ft-ic">${ic.phone}</span><span><small>Call us</small><b>${PHONE}</b></span><span class="ft-go">${ic.arrow}</span></a>
      <a class="foot-tile" href="mailto:${EMAIL}"><span class="ft-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg></span><span><small>Email</small><b>${EMAIL}</b></span><span class="ft-go">${ic.arrow}</span></a>
      <a class="foot-tile" href="${PORTAL}" target="_blank" rel="noopener"><span class="ft-ic">${ic.shield}</span><span><small>Existing clients</small><b>Client Portal</b></span><span class="ft-go">${ic.ext}</span></a>
      <a class="btn foot-cta" href="/contact/">Talk to our team<span class="fc-go">${ic.arrow}</span></a>
    </div>
  </div>
  <div class="foot-grid">
    <div><h4>Solutions</h4><ul><li><a href="/solutions/">Solutions</a></li>${solutions.map(s => `<li><a href="/solutions/#${s.id}">${s.name}</a></li>`).join('')}<li><a href="/asset-lifecycle/">Asset Lifecycle</a></li></ul></div>
    <div><h4>Services</h4><ul><li><a href="/services/">All services</a></li>${services.map(s => `<li><a href="/services/${s.slug}/">${s.name}</a></li>`).join('')}</ul></div>
    <div><h4>Industries</h4><ul>${industries.map(x => `<li><a href="/industries/${x.slug}/">${x.name}</a></li>`).join('')}</ul>
      <h4 style="margin-top:30px">Company</h4><ul><li><a href="/case-studies/">Case Studies</a></li><li><a href="/case-studies/retail-card-reader-diagnostics/">Card-reader case study</a></li><li><a href="/about-us/">About Us</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    <div><h4>Headquarters</h4><address class="foot-addr">${ADDRESS.replace(', ', '<br>')}</address>
      <a class="foot-map" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(ADDRESS)}" target="_blank" rel="noopener">Get directions ${ic.ext}</a></div>
  </div>
  <div class="foot-mark" aria-hidden="true">Every asset. Every stage.</div>
  <div class="foot-bot"><span>© 2026 BCS. All rights reserved.</span><span class="foot-legal">Privacy Policy ${tbc(13, 'page to supply')}</span>
    <a class="foot-top-btn" href="#main">Back to top <span>${ic.arrow}</span></a></div>
</div></footer>`;

const page = ({ path, title, desc, cur, body }) => {
  const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="https://www.bcspartner.com${path}">
<link rel="preconnect" href="https://api.fontshare.com" crossorigin><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f%5B%5D=switzer@400,500,600,700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
</head><body>
${header(cur)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/site.js" defer></script>
</body></html>`;
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), forPreview(html));
};

// Preview build for GitHub Pages: BASE=/bcs-website node src/build.mjs
// Prefixes every root-relative link with BASE and keeps the draft out of search engines.
const BASE = (process.env.BASE || '').replace(/\/$/, '');
function forPreview(html) {
  if (!BASE) return html;
  return html.replace(/\b(href|src|action)="\/(?!\/)/g, `$1="${BASE}/`)
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="noindex,nofollow">');
}

const ctaBand = (h = 'Tell us what you need managed.', p = 'Tell us about your equipment and your sites. The right person at BCS will get back to you.') => `
<section class="cta-band"><div class="wrap"><div class="cta-in rv">
  <div><h2>${h}</h2><p>${p}</p><a class="phone-l" href="${TEL}">Or call ${PHONE}</a></div>
  <div>${CTA()}</div>
</div></div></section>`;

const crumbs = list => `<div class="crumbs">${list.map(([h, t]) => h ? `<a href="${h}">${t}</a>` : t).join(' / ')}</div>`;
// Stock photos (Unsplash / Pexels, free licence) stand in until BCS supplies product shots.
// Brand names and screen content were painted out (src/clean-photos.ps1). See src/img/CREDITS.md.
const PHOTOS = {
  hero: 'Warehouse aisle with tall shelving and boxed equipment', technology: 'Front of a rack server with drive bays',
  'health-care': 'Computer workstation on a medical equipment station', manufacturing: 'Programmable logic controller (PLC)',
  retail: 'Card payment terminal', scanner: 'Handheld mobile computer in its charging dock',
  kits: 'Two packed boxes, ready to ship', box: 'Packed boxes on a plain surface',
};
const photo = (key, eager = false) => `<img src="/assets/img/p-${key}.jpg" alt="${PHOTOS[key]}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
const stock = '<span class="phlabel">Stock photo, stand-in</span>';
const svcImg = { 'warehousing-staging': 'kits', 'advanced-exchange': 'scanner', 'depot-repair': 'retail', 'rma-management': 'box', configuration: 'technology', 'kitting-consolidation': 'kits', 'project-management': 'box', 'custom-critical': 'box', 'reverse-logistics': 'kits' };

const phero = ({ eyebrow, h1, lead, crumb, img, label = stock, extra = '' }) => `
<section class="phero"><div class="wrap phero-grid">
  <div>${crumb ? crumbs(crumb) : ''}<div class="eyebrow">${eyebrow}</div><h1>${h1}</h1><p class="lead">${lead}</p>
    <div class="actions">${CTA()}${extra}</div></div>
  <div class="frame photo">${photo(img, true)}${label}</div>
</div></section>`;

const contactForm = (id = 'form') => `
<form class="form" data-form novalidate id="${id}">
  <div class="row"><label><span>Name</span><input name="name" autocomplete="name" required></label>
  <label><span>Company</span><input name="company" autocomplete="organization" required></label></div>
  <label><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
  <label><span>Message</span><textarea name="message" placeholder="Your equipment, how many sites, and what you need help with." required></textarea></label>
  <button class="btn" type="submit">Talk to our team ${ic.arrow}</button>
  ${tbcBlock(14, 'form destination', 'Which inbox receives these messages, and how soon someone replies, is still open with BCS. Until then this form sends nothing.')}
  <div class="form-msg" role="status">${tbcBlock(14, 'not sent', 'Thanks. This draft form is not connected to an inbox yet, so nothing was sent. Please call ' + PHONE + '.')}</div>
</form>`;

const nextSteps = tbcBlock(19, '"What happens next" steps', 'Three short steps beside the form (who replies, how soon, what the first call covers). Waiting for BCS to say yes or no, and the reply time from item 14.');

/* ---------------- JOURNEY ---------------- */
// Homepage "start with what you need": the job in the visitor's words, then the service page that does it.
const NEEDS = [
  ['kitting-consolidation', 'Roll out equipment to many sites', 'One complete kit per site, shipped on schedule.'],
  ['advanced-exchange', 'Replace failed devices fast', 'A working unit ships before the failed one comes back.'],
  ['depot-repair', 'Test and repair returns', 'Find the units with no fault before you pay for repairs.'],
  ['rma-management', 'Handle warranty claims', 'We file and track claims with each manufacturer.'],
  ['warehousing-staging', 'Store and stage stock', 'Secure storage, tagged and tracked unit by unit.'],
  ['reverse-logistics', 'Take back old equipment', 'Equipment recovered from your sites and processed.'],
];

// "Where to next": every page ends with 2-3 onward routes before the contact band, so a visitor who
// is not ready to talk yet still has a next step (blueprint section 8 flows).
const DEST = {
  lifecycle: ['/asset-lifecycle/', 'How it works', 'Asset Lifecycle', 'Seven stages, from delivery to recovery. Start with us at any one.'],
  services: ['/services/', 'All services', 'Services', 'Nine services, each with its own short page.'],
  solutions: ['/solutions/', 'Solutions', 'Rollouts, field support and technical operations', 'Services grouped around the job you need done.'],
  caseStudy: ['/case-studies/retail-card-reader-diagnostics/', 'Case study', 'Card-reader returns', 'How testing returns first found 4 in 10 had no fault.'],
  about: ['/about-us/', 'About BCS', 'Since 1990', 'Who we are, and how a one-man repair service became BCS.'],
  contact: ['/contact/', 'Talk to us', 'Tell us what you need managed', 'A short form, or call ' + PHONE + '.'],
};
const svcDest = slug => { const s = services.find(v => v.slug === slug); return [`/services/${s.slug}/`, 'Service', s.name, s.short]; };
const indDest = slug => { const x = industries.find(v => v.slug === slug); return [`/industries/${x.slug}/`, 'Industry', x.name, x.card]; };
const whereNext = (items, h = 'Where to next') => `
<section class="sec onward"><div class="wrap">
  <div class="onward-head rv"><div class="eyebrow">Keep exploring</div><h2>${h}</h2></div>
  <div class="onward-grid" data-stagger>${items.map(([href, label, title, text]) => `
    <a class="onward-card" href="${href}"><span class="nc-l">${label}</span><b>${title}</b><span class="nc-t">${text}</span><span class="nc-go">${ic.arrow}</span></a>`).join('')}
  </div>
</div></section>`;

/* ---------------- HOME ---------------- */
// Slide 6: one large product photo in an arched, rounded frame, with a thin blue arc and dots across it.
const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(n => +n.toFixed(1));
const arc = (cx, cy, r, a0, a1) => { const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1); return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`; };
const slide6Frame = `<div class="s6">
  <div class="s6-frame">${photo('hero', true)}</div>
  <svg class="s6-arc" viewBox="0 0 600 760" aria-hidden="true">
    <path d="${arc(309, 262, 332, 192, 262)}" fill="none" stroke="#9aa6bf" stroke-width="1.4" stroke-dasharray="3 6"/>
    <path d="${arc(309, 262, 292, -128, 34)}" fill="none" stroke="#1f4fe0" stroke-width="2.2" stroke-linecap="round"/>
    ${[-128, -84, -38, 2, 34].map((a, k) => { const [x, y] = pt(309, 262, 292, a); return `<circle cx="${x}" cy="${y}" r="${k === 0 ? 9 : 7}" fill="#1f4fe0" stroke="#fff" stroke-width="3"/>`; }).join('')}
    ${[202, 234].map(a => { const [x, y] = pt(309, 262, 332, a); return `<circle cx="${x}" cy="${y}" r="3.5" fill="#9aa6bf"/>`; }).join('')}
  </svg>
  ${stock}
</div>`;
const R = 41; // orbit radius in %
const orbit = `<div class="orbit rv" role="img" aria-label="Seven stages around one partner. Start at any stage.">
  <div class="ring"></div><div class="ring2"></div>
  ${stages.map((s, k) => { const a = -90 + k * 360 / stages.length; return `<div class="spoke" style="width:${R - 17}%;transform:rotate(${a}deg) translateX(17%)"></div>`; }).join('')}
  <div class="core"><div><b>One partner.<br>Start anywhere.</b><small>Every stage</small></div></div>
  ${stages.map((s, k) => { const a = (-90 + k * 360 / stages.length) * Math.PI / 180; const x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a);
    return `<a class="node" href="/asset-lifecycle/#${s.id}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"><span class="dot">${ic[s.icon]}</span><span>${s.name}</span></a>`; }).join('')}
</div>`;

page({ path: '/', cur: 'home',
  title: 'BCS | Asset management and logistics for equipment across many sites',
  desc: 'BCS manages high-value and high-volume equipment for organizations with many locations: warehousing, configuration, advanced exchange, depot repair, RMA and reverse logistics.',
  body: `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <div class="eyebrow">Asset management and logistics</div>
    <h1><span class="ln">We manage every asset.</span><span class="ln blue">Every stage.</span></h1>
    <p class="lead">BCS looks after the equipment your business runs on. We store it, set it up, ship it to your sites, swap it when it fails, repair it and take it back. For organizations with high-value or high-volume equipment across many locations.</p>
    <div class="actions">${CTA()}<a class="tlink" href="/asset-lifecycle/">See how it works ${ic.arrow}</a></div>
    <div class="hero-chip"><b>36</b> years in business</div>
    <div class="hero-kit"><span class="hk-l">Equipment we look after</span><div class="hk-row">${[
      ['technology', 'Servers and network gear'], ['health-care', 'Hospital computer carts'],
      ['manufacturing', 'Factory controls (PLCs)'], ['retail', 'POS terminals and card readers'],
    ].map(([s, t]) => `<a href="/industries/${s}/">${t}</a>`).join('')}</div></div>
  </div>
  ${slide6Frame}
</div></section>

<section class="proof" aria-label="BCS in numbers"><div class="wrap"><div class="proof-row">
  <div class="proof-intro"><span class="ring">${ic.shield}</span><p>Trusted to manage critical equipment since 1990.</p></div>
  <div><div class="num">36</div><div class="num-l">years in business</div></div>
  <div><div class="num">800,000</div><div class="num-l">parts managed a year</div><div class="num-s"><span class="tag">To confirm · item 1</span></div></div>
  <div><div class="num">225,000</div><div class="num-l">devices shipped a year on advanced exchange</div><div class="num-s"><span class="tag">To confirm · item 1</span></div></div>
</div></div></section>

<section class="sec" id="industries"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Find where you fit</div><h2>Built for equipment that has to keep working.</h2>
    <p>Start with your industry, or with the job you need done. Each one has its own page that says exactly what we do.</p></div>
  <div class="ind-grid" data-stagger>${industries.map(x => `
    <a class="ind" href="/industries/${x.slug}/"><div class="ph">${photo(x.slug)}</div>
      <div class="ind-body"><h3>${x.name}</h3><p>${x.card}</p><span class="more">Explore ${x.name} ${ic.arrow}</span></div></a>`).join('')}
  </div>
  <div class="needs rv">
    <div class="needs-head"><h3>Or start with what you need</h3><p>Pick the job. We'll show you how it works.</p></div>
    <div class="needs-grid">${NEEDS.map(([slug, t, s]) => { const sv = services.find(v => v.slug === slug);
      return `<a class="need" href="/services/${slug}/"><span class="need-ic">${ic[sv.icon]}</span><span class="need-t"><b>${t}</b><small>${s}</small></span><span class="need-go">${ic.arrow}</span></a>`; }).join('')}</div>
    <div class="needs-foot">${CTA()}<p>Not sure where you fit? Tell us about your equipment, or call <a href="${TEL}">${PHONE}</a>.</p></div>
  </div>
</div></section>

<section class="sec chapter" id="challenge"><div class="wrap ch-grid">
  <div class="rv">
    <div class="ch-label"><span class="n">The challenge</span></div>
    <h2>Many vendors. Many sites. One team stretched thin<span class="dot">.</span></h2>
    <p class="ch-text">Your equipment comes from many vendors and lands at hundreds of locations. It fails, it ages, and each brand has its own warranty rules.</p>
    <ul class="ch-list"><li>Thousands of boxes to sort into one kit per site.</li><li>Failed devices to swap fast, and claims to file with each manufacturer.</li><li>Returns that turn out to have no fault at all.</li></ul>
    <a class="tlink" href="#cover">See what we cover ${ic.arrow}</a>
  </div>
  <div class="frame photo ch-photo rv" style="--d:.1s">${photo('box')}${stock}</div>
</div></section>

<section class="sec" id="cover"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">What we cover</div><h2>Start with us at any stage.</h2>
    <p>Use one service or all of them. Add the rest when it suits you.</p></div>
  <div class="cover-grid">
    ${orbit}
    <div>
      <div class="cover-list" data-stagger>${stages.map(s => `<a class="cov" href="/asset-lifecycle/#${s.id}"><h3>${s.name}</h3><p>${s.text}${s.item ? ` ${tbc(s.item, 'recycling?')}` : ''}</p></a>`).join('')}</div>
      <div class="actions after rv"><a class="tlink" href="/asset-lifecycle/">Explore the asset lifecycle ${ic.arrow}</a><a class="tlink" href="/services/">See all nine services ${ic.arrow}</a></div>
    </div>
  </div>
</div></section>

<section class="sec help" id="how-we-help"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">How we help</div><h2>A neutral third party between you and your manufacturers.</h2>
    <p>We act as an agent on behalf of the customer. We deal with each manufacturer, run the exchange program and report what is really failing.</p></div>
  <div class="help-grid">
    <div class="help-items" data-stagger>
      <div class="hi"><span class="ic">${ic.doc}</span><div><h3>Warranty claims with every manufacturer</h3><p>We pre-screen, ship and follow up each claim, in or out of warranty, so you get the value you are owed.</p></div></div>
      <div class="hi"><span class="ic">${ic.swap}</span><div><h3>Advanced exchange</h3><p>A working replacement ships before the failed device comes back.</p>
        <p class="example">For equipment such as refrigeration compressors, we don't repair it. We manage the exchange and the warranty claim.</p></div></div>
      <div class="hi"><span class="ic">${ic.chart}</span><div><h3>Failure-rate and stock reports</h3><p>You see failure rates and usage across your sites, so you can spot trends before they cost you.</p>
        <div style="margin-top:12px">${tbc(19, 'sample report: include an anonymized one?')}</div></div></div>
    </div>
    <div class="case-card rv" style="--d:.1s">
      <div class="eyebrow line">Case study · Retail</div>
      <div class="big">4 in 10</div>
      <h3>returned card readers had no fault.</h3>
      <p>We tested a retailer's returned card readers before they went to the manufacturer. Only the faulty ones were sent on.</p>
      ${tbcBlock(4, 'cost figures', 'Cost per device at the manufacturer, cost per device at BCS, and total saved.')}
      <a class="tlink" href="/case-studies/retail-card-reader-diagnostics/">Read the case study ${ic.arrow}</a>
    </div>
  </div>
  <div class="after rv">${CTA()}</div>
</div></section>

<section class="sec" id="testimonials"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Testimonials</div><h2>In our customers' words.</h2></div>
  <div class="quotes" data-stagger>${quotes.map(([q, a]) => `<figure class="q">${ic.quote}<blockquote>${q}</blockquote><figcaption>${a}</figcaption></figure>`).join('')}</div>
</div></section>

<section class="sec" id="contact" style="padding-top:20px"><div class="wrap contact-grid">
  <div class="contact-side rv"><div class="eyebrow">Contact</div><h2>Talk to our team.</h2>
    <p style="color:var(--mute);font-size:18px;margin-top:16px">Tell us about your equipment and your sites. Prefer the phone? Call us.</p>
    <a class="phone" href="${TEL}"><span class="ic">${ic.phone}</span>${PHONE}</a>
    ${nextSteps}
  </div>
  <div class="rv" style="--d:.1s">${contactForm('home-form')}</div>
</div></section>` });

/* ---------------- SOLUTIONS ---------------- */
page({ path: '/solutions/', cur: 'solutions',
  title: 'Solutions: rollouts, field support and technical operations | BCS',
  desc: 'Rollout support with staging, kitting and configuration for multi-site projects, plus field support and technical operations for equipment across many locations.',
  body: `${phero({ eyebrow: 'Solutions', h1: 'Rollouts, field support and technical operations', crumb: [['/', 'Home'], [null, 'Solutions']],
    lead: 'BCS groups its nine services into three solutions, each built around a job you need done. Pick the one that matches your project, or combine them.', img: 'kits' })}
<section class="sec" style="padding-top:30px"><div class="wrap">
  ${solutions.map(s => `<div class="sol rv" id="${s.id}">
    <div><div class="eyebrow">Solution</div><h2>${s.name}</h2>${s.item20 ? `<p style="margin-top:12px">${tbc(20, '"Technical Operations" or "Technical Services"?')}</p>` : ''}</div>
    <div><p style="font:600 20px/1.45 var(--b);color:var(--navy)">${s.lead}</p><p style="color:var(--mute)">${s.text}</p>
      <div class="links">${s.svcs.map(k => `<a class="chip" href="/services/${k}/">${svc[k].name} ${ic.arrow.replace('<svg', '<svg width="14" height="14"')}</a>`).join('')}</div></div>
  </div>`).join('')}
</div></section>
${whereNext([DEST.services, DEST.lifecycle, DEST.caseStudy])}
${ctaBand()}` });

/* ---------------- SERVICES LIST ---------------- */
page({ path: '/services/', cur: 'services',
  title: 'Equipment lifecycle services: all nine | BCS',
  desc: 'Nine equipment lifecycle services: warehousing and staging, advanced exchange, depot repair, RMA management, configuration, kitting, project management, custom critical and reverse logistics.',
  body: `${phero({ eyebrow: 'Services', h1: 'Equipment lifecycle services', crumb: [['/', 'Home'], [null, 'Services']],
    lead: 'Nine services that cover your equipment from the day it arrives to the day it is recovered. Use one, or let us run them together.', img: 'technology' })}
<section class="sec" style="padding-top:30px"><div class="wrap"><div class="svc-list" data-stagger>
  ${services.map(s => `<a class="svc-row" id="${s.anchor}" href="/services/${s.slug}/"><span class="ic">${ic[s.icon]}</span>
    <div><span class="grp">${s.group}</span><h3>${s.name}</h3><p>${s.short}</p></div><span class="more">Learn more ${ic.arrow}</span></a>`).join('')}
</div>
<p style="margin-top:26px;color:var(--mute);font-size:15px">Spelling of "Advanced Exchange": ${tbc(20, '"Advanced Exchange" or "Advanced Exchanges"?')}</p>
</div></section>
${whereNext([DEST.lifecycle, DEST.solutions, DEST.caseStudy])}
${ctaBand()}` });

/* ---------------- SERVICE PAGES ---------------- */
for (const s of services) {
  const related = services.filter(x => x.group === s.group && x.slug !== s.slug).slice(0, 3);
  page({ path: `/services/${s.slug}/`, cur: 'services',
    title: `${s.title} | ${s.name} | BCS`, desc: s.lead.slice(0, 155),
    body: `${phero({ eyebrow: `Service · ${s.group}`, h1: s.name, crumb: [['/', 'Home'], ['/services/', 'Services'], [null, s.name]], lead: s.lead, img: svcImg[s.slug] })}
${s.facts ? `<section style="padding:0 0 20px"><div class="wrap"><div class="stat-strip rv">${s.facts.map(f => `<div class="stat"><div class="num">${f.n}</div><div class="num-l">${f.l}</div>${f.item ? `<div class="num-s"><span class="tag">To confirm · item ${f.item}</span></div>` : ''}</div>`).join('')}</div></div></section>` : ''}
${s.flow ? `<section class="sec" style="padding:60px 0 0"><div class="wrap"><div class="sec-head rv"><div class="eyebrow">How it works</div><h2 style="font-size:32px">${s.slug === 'advanced-exchange' ? 'What happens when a device fails' : 'How we run your project'}</h2></div>
  <ol class="flow" data-stagger>${s.flow.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ol></div></section>` : ''}
<section class="sec" style="padding-top:60px;padding-bottom:40px"><div class="wrap"><div class="cols2">
  ${s.blocks.map(b => `<div class="panel rv"><h2>${b.h}</h2>${b.list ? `<ul class="ticks">${b.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}${b.p ? `<p>${b.p}</p>` : ''}${b.html || ''}${b.link ? `<a class="tlink" href="${b.link[0]}">${b.link[1]} ${ic.arrow}</a>` : ''}</div>`).join('')}
</div>
  ${related.length ? `<div class="rv" style="margin-top:50px"><div class="eyebrow">Also in ${s.group}</div><div class="links" style="display:flex;flex-wrap:wrap;gap:10px">${related.map(r => `<a class="chip" href="/services/${r.slug}/">${r.name}</a>`).join('')}<a class="chip" href="/services/">All services</a></div></div>` : ''}
</div></section>
${whereNext([...services.filter(v => v.group === s.group && v.slug !== s.slug).slice(0, 2).map(v => svcDest(v.slug)), DEST.about], 'Related to ' + s.name)}
${ctaBand()}` });
}

/* ---------------- INDUSTRY PAGES ---------------- */
for (const x of industries) {
  page({ path: `/industries/${x.slug}/`, cur: 'industries',
    title: `${x.title} | BCS`, desc: x.lead.slice(0, 155),
    body: `${phero({ eyebrow: `Industries · ${x.name}`, h1: x.h1, crumb: [['/', 'Home'], [null, 'Industries'], [null, x.name]], lead: x.lead, img: x.slug })}
<section class="sec" style="padding-top:40px"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Your equipment</div><h2>What we do with it.</h2>
    <p>Where we do the hands-on work, and where we manage the process with the manufacturer.</p></div>
  <div class="cols2">
    <div class="panel hl rv"><h2>What BCS does hands-on</h2><p>We stage, configure, test, repair, exchange and recover it.</p><ul class="ticks">${x.hands.map(l => `<li>${l}</li>`).join('')}</ul></div>
    <div class="panel rv" style="--d:.08s"><h2>What BCS manages with the manufacturer</h2>${x.proc
      ? `<p>We manage the exchange, the logistics and the warranty claim. We don't repair, test or configure it.</p><ul class="ticks proc">${x.proc.map(l => `<li>${l}</li>`).join('')}</ul>`
      : `<p>For equipment we don't repair, we can still manage the exchange, the logistics and the warranty claim with the manufacturer. Ask our team what applies to yours.</p>`}</div>
  </div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Example</div><h2>${x.caseStudy ? 'Proof from a retail program.' : `A ${x.name.toLowerCase()} example.`}</h2></div>
  ${x.caseStudy ? `<a class="casecard rv" href="/case-studies/retail-card-reader-diagnostics/"><div class="ph">${photo('retail')}</div>
    <div class="body"><div class="eyebrow line">Case study · Retail</div><div class="big">4 in 10</div><h3>returned card readers had no fault.</h3><p style="color:var(--mute);margin-top:10px">We tested returns before they went to the manufacturer, so only faulty readers were sent on.</p><span class="more">Read the case study ${ic.arrow}</span></div></a>`
  : `<div class="rv">${tbcBlock(x.example, `${x.name} example`, `One real example: the equipment and what BCS did, without naming the customer. So far BCS has named "networking gear, PCs" for ${x.name.toLowerCase()}.`)}</div>`}
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Services for ${x.name}</div><h2>Where most ${x.name.toLowerCase()} customers start.</h2></div>
  <div class="svc-list" data-stagger>${x.svcs.map(k => { const s = svc[k]; return `<a class="svc-row" href="/services/${s.slug}/"><span class="ic">${ic[s.icon]}</span><div><h3>${s.name}</h3><p>${s.short}</p></div><span class="more">Learn more ${ic.arrow}</span></a>`; }).join('')}</div>
</div></section>
${whereNext([DEST.lifecycle, svcDest(x.svcs[0]), x.caseStudy ? DEST.caseStudy : DEST.about], 'Next for ' + x.name.toLowerCase() + ' teams')}
${ctaBand(`Running ${x.name.toLowerCase()} equipment across many sites?`)}` });
}

/* ---------------- ASSET LIFECYCLE ---------------- */
page({ path: '/asset-lifecycle/', cur: 'lifecycle',
  title: 'Asset lifecycle management | BCS',
  desc: 'Asset lifecycle management covers your equipment from arrival to recovery. With BCS you can start at any stage: deployment support, storage, configuration, support, repair, recovery or replacement.',
  body: `${phero({ eyebrow: 'Asset lifecycle', h1: 'Asset lifecycle management, from any starting point', crumb: [['/', 'Home'], [null, 'Asset Lifecycle']],
    lead: 'Asset lifecycle management means one partner looks after your equipment from the day it arrives to the day it is recovered. You can start with us at any stage and add the rest when it suits you.', img: 'scanner' })}
<section class="sec" style="padding-top:30px"><div class="wrap cover-grid">
  ${orbit}
  <div class="rv"><div class="eyebrow">Not a fixed sequence</div><h2>Every stage connects to one partner.</h2>
    <p style="color:var(--mute);font-size:18px;margin-top:16px">Some customers start with advanced exchange. Others start with a rollout, or with returns that keep coming back with no fault. Each stage works on its own and links to the rest.</p>
    <p style="color:var(--mute);font-size:18px">What we do depends on the equipment. Where we don't repair it ourselves, we manage the exchange and the warranty claim with the manufacturer.</p></div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="stage-cards" data-stagger>
  ${stages.map(s => `<div class="stage-card" id="${s.id}"><div class="top"><span class="ic">${ic[s.icon]}</span><h3>${s.name}</h3></div><p>${s.text}</p>
    ${s.item ? `<p>${tbc(s.item, 'recycling or disposal: does BCS do it, or recover only?')}</p>` : ''}
    <div class="links">${s.svcs.map(k => `<a class="chip" href="/services/${k}/">${svc[k].name}</a>`).join('')}</div></div>`).join('')}
</div></div></section>
${whereNext([DEST.services, DEST.caseStudy, DEST.about])}
${ctaBand('Start at the stage that matters most.')}` });

/* ---------------- CASE STUDIES ---------------- */
page({ path: '/case-studies/', cur: 'cases',
  title: 'Case studies | BCS',
  desc: 'How BCS manages equipment for organizations with many locations. Case study: cutting no-fault-found returns on card readers.',
  body: `${phero({ eyebrow: 'Case studies', h1: 'Case studies', crumb: [['/', 'Home'], [null, 'Case Studies']],
    lead: 'Real programs, described without naming the customer. Each one shows what we did and what changed.', img: 'retail' })}
<section class="sec" style="padding-top:30px"><div class="wrap">
  <a class="casecard rv" href="/case-studies/retail-card-reader-diagnostics/"><div class="ph">${photo('retail')}</div>
    <div class="body"><div class="eyebrow line">Retail · Depot repair · RMA</div><h2 style="font-size:32px">Cutting no-fault-found returns on card readers</h2><div class="big">4 in 10</div><p style="color:var(--mute)">returned card readers had no fault once we tested them.</p><span class="more">Read the case study ${ic.arrow}</span></div></a>
</div></section>
${whereNext([indDest('retail'), svcDest('depot-repair'), DEST.about])}
${ctaBand()}` });

page({ path: '/case-studies/retail-card-reader-diagnostics/', cur: 'cases',
  title: 'Cutting no-fault-found returns on card readers | Case study | BCS',
  desc: 'BCS tested a retailer\'s returned card readers before they went to the manufacturer and found that 4 in 10 had no fault.',
  body: `${phero({ eyebrow: 'Case study · Retail', h1: 'Cutting no-fault-found returns on card readers', crumb: [['/', 'Home'], ['/case-studies/', 'Case Studies'], [null, 'Card readers']],
    lead: `A retailer was sending failed card readers straight back to the manufacturer. We tested the returns first and found that 4 in 10 had no fault.`, img: 'retail' })}
<section style="padding:0 0 10px"><div class="wrap"><div class="facts rv">
  <div class="stat"><div class="num">4 in 10</div><div class="num-l">returned readers had no fault</div></div>
  <div class="stat"><div class="num-l">Customer</div><div style="margin-top:8px">${tbc(4, 'how to describe them, e.g. "a national retailer"')}</div></div>
  <div class="stat"><div class="num-l">Total saved</div><div style="margin-top:8px">${tbc(4, 'figure needed')}</div></div>
</div></div></section>
<section class="sec" style="padding-top:60px"><div class="wrap prose rv">
  <h2>The challenge</h2>
  <p>Store card readers that seemed to fail went back to the manufacturer under warranty. Every return cost money and time, and nobody knew how many were really broken.</p>
  <h2>What we did</h2>
  <ul class="ticks"><li>Received the returned readers at our depot</li><li>Tested each one</li><li>Sent only the faulty readers to the manufacturer, and managed the claim</li><li>Put working readers back into the spare pool</li><li>Reported failure rates, so the retailer could see trends</li></ul>
  <h2>The result</h2>
  <p>4 in 10 returned card readers had no fault. Those readers went back into service instead of to the manufacturer.</p>
  ${tbcBlock(4, 'cost figures', 'Cost per device at the manufacturer · cost per device at BCS · total saved.')}
  <h2>Services used</h2>
  <div style="display:flex;flex-wrap:wrap;gap:10px"><a class="chip" href="/services/depot-repair/">Reconditioning & Depot Repair</a><a class="chip" href="/services/rma-management/">RMA Management</a><a class="chip" href="/services/advanced-exchange/">Advanced Exchange</a><a class="chip" href="/industries/retail/">Retail</a></div>
</div></section>
${whereNext([indDest('retail'), svcDest('depot-repair'), DEST.lifecycle])}
${ctaBand('Seeing returns with no fault?')}` });

/* ---------------- ABOUT ---------------- */
page({ path: '/about-us/', cur: 'about',
  title: 'About BCS | Asset management and logistics since 1990',
  desc: 'Founded in 1990 as a one-man computer repair service, BCS now manages high-value and high-volume equipment for organizations across many locations.',
  body: `${phero({ eyebrow: 'About us', h1: 'About BCS', crumb: [['/', 'Home'], [null, 'About Us']],
    lead: 'BCS manages equipment for organizations that run a lot of it across many locations. We started in 1990 as a one-man computer repair service.', img: 'kits', label: '<span class="phlabel">Stand-in: BCS facility photo to come</span>' })}
<section style="padding:0 0 10px"><div class="wrap"><div class="stat-strip rv">
  <div class="stat"><div class="num">36</div><div class="num-l">years in business (founded 1990)</div></div>
  <div class="stat"><div class="num">75,000 ft²</div><div class="num-l">warehouse</div><div class="num-s"><span class="tag">To confirm · item 6</span></div></div>
</div></div></section>
<section class="sec" style="padding-top:60px"><div class="wrap cols2">
  <div class="prose rv"><h2>History</h2>
    <p>Founded in 1990, BCS grew from a small one-man computer repair service into an organization with a broad range of services. From the start, BCS earned a reputation for getting the job done and for looking after its customers.</p>
    <p>Our roots are in technology, logistics, warehousing and project management. Today most of our work is for retail, and we serve technology, health care and manufacturing too.</p>
    <h2>How we work</h2>
    <p>We act as a neutral third party, an agent on behalf of the customer between you and each manufacturer. We manage warranty claims, run exchange programs and report failure rates and usage, so you can see what is really going on with your equipment.</p></div>
  <div class="rv" style="display:grid;gap:18px;align-content:start">
    <div class="frame photo" style="aspect-ratio:4/3">${photo('kits')}<span class="phlabel">Stand-in: BCS facility photo to come</span></div>
    ${tbcBlock(8, 'service area', 'Which area BCS serves is still open. Today\'s site lists one address, in Springdale, Arkansas.')}
    ${tbcBlock(15, 'company name', 'How the copy names the company ("BCS", "BCS Partners" or "BCS Partner") and which logo is current. This draft uses "BCS".')}
  </div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head rv"><div class="eyebrow">Testimonials</div><h2>In our customers' words.</h2></div>
  <div class="quotes" data-stagger>${quotes.map(([q, a]) => `<figure class="q">${ic.quote}<blockquote>${q}</blockquote><figcaption>${a}</figcaption></figure>`).join('')}</div>
</div></section>
${whereNext([DEST.services, DEST.caseStudy, DEST.lifecycle])}
${ctaBand()}` });

/* ---------------- CONTACT ---------------- */
page({ path: '/contact/', cur: 'contact',
  title: 'Contact BCS | Talk to our team',
  desc: `Talk to the BCS team about your equipment and your sites. Call ${PHONE} or send a short message.`,
  body: `
<section class="sec" style="padding-top:70px"><div class="wrap contact-grid">
  <div class="contact-side">${crumbs([['/', 'Home'], [null, 'Contact']])}<div class="eyebrow">Contact</div><h1 style="font-size:clamp(38px,4.6vw,60px)">Talk to our team</h1>
    <p style="color:var(--mute);font-size:19px;margin-top:20px">Tell us about your equipment and your sites, and the right person at BCS will get back to you. Prefer the phone? Call us.</p>
    <a class="phone" href="${TEL}"><span class="ic">${ic.phone}</span>${PHONE}</a>
    <dl><dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd><dt>Address</dt><dd>${ADDRESS}</dd><dt>Customers</dt><dd><a href="${PORTAL}" target="_blank" rel="noopener">Client Portal</a> (opens in a new tab)</dd></dl>
    ${tbcBlock(8, 'contact details', 'Address and phone number are from today\'s site. Waiting for BCS to confirm they are still correct.')}
    <div style="margin-top:14px">${nextSteps}</div>
  </div>
  <div>${contactForm('contact-form')}</div>
</div></section>
${whereNext([DEST.lifecycle, DEST.caseStudy, DEST.services], 'Not ready to talk yet?')}` });

/* ---------------- ASSETS + REDIRECTS ---------------- */
mkdirSync(join(OUT, 'assets'), { recursive: true });
copyFileSync(join(ROOT, 'src', 'site.css'), join(OUT, 'assets', 'site.css'));
copyFileSync(join(ROOT, 'src', 'site.js'), join(OUT, 'assets', 'site.js'));
mkdirSync(join(OUT, 'assets', 'img'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'src', 'img')).filter(f => f.startsWith('p-'))) copyFileSync(join(ROOT, 'src', 'img', f), join(OUT, 'assets', 'img', f));

// Apache (.htaccess, the live host runs WordPress + PHP) and Netlify/Cloudflare Pages (_redirects).
writeFileSync(join(OUT, '.htaccess'), `# 301 redirects, blueprint section 10
RewriteEngine On
${redirects.map(([f, t]) => `RewriteRule ^${f.slice(1).replace(/\./g, '\\.')}$ ${t} [R=301,L]`).join('\n')}
`);
writeFileSync(join(OUT, '_redirects'), redirects.map(([f, t]) => `${f} ${t} 301`).join('\n') + '\n');
writeFileSync(join(OUT, 'redirects.json'), JSON.stringify(redirects, null, 1));

if (BASE) {
  // GitHub Pages has no server redirects: stand in with small forwarding pages at the old URLs.
  for (const [f, t] of redirects) {
    const isHtml = /\.html?$/i.test(f);
    if (/\.[a-z0-9]+$/i.test(f) && !isHtml) continue; // .php etc. cannot be served as HTML on Pages
    const file = isHtml ? join(OUT, f) : join(OUT, f, 'index.html');
    if (existsSync(file)) continue;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Moved</title><meta http-equiv="refresh" content="0;url=${BASE}${t}"><link rel="canonical" href="${BASE}${t}"></head><body><p>This page has moved to <a href="${BASE}${t}">${t}</a>.</p></body></html>`);
  }
  writeFileSync(join(OUT, '.nojekyll'), '');
  writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  writeFileSync(join(OUT, '404.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found | BCS</title><link rel="stylesheet" href="${BASE}/assets/site.css"></head><body><main class="wrap" style="padding:120px 24px"><h1>Page not found.</h1><p style="margin:18px 0 28px">This page is not part of the preview.</p><a class="btn" href="${BASE}/">Go to the home page</a></main></body></html>`);
}
console.log('Built', OUT, BASE ? `(preview, base ${BASE})` : '');
