/* ==========================================================
   AJ Graphics and Tech — shared script
   Header/footer injection, services data, animations
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Site config (edit these) ---------- */
  var SITE = {
    name: 'AJ Graphics and Tech',
    email: 'hello@ajgraphicsandtech.com',
    phone: '+92 300 0000000',
    whatsapp: '923000000000', // country code + number, no + or spaces
    location: 'Pakistan',
    social: [
      { t: 'in', u: 'https://www.linkedin.com/' },
      { t: 'fb', u: 'https://www.facebook.com/' },
      { t: 'ig', u: 'https://www.instagram.com/' },
      { t: 'yt', u: 'https://www.youtube.com/' }
    ]
  };

  var ICON = {
    web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8M12 18v3M7.5 6.5h.01M10.5 6.5h.01"/></svg>',
    app: '<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
    ux: '<svg viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.5 7.5"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4M9.5 12h5"/></svg>',
    gfx: '<svg viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 100 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2H17a5 5 0 005-5c0-4.9-4.5-8.4-10-8.4z"/></svg>',
    seo: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/><path d="M15 8h4v4"/></svg>',
    smm: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 01-9 8.4 8.5 8.5 0 01-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1121 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    vid: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>'
  };

  var SERVICES = [
    { k: 'web', tag: 'Full-Stack', title: 'Web Development', href: 'services.html#web',
      short: 'Fast, secure, SEO-ready websites and web apps — from business sites to custom platforms and e-commerce stores.',
      long: 'We build high-performance websites and web applications that load fast, rank well and convert visitors into customers. From corporate sites and landing pages to full e-commerce and custom dashboards, everything is responsive and built to scale.',
      chips: ['React', 'Next.js', 'Node.js', 'WordPress', 'Shopify', 'Laravel'] },
    { k: 'app', tag: 'Cross-Platform', title: 'Mobile App Development', href: 'services.html#mobile',
      short: 'Smooth Android and iOS apps built with Flutter and React Native — one codebase, every device.',
      long: 'Native-feeling Android and iOS apps with clean architecture, push notifications, payments and offline support. We take your idea from prototype to App Store and Google Play launch.',
      chips: ['Flutter', 'React Native', 'Firebase', 'Android', 'iOS', 'REST APIs'] },
    { k: 'ux', tag: 'Design Systems', title: 'UI/UX Design', href: 'services.html#uiux',
      short: 'Research-driven interfaces, wireframes and clickable prototypes that people actually enjoy using.',