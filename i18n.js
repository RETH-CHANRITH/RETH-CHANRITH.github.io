/* ================================================================
   RETH CHANRITH PORTFOLIO — FULL BILINGUAL I18N ENGINE (EN / ខ្មែរ)
   100% Section Coverage · Dynamic Measured Pill · Smooth Transitions
   ================================================================ */
(function () {
  const STORAGE_KEY = 'reth_portfolio_lang';

  const PAGE_TITLES = {
    en: 'Reth Chanrith | Junior Mobile Developer',
    km: 'រេត ចាន់ រិទ្ធ | អ្នកអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ',
  };

  const TYPEWRITER_PHRASES = {
    en: [
      'Android & Flutter Apps',
      'Cross-Platform Flutter UIs',
      'FastAPI & Cloud Backends',
      'Real-Time Mobile Systems',
      'High-Performance Experiences',
    ],
    km: [
      'កម្មវិធី Android & Flutter',
      'ចំណុចប្រទាក់ Flutter ទំនើប',
      'ប្រព័ន្ធ Backend FastAPI & Cloud',
      'ប្រព័ន្ធទូរស័ព្ទពេលវេលាជាក់ស្តែង',
      'បទពិសោធន៍កម្មវិធីលឿន និងរលូន',
    ],
  };

  const HERO_MILESTONES = {
    en: [
      { kicker: '01 · LIVE CAPSTONE', preview: '700+ AI-matched vacancies in Cambodia', tag: 'JobMatch', val: '2026' },
      { kicker: '02 · NATIVE ANDROID', preview: 'Kotlin Compose feed & WebRTC calls', tag: 'KAMPUS', val: '2025' },
      { kicker: '03 · CROSS-PLATFORM', preview: 'Flutter booking, real-time chat & wallet', tag: 'Flutter', val: '2024' },
      { kicker: '04 · PORTFOLIO ARCHIVE', preview: '4+ shipped mobile apps · 22+ repos', tag: '4+ Apps', val: 'WORK' },
    ],
    km: [
      { kicker: '០១ · គម្រោងបញ្ចប់ឆ្នាំទី៤', preview: 'ឱកាសការងារផ្គូផ្គងដោយ AI ជាង ៧០០+ នៅកម្ពុជា', tag: 'JobMatch', val: '2026' },
      { kicker: '០២ · កម្មវិធី ANDROID ដើម', preview: 'Kotlin Compose និងការហៅវីដេអូ WebRTC', tag: 'KAMPUS', val: '2025' },
      { kicker: '០៣ · កម្មវិធី CROSS-PLATFORM', preview: 'ការកក់គ្រូបង្វឹក ជជែកផ្ទាល់ និងកាបូបលុយ', tag: 'Flutter', val: '2024' },
      { kicker: '០៤ · ស្នាដៃកម្មវិធីទាំងអស់', preview: 'កម្មវិធីទូរស័ព្ទ ៤+ · ឃ្លាំងកូដ GitHub ២២+', tag: '៤+ កម្មវិធី', val: 'ស្នាដៃ' },
    ],
  };

  // All 20 Tech Stack Cards (matched in DOM order inside #techGrid)
  const KM_TECH_CARDS = [
    {
      badge: 'Framework ចម្បង',
      sub: 'ម៉ាស៊ីន UI ឆ្លងប្រព័ន្ធ',
      desc: 'អភិវឌ្ឍកម្មវិធី iOS & Android ជាមួយ Provider/Bloc State Management, ការជូនដំណឹង និងចំណុចប្រទាក់ងងឹត/ភ្លឺ ២ ភាសា។',
    },
    {
      badge: 'Android ដើម',
      sub: 'Android ទំនើប & Coroutines',
      desc: 'អភិវឌ្ឍកម្មវិធី Android ទំនើបដោយប្រើ Coroutines, Kotlin Flow និងស្ថាបត្យកម្មកូដស្អាត។',
    },
    {
      badge: 'UI ប្រកាស (Declarative)',
      sub: 'ឧបករណ៍ UI ទំនើបសម្រាប់ Android',
      desc: 'រចនាចំណុចប្រទាក់ Reactive ជាមួយលំហូរទិន្នន័យច្បាស់លាស់ និងស្ថាបត្យកម្ម Composable។',
    },
    {
      badge: 'ភាសា Client',
      sub: 'ប្រតិបត្តិការ Async សុវត្ថិភាពខ្ពស់',
      desc: 'សុវត្ថិភាព Null Safety ពេញលេញ ប្រព័ន្ធ Streams និងល្បឿនដំណើរការខ្ពស់សម្រាប់កម្មវិធីទូរស័ព្ទ។',
    },
    {
      badge: 'គ្រឹះស្នូល',
      sub: 'Android SDK & ស្ថាបត្យកម្ម',
      desc: 'គ្រប់គ្រងវដ្តជីវិត Android, Activities, Services, Broadcast Receivers និង XML Layouts។',
    },
    {
      badge: 'API ល្បឿនខ្ពស់',
      sub: 'Python Web Framework ប្រភេទ Async',
      desc: 'បង្កើត Microservices និង RESTful APIs ដោយមាន Pydantic Validation និងឯកសារ OpenAPI ស្វ័យប្រវត្តិ។',
    },
    {
      badge: 'Backend ស្នូល',
      sub: 'សេវាកម្ម Backend & Pipelines',
      desc: 'ស្ថាបត្យកម្ម Server, ប្រព័ន្ធប្រមូលទិន្នន័យ ៤ ដំណាក់កាល, តេស្ត Pytest ស្វ័យប្រវត្តិ (5,300+ tests) និងសេវា AI។',
    },
    {
      badge: 'ទិន្នន័យ 3NF',
      sub: 'មូលដ្ឋានទិន្នន័យស្តង់ដារសហគ្រាស',
      desc: 'ការរចនាទិន្នន័យកម្រិត 3NF, Alembic Migrations, SQLAlchemy ORM, ការកាត់បន្ថយទិន្នន័យស្ទួន និង ACID Indexing។',
    },
    {
      badge: 'Cloud BaaS',
      sub: 'ហេដ្ឋារចនាសម្ព័ន្ធ Cloud ពេលវេលាជាក់ស្តែង',
      desc: 'ប្រព័ន្ធផ្ទៀងផ្ទាត់អ្នកប្រើ Cloud Firestore ធ្វើសមកាលកម្មផ្ទាល់ Cloud Storage និងការជូនដំណឹង FCM។',
    },
    {
      badge: 'BaaS កូដបើកចំហ',
      sub: 'Postgres BaaS & ពេលវេលាជាក់ស្តែង',
      desc: 'សេវា Backend លើ PostgreSQL ដោយមានគោលការណ៍ Row Level Security (RLS) និងការធ្វើសមកាលកម្មទិន្នន័យផ្ទាល់។',
    },
    {
      badge: 'ទិន្នន័យ Relational',
      sub: 'ការរចនាម៉ូដែលទិន្នន័យ',
      desc: 'រចនាមូលដ្ឋានទិន្នន័យមានរចនាសម្ព័ន្ធ ការរក្សាភាពត្រឹមត្រូវទិន្នន័យ និងការបង្កើនល្បឿន Query។',
    },
    {
      badge: 'ML / NLP',
      sub: 'MiniLM Embeddings & ការផ្គូផ្គង',
      desc: 'ប្រព័ន្ធណែនាំការងារដោយ AI ផ្សំ MiniLM Embeddings, Cosine Similarity និងការស្វែងរក ២ ភាសាខ្មែរ-អង់គ្លេស។',
    },
    {
      badge: 'Containerization',
      sub: 'បរិយាកាសដំណើរការដូចគ្នាគ្រប់ទីកន្លែង',
      desc: 'បង្កើត Multi-stage Containers, គ្រប់គ្រង Microservices ដោយ Docker Compose និងបរិយាកាសអភិវឌ្ឍន៍ដាច់ដោយឡែក។',
    },
    {
      badge: 'VCS & CI/CD',
      sub: 'គ្រប់គ្រងកំណែ និងលំហូរការងារ',
      desc: 'យុទ្ធសាស្ត្រ Branching, ការត្រួតពិនិត្យ Pull Request និងការផ្សព្វផ្សាយស្វ័យប្រវត្តិលើ GitHub Pages។',
    },
    {
      badge: 'IDE ចម្បង',
      sub: 'ឧបករណ៍អភិវឌ្ឍន៍ Android',
      desc: 'បង្កើនល្បឿន Gradle Build, Android Virtual Devices, ត្រួតពិនិត្យអង្គចងចាំ និងវិភាគ Layout។',
    },
    {
      badge: 'តេស្ត API',
      sub: 'ឧបករណ៍តេស្ត RESTful API',
      desc: 'លំហូរការងារតេស្ត API ស្វ័យប្រវត្តិ ការកំណត់ Environment Variables និងការផ្ទៀងផ្ទាត់ Endpoints។',
    },
    {
      badge: 'Hosting ផលិតកម្ម',
      sub: 'Cloud Blueprints & Cron Workers',
      desc: 'ដាក់ដំណើរការ 24/7 លើ Cloud (Singapore) ជាមួយ PostgreSQL, Alembic ស្វ័យប្រវត្តិ និង Cron Workers។',
    },
    {
      badge: 'ពិធីការពេលវេលាជាក់ស្តែង',
      sub: 'ការទំនាក់ទំនង Peer-to-Peer',
      desc: 'ការហៅជាសំឡេង និងវីដេអូ Peer-to-Peer ល្បឿនលឿនកម្រិតច្បាស់ក្នុងកម្មវិធីជជែកលើទូរស័ព្ទ។',
    },
    {
      badge: 'មានវិញ្ញាបនបត្រ (ធ្នូ ២០២៥)',
      sub: 'ស្ថាបត្យកម្ម Object-Oriented',
      desc: 'រៀបចំផែនការប្រព័ន្ធដោយប្រើ Class Diagrams, Sequence Diagrams និង Use Case (វិញ្ញាបនបត្រ Mind Luster)។',
    },
    {
      badge: 'គំរូស្ថាបត្យកម្ម',
      sub: 'ការបែងចែកតួនាទីកូដច្បាស់លាស់',
      desc: 'បំបែកស្រទាប់ UI, Domain និង Data ដោយ MVVM ដើម្បីងាយស្រួលថែទាំ និងតេស្តកម្មវិធី។',
    },
  ];

  // Single-selector Khmer translations (English originals snapshotted automatically)
  const KM_ENTRIES = [
    // ── NAVBAR ──
    { sel: '.navbar .nav-logo span', text: 'រេត ចាន់ រិទ្ធ' },
    { sel: '#navLinks a[href="#about"]', text: 'អំពីខ្ញុំ' },
    { sel: '#navLinks a[href="#skills"]', text: 'ជំនាញ' },
    { sel: '#navLinks a[href="#projects"]', text: 'គម្រោង' },
    { sel: '#navLinks a[href="#experience"]', text: 'បទពិសោធន៍' },
    { sel: '#navLinks a[href="#education"]', text: 'ការសិក្សា' },
    { sel: '#navLinks a[href="#contact"]', text: 'ទំនាក់ទំនង' },
    { sel: '#navCta span:nth-of-type(2)', text: 'ប្រវត្តិរូប / CV' },

    // ── HERO ──
    { sel: '.hero-badge span:nth-of-type(2)', text: 'បើកទទួលឱកាសកម្មសិក្សា' },
    { sel: '.hero-meta-right span:nth-of-type(1)', text: 'អ្នកអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ' },
    { sel: '.hero-meta-right span:nth-of-type(3)', text: 'ភ្នំពេញ · RUPP ឆ្នាំទី៤' },
    { sel: '.hero-greeting', text: 'សួស្តី ខ្ញុំបាទឈ្មោះ' },
    { sel: '.hero-title.hero-poster-name', html: 'រេត ចាន់ រិទ្ធ<span class="hero-name-dot">.</span>' },
    { sel: '.hero-typewriter > span:first-child', html: 'ខ្ញុំបង្កើត&nbsp;' },
    {
      sel: '.hero-desc',
      html: 'និស្សិតវិស្វកម្មព័ត៌មានវិទ្យាឆ្នាំទី៤ នៅ RUPP — អភិវឌ្ឍកម្មវិធីទូរស័ព្ទប្រសិទ្ធភាពខ្ពស់ និងប្រព័ន្ធ Backend ដោយប្រើ <span>Flutter</span>, <span>Kotlin</span>, <span>FastAPI</span> និង <span>Firebase</span>។',
    },
    { sel: '#heroViewWork span', text: 'មើលស្នាដៃរបស់ខ្ញុំ' },
    { sel: '#heroContact span', text: 'ទាក់ទងមកខ្ញុំ' },
    { sel: '.hero-stats .stat-item:nth-child(1) .stat-label', text: 'គម្រោង' },
    { sel: '.hero-stats .stat-item:nth-child(2) .stat-label', text: 'ភាសា' },
    { sel: '.hero-stats .stat-item:nth-child(3) .stat-label', text: 'ឃ្លាំងកូដ' },
    { sel: '.scroll-down span', text: 'រំកិលចុះ' },

    // ── ABOUT ──
    { sel: '#about .section-tag', text: 'ស្វែងយល់បន្ថែមអំពីខ្ញុំ' },
    { sel: '#about .section-title', html: 'អំពី <span class="gradient-text">ខ្ញុំ</span>' },
    { sel: '.about-name', text: 'រេត ចាន់ រិទ្ធ' },
    { sel: '.about-role-badge', text: 'អ្នកអភិវឌ្ឍន៍ទូរស័ព្ទកម្រិត Junior' },
    { sel: '.chip-edu .chip-label', text: 'ការសិក្សា' },
    { sel: '.chip-edu .chip-val', text: 'RUPP (ITE) — ឆ្នាំទី៤ ឆមាសទី១' },
    { sel: '.chip-loc .chip-label', text: 'ទីតាំង' },
    { sel: '.chip-loc .chip-val', text: 'ភ្នំពេញ ប្រទេសកម្ពុជា' },
    { sel: '.chip-role .chip-label', text: 'ជំនាញឯកទេស' },
    { sel: '.chip-role .chip-val', text: 'Flutter & Android (Kotlin)' },
    { sel: '.chip-lang .chip-label', text: 'ភាសា' },
    { sel: '.chip-lang .chip-val', text: 'ខ្មែរ (ភាសាកំណើត) · អង់គ្លេស' },
    { sel: '.chip-age .chip-label', text: 'អាយុ និងថ្ងៃកំណើត' },
    { sel: '.chip-age .chip-val', text: '៥ មិថុនា ២០០៣ (២២ ឆ្នាំ)' },
    {
      sel: '.about-body > p:nth-of-type(1)',
      html: 'ខ្ញុំបាទជានិស្សិត <strong>វិស្វកម្មព័ត៌មានវិទ្យាឆ្នាំទី៤ ឆមាសទី១</strong> នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP) ដែលផ្តោតលើការអភិវឌ្ឍកម្មវិធីទូរស័ព្ទ។ ខ្ញុំចូលចិត្តប្រែក្លាយគំនិតទៅជាកម្មវិធីដែលមានប្រសិទ្ធភាព ងាយស្រួលប្រើ និងឆ្លាតវៃ។',
    },
    {
      sel: '.about-body > p:nth-of-type(2)',
      html: 'ខ្ញុំបានបង្កើតគម្រោងកម្មវិធីទូរស័ព្ទជាច្រើន រួមមាន <strong>Gym Trainer Booking App</strong> ដែលមានមុខងារកក់ និងទូទាត់ប្រាក់, <strong>KAMPUS</strong> — បណ្តាញសង្គមសាកលវិទ្យាល័យដែលមានការជជែកផ្ទាល់ និងការហៅវីដេអូ WebRTC និង <strong>EZTalk</strong> — កម្មវិធីជជែកលើទូរស័ព្ទ។',
    },
    {
      sel: '.about-body > p:nth-of-type(3)',
      html: 'ខ្ញុំក៏ជាអ្នកបង្កើត <a href="https://jobmatchcambodia.app" target="_blank" rel="noopener noreferrer"><strong>JobMatch Cambodia</strong></a> ដែលជាគម្រោងបញ្ចប់ឆ្នាំទី៤៖ កម្មវិធីទូរស័ព្ទប្រមូល និងផ្គូផ្គងការងារដោយ AI (<strong>Flutter iOS &amp; Android + FastAPI + PostgreSQL លើ Render</strong>) ដែលប្រមូលការងារពិតពីប្រភពជាង ១៥+ នៅកម្ពុជា និងផ្គូផ្គងបេក្ខជនដោយប្រើប្រព័ន្ធ AI ៣ រួមគ្នា (MiniLM, Qwen 3.8 27B និង Gemini 3 Flash)។',
    },
    {
      sel: '.about-body > p:nth-of-type(4)',
      html: 'បច្ចេកវិទ្យាស្នូលរបស់ខ្ញុំរួមមាន <strong>Flutter, Dart, Kotlin, Java, Jetpack Compose, Firebase និង Supabase</strong> រួមជាមួយ <strong>FastAPI &amp; Python</strong>។ ខ្ញុំមានចំណង់ចំណូលចិត្តខ្លាំងក្នុងការរៀនបច្ចេកវិទ្យាថ្មីៗ និងដោះស្រាយបញ្ហាពិត។',
    },
    {
      sel: '.about-body > p:nth-of-type(5)',
      html: 'បច្ចុប្បន្នខ្ញុំកំពុងស្វែងរកឱកាស <strong>កម្មសិក្សាអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ (Mobile Internship)</strong> ដើម្បីអនុវត្តជំនាញ ទទួលបទពិសោធន៍ការងារជាក់ស្តែង រួមចំណែកក្នុងក្រុមអភិវឌ្ឍន៍ និងបន្តអភិវឌ្ឍសមត្ថភាព។',
    },
    { sel: '.about-highlights .about-hl-card:nth-child(1) .hl-num', text: '៤+ កម្មវិធី' },
    { sel: '.about-highlights .about-hl-card:nth-child(1) .hl-desc', text: 'បានបញ្ចប់ និងកំពុងដំណើរការផ្ទាល់' },
    { sel: '.about-highlights .about-hl-card:nth-child(2) .hl-num', text: 'Full-Stack' },
    { sel: '.about-highlights .about-hl-card:nth-child(2) .hl-desc', text: 'Flutter, Kotlin, Supabase & Firebase' },
    { sel: '.about-highlights .about-hl-card:nth-child(3) .hl-num', text: 'ត្រៀមខ្លួនរួចរាល់' },
    { sel: '.about-highlights .about-hl-card:nth-child(3) .hl-desc', text: 'សម្រាប់កម្មសិក្សា Mobile Dev' },
    { sel: '.about-hobbies h4', text: 'ចំណង់ចំណូលចិត្ត និងពេលទំនេរ' },
    { sel: '#aboutCv span', text: 'ទាញយកប្រវត្តិរូប (CV)' },
    { sel: '#aboutGithub span', text: 'គណនី GitHub' },

    // ── GITHUB ACTIVITY ──
    { sel: '#github .section-tag', text: 'កូដបើកចំហ និងសកម្មភាពអភិវឌ្ឍន៍' },
    { sel: '#github .section-title', html: 'សកម្មភាព <span class="gradient-text">GitHub</span>' },
    { sel: '#github .section-subtitle', text: 'ការរួមចំណែកសាធារណៈពេលវេលាជាក់ស្តែង ស្ថាបត្យកម្មកូដ និងការចែកចាយឃ្លាំងកូដលើកម្មវិធីទូរស័ព្ទ និង Backend។' },
    { sel: '.gh-stats-cluster > .gh-stat-box:nth-child(1) .gh-stat-key', text: 'ការរួមចំណែក' },
    { sel: '.gh-stats-cluster > .gh-stat-box:nth-child(3) .gh-stat-key', text: 'ឃ្លាំងកូដ' },
    { sel: '.gh-stats-cluster > .gh-stat-box:nth-child(5) .gh-stat-key', text: 'ភាសាកូដ' },
    { sel: '.gh-stats-cluster > .gh-stat-box:nth-child(7) .gh-stat-val', html: '<span class="pulse-indicator"></span>សកម្ម' },
    { sel: '.gh-stats-cluster > .gh-stat-box:nth-child(7) .gh-stat-key', text: 'ល្បឿនកូដ' },
    { sel: '.gh-chart-card .gh-head-left span', text: 'តារាងការរួមចំណែក' },
    { sel: '.gh-legend > span:first-child', text: 'តិច' },
    { sel: '.gh-legend > span:last-child', text: 'ច្រើន' },
    { sel: '.gh-lang-card .gh-head-left span', text: 'ការបែងចែកភាសាកូដ' },
    { sel: '.gh-lang-badge', text: 'ភាសាកំពូលទាំង ៥' },
    { sel: '#langBars .gh-lang-row:nth-child(1) .gh-lang-sub', text: '· FastAPI & Backend គម្រោងឆ្នាំទី៤' },
    { sel: '#langBars .gh-lang-row:nth-child(2) .gh-lang-sub', text: '· Android & Jetpack Compose' },
    { sel: '#langBars .gh-lang-row:nth-child(3) .gh-lang-sub', text: '· Flutter ឆ្លងប្រព័ន្ធ' },
    { sel: '#langBars .gh-lang-row:nth-child(4) .gh-lang-sub', text: '· Android SDK ស្នូល' },
    { sel: '#langBars .gh-lang-row:nth-child(5) .gh-lang-sub', text: '· វេប និងស្ថិតិ' },

    // ── SKILLS ──
    { sel: '#skills .section-tag', text: 'ឧបករណ៍វិស្វកម្ម និងបច្ចេកវិទ្យាផលិតកម្ម' },
    { sel: '#skills .section-title', html: 'ជំនាញ <span class="gradient-text">បច្ចេកវិទ្យា</span>' },
    { sel: '#skills .section-subtitle', text: 'បច្ចេកវិទ្យាវិស្វកម្មកម្រិតផលិតកម្មរួមមាន Android, Flutter, Async APIs, ទិន្នន័យ 3NF និងការរចនាប្រព័ន្ធ UML។' },
    { sel: '.tech-metrics-bar > .tm-item:nth-child(1) .tm-label', text: 'វិស័យស្នូល' },
    { sel: '.tech-metrics-bar > .tm-item:nth-child(3) .tm-label', text: 'បច្ចេកវិទ្យាប្រើប្រាស់ពិត' },
    { sel: '.tech-metrics-bar > .tm-item:nth-child(5) .tm-label', text: 'Clean Architecture & UML' },
    { sel: '.tech-filter-btn[data-filter="all"] span:nth-of-type(2)', text: 'បច្ចេកវិទ្យាទាំងអស់' },
    { sel: '.tech-filter-btn[data-filter="mobile"] span:nth-of-type(2)', text: 'កម្មវិធីទូរស័ព្ទ' },
    { sel: '.tech-filter-btn[data-filter="backend"] span:nth-of-type(2)', text: 'Backend & ទិន្នន័យ' },
    { sel: '.tech-filter-btn[data-filter="devops"] span:nth-of-type(2)', text: 'DevOps & ឧបករណ៍' },
    { sel: '.tech-filter-btn[data-filter="arch"] span:nth-of-type(2)', text: 'ស្ថាបត្យកម្ម និងពិធីការ' },

    // ── PROJECTS ──
    { sel: '#projects .section-tag', text: 'ស្នាដៃដែលខ្ញុំបានអភិវឌ្ឍ' },
    { sel: '#projects .section-title', html: 'គម្រោង <span class="gradient-text">លេចធ្លោ</span>' },
    { sel: '#proj-jobagg .proj-badge-capstone', html: '<span class="pulse-beacon"></span> កំពុងដំណើរការនៅ jobmatchcambodia.app &middot; គម្រោងឆ្នាំទី៤' },
    { sel: '#proj-jobagg .proj-gh-link span', text: 'មើលកូដ' },
    { sel: '#proj-jobagg .proj-spotlight-title', text: 'JobMatch Cambodia — កម្មវិធីប្រមូល និងផ្គូផ្គងការងារដោយ AI' },
    {
      sel: '#proj-jobagg .proj-spotlight-desc',
      html: 'ប្រព័ន្ធ Full-Stack Flutter (iOS &amp; Android) + FastAPI + PostgreSQL ដំណើរការផ្ទាល់នៅ <strong>jobmatchcambodia.app</strong> (Render Singapore) ប្រមូលឱកាសការងារជាង ៧០០+ ពីប្រភព ១៥+ នៅកម្ពុជា ដោយប្រើប្រព័ន្ធ AI ៣ រួមគ្នា Vision OCR និងផ្ទាំងគ្រប់គ្រង SSE ពេលវេលាជាក់ស្តែង។',
    },
    { sel: '#proj-jobagg .proj-spotlight-feats li:nth-child(1)', html: '<strong>ប្រព័ន្ធប្រមូលទិន្នន័យ ៤ ដំណាក់កាល៖</strong> ទាញយកការងារផ្ទាល់ពី LinkedIn, BongThom, CamHR, Jobify, JobNet, ReliefWeb និងឆានែល Telegram ផ្លូវការចំនួន ១០ រួមជាមួយ Hybrid Vision OCR។' },
    { sel: '#proj-jobagg .proj-spotlight-feats li:nth-child(2)', html: '<strong>ប្រព័ន្ធ AI ៣ រួមគ្នា &amp; RAG៖</strong> ប្រើ MiniLM / BGE-M3 Semantic Search, Groq Qwen 3.8 27B, Gemini 3 Flash បម្រុង វិធានភាសាខ្មែរ-អង់គ្លេស និង AI Career Chatbot។' },
    { sel: '#proj-jobagg .proj-spotlight-feats li:nth-child(3)', html: '<strong>កម្មវិធី Flutter &amp; ផ្ទាំងគ្រប់គ្រងផ្ទាល់៖</strong> គាំទ្រ iOS &amp; Android (Google/Facebook/Telegram OAuth, របៀបងងឹត/ភ្លឺ និងភាសាខ្មែរ/អង់គ្លេស) និង SSE Admin Dashboard លឿនក្រោម 100ms។' },
    { sel: '#proj-jobagg .proj-spotlight-feats li:nth-child(4)', html: '<strong>វិស្វកម្មផលិតកម្ម៖</strong> ដំណើរការ 24/7 លើ Render ជាមួយ Cron រៀងរាល់ ២ ម៉ោង មូលដ្ឋានទិន្នន័យ PostgreSQL 18 + Alembic, Docker និងតេស្តស្វ័យប្រវត្តិ Pytest &amp; Flutter។' },
    { sel: '.proj-spotlight-side-title', text: 'ស្ថាបត្យកម្ម និងបច្ចេកវិទ្យា' },
    { sel: '#stars-jobagg span', text: 'កំពុងដំណើរការផ្ទាល់' },
    { sel: '#proj-jobagg .btn-primary span', text: 'គេហទំព័រផ្ទាល់' },
    { sel: '#proj-jobagg .btn-outline span', text: 'មើលឃ្លាំងកូដ' },

    // Gym App
    { sel: '#proj-gym .proj-gh-link span', text: 'កូដ' },
    { sel: '#proj-gym .proj-badge', html: '<span class="pulse-beacon"></span> គម្រោងលេចធ្លោ &middot; Cross-Platform' },
    { sel: '#proj-gym .proj-title', text: 'Gym Trainer Booking App — កម្មវិធីកក់គ្រូបង្វឹកហាត់ប្រាណ' },
    { sel: '#proj-gym .proj-desc', text: 'កម្មវិធីភ្ជាប់អ្នកហាត់ប្រាណជាមួយគ្រូបង្វឹកផ្ទាល់ខ្លួន ដែលមានការកក់ពេលវេលាជាក់ស្តែង កាបូបលុយក្នុងកម្មវិធី និងផ្ទាំងគ្រប់គ្រងតាមតួនាទី។' },
    { sel: '#proj-gym .proj-feats li:nth-child(1)', html: '<strong>ការចូលប្រើប្រាស់៖</strong> គាំទ្រ Email &amp; Google Sign-In ជាមួយគោលដៅហាត់ប្រាណ' },
    { sel: '#proj-gym .proj-feats li:nth-child(2)', html: '<strong>ស្វែងរកគ្រូបង្វឹក៖</strong> ស្វែងរក មើលម៉ោងទំនេរ និងប្រតិទិនកក់វគ្គហាត់' },
    { sel: '#proj-gym .proj-feats li:nth-child(3)', html: '<strong>ទំនាក់ទំនងផ្ទាល់៖</strong> ផ្ញើសារជជែកជាមួយគ្រូបង្វឹក និងការជូនដំណឹងភ្លាមៗ' },
    { sel: '#proj-gym .proj-feats li:nth-child(4)', html: '<strong>កាបូបលុយក្នុងកម្មវិធី៖</strong> គ្រប់គ្រងសមតុល្យ និងទូទាត់ប្រាក់យ៉ាងសុវត្ថិភាព' },
    { sel: '#proj-gym .proj-feats li:nth-child(5)', html: '<strong>ផ្ទាំងគ្រប់គ្រងច្រើនតួនាទី៖</strong> ចំណុចប្រទាក់ដាច់ដោយឡែកសម្រាប់អ្នកប្រើ គ្រូបង្វឹក និងអ្នកគ្រប់គ្រង' },
    { sel: '#stars-gym span', text: 'កំពុងសកម្ម' },

    // KAMPUS
    { sel: '#proj-kampus .proj-gh-link span', text: 'កូដ' },
    { sel: '#proj-kampus .proj-badge', html: 'Android ដើម &middot; Jetpack Compose' },
    { sel: '#proj-kampus .proj-title', text: 'KAMPUS — បណ្តាញសង្គមនិស្សិតសាកលវិទ្យាល័យ' },
    { sel: '#proj-kampus .proj-desc', text: 'កម្មវិធីបណ្តាញសង្គមសម្រាប់និស្សិត RUPP ដើម្បីភ្ជាប់ទំនាក់ទំនង ចែករំលែកព័ត៌មាន ជជែកផ្ទាល់ និងហៅវីដេអូ។' },
    { sel: '#proj-kampus .proj-feats li:nth-child(1)', html: '<strong>ព័ត៌មានសាកលវិទ្យាល័យ៖</strong> បង្ហោះចែករំលែក ក្លឹបនិស្សិត និងព្រឹត្តិការណ៍នានា' },
    { sel: '#proj-kampus .proj-feats li:nth-child(2)', html: '<strong>ការភ្ជាប់មិត្តភក្តិ៖</strong> សំណើសុំធ្វើជាមិត្ត និងស្ថានភាពអនឡាញផ្ទាល់' },
    { sel: '#proj-kampus .proj-feats li:nth-child(3)', html: '<strong>ការហៅ WebRTC៖</strong> ការហៅជាសំឡេង និងវីដេអូ Peer-to-Peer កម្រិតច្បាស់' },
    { sel: '#proj-kampus .proj-feats li:nth-child(4)', html: '<strong>ប្រព័ន្ធអ្នកតាមដាន៖</strong> ស្ថិតិអ្នកតាមដានផ្ទាល់ និងព័ត៌មានប្រវត្តិរូប' },
    { sel: '#proj-kampus .proj-feats li:nth-child(5)', html: '<strong>ឧបករណ៍គ្រប់គ្រង៖</strong> ផ្ទាំងត្រួតពិនិត្យសុវត្ថិភាព និងមាតិកាសម្រាប់អ្នកគ្រប់គ្រង' },
    { sel: '#stars-kampus span', text: 'កំពុងសកម្ម' },

    // EZTalk
    { sel: '#proj-eztalk .proj-gh-link span', text: 'កូដ' },
    { sel: '#proj-eztalk .proj-badge', html: 'សារផ្ទាល់ &middot; Java &amp; WebRTC' },
    { sel: '#proj-eztalk .proj-title', text: 'EZTalk — កម្មវិធីជជែក និងហៅលើទូរស័ព្ទ' },
    { sel: '#proj-eztalk .proj-desc', text: 'កម្មវិធីផ្ញើសារពេញលេញជាមួយការជជែកពេលវេលាជាក់ស្តែង ការហៅសំឡេង/វីដេអូ ការចែករំលែកឯកសារ និងការជូនដំណឹង។' },
    { sel: '#proj-eztalk .proj-feats li:nth-child(1)', html: '<strong>ការជជែកផ្ទាល់ និងជាក្រុម៖</strong> បន្ទប់ជជែក ១ ទល់ ១ និងជាក្រុមល្បឿនលឿន' },
    { sel: '#proj-eztalk .proj-feats li:nth-child(2)', html: '<strong>ការហៅសំឡេង និងវីដេអូ៖</strong> ការហៅ WebRTC សំឡេង និងវីដេអូគុណភាពខ្ពស់' },
    { sel: '#proj-eztalk .proj-feats li:nth-child(3)', html: '<strong>ចែករំលែកមេឌៀ៖</strong> ផ្ញើរូបភាព ឯកសារ និងមាតិកាផ្សេងៗយ៉ាងរហ័ស' },
    { sel: '#proj-eztalk .proj-feats li:nth-child(4)', html: '<strong>ការជូនដំណឹងភ្លាមៗ៖</strong> ទទួលការជូនដំណឹងសារថ្មីទោះបិទកម្មវិធី' },
    { sel: '#proj-eztalk .proj-feats li:nth-child(5)', html: '<strong>ការគ្រប់គ្រងក្រុម៖</strong> កំណត់ឈ្មោះក្រុម តួនាទីសមាជិក និងការកំណត់បន្ទប់' },
    { sel: '#stars-eztalk span', text: 'កំពុងសកម្ម' },
    { sel: '#allProjectsBtn > span:nth-of-type(1)', text: 'មើលឃ្លាំងកូដទាំង ២២ នៅលើ GitHub' },
    { sel: '#allProjectsBtn .btn-counter-badge', text: '២២ ឃ្លាំងកូដ' },

    // ── EXPERIENCE ──
    { sel: '#experience .section-tag', text: 'ប្រវត្តិការងារ' },
    { sel: '#experience .section-title', html: 'បទពិសោធន៍ <span class="gradient-text">ការងារ</span>' },
    { sel: '#experience .section-header p', text: 'តួនាទីការងារជាក់ស្តែងដែលបង្កើតវិន័យការងារ ការទំនាក់ទំនងអតិថិជន និងការអនុវត្តការងាររហ័ស។' },
    { sel: '#exp-sabaidee .tl-title', text: 'បុគ្គលិករដ្ឋបាល និងបណ្តាញសង្គម' },
    { sel: '#exp-sabaidee .tl-type-badge', text: 'កំពុងបម្រើការ' },
    { sel: '#exp-sabaidee .tl-loc', text: 'ភ្នំពេញ កម្ពុជា' },
    { sel: '#exp-sabaidee .tl-date', html: '<span class="pulse-beacon"></span> ២០២៦ — បច្ចុប្បន្ន' },
    { sel: '#exp-sabaidee .tl-highlight-item:nth-child(1) .tl-hl-text', html: '<strong>បណ្តាញសង្គម និងអតិថិជន៖</strong> គ្រប់គ្រងការឆ្លើយតបសារ មតិយោបល់ និងយុទ្ធនាការផ្សព្វផ្សាយប្រចាំថ្ងៃ។' },
    { sel: '#exp-sabaidee .tl-highlight-item:nth-child(2) .tl-hl-text', html: '<strong>ការបញ្ជាទិញ និងដឹកជញ្ជូន៖</strong> គ្រប់គ្រងការកុម្ម៉ង់ សម្របសម្រួលអ្នកដឹកជញ្ជូន និងផ្ទៀងផ្ទាត់ការទូទាត់ប្រាក់។' },
    { sel: '#exp-sabaidee .tl-highlight-item:nth-child(3) .tl-hl-text', html: '<strong>ស្តុក និងប្រតិបត្តិការ៖</strong> កត់ត្រាការលក់ និងគ្រប់គ្រងទិន្នន័យស្តុកជាប្រព័ន្ធក្នុង Microsoft Excel។' },
    { sel: '#exp-sabaidee .tl-highlight-item:nth-child(4) .tl-hl-text', html: '<strong>ការអនុវត្តរហ័ស៖</strong> គ្រប់គ្រងពេលវេលាក្រោមសម្ពាធ ទំនាក់ទំនងរហ័ស និងដោះស្រាយបញ្ហាភ្លាមៗ។' },
    { sel: '#exp-sabaidee .tl-comp-label', text: 'សមត្ថភាពស្នូល៖' },
    { sel: '#exp-sabaidee .tl-tags .tl-tag:nth-child(1)', text: 'ប្រតិបត្តិការឌីជីថល' },
    { sel: '#exp-sabaidee .tl-tags .tl-tag:nth-child(2)', text: 'ទំនាក់ទំនងអតិថិជន' },
    { sel: '#exp-sabaidee .tl-tags .tl-tag:nth-child(3)', text: 'ការដឹកជញ្ជូនការបញ្ជាទិញ' },
    { sel: '#exp-sabaidee .tl-tags .tl-tag:nth-child(4)', text: 'MS Excel & ស្តុក' },
    { sel: '#exp-sabaidee .tl-tags .tl-tag:nth-child(5)', text: 'ឆ្លើយតបរហ័ស' },

    { sel: '#exp-restaurant .tl-title', text: 'បុគ្គលិកបម្រើសេវាកម្ម' },
    { sel: '#exp-restaurant .tl-type-badge', text: 'បានបញ្ចប់' },
    { sel: '#exp-restaurant .tl-loc', text: 'ភ្នំពេញ កម្ពុជា' },
    { sel: '#exp-restaurant .tl-date', text: '២០២១ — ២០២២ · ១ ឆ្នាំ' },
    { sel: '#exp-restaurant .tl-highlight-item:nth-child(1) .tl-hl-text', html: '<strong>ប្រតិបត្តិការលឿនរហ័ស៖</strong> ផ្តល់សេវាកម្មយកចិត្តទុកដាក់ និងគ្រប់គ្រងអតិថិជនក្នុងម៉ោងមមាញឹក។' },
    { sel: '#exp-restaurant .tl-highlight-item:nth-child(2) .tl-hl-text', html: '<strong>ការងារជាក្រុម៖</strong> សហការយ៉ាងរលូនជាមួយក្រុមចុងភៅ និងក្រុមបម្រើសេវាកម្ម។' },
    { sel: '#exp-restaurant .tl-comp-label', text: 'សមត្ថភាពស្នូល៖' },
    { sel: '#exp-restaurant .tl-tags .tl-tag:nth-child(1)', text: 'សេវាកម្មភ្ញៀវ' },
    { sel: '#exp-restaurant .tl-tags .tl-tag:nth-child(2)', text: 'ការងារជាក្រុម' },
    { sel: '#exp-restaurant .tl-tags .tl-tag:nth-child(3)', text: 'ដោះស្រាយបញ្ហា' },
    { sel: '#exp-restaurant .tl-tags .tl-tag:nth-child(4)', text: 'ភាពបត់បែន' },

    // ── EDUCATION & CERTIFICATIONS ──
    { sel: '#education .section-tag', text: 'ប្រវត្តិសិក្សា និងវិញ្ញាបនបត្រ' },
    { sel: '#education .section-title', html: 'ការសិក្សា និង <span class="gradient-text">វិញ្ញាបនបត្រ</span>' },
    { sel: '#edu-rupp .edu-status-badge span:last-child', text: 'កំពុងសិក្សា · ឆ្នាំទី៤ ឆមាសទី១' },
    { sel: '#edu-rupp .edu-degree', text: 'បរិញ្ញាបត្រវិស្វកម្មព័ត៌មានវិទ្យា (ITE)' },
    { sel: '#edu-rupp .edu-school span', text: 'សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP) · មហាវិទ្យាល័យវិស្វកម្ម' },
    { sel: '#edu-rupp .edu-period span', text: '២០២៣ — បច្ចុប្បន្ន · ឆមាសទី១' },
    { sel: '#edu-rupp .edu-desc', text: 'ដេប៉ាតឺម៉ង់វិស្វកម្មព័ត៌មានវិទ្យា (ITE) — ផ្តោតលើការអភិវឌ្ឍកម្មវិធីទូរស័ព្ទ ស្ថាបត្យកម្មសូហ្វវែរ OOP និងប្រព័ន្ធចែកចាយជាមួយ Flutter & Kotlin។' },
    { sel: '#edu-rupp .edu-progress-label', text: 'វឌ្ឍនភាពសិក្សា' },
    { sel: '#edu-rupp .edu-progress-val', text: '៨៨% (ឆ្នាំទី៤/៤)' },
    { sel: '#edu-rupp .edu-tags .edu-tag:nth-child(1)', text: 'កម្មវិធីទូរស័ព្ទ' },
    { sel: '#edu-rupp .edu-tags .edu-tag:nth-child(2)', text: 'វិស្វកម្មសូហ្វវែរ' },
    { sel: '#edu-rupp .edu-tags .edu-tag:nth-child(3)', text: 'OOP & ស្ថាបត្យកម្ម' },
    { sel: '#edu-rupp .edu-tags .edu-tag:nth-child(4)', text: 'ប្រព័ន្ធទិន្នន័យ' },

    { sel: '#edu-highschool .edu-status-badge span', text: 'បានបញ្ចប់' },
    { sel: '#edu-highschool .edu-degree', text: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)' },
    { sel: '#edu-highschool .edu-school span', text: 'វិទ្យាល័យល្វា' },
    { sel: '#edu-highschool .edu-period span', text: '២០១៩ — ២០២២' },
    { sel: '#edu-highschool .edu-desc', text: 'បានបញ្ចប់ការសិក្សាថ្នាក់វិទ្យាល័យដោយមានមូលដ្ឋានគ្រឹះរឹងមាំផ្នែកគណិតវិទ្យា រូបវិទ្យា និងការវិភាគវិទ្យាសាស្ត្រ។' },
    { sel: '#edu-highschool .edu-progress-label', text: 'ស្ថានភាពសិក្សា' },
    { sel: '#edu-highschool .edu-progress-val', text: '១០០% បានបញ្ចប់' },
    { sel: '#edu-highschool .edu-tags .edu-tag:nth-child(1)', text: 'គណិតវិទ្យា' },
    { sel: '#edu-highschool .edu-tags .edu-tag:nth-child(2)', text: 'វិទ្យាសាស្ត្រ' },
    { sel: '#edu-highschool .edu-tags .edu-tag:nth-child(3)', text: 'រូបវិទ្យា' },
    { sel: '#edu-highschool .edu-tags .edu-tag:nth-child(4)', text: 'បាក់ឌុប' },

    { sel: '.certs-subheading h3', text: 'វិញ្ញាបនបត្របច្ចេកទេស' },
    { sel: '.certs-subheading-count', text: '៣ បានផ្ទៀងផ្ទាត់' },
    { sel: '#cert-mobile-dev .edu-status-badge span', text: 'វិញ្ញាបនបត្រផ្លូវការ' },
    { sel: '#cert-mobile-dev .edu-school span', text: 'Mind Luster · សមាជិកមានវិញ្ញាបនបត្រ' },
    { sel: '#cert-mobile-dev .edu-period span', text: 'ចេញថ្ងៃទី ២០ ធ្នូ ២០២៥ · លេខកូដ: 4ce33b3c' },
    { sel: '#cert-mobile-dev .edu-desc', text: 'វគ្គបណ្តុះបណ្តាលគ្របដណ្តប់លើស្ថាបត្យកម្មកម្មវិធីទូរស័ព្ទ វដ្តជីវិតកម្មវិធី ការគ្រប់គ្រង State និង Android SDK។' },
    { sel: '#cert-mobile-ads .edu-status-badge span', text: 'វិញ្ញាបនបត្រផ្លូវការ' },
    { sel: '#cert-mobile-ads .edu-school span', text: 'Mind Luster · សមាជិកមានវិញ្ញាបនបត្រ' },
    { sel: '#cert-mobile-ads .edu-period span', text: 'ចេញថ្ងៃទី ២០ ធ្នូ ២០២៥ · លេខកូដ: 74dccc72' },
    { sel: '#cert-mobile-ads .edu-desc', text: 'វិញ្ញាបនបត្រឯកទេសលើការបញ្ចូលប្រព័ន្ធផ្សព្វផ្សាយពាណិជ្ជកម្មក្នុងកម្មវិធីទូរស័ព្ទ និងយុទ្ធសាស្ត្ររកចំណូល។' },
    { sel: '#cert-uml .edu-status-badge span', text: 'វិញ្ញាបនបត្រផ្លូវការ' },
    { sel: '#cert-uml .edu-school span', text: 'Mind Luster · សមាជិកមានវិញ្ញាបនបត្រ' },
    { sel: '#cert-uml .edu-period span', text: 'ចេញថ្ងៃទី ២៤ ធ្នូ ២០២៥ · លេខកូដ: 6749668e' },
    { sel: '#cert-uml .edu-desc', text: 'វិញ្ញាបនបត្រគ្របដណ្តប់លើការរចនាស្ថាបត្យកម្មប្រព័ន្ធ៖ Class Diagrams, Use Case, Sequence Diagrams និង System Flows។' },

    // Certificate Modal
    { sel: '.cert-modal-meta', text: 'ជូនចំពោះ រេត ចាន់ រិទ្ធ · ទទួលស្គាល់ដោយ Mind Luster' },
    { sel: '#certModalPdfBtn span', text: 'បើកឯកសារ PDF' },

    // ── CONTACT & FOOTER ──
    { sel: '#contact .section-tag', text: 'ភ្ជាប់ទំនាក់ទំនង' },
    { sel: '#contact .section-title', html: 'ទាក់ទង <span class="gradient-text">មកខ្ញុំ</span>' },
    { sel: '#contact .section-header p', text: 'ខ្ញុំកំពុងស្វែងរកឱកាសកម្មសិក្សាអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ។ មានតួនាទីការងារ ឬគម្រោង? សូមទាក់ទងមកខ្ញុំ!' },
    { sel: '#cc-email .cc-label', text: 'អ៊ីមែលផ្ទាល់ខ្លួន' },
    { sel: '#cc-email-rupp .cc-label', text: 'អ៊ីមែលសាកលវិទ្យាល័យ' },
    { sel: '#cc-phone .cc-label', text: 'ទូរស័ព្ទ និង Telegram' },
    { sel: '#cc-location .cc-label', text: 'ទីតាំង' },
    { sel: '#cc-location .cc-val', text: 'ភ្នំពេញ ប្រទេសកម្ពុជា' },
    { sel: '#cc-location .cc-status-pill', html: '<span class="pulse-beacon"></span> GMT+7 · អាចទាក់ទងបាន' },
    { sel: '.socials-label', text: 'ភ្ជាប់ទំនាក់ទំនងតាមបណ្តាញសង្គម' },
    { sel: '.form-title-row h3', text: 'ផ្ញើសារមកខ្ញុំ' },
    { sel: '.form-sla-badge', html: '<span class="pulse-beacon"></span> ឆ្លើយតបក្នុង ២៤ ម៉ោង' },
    { sel: '.form-heading p', text: 'មានឱកាសកម្មសិក្សា ឬគំនិតគម្រោង? សូមផ្ញើសារមកខ្ញុំឥឡូវនេះ។' },
    { sel: '#submitBtn .btn-text', text: 'ផ្ញើសារ' },
    { sel: '.form-reassurance span', text: 'ផ្ញើផ្ទាល់ទៅ rithc512@gmail.com · ធានាការឆ្លើយតបរហ័ស' },
    { sel: '.footer .nav-logo span', text: 'រេត ចាន់ រិទ្ធ' },
    { sel: '.footer-copy', html: 'រចនា និងអភិវឌ្ឍដោយ <strong>រេត ចាន់ រិទ្ធ</strong> &middot; ២០២៦' },
  ];

  const KM_MULTI = [
    { sel: '.cert-view-badge span', text: 'មើលវិញ្ញាបនបត្រ' },
    { sel: '.cert-trigger-btn span', text: 'បើកមើល' },
    { sel: '.cert-action-btn.btn-pdf span', text: 'ផ្ទៀងផ្ទាត់', filter: (el) => el.textContent.trim() === 'Verify' },
    { sel: '.copy-tooltip', text: 'បានចម្លង!' },
  ];

  const KM_PLACEHOLDERS = [
    { sel: '#senderName', placeholder: 'ឈ្មោះរបស់អ្នក' },
    { sel: '#senderEmail', placeholder: 'email@company.com' },
    { sel: '#messageSubject', placeholder: 'ឱកាសកម្មសិក្សា ឬគម្រោងសហការ' },
    { sel: '#messageBody', placeholder: 'សូមប្រាប់ខ្ញុំបន្ថែមអំពីតួនាទី ឬគម្រោងរបស់អ្នក...' },
  ];

  const KM_FORM_LABELS = [
    { forId: 'senderName', text: 'ឈ្មោះរបស់អ្នក' },
    { forId: 'senderEmail', text: 'អ៊ីមែលរបស់អ្នក' },
    { forId: 'messageSubject', text: 'ប្រធានបទ' },
    { forId: 'messageBody', text: 'សាររបស់អ្នក' },
  ];

  const KM_HOBBIES = [
    'ស្រាវជ្រាវបច្ចេកវិទ្យា',
    'អានសៀវភៅ',
    'ហាត់ប្រាណ',
    'តន្ត្រី',
    'ភាពយន្ត',
  ];

  const originalCache = new WeakMap();
  const originalPlaceholders = new WeakMap();
  const originalTailMap = new WeakMap();

  function snapshotElement(el) {
    if (!el || originalCache.has(el)) return;
    originalCache.set(el, el.innerHTML);
  }

  function updateTailTextNode(el, newText) {
    if (!el) return;
    const textNode = Array.from(el.childNodes).reverse().find(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
    );
    if (!textNode) return;
    if (!originalTailMap.has(el)) originalTailMap.set(el, textNode.textContent);
    textNode.textContent = newText !== null ? ' ' + newText : originalTailMap.get(el);
  }

  function syncLangSlider(lang, spinGlobe = false) {
    const slider = document.getElementById('langSlider');
    const track = document.getElementById('langTrack');
    const globe = document.getElementById('langGlobe');
    if (!slider || !track) return;

    const activeBtn = track.querySelector(`[data-lang-choice="${lang}"]`);
    if (!activeBtn) return;

    slider.style.width = `${activeBtn.offsetWidth}px`;
    slider.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;

    track.querySelectorAll('.lang-opt').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langChoice === lang));
    });

    if (spinGlobe && globe) {
      globe.classList.remove('spinning');
      void globe.offsetWidth;
      globe.classList.add('spinning');
      setTimeout(() => globe.classList.remove('spinning'), 560);
    }
  }

  function applyHeroMilestones(lang) {
    const list = HERO_MILESTONES[lang] || HERO_MILESTONES.en;
    document.querySelectorAll('.hero-year-row').forEach((row, idx) => {
      const item = list[idx];
      if (!item) return;
      row.dataset.kicker = item.kicker;
      row.dataset.preview = item.preview;
      const valEl = row.querySelector('.hy-val');
      const tagEl = row.querySelector('.hy-tag');
      if (valEl) valEl.textContent = item.val;
      if (tagEl) tagEl.textContent = item.tag;
    });
  }

  function applyTechCards(lang) {
    const cards = document.querySelectorAll('#techGrid .tech-card');
    cards.forEach((card, idx) => {
      const km = KM_TECH_CARDS[idx];
      if (!km) return;
      const badgeEl = card.querySelector('.tech-badge');
      const subEl = card.querySelector('.tech-sub');
      const descEl = card.querySelector('.tech-desc');
      [
        [badgeEl, km.badge],
        [subEl, km.sub],
        [descEl, km.desc],
      ].forEach(([el, text]) => {
        if (!el) return;
        snapshotElement(el);
        el.innerHTML = lang === 'km' ? text : originalCache.get(el);
      });
    });
  }

  function applyLanguage(lang, animate = false) {
    const target = lang === 'km' ? 'km' : 'en';
    const current = document.documentElement.getAttribute('data-lang') || 'en';
    if (animate && target === current) return;

    const commit = () => {
      document.documentElement.setAttribute('data-lang', target);
      document.documentElement.setAttribute('lang', target);
      document.title = PAGE_TITLES[target];
      try { localStorage.setItem(STORAGE_KEY, target); } catch (e) {}

      // 1. Single-target entries
      KM_ENTRIES.forEach((entry) => {
        const el = document.querySelector(entry.sel);
        if (!el) return;
        snapshotElement(el);
        if (target === 'km') {
          if (entry.html !== undefined) el.innerHTML = entry.html;
          else el.textContent = entry.text;
        } else {
          el.innerHTML = originalCache.get(el);
        }
      });

      // 2. Multi-target entries
      KM_MULTI.forEach((entry) => {
        document.querySelectorAll(entry.sel).forEach((el) => {
          if (target === 'km' && entry.filter && !entry.filter(el)) return;
          if (!originalCache.has(el)) {
            if (entry.filter && !entry.filter(el)) return;
            originalCache.set(el, el.innerHTML);
          }
          el.innerHTML = target === 'km' ? entry.text : originalCache.get(el);
        });
      });

      // 3. All 20 Tech Stack cards
      applyTechCards(target);

      // 4. Form labels & success message (preserving SVG icons)
      KM_FORM_LABELS.forEach(({ forId, text }) => {
        updateTailTextNode(document.querySelector(`label[for="${forId}"]`), target === 'km' ? text : null);
      });
      updateTailTextNode(
        document.getElementById('formSuccess'),
        target === 'km' ? 'សារត្រូវបានផ្ញើដោយជោគជ័យ! ខ្ញុំនឹងឆ្លើយតបក្នុងរយៈពេល ២៤ ម៉ោង។' : null
      );

      // 5. Form placeholders
      KM_PLACEHOLDERS.forEach(({ sel, placeholder }) => {
        const input = document.querySelector(sel);
        if (!input) return;
        if (!originalPlaceholders.has(input)) originalPlaceholders.set(input, input.placeholder);
        input.placeholder = target === 'km' ? placeholder : originalPlaceholders.get(input);
      });

      // 6. Hobbies (preserving inline SVG icons)
      document.querySelectorAll('.hobby-grid .hobby').forEach((el, idx) => {
        updateTailTextNode(el, target === 'km' ? KM_HOBBIES[idx] : null);
      });

      // 7. Dynamic live GitHub total contributions counter
      const ghTotalEl = document.getElementById('ghTotalContrib');
      if (ghTotalEl) {
        const count = ghTotalEl.dataset.contribCount || '215';
        const yr = new Date().getFullYear();
        ghTotalEl.textContent = target === 'km'
          ? `ការរួមចំណែក ${count} ក្នុងឆ្នាំ ${yr}`
          : `${count} contributions in ${yr}`;
      }

      // 8. Hero Milestones & Typewriter phrases
      applyHeroMilestones(target);
      window.PORTFOLIO_LANG = target;
      window.PORTFOLIO_TYPEWRITER_PHRASES = TYPEWRITER_PHRASES[target];

      // 9. Sync sliding glass pill position & width
      syncLangSlider(target, animate);

      window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: target } }));
    };

    if (animate) {
      syncLangSlider(target, true);
      document.body.classList.add('lang-switching');
      setTimeout(() => {
        commit();
        requestAnimationFrame(() => {
          document.body.classList.remove('lang-switching');
        });
      }, 150);
    } else {
      commit();
    }
  }

  // Boot initial typewriter language immediately at parse time (zero English flash on Khmer reload)
  const bootLang = document.documentElement.getAttribute('data-lang') === 'km' ? 'km' : 'en';
  window.PORTFOLIO_LANG = bootLang;
  window.PORTFOLIO_TYPEWRITER_PHRASES = TYPEWRITER_PHRASES[bootLang];
  window.setPortfolioLang = (lang) => applyLanguage(lang, true);

  document.addEventListener('DOMContentLoaded', () => {
    const initial = document.documentElement.getAttribute('data-lang') === 'km' ? 'km' : 'en';
    applyLanguage(initial, false);

    // Re-measure slider once Khmer webfont finishes loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncLangSlider(window.PORTFOLIO_LANG || initial, false));
    }

    const track = document.getElementById('langTrack');
    if (track) {
      track.querySelectorAll('[data-lang-choice]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          applyLanguage(btn.dataset.langChoice, true);
        });
      });
    }

    window.addEventListener('resize', () => {
      syncLangSlider(window.PORTFOLIO_LANG || initial, false);
    });
  });
})();
