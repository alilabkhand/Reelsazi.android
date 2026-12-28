(() => {
  'use strict';

  const CANVAS_W = 1080;
  const CANVAS_H = 1920;
  const EXPORT_FPS = 30;
  const STOP_MOTION_FPS = 12;
  const TRANSITION_SEC = 0.45;
  const STORAGE_KEY = 'jonoobyar_reel_studio_v1';
  const FONT_STACK = '"Vazirmatn", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif';

  const ACCENTS = {
    amber: { primary: '#F4A226', secondary: '#00A896', label: 'طلایی آفتاب', pillText: '#13293D' },
    turquoise: { primary: '#00A896', secondary: '#F4A226', label: 'فیروزه‌ای خلیج', pillText: '#FAF6EE' },
    palm: { primary: '#0F5C4D', secondary: '#F4A226', label: 'سبز نخلستان', pillText: '#FAF6EE' }
  };

  const CAMERA_MOVES = ['push_in', 'tilt_pan', 'punch_in', 'pull_back'];

  // Starter Shamal paper-cut SVG slides (100% offline, full-bleed 1080x1920)
  function makeSvgDataUrl(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }

  function createStarterSlides() {
    const svg1 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0E2438"/>
            <stop offset="48%" stop-color="#15405E"/>
            <stop offset="100%" stop-color="#0A1B2A"/>
          </linearGradient>
          <linearGradient id="sun1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFD074"/>
            <stop offset="100%" stop-color="#F4A226"/>
          </linearGradient>
          <filter id="sh" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#050E17" flood-opacity="0.45"/>
          </filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky1)"/>
        <circle cx="820" cy="420" r="190" fill="url(#sun1)" opacity="0.92" filter="url(#sh)"/>
        <circle cx="820" cy="420" r="245" fill="none" stroke="#F4A226" stroke-width="5" opacity="0.26"/>
        <!-- Wind ribbons -->
        <g fill="none" stroke="#FAF6EE" stroke-linecap="round" opacity="0.28">
          <path d="M-40 520 Q 260 440 520 520 T 1120 470" stroke-width="18"/>
          <path d="M-60 610 Q 240 540 560 630 T 1140 580" stroke-width="11"/>
          <path d="M120 710 Q 380 650 680 710 T 1120 670" stroke-width="7"/>
        </g>
        <!-- Paper-cut waves -->
        <path d="M0 980 Q 190 910 380 980 T 760 980 T 1120 960 L 1120 1920 L 0 1920 Z" fill="#0F5C4D" filter="url(#sh)"/>
        <path d="M0 1090 Q 210 1010 420 1090 T 840 1090 T 1140 1060 L 1140 1920 L 0 1920 Z" fill="#00A896" filter="url(#sh)"/>
        <path d="M0 1230 Q 180 1160 390 1230 T 820 1230 T 1140 1200 L 1140 1920 L 0 1920 Z" fill="#164A66" filter="url(#sh)"/>
        <path d="M0 1380 Q 240 1310 500 1385 T 960 1365 L 1140 1390 L 1140 1920 L 0 1920 Z" fill="#13293D" filter="url(#sh)"/>
        <!-- Stylized paper compass -->
        <g transform="translate(540 760)" filter="url(#sh)">
          <circle r="138" fill="#FAF6EE" opacity="0.96"/>
          <circle r="118" fill="none" stroke="#13293D" stroke-width="4" stroke-dasharray="10 8" opacity="0.4"/>
          <polygon points="0,-98 28,0 0,18 -28,0" fill="#F4A226"/>
          <polygon points="0,98 28,0 0,-18 -28,0" fill="#13293D"/>
          <circle r="12" fill="#00A896"/>
        </g>
        <!-- Paper stars -->
        <g fill="#FAF6EE" opacity="0.55">
          <circle cx="190" cy="300" r="6"/><circle cx="330" cy="240" r="4"/><circle cx="480" cy="340" r="7"/>
          <circle cx="620" cy="230" r="5"/><circle cx="250" cy="460" r="4"/><circle cx="960" cy="270" r="6"/>
        </g>
      </svg>`;

    const svg2 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#10364D"/>
            <stop offset="55%" stop-color="#0F5C4D"/>
            <stop offset="100%" stop-color="#0B2336"/>
          </linearGradient>
          <filter id="sh2" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#06121C" flood-opacity="0.48"/>
          </filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky2)"/>
        <!-- Dramatic gust arcs -->
        <g fill="none" stroke-linecap="round" opacity="0.35">
          <path d="M-80 390 C 240 290, 620 490, 1140 310" stroke="#FAF6EE" stroke-width="26"/>
          <path d="M-80 510 C 280 410, 660 610, 1160 440" stroke="#F4A226" stroke-width="14"/>
          <path d="M-60 630 C 310 550, 680 730, 1140 580" stroke="#00A896" stroke-width="10"/>
        </g>
        <!-- Layered steep waves -->
        <path d="M0 900 L 140 820 L 290 915 L 470 790 L 650 915 L 860 800 L 1080 890 L 1080 1920 L 0 1920 Z" fill="#0B3B4C" filter="url(#sh2)"/>
        <path d="M0 1050 Q 170 920 340 1060 T 700 1030 T 1080 1060 L 1080 1920 L 0 1920 Z" fill="#00A896" filter="url(#sh2)"/>
        <path d="M0 1200 Q 160 1090 360 1220 T 760 1190 T 1080 1240 L 1080 1920 L 0 1920 Z" fill="#F4A226" opacity="0.9" filter="url(#sh2)"/>
        <path d="M0 1330 Q 200 1240 440 1345 T 880 1310 L 1080 1350 L 1080 1920 L 0 1920 Z" fill="#13293D" filter="url(#sh2)"/>
        <!-- Foam accents -->
        <g fill="none" stroke="#FAF6EE" stroke-width="10" stroke-linecap="round" opacity="0.72">
          <path d="M120 1015 Q 175 985 235 1010"/>
          <path d="M610 1020 Q 675 990 740 1015"/>
          <path d="M260 1195 Q 325 1165 390 1195"/>
        </g>
        <!-- Wind speed indicator card motif -->
        <g transform="translate(540 650)" filter="url(#sh2)">
          <rect x="-185" y="-120" width="370" height="240" rx="44" fill="#FAF6EE" opacity="0.95"/>
          <path d="M-110 -30 L 60 -30 A 26 26 0 1 0 38 -66" fill="none" stroke="#13293D" stroke-width="18" stroke-linecap="round"/>
          <path d="M-110 22 L 108 22 A 24 24 0 1 1 88 58" fill="none" stroke="#00A896" stroke-width="18" stroke-linecap="round"/>
          <path d="M-110 74 L 18 74" fill="none" stroke="#F4A226" stroke-width="18" stroke-linecap="round"/>
        </g>
      </svg>`;

    const svg3 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#19344E"/>
            <stop offset="50%" stop-color="#225268"/>
            <stop offset="100%" stop-color="#0D2234"/>
          </linearGradient>
          <filter id="sh3" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#040C14" flood-opacity="0.5"/>
          </filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky3)"/>
        <circle cx="250" cy="430" r="150" fill="#F4A226" opacity="0.88" filter="url(#sh3)"/>
        <!-- Shoreline & palm silhouette -->
        <path d="M0 1040 Q 280 940 580 1030 T 1080 990 L 1080 1920 L 0 1920 Z" fill="#00A896" filter="url(#sh3)"/>
        <path d="M0 1180 Q 320 1100 620 1190 T 1080 1140 L 1080 1920 L 0 1920 Z" fill="#0F5C4D" filter="url(#sh3)"/>
        <path d="M0 1350 Q 280 1290 610 1365 T 1080 1320 L 1080 1920 L 0 1920 Z" fill="#13293D" filter="url(#sh3)"/>
        <!-- Paper boat / Lenj silhouette -->
        <g transform="translate(550 930)" filter="url(#sh3)">
          <path d="M-210 0 L 220 0 L 155 86 L -150 86 Z" fill="#FAF6EE"/>
          <path d="M-120 0 L -120 -180 L 125 0 Z" fill="#F4A226"/>
          <path d="M-120 -180 L -120 -215 L -165 -195 Z" fill="#00A896"/>
          <rect x="-126" y="-215" width="12" height="215" fill="#13293D"/>
        </g>
        <!-- Safety shield motif -->
        <g transform="translate(830 480)" filter="url(#sh3)">
          <path d="M0 -98 L 82 -64 L 82 22 C 82 82 0 118 0 118 C 0 118 -82 82 -82 22 L -82 -64 Z" fill="#FAF6EE" opacity="0.95"/>
          <path d="M-32 4 L -8 28 L 38 -24" fill="none" stroke="#0F5C4D" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>`;

    const svg4 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#13293D"/>
            <stop offset="52%" stop-color="#0F5C4D"/>
            <stop offset="100%" stop-color="#0A1B2A"/>
          </linearGradient>
          <filter id="sh4" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#050D14" flood-opacity="0.5"/>
          </filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky4)"/>
        <!-- Decorative concentric paper rings -->
        <circle cx="540" cy="700" r="390" fill="none" stroke="#FAF6EE" stroke-width="3" opacity="0.16"/>
        <circle cx="540" cy="700" r="290" fill="none" stroke="#F4A226" stroke-width="5" opacity="0.28"/>
        <circle cx="540" cy="700" r="195" fill="#F4A226" filter="url(#sh4)"/>
        <!-- Palm leaf + wave emblem inside circle -->
        <g transform="translate(540 700)" fill="#13293D">
          <path d="M0 95 L 0 -55" stroke="#13293D" stroke-width="16" stroke-linecap="round"/>
          <path d="M0 -40 Q -65 -85 -115 -42 Q -60 -32 0 -40 Z"/>
          <path d="M0 -40 Q 65 -85 115 -42 Q 60 -32 0 -40 Z"/>
          <path d="M0 -18 Q -72 -35 -106 16 Q -55 12 0 -18 Z"/>
          <path d="M0 -18 Q 72 -35 106 16 Q 55 12 0 -18 Z"/>
          <path d="M-112 72 Q -56 42 0 72 T 112 72" fill="none" stroke="#00A896" stroke-width="18" stroke-linecap="round"/>
        </g>
        <!-- Bottom waves -->
        <path d="M0 1120 Q 250 1030 540 1120 T 1080 1090 L 1080 1920 L 0 1920 Z" fill="#00A896" filter="url(#sh4)"/>
        <path d="M0 1280 Q 280 1200 560 1290 T 1080 1255 L 1080 1920 L 0 1920 Z" fill="#13293D" filter="url(#sh4)"/>
        <g fill="#FAF6EE" opacity="0.6">
          <circle cx="200" cy="360" r="8"/><circle cx="880" cy="390" r="9"/><circle cx="820" cy="960" r="6"/><circle cx="260" cy="930" r="6"/>
        </g>
      </svg>`;

    return [
      {
        id: 'starter-1',
        badge: 'هوایار و دریایار',
        caption: 'باد شمال یعنی چی؟\nتوی خلیج فارس باهاش آشنا شو!',
        duration: 3.8,
        imgSrc: makeSvgDataUrl(svg1),
        isStarter: true
      },
      {
        id: 'starter-2',
        badge: 'نکته دریایی',
        caption: 'وقتی شمال می‌زنه،\nموج‌ها کوتاه و تند می‌شن و دید کم میشه.',
        duration: 4.2,
        imgSrc: makeSvgDataUrl(svg2),
        isStarter: true
      },
      {
        id: 'starter-3',
        badge: 'ایمنی ساحل',
        caption: 'قبل از حرکت لنج و قایق،\nوضعیت باد و موج رو چک کن.',
        duration: 4.0,
        imgSrc: makeSvgDataUrl(svg3),
        isStarter: true
      },
      {
        id: 'starter-4',
        badge: 'جنوب‌یار',
        caption: 'آپدیت لحظه‌ای هوا و دریای ۷ شهرستان\nتوی اپلیکیشن جنوب‌یار',
        duration: 3.8,
        imgSrc: makeSvgDataUrl(svg4),
        isStarter: true
      }
    ];
  }

  function makeBlankSlideSvg(index) {
    const themes = [
      ['#13293D', '#00A896', '#F4A226'],
      ['#0F5C4D', '#13293D', '#F4A226'],
      ['#173B57', '#0F5C4D', '#00A896'],
      ['#1B2F44', '#D98A1C', '#00A896']
    ];
    const [a, b, c] = themes[index % themes.length];
    return makeSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${a}"/>
            <stop offset="100%" stop-color="${b}"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#g)"/>
        <circle cx="840" cy="400" r="220" fill="${c}" opacity="0.22"/>
        <path d="M0 1160 Q 300 1040 600 1150 T 1080 1110 L 1080 1920 L 0 1920 Z" fill="#13293D" opacity="0.6"/>
        <path d="M0 1320 Q 280 1230 580 1330 T 1080 1280 L 1080 1920 L 0 1920 Z" fill="#0B1B29" opacity="0.82"/>
      </svg>
    `);
  }

  // App state
  const state = {
    slides: createStarterSlides(),
    selectedIndex: 0,
    settings: {
      motion: 'stop_motion',
      transition: 'wipe',
      accent: 'amber',
      footerTag: 'jonoobyar.ir',
      showProgress: true,
      showGrain: true,
      showBadge: true
    },
    currentTime: 0,
    isPlaying: false,
    isExporting: false,
    audio: {
      name: '',
      duration: 0,
      buffer: null
    }
  };

  // Image cache (id -> HTMLImageElement)
  const imageCache = new Map();

  // Pre-generate subtle paper grain tile
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 180;
  grainCanvas.height = 180;
  const gCtx = grainCanvas.getContext('2d');
  (function buildGrain() {
    const imgData = gCtx.createImageData(180, 180);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      d[i] = v;
      d[i + 1] = v - 6;
      d[i + 2] = v - 14;
      d[i + 3] = 24;
    }
    gCtx.putImageData(imgData, 0, 0);
  })();

  // DOM refs
  const canvas = document.getElementById('reelCanvas');
  const ctx = canvas.getContext('2d');
  const slidesListEl = document.getElementById('slidesList');
  const galleryInput = document.getElementById('galleryInput');
  const addBlankSlideBtn = document.getElementById('addBlankSlideBtn');
  const resetDemoBtn = document.getElementById('resetDemoBtn');
  const audioInput = document.getElementById('audioInput');
  const clearAudioBtn = document.getElementById('clearAudioBtn');
  const audioBadge = document.getElementById('audioBadge');
  const audioInfo = document.getElementById('audioInfo');
  const syncAudioSmartBtn = document.getElementById('syncAudioSmartBtn');
  const syncAudioEvenBtn = document.getElementById('syncAudioEvenBtn');
  const totalDurationLabel = document.getElementById('totalDurationLabel');
  const stageInfoBadge = document.getElementById('stageInfoBadge');
  const timelineScrubber = document.getElementById('timelineScrubber');
  const curTimeLabel = document.getElementById('curTimeLabel');
  const durTimeLabel = document.getElementById('durTimeLabel');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const footerTagInput = document.getElementById('footerTagInput');
  const toggleProgress = document.getElementById('toggleProgress');
  const toggleGrain = document.getElementById('toggleGrain');
  const toggleBadge = document.getElementById('toggleBadge');
  const exportVideoBtn = document.getElementById('exportVideoBtn');
  const exportProgressBox = document.getElementById('exportProgressBox');
  const exportStatusText = document.getElementById('exportStatusText');
  const exportPercentText = document.getElementById('exportPercentText');
  const exportProgressFill = document.getElementById('exportProgressFill');
  const cancelExportBtn = document.getElementById('cancelExportBtn');
  const exportResultNotice = document.getElementById('exportResultNotice');
  const exportCoverBtn = document.getElementById('exportCoverBtn');
  const exportSrtBtn = document.getElementById('exportSrtBtn');
  const quickCoverBtn = document.getElementById('quickCoverBtn');
  const quickSrtBtn = document.getElementById('quickSrtBtn');
  const saveStatusEl = document.getElementById('saveStatus');
  const toastEl = document.getElementById('toast');

  // Audio playback runtime
  let audioCtx = null;
  let previewAudioSource = null;
  let rafId = null;
  let lastTick = 0;
  let saveTimer = null;
  let exportAbortFlag = false;
  let activeRecorder = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getTotalDuration() {
    return state.slides.reduce((acc, s) => acc + Math.max(0.8, Number(s.duration) || 3), 0);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatSrtTime(sec) {
    const msTotal = Math.max(0, Math.round(sec * 1000));
    const hrs = Math.floor(msTotal / 3600000);
    const mins = Math.floor((msTotal % 3600000) / 60000);
    const secs = Math.floor((msTotal % 60000) / 1000);
    const ms = msTotal % 1000;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
  }

  function getSlideTimeline() {
    let cursor = 0;
    return state.slides.map((slide, index) => {
      const dur = Math.max(0.8, Number(slide.duration) || 3);
      const item = { slide, index, start: cursor, end: cursor + dur, duration: dur };
      cursor += dur;
      return item;
    });
  }

  function findSlideAtTime(t) {
    const timeline = getSlideTimeline();
    if (!timeline.length) return null;
    const total = timeline[timeline.length - 1].end;
    const clamped = Math.max(0, Math.min(t, total));
    for (let i = 0; i < timeline.length; i++) {
      if (clamped <= timeline[i].end || i === timeline.length - 1) {
        return {
          ...timeline[i],
          localTime: clamped - timeline[i].start,
          total,
          prev: i > 0 ? timeline[i - 1] : null
        };
      }
    }
    return null;
  }

  // Deterministic pseudo-random helper for authentic stepped stop-motion jitter
  function seededHash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function signedJitter(frameSeed, salt, amp) {
    return (seededHash(frameSeed + salt * 19.37) * 2 - 1) * amp;
  }

  function loadImage(src) {
    if (imageCache.has(src)) {
      return Promise.resolve(imageCache.get(src));
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageCache.set(src, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function preloadAllSlideImages() {
    return Promise.all(state.slides.map((s) => loadImage(s.imgSrc))).then(() => renderFrame(state.currentTime));
  }

  // Full-bleed cover crop with camera transforms
  function drawSlideBackground(targetCtx, slide, index, progress, stepFrame, isStopMotion) {
    const img = imageCache.get(slide.imgSrc);
    const moveType = CAMERA_MOVES[index % CAMERA_MOVES.length];

    let scale = 1.04;
    let panX = 0;
    let panY = 0;
    let rotDeg = 0;

    if (isStopMotion) {
      const stepProg = Math.min(1, Math.max(0, Math.round(progress * 10) / 10));
      if (moveType === 'push_in') {
        scale = 1.04 + stepProg * 0.08;
        panY = -stepProg * 14;
      } else if (moveType === 'tilt_pan') {
        scale = 1.1;
        panX = (stepProg - 0.5) * 42;
        rotDeg = (stepProg - 0.5) * 1.1;
      } else if (moveType === 'punch_in') {
        scale = stepProg < 0.18 ? 1.02 : (stepProg < 0.55 ? 1.09 : 1.14);
        panY = stepProg < 0.18 ? 6 : -12;
      } else {
        scale = 1.13 - stepProg * 0.08;
        panX = (0.5 - stepProg) * 28;
      }
      // Handcrafted paper-cut jitter (±1.5–2.5px, ±0.45–0.85°)
      panX += signedJitter(stepFrame, index * 3 + 1, 2.3);
      panY += signedJitter(stepFrame, index * 3 + 2, 2.1);
      rotDeg += signedJitter(stepFrame, index * 3 + 3, 0.72);
    } else {
      // Smooth Ken Burns
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
      if (index % 2 === 0) {
        scale = 1.02 + eased * 0.09;
        panX = (eased - 0.5) * 24;
        panY = -eased * 16;
      } else {
        scale = 1.11 - eased * 0.08;
        panX = (0.5 - eased) * 24;
        panY = eased * 12;
      }
    }

    targetCtx.save();
    targetCtx.translate(CANVAS_W / 2 + panX, CANVAS_H / 2 + panY);
    targetCtx.rotate((rotDeg * Math.PI) / 180);
    targetCtx.scale(scale, scale);

    if (img && img.naturalWidth > 0) {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const imgRatio = iw / ih;
      const canvasRatio = CANVAS_W / CANVAS_H;
      let drawW = CANVAS_W;
      let drawH = CANVAS_H;
      if (imgRatio > canvasRatio) {
        drawH = CANVAS_H;
        drawW = drawH * imgRatio;
      } else {
        drawW = CANVAS_W;
        drawH = drawW / imgRatio;
      }
      targetCtx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      const grad = targetCtx.createLinearGradient(-CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W / 2, CANVAS_H / 2);
      grad.addColorStop(0, '#13293D');
      grad.addColorStop(1, '#0F5C4D');
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(-CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W, CANVAS_H);
    }

    targetCtx.restore();
  }

  function roundRectPath(targetCtx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    targetCtx.beginPath();
    targetCtx.moveTo(x + radius, y);
    targetCtx.arcTo(x + w, y, x + w, y + h, radius);
    targetCtx.arcTo(x + w, y + h, x, y + h, radius);
    targetCtx.arcTo(x, y + h, x, y, radius);
    targetCtx.arcTo(x, y, x + w, y, radius);
    targetCtx.closePath();
  }

  function wrapRtlText(targetCtx, rawText, maxWidth) {
    const paragraphs = String(rawText || '').replace(/\r/g, '').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const candidate = `${current} ${words[i]}`;
        if (targetCtx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    }
    return lines;
  }

  function drawOverlays(targetCtx, info, stepFrame) {
    const accent = ACCENTS[state.settings.accent] || ACCENTS.amber;
    const isStopMotion = state.settings.motion === 'stop_motion';
    const progressGlobal = info.total > 0 ? Math.min(1, Math.max(0, (info.start + info.localTime) / info.total)) : 0;

    // 1. Top subtle vignette & Deep Navy bottom scrim
    const topGrad = targetCtx.createLinearGradient(0, 0, 0, 300);
    topGrad.addColorStop(0, 'rgba(9, 22, 34, 0.72)');
    topGrad.addColorStop(1, 'rgba(9, 22, 34, 0)');
    targetCtx.fillStyle = topGrad;
    targetCtx.fillRect(0, 0, CANVAS_W, 300);

    const botGrad = targetCtx.createLinearGradient(0, CANVAS_H * 0.48, 0, CANVAS_H);
    botGrad.addColorStop(0, 'rgba(19, 41, 61, 0)');
    botGrad.addColorStop(0.55, 'rgba(13, 30, 46, 0.72)');
    botGrad.addColorStop(1, 'rgba(9, 22, 34, 0.94)');
    targetCtx.fillStyle = botGrad;
    targetCtx.fillRect(0, CANVAS_H * 0.48, CANVAS_W, CANVAS_H * 0.52);

    // 2. Flickering paper grain overlay
    if (state.settings.showGrain && isStopMotion) {
      targetCtx.save();
      targetCtx.globalAlpha = 0.24;
      const ox = Math.floor(seededHash(stepFrame * 1.7) * 180);
      const oy = Math.floor(seededHash(stepFrame * 2.3) * 180);
      const pattern = targetCtx.createPattern(grainCanvas, 'repeat');
      if (pattern) {
        targetCtx.translate(-ox, -oy);
        targetCtx.fillStyle = pattern;
        targetCtx.fillRect(0, 0, CANVAS_W + 180, CANVAS_H + 180);
      }
      targetCtx.restore();
    }

    // 3. Thin animated progress bar at top
    if (state.settings.showProgress) {
      const barX = 64;
      const barY = 74;
      const barW = CANVAS_W - 128;
      const barH = 12;

      targetCtx.save();
      roundRectPath(targetCtx, barX, barY, barW, barH, 999);
      targetCtx.fillStyle = 'rgba(250, 246, 238, 0.24)';
      targetCtx.fill();

      const fillW = Math.max(barH, barW * progressGlobal);
      const pGrad = targetCtx.createLinearGradient(barX, barY, barX + barW, barY);
      pGrad.addColorStop(0, accent.secondary);
      pGrad.addColorStop(1, accent.primary);
      roundRectPath(targetCtx, barX, barY, fillW, barH, 999);
      targetCtx.fillStyle = pGrad;
      targetCtx.fill();

      // Segment tick dividers
      const timeline = getSlideTimeline();
      targetCtx.fillStyle = 'rgba(19, 41, 61, 0.72)';
      for (let i = 0; i < timeline.length - 1; i++) {
        const tx = barX + (timeline[i].end / info.total) * barW;
        targetCtx.fillRect(tx - 2, barY - 2, 4, barH + 4);
      }
      targetCtx.restore();
    }

    // 4. Minimal top topic pill
    const badgeText = (info.slide.badge || '').trim();
    if (state.settings.showBadge && badgeText) {
      targetCtx.save();
      targetCtx.direction = 'rtl';
      targetCtx.font = `700 34px ${FONT_STACK}`;
      const metrics = targetCtx.measureText(badgeText);
      const pillW = Math.min(CANVAS_W - 120, metrics.width + 104);
      const pillH = 74;
      const pillX = CANVAS_W - 64 - pillW;
      const pillY = 126;

      if (isStopMotion) {
        targetCtx.translate(
          pillX + pillW / 2 + signedJitter(stepFrame, 41, 1.4),
          pillY + pillH / 2 + signedJitter(stepFrame, 42, 1.2)
        );
        targetCtx.rotate((signedJitter(stepFrame, 43, 0.45) * Math.PI) / 180);
        targetCtx.translate(-(pillX + pillW / 2), -(pillY + pillH / 2));
      }

      targetCtx.shadowColor = 'rgba(0, 0, 0, 0.35)';
      targetCtx.shadowBlur = 22;
      targetCtx.shadowOffsetY = 8;
      roundRectPath(targetCtx, pillX, pillY, pillW, pillH, 999);
      targetCtx.fillStyle = 'rgba(19, 41, 61, 0.86)';
      targetCtx.fill();

      targetCtx.shadowColor = 'transparent';
      targetCtx.lineWidth = 3.5;
      targetCtx.strokeStyle = accent.primary;
      targetCtx.stroke();

      // Accent dot on right side (RTL)
      targetCtx.beginPath();
      targetCtx.arc(pillX + pillW - 34, pillY + pillH / 2, 10, 0, Math.PI * 2);
      targetCtx.fillStyle = accent.primary;
      targetCtx.fill();

      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.textAlign = 'right';
      targetCtx.textBaseline = 'middle';
      targetCtx.fillText(badgeText, pillX + pillW - 60, pillY + pillH / 2 + 2);
      targetCtx.restore();
    }

    // 5. Translucent Subtitle Pill with pop-in entrance
    const caption = (info.slide.caption || '').trim();
    if (caption) {
      targetCtx.save();
      targetCtx.direction = 'rtl';
      targetCtx.font = `800 54px ${FONT_STACK}`;
      const maxTextW = CANVAS_W - 210;
      const lines = wrapRtlText(targetCtx, caption, maxTextW);
      const lineHeight = 84;
      const textBlockH = lines.length * lineHeight;
      const boxW = CANVAS_W - 120;
      const boxH = textBlockH + 86;
      const boxX = 60;
      const boxY = CANVAS_H - 220 - boxH;

      // Pop-in entrance during first 0.28s of slide
      const enterT = Math.min(1, info.localTime / 0.28);
      const popScale = 0.92 + 0.08 * (1 - Math.pow(1 - enterT, 3));
      const popAlpha = Math.min(1, enterT * 1.4);

      targetCtx.globalAlpha = popAlpha;
      targetCtx.translate(boxX + boxW / 2, boxY + boxH / 2);
      targetCtx.scale(popScale, popScale);
      if (isStopMotion) {
        targetCtx.translate(
          signedJitter(stepFrame, 61, 1.5),
          signedJitter(stepFrame, 62, 1.4)
        );
        targetCtx.rotate((signedJitter(stepFrame, 63, 0.32) * Math.PI) / 180);
      }
      targetCtx.translate(-(boxX + boxW / 2), -(boxY + boxH / 2));

      // Drop shadow pill
      targetCtx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      targetCtx.shadowBlur = 34;
      targetCtx.shadowOffsetY = 14;
      roundRectPath(targetCtx, boxX, boxY, boxW, boxH, 36);
      targetCtx.fillStyle = 'rgba(13, 29, 44, 0.84)';
      targetCtx.fill();

      // Subtle border & amber/turquoise side bar
      targetCtx.shadowColor = 'transparent';
      targetCtx.lineWidth = 4;
      targetCtx.strokeStyle = 'rgba(250, 246, 238, 0.22)';
      targetCtx.stroke();

      roundRectPath(targetCtx, boxX + boxW - 22, boxY + 28, 12, boxH - 56, 6);
      targetCtx.fillStyle = accent.primary;
      targetCtx.fill();

      // Text
      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.textAlign = 'center';
      targetCtx.textBaseline = 'middle';
      const startY = boxY + 43 + lineHeight / 2;
      lines.forEach((line, i) => {
        targetCtx.fillText(line, boxX + boxW / 2 - 8, startY + i * lineHeight);
      });

      targetCtx.restore();
    }

    // 6. Crisp jonoobyar.ir Latin footer tag
    const footerTag = (state.settings.footerTag || 'jonoobyar.ir').trim();
    if (footerTag) {
      targetCtx.save();
      targetCtx.direction = 'ltr';
      targetCtx.font = `700 32px "Segoe UI", ${FONT_STACK}`;
      const fm = targetCtx.measureText(footerTag);
      const fw = fm.width + 64;
      const fh = 58;
      const fx = (CANVAS_W - fw) / 2;
      const fy = CANVAS_H - 138;

      roundRectPath(targetCtx, fx, fy, fw, fh, 999);
      targetCtx.fillStyle = 'rgba(11, 27, 41, 0.82)';
      targetCtx.fill();
      targetCtx.lineWidth = 2.5;
      targetCtx.strokeStyle = accent.secondary;
      targetCtx.stroke();

      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.textAlign = 'center';
      targetCtx.textBaseline = 'middle';
      targetCtx.fillText(footerTag, CANVAS_W / 2, fy + fh / 2 + 1);
      targetCtx.restore();
    }
  }

  function renderFrame(t) {
    const info = findSlideAtTime(t);
    if (!info) return;

    const isStopMotion = state.settings.motion === 'stop_motion';
    const stepFrame = Math.floor(t * STOP_MOTION_FPS);
    const localProgress = Math.min(1, Math.max(0, info.localTime / info.duration));

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Transition rendering between previous slide and current slide
    const tr = state.settings.transition;
    const inTransition = info.prev && info.localTime < TRANSITION_SEC && tr !== 'none';

    if (inTransition) {
      const tp = Math.min(1, Math.max(0, info.localTime / TRANSITION_SEC));
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * tp);

      if (tr === 'crossfade') {
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, stepFrame, isStopMotion);
        ctx.save();
        ctx.globalAlpha = eased;
        drawSlideBackground(ctx, info.slide, info.index, localProgress, stepFrame, isStopMotion);
        ctx.restore();
      } else if (tr === 'slide') {
        ctx.save();
        ctx.translate(eased * CANVAS_W, 0);
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, stepFrame, isStopMotion);
        ctx.restore();

        ctx.save();
        ctx.translate(-(1 - eased) * CANVAS_W, 0);
        drawSlideBackground(ctx, info.slide, info.index, localProgress, stepFrame, isStopMotion);
        ctx.restore();
      } else {
        // Paper-cut wipe seam with cream highlight + soft shadow
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, stepFrame, isStopMotion);
        const edgeX = eased * (CANVAS_W + 180) - 90;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(edgeX + 90, 0);
        ctx.lineTo(edgeX - 90, CANVAS_H);
        ctx.lineTo(0, CANVAS_H);
        ctx.closePath();
        ctx.clip();
        drawSlideBackground(ctx, info.slide, info.index, localProgress, stepFrame, isStopMotion);
        ctx.restore();

        // Paper seam edge
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 24;
        ctx.strokeStyle = '#FAF6EE';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(edgeX + 90, 0);
        ctx.lineTo(edgeX - 90, CANVAS_H);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      drawSlideBackground(ctx, info.slide, info.index, localProgress, stepFrame, isStopMotion);
    }

    drawOverlays(ctx, info, stepFrame);
    updateTimeUI(info);
  }

  function updateTimeUI(info) {
    if (!info) return;
    timelineScrubber.max = info.total.toFixed(2);
    timelineScrubber.value = Math.min(info.total, Math.max(0, state.currentTime)).toFixed(2);
    curTimeLabel.textContent = formatMMSS(state.currentTime);
    durTimeLabel.textContent = formatMMSS(info.total);
    totalDurationLabel.textContent = `${info.total.toFixed(1)} ثانیه`;
    stageInfoBadge.textContent = `1080×1920 • ${state.settings.motion === 'stop_motion' ? '12fps' : '30fps'}`;
  }

  // Playback loop
  function stopPreviewAudio() {
    if (previewAudioSource) {
      try {
        previewAudioSource.stop();
      } catch (_) {}
      previewAudioSource.disconnect();
      previewAudioSource = null;
    }
  }

  function startPreviewAudio(offsetSec) {
    stopPreviewAudio();
    if (!state.audio.buffer) return;
    const ac = ensureAudioCtx();
    if (!ac) return;
    const src = ac.createBufferSource();
    src.buffer = state.audio.buffer;
    src.connect(ac.destination);
    const safeOffset = Math.max(0, Math.min(offsetSec, state.audio.buffer.duration - 0.01));
    src.start(0, safeOffset);
    previewAudioSource = src;
  }

  function togglePlay() {
    if (state.isExporting) return;
    if (state.isPlaying) {
      pausePlayback();
    } else {
      const total = getTotalDuration();
      if (state.currentTime >= total - 0.05) {
        state.currentTime = 0;
      }
      state.isPlaying = true;
      playPauseBtn.textContent = 'توقف';
      lastTick = performance.now();
      startPreviewAudio(state.currentTime);
      rafId = requestAnimationFrame(tick);
    }
  }

  function pausePlayback() {
    state.isPlaying = false;
    playPauseBtn.textContent = 'پخش پیش‌نمایش';
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    stopPreviewAudio();
  }

  function tick(now) {
    if (!state.isPlaying) return;
    const dt = (now - lastTick) / 1000;
    lastTick = now;
    const total = getTotalDuration();
    state.currentTime += dt;
    if (state.currentTime >= total) {
      state.currentTime = total;
      renderFrame(state.currentTime);
      pausePlayback();
      return;
    }
    renderFrame(state.currentTime);
    rafId = requestAnimationFrame(tick);
  }

  // Persistence
  function scheduleSave() {
    saveStatusEl.textContent = 'در حال ذخیره...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        const payload = {
          settings: state.settings,
          slides: state.slides.map((s) => ({
            id: s.id,
            badge: s.badge,
            caption: s.caption,
            duration: s.duration,
            imgSrc: s.isStarter ? s.imgSrc : (s.imgSrc.length < 300000 ? s.imgSrc : null),
            isStarter: !!s.isStarter
          }))
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        saveStatusEl.textContent = 'ذخیره شد';
      } catch (_) {
        saveStatusEl.textContent = 'متن‌ها ذخیره شدند';
      }
    }, 350);
  }

  function loadSavedDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.settings) {
        state.settings = { ...state.settings, ...parsed.settings };
      }
      if (Array.isArray(parsed.slides) && parsed.slides.length > 0) {
        const starters = createStarterSlides();
        state.slides = parsed.slides.map((s, i) => ({
          id: s.id || `slide-${Date.now()}-${i}`,
          badge: typeof s.badge === 'string' ? s.badge : 'جنوب‌یار',
          caption: typeof s.caption === 'string' ? s.caption : '',
          duration: Math.max(0.8, Number(s.duration) || 3.5),
          imgSrc: s.imgSrc || (starters[i % starters.length] ? starters[i % starters.length].imgSrc : makeBlankSlideSvg(i)),
          isStarter: !!s.isStarter
        }));
      }
    } catch (_) {}
  }

  // UI Sync
  function applySettingsToUI() {
    document.querySelectorAll('#motionGroup .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === state.settings.motion);
    });
    document.querySelectorAll('#transitionGroup .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === state.settings.transition);
    });
    document.querySelectorAll('#accentGroup .swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === state.settings.accent);
    });
    footerTagInput.value = state.settings.footerTag || 'jonoobyar.ir';
    toggleProgress.checked = !!state.settings.showProgress;
    toggleGrain.checked = !!state.settings.showGrain;
    toggleBadge.checked = !!state.settings.showBadge;
  }

  function jumpToSlide(idx) {
    const timeline = getSlideTimeline();
    if (!timeline[idx]) return;
    state.selectedIndex = idx;
    state.currentTime = timeline[idx].start + 0.3;
    renderSlidesList();
    renderFrame(state.currentTime);
    if (state.isPlaying) {
      startPreviewAudio(state.currentTime);
    }
  }

  function renderSlidesList() {
    slidesListEl.innerHTML = '';
    state.slides.forEach((slide, idx) => {
      const card = document.createElement('div');
      card.className = 'slide-card' + (idx === state.selectedIndex ? ' active' : '');

      const head = document.createElement('div');
      head.className = 'slide-head';

      const thumb = document.createElement('img');
      thumb.className = 'slide-thumb';
      thumb.src = slide.imgSrc;
      thumb.alt = `اسلاید ${idx + 1}`;
      thumb.addEventListener('click', () => jumpToSlide(idx));

      const meta = document.createElement('div');
      meta.className = 'slide-meta';

      const idxRow = document.createElement('div');
      idxRow.className = 'slide-index';
      idxRow.innerHTML = `<span>اسلاید ${idx + 1}</span><span class="slide-dur-chip">${Number(slide.duration).toFixed(1)}s</span>`;

      const controls = document.createElement('div');
      controls.className = 'slide-controls';

      const btnUp = document.createElement('button');
      btnUp.className = 'btn btn-sm';
      btnUp.type = 'button';
      btnUp.textContent = '↑';
      btnUp.disabled = idx === 0;
      btnUp.title = 'انتقال به بالا';
      btnUp.addEventListener('click', () => {
        const tmp = state.slides[idx - 1];
        state.slides[idx - 1] = state.slides[idx];
        state.slides[idx] = tmp;
        state.selectedIndex = idx - 1;
        scheduleSave();
        renderSlidesList();
        renderFrame(state.currentTime);
      });

      const btnDown = document.createElement('button');
      btnDown.className = 'btn btn-sm';
      btnDown.type = 'button';
      btnDown.textContent = '↓';
      btnDown.disabled = idx === state.slides.length - 1;
      btnDown.title = 'انتقال به پایین';
      btnDown.addEventListener('click', () => {
        const tmp = state.slides[idx + 1];
        state.slides[idx + 1] = state.slides[idx];
        state.slides[idx] = tmp;
        state.selectedIndex = idx + 1;
        scheduleSave();
        renderSlidesList();
        renderFrame(state.currentTime);
      });

      const btnDup = document.createElement('button');
      btnDup.className = 'btn btn-sm';
      btnDup.type = 'button';
      btnDup.textContent = 'کپی';
      btnDup.addEventListener('click', () => {
        const clone = { ...slide, id: `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
        state.slides.splice(idx + 1, 0, clone);
        state.selectedIndex = idx + 1;
        scheduleSave();
        preloadAllSlideImages();
        renderSlidesList();
      });

      const btnDel = document.createElement('button');
      btnDel.className = 'btn btn-danger btn-sm';
      btnDel.type = 'button';
      btnDel.textContent = 'حذف';
      btnDel.disabled = state.slides.length <= 1;
      btnDel.addEventListener('click', () => {
        if (state.slides.length <= 1) return;
        state.slides.splice(idx, 1);
        state.selectedIndex = Math.max(0, Math.min(state.selectedIndex, state.slides.length - 1));
        state.currentTime = Math.min(state.currentTime, getTotalDuration());
        scheduleSave();
        renderSlidesList();
        renderFrame(state.currentTime);
      });

      controls.append(btnUp, btnDown, btnDup, btnDel);
      meta.append(idxRow, controls);
      head.append(thumb, meta);

      const row = document.createElement('div');
      row.className = 'row-2';

      const badgeField = document.createElement('div');
      badgeField.className = 'field';
      const badgeLabel = document.createElement('label');
      badgeLabel.className = 'field-label';
      badgeLabel.textContent = 'برچسب موضوع';
      const badgeInput = document.createElement('input');
      badgeInput.className = 'input';
      badgeInput.type = 'text';
      badgeInput.value = slide.badge;
      badgeInput.placeholder = 'مثلاً هوایار';
      badgeInput.addEventListener('input', () => {
        slide.badge = badgeInput.value;
        scheduleSave();
        renderFrame(state.currentTime);
      });
      badgeField.append(badgeLabel, badgeInput);

      const durField = document.createElement('div');
      durField.className = 'field';
      const durLabel = document.createElement('label');
      durLabel.className = 'field-label';
      durLabel.textContent = 'مدت (ثانیه)';
      const durInput = document.createElement('input');
      durInput.className = 'input';
      durInput.type = 'number';
      durInput.step = '0.1';
      durInput.min = '0.8';
      durInput.max = '60';
      durInput.dir = 'ltr';
      durInput.value = String(slide.duration);
      durInput.addEventListener('input', () => {
        const val = parseFloat(durInput.value);
        if (!Number.isNaN(val) && val >= 0.8) {
          slide.duration = Math.min(60, Math.round(val * 10) / 10);
          idxRow.querySelector('.slide-dur-chip').textContent = `${slide.duration.toFixed(1)}s`;
          scheduleSave();
          renderFrame(state.currentTime);
        }
      });
      durField.append(durLabel, durInput);

      row.append(badgeField, durField);

      const capField = document.createElement('div');
      capField.className = 'field';
      const capLabel = document.createElement('label');
      capLabel.className = 'field-label';
      capLabel.textContent = 'متن زیرنویس';
      const capInput = document.createElement('textarea');
      capInput.className = 'textarea';
      capInput.value = slide.caption;
      capInput.placeholder = 'متن کوتاه و خوانای این اسلاید...';
      capInput.addEventListener('input', () => {
        slide.caption = capInput.value;
        scheduleSave();
        jumpToSlideQuiet(idx);
      });
      capField.append(capLabel, capInput);

      card.append(head, row, capField);
      slidesListEl.appendChild(card);
    });
  }

  function jumpToSlideQuiet(idx) {
    const timeline = getSlideTimeline();
    if (!timeline[idx]) return;
    if (state.selectedIndex !== idx) {
      state.selectedIndex = idx;
      state.currentTime = timeline[idx].start + 0.35;
    }
    renderFrame(state.currentTime);
  }

  // Audio loading & auto-sync
  function syncDurationsToAudio(mode) {
    const targetDur = state.audio.duration > 0 ? state.audio.duration : getTotalDuration();
    if (!state.slides.length) return;

    if (mode === 'even') {
      const each = Math.max(0.8, Math.round((targetDur / state.slides.length) * 10) / 10);
      state.slides.forEach((s) => { s.duration = each; });
    } else {
      const weights = state.slides.map((s) => Math.max(12, (s.caption || '').trim().length));
      const sumW = weights.reduce((a, b) => a + b, 0);
      state.slides.forEach((s, i) => {
        s.duration = Math.max(1.2, Math.round(((weights[i] / sumW) * targetDur) * 10) / 10);
      });
    }
    scheduleSave();
    renderSlidesList();
    renderFrame(state.currentTime);
    showToast(`زمان‌بندی با ${targetDur.toFixed(1)} ثانیه هماهنگ شد`);
  }

  audioInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const arrayBuf = await file.arrayBuffer();
      const ac = ensureAudioCtx();
      const decoded = await ac.decodeAudioData(arrayBuf.slice(0));
      state.audio = {
        name: file.name,
        duration: decoded.duration,
        buffer: decoded
      };
      audioBadge.textContent = formatMMSS(decoded.duration);
      audioInfo.innerHTML = `فایل: <strong>${file.name}</strong><br>مدت واقعی: <strong>${decoded.duration.toFixed(2)} ثانیه</strong> (${decoded.sampleRate} Hz)`;
      clearAudioBtn.disabled = false;
      syncDurationsToAudio('smart');
    } catch (err) {
      showToast('خواندن فایل صوتی انجام نشد');
    }
    audioInput.value = '';
  });

  clearAudioBtn.addEventListener('click', () => {
    stopPreviewAudio();
    state.audio = { name: '', duration: 0, buffer: null };
    audioBadge.textContent = 'بدون صدا';
    audioInfo.textContent = 'فایل صوتی حذف شد. زمان‌بندی اسلایدها از مقدار دستی خوانده می‌شود.';
    clearAudioBtn.disabled = true;
    showToast('صدا حذف شد');
  });

  syncAudioSmartBtn.addEventListener('click', () => syncDurationsToAudio('smart'));
  syncAudioEvenBtn.addEventListener('click', () => syncDurationsToAudio('even'));

  // Gallery multi-image picker
  galleryInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    for (const file of files) {
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
      if (dataUrl) {
        state.slides.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          badge: 'جنوب‌یار',
          caption: 'متن زیرنویس این اسلاید را بنویسید',
          duration: 3.5,
          imgSrc: dataUrl,
          isStarter: false
        });
      }
    }
    state.selectedIndex = state.slides.length - 1;
    await preloadAllSlideImages();
    renderSlidesList();
    jumpToSlide(state.selectedIndex);
    scheduleSave();
    showToast(`${files.length} تصویر به ریل اضافه شد`);
    galleryInput.value = '';
  });

  addBlankSlideBtn.addEventListener('click', async () => {
    const idx = state.slides.length;
    state.slides.push({
      id: `blank-${Date.now()}`,
      badge: 'نکته تازه',
      caption: 'تیتر یا پیام کلیدی جدید',
      duration: 3.5,
      imgSrc: makeBlankSlideSvg(idx),
      isStarter: true
    });
    state.selectedIndex = state.slides.length - 1;
    await preloadAllSlideImages();
    renderSlidesList();
    jumpToSlide(state.selectedIndex);
    scheduleSave();
  });

  resetDemoBtn.addEventListener('click', async () => {
    pausePlayback();
    state.slides = createStarterSlides();
    state.selectedIndex = 0;
    state.currentTime = 0;
    await preloadAllSlideImages();
    renderSlidesList();
    renderFrame(0);
    scheduleSave();
    showToast('۴ اسلاید نمونه باد شمال بازگردانی شد');
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });

  // Motion / Transition / Accent controls
  document.querySelectorAll('#motionGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.motion = btn.dataset.value;
      applySettingsToUI();
      scheduleSave();
      renderFrame(state.currentTime);
    });
  });

  document.querySelectorAll('#transitionGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.transition = btn.dataset.value;
      applySettingsToUI();
      scheduleSave();
      renderFrame(state.currentTime);
    });
  });

  document.querySelectorAll('#accentGroup .swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.accent = btn.dataset.value;
      applySettingsToUI();
      scheduleSave();
      renderFrame(state.currentTime);
    });
  });

  footerTagInput.addEventListener('input', () => {
    state.settings.footerTag = footerTagInput.value;
    scheduleSave();
    renderFrame(state.currentTime);
  });

  toggleProgress.addEventListener('change', () => {
    state.settings.showProgress = toggleProgress.checked;
    scheduleSave();
    renderFrame(state.currentTime);
  });

  toggleGrain.addEventListener('change', () => {
    state.settings.showGrain = toggleGrain.checked;
    scheduleSave();
    renderFrame(state.currentTime);
  });

  toggleBadge.addEventListener('change', () => {
    state.settings.showBadge = toggleBadge.checked;
    scheduleSave();
    renderFrame(state.currentTime);
  });

  // Transport controls
  playPauseBtn.addEventListener('click', togglePlay);
  prevSlideBtn.addEventListener('click', () => {
    const prev = Math.max(0, state.selectedIndex - 1);
    jumpToSlide(prev);
  });
  nextSlideBtn.addEventListener('click', () => {
    const next = Math.min(state.slides.length - 1, state.selectedIndex + 1);
    jumpToSlide(next);
  });

  timelineScrubber.addEventListener('input', () => {
    state.currentTime = parseFloat(timelineScrubber.value) || 0;
    const info = findSlideAtTime(state.currentTime);
    if (info) state.selectedIndex = info.index;
    renderFrame(state.currentTime);
    if (state.isPlaying) startPreviewAudio(state.currentTime);
  });

  // Downloads
  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function exportCoverPng() {
    renderFrame(state.currentTime);
    canvas.toBlob((blob) => {
      if (!blob) {
        showToast('خطا در ساخت کاور PNG');
        return;
      }
      triggerDownload(blob, 'jonoobyar-cover-1080x1920.png');
      showToast('کاور ۱۰۸۰×۱۹۲۰ ذخیره شد');
    }, 'image/png');
  }

  function exportSrt() {
    const timeline = getSlideTimeline();
    const blocks = timeline.map((item, idx) => {
      const text = (item.slide.caption || item.slide.badge || '').trim() || `اسلاید ${idx + 1}`;
      return `${idx + 1}\n${formatSrtTime(item.start)} --> ${formatSrtTime(item.end)}\n${text}`;
    });
    const blob = new Blob(['\uFEFF' + blocks.join('\n\n') + '\n'], { type: 'application/x-subrip;charset=utf-8' });
    triggerDownload(blob, 'jonoobyar-subtitles.srt');
    showToast('فایل زیرنویس SRT دانلود شد');
  }

  function pickBestRecorderMime() {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm'
    ];
    for (const mime of candidates) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    }
    return '';
  }

  async function exportVideo() {
    if (state.isExporting) return;
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      showToast('مرورگر شما از ضبط ویدیو پشتیبانی نمی‌کند');
      return;
    }

    pausePlayback();
    const mime = pickBestRecorderMime();
    const ext = mime && mime.startsWith('video/mp4') ? 'mp4' : 'webm';
    const total = getTotalDuration();

    state.isExporting = true;
    exportAbortFlag = false;
    exportVideoBtn.disabled = true;
    exportProgressBox.classList.add('active');
    exportStatusText.textContent = `در حال ضبط ریل (${ext.toUpperCase()})...`;
    exportPercentText.textContent = '0%';
    exportProgressFill.style.width = '0%';

    const stream = canvas.captureStream(EXPORT_FPS);
    let exportAudioSrc = null;

    if (state.audio.buffer) {
      const ac = ensureAudioCtx();
      if (ac) {
        const dest = ac.createMediaStreamDestination();
        exportAudioSrc = ac.createBufferSource();
        exportAudioSrc.buffer = state.audio.buffer;
        exportAudioSrc.connect(dest);
        dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
      }
    }

    const options = { videoBitsPerSecond: 4800000 };
    if (mime) options.mimeType = mime;

    let recorder;
    try {
      recorder = new MediaRecorder(stream, options);
    } catch (_) {
      recorder = new MediaRecorder(stream);
    }
    activeRecorder = recorder;

    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => resolve();
    });

    renderFrame(0);
    recorder.start(200);
    if (exportAudioSrc) exportAudioSrc.start(0, 0);

    const startWall = performance.now();
    await new Promise((resolve) => {
      function step(now) {
        if (exportAbortFlag) {
          resolve();
          return;
        }
        const elapsed = (now - startWall) / 1000;
        const clamped = Math.min(total, elapsed);
        state.currentTime = clamped;
        renderFrame(clamped);

        const pct = Math.min(100, Math.round((clamped / total) * 100));
        exportPercentText.textContent = `${pct}%`;
        exportProgressFill.style.width = `${pct}%`;

        if (elapsed >= total) {
          resolve();
        } else {
          setTimeout(() => requestAnimationFrame(step), 1000 / EXPORT_FPS);
        }
      }
      requestAnimationFrame(step);
    });

    if (exportAudioSrc) {
      try { exportAudioSrc.stop(); } catch (_) {}
      exportAudioSrc.disconnect();
    }
    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    await donePromise;

    state.isExporting = false;
    activeRecorder = null;
    exportVideoBtn.disabled = false;
    exportProgressBox.classList.remove('active');

    if (exportAbortFlag) {
      exportResultNotice.textContent = 'وضعیت خروجی: ضبط توسط کاربر لغو شد.';
      showToast('ضبط لغو شد');
      return;
    }

    const finalMime = recorder.mimeType || mime || `video/${ext}`;
    const finalExt = finalMime.includes('mp4') ? 'mp4' : 'webm';
    const blob = new Blob(chunks, { type: finalMime });
    const sizeMB = (blob.size / (1024 * 1024)).toFixed(2);
    const filename = `jonoobyar-reel-${Date.now()}.${finalExt}`;
    triggerDownload(blob, filename);

    exportResultNotice.innerHTML = `خروجی آماده شد: <strong>${filename}</strong> (${sizeMB} MB)<br>فرمت نهایی: <code>${finalMime}</code>`;
    showToast(`ویدیوی ${finalExt.toUpperCase()} آماده شد!`);
  }

  cancelExportBtn.addEventListener('click', () => {
    exportAbortFlag = true;
    if (activeRecorder && activeRecorder.state !== 'inactive') {
      try { activeRecorder.stop(); } catch (_) {}
    }
  });

  exportVideoBtn.addEventListener('click', exportVideo);
  exportCoverBtn.addEventListener('click', exportCoverPng);
  exportSrtBtn.addEventListener('click', exportSrt);
  quickCoverBtn.addEventListener('click', exportCoverPng);
  quickSrtBtn.addEventListener('click', exportSrt);

  // Android Capacitor back-button friendliness
  if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
    let lastBack = 0;
    window.Capacitor.Plugins.App.addListener('backButton', () => {
      if (state.isPlaying) {
        pausePlayback();
        return;
      }
      const now = Date.now();
      if (now - lastBack < 2000) {
        window.Capacitor.Plugins.App.exitApp();
      } else {
        lastBack = now;
        showToast('برای خروج دوباره دکمه بازگشت را بزنید');
      }
    });
  }

  // Boot
  loadSavedDraft();
  applySettingsToUI();
  renderSlidesList();
  preloadAllSlideImages();
})();
