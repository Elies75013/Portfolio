/* ===================================================
   i18n.js — Elies.dev Portfolio
   Theme toggle + FR/EN translations for all pages
   =================================================== */

// Apply theme instantly to avoid flash before loader renders
(function(){ const t=localStorage.getItem('eb_theme')||'dark'; document.documentElement.dataset.theme=t; })();

// ── Theme ──────────────────────────────────────────
function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  localStorage.setItem('eb_theme', t);
  _syncTheme(t);
}
function _syncTheme(t) {
  const s = document.getElementById('iconSun'), m = document.getElementById('iconMoon');
  if (!s) return;
  s.style.display = t === 'dark' ? '' : 'none';
  m.style.display = t === 'light' ? '' : 'none';
}

// ── i18n ───────────────────────────────────────────
function setLang(l) {
  localStorage.setItem('eb_lang', l);
  document.getElementById('langFR').classList.toggle('on', l === 'fr');
  document.getElementById('langEN').classList.toggle('on', l === 'en');
  applyLang(l);
}
function applyLang(l) {
  const lang = T[l] || T.fr;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (lang[k] !== undefined) el.textContent = lang[k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.dataset.i18nHtml;
    if (lang[k] !== undefined) el.innerHTML = lang[k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.dataset.i18nPlaceholder;
    if (lang[k] !== undefined) el.placeholder = lang[k];
  });
}

// ── Translation dictionary ──────────────────────────
const T = {
  fr: {
    // ── Navigation (shared) ──
    nav_home: 'Accueil',
    nav_skills: 'Compétences',
    nav_projects: 'Projets',
    nav_contact: 'Contact',
    cta_hdr: 'Me contacter',
    footer_txt: '© 2026 Elies Benyahia · Développeur Web Freelance · Paris',

    // ── INDEX — Hero ──
    hero_lbl: 'Développeur Web Freelance · Paris',
    hero_h1: 'Je construis des<br>expériences web<br><em>qui convertissent.</em>',
    hero_desc: 'Je transforme vos idées en sites et applications web performants. Design soigné, code robuste, livraison dans les délais — un seul interlocuteur de A à Z. Disponible sur <strong style="color:var(--text)">Malt</strong> et en direct.',
    hero_btn_p: 'Voir mes projets',
    hero_btn_s: 'Discutons de votre projet →',
    hero_code_sub: 'Projets clients & perso — Disponible pour missions freelance ou CDI',

    // ── INDEX — Stats ──
    stat_projects: 'Projets réalisés',
    stat_satisfaction: 'Satisfaction client',
    stat_response: 'Délai de réponse',

    // ── INDEX — Services ──
    sec_services: 'Ce que je propose',
    svc1_title: 'Développement Frontend',
    svc1_desc: "Des interfaces qui retiennent l'attention et convertissent. Animations fluides, performance optimisée, responsive parfait — vos visiteurs vivent une expérience, pas juste une page.",
    svc2_title: 'Développement Fullstack',
    svc2_desc: "Un produit complet, de l'interface à la base de données. API, authentification, déploiement — je suis votre interlocuteur unique, responsable de l'intégralité du périmètre technique.",
    svc3_title: 'Site Vitrine & E-commerce',
    svc3_desc: "Une présence en ligne qui travaille pour vous 24h/24. Landing pages, vitrines, boutiques — optimisées pour le SEO et la conversion, faciles à gérer au quotidien.",
    svc4_title: 'Intégration HTML / CSS',
    svc4_desc: "Votre maquette Figma ou Adobe XD devient du code pixel-perfect. Accessible, optimisé, maintenable — un HTML que vous pouvez faire évoluer sans friction.",

    // ── INDEX — Process ──
    sec_process: 'Comment ça se passe',
    proc1_title: 'Brief & Estimation gratuite',
    proc1_desc: "On échange 30 minutes sur votre projet. Vous recevez une proposition détaillée avec périmètre, délai et tarif fixe — sans engagement, sans surprise.",
    proc2_title: 'Développement & Points réguliers',
    proc2_desc: "Je travaille en cycles courts avec des livrables intermédiaires visibles. Vous suivez l'avancement en temps réel et donnez du feedback à chaque étape clé.",
    proc3_title: 'Livraison & Support 30 jours inclus',
    proc3_desc: "Déploiement, transfert des accès, documentation technique. Je reste disponible 30 jours après livraison pour toute correction ou ajustement, sans frais supplémentaires.",

    // ── INDEX — Recent projects ──
    sec_recent: 'Projets récents',
    all_projects: 'Tous les projets',
    proj1_name: 'Fan Site Elden Ring',
    proj2_name: 'Module de Connexion Sécurisé',
    proj3_name: 'Foot Market — Boutique E-commerce',

    // ── INDEX — CTA ──
    cta_h2: 'Prêt à lancer votre <em>projet</em> ?',
    avail_txt: 'Disponible — réponse sous 24h',
    cta_btn_p: 'Démarrer un projet →',
    cta_btn_s: 'Voir mon profil Malt',

    // ── CONTACT — Hero ──
    c_pg_lbl: 'Travaillons ensemble',
    c_pg_h1: 'Démarrons votre<br>projet <em>maintenant.</em>',
    c_pg_sub: 'Décrivez votre besoin, je vous réponds sous 24h avec une estimation et une proposition claire.',

    // ── CONTACT — Form labels ──
    c_form_name: 'Nom',
    c_form_email: 'Email',
    c_form_type: 'Type de projet',
    c_form_budget: 'Budget estimé',
    c_form_message: 'Description du projet',
    c_form_submit: 'Envoyer le message',
    c_form_note: 'Je réponds sous 24h<br>en jours ouvrés.',

    // ── CONTACT — Form placeholders ──
    c_ph_name: 'Votre nom',
    c_ph_email: 'vous@exemple.com',
    c_ph_message: 'Décrivez votre projet, vos besoins, vos délais...',

    // ── CONTACT — Success message ──
    c_success_msg: 'Message envoyé — je vous réponds sous 24h !',

    // ── CONTACT — Select options (type) ──
    c_type_opt: 'Sélectionner...',
    c_type_vitrine: 'Site vitrine',
    c_type_ecom: 'E-commerce',
    c_type_webapp: 'Application web',
    c_type_integ: 'Intégration HTML/CSS',
    c_type_full: 'Développement fullstack',
    c_type_other: 'Autre',

    // ── CONTACT — Select options (budget) ──
    c_budget_opt: 'Sélectionner...',
    c_budget_1: 'Moins de 500€',
    c_budget_2: '500€ – 1 500€',
    c_budget_3: '1 500€ – 3 000€',
    c_budget_4: '3 000€ et plus',
    c_budget_5: 'À définir ensemble',

    // ── CONTACT — Aside ──
    c_avail_lbl: 'Disponibilité',
    c_avail_badge: 'Disponible immédiatement',
    c_avail_sub: 'Ouvert aux missions freelance courtes et longues durées, en remote ou sur Paris.',
    c_find_lbl: 'Me retrouver sur',
    c_malt_name: 'Profil Malt',
    c_malt_sub: 'Freelance ↗',
    c_linkedin_name: 'LinkedIn',
    c_linkedin_sub: 'Réseau ↗',
    c_github_name: 'GitHub',
    c_github_sub: 'Code ↗',
    c_loc_lbl: 'Localisation',
    c_loc_val: 'Paris, France',
    c_loc_sub: 'Disponible en remote partout en France. Déplacements possibles en Île-de-France et région parisienne.',

    // ── PROJECTS — Hero ──
    p_pg_lbl: 'Portfolio · 2026',
    p_pg_h1: 'Projets <em>réalisés</em>',
    p_pg_sub: 'Des projets concrets, de la conception au déploiement — chaque ligne de code est disponible et auditable sur GitHub.',

    // ── PROJECTS — Filters ──
    p_filter_all: 'Tous les projets',
    p_filter_fe: 'Frontend',
    p_filter_fs: 'Fullstack',
    p_filter_ec: 'E-commerce',
    p_filter_concept: 'Concepts',

    // ── PROJECTS — Cards ──
    p_c1_n: '01 — Concept · Design & Intégration',
    p_c1_title: 'Racines — Restaurant Gastronomique',
    p_c1_desc: 'Landing page haut de gamme pour un restaurant parisien. Thème dark luxury, typographie Playfair Display, formulaire de réservation, menu interactif et animations au scroll.',

    p_c2_n: '02 — Concept · Design & Intégration',
    p_c2_title: 'FORMA Studio — Coach Sportif',
    p_c2_desc: 'Site vitrine moderne pour un coach personnel. Dashboard client animé, grille de programmes tarifés, témoignages et CTA conversion. Design épuré, responsive mobile-first.',

    p_c3_n: '03 — Concept · Design & Intégration',
    p_c3_title: 'Kōdo — Agence Créative Digitale',
    p_c3_desc: "Site d'agence créative avec hero animé, portfolio filtrable et section services. Design bold, typographie soignée et micro-interactions soignées.",

    p_c4_n: '04 — Concept · Design & Intégration',
    p_c4_title: 'Lumière — Photographe Portraitiste',
    p_c4_desc: 'Portfolio photographe avec galerie immersive plein-écran et lightbox. Style minimaliste, fond sombre, transitions soignées. Focus sur l\'image.',

    p_c5_n: '05 — Concept · Design & Intégration',
    p_c5_title: 'Maison Colette — Institut Beauté & Spa',
    p_c5_desc: 'Site vitrine luxe pour un institut de beauté parisien. Présentation des soins, ambiance raffinée, formulaire de réservation et carte cadeau.',

    p_c6_n: '06 — Concept · Design & Intégration',
    p_c6_title: "Atlas — Voyages d'Exception",
    p_c6_desc: 'Agence de voyages sur mesure. Destinations interactives, sélection filtrée, témoignages et formulaire de demande personnalisée. Visuels immersifs.',

    p_c7_n: '07 — Concept · Design & Intégration',
    p_c7_title: 'Nexus — Plateforme Analytics SaaS',
    p_c7_desc: 'Landing page SaaS avec dashboard animé, grille tarifée, section onboarding et social proof. Design moderne orienté conversion.',

    p_c8_n: '08 — Concept · Design & Intégration',
    p_c8_title: 'Ink & Soul — Studio de Tatouage',
    p_c8_desc: "Site de studio de tatouage avec portfolio artistique dark, profils d'artistes et formulaire de prise de RDV. Esthétique edgy et typographie percutante.",

    p_c9_n: '09 — Concept · Design & Intégration',
    p_c9_title: 'Bloom — Studio de Yoga & Bien-être',
    p_c9_desc: 'Studio de yoga avec planning de cours interactif, présentation des instructeurs et inscriptions en ligne. Ambiance apaisante, design aéré et naturel.',

    p_c10_n: '10 — Concept · Design & Intégration',
    p_c10_title: "Vault — Cabinet d'Avocats",
    p_c10_desc: 'Site haut de gamme pour un cabinet d\'avocats parisien. Présentation des expertises, équipe, publications juridiques et formulaire de contact sécurisé.',

    p_c11_n: '11 — Concept · Design & Intégration',
    p_c11_title: 'Drift — Cocktail Bar',
    p_c11_desc: 'Site de bar à cocktails avec carte interactive, ambiance nocturne, agenda des événements et réservation de table. Design immersif et typographie expressive.',

    p_c12_n: '12 — Concept · Design & Intégration',
    p_c12_title: "Haus — Studio d'Architecture",
    p_c12_desc: 'Site de studio d\'architecture avec portfolio de projets filtrable, approche éditoriale, équipe et formulaire de contact. Minimalisme géométrique.',

    // ── SKILLS — Hero ──
    s_pg_lbl: 'Stack technique',
    s_pg_h1: 'Des outils maîtrisés,<br>mis au service de<br><em>vos projets.</em>',
    s_pg_sub: 'Voici les technologies sur lesquelles je travaille quotidiennement — du markup au serveur, en passant par les bases de données et le versioning.',

    // ── SKILLS — Section labels ──
    s_fe_lbl: 'Frontend',
    s_fe_strong: 'Interfaces & UI',
    s_be_lbl: 'Backend',
    s_be_strong: 'Serveur & BDD',
    s_tools_lbl: 'Outils',
    s_tools_strong: 'Workflow & DevOps',

    // ── SKILLS — Skill card descriptions ──
    s_html5_desc: 'Sémantique, accessibilité, structure propre et conforme aux standards W3C.',
    s_css3_desc: 'Flexbox, Grid, animations, responsive design, variables CSS, pseudo-éléments.',
    s_js_desc: "ES6+, DOM manipulation, fetch API, gestion d'événements, logique métier.",
    s_react_desc: 'Composants, hooks, state management, SPA, intégration d\'API REST.',
    s_php_desc: 'Développement back-end, formulaires sécurisés, sessions, requêtes PDO.',
    s_mysql_desc: 'Conception de schémas, requêtes SQL complexes, jointures, optimisation.',
    s_nodejs_desc: 'Création d\'API REST, gestion de routes avec Express, middleware, JSON.',
    s_git_desc: 'Versioning, branches, pull requests, résolution de conflits, collaboration.',

    // ── SKILLS — Section titles ──
    s_tools_sec: 'Outils & environnements',
    s_approach_sec: 'Ma façon de travailler',

    // ── SKILLS — Approach cards ──
    s_ap1_title: 'Code propre, toujours',
    s_ap1_desc: "Je ne livre pas du code qui fonctionne juste. Je livre du code lisible, commenté et maintenable — parce que vous devrez peut-être le modifier dans 2 ans.",
    s_ap2_title: 'Communication fluide',
    s_ap2_desc: "Disponible, réactif, je donne régulièrement des points d'avancement. Pas de mauvaises surprises à la livraison.",
    s_ap3_title: 'Livraison dans les délais',
    s_ap3_desc: "Je travaille avec des estimations réalistes et un planning clair. Je préviens toujours à l'avance si un imprévu se présente.",

    // ── SKILLS — CTA ──
    s_cta_start: 'Démarrer un projet →'
  },

  en: {
    // ── Navigation (shared) ──
    nav_home: 'Home',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    cta_hdr: 'Contact me',
    footer_txt: '© 2026 Elies Benyahia · Freelance Web Developer · Paris',

    // ── INDEX — Hero ──
    hero_lbl: 'Freelance Web Developer · Paris',
    hero_h1: 'I build web<br>experiences that<br><em>convert.</em>',
    hero_desc: 'I turn your ideas into websites and web apps that generate real results. Polished design, solid code, on-time delivery — one point of contact from A to Z. Available on <strong style="color:var(--text)">Malt</strong> and directly.',
    hero_btn_p: 'View my projects',
    hero_btn_s: "Let's talk about your project →",
    hero_code_sub: 'Client & personal projects — Available for freelance or full-time',

    // ── INDEX — Stats ──
    stat_projects: 'Projects completed',
    stat_satisfaction: 'Client satisfaction',
    stat_response: 'Response time',

    // ── INDEX — Services ──
    sec_services: 'What I offer',
    svc1_title: 'Frontend Development',
    svc1_desc: 'Interfaces that capture attention and convert. Smooth animations, optimised performance, perfect responsive — your visitors experience your brand, not just a page.',
    svc2_title: 'Fullstack Development',
    svc2_desc: 'A complete product, from UI to database. API, authentication, deployment — I am your single point of contact, responsible for the full technical scope.',
    svc3_title: 'Showcase & E-commerce Sites',
    svc3_desc: 'An online presence that works for you 24/7. Landing pages, showcases, shops — optimised for SEO and conversion, easy to manage day-to-day.',
    svc4_title: 'HTML / CSS Integration',
    svc4_desc: 'Your Figma or Adobe XD mockup becomes pixel-perfect code. Accessible, optimised, maintainable — HTML you can evolve without friction.',

    // ── INDEX — Process ──
    sec_process: 'How it works',
    proc1_title: 'Brief & Free estimate',
    proc1_desc: "We spend 30 minutes discussing your project. You receive a detailed proposal with scope, timeline and fixed price — no commitment, no surprises.",
    proc2_title: 'Development & Regular updates',
    proc2_desc: "I work in short cycles with visible intermediate deliverables. You track progress in real time and give feedback at every key milestone.",
    proc3_title: 'Delivery & 30-day support included',
    proc3_desc: "Deployment, access handover, technical documentation. I remain available 30 days after delivery for any fixes or adjustments, at no extra cost.",

    // ── INDEX — Recent projects ──
    sec_recent: 'Recent projects',
    all_projects: 'All projects',
    proj1_name: 'Elden Ring Fan Site',
    proj2_name: 'Secure Login Module',
    proj3_name: 'Foot Market — E-commerce Shop',

    // ── INDEX — CTA ──
    cta_h2: 'Ready to launch your <em>project</em>?',
    avail_txt: 'Available — reply within 24h',
    cta_btn_p: 'Start a project →',
    cta_btn_s: 'View my Malt profile',

    // ── CONTACT — Hero ──
    c_pg_lbl: "Let's Work Together",
    c_pg_h1: "Let's start your<br>project <em>now.</em>",
    c_pg_sub: "Describe your need, I'll get back to you within 24h with an estimate and a clear proposal.",

    // ── CONTACT — Form labels ──
    c_form_name: 'Name',
    c_form_email: 'Email',
    c_form_type: 'Project type',
    c_form_budget: 'Estimated budget',
    c_form_message: 'Project description',
    c_form_submit: 'Send message',
    c_form_note: 'I reply within 24h<br>on business days.',

    // ── CONTACT — Form placeholders ──
    c_ph_name: 'Your name',
    c_ph_email: 'you@example.com',
    c_ph_message: 'Describe your project, needs and deadlines...',

    // ── CONTACT — Success message ──
    c_success_msg: 'Message sent — I will reply within 24h!',

    // ── CONTACT — Select options (type) ──
    c_type_opt: 'Select...',
    c_type_vitrine: 'Showcase website',
    c_type_ecom: 'E-commerce',
    c_type_webapp: 'Web application',
    c_type_integ: 'HTML/CSS integration',
    c_type_full: 'Fullstack development',
    c_type_other: 'Other',

    // ── CONTACT — Select options (budget) ──
    c_budget_opt: 'Select...',
    c_budget_1: 'Less than €500',
    c_budget_2: '€500 – €1,500',
    c_budget_3: '€1,500 – €3,000',
    c_budget_4: '€3,000 and above',
    c_budget_5: 'To be defined together',

    // ── CONTACT — Aside ──
    c_avail_lbl: 'Availability',
    c_avail_badge: 'Available immediately',
    c_avail_sub: 'Open to short and long-term freelance assignments, remote or in Paris.',
    c_find_lbl: 'Find me on',
    c_malt_name: 'Malt Profile',
    c_malt_sub: 'Freelance ↗',
    c_linkedin_name: 'LinkedIn',
    c_linkedin_sub: 'Network ↗',
    c_github_name: 'GitHub',
    c_github_sub: 'Code ↗',
    c_loc_lbl: 'Location',
    c_loc_val: 'Paris, France',
    c_loc_sub: 'Available remotely across France. Travel possible in the Île-de-France region.',

    // ── PROJECTS — Hero ──
    p_pg_lbl: 'Portfolio · 2026',
    p_pg_h1: '<em>Completed</em> projects',
    p_pg_sub: 'Concrete projects, from design to deployment — every line of code is available and auditable on GitHub.',

    // ── PROJECTS — Filters ──
    p_filter_all: 'All projects',
    p_filter_fe: 'Frontend',
    p_filter_fs: 'Fullstack',
    p_filter_ec: 'E-commerce',
    p_filter_concept: 'Concepts',

    // ── PROJECTS — Cards ──
    p_c1_n: '01 — Concept · Design & Integration',
    p_c1_title: 'Racines — Gastronomic Restaurant',
    p_c1_desc: 'Premium landing page for a Parisian restaurant. Dark luxury theme, Playfair Display typography, reservation form, interactive menu and scroll animations.',

    p_c2_n: '02 — Concept · Design & Integration',
    p_c2_title: 'FORMA Studio — Personal Coach',
    p_c2_desc: 'Modern showcase site for a personal trainer. Animated client dashboard, tiered programme grid, testimonials and conversion CTA. Clean responsive design.',

    p_c3_n: '03 — Concept · Design & Integration',
    p_c3_title: 'Kōdo — Creative Digital Agency',
    p_c3_desc: 'Creative agency site with animated hero, filterable portfolio and services section. Bold design, refined typography and polished micro-interactions.',

    p_c4_n: '04 — Concept · Design & Integration',
    p_c4_title: 'Lumière — Portrait Photographer',
    p_c4_desc: "Photographer portfolio with immersive full-screen gallery and lightbox. Minimalist style, dark background, refined transitions. Image-first approach.",

    p_c5_n: '05 — Concept · Design & Integration',
    p_c5_title: 'Maison Colette — Beauty Institute & Spa',
    p_c5_desc: 'Luxury showcase site for a Parisian beauty institute. Treatment presentation, refined atmosphere, booking form and gift card section.',

    p_c6_n: '06 — Concept · Design & Integration',
    p_c6_title: 'Atlas — Bespoke Travel Agency',
    p_c6_desc: 'Bespoke travel agency site. Interactive destinations, filtered selection, testimonials and personalised enquiry form. Immersive visuals.',

    p_c7_n: '07 — Concept · Design & Integration',
    p_c7_title: 'Nexus — Analytics SaaS Platform',
    p_c7_desc: 'SaaS landing page with animated dashboard, pricing grid, onboarding section and social proof. Modern conversion-oriented design.',

    p_c8_n: '08 — Concept · Design & Integration',
    p_c8_title: 'Ink & Soul — Tattoo Studio',
    p_c8_desc: "Tattoo studio site with dark artistic portfolio, artist profiles and appointment booking form. Edgy aesthetic and bold typography.",

    p_c9_n: '09 — Concept · Design & Integration',
    p_c9_title: 'Bloom — Yoga & Wellness Studio',
    p_c9_desc: 'Yoga studio site with interactive class schedule, instructor profiles and online registration. Calming atmosphere, airy natural design.',

    p_c10_n: '10 — Concept · Design & Integration',
    p_c10_title: 'Vault — Law Firm',
    p_c10_desc: 'Premium site for a Parisian law firm. Practice areas, team, legal publications and secure contact form.',

    p_c11_n: '11 — Concept · Design & Integration',
    p_c11_title: 'Drift — Cocktail Bar',
    p_c11_desc: 'Cocktail bar site with interactive menu, nocturnal atmosphere, events calendar and table reservation. Immersive design and expressive typography.',

    p_c12_n: '12 — Concept · Design & Integration',
    p_c12_title: 'Haus — Architecture Studio',
    p_c12_desc: 'Architecture studio site with filterable project portfolio, editorial approach, team section and contact form. Geometric minimalism.',

    // ── SKILLS — Hero ──
    s_pg_lbl: 'Tech Stack',
    s_pg_h1: 'Mastered tools,<br>at the service<br>of <em>your projects.</em>',
    s_pg_sub: 'Here are the technologies I work with daily — from markup to server, databases and version control.',

    // ── SKILLS — Section labels ──
    s_fe_lbl: 'Frontend',
    s_fe_strong: 'Interfaces & UI',
    s_be_lbl: 'Backend',
    s_be_strong: 'Server & DB',
    s_tools_lbl: 'Tools',
    s_tools_strong: 'Workflow & DevOps',

    // ── SKILLS — Skill card descriptions ──
    s_html5_desc: 'Semantic HTML, accessibility, clean structure conforming to W3C standards.',
    s_css3_desc: 'Flexbox, Grid, animations, responsive design, CSS variables, pseudo-elements.',
    s_js_desc: 'ES6+, DOM manipulation, fetch API, event handling, business logic.',
    s_react_desc: 'Components, hooks, state management, SPA, REST API integration.',
    s_php_desc: 'Back-end development, secure forms, sessions, PDO queries.',
    s_mysql_desc: 'Schema design, complex SQL queries, joins, performance optimisation.',
    s_nodejs_desc: 'Building REST APIs, route management with Express, middleware, JSON.',
    s_git_desc: 'Versioning, branches, pull requests, conflict resolution, collaboration.',

    // ── SKILLS — Section titles ──
    s_tools_sec: 'Tools & environments',
    s_approach_sec: 'My way of working',

    // ── SKILLS — Approach cards ──
    s_ap1_title: 'Clean code, always',
    s_ap1_desc: "I don't just deliver code that works. I deliver readable, commented and maintainable code — because you might need to change it in 2 years.",
    s_ap2_title: 'Smooth communication',
    s_ap2_desc: 'Available and responsive, I give regular progress updates. No bad surprises at delivery.',
    s_ap3_title: 'On-time delivery',
    s_ap3_desc: 'I work with realistic estimates and a clear schedule. I always give advance notice if something unexpected comes up.',

    // ── SKILLS — CTA ──
    s_cta_start: 'Start a project →'
  }
};

// ── Page loader ────────────────────────────────────
(function () {
  // inject loader immediately so no flash
  const loader = document.createElement('div');
  loader.id = 'pageLoader';
  loader.innerHTML = [
    '<img class="ldr-logo" src="ChatGPT Image 6 mars 2026, 15_11_55.png" alt="Elies.dev" draggable="false">',
    '<div class="ldr-code"><span class="ldr-line" id="ldrTxt"></span><span class="ldr-cursor"></span></div>',
    '<div class="ldr-bar-wrap"><div class="ldr-bar" id="ldrBar"></div></div>'
  ].join('');
  document.body.appendChild(loader);
  document.body.style.overflow = 'hidden';

  const lines = [
    'loading portfolio...',
    'building components...',
    'ready.'
  ];
  let li = 0, ci = 0;
  const txtEl = document.getElementById('ldrTxt');
  const barEl = document.getElementById('ldrBar');

  // animate progress bar
  let pct = 0;
  const barTick = setInterval(() => {
    pct = Math.min(pct + (Math.random() * 4 + 1), 94);
    barEl.style.width = pct + '%';
  }, 40);

  // typewriter effect
  function typeNext() {
    if (li >= lines.length) return;
    const word = lines[li];
    if (ci <= word.length) {
      txtEl.textContent = word.substring(0, ci);
      ci++;
      setTimeout(typeNext, ci === word.length + 1 ? 400 : 38 + Math.random() * 28);
    } else {
      li++; ci = 0;
      setTimeout(typeNext, 180);
    }
  }
  typeNext();

  // dismiss on load (handle cached pages too)
  function dismiss() {
    clearInterval(barTick);
    barEl.style.transition = 'width .25s ease';
    barEl.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 520);
    }, 280);
  }
  if (document.readyState === 'complete') {
    setTimeout(dismiss, 300);
  } else {
    window.addEventListener('load', dismiss, { once: true });
  }
})();

// ── Initialisation ─────────────────────────────────
(function () {
  const t = localStorage.getItem('eb_theme') || 'dark';
  document.documentElement.dataset.theme = t;
  _syncTheme(t);
  const l = localStorage.getItem('eb_lang') || 'fr';
  document.getElementById('langFR').classList.toggle('on', l === 'fr');
  document.getElementById('langEN').classList.toggle('on', l === 'en');
  applyLang(l);
})();

// ── Mobile hamburger ────────────────────────────────
(function () {
  const burger = document.getElementById('hamburger');
  const mnav   = document.getElementById('mobileNav');
  if (!burger || !mnav) return;
  // Mark active link
  const page = location.pathname.split('/').pop() || 'index.html';
  mnav.querySelectorAll('a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
  // Toggle open/close
  burger.addEventListener('click', e => {
    e.stopPropagation();
    burger.classList.toggle('open');
    mnav.classList.toggle('open');
    burger.setAttribute('aria-expanded', mnav.classList.contains('open'));
  });
  // Close on nav link click
  mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    mnav.classList.remove('open');
  }));
  // Close on outside click
  document.addEventListener('click', e => {
    if (!burger.contains(e.target) && !mnav.contains(e.target)) {
      burger.classList.remove('open');
      mnav.classList.remove('open');
    }
  });
})();

// ── Scroll to top ───────────────────────────────────
(function () {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.setAttribute('aria-label', 'Retour en haut');
  btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>';
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), {passive: true});
  btn.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
})();
