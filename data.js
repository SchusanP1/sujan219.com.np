/* SUJAN.OS — Portfolio Data Layer (Pure Vanilla JS, works over file:// and GitHub Pages) */
window.PORTFOLIO_DATA = {
  PROFILE: {
    name: 'Sujan Paudel',
    handle: '@SchusanP1',
    domain: 'sujan219.com.np',
    email: 'paudelsujan420@gmail.com',
    github: 'https://github.com/SchusanP1',
    location: 'Pokhara / Kathmandu, Nepal',
    timezone: 'Asia/Kathmandu',
    headline:
      'Full-spectrum engineer building low-latency systems, native mobile tools, web platforms & embedded hardware.',
    subhead:
      'I engineer software that bridges silicon, audio buffers, wireless packets, and crisp human interfaces — from Windows WASAPI routers and 10-byte WebSocket gyro mice to Nothing-OS Android widgets and STM32 PCBs.',
    roles: [
      'WINDOWS SYSTEMS ENGINEER',
      'KOTLIN ANDROID BUILDER',
      'FULL-STACK WEB ARCHITECT',
      'EMBEDDED & PCB MAKER',
      'AUDIO & CV TINKERER',
    ],
    metrics: [
      { label: 'Shipped Projects', value: '13' },
      { label: 'Engineering Layers', value: '04' },
      { label: 'Public GitHub Repos', value: '08' },
      { label: 'Primary Stack', value: 'C# · KT · PY · JS' },
    ],
  },

  PROJECTS: [
    {
      id: 'multiheadphone',
      code: 'SYS-01',
      name: 'MultiHeadphone',
      tagline:
        'Windows multi-output WASAPI audio router, splitter & ultrasonic AutoSync for 20+ phones via QR.',
      category: 'systems',
      categoryLabel: 'Systems & Desktop',
      year: '2026',
      status: 'Public Release · v1.2.0',
      featured: true,
      githubUrl: 'https://github.com/SchusanP1/MultiHeadphone',
      demoTab: 'audio',
      images: [
        {
          src: 'assets/projects/multiheadphone-hero.png',
          caption: 'MultiHeadphone Widescreen Studio UI & QR Phone Bridge',
        },
        {
          src: 'assets/projects/multiheadphone-features.png',
          caption: 'Core routing, EQ, ultrasonic sync & live mic relay overview',
        },
      ],
      stack: ['C#', '.NET', 'WASAPI', 'Web Audio API', 'WebSockets', 'DSP / EQ', 'Windows 11'],
      problem:
        'Windows only outputs audio to one playback device at a time, and pairing multiple Bluetooth speakers or phones causes unbearable echo and drift.',
      architecture:
        'Captures system loopback via low-latency WASAPI, applies per-device L/R/Mono/Stereo routing plus Bass/Treble biquad EQ, and streams to wired/BT outputs plus 20+ browser phones over a local WebSocket using a jitter-resistant Web Audio ring buffer.',
      highlights: [
        'Fast (~2s) non-pausing ultrasonic acoustic AutoSync to measure and cancel Bluetooth speaker latency',
        'Zero-install QR Wi-Fi streaming to 20+ iPhones & Android phones simultaneously',
        'Per-device Left/Right/Mono/Stereo routing with independent Bass & Treble EQ',
        'Live microphone relay with inbuilt echo canceller and one-click GitHub auto-updater',
      ],
      metrics: [
        { label: 'Sync Speed', value: '~2.0s' },
        { label: 'Wi-Fi Phones', value: '20+' },
        { label: 'Latency', value: 'Ultra-Low' },
        { label: 'Mode', value: 'Local / No Ads' },
      ],
    },
    {
      id: 'airmouse',
      code: 'SYS-02',
      name: 'AirMouse',
      tagline:
        'Ultra-low-latency phone-to-PC gyro air mouse, multi-display whiteboard, laser pointer & keyboard.',
      category: 'systems',
      categoryLabel: 'Systems & Desktop',
      year: '2026',
      status: 'Public Release · Win Installer',
      featured: true,
      githubUrl: 'https://github.com/SchusanP1/Air-Mouse',
      demoTab: 'airmouse',
      images: [
        {
          src: 'assets/projects/airmouse-desktop.png',
          caption: 'AirMouse Windows Desktop Companion & Overlay Control',
        },
        {
          src: 'assets/projects/airmouse-mobile.png',
          caption: 'Mobile Touchpad, Gyro Air Mouse & Presentation Remote UI',
        },
      ],
      stack: ['Python', 'PyQt6', 'JavaScript', 'CSS', 'WebSockets', 'PowerShell', 'TLS / Root CA'],
      problem:
        'Controlling multi-monitor Windows presentations, drawing annotations, and typing from across a room usually requires clunky hardware remotes or laggy cloud apps.',
      architecture:
        'Streams 10-byte binary WebSocket frames with TCP_NODELAY and backpressure guards from any iPhone or Android browser directly to a PyQt6 Windows daemon rendering native-DPI click-through overlays at 60 FPS across mixed-DPI displays.',
      highlights: [
        '10-byte binary packet protocol with TCP_NODELAY for instant cursor and gyro response',
        'True mixed-DPI multi-display transparent overlay engine (100% / 125% / 150% scaling)',
        'Works over local Wi-Fi or Bluetooth tethering with auto-generated local HTTPS Root CA',
        'GUI one-click installer/uninstaller (Air Mouse Setup.exe) that never alters system DNS/Wi-Fi',
      ],
      metrics: [
        { label: 'Packet Size', value: '10 Bytes' },
        { label: 'Overlay Rate', value: '60 FPS' },
        { label: 'Transport', value: 'Wi-Fi / BT' },
        { label: 'Displays', value: 'Multi-DPI' },
      ],
    },
    {
      id: 'webtab-screenshare',
      code: 'SYS-03',
      name: 'WebTab Screen Share',
      tagline:
        'Zero-dependency C# local screen streamer built for hands-free live voice coding with Gemini in Chrome.',
      category: 'systems',
      categoryLabel: 'Systems & Desktop',
      year: '2026',
      status: 'Public Release · v1.0',
      featured: true,
      githubUrl: 'https://github.com/SchusanP1/WebTabScreenShare',
      images: [
        {
          src: 'assets/projects/webtab-hero.jpg',
          caption: 'WebTab Screen Share — Local IDE Streaming to a Chrome Tab',
        },
        {
          src: 'assets/projects/webtab-antiloop.jpg',
          caption: 'Anti-Loop Shield preventing infinite mirror feedback loops',
        },
        {
          src: 'assets/projects/webtab-arch.jpg',
          caption: '100% local loopback architecture (127.0.0.1:47832)',
        },
      ],
      stack: ['C#', '.NET', 'PowerShell', 'WebSockets', 'HTML5 Canvas', 'Windows 10/11'],
      problem:
        'Gemini in Chrome live voice chat can only view Chrome tabs — blocking developers from sharing native IDEs like IntelliJ IDEA, VS Code, or Android Studio hands-free.',
      architecture:
        'Runs an ultra-minimal local-only .NET server strictly bound to 127.0.0.1:47832 and pushes live desktop frames over a loopback WebSocket directly onto a full-bleed <canvas>, keeping tab load instant with zero external dependencies.',
      highlights: [
        'Strictly bound to 127.0.0.1 / ::1 — zero cloud uploads, zero external traffic',
        'Built-in Anti-Loop Shield detects and stops recursive hall-of-mirrors capture',
        'Zero external runtimes required — native .NET with GUI-only Install/Uninstall apps',
        'Instant-loading full-bleed <canvas> page eliminates Chrome spinner issues',
      ],
      metrics: [
        { label: 'Network', value: '100% Local' },
        { label: 'Port', value: '127.0.0.1:47832' },
        { label: 'Dependencies', value: 'Zero' },
        { label: 'Installer', value: 'GUI Only' },
      ],
    },
    {
      id: 'nothing-music-widget',
      code: 'MOB-01',
      name: 'Nothing Music Player Widget',
      tagline:
        'Offline-first, zero-ad Nothing OS dot-matrix Android music widget, lock-screen overlay & Ultra ECO mode.',
      category: 'mobile',
      categoryLabel: 'Android & Mobile',
      year: '2026',
      status: 'Public APK · v1.2.5',
      featured: true,
      githubUrl: 'https://github.com/SchusanP1/nothing-music-player-widget',
      demoTab: 'widget',
      images: [
        {
          src: 'assets/projects/nothing-feature.png',
          caption: 'Nothing Music Player — 4×2 Dot-Matrix Widget & Theme',
        },
        {
          src: 'assets/projects/nothing-lockscreen.png',
          caption: 'Lock-Screen Music Player Overlay Across Every Android App',
        },
        {
          src: 'assets/projects/nothing-eco.png',
          caption: 'Ultra ECO Battery Saver Mode Inspired by One UI Power Saving',
        },
      ],
      stack: ['Kotlin', 'Android SDK', 'MediaSession', 'LRCLIB API', 'Widgets', 'Overlay UI'],
      problem:
        'Most Android music widgets are bloated, ad-supported, incompatible with third-party players, or drain battery when running persistent overlays and synced lyrics.',
      architecture:
        'Single standalone Kotlin APK integrating with universal Android MediaSession controls, prioritizing local lyrics (Echo lyricInfo, embedded audio tags, NothingMusicLyrics/) before optionally fetching exact matches from lrclib.net.',
      highlights: [
        '4×2 Nothing OS–inspired dot-matrix widget + universal lock-screen player overlay',
        'Smart offline-first lyrics engine with automatic local cache & LRCLIB fallback',
        'Samsung-inspired Ultra ECO battery saver mode for extended listening',
        'Zero ads, zero tracking, 100% free standalone APK release',
      ],
      metrics: [
        { label: 'Privacy', value: 'Zero Trackers' },
        { label: 'Mode', value: 'Offline-First' },
        { label: 'Widget', value: '4×2 Matrix' },
        { label: 'Release', value: 'v1.2.5 APK' },
      ],
    },
    {
      id: 'blockdoro',
      code: 'MOB-02',
      name: 'BlockDoro & Code Arena',
      tagline:
        'Hardcore Android phone-blocking Pomodoro app paired with a browser Python WASM coding simulator.',
      category: 'mobile',
      categoryLabel: 'Android & Mobile',
      year: '2026',
      status: 'Active Repo + Local Build',
      githubUrl: 'https://github.com/SchusanP1/BlockDoro-app',
      visualType: 'blockdoro',
      stack: ['Kotlin', 'Android', 'JavaScript', 'HTML/CSS', 'Pyodide WASM'],
      problem:
        'Students and builders constantly lose deep-work momentum to phone notifications and passive tutorial watching without hands-on execution.',
      architecture:
        'Combines a strict Android Pomodoro & app-blocking companion (hardcore lock mode, task list, session history) with Code Arena, a zero-backend educational coding simulator executing real Python inside the browser via Pyodide WebAssembly.',
      highlights: [
        'Hardcore focus mode prevents early timer bypass to protect deep-work blocks',
        'Task queue and persistent focus session history for daily accountability',
        'Code Arena track selector runs Python directly client-side using Pyodide WASM',
        'Designed as an integrated study ecosystem for focused coding practice',
      ],
      metrics: [
        { label: 'Focus Mode', value: 'Hardcore Lock' },
        { label: 'Runtime', value: 'Pyodide WASM' },
        { label: 'Platform', value: 'Android + Web' },
        { label: 'Tracking', value: 'Task History' },
      ],
    },
    {
      id: 'screen-streamer',
      code: 'MOB-03',
      name: 'ScreenStreamer Android',
      tagline:
        'Jetpack Compose + Camera2 server turning an Android device into a low-latency PC webcam & mic.',
      category: 'mobile',
      categoryLabel: 'Android & Mobile',
      year: '2026',
      status: 'Local / Private Build',
      visualType: 'streamer',
      stack: ['Kotlin', 'Jetpack Compose', 'Camera2', 'MediaProjection', 'Networking'],
      problem:
        'Laptop webcams and microphones often deliver poor quality, while commercial phone-cam tools impose watermarks, subscriptions, or latency.',
      architecture:
        'Built on modern Jetpack Compose with Camera2 capture pipelines and MediaProjection support, serving live encoded video and audio streams over the local network to PC clients and viewers.',
      highlights: [
        'Simultaneous Camera2 webcam feed and MediaProjection screen capture options',
        'Low-latency local LAN streaming protocol designed for PC viewer compatibility',
        'Clean Jetpack Compose control surface for quick stream toggles',
        'Eliminates reliance on watermarked third-party phone camera utilities',
      ],
      metrics: [
        { label: 'UI Layer', value: 'Compose' },
        { label: 'Capture', value: 'Camera2' },
        { label: 'Screen Cast', value: 'MediaProj' },
        { label: 'Scope', value: 'Local LAN' },
      ],
    },
    {
      id: 'artist-grid-maker',
      code: 'MOB-04',
      name: 'Artist Grid Maker',
      tagline:
        'Native Kotlin Android utility for overlaying custom proportional reference grids on sketches & photos.',
      category: 'mobile',
      categoryLabel: 'Android & Mobile',
      year: '2026',
      status: 'Local / Private Build',
      visualType: 'grid',
      stack: ['Kotlin', 'Android SDK', 'Canvas Rendering', 'Gradle KTS'],
      problem:
        'Traditional illustrators and sketch artists need fast, distraction-free proportional grid overlays to transfer proportions accurately onto paper.',
      architecture:
        'Lightweight native Android application using custom view rendering and clean resource pipelines to import reference images and apply crisp, customizable grid layouts.',
      highlights: [
        'Precision row/column proportional grid overlays for drawing accuracy',
        'Fast local-first image rendering with zero unnecessary permissions',
        'Clean Android Gradle Kotlin DSL project architecture',
        'Built specifically around real sketching workflows',
      ],
      metrics: [
        { label: 'Language', value: 'Kotlin' },
        { label: 'Rendering', value: 'Native 2D' },
        { label: 'Mode', value: 'Offline' },
        { label: 'Focus', value: 'Illustration' },
      ],
    },
    {
      id: 'prescatona',
      code: 'WEB-01',
      name: 'Presca Tona & Prescatona Plus',
      tagline:
        'Editorial Nepali streetwear storefront (ENU Clothing) paired with a live staff/customer Android chat app.',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      year: '2026',
      status: 'Local / Commercial Build',
      visualType: 'prescatona',
      stack: ['Vite', 'JavaScript', 'Firebase', 'Firestore', 'Kotlin', 'Android'],
      problem:
        'Independent streetwear labels need an editorial brand experience online plus instant real-time customer support directly on staff phones.',
      architecture:
        'Pairs a responsive storefront backed by Firebase/Firestore rules with Prescatona Plus — a custom native Kotlin Android companion app for live customer chat, silent/floating notifications, and staff replies.',
      highlights: [
        'Editorial streetwear presentation with custom typography (Cormorant Garamond, DM Sans, Space Mono)',
        'Secured Cloud Firestore rules supporting live customer-to-staff chat threads',
        'Companion Android app features floating chat notifications and quick staff toggles',
        'End-to-end brand web + native mobile operations pipeline',
      ],
      metrics: [
        { label: 'Frontend', value: 'Vite + ESB' },
        { label: 'Database', value: 'Firestore' },
        { label: 'Mobile App', value: 'Kotlin' },
        { label: 'Feature', value: 'Live Chat' },
      ],
    },
    {
      id: 'sciencexnepal',
      code: 'WEB-02',
      name: 'scienceXnepal Platform',
      tagline:
        'Full-stack e-commerce storefront & companion mobile app for scientific instruments and lab gear in Nepal.',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      year: '2026',
      status: 'Local / Production Build',
      visualType: 'sciencexnepal',
      stack: ['Vite', 'Firebase', 'Firestore', 'Cloudinary', 'Kotlin', 'Android'],
      problem:
        'Schools, students, and researchers across Nepal lacked a fast, curated digital storefront for discovering and ordering lab equipment.',
      architecture:
        'Web storefront optimized with preconnected CDN media (Cloudinary) and Firebase/Firestore backend, mirrored by a native Android companion app (ScienceeXnepal Mobile) sharing real-time Firestore data.',
      highlights: [
        'Fast media-optimized catalog using Cloudinary & DNS prefetching',
        'Shared Firestore backend powering both web storefront and Android app',
        'Structured category browsing tailored for schools, labs, and researchers',
        'Responsive SEO/OpenGraph ready deployment bundle',
      ],
      metrics: [
        { label: 'Media CDN', value: 'Cloudinary' },
        { label: 'Backend', value: 'Firebase' },
        { label: 'Clients', value: 'Web + Android' },
        { label: 'Market', value: 'Nepal EdTech' },
      ],
    },
    {
      id: 'imessage-mern',
      code: 'WEB-03',
      name: 'iMessage — MERN Realtime Chat',
      tagline:
        'Dockerized full-stack real-time messaging app powered by React 19, Express 5, MongoDB & Clerk auth.',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      year: '2026',
      status: 'Public Repo · Dockerized',
      githubUrl: 'https://github.com/SchusanP1/imessage',
      visualType: 'imessage',
      stack: ['React 19', 'Vite', 'Express 5', 'MongoDB', 'Mongoose', 'Clerk Auth', 'Docker'],
      problem:
        'Recreating the fluid polish of iMessage on the web demands modern auth, resilient API design, and container-ready deployment parity.',
      architecture:
        'Monorepo separating a React 19 + Vite + Clerk frontend from an Express 5 + Mongoose REST backend, packaged with Dockerfile and .dockerignore for consistent cloud deployment.',
      highlights: [
        'Modern authentication & session management with @clerk/react and @clerk/express',
        'Express 5 + MongoDB/Mongoose schema architecture',
        'Clean production Docker containerization',
        'iMessage-inspired responsive interface built with custom CSS & React 19',
      ],
      metrics: [
        { label: 'Frontend', value: 'React 19' },
        { label: 'Backend', value: 'Express 5' },
        { label: 'Auth', value: 'Clerk' },
        { label: 'Deploy', value: 'Docker' },
      ],
    },
    {
      id: 'peakme-pern',
      code: 'WEB-04',
      name: 'PeakMe Travels & PERN Suite',
      tagline:
        'Travel discovery platform & hardened PERN/MERN stacks featuring Neon PostgreSQL, Arcjet & Helmet.',
      category: 'web',
      categoryLabel: 'Web & Full-Stack',
      year: '2026',
      status: 'Local / Full-Stack Suite',
      visualType: 'peakme',
      stack: ['React 19', 'Express 5', 'MongoDB', 'Neon Postgres', 'Arcjet', 'Helmet', 'Node.js'],
      problem:
        'Shipping full-stack apps requires moving beyond toy CRUD to real security layers, serverless SQL, seeding scripts, and clean modular APIs.',
      architecture:
        'Encompasses PeakMe Travels (MongoDB/Mongoose destination, landing page & testimonial models with database seeding), Notes App (React 19 + Express 5 + MongoDB), and a PERN stack hardened with Neon serverless PostgreSQL, Arcjet bot/rate protection, and Helmet headers.',
      highlights: [
        'PeakMe Travels full-stack platform with MongoDB models and automated seed.js workflow',
        'Production-hardened PERN architecture using @neondatabase/serverless, @arcjet/node & Helmet',
        'Full-stack Notes App built on React 19 + Express 5 + Mongoose',
        'Cross-database fluency spanning both MongoDB NoSQL and PostgreSQL SQL',
      ],
      metrics: [
        { label: 'Databases', value: 'Mongo + PG' },
        { label: 'Security', value: 'Arcjet + Helmet' },
        { label: 'Apps', value: '3 Full-Stack' },
        { label: 'API', value: 'Express 5' },
      ],
    },
    {
      id: 'ai-camera-studio',
      code: 'HW-01',
      name: 'AI Camera Filter Studio',
      tagline:
        'Multi-threaded Windows computer-vision camera & live face-effects app built in Python & OpenCV.',
      category: 'hardware',
      categoryLabel: 'AI & Hardware',
      year: '2026',
      status: 'Local / Desktop CV App',
      visualType: 'aicamera',
      stack: ['Python', 'OpenCV', 'CustomTkinter', 'PIL', 'FaceEffects', 'Multi-Threading'],
      problem:
        'Real-time webcam face distortion and filter pipelines often stutter in Python unless threading, frame queues, and native CPU BLAS flags are tuned properly.',
      architecture:
        'Dedicated camera capture thread pushing frames through queued FaceEffects filter pipelines (including creative effects like stretch distortion) into a CustomTkinter UI, explicitly configured to saturate all CPU cores across OMP, MKL, OpenBLAS, NumExpr, TF, and XNNPACK.',
      highlights: [
        'Dynamic multi-core CPU optimization using os.cpu_count() across 7 native math backends',
        'Decoupled camera capture thread + queue pipeline for smooth UI responsiveness',
        'Modular FaceEffects & asset generator architecture with custom launcher scripts',
        'Live creative filters rendered natively on Windows via OpenCV & PIL',
      ],
      metrics: [
        { label: 'Engine', value: 'OpenCV' },
        { label: 'GUI', value: 'CustomTkinter' },
        { label: 'Threading', value: 'All-Core CPU' },
        { label: 'Pipeline', value: 'Queued Async' },
      ],
    },
    {
      id: 'stm32-altium-lab',
      code: 'HW-02',
      name: 'STM32 Firmware & Altium PCB Lab',
      tagline:
        'Bare-metal STM32 microcontroller C firmware alongside custom USB-C & LED PCB designs in Altium.',
      category: 'hardware',
      categoryLabel: 'AI & Hardware',
      year: '2026',
      status: 'Ongoing Lab Engineering',
      visualType: 'pcb',
      stack: ['C', 'STM32CubeIDE', 'Keil uVision', 'Altium Designer', 'PCB Layout', 'USB-C'],
      problem:
        'Truly understanding performance requires going below operating systems — directly to register-level firmware, schematics, and physical copper traces.',
      architecture:
        'Combines bare-metal STM32 projects (MAIN.c, RTE configs, Keil uVision & STM32CubeIDE toolchains) with custom Altium Designer component libraries (C_LIB.LibPkg, SchLib/PcbLib), USB-C integrated library footprints (usbc.IntLib), and LED/custom PCB layouts.',
      highlights: [
        'Hands-on STM32 microcontroller development with STM32CubeIDE and Keil uVision',
        'Authored reusable Altium schematic & PCB footprint libraries (C_LIB, usbc.IntLib)',
        'Designed custom USB-C and LED driver PCB boards with full output artifacts',
        'Rare full-stack breadth spanning copper traces all the way to cloud UIs',
      ],
      metrics: [
        { label: 'MCU', value: 'STM32 / C' },
        { label: 'CAD', value: 'Altium' },
        { label: 'Libraries', value: 'USB-C / C_LIB' },
        { label: 'Layer', value: 'Bare-Metal' },
      ],
    },
  ],

  SKILL_NODES: [
    {
      id: 'csharp',
      name: 'C# / .NET',
      layer: 'systems',
      level: 'PROD',
      summary: 'Zero-dependency Windows desktop servers, WASAPI audio capture, GUI installers & loopback streaming.',
      projectIds: ['multiheadphone', 'webtab-screenshare'],
    },
    {
      id: 'wasapi',
      name: 'WASAPI & DSP',
      layer: 'systems',
      level: 'DEEP',
      summary: 'Low-latency loopback routing, stereo/mono splitting, Bass/Treble EQ, and ultrasonic acoustic synchronization.',
      projectIds: ['multiheadphone'],
    },
    {
      id: 'websockets',
      name: 'Binary WebSockets',
      layer: 'systems',
      level: 'PROD',
      summary: '10-byte TCP_NODELAY input frames, ring-buffer Web Audio streaming, and local canvas frame transport.',
      projectIds: ['airmouse', 'multiheadphone', 'webtab-screenshare'],
    },
    {
      id: 'python-sys',
      name: 'Python / PyQt6',
      layer: 'systems',
      level: 'PROD',
      summary: 'Native-DPI multi-display transparent overlays, automated venv installers, and desktop CV studios.',
      projectIds: ['airmouse', 'ai-camera-studio'],
    },
    {
      id: 'kotlin',
      name: 'Kotlin',
      layer: 'mobile',
      level: 'PROD',
      summary: 'Native Android apps ranging from universal MediaSession overlays to live chat tools and sketch grids.',
      projectIds: ['nothing-music-widget', 'blockdoro', 'screen-streamer', 'artist-grid-maker', 'prescatona', 'sciencexnepal'],
    },
    {
      id: 'compose',
      name: 'Jetpack Compose',
      layer: 'mobile',
      level: 'BUILD',
      summary: 'Declarative Android UI paired with Camera2 and MediaProjection real-time streaming servers.',
      projectIds: ['screen-streamer'],
    },
    {
      id: 'android-sdk',
      name: 'Widgets & Overlays',
      layer: 'mobile',
      level: 'PROD',
      summary: '4×2 dot-matrix home widgets, lock-screen media overlays, floating notifications, and battery-saver modes.',
      projectIds: ['nothing-music-widget', 'blockdoro', 'prescatona'],
    },
    {
      id: 'camera2',
      name: 'Camera2 & Media',
      layer: 'mobile',
      level: 'BUILD',
      summary: 'Low-latency camera/mic streaming, MediaSession integration, and offline-first synced lyrics.',
      projectIds: ['screen-streamer', 'nothing-music-widget'],
    },
    {
      id: 'react',
      name: 'React / Vanilla JS',
      layer: 'web',
      level: 'PROD',
      summary: 'Zero-dependency HTML/CSS/JS builds, modern React 19 SPAs, storefronts, and real-time chat interfaces.',
      projectIds: ['imessage-mern', 'peakme-pern', 'prescatona', 'sciencexnepal'],
    },
    {
      id: 'express',
      name: 'Node / Express 5',
      layer: 'web',
      level: 'PROD',
      summary: 'Modular REST backends, seeding workflows, Clerk auth middleware, Arcjet rate-limiting & Helmet security.',
      projectIds: ['imessage-mern', 'peakme-pern'],
    },
    {
      id: 'databases',
      name: 'Mongo / PG / Firestore',
      layer: 'web',
      level: 'PROD',
      summary: 'Cross-paradigm persistence across Mongoose schemas, Neon serverless PostgreSQL, and Cloud Firestore rules.',
      projectIds: ['imessage-mern', 'peakme-pern', 'prescatona', 'sciencexnepal'],
    },
    {
      id: 'docker-web',
      name: 'Docker / WASM / Audio',
      layer: 'web',
      level: 'BUILD',
      summary: 'Containerized Node services, Pyodide Python-in-browser execution, and ring-buffer browser audio.',
      projectIds: ['imessage-mern', 'blockdoro', 'multiheadphone'],
    },
    {
      id: 'opencv',
      name: 'OpenCV & CV',
      layer: 'hardware',
      level: 'BUILD',
      summary: 'Real-time face-effects camera pipelines tuned across all native CPU cores.',
      projectIds: ['ai-camera-studio'],
    },
    {
      id: 'stm32',
      name: 'STM32 / C Firmware',
      layer: 'hardware',
      level: 'LAB',
      summary: 'Bare-metal embedded C development using STM32CubeIDE and Keil uVision toolchains.',
      projectIds: ['stm32-altium-lab'],
    },
    {
      id: 'altium',
      name: 'Altium Designer PCB',
      layer: 'hardware',
      level: 'LAB',
      summary: 'Custom schematic symbols, PCB footprints, USB-C integrated libraries, and LED board layouts.',
      projectIds: ['stm32-altium-lab'],
    },
    {
      id: 'security',
      name: 'Local-First & TLS',
      layer: 'hardware',
      level: 'PROD',
      summary: 'Strict 127.0.0.1 loopback bindings, auto-generated local HTTPS Root CAs, and zero-telemetry design.',
      projectIds: ['webtab-screenshare', 'airmouse', 'nothing-music-widget', 'peakme-pern'],
    },
  ],

  TIMELINE: [
    {
      period: 'DEC 2026',
      title: 'Low-Latency Systems Sprint',
      subtitle: 'WebTab Screen Share · AirMouse · MultiHeadphone',
      description:
        'Shipped three flagship Windows utilities in rapid succession — tackling WASAPI audio synchronization across 20+ phones, 10-byte binary gyro input overlays, and zero-dependency local IDE streaming for Gemini Live.',
      tags: ['C#', '.NET', 'Python', 'WASAPI', 'WebSockets'],
    },
    {
      period: 'NOV – DEC 2026',
      title: 'Hardware, Embedded & Android Craft',
      subtitle: 'Nothing Music Player Widget · STM32 · Altium PCB',
      description:
        'Released Nothing Music Player Widget v1.2.5 (offline-first dot-matrix overlay + Ultra ECO mode) while engineering bare-metal STM32 firmware in C and custom USB-C PCB libraries in Altium Designer.',
      tags: ['Kotlin', 'STM32', 'Altium', 'Embedded C'],
    },
    {
      period: 'SEP – NOV 2026',
      title: 'Full-Stack Web & Realtime Platforms',
      subtitle: 'iMessage MERN · PeakMe Travels · PERN Security Suite',
      description:
        'Expanded into production full-stack engineering with React 19, Express 5, Docker, Clerk Auth, MongoDB/Mongoose, Neon serverless PostgreSQL, Arcjet protection, and Helmet.',
      tags: ['React 19', 'Express 5', 'MongoDB', 'PostgreSQL', 'Docker'],
    },
    {
      period: 'MAY – AUG 2026',
      title: 'Commercial Ecosystems, CV & Mobile Tools',
      subtitle: 'Presca Tona · scienceXnepal · AI Camera · ScreenStreamer',
      description:
        'Built paired web + native Android commerce platforms for Nepali brands alongside real-time OpenCV camera effects, Camera2 streaming servers, and Artist Grid Maker.',
      tags: ['Firebase', 'Vite', 'OpenCV', 'Camera2', 'Compose'],
    },
    {
      period: 'FEB – MAR 2026',
      title: 'Foundations & Deep Focus Tooling',
      subtitle: 'BlockDoro · Code Arena · First Public Commits',
      description:
        'Kicked off public GitHub releases with BlockDoro (hardcore Android focus blocker) and built Code Arena to run Python interactively inside the browser with Pyodide WASM.',
      tags: ['Android', 'Pyodide WASM', 'JavaScript', 'Git'],
    },
  ],

  SCHEMATICS: {
    blockdoro: function () {
      return `
        <circle cx="120" cy="95" r="52" stroke="var(--border-strong)" stroke-width="6"/>
        <circle cx="120" cy="95" r="52" stroke="var(--accent)" stroke-width="6" stroke-dasharray="245 330" stroke-linecap="round" transform="rotate(-90 120 95)"/>
        <text x="120" y="99" text-anchor="middle" fill="var(--ink)" font-size="18" font-family="DotGothic16, monospace">25:00</text>
        <text x="120" y="117" text-anchor="middle" fill="var(--accent)" font-size="9" font-family="JetBrains Mono, monospace">HARDCORE LOCK</text>
        <rect x="200" y="52" width="124" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        <text x="214" y="74" fill="var(--mint)" font-size="9" font-family="JetBrains Mono, monospace">&gt; python wasm</text>
        <rect x="214" y="84" width="76" height="6" rx="3" fill="var(--border-strong)"/>
        <rect x="214" y="98" width="94" height="6" rx="3" fill="var(--accent)" fill-opacity="0.7"/>
        <rect x="214" y="112" width="60" height="6" rx="3" fill="var(--mint)" fill-opacity="0.7"/>`;
    },
    streamer: function () {
      return `
        <rect x="52" y="42" width="76" height="106" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="2"/>
        <circle cx="90" cy="86" r="20" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="90" cy="86" r="7" fill="var(--accent)"/>
        <text x="90" y="128" text-anchor="middle" fill="var(--ink-muted)" font-size="8" font-family="JetBrains Mono, monospace">CAMERA2</text>
        <path d="M136 95 H216" stroke="var(--mint)" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="176" cy="95" r="4" fill="var(--mint)"/>
        <text x="176" y="82" text-anchor="middle" fill="var(--mint)" font-size="8" font-family="JetBrains Mono, monospace">LAN RTSP</text>
        <rect x="222" y="48" width="96" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="2"/>
        <rect x="234" y="60" width="72" height="50" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-opacity="0.5"/>
        <text x="270" y="89" text-anchor="middle" fill="var(--ink)" font-size="9" font-family="JetBrains Mono, monospace">PC LIVE</text>
        <rect x="248" y="128" width="44" height="6" rx="3" fill="var(--border-strong)"/>`;
    },
    grid: function () {
      return `
        <rect x="92" y="32" width="176" height="120" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="2"/>
        <line x1="136" y1="32" x2="136" y2="152" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <line x1="180" y1="32" x2="180" y2="152" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <line x1="224" y1="32" x2="224" y2="152" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <line x1="92" y1="62" x2="268" y2="62" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <line x1="92" y1="92" x2="268" y2="92" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <line x1="92" y1="122" x2="268" y2="122" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1"/>
        <circle cx="180" cy="92" r="24" stroke="var(--mint)" stroke-width="2"/>
        <path d="M180 68 L198 110 L162 110 Z" stroke="var(--ink)" stroke-width="1.5" stroke-opacity="0.6"/>`;
    },
    prescatona: function () {
      return `
        <rect x="44" y="40" width="168" height="110" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="58" y="54" width="60" height="82" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-opacity="0.5"/>
        <text x="166" y="76" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700" font-family="Space Grotesk, sans-serif">PRESCA</text>
        <text x="166" y="92" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700" font-family="Space Grotesk, sans-serif">TONA</text>
        <rect x="132" y="106" width="66" height="16" rx="4" fill="var(--accent)"/>
        <text x="165" y="117" text-anchor="middle" fill="#fff" font-size="7" font-family="JetBrains Mono, monospace">SHOP DROP</text>
        <rect x="236" y="46" width="76" height="102" rx="12" fill="var(--bg-elevated)" stroke="var(--mint)" stroke-width="1.5"/>
        <rect x="246" y="64" width="44" height="14" rx="5" fill="var(--border-strong)"/>
        <rect x="256" y="84" width="46" height="14" rx="5" fill="var(--mint)" fill-opacity="0.35"/>
        <rect x="246" y="104" width="52" height="14" rx="5" fill="var(--border-strong)"/>
        <text x="274" y="136" text-anchor="middle" fill="var(--mint)" font-size="7" font-family="JetBrains Mono, monospace">PLUS CHAT</text>`;
    },
    sciencexnepal: function () {
      return `
        <path d="M110 130 L132 76 V52 H152 V76 L174 130 C176 135 172 140 166 140 H118 C112 140 108 135 110 130 Z" fill="var(--cyan-soft)" stroke="var(--cyan)" stroke-width="2"/>
        <line x1="126" y1="52" x2="158" y2="52" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round"/>
        <path d="M120 112 Q142 104 164 112" stroke="var(--mint)" stroke-width="2"/>
        <circle cx="136" cy="124" r="3" fill="var(--mint)"/>
        <circle cx="152" cy="120" r="2" fill="var(--cyan)"/>
        <rect x="202" y="48" width="112" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        <text x="258" y="72" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700" font-family="Space Grotesk, sans-serif">scienceXnepal</text>
        <rect x="216" y="86" width="84" height="8" rx="3" fill="var(--cyan)" fill-opacity="0.4"/>
        <rect x="216" y="102" width="62" height="8" rx="3" fill="var(--border-strong)"/>
        <rect x="216" y="118" width="44" height="8" rx="3" fill="var(--mint)" fill-opacity="0.55"/>`;
    },
    imessage: function () {
      return `
        <rect x="66" y="38" width="228" height="114" rx="14" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="82" y="56" width="118" height="22" rx="11" fill="var(--border-strong)"/>
        <text x="96" y="71" fill="var(--ink)" font-size="9" font-family="Inter, sans-serif">Docker build green?</text>
        <rect x="148" y="86" width="130" height="22" rx="11" fill="var(--cyan)"/>
        <text x="162" y="101" fill="#090A0C" font-size="9" font-weight="600" font-family="Inter, sans-serif">Yup — Clerk + Express 5</text>
        <rect x="82" y="116" width="90" height="20" rx="10" fill="var(--border-strong)"/>
        <circle cx="114" cy="126" r="2.5" fill="var(--ink-muted)"/>
        <circle cx="126" cy="126" r="2.5" fill="var(--ink-muted)"/>
        <circle cx="138" cy="126" r="2.5" fill="var(--ink-muted)"/>`;
    },
    peakme: function () {
      return `
        <path d="M52 136 L112 68 L148 108 L188 54 L236 136 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="188" cy="54" r="5" fill="var(--mint)"/>
        <rect x="242" y="48" width="76" height="88" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        <text x="280" y="70" text-anchor="middle" fill="var(--mint)" font-size="8" font-family="JetBrains Mono, monospace">NEON PG</text>
        <text x="280" y="92" text-anchor="middle" fill="var(--accent)" font-size="8" font-family="JetBrains Mono, monospace">ARCJET</text>
        <text x="280" y="114" text-anchor="middle" fill="var(--cyan)" font-size="8" font-family="JetBrains Mono, monospace">MONGO</text>`;
    },
    aicamera: function () {
      return `
        <rect x="64" y="38" width="144" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <ellipse cx="136" cy="95" rx="34" ry="42" stroke="var(--mint)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="122" cy="86" r="3" fill="var(--accent)"/>
        <circle cx="150" cy="86" r="3" fill="var(--accent)"/>
        <path d="M122 110 Q136 122 150 110" stroke="var(--mint)" stroke-width="2"/>
        <line x1="136" y1="53" x2="136" y2="137" stroke="var(--cyan)" stroke-opacity="0.45"/>
        <rect x="228" y="48" width="84" height="94" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        <text x="270" y="72" text-anchor="middle" fill="var(--ink)" font-size="9" font-family="JetBrains Mono, monospace">OPENCV</text>
        <text x="270" y="94" text-anchor="middle" fill="var(--accent)" font-size="9" font-family="DotGothic16, monospace">ALL CORES</text>
        <text x="270" y="116" text-anchor="middle" fill="var(--mint)" font-size="8" font-family="JetBrains Mono, monospace">OMP / MKL</text>`;
    },
    pcb: function () {
      return `
        <rect x="132" y="54" width="96" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--mint)" stroke-width="2"/>
        <text x="180" y="92" text-anchor="middle" fill="var(--mint)" font-size="11" font-family="DotGothic16, monospace">STM32</text>
        <text x="180" y="108" text-anchor="middle" fill="var(--ink-muted)" font-size="8" font-family="JetBrains Mono, monospace">ARM CORTEX</text>
        <path d="M132 72 H92 L76 60 H54" stroke="var(--accent)" stroke-width="2" stroke-opacity="0.75"/>
        <circle cx="52" cy="60" r="3.5" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <path d="M132 95 H92 L76 83 H54" stroke="var(--accent)" stroke-width="2" stroke-opacity="0.75"/>
        <circle cx="52" cy="83" r="3.5" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <path d="M132 118 H92 L76 106 H54" stroke="var(--accent)" stroke-width="2" stroke-opacity="0.75"/>
        <circle cx="52" cy="106" r="3.5" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <path d="M228 72 H268 L284 82 H306" stroke="var(--mint)" stroke-width="2" stroke-opacity="0.7"/>
        <circle cx="308" cy="82" r="3.5" fill="var(--bg)" stroke="var(--mint)" stroke-width="2"/>
        <path d="M228 95 H268 L284 105 H306" stroke="var(--mint)" stroke-width="2" stroke-opacity="0.7"/>
        <circle cx="308" cy="105" r="3.5" fill="var(--bg)" stroke="var(--mint)" stroke-width="2"/>
        <path d="M228 118 H268 L284 128 H306" stroke="var(--mint)" stroke-width="2" stroke-opacity="0.7"/>
        <circle cx="308" cy="128" r="3.5" fill="var(--bg)" stroke="var(--mint)" stroke-width="2"/>`;
    },
  },
};
