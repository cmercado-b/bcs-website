# BCS website rebuild (bcspartner.com)

Working build of the new BCS site, following the UX blueprint (section 10 page list) and the Hero Concept V2 slides.
Status: draft for internal review. Yellow dashed boxes mark open questions from blueprint section 13. Do not fill them in without BCS.

## View it

Needs Node 18 or later. No packages to install.

```
node src/build.mjs      # writes the site to site/
node src/serve.mjs      # serves it at http://localhost:4317 with the 301 redirects
node src/check.mjs      # rule, link and redirect checks (run while the server is up)
```

The built pages are already committed in `site/`. They use root-relative links, so open them through `serve.mjs`, not by double-clicking the files.

## Where things are

| Path | What |
|---|---|
| `src/content.mjs` | All copy and data: services, industries, lifecycle stages, quotes, redirects |
| `src/build.mjs` | Page templates; generates `site/` plus `.htaccess` and `_redirects` |
| `src/site.css`, `src/site.js` | Design system, menu, drawer, form, scroll motion |
| `src/check.mjs` | Banned terms, one H1, meta descriptions, CTA targets, links, redirects |
| `src/img/` | Stock photo stand-ins and their sources (`CREDITS.md`) |
| `DECISIONS.md` | What has been decided and what is still open |

## Pages (21)

Home · Solutions · Services + 9 service pages · Industries: Technology, Health Care, Manufacturing, Retail · Asset Lifecycle · Case Studies + card-reader case study · About Us · Contact.
