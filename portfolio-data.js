// ==========================================================================
// Adham Tamer — Portfolio Data Source (v2 — Optimized & BiDi-Clean)
// Open index.html?edit=1 (or press Ctrl+Shift+E) to activate Live Edit Mode.
// ==========================================================================

window.DEFAULT_PORTFOLIO_DATA = {
  dataVersion: 4,
  profile: {
    brandMark: "أ ت",
    name: "أدهم تامر",
    nameEn: "Adham Tamer",
    availability: "متاح لمشاريع العمل الحر والتعاون التقني",
    headline: "مطوّر حلول برمجية وأدوات أعمال",
    headlineAccent: "Excel · React · Flutter",
    subtitle:
      "أحوّل ملفات Excel الفوضوية إلى تقارير جاهزة للقرار، وأبني تطبيقات مبيعات ومخزون وواجهات ويب سريعة تدعم العربية والإنجليزية بوضوح ودقة.",
    location: "مصر",
    avatarImage: "assets/avatar.webp",
    metrics: [
      { value: "5", label: "مشاريع تطبيقية منشورة" },
      { value: "5", label: "خدمات منشورة (نفذلي وكاف)" },
      { value: "RTL / LTR", label: "واجهات عربية وإنجليزية" }
    ],
    aboutParagraphs: [
      "أنا أدهم تامر، مطوّر برمجيات أركز على بناء أدوات الأعمال العملية، وتنظيف ومعالجة البيانات، وتطوير أنظمة نقاط البيع (POS) وإدارة المخزون باستخدام Microsoft Excel وPython وReact وTypeScript وNode.js وSQLite وElectron وFlutter.",
      "يميزني الفهم العملي لسير عمل المبيعات والفواتير والمخزون، ما يساعدني على تحويل متطلبات العمل اليومية إلى ملفات منظمة أو تطبيقات عملية واضحة وسهلة الاستخدام."
    ],
    highlights: [
      { icon: "table", title: "تنظيف ودمج Excel وCSV", desc: "إزالة التكرارات، توحيد التواريخ والأسعار، ودمج الملفات المتعددة بدقة." },
      { icon: "chart", title: "تقارير المبيعات والمخزون", desc: "حساب الوارد والمنصرف والرصيد المتبقي مع تنبيهات النفاد ومؤشرات KPIs." },
      { icon: "monitor", title: "تطبيقات React وElectron", desc: "لوحات تحكم إدارية وأنظمة كاشير سطح مكتب محلية بقاعدة بيانات SQLite." },
      { icon: "smartphone", title: "تطبيقات Flutter وPWA", desc: "تطبيقات موبايل وويب أوفلاين متجاوبة تدعم العربية (RTL) والإنجليزية." }
    ]
  },

  sectionsVisible: {
    about: true,
    services: true,
    process: true,
    education: true,
    skills: true,
    projects: true,
    contact: true
  },

  processSteps: [
    { step: "01", title: "فهم المتطلبات والبيانات", desc: "أراجع ملفاتك أو فكرة التطبيق وأحدد النطاق الدقيق والمخرجات المتوقعة قبل البدء." },
    { step: "02", title: "الاتفاق على السعر والمدة", desc: "توضيح واضح لما يشمله التسليم ومدة التنفيذ وجولات التعديل دون مفاجآت." },
    { step: "03", title: "التنفيذ والاختبار العملي", desc: "تنظيف البيانات أو بناء الواجهات مع التحقق من صحة النتائج وتناسق العرض على كل الشاشات." },
    { step: "04", title: "التسليم المنظم والمراجعة", desc: "تسليم الملفات أو الكود المصدري منظمًا وجاهزًا للاستخدام مع تنفيذ جولة التعديلات المتفق عليها." }
  ],

  services: [
    {
      id: "srv-1",
      icon: "sparkles",
      title: "تنظيف وتنظيم ملفات Excel وCSV",
      price: "يبدأ من $5",
      desc: "إزالة التكرارات، إصلاح التنسيقات غير الموحدة، دمج عدة ملفات في شيت واحد منظم، وتصدير ملف جاهز للاستخدام."
    },
    {
      id: "srv-2",
      icon: "chart",
      title: "تقارير المبيعات والمخزون التفاعلية",
      price: "يبدأ من $10",
      desc: "بناء ملفات Excel احترافية لمتابعة حركة المخزون والأرباح وتنبيهات إعادة الطلب مع رسوم بيانية واضحة."
    },
    {
      id: "srv-3",
      icon: "monitor",
      title: "واجهات ويب ولوحات تحكم (React / JS)",
      price: "حسب النطاق",
      desc: "تطوير صفحات شخصية، لوحات إدارة جداول وبيانات، وواجهات سريعة متجاوبة بالوضعين الفاتح والداكن."
    },
    {
      id: "srv-4",
      icon: "smartphone",
      title: "تطبيقات Flutter وأنظمة POS أوفلاين",
      price: "حسب النطاق",
      desc: "تطوير واجهات موبايل متجاوبة وتطبيقات مبيعات ومخزون تعمل بدون إنترنت مع حفظ محلي منظم."
    }
  ],

  education: [
    {
      id: "edu-1",
      year: "2022 – 2026",
      title: "كلية تكنولوجيا الصناعة والطاقة — تشغيل وصيانة ماكينات الغزل والنسيج",
      org: "جامعة 6 أكتوبر التكنولوجية (مصر)",
      desc: "دراسة تطبيقية مع تطوير ذاتي مستمر في هندسة البرمجيات، معالجة البيانات، وبناء أنظمة الأعمال والمخزون."
    }
  ],

  skills: [
    "Microsoft Excel",
    "Data Cleaning & CSV",
    "Inventory & Sales Reporting",
    "Python · Pandas · FastAPI",
    "React",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5 & CSS3",
    "Node.js & Express",
    "Electron Desktop",
    "SQLite & SQL",
    "Flutter & Dart",
    "Progressive Web Apps (PWA)",
    "RTL / LTR UI Design"
  ],

  projects: [
    {
      id: "proj-1",
      category: "معالجة بيانات وويب",
      title: "أداة تنظيف ودمج ملفات Excel وCSV",
      shortDesc: "تطبيق ويب عربي متكامل لتنظيف الجداول، ربط الأعمدة المترادفة، إزالة التكرارات، وتصدير ملفات XLSX/CSV/JSON مع تقرير جودة.",
      problem: "تعاني المتاجر والشركات من ملفات Excel/CSV مكررة ومتضاربة الأعمدة (مثل الهاتف/الموبايل) وتواريخ عربية وأرقام غير موحدة تعطل التحليل والاستيراد.",
      solution: "بنيت تطبيق ويب بـ Python (FastAPI وPandas) مع واجهة عربية تفاعلية تفحص الأعمدة وتقترح ربط المرادفات تلقائيًا ثم تنظف الملفات وتصدر تقرير تغييرات فوري.",
      fullDesc: "مشروع شخصي تطبيقي ببيانات تجريبية يوضح أتمتة تنظيف ودمج الجداول التجارية وتصديرها بصيغ XLSX وCSV (UTF-8) وJSON.",
      image: "assets/excel_cleaner.webp",
      imageMode: "top",
      features: [
        "ربط الأعمدة المترادفة تلقائيًا قبل الدمج وتحديد أعمدة كشف التكرار.",
        "توحيد أرقام الهواتف (مصر/السعودية/الإمارات)، التواريخ العربية، والعملات.",
        "حماية من حقن الصيغ وتصدير ملفات جاهزة مباشرة لـ Excel العربي."
      ],
      tags: ["Python", "Pandas", "FastAPI", "Excel/CSV", "JavaScript"],
      link: "https://github.com/domavgaum-svg/excel-csv-data-cleaner",
      linkLabel: "استعراض المشروع والكود على GitHub"
    },
    {
      id: "proj-2",
      category: "تطبيق سطح مكتب POS",
      title: "نظام نقاط البيع والكاشير — Nuqta POS",
      shortDesc: "تطبيق سطح مكتب لإدارة المبيعات والفواتير وطاولات المطاعم يعمل أوفلاين بقاعدة بيانات SQLite.",
      problem: "تحتاج المحلات والمطاعم الصغيرة إلى نظام كاشير سريع لا يتوقف عند انقطاع الإنترنت ويطبع إيصالات 80mm بسهولة.",
      solution: "طوّرت تطبيق سطح مكتب محلي بـ Electron وReact وTypeScript وSQLite مع شاشة بيع سريعة ومخطط طاولات ونظام فواتير منظم.",
      fullDesc: "مشروع شخصي تطبيقي لنظام نقاط بيع متكامل يعمل محليًا بدون الحاجة لخادم خارجي.",
      image: "assets/nuqta_pos.webp",
      imageMode: "top",
      features: [
        "شاشة بيع سريعة مع إدارة الأصناف والخصومات وحساب الضريبة.",
        "إدارة مخطط صالة المطعم وطباعة الإيصالات الحرارية (80mm).",
        "قاعدة بيانات محلية SQLite لضمان العمل المستمر بدون إنترنت."
      ],
      tags: ["Electron", "React", "TypeScript", "SQLite", "POS"],
      link: "https://github.com/domavgaum-svg/nuqta-pos-desktop",
      linkLabel: "استعراض المشروع والكود على GitHub"
    },
    {
      id: "proj-3",
      category: "تطبيق موبايل Flutter",
      title: "تطبيق يومية للمبيعات والمخزون — Yomia POS",
      shortDesc: "تطبيق موبايل أوفلاين مبني بـ Flutter لمتابعة المبيعات اليومية والمنتجات وحركة المخزون بواجهة عربية.",
      problem: "أصحاب المتاجر الصغيرة يحتاجون لمتابعة المبيعات ورصيد المخزون من الهاتف مباشرة دون اشتراكات سحابية شهرية.",
      solution: "صممت وبنيت تطبيق Flutter بنهج Offline-First يضم لوحة متابعة يومية، شاشة بيع، إدارة منتجات، ومراقبة مخزون بواجهة RTL.",
      fullDesc: "مشروع شخصي تطبيقي يعرض بناء تطبيقات موبايل عربية متجاوبة للأعمال اليومية.",
      image: "assets/yomia_pos.webp",
      imageMode: "mobile-frame",
      features: [
        "لوحة تحكم يومية لمتابعة المبيعات والطلبات والرصيد.",
        "إدارة الأصناف والكميات وحركة المخزون محليًا بدون إنترنت.",
        "تصميم موبايل عربي متجاوب وسهل الاستخدام اليومي."
      ],
      tags: ["Flutter", "Dart", "Offline-First", "Inventory", "Mobile UI"],
      link: "https://github.com/domavgaum-svg/yomia-pos-flutter",
      linkLabel: "استعراض المشروع والكود على GitHub"
    },
    {
      id: "proj-4",
      category: "تقارير Excel للأعمال",
      title: "نظام تقارير المبيعات وحركة المخزون على Excel",
      shortDesc: "ملف Excel منظم لمتابعة الوارد والمنصرف والرصيد المتبقي وتنبيهات النفاد وملخص الأرباح تلقائيًا.",
      problem: "تتبع المخزون اليدوي يؤدي لنفاد أصناف مفاجئ وأخطاء في حساب صافي الأرباح الشهرية.",
      solution: "صممت نموذج Excel تطبيقي (ببيانات تجريبية) يربط رصيد الافتتاح والوارد والمنصرف بالرصيد المتبقي مع تنبيهات نفاد شرطية وملخص KPIs.",
      fullDesc: "نموذج عملي جاهز للتخصيص لأي نشاط تجاري أو مخزن.",
      image: "assets/inventory_excel.webp",
      imageMode: "top",
      features: [
        "معادلات ديناميكية لحساب الأرصدة وحركة المخزون دون أخطاء يدوية.",
        "تنبيهات تلقائية للأصناف القريبة من النفاد (Low-Stock Alerts).",
        "سجل مبيعات وأرباح منظم مع ملخص KPIs واضح للإدارة."
      ],
      tags: ["Microsoft Excel", "Inventory", "Sales Report", "KPIs"],
      link: "https://kafiil.com/service/257560",
      linkLabel: "معاينة الخدمة على كاف"
    },
    {
      id: "proj-5",
      category: "تطبيق ويب أوفلاين PWA",
      title: "مدرب الكتابة السريعة — Typing Trainer PWA",
      shortDesc: "تطبيق ويب يعمل بدون إنترنت بواجهتي RTL وLTR لقياس سرعة الكتابة (WPM) والدقة لحظيًا.",
      problem: "معظم مواقع التدريب على الكتابة العربية تتطلب اتصالًا دائمًا بالإنترنت أو لا تدعم التبديل السلس بين العربية والإنجليزية.",
      solution: "بنيت تطبيق ويب تقدمي (PWA) خفيف يعمل أوفلاين بالكامل ويحسب سرعة الكتابة ونسبة الدقة لحظيًا مع دعم RTL/LTR.",
      fullDesc: "مشروع شخصي تطبيقي يبرز بناء تطبيقات ويب أوفلاين سريعة بدون مكتبات ثقيلة.",
      image: "assets/typing_pwa.webp",
      imageMode: "center",
      features: [
        "يعمل بدون اتصال بالإنترنت (Service Worker وLocalStorage).",
        "دعم كامل للغتين العربية (RTL) والإنجليزية (LTR).",
        "إحصاءات لحظية لسرعة الكتابة ونسبة الدقة."
      ],
      tags: ["PWA", "HTML5", "CSS3", "JavaScript", "RTL/LTR"],
      link: "https://domavgaum-svg.github.io/offline-typing-trainer-pwa/",
      linkLabel: "تجربة التطبيق مباشرة أونلاين"
    }
  ],

  contact: {
    heading: "هل لديك مشروع بيانات أو تطبيق تريد تنفيذه؟",
    subheading: "تواصل معي مباشرة عبر البريد الإلكتروني أو عبر منصات العمل الحر الموثّقة لمناقشة تفاصيل مشروعك والمدة المناسبة.",
    email: "adhamtamerq@gmail.com",
    whatsapp: "",
    platforms: [
      { id: "pl-0", name: "GitHub", url: "https://github.com/domavgaum-svg" },
      { id: "pl-1", name: "نفذلي (Nafezly)", url: "https://nafezly.com/u/Adham_Tamer" },
      { id: "pl-2", name: "كاف (Kafiil)", url: "https://kafiil.com/u/adham_tamer2" },
      { id: "pl-3", name: "Upwork", url: "https://www.upwork.com/freelancers/~01e995c3bd21d2c6ba" },
      { id: "pl-4", name: "Freelancer", url: "https://www.freelancer.com/u/adhamt3" },
      { id: "pl-5", name: "Contra", url: "https://contra.com/adham_tamer_2yc1zcxq/about" }
    ]
  }
};


// ==========================================================================
// English Translation Pack (v5 — Used when switching to EN or ?lang=en)
// ==========================================================================
window.PORTFOLIO_EN = {
  ui: {
    navHome: "Home",
    navProjects: "Projects",
    navServices: "Services",
    navAbout: "About",
    navContact: "Contact",
    ctaProjects: "Explore Projects",
    ctaContact: "Contact Me",
    heroGreeting: "Hi, I'm",
    themeLight: "Light",
    themeDark: "Dark",
    aboutTag: "About Me",
    aboutTitle: "Practical Experience in Business Software & Data",
    servicesTag: "Services",
    servicesTitle: "How I Can Help With Your Project",
    processTag: "How I Work",
    processTitle: "Clear Steps From Scope to Delivery",
    eduTag: "Education",
    eduTitle: "Academic Background",
    skillsTag: "Skills & Stack",
    skillsTitle: "Tools I Work With Daily",
    projectsTag: "Portfolio",
    projectsTitle: "Real Applied Projects & Case Studies",
    projectsDesc: "Click any project to view the problem, solution, features, and tech stack.",
    contactTag: "Direct Contact",
    featuredPill: "★ Featured · Case Study",
    viewCaseStudy: "View Case Study →",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    featuresLabel: "Key Features Built",
    techLabel: "Technologies Used",
    rights: "All rights reserved.",
    backTop: "Back to top ↑",
    emailLabel: "Email",
    whatsappLabel: "Direct WhatsApp",
    whatsappCta: "Start a chat",
    orderLabel: "Order or hire directly on",
    profilePrefix: "My profile on"
  },
  profile: {
    brandMark: "AT",
    name: "Adham Tamer",
    availability: "Available for Freelance & Technical Projects",
    headline: "Business Software & Data Developer",
    headlineAccent: "Excel · React · Flutter",
    subtitle: "I turn messy Excel & CSV files into decision-ready reports and build fast offline-first POS, inventory, and web applications with clean Arabic RTL & English LTR interfaces.",
    metrics: [
      { value: "5", label: "Applied Projects" },
      { value: "5", label: "Published Services (Nafezly & Kafiil)" },
      { value: "RTL / LTR", label: "Bilingual Interfaces" }
    ],
    aboutParagraphs: [
      "I am Adham Tamer, a software developer focused on practical business tools, Excel/CSV data cleaning, and offline-first POS & inventory systems using Microsoft Excel, Python, React, TypeScript, Node.js, SQLite, Electron, and Flutter.",
      "My hands-on understanding of sales, invoices, and inventory workflows helps me translate daily business needs into organized spreadsheets or reliable desktop, web, and mobile software."
    ],
    highlights: [
      { icon: "table", title: "Excel & CSV Cleaning", desc: "Duplicate removal, date/number normalization, and multi-file dataset merging." },
      { icon: "chart", title: "Sales & Inventory Reports", desc: "Opening/in/out/closing stock formulas, low-stock alerts, and KPI summaries." },
      { icon: "monitor", title: "React & Electron Apps", desc: "Admin dashboards and local desktop POS apps powered by SQLite." },
      { icon: "smartphone", title: "Flutter & Offline PWAs", desc: "Responsive mobile and offline-first web apps supporting Arabic RTL & English LTR." }
    ]
  },
  services: [
    { id: "srv-1", icon: "sparkles", title: "Excel & CSV Data Cleaning", price: "From $5", desc: "Remove duplicates, normalize messy formats, merge multiple sheets, and deliver clean ready-to-use files." },
    { id: "srv-2", icon: "chart", title: "Inventory & Sales Excel Reports", price: "From $10", desc: "Structured Excel workbooks tracking stock movement, profits, low-stock alerts, and clear visual charts." },
    { id: "srv-3", icon: "monitor", title: "Web Interfaces & React Dashboards", price: "Custom Scope", desc: "Fast, responsive personal portfolios, data tables, and admin dashboards with Light & Dark themes." },
    { id: "srv-4", icon: "smartphone", title: "Flutter & Offline POS Apps", price: "Custom Scope", desc: "Responsive mobile UIs and offline-first sales & inventory applications with clean local storage." }
  ],
  processSteps: [
    { step: "01", title: "Review Requirements & Data", desc: "I inspect your source files or app brief and confirm the exact scope and expected deliverables." },
    { step: "02", title: "Agree on Price & Timeline", desc: "Clear fixed scope, realistic delivery timeline, and revision round before work begins." },
    { step: "03", title: "Build & Verify", desc: "Clean data or build responsive code while verifying accuracy and layout across desktop and mobile." },
    { step: "04", title: "Organized Delivery", desc: "Deliver clean files or source code ready to use, plus the agreed revision round." }
  ],
  education: [
    { id: "edu-1", year: "2022 – 2026", title: "Faculty of Industry & Energy — Textile Machinery Operation & Maintenance", org: "October 6 Technological University (Egypt)", desc: "Applied engineering studies alongside self-directed software engineering, data processing, and inventory systems projects." }
  ],
  projects: [
    {
      id: "proj-1", category: "Data & Web Tool", title: "Excel & CSV Data Cleaner",
      shortDesc: "Web app built with Python (FastAPI & Pandas) to auto-map synonym columns, remove duplicates, and export clean XLSX/CSV/JSON with a quality report.",
      problem: "Businesses struggle with duplicate records, mismatched column names (phone vs mobile), and inconsistent dates/numbers across spreadsheets.",
      solution: "Built a FastAPI + Pandas web app that inspects uploaded files, suggests synonym column mappings, normalizes formats, and exports clean files.",
      fullDesc: "Independent personal demonstration project using synthetic datasets.",
      features: ["Automatic synonym column mapping & custom duplicate subset selection.", "Phone, Arabic/ISO date, currency, and email normalization.", "Formula-injection protection and instant XLSX, UTF-8 CSV, and JSON export."],
      linkLabel: "View Repo on GitHub"
    },
    {
      id: "proj-2", category: "Desktop POS App", title: "Nuqta POS — Desktop Point of Sale",
      shortDesc: "Offline-first desktop POS application built with Electron, React, TypeScript, and SQLite for sales, invoices, and restaurant tables.",
      problem: "Small shops and restaurants need a fast cashier system that keeps working offline and prints 80mm thermal receipts reliably.",
      solution: "Developed an Electron + React + TypeScript desktop app backed by local SQLite for instant checkout, table floor plans, and structured invoices.",
      fullDesc: "Independent personal project, not a commercial client delivery.",
      features: ["Fast POS checkout with catalog, discounts, and invoice management.", "Restaurant floor layout and 80mm receipt formatting.", "Local SQLite database for 100% offline reliability."],
      linkLabel: "View Repo on GitHub"
    },
    {
      id: "proj-3", category: "Flutter Mobile App", title: "Yomia POS — Sales & Inventory Mobile App",
      shortDesc: "Offline-first Flutter mobile application for daily sales tracking, product catalogs, and local inventory management.",
      problem: "Small shop owners need mobile sales and stock visibility without recurring cloud subscription fees.",
      solution: "Built a responsive Arabic RTL Flutter app with daily KPI dashboard, POS checkout, product management, and local inventory tracking.",
      fullDesc: "Independent personal project, not a commercial client delivery.",
      features: ["Daily sales dashboard and quick mobile checkout screens.", "Local product catalog and real-time stock tracking offline.", "Clean, responsive Arabic RTL mobile interface."],
      linkLabel: "View Repo on GitHub"
    },
    {
      id: "proj-4", category: "Excel Business Reporting", title: "Excel Inventory & Sales Reporting Workbook",
      shortDesc: "Structured Excel workbook tracking opening, incoming, outgoing, and closing stock with automatic low-stock alerts and sales KPIs.",
      problem: "Manual stock sheets lead to surprise stockouts and formula mistakes when calculating monthly profit.",
      solution: "Created a structured Excel demonstration workbook (synthetic data) linking stock movements, reorder alerts, and sales summaries automatically.",
      fullDesc: "Practical demonstration workbook ready to customize for any retail or warehouse workflow.",
      features: ["Dynamic formulas for opening, incoming, outgoing, and closing stock.", "Conditional formatting low-stock reorder alerts.", "Organized sales & profit log with executive KPI summary."],
      linkLabel: "View Service on Kafiil"
    },
    {
      id: "proj-5", category: "Offline PWA", title: "Arabic & English Typing Trainer PWA",
      shortDesc: "Offline-first Progressive Web App supporting Arabic RTL and English LTR layouts with live WPM speed and accuracy tracking.",
      problem: "Most Arabic typing tools require constant internet access or lack seamless Arabic/English layout switching.",
      solution: "Built a lightweight Vanilla JS Progressive Web App that works completely offline and tracks WPM and accuracy in real time.",
      fullDesc: "Independent personal project demonstrating clean offline-first web engineering.",
      features: ["Full offline support via Service Worker & LocalStorage.", "Seamless Arabic (RTL) and English (LTR) switching.", "Real-time WPM speed and accuracy statistics."],
      linkLabel: "Open Live Demo"
    }
  ],
  contact: {
    heading: "Have a data or software project in mind?",
    subheading: "Reach out directly by email or through my verified freelance profiles to discuss your scope and timeline."
  }
};
