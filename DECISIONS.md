# BCS rebuild: decisions

## Decided

- **1.3 Project Rollouts (`/project-rollouts/`): keep, unlinked.** Leave the page published on the live site. Remove it from the menu, the footer and every internal link. Do not redirect it. Keep it out of the XML sitemap so it is not promoted.
- **1.4 Blog (`/blog/`): keep, unlinked.** Same as above: published, not in the menu or footer, not linked, not redirected. Existing posts stay at their URLs.
- **Photos:** free stock photos as labelled stand-ins until BCS supplies product shots (see `src/img/CREDITS.md`).
- **Hero:** slide 6 arched frame with blue arc and dots.

`node src/check.mjs` fails if any page links to either kept page or if a redirect is added for them.

Update 9 Dec 2026: a crawl of the live site shows `/project-rollouts/` and `/blog/` already return 404, so there is nothing to keep. The check stays in place in case BCS restores either page.

## Still open

- `/customer_form.php`: an old service request form that is still live and indexed by Google. Ask BCS whether customers still use it and where its requests go before redirecting it to `/contact/`.

- Blueprint section 13 items shown as yellow placeholders on the pages (figures in item 1, form inbox in item 14, and others).
- Build target: settled 9 Dec 2026, it goes on WordPress. Favicon, share previews, sitemap and analytics come from WordPress and its SEO plugin, so the static build does not add them. The contact form becomes a WordPress form (item 14 still decides where it sends). The redirects go into WordPress or .htaccess.
