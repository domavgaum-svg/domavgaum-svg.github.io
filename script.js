(() => {
  'use strict';

  const STORAGE_KEY = 'adham_portfolio_cms_v2';
  const THEME_KEY = 'adham_portfolio_theme_v2';
  const LANG_KEY = 'adham_portfolio_lang_v1';

  const clone = obj => JSON.parse(JSON.stringify(obj));
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // BiDi Helper: isolate Latin/English runs cleanly WITHOUT touching HTML entities (&amp;) or closing parens
  function formatBidi(text) {
    if (typeof currentLang !== 'undefined' && currentLang === 'en') return esc(text);
    const safe = esc(text);
    return safe.replace(/(&[a-z#0-9]+;)|([A-Za-z][A-Za-z0-9.+#/\- ]*[A-Za-z0-9+#]|[A-Za-z]{2,})/g, (m, ent, lat) => {
      if (ent) return ent;
      return `<bdi dir="ltr">${lat}</bdi>`;
    });
  }

  // Crisp Inline SVG Icon Library (No inconsistent OS emojis!)
  const ICONS = {
    table: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
    chart: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    monitor: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    smartphone: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    sparkles: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/></svg>',
    mail: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>',
    message: '<svg class="ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    link: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
  };
  const getIcon = name => ICONS[name] || ICONS.sparkles;

  // Edit button is HIDDEN by default for public visitors; unlock ONLY via ?edit=1 or Ctrl+Shift+E
  const editUnlockedByUrl = new URLSearchParams(location.search).get('edit') === '1';
  const editModeBtn = document.getElementById('editModeBtn');
  if (editUnlockedByUrl && editModeBtn) editModeBtn.hidden = false;

  // Version-aware State Loader (prevents stale localStorage from hiding newly deployed portfolio-data.js)
  function loadState() {
    const def = window.DEFAULT_PORTFOLIO_DATA;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dataVersion === def.dataVersion && parsed.profile && Array.isArray(parsed.projects)) {
          return parsed;
        }
        // Data version changed -> clear stale cache so deployed updates show immediately
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {}
    return clone(def);
  }

  let state = loadState();
  let editMode = false;
  let activeCmsTab = 'profile';
  let lastFocusedEl = null;

  const urlLang = new URLSearchParams(location.search).get('lang');
  let currentLang = (urlLang === 'en' || urlLang === 'ar') ? urlLang : (localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar');

  function applyLangAttrs() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';
    const lbl = document.getElementById('langLabel');
    if (lbl) lbl.textContent = currentLang === 'en' ? 'عربي' : 'EN';
    if (themeLabel) {
      const isDark = root.getAttribute('data-theme') === 'dark';
      themeLabel.textContent = currentLang === 'en' ? (isDark ? 'Light' : 'Dark') : (isDark ? 'فاتح' : 'داكن');
    }
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
    applyLangAttrs();
    renderAll();
  });

  function saveState(msg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
      if (msg) showToast(msg);
    } catch (e) {
      renderAll();
      showToast('تنبيه: مساحة التخزين في المتصفح ممتلئة — استخدم رابط صورة أو صدّر portfolio-data.js');
    }
  }

  let toastTimer;
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  // Theme Toggle (respects prefers-color-scheme on first visit)
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'فاتح' : 'داكن';
  }
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // Top Reading Progress Bar (GPU-composited scaleX via rAF)
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    let scrollTicking = false;
    const updateScrollProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      progressBar.style.setProperty('--scroll-ratio', ratio.toFixed(4));
      scrollTicking = false;
    };
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    }, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // Workshop Ledger Scroll-Reveal Observer (respects prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;
  let initialRenderDone = false;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    root.classList.add('js-motion');
    revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
  }

  function observeMotionTargets(isRerender) {
    if (!revealObserver) return;
    const groups = [
      '#projectsGrid > .project-card',
      '#servicesGrid > .service-card',
      '#processGrid > .process-card',
      '#aboutHighlights > .highlight-box',
      '#educationTimeline > .timeline-item',
      '#aboutParagraphs',
      '.contact-card'
    ];
    groups.forEach(sel => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('will-reveal');
        el.style.setProperty('--stagger', String(Math.min(idx, 4)));
        if (isRerender) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96) {
            el.classList.add('is-revealed');
            return;
          }
        }
        if (!el.classList.contains('is-revealed')) {
          revealObserver.observe(el);
        }
      });
    });

    const ledgerFlow = document.getElementById('ledgerFlow');
    if (ledgerFlow && !ledgerFlow.classList.contains('is-revealed')) {
      revealObserver.observe(ledgerFlow);
    }
  }

  // Active Navbar Scroll-Spy
  const navItems = Array.from(document.querySelectorAll('.nav-link'));
  const sectionEls = Array.from(document.querySelectorAll('section[id]'));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        });
      },
      { rootMargin: '-32% 0px -58% 0px' }
    );
    sectionEls.forEach(s => spy.observe(s));
  }

  const DEFAULT_AVATAR_SVG = `
    <svg viewBox="0 0 280 280" class="avatar-svg" role="img" aria-label="أدهم تامر">
      <rect width="280" height="280" rx="24" fill="#EAE7DD"/>
      <circle cx="140" cy="108" r="50" fill="#4B5D46" opacity="0.14"/>
      <circle cx="140" cy="108" r="50" fill="none" stroke="#C6A66A" stroke-width="1.5"/>
      <text x="140" y="124" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="800" font-size="44" fill="#4B5D46">أ ت</text>
      <text x="140" y="185" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="16" fill="#272B25">ADHAM TAMER</text>
      <text x="140" y="212" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="600" font-size="13" fill="#595C54">Excel · React · Flutter</text>
    </svg>`;

  function renderProjectThumb(pr) {
    if (!pr.image) return '';
    if (pr.imageMode === 'mobile-frame') {
      return `<div class="mobile-shell"><img src="${esc(pr.image)}" alt="${esc(pr.title)}" loading="lazy"></div>`;
    }
    return `<img src="${esc(pr.image)}" alt="${esc(pr.title)}" loading="lazy">`;
  }

  function renderAll() {
    applyLangAttrs();
    const isEn = currentLang === 'en' && window.PORTFOLIO_EN;
    const en = isEn ? window.PORTFOLIO_EN : null;
    const p = isEn ? { ...state.profile, ...en.profile, avatarImage: state.profile.avatarImage } : state.profile;
    const servicesData = isEn ? en.services : (state.services || []);
    const processData = isEn ? en.processSteps : (state.processSteps || window.DEFAULT_PORTFOLIO_DATA.processSteps || []);
    const eduData = isEn ? en.education : (state.education || []);
    const projectsData = (state.projects || []).map(pr => {
      if (!isEn) return pr;
      const tr = en.projects.find(x => x.id === pr.id);
      return tr ? { ...pr, ...tr } : pr;
    });
    const c = isEn ? { ...state.contact, ...en.contact } : (state.contact || {});

    // Static UI chrome labels
    if (isEn) {
      document.querySelectorAll('[data-i18n]').forEach(el => { if (en.ui[el.dataset.i18n]) el.textContent = en.ui[el.dataset.i18n]; });
      document.getElementById('heroGreeting').textContent = en.ui.heroGreeting;
      document.querySelector('#about .section-tag').textContent = en.ui.aboutTag;
      document.querySelector('#about h2').textContent = en.ui.aboutTitle;
      document.querySelector('#services .section-tag').textContent = en.ui.servicesTag;
      document.querySelector('#services h2').textContent = en.ui.servicesTitle;
      document.querySelector('#process .section-tag').textContent = en.ui.processTag;
      document.querySelector('#process h2').textContent = en.ui.processTitle;
      document.querySelector('#education .section-tag').textContent = en.ui.eduTag;
      document.querySelector('#education h2').textContent = en.ui.eduTitle;
      document.querySelector('#skills .section-tag').textContent = en.ui.skillsTag;
      document.querySelector('#skills h2').textContent = en.ui.skillsTitle;
      document.querySelector('#projects .section-tag').textContent = en.ui.projectsTag;
      document.querySelector('#projects h2').textContent = en.ui.projectsTitle;
      document.querySelector('#projects .section-desc').textContent = en.ui.projectsDesc;
      document.querySelector('#contact .section-tag').textContent = en.ui.contactTag;
      document.querySelector('.back-top').textContent = en.ui.backTop;
    } else {
      const arNav = { navHome: 'الرئيسية', navProjects: 'أعمالي', navServices: 'الخدمات', navAbout: 'عنّي', navContact: 'تواصل', ctaProjects: 'استعرض أعمالي', ctaContact: 'تواصل معي' };
      document.querySelectorAll('[data-i18n]').forEach(el => { if (arNav[el.dataset.i18n]) el.textContent = arNav[el.dataset.i18n]; });
      document.getElementById('heroGreeting').textContent = 'أهلًا، أنا';
      document.querySelector('#about .section-tag').textContent = 'نبذة عني';
      document.querySelector('#about h2').textContent = 'خبرة عملية في حلول الأعمال والبيانات';
      document.querySelector('#services .section-tag').textContent = 'الخدمات';
      document.querySelector('#services h2').textContent = 'كيف يمكنني مساعدتك في مشروعك؟';
      document.querySelector('#process .section-tag').textContent = 'طريقة العمل';
      document.querySelector('#process h2').textContent = 'خطوات واضحة من الفكرة حتى التسليم';
      document.querySelector('#education .section-tag').textContent = 'المسيرة التعليمية';
      document.querySelector('#education h2').textContent = 'التعليم والتأهيل الأكاديمي';
      document.querySelector('#skills .section-tag').textContent = 'المهارات والتقنيات';
      document.querySelector('#skills h2').textContent = 'الأدوات التي أعمل بها يوميًا';
      document.querySelector('#projects .section-tag').textContent = 'معرض الأعمال';
      document.querySelector('#projects h2').textContent = 'مشاريع حقيقية قابلة للاستعراض';
      document.querySelector('#projects .section-desc').textContent = 'اضغط على أي مشروع لاستعراض المشكلة والحل والمميزات والتقنيات المستخدمة.';
      document.querySelector('#contact .section-tag').textContent = 'تواصل مباشر';
      document.querySelector('.back-top').textContent = 'العودة للأعلى ↑';
    }

    document.getElementById('currentYear').textContent = new Date().getFullYear();
    document.getElementById('brandMark').textContent = p.brandMark || 'أ ت';
    document.getElementById('brandName').textContent = p.name;
    document.getElementById('footerName').textContent = p.name;
    document.getElementById('heroAvailability').textContent = p.availability;
    document.getElementById('heroName').textContent = p.name;
    document.getElementById('heroHeadline').innerHTML = formatBidi(p.headline);
    document.getElementById('heroHeadlineAccent').textContent = p.headlineAccent;
    document.getElementById('heroSubtitle').innerHTML = formatBidi(p.subtitle);

    const av = document.getElementById('avatarContainer');
    av.innerHTML = p.avatarImage
      ? `<img src="${esc(p.avatarImage)}" alt="${esc(p.name)}">`
      : DEFAULT_AVATAR_SVG;

    document.getElementById('heroMetrics').innerHTML = (p.metrics || []).map(m =>
      `<div class="metric-item"><strong><bdi dir="ltr">${esc(m.value)}</bdi></strong><span>${formatBidi(m.label)}</span></div>`
    ).join('');

    Object.entries(state.sectionsVisible || {}).forEach(([key, visible]) => {
      const sec = document.querySelector(`[data-section="${key}"]`);
      const nav = document.querySelector(`[data-nav-section="${key}"]`);
      if (sec) sec.hidden = !visible;
      if (nav) nav.hidden = !visible;
    });

    document.getElementById('aboutParagraphs').innerHTML = (p.aboutParagraphs || []).map(t => `<p>${formatBidi(t)}</p>`).join('');
    document.getElementById('aboutHighlights').innerHTML = (p.highlights || []).map(h => `
      <div class="highlight-box">
        <div class="icon-pill" aria-hidden="true">${getIcon(h.icon)}</div>
        <h3>${formatBidi(h.title)}</h3>
        <p>${formatBidi(h.desc)}</p>
      </div>`).join('');

    document.getElementById('servicesGrid').innerHTML = servicesData.map(s => `
      <article class="service-card">
        <div class="card-edit-actions">
          <button type="button" class="card-edit-btn del" data-del-service="${esc(s.id)}">حذف</button>
        </div>
        <div class="icon-pill" aria-hidden="true">${getIcon(s.icon)}</div>
        <h3>${formatBidi(s.title)}</h3>
        <p>${formatBidi(s.desc)}</p>
        <span class="service-price">${formatBidi(s.price)}</span>
      </article>`).join('');

    const procEl = document.getElementById('processGrid');
    if (procEl) {
      procEl.innerHTML = processData.map(st => `
        <article class="process-card">
          <span class="process-num"><bdi dir="ltr">${esc(st.step)}</bdi></span>
          <h3>${formatBidi(st.title)}</h3>
          <p>${formatBidi(st.desc)}</p>
        </article>`).join('');
    }

    document.getElementById('educationTimeline').innerHTML = eduData.map(e => `
      <article class="timeline-item">
        <div class="card-edit-actions">
          <button type="button" class="card-edit-btn del" data-del-edu="${esc(e.id)}">حذف</button>
        </div>
        <span class="timeline-year"><bdi dir="ltr">${esc(e.year)}</bdi></span>
        <div class="timeline-body">
          <h3>${formatBidi(e.title)}</h3>
          <p class="timeline-org">${formatBidi(e.org)}</p>
          <p>${formatBidi(e.desc)}</p>
        </div>
      </article>`).join('');

    const flowLabels = isEn ? {
      aria: 'Workflow pipeline from raw data to business system and decision report',
      stage1Title: 'Raw Data',
      stage1Sub: 'Scattered sheets & records',
      stage2Title: 'Clean & Normalize',
      stage2Sub: 'Dedupe & map columns',
      stage3Title: 'Business System',
      stage3Sub: 'Apps & operational tools',
      stage4Title: 'Decision Report',
      stage4Sub: 'Clear KPIs & exports'
    } : {
      aria: 'مسار تحويل البيانات إلى نظام وتقرير',
      stage1Title: 'بيانات خام',
      stage1Sub: 'جداول وسجلات متفرقة',
      stage2Title: 'معالجة وتوحيد',
      stage2Sub: 'تنظيف وربط الأعمدة',
      stage3Title: 'نظام تشغيلي',
      stage3Sub: 'واجهات وأدوات أعمال',
      stage4Title: 'تقرير جاهز للقرار',
      stage4Sub: 'مؤشرات واضحة ودقيقة'
    };
    const ledgerFlowEl = document.getElementById('ledgerFlow');
    if (ledgerFlowEl) {
      ledgerFlowEl.setAttribute('aria-label', flowLabels.aria);
      ledgerFlowEl.querySelectorAll('[data-flow-i18n]').forEach(el => {
        const key = el.getAttribute('data-flow-i18n');
        if (flowLabels[key]) el.textContent = flowLabels[key];
      });
    }

    document.getElementById('skillsList').innerHTML = (state.skills || []).map((sk, idx) => `
      <span class="chip">
        <bdi dir="ltr">${esc(sk)}</bdi>
        <button type="button" class="chip-del" data-del-skill="${idx}" aria-label="حذف المهارة">×</button>
      </span>`).join('');

    const rawCaseLabel = isEn ? (en.ui.viewCaseStudy || 'View Case Study') : 'عرض دراسة الحالة';
    const cleanCaseLabel = rawCaseLabel.replace(/[←→]\s*$/, '').trim();
    const caseArrow = isEn ? '→' : '←';

    document.getElementById('projectsGrid').innerHTML = projectsData.map((pr, idx) => {
      const isFeatured = idx === 0 && projectsData.length >= 3;
      const modeClass = pr.imageMode === 'mobile-frame' ? 'mode-mobile-frame' : (pr.imageMode === 'center' ? 'mode-center' : 'mode-top');
      return `
      <article class="project-card ${isFeatured ? 'is-featured' : ''}">
        <div class="project-thumb ${modeClass}">
          <div class="card-edit-actions">
            <button type="button" class="card-edit-btn" data-edit-project="${esc(pr.id)}">تعديل</button>
            <button type="button" class="card-edit-btn del" data-del-project="${esc(pr.id)}">حذف</button>
          </div>
          ${renderProjectThumb(pr)}
        </div>
        <div class="project-body">
          ${isFeatured ? `<span class="featured-pill">${isEn ? en.ui.featuredPill : '★ مشروع مميز · دراسة حالة'}</span>` : `<span class="project-cat-inline">${formatBidi(pr.category)}</span>`}
          <h3>${formatBidi(pr.title)}</h3>
          <p>${formatBidi(pr.shortDesc)}</p>
          <div class="project-tags">${(pr.tags || []).map(t => `<span><bdi dir="ltr">${esc(t)}</bdi></span>`).join('')}</div>
          <button class="btn-link" type="button" data-open-project="${esc(pr.id)}"><span>${esc(cleanCaseLabel)}</span><span class="btn-link-arrow" aria-hidden="true">${caseArrow}</span></button>
        </div>
      </article>`;
    }).join('');

    // Contact (NO fake placeholder email/WhatsApp shown!)
    document.getElementById('contactHeading').innerHTML = formatBidi(c.heading || '');
    document.getElementById('contactSubheading').innerHTML = formatBidi(c.subheading || '');
    document.getElementById('platformPills').innerHTML = (c.platforms || []).map(pl =>
      `<a class="platform-pill" href="${esc(pl.url)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>${formatBidi(pl.name)}</span></a>`
    ).join('');

    const actions = [];
    if (c.email && !c.email.includes('example.com')) {
      actions.push(`<a href="mailto:${esc(c.email)}" class="contact-btn"><span class="badge-icon-wrap">${ICONS.mail}</span><div><small>${isEn ? en.ui.emailLabel : 'البريد الإلكتروني'}</small><strong><bdi dir="ltr">${esc(c.email)}</bdi></strong></div></a>`);
    }
    if (c.whatsapp) {
      const cleanWa = c.whatsapp.replace(/[^\d]/g, '');
      if (cleanWa.length >= 8) {
        actions.push(`<a href="https://wa.me/${esc(cleanWa)}" target="_blank" rel="noopener noreferrer" class="contact-btn"><span class="badge-icon-wrap">${ICONS.message}</span><div><small>${isEn ? en.ui.whatsappLabel : 'واتساب مباشر'}</small><strong>${isEn ? en.ui.whatsappCta : 'ابدأ محادثة فورية'}</strong></div></a>`);
      }
    }
    (c.platforms || []).slice(0, 2).forEach(pl => {
      actions.push(`<a href="${esc(pl.url)}" target="_blank" rel="noopener noreferrer" class="contact-btn"><span class="badge-icon-wrap">${ICONS.link}</span><div><small>${isEn ? en.ui.orderLabel : 'اطلب خدمة مباشرة'}</small><strong>${isEn ? `${en.ui.profilePrefix} ${esc(pl.name)}` : `حسابي على ${formatBidi(pl.name)}`}</strong></div></a>`);
    });
    document.getElementById('contactActions').innerHTML = actions.join('');
    observeMotionTargets(initialRenderDone);
    initialRenderDone = true;
  }

  // Event delegation
  document.addEventListener('click', e => {
    const openProj = e.target.closest('[data-open-project]');
    if (openProj) { lastFocusedEl = openProj; openProjectPreview(openProj.dataset.openProject); return; }

    const editProj = e.target.closest('[data-edit-project]');
    if (editProj) { lastFocusedEl = editProj; openProjectForm(editProj.dataset.editProject); return; }

    const delProj = e.target.closest('[data-del-project]');
    if (delProj) {
      if (confirm('هل تريد حذف هذا المشروع من البورتفوليو؟')) {
        state.projects = state.projects.filter(x => x.id !== delProj.dataset.delProject);
        saveState('تم حذف المشروع');
      }
      return;
    }

    const delSkill = e.target.closest('[data-del-skill]');
    if (delSkill) {
      state.skills.splice(Number(delSkill.dataset.delSkill), 1);
      saveState('تم حذف المهارة');
      return;
    }

    const delSrv = e.target.closest('[data-del-service]');
    if (delSrv) {
      state.services = state.services.filter(x => x.id !== delSrv.dataset.delService);
      saveState('تم حذف الخدمة');
      return;
    }

    const delEdu = e.target.closest('[data-del-edu]');
    if (delEdu) {
      state.education = state.education.filter(x => x.id !== delEdu.dataset.delEdu);
      saveState('تم حذف العنصر التعليمي');
      return;
    }

    const openTab = e.target.closest('[data-open-tab]');
    if (openTab) { lastFocusedEl = openTab; openCmsDrawer(openTab.dataset.openTab); return; }
  });

  // Project Details Case-Study Modal (with focus restoration)
  const projModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalClose');

  function closeModal(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function openProjectPreview(id) {
    const rawPr = state.projects.find(x => x.id === id);
    if (!rawPr) return;
    const isEn = currentLang === 'en' && window.PORTFOLIO_EN;
    const tr = isEn ? window.PORTFOLIO_EN.projects.find(x => x.id === id) : null;
    const pr = tr ? { ...rawPr, ...tr } : rawPr;

    document.getElementById('modalCoverWrap').innerHTML = pr.image ? `<img src="${esc(pr.image)}" alt="${esc(pr.title)}">` : '';
    document.getElementById('modalCategory').innerHTML = formatBidi(pr.category);
    document.getElementById('modalTitle').innerHTML = formatBidi(pr.title);

    const cs = document.getElementById('modalCaseStudy');
    if (pr.problem || pr.solution) {
      cs.hidden = false;
      cs.innerHTML = `
        ${pr.problem ? `<div class="case-box"><strong>${isEn ? window.PORTFOLIO_EN.ui.problemLabel : 'المشكلة'}</strong><p>${formatBidi(pr.problem)}</p></div>` : ''}
        ${pr.solution ? `<div class="case-box"><strong>${isEn ? window.PORTFOLIO_EN.ui.solutionLabel : 'الحل المنفّذ'}</strong><p>${formatBidi(pr.solution)}</p></div>` : ''}`;
    } else {
      cs.hidden = true;
      cs.innerHTML = '';
    }

    document.getElementById('modalDesc').innerHTML = formatBidi(pr.fullDesc || pr.shortDesc);
    document.getElementById('modalFeatures').innerHTML = (pr.features || []).map(f => `<li>${formatBidi(f)}</li>`).join('');
    document.getElementById('modalTags').innerHTML = (pr.tags || []).map(t => `<span><bdi dir="ltr">${esc(t)}</bdi></span>`).join('');
    document.getElementById('modalLinkWrap').innerHTML = pr.link
      ? `<a href="${esc(pr.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${esc(pr.linkLabel || (isEn ? 'Open Link' : 'فتح الرابط'))} ↗</a>`
      : '';
    projModal.hidden = false;
    modalCloseBtn?.focus();
  }
  modalCloseBtn?.addEventListener('click', () => closeModal(projModal));
  projModal?.addEventListener('click', e => { if (e.target === projModal) closeModal(projModal); });

  // Edit Mode Toggle (Ctrl+Shift+E unlocks anytime!)
  const editModeLabel = document.getElementById('editModeLabel');
  const cmsBar = document.getElementById('cmsBar');

  function setEditMode(on) {
    editMode = on;
    if (on && editModeBtn) editModeBtn.hidden = false;
    document.body.classList.toggle('is-editing', on);
    if (cmsBar) cmsBar.hidden = !on;
    if (editModeLabel) editModeLabel.textContent = on ? 'معاينة الزائر' : 'وضع التعديل';
  }
  editModeBtn?.addEventListener('click', () => setEditMode(!editMode));

  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
      e.preventDefault();
      setEditMode(!editMode);
      showToast(editMode ? 'تم تفعيل وضع التعديل (Ctrl+Shift+E)' : 'تم العودة لمعاينة الزائر');
    } else if (e.key === 'Escape') {
      closeModal(projModal);
      closeModal(pfModal);
      closeModal(drawerBackdrop);
    }
  });

  // Add / Edit Project Form Modal
  const pfModal = document.getElementById('projectFormModal');
  const pfForm = document.getElementById('projectForm');

  function openProjectForm(editId = null) {
    pfForm.reset();
    document.getElementById('pfId').value = '';
    if (editId) {
      const pr = state.projects.find(x => x.id === editId);
      if (!pr) return;
      document.getElementById('projectFormHeading').textContent = 'تعديل المشروع';
      document.getElementById('pfId').value = pr.id;
      document.getElementById('pfTitle').value = pr.title;
      document.getElementById('pfCategory').value = pr.category;
      document.getElementById('pfShortDesc').value = pr.shortDesc;
      document.getElementById('pfProblem').value = pr.problem || '';
      document.getElementById('pfSolution').value = pr.solution || '';
      document.getElementById('pfFeatures').value = (pr.features || []).join('\n');
      document.getElementById('pfTags').value = (pr.tags || []).join(', ');
      document.getElementById('pfImageMode').value = pr.imageMode || 'top';
      document.getElementById('pfLink').value = pr.link || '';
      document.getElementById('pfLinkLabel').value = pr.linkLabel || '';
      document.getElementById('pfImage').value = pr.image || '';
    } else {
      document.getElementById('projectFormHeading').textContent = 'إضافة مشروع جديد';
    }
    pfModal.hidden = false;
    document.getElementById('pfTitle')?.focus();
  }

  document.getElementById('quickAddProjectBtn')?.addEventListener('click', () => openProjectForm());
  document.getElementById('addProjectSectionBtn')?.addEventListener('click', () => openProjectForm());
  document.getElementById('projectFormClose')?.addEventListener('click', () => closeModal(pfModal));
  document.getElementById('projectFormCancel')?.addEventListener('click', () => closeModal(pfModal));

  document.getElementById('pfImageFile')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast('يفضّل ضغط الصورة لأقل من 1.5MB لتسريع التحميل');
    }
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('pfImage').value = reader.result; };
    reader.readAsDataURL(file);
  });

  pfForm?.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('pfId').value || `proj-${Date.now()}`;
    const item = {
      id,
      title: document.getElementById('pfTitle').value.trim(),
      category: document.getElementById('pfCategory').value.trim(),
      shortDesc: document.getElementById('pfShortDesc').value.trim(),
      problem: document.getElementById('pfProblem').value.trim(),
      solution: document.getElementById('pfSolution').value.trim(),
      fullDesc: document.getElementById('pfShortDesc').value.trim(),
      features: document.getElementById('pfFeatures').value.split('\n').map(s => s.trim()).filter(Boolean),
      tags: document.getElementById('pfTags').value.split(',').map(s => s.trim()).filter(Boolean),
      imageMode: document.getElementById('pfImageMode').value,
      link: document.getElementById('pfLink').value.trim(),
      linkLabel: document.getElementById('pfLinkLabel').value.trim(),
      image: document.getElementById('pfImage').value.trim()
    };
    const idx = state.projects.findIndex(x => x.id === id);
    if (idx >= 0) state.projects[idx] = item;
    else state.projects.unshift(item);
    closeModal(pfModal);
    saveState(idx >= 0 ? 'تم تحديث المشروع بنجاح' : 'تمت إضافة المشروع الجديد بنجاح');
  });

  // Full CMS Control Drawer
  const drawerBackdrop = document.getElementById('cmsDrawerBackdrop');
  const drawerBody = document.getElementById('cmsDrawerBody');

  function openCmsDrawer(tab = 'profile') {
    activeCmsTab = tab;
    drawerBackdrop.hidden = false;
    renderCmsTab();
  }
  document.getElementById('openCmsDrawerBtn')?.addEventListener('click', () => openCmsDrawer('profile'));
  document.getElementById('editHeroQuickBtn')?.addEventListener('click', () => openCmsDrawer('profile'));
  document.getElementById('closeCmsDrawerBtn')?.addEventListener('click', () => closeModal(drawerBackdrop));
  drawerBackdrop?.addEventListener('click', e => { if (e.target === drawerBackdrop) closeModal(drawerBackdrop); });

  document.getElementById('cmsTabs')?.addEventListener('click', e => {
    const btn = e.target.closest('.cms-tab');
    if (!btn) return;
    activeCmsTab = btn.dataset.tab;
    renderCmsTab();
  });

  function renderCmsTab() {
    document.querySelectorAll('.cms-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === activeCmsTab));

    if (activeCmsTab === 'profile') {
      const p = state.profile;
      drawerBody.innerHTML = `
        <form id="cmsProfileForm" class="cms-form">
          <label>الاسم المعروض<input type="text" name="name" value="${esc(p.name)}" required></label>
          <label>حالة التفرغ<input type="text" name="availability" value="${esc(p.availability)}"></label>
          <label>المسمى المهني الرئيسي<input type="text" name="headline" value="${esc(p.headline)}"></label>
          <label>التخصص المميز (سطر إنجليزي نظيف)<input type="text" name="headlineAccent" value="${esc(p.headlineAccent)}"></label>
          <label>الوصف المختصر<textarea name="subtitle" rows="3">${esc(p.subtitle)}</textarea></label>
          <label>فقرات "نبذة عني" (افصل كل فقرة بسطر فارغ)<textarea name="about" rows="5">${esc((p.aboutParagraphs || []).join('\n\n'))}</textarea></label>
          <label>رابط صورتك الشخصية أو مسارها<input type="text" name="avatarImage" id="cmsAvatarUrl" value="${esc(p.avatarImage || '')}" placeholder="assets/my-photo.webp"></label>
          <label>رفع صورة شخصية من جهازك<input type="file" id="cmsAvatarFile" accept="image/*"></label>
          <button type="submit" class="btn btn-primary">حفظ بيانات الملف الشخصي</button>
        </form>`;
      document.getElementById('cmsAvatarFile').addEventListener('change', ev => {
        const f = ev.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { document.getElementById('cmsAvatarUrl').value = r.result; };
        r.readAsDataURL(f);
      });
      document.getElementById('cmsProfileForm').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        state.profile.name = fd.get('name').trim();
        state.profile.availability = fd.get('availability').trim();
        state.profile.headline = fd.get('headline').trim();
        state.profile.headlineAccent = fd.get('headlineAccent').trim();
        state.profile.subtitle = fd.get('subtitle').trim();
        state.profile.avatarImage = fd.get('avatarImage').trim();
        state.profile.aboutParagraphs = fd.get('about').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
        saveState('تم حفظ بيانات الملف الشخصي');
      });
    } else if (activeCmsTab === 'services') {
      drawerBody.innerHTML = `
        <form id="cmsAddServiceForm" class="cms-form">
          <div class="form-row-2">
            <label>الأيقونة<select name="icon"><option value="sparkles">بيانات / تنظيف</option><option value="chart">تقارير ومبيعات</option><option value="monitor">ويب / سطح مكتب</option><option value="smartphone">موبايل Flutter</option></select></label>
            <label>السعر المبدئي<input type="text" name="price" placeholder="يبدأ من $15"></label>
          </div>
          <label>اسم الخدمة *<input type="text" name="title" required></label>
          <label>وصف الخدمة *<textarea name="desc" rows="2" required></textarea></label>
          <button type="submit" class="btn btn-primary">+ إضافة الخدمة</button>
        </form>
        <div class="cms-list">
          ${state.services.map(s => `
            <div class="cms-list-item">
              <div><strong>${formatBidi(s.title)}</strong><small>${esc(s.price)}</small></div>
              <button type="button" class="cms-btn cms-btn-danger" data-cms-del-srv="${esc(s.id)}">حذف</button>
            </div>`).join('')}
        </div>`;
      document.getElementById('cmsAddServiceForm').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        state.services.push({
          id: `srv-${Date.now()}`,
          icon: fd.get('icon'),
          title: fd.get('title').trim(),
          price: fd.get('price').trim() || 'حسب النطاق',
          desc: fd.get('desc').trim()
        });
        saveState('تمت إضافة الخدمة');
        renderCmsTab();
      });
      drawerBody.querySelectorAll('[data-cms-del-srv]').forEach(b => b.addEventListener('click', () => {
        state.services = state.services.filter(x => x.id !== b.dataset.cmsDelSrv);
        saveState('تم حذف الخدمة');
        renderCmsTab();
      }));
    } else if (activeCmsTab === 'skills') {
      drawerBody.innerHTML = `
        <form id="cmsAddSkillForm" class="cms-form">
          <label>أضف مهارة جديدة (أو عدة مهارات مفصولة بفاصلة \`,\`)<input type="text" name="skill" required placeholder="مثال: Power Query, Next.js"></label>
          <button type="submit" class="btn btn-primary">+ إضافة المهارة</button>
        </form>
        <div class="cms-list">
          ${state.skills.map((sk, i) => `
            <div class="cms-list-item">
              <strong><bdi dir="ltr">${esc(sk)}</bdi></strong>
              <button type="button" class="cms-btn cms-btn-danger" data-cms-del-sk="${i}">حذف</button>
            </div>`).join('')}
        </div>`;
      document.getElementById('cmsAddSkillForm').addEventListener('submit', ev => {
        ev.preventDefault();
        new FormData(ev.target).get('skill').split(',').map(s => s.trim()).filter(Boolean).forEach(sk => {
          if (!state.skills.includes(sk)) state.skills.push(sk);
        });
        saveState('تمت إضافة المهارة');
        renderCmsTab();
      });
      drawerBody.querySelectorAll('[data-cms-del-sk]').forEach(b => b.addEventListener('click', () => {
        state.skills.splice(Number(b.dataset.cmsDelSk), 1);
        saveState('تم حذف المهارة');
        renderCmsTab();
      }));
    } else if (activeCmsTab === 'education') {
      drawerBody.innerHTML = `
        <form id="cmsAddEduForm" class="cms-form">
          <div class="form-row-2">
            <label>الفترة الزمنية *<input type="text" name="year" required placeholder="2024 – 2026"></label>
            <label>الجهة / الجامعة *<input type="text" name="org" required></label>
          </div>
          <label>العنوان / الدرجة *<input type="text" name="title" required></label>
          <label>وصف مختصر<textarea name="desc" rows="2"></textarea></label>
          <button type="submit" class="btn btn-primary">+ إضافة للقائمة</button>
        </form>
        <div class="cms-list">
          ${state.education.map(ed => `
            <div class="cms-list-item">
              <div><strong>${formatBidi(ed.title)}</strong><small>${esc(ed.org)} (${esc(ed.year)})</small></div>
              <button type="button" class="cms-btn cms-btn-danger" data-cms-del-ed="${esc(ed.id)}">حذف</button>
            </div>`).join('')}
        </div>`;
      document.getElementById('cmsAddEduForm').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        state.education.unshift({
          id: `edu-${Date.now()}`,
          year: fd.get('year').trim(),
          org: fd.get('org').trim(),
          title: fd.get('title').trim(),
          desc: fd.get('desc').trim()
        });
        saveState('تمت الإضافة بنجاح');
        renderCmsTab();
      });
      drawerBody.querySelectorAll('[data-cms-del-ed]').forEach(b => b.addEventListener('click', () => {
        state.education = state.education.filter(x => x.id !== b.dataset.cmsDelEd);
        saveState('تم الحذف');
        renderCmsTab();
      }));
    } else if (activeCmsTab === 'contact') {
      const c = state.contact;
      drawerBody.innerHTML = `
        <form id="cmsContactForm" class="cms-form">
          <label>عنوان قسم التواصل<input type="text" name="heading" value="${esc(c.heading)}"></label>
          <label>نص الترحيب<textarea name="subheading" rows="2">${esc(c.subheading)}</textarea></label>
          <label>بريدك الإلكتروني الحقيقي (يظهر فقط عند تعبئته)<input type="email" name="email" value="${esc(c.email || '')}" placeholder="yourname@gmail.com"></label>
          <label>رقم واتساب دولي (مثال: 2010XXXXXXXX)<input type="text" name="whatsapp" value="${esc(c.whatsapp || '')}"></label>
          <button type="submit" class="btn btn-primary">حفظ بيانات التواصل</button>
        </form>
        <hr style="margin:1.2rem 0;border:none;border-top:1px solid var(--border)">
        <form id="cmsAddPlatformForm" class="cms-form">
          <div class="form-row-2">
            <label>اسم المنصة *<input type="text" name="name" required placeholder="مثال: GitHub"></label>
            <label>الرابط *<input type="url" name="url" required placeholder="https://..."></label>
          </div>
          <button type="submit" class="btn btn-secondary">+ إضافة رابط منصة</button>
        </form>
        <div class="cms-list">
          ${(c.platforms || []).map(pl => `
            <div class="cms-list-item">
              <div><strong>${formatBidi(pl.name)}</strong><small>${esc(pl.url)}</small></div>
              <button type="button" class="cms-btn cms-btn-danger" data-cms-del-pl="${esc(pl.id)}">حذف</button>
            </div>`).join('')}
        </div>`;
      document.getElementById('cmsContactForm').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        state.contact.heading = fd.get('heading').trim();
        state.contact.subheading = fd.get('subheading').trim();
        state.contact.email = fd.get('email').trim();
        state.contact.whatsapp = fd.get('whatsapp').trim();
        saveState('تم حفظ بيانات التواصل');
      });
      document.getElementById('cmsAddPlatformForm').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        state.contact.platforms.push({ id: `pl-${Date.now()}`, name: fd.get('name').trim(), url: fd.get('url').trim() });
        saveState('تمت إضافة المنصة');
        renderCmsTab();
      });
      drawerBody.querySelectorAll('[data-cms-del-pl]').forEach(b => b.addEventListener('click', () => {
        state.contact.platforms = state.contact.platforms.filter(x => x.id !== b.dataset.cmsDelPl);
        saveState('تم حذف المنصة');
        renderCmsTab();
      }));
    } else if (activeCmsTab === 'sections') {
      const labels = {
        about: 'قسم نبذة عني',
        services: 'قسم الخدمات',
        education: 'قسم التعليم والخبرة',
        skills: 'قسم المهارات',
        projects: 'قسم معرض الأعمال',
        contact: 'قسم التواصل والمنصات'
      };
      drawerBody.innerHTML = `<div class="cms-list">` +
        Object.entries(labels).map(([k, lbl]) => `
          <label class="toggle-row">
            <span>${lbl}</span>
            <input type="checkbox" data-toggle-sec="${k}" ${state.sectionsVisible[k] ? 'checked' : ''}>
          </label>`).join('') + `</div>`;
      drawerBody.querySelectorAll('[data-toggle-sec]').forEach(cb => cb.addEventListener('change', () => {
        state.sectionsVisible[cb.dataset.toggleSec] = cb.checked;
        saveState('تم تحديث إظهار الأقسام');
      }));
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  document.getElementById('exportDataJsBtn')?.addEventListener('click', () => {
    const nextExport = clone(state);
    nextExport.dataVersion = (nextExport.dataVersion || 2) + 1;
    const js = `// Exported from Adham Tamer Live Portfolio CMS\nwindow.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(nextExport, null, 2)};\n`;
    downloadFile('portfolio-data.js', js, 'application/javascript;charset=utf-8');
    showToast('تم تصدير portfolio-data.js بإصدار جديد — استبدله في المجلد للنشر!');
  });

  document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
    downloadFile('adham-portfolio-backup.json', JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
    showToast('تم تنزيل النسخة الاحتياطية JSON');
  });

  document.getElementById('importJsonInput')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          parsed.dataVersion = window.DEFAULT_PORTFOLIO_DATA.dataVersion;
          state = parsed;
          saveState('تم استيراد بيانات البورتفوليو بنجاح');
        } else {
          showToast('صيغة الملف غير صحيحة');
        }
      } catch (err) {
        showToast('تعذّر قراءة ملف JSON');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDataBtn')?.addEventListener('click', () => {
    if (confirm('هل تريد استعادة البيانات الافتراضية ومسح التعديلات المؤقتة؟')) {
      localStorage.removeItem(STORAGE_KEY);
      state = clone(window.DEFAULT_PORTFOLIO_DATA);
      renderAll();
      showToast('تمت استعادة البيانات الافتراضية');
    }
  });

  renderAll();
})();
