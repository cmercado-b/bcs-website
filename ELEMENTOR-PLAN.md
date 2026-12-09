# BCS on WordPress: Elementor build plan (draft, for agreement)

Target: aiavvcbxseqczg.projectwebtec6.com
Found on the site (public page code, 9 Dec 2026): WordPress 7.0.9, Elementor 4.4.3, Elementor Pro, Hello Elementor child theme, Site Kit #3020. Also installed: JetMenu, JetEngine, JetTabs, JetPopup, JetSmartFilters, JetSearch, JetTricks, JetBlocks, ElementsKit Lite, Sticky Header Effects, Make Column Clickable, Gradient Button, Cookie Notice, Contact Forms Anti-Spam.
Checked in wp-admin (signed in, read only): Elementor Pro 4.1.2 active; Containers on; Theme Builder, Custom Fonts and an "Atomic Editor" settings tab present. Rank Math and Redirection installed but switched off. JetFormBuilder also installed.
The site is a Webtec starter: pages such as Home, About Us, Services, Contact, Project Rollouts, Blog, Careers, Pricing, FAQ and test pages, plus existing Theme Builder headers (Sticky Header, Transparent Header, Careers-Account Header) and Footer [Main Template].

## Proposed decisions

- Classic Elementor + Pro widgets, not the Atomic (v4) editor: the classic set has the Form, Menu, Testimonial Carousel and Counter widgets this site needs.
- Build new pages and a new BCS header and footer as drafts. Old starter pages and templates stay untouched until the switch, then get unpublished, not deleted.
- Replace the Site Kit's global colors and fonts with the BCS set (this restyles the old starter pages too, which is fine since they are being replaced).
- Turn on Rank Math (titles, descriptions, sitemap) and Redirection (the 13 redirects) at launch, outside Elementor.

## Rules

1. Elementor and Elementor Pro widgets only. No Jet, ElementsKit or other add-on widgets.
2. No HTML widget and no custom code where a native widget can do it. The few graphics Elementor cannot draw (the blue arc, the lifecycle wheel) go in as SVG files through the Image widget.
3. Every color and font comes from Elementor's own global settings (Elementor editor > Site Settings > Global Colors and Global Fonts, stored in the Elementor Site Kit). Not WordPress settings, not the theme Customizer. No one-off hex codes or font sizes on widgets.
4. Flexbox containers for every layout. Spacing and widths set once per pattern, then reused through saved templates.

## Elementor global settings (Elementor editor > Site Settings)

Colors

| Name | Value | Use |
|---|---|---|
| Primary (Blue) | #1F4FE0 | Buttons, links, eyebrows, accents |
| Secondary (Navy) | #0B1B3F | Headings, dark sections, footer |
| Text (Ink) | #16213F | Body text |
| Accent (Blue dark) | #1840B8 | Button hover |
| Muted | #56627A | Intro and supporting text |
| Page | #F6F5F1 | Page background |
| Card | #FFFFFF | Cards, panels |
| Soft blue | #EAF0FF | Icon backgrounds, tints |
| Hairline | #0B1B3F at 10% | Card borders, dividers |
| Placeholder | yellow, as on the preview | "Open question" tags |

Fonts: Switzer, uploaded in Elementor > Custom Elements > Fonts (Elementor Pro), weights 400/500/600/700. No monospace.

| Global font | Setting |
|---|---|
| Primary (H1) | Switzer 500, 74 px desktop / 40 px phone, line 1.02, letter spacing -0.048em |
| Secondary (H2) | Switzer 600, 46 / 30 px, line 1.08, -0.03em |
| H3 | Switzer 700, 21 px, line 1.25 |
| Text | Switzer 400, 17 px, line 1.6 |
| Lead | Switzer 400, 19 px, line 1.55 |
| Eyebrow | Switzer 600, 15 px |
| Button | Switzer 600, 16 px |
| Big number | Switzer 700 |

Layout (Elementor Site Settings > Layout): content width 1440 px, side padding 72 / 60 / 20 px (desktop / laptop / phone), breakpoints set in Site Settings.
Buttons: Elementor Site Settings > Buttons (pill, blue, white text, darker blue on hover).

## Widget map

| Part of the site | Native widgets |
|---|---|
| Header (Theme Builder) | Container, Image (logo), Pro Menu widget with dropdown content for Industries (icons + labels), Button, Icon List (phone, Client Portal). Sticky through Motion Effects. |
| Hero | Containers (2 columns), Heading, Text Editor, Button x2, Icon List (36 years), Button group for the 4 equipment links. Photo: Image with arched top (border radius). Blue arc: SVG in an Image widget. Glow: container radial gradient background. |
| Proof row | Container, Icon Box, Counter (only blueprint numbers), Text Editor for "To confirm" tags |
| Industry cards | Container set to link (whole card clickable), Image, Heading, Text Editor, Button (text style) |
| "Or start with what you need" | Container, Icon Box x6, Button |
| The challenge | Image, Heading, Text Editor, Icon List |
| Lifecycle | Image (wheel as SVG), Icon Box grid |
| Neutral third party (dark) | Container (navy), Icon Box, Heading, Text Editor, case study card from containers |
| Quotes | Testimonial Carousel (Pro) or three Testimonial widgets |
| Contact | Pro Form widget (Name, Company, Email, Message). Submit action waits on item 14. |
| Where to next | Containers set to link, Heading, Text Editor |
| Footer (Theme Builder) | Container, Image, Icon Box tiles, Nav Menu or Icon List columns, Text Editor, Button |
| Service, industry pages | One saved page template per type, then a page per service and industry |
| Breadcrumbs | Text Editor links (Elementor has no native breadcrumb without an SEO plugin) |

Outside Elementor (WordPress settings, not page design): menus, redirects (Redirection plugin or .htaccess), favicon (Site Identity), SEO titles and descriptions (SEO plugin).

## Order of work

1. Elementor Site Settings: global colors, Switzer upload, global fonts, buttons, layout width, breakpoints.
2. Header and footer in Theme Builder.
3. Home page.
4. Saved templates: service page, industry page.
5. Services (9), Industries (4), Solutions, Asset Lifecycle, Case Studies + 1, About Us, Contact.
6. Menus, redirects, check every page at 1440, 1240 and 390 px against the preview.
