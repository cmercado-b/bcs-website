// Rule checks against the brief (1.13-1.17, 2.13-2.17) and link/redirect checks on the running preview.
const BASE = 'http://localhost:4317';
const pages = ['/', '/solutions/', '/services/', '/services/warehousing-staging/', '/services/advanced-exchange/', '/services/depot-repair/',
  '/services/rma-management/', '/services/configuration/', '/services/kitting-consolidation/', '/services/project-management/',
  '/services/custom-critical/', '/services/reverse-logistics/', '/industries/technology/', '/industries/health-care/',
  '/industries/manufacturing/', '/industries/retail/', '/asset-lifecycle/', '/case-studies/', '/case-studies/retail-card-reader-diagnostics/',
  '/about-us/', '/contact/'];
const banned = [/\binstall/i, /on-site/i, /\bonsite\b/i, /technician/i, /\btraining\b/i, /government/i, /defen[cs]e/i, /Technology Deployment/,
  /120K\+/, /50\+/, /99\.9%/, /60,000\+/, /110,000\+/, /1M\+/, /98%/, /over 20 years/i, /source the right assets/i, /Capabilities/,
  /—/, /Ã|Â|â€/, /item undefined/, /Photo to come: (?!.*BCS facility)/, /\belevate/i, /\bunlock/i, /seamless/i, /Project Rollouts/, />Blog</, /Hot Spares/i, /Management Team/i];
let bad = 0;
const links = new Set();
for (const p of pages) {
  const r = await fetch(BASE + p); const html = await r.text();
  if (r.status !== 200) { console.log('STATUS', r.status, p); bad++; }
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  for (const b of banned) if (b.test(text)) { console.log('BANNED', b, 'on', p, '::', text.match(new RegExp('.{0,50}' + b.source + '.{0,50}', 'i'))?.[0]); bad++; }
  const h1 = (html.match(/<h1/g) || []).length; if (h1 !== 1) { console.log('H1 count', h1, p); bad++; }
  if (!/<meta name="description" content="[^"]{30,}/.test(html)) { console.log('no desc', p); bad++; }
  const ctas = html.match(/class="btn[^"]*" href="([^"]+)">Talk to our team/g) || [];
  if (!ctas.length || ctas.some(c => !c.includes('/contact/'))) { console.log('CTA problem', p); bad++; }
  for (const m of html.matchAll(/href="(\/[^"#]*)/g)) links.add(m[1]);
}
for (const l of links) { const r = await fetch(BASE + l, { redirect: 'manual' }); if (r.status !== 200) { console.log('LINK', r.status, l); bad++; } }
const redirects = await (await fetch(BASE + '/redirects.json')).json();
for (const [f, t] of redirects) { const r = await fetch(BASE + f, { redirect: 'manual' });
  const ok = r.status === 301 && r.headers.get('location') === t; if (!ok) { console.log('REDIRECT', f, r.status, r.headers.get('location')); bad++; }
  const d = await fetch(BASE + t); if (d.status !== 200) { console.log('REDIRECT TARGET', t, d.status); bad++; } }
// 1.3 / 1.4 decided: keep /project-rollouts/ and /blog/ live but unlinked. No link to them, and no redirect away from them.
const kept = ['/project-rollouts/', '/blog/'];
for (const k of kept) {
  if ([...links].some(l => l.startsWith(k))) { console.log('LINKED (should be unlinked)', k); bad++; }
  if (redirects.some(([f]) => f.startsWith(k))) { console.log('REDIRECTED (should stay live)', k); bad++; }
}
console.log(`${pages.length} pages, ${links.size} internal links, ${redirects.length} redirects checked. Problems: ${bad}`);
