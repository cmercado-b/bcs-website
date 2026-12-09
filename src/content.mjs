// All copy and facts. Sources: blueprint DRAFT v3 (2026-12-08) and the live bcspartner.com pages.
// Open questions from blueprint section 13 are rendered with tbc(item, text): visible, never filled.

export const tbc = (item, text) => `<span class="tbc"><b>Item ${item}</b>${text}</span>`;
export const tbcBlock = (item, title, text) => `<div class="tbc-block"><b>Open question · item ${item} · ${title}</b>${text}</div>`;

export const PHONE = '(479) 750-7475';
export const TEL = 'tel:4797507475';
export const EMAIL = 'support@bcspartner.com';
export const PORTAL = 'https://system.netsuite.com/pages/customerlogin.jsp'; // same as live menu (item 3 to confirm)
export const ADDRESS = '2400 S Old Missouri Rd, Springdale, AR 72764';

// Thin-line icons (24px grid)
const i = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
export const ic = {
  arrow: i('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  chev: i('<path d="M6 9l6 6 6-6"/>'),
  phone: i('<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  ext: i('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  menu: i('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  close: i('<path d="M6 6l12 12M18 6L6 18"/>'),
  quote: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 6C6 7 4 10 4 14v4h6v-6H7c0-2.5 1.2-4 3.4-4.7zM20 6c-4 1-6 4-6 8v4h6v-6h-3c0-2.5 1.2-4 3.4-4.7z"/></svg>`,
  shield: i('<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  warehouse: i('<path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>'),
  gear: i('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>'),
  kit: i('<path d="M3 8l9-4 9 4v8l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v8"/>'),
  swap: i('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
  wrench: i('<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>'),
  doc: i('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
  ret: i('<path d="M9 14l-5-5 5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  bolt: i('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  plan: i('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h5M8 17h3"/>'),
  chart: i('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  store: i('<path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>'),
  people: i('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/>'),
};

// Nine services: names kept as today, one spelling each. Anchors match today's Services jump links.
export const services = [
  { slug: 'warehousing-staging', anchor: 'warehouse', name: 'Warehousing & Staging', group: 'Field Support', icon: 'warehouse', art: 'box',
    short: 'Receiving, secure storage, asset tagging and tracking, so equipment is ready to ship when you need it.',
    title: 'IT equipment warehousing and staging',
    lead: 'Warehousing and staging means we receive your equipment, store it securely and get it ready to ship. You keep full visibility of every serialized unit and every bulk-packed item.',
    blocks: [
      { h: 'What we handle', list: ['Receiving from every vendor', 'Secure storage', 'Asset tagging and tracking', 'Serialized inventory and bulk-packed items', 'Staging and configuration before shipping'] },
      { h: 'Equipment we stage', list: ['Desktops, laptops and servers', 'Network hardware: routers and switches', 'POS systems and card readers', 'Spare parts and accessories'] },
    ],
    facts: [{ n: '800,000', l: 'parts managed a year', item: 1 }, { n: '75,000 ft²', l: 'warehouse', item: 6 }] },
  { slug: 'advanced-exchange', anchor: 'advanced', name: 'Advanced Exchange', group: 'Field Support', icon: 'swap', art: 'scanner',
    short: 'A working replacement ships before the failed device comes back, so downtime stays short.',
    title: 'Advanced exchange program',
    lead: 'An advanced exchange program sends you a working replacement before the failed device comes back. One call or click, and the replacement ships.',
    flow: [['You report a failure', 'One call or click to our team.'], ['We ship a replacement', 'Configured and tested, from your spare pool.'], ['The failed unit returns', 'It comes back to us, not to your team.'], ['We sort it', 'Repair, warranty claim with the manufacturer, or restock.']],
    blocks: [
      { h: 'Why it works', list: ['The replacement arrives before the failed device is returned', 'Less downtime for critical equipment', 'Every returned unit is repaired or claimed, then goes back into your pool'] },
      { h: 'For equipment we don\'t repair', p: 'For equipment such as refrigeration compressors, patient monitors or factory controls, we manage the exchange and the warranty claim with the manufacturer. We don\'t repair, test or configure it.' },
    ],
    facts: [{ n: '225,000', l: 'devices shipped a year on advanced exchange', item: 1 }] },
  { slug: 'depot-repair', anchor: 'reconditioning', name: 'Reconditioning & Depot Repair', group: 'Technical Operations', icon: 'wrench', art: 'reader',
    short: 'Failed equipment comes to our depot to be tested, repaired and refurbished, then goes back into your spare pool.',
    title: 'Depot repair for POS equipment, card readers and scanners',
    lead: 'Depot repair means failed equipment comes to our facility, where we test, repair and refurbish it. It goes back into your spare pool, ready for the next exchange.',
    blocks: [
      { h: 'Equipment we repair', list: ['POS terminals and card readers', 'Handheld scanners and mobile computers', 'Computers, laptops and servers', 'Network gear: switches, routers, wireless access points', 'Security cameras and access control', 'Hospital computer carts'] },
      { h: 'Testing before a warranty claim', p: 'Many returns have nothing wrong with them. We test returns before they go to the manufacturer. In one retail program, 4 in 10 returned card readers had no fault.', link: ['/case-studies/retail-card-reader-diagnostics/', 'Read the case study'] },
    ] },
  { slug: 'rma-management', anchor: 'rma', name: 'RMA Management', group: 'Field Support', icon: 'doc', art: 'box',
    short: 'We run your returns and warranty claims with each manufacturer, in or out of warranty.',
    title: 'RMA and warranty claim management',
    lead: 'RMA management means we run your returns to each manufacturer, in or out of warranty. We pre-screen, ship, track and follow up, so you get the value you are owed.',
    blocks: [
      { h: 'What we do', list: ['Pre-screen each return', 'Ship it to the right manufacturer', 'Track the claim and follow up', 'Report failure rates and usage, so you can see trends'] },
      { h: 'Manufacturers we work with', html: tbcBlock(6, 'manufacturer list', 'Today\'s Services page lists 11 manufacturers. Waiting for BCS to confirm the list is current and fine to publish.') },
      { h: 'A neutral third party', p: 'We act as an agent on behalf of the customer, between you and each manufacturer. That includes equipment we don\'t repair ourselves, such as medical devices and factory controls.' },
    ] },
  { slug: 'configuration', anchor: 'configuration', name: 'Configuration', group: 'Technical Operations', icon: 'gear', art: 'server',
    short: 'Devices are imaged and set up at our facility, so they work out of the box.',
    title: 'Device configuration and imaging',
    lead: 'Configuration means your devices arrive ready to work out of the box. We load images and settings at our facility before anything ships.',
    blocks: [
      { h: 'What we configure', list: ['POS equipment and card readers', 'Handheld scanners', 'Wireless hardware', 'Desktops and laptops', 'Network switches and routers'] },
      { h: 'How it runs', p: 'We design a process for your equipment and your sites, then configure and test every unit against it. Each device ships labelled for the site it belongs to.' },
    ],
    facts: [{ n: '4,800', l: 'network devices configured in under 90 days, 2018', item: 6 }] },
  { slug: 'kitting-consolidation', anchor: 'kitting', name: 'Kitting & Consolidation', group: 'Rollouts', icon: 'kit', art: 'box',
    short: 'Equipment from all your vendors, packed into one complete kit per site.',
    title: 'Kitting and consolidation for store rollouts',
    lead: 'Kitting and consolidation means we gather equipment from all your vendors and pack one complete kit per site. Each location receives everything it needs in one shipment.',
    blocks: [
      { h: 'What we do', list: ['Vendors ship to us in bulk', 'We hold assembly until each kit is due', 'Project-specific packaging and labels', 'Upgrades and software updates before shipping', 'One kit per site, shipped on schedule'] },
      { h: 'Where our part ends', p: 'Our part of a rollout ends when the kits ship. Your team or your service provider takes it from there.' },
    ] },
  { slug: 'project-management', anchor: 'project', name: 'Project Management', group: 'Rollouts', icon: 'plan', art: 'server',
    short: 'One BCS lead plans your rollout with you and keeps it on time and on budget.',
    title: 'Rollout project management',
    lead: 'Project management means one BCS lead plans your rollout with you and keeps it on time and on budget. Our part runs from receiving to the day the kits ship.',
    flow: [['Objective', 'We agree the goal, the budget and the timeline.'], ['Plan', 'A plan that shows every step and who owns it.'], ['Track', 'Regular updates, and changes handled as they come.'], ['Ship', 'Kits leave on schedule. Our part ends there.']],
    blocks: [
      { h: 'Projects we have run', html: tbcBlock(6, 'project examples', 'Today\'s site describes two projects: devices shipped over 3 years for a self-checkout program, and a 2018 network refresh to 250 sites. The two descriptions of the 2018 project differ. Waiting for BCS to confirm which figures are right and fine to publish.') },
    ] },
  { slug: 'custom-critical', anchor: 'custom', name: 'Custom Critical', group: 'Field Support', icon: 'bolt', art: 'box',
    short: 'Urgent delivery of spare parts and critical equipment, stored and tested ahead of time.',
    title: 'Urgent spare-part delivery',
    lead: 'Custom Critical is urgent delivery of spare parts and critical equipment. We store, test and maintain devices so they can ship at a moment\'s notice.',
    blocks: [
      { h: 'Delivery options', list: ['Custom courier', 'Next Flight Out (NFO)', 'Spares stored, tested and ready to ship'] },
      { h: 'Availability', html: `<p>On-call service: ${tbc(6, '24/7 on-call service, to confirm')}</p>` },
    ] },
  { slug: 'reverse-logistics', anchor: 'logistics', name: 'Reverse Logistics', group: 'Field Support', icon: 'ret', art: 'box',
    short: 'We recover equipment from the field, then receive, evaluate and process it.',
    title: 'Reverse logistics for IT equipment',
    lead: 'Reverse logistics means we recover equipment from your locations and bring it back under control. Whether you have one location or thousands, we receive it, evaluate it and process it.',
    blocks: [
      { h: 'What happens to recovered equipment', list: ['Received and logged against your inventory', 'Evaluated', 'Stored for reuse, repaired, or claimed with the manufacturer'] },
      { h: 'End of life', html: `<p>Recycling and disposal: ${tbc(11, 'does BCS recycle or dispose of retired equipment, or recover it only?')}</p>` },
    ] },
];
export const svc = Object.fromEntries(services.map(s => [s.slug, s]));

// Four industries, equal weight, in this order. Scope follows the equipment table (blueprint section 1).
export const industries = [
  { slug: 'technology', name: 'Technology', art: 'server', photo: 'rack server',
    card: 'Servers, network gear and computers. We stage, configure, repair and exchange them.',
    title: 'Server and network equipment staging, repair and exchange',
    h1: 'Asset management and logistics for servers and network equipment',
    lead: 'We stage, configure, repair and exchange servers, network gear and computers for organizations that run them across many sites. You get one partner for storage, configuration, exchange and returns.',
    hands: ['Servers, computers and network gear', 'Handheld scanners and mobile computers', 'Security cameras and access control'],
    proc: null,
    example: 16,
    svcs: ['warehousing-staging', 'configuration', 'advanced-exchange', 'depot-repair'] },
  { slug: 'health-care', name: 'Health Care', art: 'cart', photo: 'computer cart',
    card: 'Hospital computer carts and IT equipment. For medical devices, we manage the exchange and the warranty claim.',
    title: 'Hospital computer cart and IT equipment logistics',
    h1: 'Asset management and logistics for health care',
    lead: 'We look after the IT equipment that keeps hospitals and clinics running: computers, network gear and hospital computer carts. For medical devices such as patient monitors and infusion pumps, we manage the exchange and the warranty claim with the manufacturer.',
    hands: ['Hospital computer carts', 'Computers and network gear', 'Handheld scanners and mobile computers'],
    proc: ['Medical devices: patient monitors, infusion pumps'],
    example: 16,
    svcs: ['advanced-exchange', 'depot-repair', 'rma-management', 'warehousing-staging'] },
  { slug: 'manufacturing', name: 'Manufacturing', art: 'plc', photo: 'PLC (line controller)',
    card: 'Exchange and warranty management for factory controls, plus staging and repair of plant IT equipment.',
    title: 'Plant IT equipment logistics and exchange management for factory controls',
    h1: 'Asset management and logistics for manufacturing',
    lead: 'We stage, configure and repair the IT equipment in your plants: computers, servers and network gear. For factory controls such as PLCs and motor drives, we manage the exchange and the warranty claim with the manufacturer.',
    hands: ['Computers, servers and network gear', 'Handheld scanners and mobile computers', 'Security cameras and access control'],
    proc: ['Factory controls: PLCs, motor drives', 'Robot arms'],
    example: 16,
    svcs: ['advanced-exchange', 'rma-management', 'configuration', 'warehousing-staging'] },
  { slug: 'retail', name: 'Retail', art: 'reader', photo: 'card reader',
    card: 'POS terminals, card readers and scanners for chains with hundreds or thousands of stores.',
    title: 'POS and payment terminal lifecycle services',
    h1: 'Asset management and logistics for retail',
    lead: 'We manage store equipment for retail chains with hundreds or thousands of locations. We stage, configure, repair and exchange POS terminals, card readers and scanners, and we manage warranty claims for the equipment we don\'t repair.',
    hands: ['POS terminals and card readers', 'Handheld scanners and mobile computers', 'Computers and network gear', 'Security cameras and access control'],
    proc: ['Shelf labels and digital signage', 'Refrigeration compressors', 'HVAC controls and thermostats'],
    caseStudy: true,
    svcs: ['kitting-consolidation', 'configuration', 'advanced-exchange', 'depot-repair'] },
];

// What we cover: a set a customer can enter at any point. No step numbers, no Training, no sourcing.
export const stages = [
  { id: 'deployment-support', name: 'Deployment support', icon: 'kit', text: 'Receiving, staging and kitting for rollouts. Our part ends when the kits ship.', svcs: ['kitting-consolidation', 'project-management'] },
  { id: 'storage', name: 'Storage', icon: 'warehouse', text: 'Secure storage with tagging and tracking for every unit.', svcs: ['warehousing-staging'] },
  { id: 'configuration', name: 'Configuration', icon: 'gear', text: 'Imaged, set up and tested before it ships.', svcs: ['configuration'] },
  { id: 'support', name: 'Support', icon: 'doc', text: 'Warranty claims and returns with each manufacturer.', svcs: ['rma-management', 'custom-critical'] },
  { id: 'repair', name: 'Repair', icon: 'wrench', text: 'Tested, repaired and refurbished at our depot.', svcs: ['depot-repair'] },
  { id: 'recovery', name: 'Recovery', icon: 'ret', text: 'Equipment recovered from the field and processed.', svcs: ['reverse-logistics'], item: 11 },
  { id: 'replacement', name: 'Replacement', icon: 'swap', text: 'A working replacement ships before the failed unit returns.', svcs: ['advanced-exchange'] },
];

export const solutions = [
  { id: 'rollouts', name: 'Rollouts', lead: 'Equipment from many vendors, going to many sites, on a tight timeline.',
    text: 'We receive everything, configure it and pack one complete kit per site, then ship on schedule. One BCS lead runs the project with you. Our part of a rollout ends when the kits ship.',
    svcs: ['project-management', 'configuration', 'kitting-consolidation'] },
  { id: 'field-support', name: 'Field Support', lead: 'Equipment breaks in high-volume environments. Downtime is not an option.',
    text: 'Field Support is run from our facility: we ship replacements to your locations and manage what comes back. It covers advanced exchange, RMA management, and warehousing and staging, designed around your equipment.',
    svcs: ['advanced-exchange', 'rma-management', 'warehousing-staging', 'custom-critical', 'reverse-logistics'] },
  { id: 'technical-operations', name: 'Technical Operations', lead: 'Devices ready before they ship, and answers on why equipment fails.',
    text: 'We configure devices so they work out of the box. For returns, we design a screening program that finds the cause of failures and cuts repeat problems.',
    svcs: ['depot-repair', 'configuration'], item20: true },
];

// The three testimonials on today's homepage, word for word, job titles only (item 7).
export const quotes = [
  ['For the first time in years, I was able to enjoy Thanksgiving dinner with my family knowing I was ready for Black Friday. BCS handled it all.', 'Logistics Manager for a National Service Provider'],
  ['I was losing sleep trying to figure out how to execute my (small but complex) project. BCS stepped in and figured it out.', 'Project Manager on a recent retail rollout project'],
  ['BCS has saved my company on numerous occasions – helping me execute on my commitments to my customer.', 'OEM Project Manager'],
];

export const redirects = [
  ['/index.html', '/'], ['/about-us.html', '/about-us/'], ['/management-team.html', '/about-us/'],
  ['/contact.html', '/contact/'], ['/customer-service.html', '/contact/'], ['/4797507475', '/contact/'],
  ['/case-study.html', '/case-studies/'], ['/repair.html', '/services/depot-repair/'],
  ['/edi-warehousing.html', '/services/warehousing-staging/'], ['/logistics.html', '/services/'], ['/hot-spares.html', '/services/'],
  ['/hotspares/index.php', '/contact/'], ['/login.html', '/contact/'],
];
