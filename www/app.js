(() => {
  'use strict';

  const CANVAS_W = 1080;
  const CANVAS_H = 1920;
  const EXPORT_FPS = 30;
  const TRANSITION_SEC = 0.5;
  const STORAGE_KEY = 'jonoobyar_reel_studio_v2';
  const FONT_STACK = '"Vazirmatn", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif';

  const ACCENTS = {
    amber: { primary: '#F4A226', secondary: '#00A896', label: 'طلایی آفتاب', pillText: '#13293D' },
    turquoise: { primary: '#00A896', secondary: '#F4A226', label: 'فیروزه‌ای خلیج', pillText: '#FAF6EE' },
    palm: { primary: '#0F5C4D', secondary: '#F4A226', label: 'سبز نخلستان', pillText: '#FAF6EE' }
  };

  const CAMERA_PRESETS = [
    { id: 'smooth_zoom_in', label: 'زوم نرم به داخل' },
    { id: 'smooth_zoom_out', label: 'زوم نرم به خارج' },
    { id: 'pan_left', label: 'حرکت نرم به چپ' },
    { id: 'pan_right', label: 'حرکت نرم به راست' },
    { id: 'diagonal_drift', label: 'حرکت مورب سینمایی' },
    { id: 'split_card', label: 'کارت کج روی بک‌گراند محو' },
    { id: 'polaroid_drop', label: 'قاب پولاروید ورودی' },
    { id: 'ken_burns', label: 'کن‌برنز کلاسیک' }
  ];

  const TEXT_STYLES = [
    { id: 'pop_badge', label: 'تگ جهشی' },
    { id: 'word_by_word', label: 'کلمه‌به‌کلمه' },
    { id: 'slide_mask', label: 'ماسک خطی طلایی' },
    { id: 'typewriter', label: 'تایپ‌رایتر فارسی' }
  ];

  const STICKER_TYPES = [
    { id: 'arrow', label: 'پیکان', icon: '➜' },
    { id: 'star', label: 'ستاره', icon: '✦' },
    { id: 'wave', label: 'موج', icon: '≈' },
    { id: 'wind', label: 'باد شمال', icon: '〰' },
    { id: 'pin', label: 'لوکیشن', icon: '⌖' },
    { id: 'alert', label: 'هشدار', icon: '!' },
    { id: 'sun', label: 'خورشید', icon: '☀' },
    { id: 'ring', label: 'حلقه چرخان', icon: '◎' },
    { id: 'ribbon', label: 'نوار تیتر', icon: '▬' },
    { id: 'seal', label: 'مهر جنوب‌یار', icon: '✪' }
  ];

  const MOTION_PRESETS = [
    { id: 'spin_in', label: 'پرواز و چرخش' },
    { id: 'orbit', label: 'مدار چرخان نرم' },
    { id: 'bounce_pop', label: 'جهش فنری' },
    { id: 'slide_rtl', label: 'ورود سریع از راست' },
    { id: 'slide_ltr', label: 'ورود سریع از چپ' },
    { id: 'pulse_glow', label: 'تپش نورانی' },
    { id: 'float', label: 'شناوری موجی' },
    { id: 'stamp', label: 'کوبش مهر' }
  ];

  const POSITION_PRESETS = [
    { id: 'center', label: 'مرکز', x: 50, y: 40 },
    { id: 'top_right', label: 'بالا راست', x: 78, y: 24 },
    { id: 'top_left', label: 'بالا چپ', x: 22, y: 24 },
    { id: 'mid_right', label: 'میانه راست', x: 80, y: 44 },
    { id: 'mid_left', label: 'میانه چپ', x: 20, y: 44 },
    { id: 'above_cap', label: 'بالای زیرنویس', x: 50, y: 58 }
  ];

  function makeSvgDataUrl(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }

  function createStarterSlides() {
    const svg1 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0B2033"/>
            <stop offset="52%" stop-color="#154463"/>
            <stop offset="100%" stop-color="#091826"/>
          </linearGradient>
          <linearGradient id="sun1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE094"/>
            <stop offset="100%" stop-color="#F4A226"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky1)"/>
        <circle cx="800" cy="410" r="170" fill="url(#sun1)" opacity="0.22"/>
        <path d="M0 1060 Q 210 980 420 1060 T 860 1040 T 1120 1020 L 1120 1920 L 0 1920 Z" fill="#0F5C4D"/>
        <path d="M0 1190 Q 220 1110 440 1190 T 880 1170 T 1140 1150 L 1140 1920 L 0 1920 Z" fill="#00A896" opacity="0.88"/>
        <path d="M0 1360 Q 240 1280 500 1360 T 1140 1340 L 1140 1920 L 0 1920 Z" fill="#13293D"/>
      </svg>`;

    const svg2 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0F354B"/>
            <stop offset="55%" stop-color="#0E5549"/>
            <stop offset="100%" stop-color="#0A1E2E"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky2)"/>
        <path d="M0 980 L 180 890 L 360 990 L 540 870 L 720 985 L 920 880 L 1080 960 L 1080 1920 L 0 1920 Z" fill="#0B3B4C"/>
        <path d="M0 1140 Q 200 1040 420 1150 T 840 1120 T 1080 1160 L 1080 1920 L 0 1920 Z" fill="#00A896"/>
        <path d="M0 1310 Q 220 1220 460 1320 T 1080 1290 L 1080 1920 L 0 1920 Z" fill="#13293D"/>
      </svg>`;

    const svg3 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#15324B"/>
            <stop offset="52%" stop-color="#20546A"/>
            <stop offset="100%" stop-color="#0B1F30"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky3)"/>
        <circle cx="240" cy="400" r="145" fill="#F4A226" opacity="0.22"/>
        <path d="M0 1080 Q 280 990 580 1080 T 1080 1040 L 1080 1920 L 0 1920 Z" fill="#00A896"/>
        <path d="M0 1230 Q 320 1150 620 1240 T 1080 1190 L 1080 1920 L 0 1920 Z" fill="#0F5C4D"/>
        <path d="M0 1380 Q 280 1310 610 1380 T 1080 1340 L 1080 1920 L 0 1920 Z" fill="#13293D"/>
        <g transform="translate(540 970)">
          <path d="M-210 0 L 220 0 L 155 86 L -150 86 Z" fill="#FAF6EE" opacity="0.94"/>
          <path d="M-120 0 L -120 -175 L 122 0 Z" fill="#F4A226"/>
          <rect x="-126" y="-205" width="12" height="205" fill="#13293D"/>
        </g>
      </svg>`;

    const svg4 = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#13293D"/>
            <stop offset="55%" stop-color="#0F5C4D"/>
            <stop offset="100%" stop-color="#091826"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky4)"/>
        <circle cx="540" cy="700" r="390" fill="none" stroke="#FAF6EE" stroke-width="3" opacity="0.14"/>
        <circle cx="540" cy="700" r="280" fill="none" stroke="#F4A226" stroke-width="5" opacity="0.22"/>
        <path d="M0 1160 Q 250 1070 540 1160 T 1080 1130 L 1080 1920 L 0 1920 Z" fill="#00A896" opacity="0.88"/>
        <path d="M0 1320 Q 280 1240 560 1320 T 1080 1290 L 1080 1920 L 0 1920 Z" fill="#13293D"/>
      </svg>`;

    return [
      {
        id: 'starter-1',
        badge: 'هوایار و دریایار',
        caption: 'باد شمال یعنی چی؟\nتوی خلیج فارس باهاش آشنا شو!',
        duration: 3.8,
        imgSrc: makeSvgDataUrl(svg1),
        camera: 'smooth_zoom_in',
        textStyle: 'pop_badge',
        isStarter: true,
        layers: [
          { id: 'l-1a', type: 'ring', x: 50, y: 39, size: 1.45, motion: 'orbit' },
          { id: 'l-1b', type: 'wind', x: 50, y: 39, size: 1.05, motion: 'slide_rtl' },
          { id: 'l-1c', type: 'sun', x: 78, y: 21, size: 0.9, motion: 'pulse_glow' }
        ]
      },
      {
        id: 'starter-2',
        badge: 'نکته دریایی',
        caption: 'وقتی شمال می‌زنه،\nموج‌ها کوتاه و تند می‌شن و دید کم میشه.',
        duration: 4.2,
        imgSrc: makeSvgDataUrl(svg2),
        camera: 'split_card',
        textStyle: 'word_by_word',
        isStarter: true,
        layers: [
          { id: 'l-2a', type: 'alert', x: 50, y: 28, size: 1.15, motion: 'pulse_glow' },
          { id: 'l-2b', type: 'wave', x: 50, y: 54, size: 1.2, motion: 'float' },
          { id: 'l-2c', type: 'arrow', x: 20, y: 40, size: 0.85, motion: 'slide_ltr' }
        ]
      },
      {
        id: 'starter-3',
        badge: 'ایمنی ساحل',
        caption: 'قبل از حرکت لنج و قایق،\nوضعیت باد و موج رو چک کن.',
        duration: 4.0,
        imgSrc: makeSvgDataUrl(svg3),
        camera: 'polaroid_drop',
        textStyle: 'slide_mask',
        isStarter: true,
        layers: [
          { id: 'l-3a', type: 'pin', x: 78, y: 26, size: 1.1, motion: 'bounce_pop' },
          { id: 'l-3b', type: 'wind', x: 28, y: 30, size: 0.95, motion: 'orbit' },
          { id: 'l-3c', type: 'star', x: 80, y: 52, size: 0.8, motion: 'spin_in' }
        ]
      },
      {
        id: 'starter-4',
        badge: 'جنوب‌یار',
        caption: 'آپدیت لحظه‌ای هوا و دریای ۷ شهرستان\nتوی اپلیکیشن جنوب‌یار',
        duration: 3.8,
        imgSrc: makeSvgDataUrl(svg4),
        camera: 'smooth_zoom_out',
        textStyle: 'typewriter',
        isStarter: true,
        layers: [
          { id: 'l-4a', type: 'seal', x: 50, y: 37, size: 1.5, motion: 'spin_in' },
          { id: 'l-4b', type: 'star', x: 23, y: 26, size: 0.85, motion: 'pulse_glow' },
          { id: 'l-4c', type: 'star', x: 77, y: 26, size: 0.72, motion: 'float' }
        ]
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

  const state = {
    slides: createStarterSlides(),
    selectedIndex: 0,
    settings: {
      transition: 'wipe_gold',
      accent: 'amber',
      footerTag: 'jonoobyar.ir',
      showProgress: true,
      showGrain: false,
      showBadge: true,
      photoShake: false,
      ambient: {
        windLines: true,
        particles: true,
        lightLeak: true,
        wavesBottom: false,
        geometric: true
      }
    },
    currentTime: 0,
    isPlaying: false,
    isExporting: false,
    audio: { name: '', duration: 0, buffer: null },
    lastSaved: null
  };

  const imageCache = new Map();

  // Pre-generate subtle paper grain tile
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 180;
  grainCanvas.height = 180;
  (function buildGrain() {
    const gc = grainCanvas.getContext('2d');
    const imgData = gc.createImageData(180, 180);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      d[i] = v;
      d[i + 1] = v - 6;
      d[i + 2] = v - 14;
      d[i + 3] = 18;
    }
    gc.putImageData(imgData, 0, 0);
  })();

  // DOM refs
  const canvas = document.getElementById('reelCanvas');
  const ctx = canvas.getContext('2d');
  const slidesListEl = document.getElementById('slidesList');
  const layersListEl = document.getElementById('layersList');
  const stickerPaletteEl = document.getElementById('stickerPalette');
  const activeSlideNumLabel = document.getElementById('activeSlideNumLabel');
  const stickerUploadInput = document.getElementById('stickerUploadInput');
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
  const transitionSelect = document.getElementById('transitionSelect');
  const ambWindLines = document.getElementById('ambWindLines');
  const ambParticles = document.getElementById('ambParticles');
  const ambLightLeak = document.getElementById('ambLightLeak');
  const ambWavesBottom = document.getElementById('ambWavesBottom');
  const ambGeometric = document.getElementById('ambGeometric');
  const footerTagInput = document.getElementById('footerTagInput');
  const toggleProgress = document.getElementById('toggleProgress');
  const toggleGrain = document.getElementById('toggleGrain');
  const toggleBadge = document.getElementById('toggleBadge');
  const togglePhotoShake = document.getElementById('togglePhotoShake');
  const nativeBridgeBadge = document.getElementById('nativeBridgeBadge');
  const exportVideoBtn = document.getElementById('exportVideoBtn');
  const exportProgressBox = document.getElementById('exportProgressBox');
  const exportStatusText = document.getElementById('exportStatusText');
  const exportPercentText = document.getElementById('exportPercentText');
  const exportProgressFill = document.getElementById('exportProgressFill');
  const cancelExportBtn = document.getElementById('cancelExportBtn');
  const exportResultNotice = document.getElementById('exportResultNotice');
  const shareLastBtn = document.getElementById('shareLastBtn');
  const exportCoverBtn = document.getElementById('exportCoverBtn');
  const exportSrtBtn = document.getElementById('exportSrtBtn');
  const quickCoverBtn = document.getElementById('quickCoverBtn');
  const quickSrtBtn = document.getElementById('quickSrtBtn');
  const saveStatusEl = document.getElementById('saveStatus');
  const toastEl = document.getElementById('toast');

  let audioCtx = null;
  let previewAudioSource = null;
  let rafId = null;
  let lastTick = 0;
  let saveTimer = null;
  let exportAbortFlag = false;
  let activeRecorder = null;

  function hasNativeBridge() {
    return typeof window.JonoobYarMedia !== 'undefined' &&
      typeof window.JonoobYarMedia.beginSave === 'function';
  }

  function updateBridgeBadge() {
    if (hasNativeBridge()) {
      nativeBridgeBadge.textContent = 'گالری اندروید فعال';
      nativeBridgeBadge.style.color = '#5CF0DF';
    } else {
      nativeBridgeBadge.textContent = 'حالت مرورگر';
      nativeBridgeBadge.style.color = '#F4A226';
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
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

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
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

  function getTotalDuration() {
    return state.slides.reduce((acc, s) => acc + Math.max(0.8, Number(s.duration) || 3), 0);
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

  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeOutBack(x) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }
  function easeInOutSine(x) { return 0.5 - 0.5 * Math.cos(Math.PI * x); }

  function seededHash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function loadImage(src) {
    if (!src) return Promise.resolve(null);
    if (imageCache.has(src)) return Promise.resolve(imageCache.get(src));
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

  function preloadAllImages() {
    const srcs = [];
    state.slides.forEach((s) => {
      srcs.push(s.imgSrc);
      (s.layers || []).forEach((l) => {
        if (l.imgSrc) srcs.push(l.imgSrc);
      });
    });
    return Promise.all(srcs.map(loadImage)).then(() => renderFrame(state.currentTime));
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

  function drawImageCover(targetCtx, img, w, h) {
    if (!img || img.naturalWidth <= 0) {
      const grad = targetCtx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
      grad.addColorStop(0, '#13293D');
      grad.addColorStop(1, '#0F5C4D');
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(-w / 2, -h / 2, w, h);
      return;
    }
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const imgRatio = iw / ih;
    const boxRatio = w / h;
    let dw = w;
    let dh = h;
    if (imgRatio > boxRatio) {
      dh = h;
      dw = dh * imgRatio;
    } else {
      dw = w;
      dh = dw / imgRatio;
    }
    targetCtx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  }

  // Smooth, cinematic background camera & layout engine (ZERO ugly default shake)
  function drawSlideBackground(targetCtx, slide, index, progress, localTime, globalTime) {
    const img = imageCache.get(slide.imgSrc);
    const cam = slide.camera || 'smooth_zoom_in';
    const eased = easeInOutSine(Math.min(1, Math.max(0, progress)));

    // Optional user-enabled subtle shake ONLY when toggled ON
    let shakeX = 0, shakeY = 0, shakeRot = 0;
    if (state.settings.photoShake) {
      const sf = Math.floor(globalTime * 12);
      shakeX = (seededHash(sf + 1.3) * 2 - 1) * 1.8;
      shakeY = (seededHash(sf + 2.7) * 2 - 1) * 1.6;
      shakeRot = (seededHash(sf + 4.1) * 2 - 1) * 0.4;
    }

    if (cam === 'split_card' || cam === 'polaroid_drop') {
      // Soft darkened ambient backdrop from full-bleed photo
      targetCtx.save();
      targetCtx.translate(CANVAS_W / 2, CANVAS_H / 2);
      targetCtx.scale(1.18, 1.18);
      if (targetCtx.filter !== undefined) targetCtx.filter = 'blur(26px) brightness(0.45)';
      drawImageCover(targetCtx, img, CANVAS_W, CANVAS_H);
      targetCtx.restore();

      targetCtx.fillStyle = 'rgba(9, 22, 34, 0.42)';
      targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Animated foreground card
      const enter = easeOutBack(Math.min(1, localTime / 0.65));
      const cardW = 840;
      const cardH = cam === 'polaroid_drop' ? 980 : 1040;
      const pad = cam === 'polaroid_drop' ? 32 : 20;
      const bottomExtra = cam === 'polaroid_drop' ? 88 : 20;
      const baseY = 760 + (cam === 'polaroid_drop' ? (1 - enter) * -280 : (1 - enter) * 120);
      const tilt = (cam === 'split_card' ? -2.8 : 2.1) + Math.sin(eased * Math.PI) * 1.6;
      const scale = 0.92 + 0.08 * Math.min(1.04, enter) + eased * 0.02;

      targetCtx.save();
      targetCtx.translate(CANVAS_W / 2 + shakeX, baseY + shakeY);
      targetCtx.rotate(((tilt + shakeRot) * Math.PI) / 180);
      targetCtx.scale(scale, scale);

      targetCtx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      targetCtx.shadowBlur = 46;
      targetCtx.shadowOffsetY = 26;
      roundRectPath(targetCtx, -cardW / 2 - pad, -cardH / 2 - pad, cardW + pad * 2, cardH + pad + bottomExtra, 32);
      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.fill();

      targetCtx.shadowColor = 'transparent';
      targetCtx.save();
      roundRectPath(targetCtx, -cardW / 2, -cardH / 2, cardW, cardH, 20);
      targetCtx.clip();
      drawImageCover(targetCtx, img, cardW, cardH);
      targetCtx.restore();

      targetCtx.restore();
      return;
    }

    let scale = 1.03;
    let panX = 0;
    let panY = 0;
    if (cam === 'smooth_zoom_in') {
      scale = 1.0 + eased * 0.12;
      panY = -eased * 18;
    } else if (cam === 'smooth_zoom_out') {
      scale = 1.14 - eased * 0.12;
      panY = (1 - eased) * -12;
    } else if (cam === 'pan_left') {
      scale = 1.12;
      panX = (0.5 - eased) * 82;
    } else if (cam === 'pan_right') {
      scale = 1.12;
      panX = (eased - 0.5) * 82;
    } else if (cam === 'diagonal_drift') {
      scale = 1.14;
      panX = (eased - 0.5) * 58;
      panY = (0.5 - eased) * 56;
    } else {
      // ken_burns
      scale = index % 2 === 0 ? 1.02 + eased * 0.1 : 1.12 - eased * 0.08;
      panX = (index % 2 === 0 ? 1 : -1) * (eased - 0.5) * 44;
    }

    targetCtx.save();
    targetCtx.translate(CANVAS_W / 2 + panX + shakeX, CANVAS_H / 2 + panY + shakeY);
    targetCtx.rotate((shakeRot * Math.PI) / 180);
    targetCtx.scale(scale, scale);
    drawImageCover(targetCtx, img, CANVAS_W, CANVAS_H);
    targetCtx.restore();
  }

  // Ambient Animated Atmospheric Overlays
  function drawAmbientOverlays(targetCtx, globalTime, accent) {
    const amb = state.settings.ambient || {};

    if (amb.lightLeak) {
      targetCtx.save();
      const lx = CANVAS_W * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(globalTime * 0.45)));
      const ly = CANVAS_H * (0.14 + 0.18 * Math.cos(globalTime * 0.35));
      const g = targetCtx.createRadialGradient(lx, ly, 20, lx, ly, 560);
      g.addColorStop(0, 'rgba(244, 162, 38, 0.24)');
      g.addColorStop(0.5, 'rgba(0, 168, 150, 0.08)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.fillStyle = g;
      targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      targetCtx.restore();
    }

    if (amb.windLines) {
      targetCtx.save();
      targetCtx.strokeStyle = 'rgba(250, 246, 238, 0.24)';
      targetCtx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const speed = 260 + i * 55;
        const x = CANVAS_W + 280 - ((globalTime * speed + i * 310) % (CANVAS_W + 620));
        const y = 260 + i * 195 + Math.sin(globalTime * 1.4 + i) * 18;
        const len = 140 + (i % 3) * 85;
        targetCtx.lineWidth = 3 + (i % 2) * 3;
        targetCtx.beginPath();
        targetCtx.moveTo(x, y);
        targetCtx.quadraticCurveTo(x - len * 0.5, y - 22, x - len, y + 6);
        targetCtx.stroke();
      }
      targetCtx.restore();
    }

    if (amb.particles) {
      targetCtx.save();
      for (let i = 0; i < 18; i++) {
        const px = seededHash(i * 7.1) * CANVAS_W + Math.sin(globalTime * 0.8 + i) * 28;
        const py = CANVAS_H - ((globalTime * (38 + (i % 5) * 14) + seededHash(i * 3.9) * CANVAS_H) % (CANVAS_H + 60));
        const r = 4 + seededHash(i * 11.2) * 11;
        targetCtx.globalAlpha = 0.14 + 0.16 * (0.5 + 0.5 * Math.sin(globalTime * 2 + i));
        targetCtx.fillStyle = i % 3 === 0 ? accent.primary : (i % 2 === 0 ? '#FAF6EE' : accent.secondary);
        targetCtx.beginPath();
        targetCtx.arc(px, py, r, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.restore();
    }

    if (amb.geometric) {
      targetCtx.save();
      targetCtx.translate(105, 290);
      targetCtx.rotate(globalTime * 0.35);
      targetCtx.strokeStyle = 'rgba(244, 162, 38, 0.25)';
      targetCtx.lineWidth = 3;
      targetCtx.setLineDash([16, 12]);
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 74, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.setLineDash([]);
      targetCtx.strokeStyle = 'rgba(250, 246, 238, 0.18)';
      targetCtx.strokeRect(-42, -42, 84, 84);
      targetCtx.restore();
    }

    if (amb.wavesBottom) {
      targetCtx.save();
      for (let layer = 0; layer < 2; layer++) {
        targetCtx.beginPath();
        const baseY = CANVAS_H - 90 + layer * 28;
        targetCtx.moveTo(0, CANVAS_H);
        for (let x = 0; x <= CANVAS_W; x += 36) {
          const y = baseY + Math.sin(x * 0.008 + globalTime * (1.8 + layer * 0.7) + layer * 2) * (18 + layer * 6);
          targetCtx.lineTo(x, y);
        }
        targetCtx.lineTo(CANVAS_W, CANVAS_H);
        targetCtx.closePath();
        targetCtx.fillStyle = layer === 0 ? 'rgba(0, 168, 150, 0.28)' : 'rgba(19, 41, 61, 0.6)';
        targetCtx.fill();
      }
      targetCtx.restore();
    }
  }

  // Independent Vector Sticker Drawings (100% offline, crisp at any scale)
  function drawVectorSticker(targetCtx, type, accent) {
    const p = accent.primary;
    const s = accent.secondary;
    targetCtx.save();
    targetCtx.shadowColor = 'rgba(0, 0, 0, 0.36)';
    targetCtx.shadowBlur = 22;
    targetCtx.shadowOffsetY = 10;

    if (type === 'arrow') {
      roundRectPath(targetCtx, -82, -44, 164, 88, 44);
      targetCtx.fillStyle = p;
      targetCtx.fill();
      targetCtx.shadowColor = 'transparent';
      targetCtx.strokeStyle = '#13293D';
      targetCtx.lineWidth = 14;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(38, 0);
      targetCtx.lineTo(-34, 0);
      targetCtx.moveTo(-6, -26);
      targetCtx.lineTo(-36, 0);
      targetCtx.lineTo(-6, 26);
      targetCtx.stroke();
    } else if (type === 'star') {
      targetCtx.fillStyle = p;
      targetCtx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 - Math.PI / 2;
        const rad = i % 2 === 0 ? 78 : 26;
        if (i === 0) targetCtx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else targetCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 14, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (type === 'wave') {
      roundRectPath(targetCtx, -110, -56, 220, 112, 34);
      targetCtx.fillStyle = 'rgba(19, 41, 61, 0.88)';
      targetCtx.fill();
      targetCtx.strokeStyle = s;
      targetCtx.lineWidth = 6;
      targetCtx.stroke();
      targetCtx.shadowColor = 'transparent';
      targetCtx.lineCap = 'round';
      targetCtx.lineWidth = 14;
      targetCtx.strokeStyle = s;
      targetCtx.beginPath();
      targetCtx.moveTo(-72, -14);
      targetCtx.quadraticCurveTo(-36, -38, 0, -14);
      targetCtx.quadraticCurveTo(36, 10, 72, -14);
      targetCtx.stroke();
      targetCtx.strokeStyle = '#FAF6EE';
      targetCtx.beginPath();
      targetCtx.moveTo(-72, 20);
      targetCtx.quadraticCurveTo(-36, -4, 0, 20);
      targetCtx.quadraticCurveTo(36, 44, 72, 20);
      targetCtx.stroke();
    } else if (type === 'wind') {
      targetCtx.lineCap = 'round';
      targetCtx.strokeStyle = '#FAF6EE';
      targetCtx.lineWidth = 16;
      targetCtx.beginPath();
      targetCtx.moveTo(-105, -26);
      targetCtx.lineTo(54, -26);
      targetCtx.arc(54, -50, 24, Math.PI / 2, -Math.PI * 0.9, true);
      targetCtx.stroke();

      targetCtx.strokeStyle = p;
      targetCtx.lineWidth = 14;
      targetCtx.beginPath();
      targetCtx.moveTo(-110, 16);
      targetCtx.lineTo(86, 16);
      targetCtx.arc(86, 38, 22, -Math.PI / 2, Math.PI * 0.9, false);
      targetCtx.stroke();

      targetCtx.strokeStyle = s;
      targetCtx.lineWidth = 12;
      targetCtx.beginPath();
      targetCtx.moveTo(-88, 56);
      targetCtx.lineTo(14, 56);
      targetCtx.stroke();
    } else if (type === 'pin') {
      targetCtx.fillStyle = p;
      targetCtx.beginPath();
      targetCtx.moveTo(0, 90);
      targetCtx.bezierCurveTo(-78, 22, -74, -82, 0, -82);
      targetCtx.bezierCurveTo(74, -82, 78, 22, 0, 90);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.shadowColor = 'transparent';
      targetCtx.fillStyle = '#13293D';
      targetCtx.beginPath();
      targetCtx.arc(0, -14, 30, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.beginPath();
      targetCtx.arc(0, -14, 14, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (type === 'alert') {
      targetCtx.fillStyle = '#E05A47';
      targetCtx.beginPath();
      targetCtx.moveTo(0, -88);
      targetCtx.lineTo(94, 72);
      targetCtx.lineTo(-94, 72);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.lineWidth = 10;
      targetCtx.lineJoin = 'round';
      targetCtx.strokeStyle = '#FAF6EE';
      targetCtx.stroke();
      targetCtx.shadowColor = 'transparent';
      targetCtx.fillStyle = '#FAF6EE';
      roundRectPath(targetCtx, -11, -34, 22, 58, 10);
      targetCtx.fill();
      targetCtx.beginPath();
      targetCtx.arc(0, 44, 12, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (type === 'sun') {
      targetCtx.strokeStyle = p;
      targetCtx.lineWidth = 12;
      targetCtx.lineCap = 'round';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        targetCtx.beginPath();
        targetCtx.moveTo(Math.cos(a) * 62, Math.sin(a) * 62);
        targetCtx.lineTo(Math.cos(a) * 90, Math.sin(a) * 90);
        targetCtx.stroke();
      }
      targetCtx.fillStyle = p;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 48, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.strokeStyle = '#FAF6EE';
      targetCtx.lineWidth = 6;
      targetCtx.stroke();
    } else if (type === 'ring') {
      targetCtx.shadowColor = 'transparent';
      targetCtx.strokeStyle = p;
      targetCtx.lineWidth = 10;
      targetCtx.setLineDash([28, 18]);
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 126, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.setLineDash([]);
      targetCtx.strokeStyle = s;
      targetCtx.lineWidth = 6;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 98, 0, Math.PI * 1.4);
      targetCtx.stroke();
    } else if (type === 'ribbon') {
      roundRectPath(targetCtx, -150, -40, 300, 80, 20);
      targetCtx.fillStyle = p;
      targetCtx.fill();
      targetCtx.strokeStyle = '#FAF6EE';
      targetCtx.lineWidth = 6;
      targetCtx.stroke();
      targetCtx.shadowColor = 'transparent';
      targetCtx.direction = 'rtl';
      targetCtx.font = `800 34px ${FONT_STACK}`;
      targetCtx.fillStyle = '#13293D';
      targetCtx.textAlign = 'center';
      targetCtx.textBaseline = 'middle';
      targetCtx.fillText('نکته مهم!', 0, 2);
    } else if (type === 'seal') {
      targetCtx.fillStyle = '#13293D';
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 92, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.lineWidth = 10;
      targetCtx.strokeStyle = p;
      targetCtx.stroke();
      targetCtx.setLineDash([12, 10]);
      targetCtx.lineWidth = 4;
      targetCtx.strokeStyle = s;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 74, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.setLineDash([]);
      targetCtx.shadowColor = 'transparent';
      targetCtx.direction = 'rtl';
      targetCtx.font = `800 34px ${FONT_STACK}`;
      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.textAlign = 'center';
      targetCtx.textBaseline = 'middle';
      targetCtx.fillText('جنوب‌یار', 0, -8);
      targetCtx.font = `700 19px "Segoe UI", sans-serif`;
      targetCtx.fillStyle = p;
      targetCtx.direction = 'ltr';
      targetCtx.fillText('jonoobyar.ir', 0, 28);
    }

    targetCtx.restore();
  }

  // Independent animated layer renderer
  function drawAnimatedLayers(targetCtx, slide, localTime, globalTime, accent) {
    const layers = slide.layers || [];
    for (let i = 0; i < layers.length; i++) {
      const layer = layers[i];
      const baseX = (Number(layer.x) / 100) * CANVAS_W;
      const baseY = (Number(layer.y) / 100) * CANVAS_H;
      const baseScale = Math.max(0.3, Number(layer.size) || 1);
      const motion = layer.motion || 'float';
      const delay = i * 0.14;
      const lt = Math.max(0, localTime - delay);

      let tx = 0, ty = 0, rot = 0, sc = 1, alpha = 1;

      if (motion === 'spin_in') {
        const p = Math.min(1, lt / 0.72);
        const e = easeOutBack(p);
        sc = Math.max(0.01, e);
        rot = (1 - easeOutCubic(p)) * -240 + lt * 22;
        alpha = Math.min(1, p * 2.2);
      } else if (motion === 'orbit') {
        const p = Math.min(1, lt / 0.45);
        alpha = p;
        rot = globalTime * 34 + i * 30;
        tx = Math.cos(globalTime * 1.6 + i) * 18;
        ty = Math.sin(globalTime * 1.6 + i) * 14;
      } else if (motion === 'bounce_pop') {
        const p = Math.min(1, lt / 0.65);
        sc = Math.max(0.01, easeOutBack(p));
        ty = Math.abs(Math.sin(lt * 3.8)) * -12;
        alpha = Math.min(1, p * 2.5);
      } else if (motion === 'slide_rtl') {
        const p = Math.min(1, lt / 0.6);
        const e = easeOutCubic(p);
        tx = (1 - e) * 420;
        ty = Math.sin(globalTime * 2.4 + i) * 8;
        alpha = Math.min(1, p * 1.8);
      } else if (motion === 'slide_ltr') {
        const p = Math.min(1, lt / 0.6);
        const e = easeOutCubic(p);
        tx = (1 - e) * -420;
        ty = Math.sin(globalTime * 2.4 + i) * 8;
        alpha = Math.min(1, p * 1.8);
      } else if (motion === 'pulse_glow') {
        sc = 1 + 0.1 * Math.sin(globalTime * 4.5 + i);
      } else if (motion === 'stamp') {
        const p = Math.min(1, lt / 0.34);
        if (p < 1) {
          sc = 2.1 - 1.1 * easeOutCubic(p);
          alpha = Math.min(1, p * 2.4);
          rot = -10 * (1 - p);
        } else {
          // Tiny settle vibration on the stamp itself (not the photo!)
          const settle = Math.max(0, 1 - (lt - 0.34) / 0.25);
          tx = Math.sin(lt * 65) * 8 * settle;
          rot = -4 + Math.cos(lt * 55) * 2.5 * settle;
        }
      } else {
        // float
        ty = Math.sin(globalTime * 2.4 + i * 1.7) * 18;
        rot = Math.sin(globalTime * 1.5 + i) * 5;
      }

      targetCtx.save();
      targetCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
      targetCtx.translate(baseX + tx, baseY + ty);
      targetCtx.rotate((rot * Math.PI) / 180);
      targetCtx.scale(baseScale * sc, baseScale * sc);

      if (layer.type === 'custom' && layer.imgSrc) {
        const img = imageCache.get(layer.imgSrc);
        if (img && img.naturalWidth > 0) {
          const maxSide = 220;
          const ratio = img.naturalWidth / img.naturalHeight;
          const dw = ratio >= 1 ? maxSide : maxSide * ratio;
          const dh = ratio >= 1 ? maxSide / ratio : maxSide;
          targetCtx.shadowColor = 'rgba(0,0,0,0.4)';
          targetCtx.shadowBlur = 22;
          targetCtx.shadowOffsetY = 10;
          targetCtx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
        }
      } else {
        drawVectorSticker(targetCtx, layer.type, accent);
      }

      targetCtx.restore();
    }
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
        if (targetCtx.measureText(candidate).width <= maxWidth) current = candidate;
        else { lines.push(current); current = words[i]; }
      }
      lines.push(current);
    }
    return lines;
  }

  function drawOverlays(targetCtx, info, globalTime) {
    const accent = ACCENTS[state.settings.accent] || ACCENTS.amber;
    const progGlobal = info.total > 0 ? Math.min(1, Math.max(0, (info.start + info.localTime) / info.total)) : 0;

    // Subtle vignettes
    const topGrad = targetCtx.createLinearGradient(0, 0, 0, 260);
    topGrad.addColorStop(0, 'rgba(9, 22, 34, 0.72)');
    topGrad.addColorStop(1, 'rgba(9, 22, 34, 0)');
    targetCtx.fillStyle = topGrad;
    targetCtx.fillRect(0, 0, CANVAS_W, 260);

    const botGrad = targetCtx.createLinearGradient(0, CANVAS_H * 0.52, 0, CANVAS_H);
    botGrad.addColorStop(0, 'rgba(19, 41, 61, 0)');
    botGrad.addColorStop(0.55, 'rgba(13, 30, 46, 0.76)');
    botGrad.addColorStop(1, 'rgba(9, 22, 34, 0.95)');
    targetCtx.fillStyle = botGrad;
    targetCtx.fillRect(0, CANVAS_H * 0.52, CANVAS_W, CANVAS_H * 0.48);

    // Optional soft paper grain
    if (state.settings.showGrain) {
      targetCtx.save();
      targetCtx.globalAlpha = 0.2;
      const pattern = targetCtx.createPattern(grainCanvas, 'repeat');
      if (pattern) {
        targetCtx.fillStyle = pattern;
        targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }
      targetCtx.restore();
    }

    // Progress bar
    if (state.settings.showProgress) {
      const barX = 64, barY = 74, barW = CANVAS_W - 128, barH = 12;
      targetCtx.save();
      roundRectPath(targetCtx, barX, barY, barW, barH, 999);
      targetCtx.fillStyle = 'rgba(250, 246, 238, 0.24)';
      targetCtx.fill();

      const fillW = Math.max(barH, barW * progGlobal);
      const pGrad = targetCtx.createLinearGradient(barX, barY, barX + barW, barY);
      pGrad.addColorStop(0, accent.secondary);
      pGrad.addColorStop(1, accent.primary);
      roundRectPath(targetCtx, barX, barY, fillW, barH, 999);
      targetCtx.fillStyle = pGrad;
      targetCtx.fill();

      const timeline = getSlideTimeline();
      targetCtx.fillStyle = 'rgba(19, 41, 61, 0.72)';
      for (let i = 0; i < timeline.length - 1; i++) {
        const tx = barX + (timeline[i].end / info.total) * barW;
        targetCtx.fillRect(tx - 2, barY - 2, 4, barH + 4);
      }
      targetCtx.restore();
    }

    // Topic Badge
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

      const bp = easeOutBack(Math.min(1, info.localTime / 0.42));
      targetCtx.translate(pillX + pillW / 2, pillY + pillH / 2);
      targetCtx.scale(Math.max(0.01, bp), Math.max(0.01, bp));
      targetCtx.translate(-(pillX + pillW / 2), -(pillY + pillH / 2));

      targetCtx.shadowColor = 'rgba(0,0,0,0.35)';
      targetCtx.shadowBlur = 20;
      targetCtx.shadowOffsetY = 8;
      roundRectPath(targetCtx, pillX, pillY, pillW, pillH, 999);
      targetCtx.fillStyle = 'rgba(19, 41, 61, 0.88)';
      targetCtx.fill();
      targetCtx.shadowColor = 'transparent';
      targetCtx.lineWidth = 3.5;
      targetCtx.strokeStyle = accent.primary;
      targetCtx.stroke();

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

    // Kinetic Persian Typography Subtitle Box
    const rawCaption = (info.slide.caption || '').trim();
    if (rawCaption) {
      const style = info.slide.textStyle || 'pop_badge';
      let displayText = rawCaption;
      if (style === 'word_by_word') {
        const words = rawCaption.split(/\s+/).filter(Boolean);
        const revealFrac = Math.min(1, info.localTime / Math.max(0.8, info.duration * 0.68));
        const count = Math.max(1, Math.ceil(words.length * revealFrac));
        // preserve line breaks approximately by slicing original
        let seen = 0;
        displayText = rawCaption.split('\n').map((ln) => {
          const ws = ln.trim().split(/\s+/).filter(Boolean);
          const take = Math.max(0, Math.min(ws.length, count - seen));
          seen += ws.length;
          return ws.slice(0, take).join(' ');
        }).filter(Boolean).join('\n');
      } else if (style === 'typewriter') {
        const revealFrac = Math.min(1, info.localTime / Math.max(0.9, info.duration * 0.72));
        const chars = Math.max(1, Math.ceil(rawCaption.length * revealFrac));
        const cursorOn = revealFrac < 0.99 || Math.floor(globalTime * 4) % 2 === 0;
        displayText = rawCaption.slice(0, chars) + (cursorOn ? '▍' : '');
      }

      targetCtx.save();
      targetCtx.direction = 'rtl';
      targetCtx.font = `800 54px ${FONT_STACK}`;
      const fullLines = wrapRtlText(targetCtx, rawCaption, CANVAS_W - 210);
      const dispLines = wrapRtlText(targetCtx, displayText, CANVAS_W - 210);
      const lineHeight = 84;
      const boxW = CANVAS_W - 120;
      const boxH = fullLines.length * lineHeight + 86;
      const boxX = 60;
      const boxY = CANVAS_H - 220 - boxH;

      const enterT = Math.min(1, info.localTime / 0.35);
      const scalePop = style === 'pop_badge' ? 0.9 + 0.1 * easeOutBack(enterT) : 1;

      targetCtx.translate(boxX + boxW / 2, boxY + boxH / 2);
      targetCtx.scale(scalePop, scalePop);
      targetCtx.translate(-(boxX + boxW / 2), -(boxY + boxH / 2));

      if (style === 'slide_mask') {
        const mp = easeOutCubic(Math.min(1, info.localTime / 0.55));
        targetCtx.save();
        roundRectPath(targetCtx, boxX + boxW * (1 - mp), boxY - 12, boxW * mp + 14, boxH + 24, 30);
        targetCtx.clip();
      }

      targetCtx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      targetCtx.shadowBlur = 32;
      targetCtx.shadowOffsetY = 14;
      roundRectPath(targetCtx, boxX, boxY, boxW, boxH, 34);
      targetCtx.fillStyle = 'rgba(13, 29, 44, 0.85)';
      targetCtx.fill();

      targetCtx.shadowColor = 'transparent';
      targetCtx.lineWidth = 3.5;
      targetCtx.strokeStyle = 'rgba(250, 246, 238, 0.22)';
      targetCtx.stroke();

      roundRectPath(targetCtx, boxX + boxW - 22, boxY + 26, 12, boxH - 52, 6);
      targetCtx.fillStyle = accent.primary;
      targetCtx.fill();

      targetCtx.fillStyle = '#FAF6EE';
      targetCtx.textAlign = 'center';
      targetCtx.textBaseline = 'middle';
      const startY = boxY + 43 + lineHeight / 2;
      dispLines.forEach((line, i) => {
        targetCtx.fillText(line, boxX + boxW / 2 - 8, startY + i * lineHeight);
      });

      if (style === 'slide_mask') targetCtx.restore();
      targetCtx.restore();
    }

    // Latin footer tag
    const footerTag = (state.settings.footerTag || 'jonoobyar.ir').trim();
    if (footerTag) {
      targetCtx.save();
      targetCtx.direction = 'ltr';
      targetCtx.font = `700 32px "Segoe UI", ${FONT_STACK}`;
      const fm = targetCtx.measureText(footerTag);
      const fw = fm.width + 64, fh = 58;
      const fx = (CANVAS_W - fw) / 2, fy = CANVAS_H - 138;
      roundRectPath(targetCtx, fx, fy, fw, fh, 999);
      targetCtx.fillStyle = 'rgba(11, 27, 41, 0.84)';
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

    const accent = ACCENTS[state.settings.accent] || ACCENTS.amber;
    const localProgress = Math.min(1, Math.max(0, info.localTime / info.duration));
    const tr = state.settings.transition || 'wipe_gold';
    const inTransition = info.prev && info.localTime < TRANSITION_SEC;

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    if (inTransition) {
      const tp = Math.min(1, Math.max(0, info.localTime / TRANSITION_SEC));
      const e = easeInOutSine(tp);

      if (tr === 'crossfade') {
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, info.prev.duration, t);
        ctx.save();
        ctx.globalAlpha = e;
        drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
        ctx.restore();
      } else if (tr === 'slide_zoom') {
        ctx.save();
        ctx.translate(e * CANVAS_W, 0);
        ctx.scale(1 - e * 0.08, 1 - e * 0.08);
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, info.prev.duration, t);
        ctx.restore();
        ctx.save();
        ctx.translate(-(1 - e) * CANVAS_W, 0);
        drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
        ctx.restore();
      } else if (tr === 'iris_circle') {
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, info.prev.duration, t);
        const rad = e * Math.hypot(CANVAS_W, CANVAS_H) * 0.65;
        ctx.save();
        ctx.beginPath();
        ctx.arc(CANVAS_W / 2, CANVAS_H / 2, rad, 0, Math.PI * 2);
        ctx.clip();
        drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = accent.primary;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(CANVAS_W / 2, CANVAS_H / 2, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (tr === 'flash_cut') {
        if (tp < 0.45) drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, info.prev.duration, t);
        else drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
        const flashAlpha = Math.sin(tp * Math.PI) * 0.85;
        ctx.fillStyle = `rgba(250, 246, 238, ${flashAlpha})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      } else {
        // wipe_gold
        drawSlideBackground(ctx, info.prev.slide, info.prev.index, 1, info.prev.duration, t);
        const edgeX = e * (CANVAS_W + 220) - 110;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(edgeX + 110, 0);
        ctx.lineTo(edgeX - 110, CANVAS_H);
        ctx.lineTo(0, CANVAS_H);
        ctx.closePath();
        ctx.clip();
        drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
        ctx.restore();

        ctx.save();
        ctx.shadowColor = accent.primary;
        ctx.shadowBlur = 32;
        ctx.strokeStyle = accent.primary;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(edgeX + 110, 0);
        ctx.lineTo(edgeX - 110, CANVAS_H);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      drawSlideBackground(ctx, info.slide, info.index, localProgress, info.localTime, t);
    }

    drawAmbientOverlays(ctx, t, accent);
    drawAnimatedLayers(ctx, info.slide, info.localTime, t, accent);
    drawOverlays(ctx, info, t);
    updateTimeUI(info);
  }

  function updateTimeUI(info) {
    if (!info) return;
    timelineScrubber.max = info.total.toFixed(2);
    timelineScrubber.value = Math.min(info.total, Math.max(0, state.currentTime)).toFixed(2);
    curTimeLabel.textContent = formatMMSS(state.currentTime);
    durTimeLabel.textContent = formatMMSS(info.total);
    totalDurationLabel.textContent = `${info.total.toFixed(1)} ثانیه`;
    const activeLayerCount = (state.slides[state.selectedIndex] && state.slides[state.selectedIndex].layers || []).length;
    stageInfoBadge.textContent = `1080×1920 • ${activeLayerCount} المان`;
  }

  // Audio playback
  function stopPreviewAudio() {
    if (previewAudioSource) {
      try { previewAudioSource.stop(); } catch (_) {}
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
    src.start(0, Math.max(0, Math.min(offsetSec, state.audio.buffer.duration - 0.01)));
    previewAudioSource = src;
  }

  function togglePlay() {
    if (state.isExporting) return;
    if (state.isPlaying) {
      pausePlayback();
    } else {
      if (state.currentTime >= getTotalDuration() - 0.05) state.currentTime = 0;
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
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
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

  // Auto-save
  function scheduleSave() {
    saveStatusEl.textContent = 'در حال ذخیره...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        const payload = {
          settings: state.settings,
          slides: state.slides.map((s) => ({
            ...s,
            imgSrc: s.isStarter || (s.imgSrc && s.imgSrc.length < 250000) ? s.imgSrc : null,
            layers: (s.layers || []).map((l) => ({
              ...l,
              imgSrc: l.imgSrc && l.imgSrc.length < 180000 ? l.imgSrc : null
            }))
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
        state.settings = {
          ...state.settings,
          ...parsed.settings,
          ambient: { ...state.settings.ambient, ...(parsed.settings.ambient || {}) }
        };
      }
      if (Array.isArray(parsed.slides) && parsed.slides.length) {
        const starters = createStarterSlides();
        state.slides = parsed.slides.map((s, i) => ({
          id: s.id || `slide-${Date.now()}-${i}`,
          badge: typeof s.badge === 'string' ? s.badge : 'جنوب‌یار',
          caption: typeof s.caption === 'string' ? s.caption : '',
          duration: Math.max(0.8, Number(s.duration) || 3.5),
          camera: s.camera || 'smooth_zoom_in',
          textStyle: s.textStyle || 'pop_badge',
          imgSrc: s.imgSrc || starters[i % starters.length].imgSrc,
          isStarter: !!s.isStarter,
          layers: Array.isArray(s.layers) ? s.layers : []
        }));
      }
    } catch (_) {}
  }

  function applySettingsToUI() {
    transitionSelect.value = state.settings.transition || 'wipe_gold';
    ambWindLines.checked = !!(state.settings.ambient && state.settings.ambient.windLines);
    ambParticles.checked = !!(state.settings.ambient && state.settings.ambient.particles);
    ambLightLeak.checked = !!(state.settings.ambient && state.settings.ambient.lightLeak);
    ambWavesBottom.checked = !!(state.settings.ambient && state.settings.ambient.wavesBottom);
    ambGeometric.checked = !!(state.settings.ambient && state.settings.ambient.geometric);
    footerTagInput.value = state.settings.footerTag || 'jonoobyar.ir';
    toggleProgress.checked = !!state.settings.showProgress;
    toggleGrain.checked = !!state.settings.showGrain;
    toggleBadge.checked = !!state.settings.showBadge;
    togglePhotoShake.checked = !!state.settings.photoShake;
    document.querySelectorAll('#accentGroup .swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === state.settings.accent);
    });
  }

  function jumpToSlide(idx) {
    const timeline = getSlideTimeline();
    if (!timeline[idx]) return;
    state.selectedIndex = idx;
    state.currentTime = timeline[idx].start + 0.55;
    renderSlidesList();
    renderLayersList();
    renderFrame(state.currentTime);
    if (state.isPlaying) startPreviewAudio(state.currentTime);
  }

  function renderStickerPalette() {
    stickerPaletteEl.innerHTML = '';
    STICKER_TYPES.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-btn';
      btn.innerHTML = `<span class="sticker-ico">${st.icon}</span><span>${st.label}</span>`;
      btn.addEventListener('click', () => {
        const slide = state.slides[state.selectedIndex];
        if (!slide) return;
        slide.layers = slide.layers || [];
        slide.layers.push({
          id: `layer-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          type: st.id,
          x: 50,
          y: 36,
          size: 1.0,
          motion: st.id === 'ring' || st.id === 'seal' ? 'spin_in' : (st.id === 'alert' ? 'pulse_glow' : 'bounce_pop')
        });
        scheduleSave();
        renderLayersList();
        renderFrame(state.currentTime);
        showToast(`المان «${st.label}» اضافه شد`);
      });
      stickerPaletteEl.appendChild(btn);
    });
  }

  function renderLayersList() {
    const slide = state.slides[state.selectedIndex];
    activeSlideNumLabel.textContent = String(state.selectedIndex + 1);
    layersListEl.innerHTML = '';
    if (!slide) return;
    const layers = slide.layers || [];
    if (!layers.length) {
      const empty = document.createElement('div');
      empty.className = 'audio-info';
      empty.textContent = 'روی این اسلاید هنوز المان متحرکی وجود ندارد. یکی از استیکرهای بالا یا یک PNG دلخواه اضافه کنید.';
      layersListEl.appendChild(empty);
      return;
    }

    layers.forEach((layer, lIdx) => {
      const meta = STICKER_TYPES.find((s) => s.id === layer.type);
      const card = document.createElement('div');
      card.className = 'layer-card';

      const top = document.createElement('div');
      top.className = 'slide-index';
      top.innerHTML = `<span>${meta ? `${meta.icon} ${meta.label}` : '🖼 PNG دلخواه'} (#${lIdx + 1})</span>`;

      const delBtn = document.createElement('button');
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.type = 'button';
      delBtn.textContent = 'حذف';
      delBtn.addEventListener('click', () => {
        slide.layers.splice(lIdx, 1);
        scheduleSave();
        renderLayersList();
        renderFrame(state.currentTime);
      });
      top.appendChild(delBtn);

      const mField = document.createElement('div');
      mField.className = 'field';
      const mLbl = document.createElement('label');
      mLbl.className = 'field-label';
      mLbl.textContent = 'مدل انیمیشن المان';
      const mSel = document.createElement('select');
      mSel.className = 'select';
      MOTION_PRESETS.forEach((mp) => {
        const opt = document.createElement('option');
        opt.value = mp.id;
        opt.textContent = mp.label;
        opt.selected = layer.motion === mp.id;
        mSel.appendChild(opt);
      });
      mSel.addEventListener('change', () => {
        layer.motion = mSel.value;
        scheduleSave();
        renderFrame(state.currentTime);
      });
      mField.append(mLbl, mSel);

      const posRow = document.createElement('div');
      posRow.className = 'row-3';
      POSITION_PRESETS.forEach((pp) => {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = 'btn btn-sm';
        pb.textContent = pp.label;
        pb.addEventListener('click', () => {
          layer.x = pp.x;
          layer.y = pp.y;
          xRange.value = String(pp.x);
          yRange.value = String(pp.y);
          scheduleSave();
          renderFrame(state.currentTime);
        });
        posRow.appendChild(pb);
      });

      const sField = document.createElement('div');
      sField.className = 'field';
      sField.innerHTML = `<span class="field-label"><span>اندازه</span><span dir="ltr">${Math.round((layer.size || 1) * 100)}%</span></span>`;
      const sRange = document.createElement('input');
      sRange.className = 'range-input';
      sRange.type = 'range';
      sRange.min = '0.4';
      sRange.max = '2.2';
      sRange.step = '0.05';
      sRange.value = String(layer.size || 1);
      sRange.addEventListener('input', () => {
        layer.size = parseFloat(sRange.value);
        sField.querySelector('span[dir="ltr"]').textContent = `${Math.round(layer.size * 100)}%`;
        scheduleSave();
        renderFrame(state.currentTime);
      });
      sField.appendChild(sRange);

      const xyRow = document.createElement('div');
      xyRow.className = 'row-2';

      const xField = document.createElement('div');
      xField.className = 'field';
      xField.innerHTML = `<span class="field-label">افقی (X)</span>`;
      const xRange = document.createElement('input');
      xRange.className = 'range-input';
      xRange.type = 'range';
      xRange.min = '10';
      xRange.max = '90';
      xRange.value = String(layer.x);
      xRange.addEventListener('input', () => {
        layer.x = parseFloat(xRange.value);
        scheduleSave();
        renderFrame(state.currentTime);
      });
      xField.appendChild(xRange);

      const yField = document.createElement('div');
      yField.className = 'field';
      yField.innerHTML = `<span class="field-label">عمودی (Y)</span>`;
      const yRange = document.createElement('input');
      yRange.className = 'range-input';
      yRange.type = 'range';
      yRange.min = '14';
      yRange.max = '76';
      yRange.value = String(layer.y);
      yRange.addEventListener('input', () => {
        layer.y = parseFloat(yRange.value);
        scheduleSave();
        renderFrame(state.currentTime);
      });
      yField.appendChild(yRange);

      xyRow.append(xField, yField);
      card.append(top, mField, posRow, sField, xyRow);
      layersListEl.appendChild(card);
    });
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
      const lc = (slide.layers || []).length;
      idxRow.innerHTML = `<span>اسلاید ${idx + 1} (${lc} المان)</span><span class="slide-dur-chip">${Number(slide.duration).toFixed(1)}s</span>`;

      const controls = document.createElement('div');
      controls.className = 'slide-controls';

      const mkBtn = (txt, cls, disabled, fn) => {
        const b = document.createElement('button');
        b.className = cls;
        b.type = 'button';
        b.textContent = txt;
        b.disabled = !!disabled;
        b.addEventListener('click', fn);
        return b;
      };

      controls.append(
        mkBtn('↑', 'btn btn-sm', idx === 0, () => {
          [state.slides[idx - 1], state.slides[idx]] = [state.slides[idx], state.slides[idx - 1]];
          state.selectedIndex = idx - 1;
          scheduleSave(); renderSlidesList(); renderLayersList(); renderFrame(state.currentTime);
        }),
        mkBtn('↓', 'btn btn-sm', idx === state.slides.length - 1, () => {
          [state.slides[idx + 1], state.slides[idx]] = [state.slides[idx], state.slides[idx + 1]];
          state.selectedIndex = idx + 1;
          scheduleSave(); renderSlidesList(); renderLayersList(); renderFrame(state.currentTime);
        }),
        mkBtn('المان‌ها', 'btn btn-turquoise btn-sm', false, () => {
          jumpToSlide(idx);
          document.querySelector('.tab-btn[data-tab="layers"]').click();
        }),
        mkBtn('حذف', 'btn btn-danger btn-sm', state.slides.length <= 1, () => {
          state.slides.splice(idx, 1);
          state.selectedIndex = Math.max(0, Math.min(state.selectedIndex, state.slides.length - 1));
          scheduleSave(); renderSlidesList(); renderLayersList(); renderFrame(state.currentTime);
        })
      );

      meta.append(idxRow, controls);
      head.append(thumb, meta);

      const row = document.createElement('div');
      row.className = 'row-2';

      const badgeField = document.createElement('div');
      badgeField.className = 'field';
      badgeField.innerHTML = `<label class="field-label">برچسب بالا</label>`;
      const badgeInput = document.createElement('input');
      badgeInput.className = 'input';
      badgeInput.value = slide.badge || '';
      badgeInput.addEventListener('input', () => {
        slide.badge = badgeInput.value;
        scheduleSave(); renderFrame(state.currentTime);
      });
      badgeField.appendChild(badgeInput);

      const durField = document.createElement('div');
      durField.className = 'field';
      durField.innerHTML = `<label class="field-label">مدت (ثانیه)</label>`;
      const durInput = document.createElement('input');
      durInput.className = 'input';
      durInput.type = 'number'; durInput.step = '0.1'; durInput.min = '0.8'; durInput.max = '60'; durInput.dir = 'ltr';
      durInput.value = String(slide.duration);
      durInput.addEventListener('input', () => {
        const v = parseFloat(durInput.value);
        if (!Number.isNaN(v) && v >= 0.8) {
          slide.duration = Math.min(60, Math.round(v * 10) / 10);
          idxRow.querySelector('.slide-dur-chip').textContent = `${slide.duration.toFixed(1)}s`;
          scheduleSave(); renderFrame(state.currentTime);
        }
      });
      durField.appendChild(durInput);
      row.append(badgeField, durField);

      const styleRow = document.createElement('div');
      styleRow.className = 'row-2';

      const camField = document.createElement('div');
      camField.className = 'field';
      camField.innerHTML = `<label class="field-label">حرکت و چیدمان عکس</label>`;
      const camSel = document.createElement('select');
      camSel.className = 'select';
      CAMERA_PRESETS.forEach((cp) => {
        const o = document.createElement('option');
        o.value = cp.id; o.textContent = cp.label; o.selected = slide.camera === cp.id;
        camSel.appendChild(o);
      });
      camSel.addEventListener('change', () => {
        slide.camera = camSel.value;
        scheduleSave(); renderFrame(state.currentTime);
      });
      camField.appendChild(camSel);

      const txtField = document.createElement('div');
      txtField.className = 'field';
      txtField.innerHTML = `<label class="field-label">افکت متن زیرنویس</label>`;
      const txtSel = document.createElement('select');
      txtSel.className = 'select';
      TEXT_STYLES.forEach((ts) => {
        const o = document.createElement('option');
        o.value = ts.id; o.textContent = ts.label; o.selected = slide.textStyle === ts.id;
        txtSel.appendChild(o);
      });
      txtSel.addEventListener('change', () => {
        slide.textStyle = txtSel.value;
        scheduleSave(); renderFrame(state.currentTime);
      });
      txtField.appendChild(txtSel);
      styleRow.append(camField, txtField);

      const capField = document.createElement('div');
      capField.className = 'field';
      capField.innerHTML = `<label class="field-label">متن زیرنویس</label>`;
      const capInput = document.createElement('textarea');
      capInput.className = 'textarea';
      capInput.value = slide.caption || '';
      capInput.addEventListener('input', () => {
        slide.caption = capInput.value;
        scheduleSave(); renderFrame(state.currentTime);
      });
      capField.appendChild(capInput);

      card.append(head, row, styleRow, capField);
      slidesListEl.appendChild(card);
    });
  }

  // Real chunked Android MediaStore save (NO FAKE "ذخیره شد"!)
  function uint8ToBase64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  async function saveBlobSmart(blob, fileName, mimeType, onProgress) {
    if (hasNativeBridge()) {
      let startObj;
      try {
        startObj = JSON.parse(window.JonoobYarMedia.beginSave(fileName, mimeType));
      } catch (e) {
        return { ok: false, error: 'خطا در شروع ذخیره بومی: ' + e.message, native: true };
      }
      if (!startObj || !startObj.ok) {
        return { ok: false, error: (startObj && startObj.error) || 'خطا در ایجاد فایل در گالری', native: true };
      }

      const CHUNK_SIZE = 196608; // ~192KB binary per bridge call (well under WebView limits)
      const total = blob.size;
      let offset = 0;
      while (offset < total) {
        const slice = blob.slice(offset, offset + CHUNK_SIZE);
        const ab = await slice.arrayBuffer();
        const b64 = uint8ToBase64(new Uint8Array(ab));
        let cRes;
        try {
          cRes = JSON.parse(window.JonoobYarMedia.appendChunk(b64));
        } catch (e) {
          window.JonoobYarMedia.abortSave();
          return { ok: false, error: 'خطا در نوشتن داده: ' + e.message, native: true };
        }
        if (!cRes || !cRes.ok) {
          window.JonoobYarMedia.abortSave();
          return { ok: false, error: (cRes && cRes.error) || 'خطا در نوشتن تکه فایل', native: true };
        }
        offset += slice.size;
        if (onProgress) onProgress(Math.min(1, offset / Math.max(1, total)));
      }

      let finObj;
      try {
        finObj = JSON.parse(window.JonoobYarMedia.finishSave());
      } catch (e) {
        return { ok: false, error: 'خطا در نهایی‌سازی فایل: ' + e.message, native: true };
      }
      if (!finObj || !finObj.ok) {
        return { ok: false, error: (finObj && finObj.error) || 'خطا در ثبت نهایی در MediaStore', native: true };
      }
      return { ok: true, uri: finObj.uri, path: finObj.path, mimeType: finObj.mimeType || mimeType, native: true };
    }

    // Browser fallback
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
    return { ok: true, path: fileName, uri: '', mimeType, native: false };
  }

  function showSaveFeedback(res, label) {
    if (res.ok && res.native) {
      state.lastSaved = res;
      exportResultNotice.className = 'audio-info ok';
      exportResultNotice.innerHTML = `✅ ${label} با موفقیت در گالری ذخیره شد!<br>مسیر: <strong dir="ltr">${res.path}</strong>`;
      shareLastBtn.style.display = res.uri ? 'inline-flex' : 'none';
      showToast(`ذخیره شد: ${res.path}`);
    } else if (res.ok && !res.native) {
      exportResultNotice.className = 'audio-info ok';
      exportResultNotice.innerHTML = `⬇️ فایل در مرورگر دانلود شد: <strong dir="ltr">${res.path}</strong>`;
      shareLastBtn.style.display = 'none';
      showToast('فایل در مرورگر دانلود شد');
    } else {
      exportResultNotice.className = 'audio-info err';
      exportResultNotice.innerHTML = `❌ ذخیره ناموفق بود:<br>${res.error}`;
      shareLastBtn.style.display = 'none';
      showToast('خطا در ذخیره فایل!');
    }
  }

  shareLastBtn.addEventListener('click', () => {
    if (!hasNativeBridge() || !state.lastSaved || !state.lastSaved.uri) return;
    try {
      const r = JSON.parse(window.JonoobYarMedia.shareMedia(state.lastSaved.uri, state.lastSaved.mimeType));
      if (!r.ok) showToast('خطا در اشتراک‌گذاری: ' + r.error);
    } catch (e) {
      showToast('خطا در باز کردن منوی اشتراک‌گذاری');
    }
  });

  function exportCoverPng() {
    renderFrame(state.currentTime);
    canvas.toBlob(async (blob) => {
      if (!blob) { showToast('خطا در ساخت کاور PNG'); return; }
      const fname = `jonoobyar-cover-${Date.now()}.png`;
      const res = await saveBlobSmart(blob, fname, 'image/png');
      showSaveFeedback(res, 'کاور PNG (۱۰۸۰×۱۹۲۰)');
    }, 'image/png');
  }

  async function exportSrt() {
    const timeline = getSlideTimeline();
    const blocks = timeline.map((item, idx) => {
      const text = (item.slide.caption || item.slide.badge || '').trim() || `اسلاید ${idx + 1}`;
      return `${idx + 1}\n${formatSrtTime(item.start)} --> ${formatSrtTime(item.end)}\n${text}`;
    });
    const blob = new Blob(['\uFEFF' + blocks.join('\n\n') + '\n'], { type: 'application/x-subrip;charset=utf-8' });
    const fname = `jonoobyar-subtitles-${Date.now()}.srt`;
    const res = await saveBlobSmart(blob, fname, 'application/x-subrip');
    showSaveFeedback(res, 'فایل زیرنویس SRT');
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
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(mime)) return mime;
    }
    return '';
  }

  async function exportVideo() {
    if (state.isExporting) return;
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      exportResultNotice.className = 'audio-info err';
      exportResultNotice.textContent = '❌ دستگاه شما از ضبط MediaRecorder پشتیبانی نمی‌کند.';
      showToast('پشتیبانی نشد');
      return;
    }

    pausePlayback();
    const mime = pickBestRecorderMime();
    const ext = mime && mime.startsWith('video/mp4') ? 'mp4' : 'webm';
    const total = getTotalDuration();

    state.isExporting = true;
    exportAbortFlag = false;
    exportVideoBtn.disabled = true;
    shareLastBtn.style.display = 'none';
    exportResultNotice.className = 'audio-info';
    exportResultNotice.textContent = 'در حال ضبط فریم‌ها... لطفاً صفحه را نبندید.';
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

    const opts = { videoBitsPerSecond: 4800000 };
    if (mime) opts.mimeType = mime;
    let recorder;
    try { recorder = new MediaRecorder(stream, opts); }
    catch (_) { recorder = new MediaRecorder(stream); }
    activeRecorder = recorder;

    const chunks = [];
    recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
    const donePromise = new Promise((resolve) => { recorder.onstop = () => resolve(); });

    renderFrame(0);
    recorder.start(250);
    if (exportAudioSrc) exportAudioSrc.start(0, 0);

    const startWall = performance.now();
    await new Promise((resolve) => {
      function step(now) {
        if (exportAbortFlag) { resolve(); return; }
        const elapsed = (now - startWall) / 1000;
        const clamped = Math.min(total, elapsed);
        state.currentTime = clamped;
        renderFrame(clamped);
        const pct = Math.min(100, Math.round((clamped / total) * 85));
        exportPercentText.textContent = `${pct}%`;
        exportProgressFill.style.width = `${pct}%`;
        if (elapsed >= total) resolve();
        else setTimeout(() => requestAnimationFrame(step), 1000 / EXPORT_FPS);
      }
      requestAnimationFrame(step);
    });

    if (exportAudioSrc) { try { exportAudioSrc.stop(); } catch (_) {} exportAudioSrc.disconnect(); }
    if (recorder.state !== 'inactive') recorder.stop();
    await donePromise;

    if (exportAbortFlag) {
      state.isExporting = false;
      activeRecorder = null;
      exportVideoBtn.disabled = false;
      exportProgressBox.classList.remove('active');
      exportResultNotice.className = 'audio-info';
      exportResultNotice.textContent = 'ضبط لغو شد.';
      return;
    }

    const finalMime = recorder.mimeType || mime || `video/${ext}`;
    const finalExt = finalMime.includes('mp4') ? 'mp4' : 'webm';
    const blob = new Blob(chunks, { type: finalMime });
    const filename = `jonoobyar-reel-${Date.now()}.${finalExt}`;

    exportStatusText.textContent = hasNativeBridge() ? 'در حال ذخیره در گالری (MediaStore)...' : 'در حال دانلود...';
    const res = await saveBlobSmart(blob, filename, finalMime, (p) => {
      const pct = 85 + Math.round(p * 15);
      exportPercentText.textContent = `${pct}%`;
      exportProgressFill.style.width = `${pct}%`;
    });

    state.isExporting = false;
    activeRecorder = null;
    exportVideoBtn.disabled = false;
    exportProgressBox.classList.remove('active');
    showSaveFeedback(res, `ویدیوی ریل (${(blob.size / (1024 * 1024)).toFixed(2)} MB • ${finalExt.toUpperCase()})`);
  }

  cancelExportBtn.addEventListener('click', () => {
    exportAbortFlag = true;
    if (activeRecorder && activeRecorder.state !== 'inactive') {
      try { activeRecorder.stop(); } catch (_) {}
    }
  });

  // Wire UI Events
  stickerUploadInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const dataUrl = await new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => resolve(null);
      r.readAsDataURL(file);
    });
    if (dataUrl) {
      const slide = state.slides[state.selectedIndex];
      slide.layers = slide.layers || [];
      slide.layers.push({
        id: `custom-${Date.now()}`,
        type: 'custom',
        imgSrc: dataUrl,
        x: 50, y: 38, size: 1.15, motion: 'spin_in'
      });
      await preloadAllImages();
      renderLayersList();
      scheduleSave();
      showToast('استیکر PNG دلخواه اضافه شد');
    }
    stickerUploadInput.value = '';
  });

  galleryInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    for (const file of files) {
      const dataUrl = await new Promise((resolve) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => resolve(null);
        r.readAsDataURL(file);
      });
      if (dataUrl) {
        state.slides.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          badge: 'جنوب‌یار',
          caption: 'متن کوتاه و جذاب این اسلاید',
          duration: 3.5,
          camera: 'smooth_zoom_in',
          textStyle: 'pop_badge',
          imgSrc: dataUrl,
          isStarter: false,
          layers: []
        });
      }
    }
    state.selectedIndex = state.slides.length - 1;
    await preloadAllImages();
    renderSlidesList();
    renderLayersList();
    jumpToSlide(state.selectedIndex);
    scheduleSave();
    showToast(`${files.length} تصویر اضافه شد`);
    galleryInput.value = '';
  });

  addBlankSlideBtn.addEventListener('click', async () => {
    state.slides.push({
      id: `blank-${Date.now()}`,
      badge: 'نکته تازه',
      caption: 'تیتر کلیدی جدید',
      duration: 3.5,
      camera: 'split_card',
      textStyle: 'slide_mask',
      imgSrc: makeBlankSlideSvg(state.slides.length),
      isStarter: true,
      layers: [{ id: `l-${Date.now()}`, type: 'star', x: 78, y: 26, size: 0.9, motion: 'spin_in' }]
    });
    state.selectedIndex = state.slides.length - 1;
    await preloadAllImages();
    renderSlidesList();
    renderLayersList();
    jumpToSlide(state.selectedIndex);
    scheduleSave();
  });

  resetDemoBtn.addEventListener('click', async () => {
    pausePlayback();
    state.slides = createStarterSlides();
    state.selectedIndex = 0;
    state.currentTime = 0;
    await preloadAllImages();
    renderSlidesList();
    renderLayersList();
    renderFrame(0.5);
    scheduleSave();
    showToast('۴ اسلاید نمونه موشن‌دار بازگردانی شد');
  });

  audioInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const ab = await file.arrayBuffer();
      const decoded = await ensureAudioCtx().decodeAudioData(ab.slice(0));
      state.audio = { name: file.name, duration: decoded.duration, buffer: decoded };
      audioBadge.textContent = formatMMSS(decoded.duration);
      audioInfo.className = 'audio-info ok';
      audioInfo.innerHTML = `فایل: <strong>${file.name}</strong><br>مدت واقعی: <strong>${decoded.duration.toFixed(2)} ثانیه</strong>`;
      clearAudioBtn.disabled = false;
      syncDurationsToAudio('smart');
    } catch (_) {
      showToast('خواندن فایل صوتی انجام نشد');
    }
    audioInput.value = '';
  });

  clearAudioBtn.addEventListener('click', () => {
    stopPreviewAudio();
    state.audio = { name: '', duration: 0, buffer: null };
    audioBadge.textContent = 'بدون صدا';
    audioInfo.className = 'audio-info';
    audioInfo.textContent = 'فایل صوتی حذف شد.';
    clearAudioBtn.disabled = true;
  });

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
    scheduleSave(); renderSlidesList(); renderFrame(state.currentTime);
    showToast(`هماهنگ شد با ${targetDur.toFixed(1)} ثانیه`);
  }

  syncAudioSmartBtn.addEventListener('click', () => syncDurationsToAudio('smart'));
  syncAudioEvenBtn.addEventListener('click', () => syncDurationsToAudio('even'));

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add('active');
      if (btn.dataset.tab === 'layers') renderLayersList();
    });
  });

  transitionSelect.addEventListener('change', () => { state.settings.transition = transitionSelect.value; scheduleSave(); renderFrame(state.currentTime); });
  ambWindLines.addEventListener('change', () => { state.settings.ambient.windLines = ambWindLines.checked; scheduleSave(); renderFrame(state.currentTime); });
  ambParticles.addEventListener('change', () => { state.settings.ambient.particles = ambParticles.checked; scheduleSave(); renderFrame(state.currentTime); });
  ambLightLeak.addEventListener('change', () => { state.settings.ambient.lightLeak = ambLightLeak.checked; scheduleSave(); renderFrame(state.currentTime); });
  ambWavesBottom.addEventListener('change', () => { state.settings.ambient.wavesBottom = ambWavesBottom.checked; scheduleSave(); renderFrame(state.currentTime); });
  ambGeometric.addEventListener('change', () => { state.settings.ambient.geometric = ambGeometric.checked; scheduleSave(); renderFrame(state.currentTime); });

  document.querySelectorAll('#accentGroup .swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.accent = btn.dataset.value;
      applySettingsToUI(); scheduleSave(); renderFrame(state.currentTime);
    });
  });

  footerTagInput.addEventListener('input', () => { state.settings.footerTag = footerTagInput.value; scheduleSave(); renderFrame(state.currentTime); });
  toggleProgress.addEventListener('change', () => { state.settings.showProgress = toggleProgress.checked; scheduleSave(); renderFrame(state.currentTime); });
  toggleGrain.addEventListener('change', () => { state.settings.showGrain = toggleGrain.checked; scheduleSave(); renderFrame(state.currentTime); });
  toggleBadge.addEventListener('change', () => { state.settings.showBadge = toggleBadge.checked; scheduleSave(); renderFrame(state.currentTime); });
  togglePhotoShake.addEventListener('change', () => { state.settings.photoShake = togglePhotoShake.checked; scheduleSave(); renderFrame(state.currentTime); });

  playPauseBtn.addEventListener('click', togglePlay);
  prevSlideBtn.addEventListener('click', () => jumpToSlide(Math.max(0, state.selectedIndex - 1)));
  nextSlideBtn.addEventListener('click', () => jumpToSlide(Math.min(state.slides.length - 1, state.selectedIndex + 1)));
  timelineScrubber.addEventListener('input', () => {
    state.currentTime = parseFloat(timelineScrubber.value) || 0;
    const info = findSlideAtTime(state.currentTime);
    if (info && info.index !== state.selectedIndex) {
      state.selectedIndex = info.index;
      renderSlidesList();
      renderLayersList();
    }
    renderFrame(state.currentTime);
    if (state.isPlaying) startPreviewAudio(state.currentTime);
  });

  exportVideoBtn.addEventListener('click', exportVideo);
  exportCoverBtn.addEventListener('click', exportCoverPng);
  exportSrtBtn.addEventListener('click', exportSrt);
  quickCoverBtn.addEventListener('click', exportCoverPng);
  quickSrtBtn.addEventListener('click', exportSrt);

  if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
    let lastBack = 0;
    window.Capacitor.Plugins.App.addListener('backButton', () => {
      if (state.isPlaying) { pausePlayback(); return; }
      const now = Date.now();
      if (now - lastBack < 2000) window.Capacitor.Plugins.App.exitApp();
      else { lastBack = now; showToast('برای خروج دوباره دکمه بازگشت را بزنید'); }
    });
  }

  // Boot
  loadSavedDraft();
  updateBridgeBadge();
  applySettingsToUI();
  renderStickerPalette();
  renderSlidesList();
  renderLayersList();
  state.currentTime = 0.55;
  preloadAllImages();
})();
