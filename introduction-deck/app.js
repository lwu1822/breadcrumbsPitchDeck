(() => {
  'use strict';

  const STAGE_W = 906.6667;
  const STAGE_H = 510;

  const SLIDE_META = [
    { title: 'Cover', note: 'Location marker & breadcrumbs trail' },
    { title: 'Meet the Team', note: 'Team roster' },
    { title: 'Coaches', note: 'Ish Lane & Scott Little' },
    { title: '~17,000 Athletes', note: 'Counter + hand-drawn underline' },
    { title: 'UCLA becomes a city', note: 'Drone footage + amenities' },
    { title: "It’s All Temporary.", note: 'Drone footage + card morph' },
    { title: 'Standard GPS tools fail', note: 'Auto color → greyscale' },
    { title: 'Why GPS fails', note: 'Apps animate up + click-to-reveal' },
    { title: 'Athletes still need a tool', note: 'Magic Move intro' },
    { title: 'Tasha Danvers', note: 'British Olympic bronze medallist' },
    { title: 'Prince Moses Mumba', note: '2x Zambian Olympian' },
    { title: 'Heather Abrams-Shintaku', note: 'Olympic Technology PM' },
    { title: 'Our Solution', note: 'Expanding orange square reveal' },
    { title: 'Breadcrumbs App Preview', note: 'Magic Move logo + phone slots' },
    { title: 'What’s so special?', note: 'Two key features overview' },
    { title: '01 Interactive Map', note: 'Feature 01 preview' },
    { title: '02 Landmark Navigation', note: 'Feature 02 preview' },
    { title: 'How it works', note: 'Orange section opener' },
    { title: 'Verified staff pin locations', note: '5 village category pins' },
    { title: 'Navigate village locations', note: 'Live village map navigation video' },
    { title: 'Like Google Map pins', note: 'Single pin navigation model' },
    { title: 'Larger & organized scale', note: 'Breadcrumbs multi-pin curved route' },
    { title: '50% of the way...', note: 'The indoor last-mile gap' },
    { title: 'The Breadcrumbs', note: 'Pins paired with breadcrumbs' },
    { title: 'Verified Staff Leave Breadcrumbs', note: 'Staff drop visual crumbs' },
    { title: 'Athletes can follow them', note: 'Marker trail + landmark photos' },
    { title: 'Why Breadcrumbs?', note: 'Visual confidence & easy setup' },
    { title: 'Let’s Imagine! — Alex Rivers', note: 'Dreamy fade into athlete persona', section: 'User Journey' },
    { title: 'Arriving in LA', note: 'Split video: landing & dining craving', section: 'User Journey' },
    { title: 'Athlete Onboarding', note: 'Signing in during Village ride', section: 'User Journey' },
    { title: 'Navigate to Village Cafe', note: 'Finding dining hall on campus', section: 'User Journey' },
    { title: 'Use Breadcrumbs for Ramp', note: 'Following indoor visual breadcrumbs', section: 'User Journey' },
    { title: 'Enjoy Your Meal', note: 'Phone slides away in dining hall', section: 'User Journey' },
    { title: 'Send Breadcrumbs to Friends', note: 'Sharing custom breadcrumbs with friends', section: 'User Journey' },
    { title: 'Let’s go behind the scenes!', note: 'Pixel wash in + curtain rise to Evidence', section: 'Behind the Scenes' },
    { title: 'Competitive Analysis & Differentiation', note: 'Village fit; design scope and documented support', section: 'Evidence' },
    { title: 'Underlying Data, Technology & Privacy', note: 'Responsible data, privacy and appropriate access', section: 'Evidence' },
    { title: 'Start Specific. Then Scale.', note: 'Animated TAM / SAM / SOM market rings', section: 'Market & Business' },
    { title: 'Free for Users. Paid for by Venues.', note: 'B2B2C institutional subscription flow', section: 'Market & Business' },
    { title: 'Simple Annual Pricing', note: 'Essential, Professional & Enterprise tiers', section: 'Market & Business' },
    { title: 'Lean Operating Costs', note: 'Maps API, encrypted storage & core ops', section: 'Financials' },
    { title: 'Path to Profitability at 20 Venues.', note: 'Animated Revenue vs. Costs growth chart', section: 'Financials' },
    { title: 'Beyond the Games', note: 'LA28 wave in + advancing perspective breadcrumb path', section: 'Beyond the Games' },
    { title: 'Campus Events — Instagram Story', note: 'Campus bg -> click reveals Instagram directions video', section: 'Beyond the Games' },
    { title: 'Campus Events — Key Benefits', note: 'Video shifts left + click through 3 benefits', section: 'Beyond the Games' },
    { title: 'Beyond — Airports', note: 'Navigating sprawling terminals & gates', section: 'Beyond the Games' },
    { title: 'Beyond — Conferences', note: 'Navigating convention halls & sessions', section: 'Beyond the Games' },
    { title: 'Beyond — Shopping Malls', note: 'Navigating multi-level retail complexes', section: 'Beyond the Games' },
    { title: 'Beyond — Music Festivals', note: 'Navigating outdoor stages & temporary setups', section: 'Beyond the Games' },
    { title: 'Breadcrumbs — Any Space or Event', note: 'Click crosses out Village tagline -> universal tagline', section: 'Beyond the Games' },
    { title: 'Thank You!', note: 'Colorful LA28 wave masked inside THANK YOU!', section: 'Closing' },
    { title: 'Breadcrumbs — Closing Loop', note: '10s cover -> upward app phone carousel loop for Q&A', section: 'Closing' },
    { title: 'Real-World Implementation & Operational Feasibility', note: 'Permissions, content ownership and maintenance', section: 'Q&A', backup: true },
    { title: 'Key Risks & Mitigation Strategies', note: 'Safeguards, accountable owners and residual risks', section: 'Q&A', backup: true },
  ];

  // Purpose-grouped scene mapping (physical transitions happen ONLY across different scenes)
  // 0: Cover | 1: People | 2: Scale | 3: Village Video | 4: GPS Fail | 5: Quotes
  // 6: Our Solution (Orange) | 7: Key Features | 8: How It Works (Orange)
  // 9: Pinning | 10: GMaps Compare | 11: 50% Gap | 12: Breadcrumbs Story | 13: Why Breadcrumbs
  // 14: Let's Imagine (Pink) | 15: Split Arrival | 16: Alex's Journey
  // 17: Behind the Scenes (Blue) | 18: Evidence | 19: Market & Business | 20: Financials
  // 21: Beyond the Games (White) | 22: Campus Events & Benefits | 23: Real-World Venues
  // 24: Tagline Evolution | 25: Thank You (Masked Wave) | 26: Closing Q&A Loop | 27: Q&A Backups
  const SLIDE_TO_SCENE = [
    0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 5, 5,
    6, 6, 6, 7, 7, 8, 9, 9, 10, 10, 11, 12, 12, 12, 13,
    14, 15, 16, 16, 16, 16, 16,
    17,
    18, 18,
    19, 19, 19,
    20, 20,
    21,
    22, 22,
    23, 23, 23, 23,
    24,
    25,
    26,
    27, 27,
  ];

  const DARK_FOOTER_SLIDES = new Set([12, 13, 14, 17, 27, 34, 42]);
  const MINIMAL_FOOTER_SLIDES = new Set([29, 30, 31, 32, 33]);
  const HIDE_FOOTER_SLIDES = new Set([43, 44, 45, 46, 47, 48, 51]);

  const SCENE_ANIM_CLASSES = [
    'is-entering',
    'is-leaving',
    'anim-enter-push-left',
    'anim-leave-push-left',
    'anim-enter-push-right',
    'anim-leave-push-right',
    'anim-enter-push-up',
    'anim-leave-push-up',
    'anim-enter-push-down',
    'anim-leave-push-down',
    'anim-enter-wipe-left',
    'anim-leave-wipe-left',
    'anim-enter-wipe-right',
    'anim-leave-wipe-right',
    'anim-enter-wave-left',
    'anim-leave-wave-left',
    'anim-enter-wave-right',
    'anim-leave-wave-right',
    'anim-enter-wash-left',
    'anim-leave-wash-left',
    'anim-enter-wash-right',
    'anim-leave-wash-right',
    'anim-enter-square-expand',
    'anim-leave-square-expand',
    'anim-enter-square-collapse',
    'anim-leave-square-collapse',
    'anim-enter-dreamy-fade',
    'anim-leave-dreamy-fade',
    'anim-enter-curtain-up',
    'anim-leave-curtain-up',
    'anim-enter-curtain-down',
    'anim-leave-curtain-down',
  ];

  // DOM References
  const viewport = document.getElementById('deckViewport');
  const stageShell = document.getElementById('stageShell');
  const progressBar = document.getElementById('progressBar');
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const slides = Array.from(document.querySelectorAll('.slide'));
  const slideWashCanvas = document.getElementById('slideWashCanvas');
  const slideWashCtx = slideWashCanvas.getContext('2d');
  const la28WaveOverlay = document.getElementById('la28WaveOverlay');
  const la28WaveVideo = document.getElementById('la28WaveVideo');
  const totalSlides = slides.length;
  const mainSlideIndices = slides.flatMap((slide, index) => (slide.dataset.backup === 'true' ? [] : [index]));
  const backupSlideIndices = slides.flatMap((slide, index) => (slide.dataset.backup === 'true' ? [index] : []));
  const lastMainIndex = mainSlideIndices[mainSlideIndices.length - 1];

  // Persistent layers inside scenes
  const droneVideo = document.getElementById('droneVideo');
  const cityMorphCard = document.getElementById('cityMorphCard');
  const magicNeedLayer = document.getElementById('magicNeedLayer');
  const solutionBrandLayer = document.getElementById('solutionBrandLayer');
  const featuresPhoneStage = document.getElementById('featuresPhoneStage');
  const pinningSharedLayer = document.getElementById('pinningSharedLayer');
  const gmapsSharedLayer = document.getElementById('gmapsSharedLayer');
  const crumbsPhoneLayer = document.getElementById('crumbsPhoneLayer');

  // Slide 27: Athletes follow breadcrumbs trail
  const followMarkerWrap = document.getElementById('followMarkerWrap');
  const followCrumbs = [
    document.getElementById('followCrumb0'),
    document.getElementById('followCrumb1'),
    document.getElementById('followCrumb2'),
  ];
  const followSteps = [
    document.getElementById('followStep0'),
    document.getElementById('followStep1'),
    document.getElementById('followStep2'),
  ];

  // Slide 1 & Slide 46 (Closing Cover): Cover trail elements
  const COVER_INSTANCES = {
    0: {
      markerWrap: document.getElementById('coverMarkerWrap'),
      crumbs: [
        document.getElementById('coverCrumb0'),
        document.getElementById('coverCrumb1'),
        document.getElementById('coverCrumb2'),
      ],
    },
    51: {
      markerWrap: document.getElementById('outroCoverMarkerWrap'),
      crumbs: [
        document.getElementById('outroCoverCrumb0'),
        document.getElementById('outroCoverCrumb1'),
        document.getElementById('outroCoverCrumb2'),
      ],
    },
  };

  // Slide 4: Counter + hand-drawn stroke
  const athleteCounterEl = document.getElementById('athleteCounter');
  const athletesUnderlineTarget = document.getElementById('athletesUnderlineTarget');

  // Slides 7 & 8: GPS auto color -> grey & compact detail build
  const gpsIconsRow = document.getElementById('gpsIconsRow');
  const gpsPoint2 = document.getElementById('gpsPoint2');

  // Slide 23: 50% of the way click-to-reveal questions
  const fiftyBody = document.getElementById('fiftyBody');

  // Slide 27: Why Breadcrumbs? click-to-reveal second point
  const whyPoint2 = document.getElementById('whyPoint2');

  // Slide 33: Enjoy Your Meal side-cannon confetti canvas
  const mealConfettiCanvas = document.getElementById('mealConfettiCanvas');
  const mealConfettiCtx = mealConfettiCanvas ? mealConfettiCanvas.getContext('2d') : null;

  // Slides 36–37: Evidence — Lily square PiP video overlays (1.5x + boosted audio)
  const LILY_PIP_ENTRIES = [
    {
      slideIndex: 35,
      pip: document.getElementById('lilyCompPip'),
      video: document.getElementById('videoLilyComp'),
      wired: false,
    },
    {
      slideIndex: 36,
      pip: document.getElementById('lilyDataPip'),
      video: document.getElementById('videoLilyData'),
      wired: false,
    },
  ];

  // Slides 39 & 43: Market & Break-Even animated counters
  const marketTamVal = document.getElementById('marketTamVal');
  const marketSomVal = document.getElementById('marketSomVal');
  const breakEvenCounter = document.getElementById('breakEvenCounter');

  // Slide 44: Beyond the Games perspective breadcrumb path
  const beyondCrumbs = [
    document.getElementById('beyondCrumb0'),
    document.getElementById('beyondCrumb1'),
    document.getElementById('beyondCrumb2'),
  ];

  // Slides 45–46: Beyond the Games Campus Events (IG reveal + 3 click-through benefits)
  const beyondEventsShared = document.getElementById('beyondEventsShared');
  const videoBeyondIg = document.getElementById('videoBeyondIg');
  const beyondBenefits = [
    document.getElementById('beyondBenefit0'),
    document.getElementById('beyondBenefit1'),
    document.getElementById('beyondBenefit2'),
  ];

  // Slide 51: Tagline cross-out & replacement (141:2082 -> 141:2102)
  const slideTaglineShift = document.getElementById('slideTaglineShift');

  // Slide 53: Closing Q&A ambient loop (10s cover <-> upward phone carousel)
  const slideCoverOutro = document.getElementById('slideCoverOutro');
  const outroCarouselTrack = document.getElementById('outroCarouselTrack');
  const outroCarouselVideos = Array.from(document.querySelectorAll('.outro-carousel-video'));

  // Embedded Phone & Story Videos (auto-played on active slide, paused off-screen)
  const PHONE_VIDEOS = [
    { el: document.getElementById('videoMapOverview'), slides: [15], scene: 7 },
    { el: document.getElementById('videoLandmarkNav'), slides: [16], scene: 7 },
    { el: document.getElementById('videoPinningLocations'), slides: [18], scene: 9 },
    { el: document.getElementById('videoPinningNav'), slides: [19], scene: 9 },
    { el: document.getElementById('videoGmapsNav'), slides: [20, 21], scene: 10 },
    { el: document.getElementById('videoStaffBreadcrumbs'), slides: [24], scene: 12 },
    { el: document.getElementById('videoAthletesFollow'), slides: [25], scene: 12 },
    { el: document.getElementById('videoPlaneLanding'), slides: [28], scene: 15 },
    { el: document.getElementById('videoYummyFood'), slides: [28], scene: 15 },
    { el: document.getElementById('videoStoryOnboarding'), slides: [29], scene: 16 },
    { el: document.getElementById('videoStoryNavigation'), slides: [30], scene: 16 },
    { el: document.getElementById('videoStoryBreadcrumbs'), slides: [31], scene: 16 },
    { el: document.getElementById('videoStorySendFriends'), slides: [33], scene: 16 },
    { el: document.getElementById('videoThankYouWave'), slides: [50], scene: 25 },
  ];

  // HUD & Overview
  const slideFooter = document.getElementById('slideFooter');
  const presenterHud = document.getElementById('presenterHud');
  const hudSection = document.getElementById('hudSection');
  const hudCounter = document.getElementById('hudCounter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const replayBtn = document.getElementById('replayBtn');
  const gridBtn = document.getElementById('gridBtn');
  const fsBtn = document.getElementById('fsBtn');
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const overviewClose = document.getElementById('overviewClose');

  // Runtime state
  let currentIndex = 0;
  let hasInitialized = false;
  let sceneTransitionTimerId = null;
  let crumbsGlideTimerId = null;
  let followResetTimerId = null;
  let footerThemeTimerId = null;
  let washRafId = null;
  let coverRafId = null;
  let outroLoopTimerId = null;
  let outroCarouselRafId = null;
  let beyondRafId = null;
  let followRafId = null;
  let counterRafId = null;
  let strokeTimerId = null;
  let bizCounterRafId = null;
  let mealConfettiRafId = null;
  let mealConfettiTimers = [];
  let lilyAudioCtx = null;
  let gpsTimerId = null;
  let gpsPoint2Revealed = false;
  let fiftyQuestionsRevealed = false;
  let whyPoint2Revealed = false;
  let beyondIgRevealed = false;
  let beyondBenefitStep = 0;
  let taglineShifted = false;
  let followStepIndex = 0;
  let followCurrentTx = 0;
  let hudIdleTimerId = null;
  let overviewOpen = false;
  let touchStartX = null;
  let touchStartY = null;

  /* ========================================================================
     1. Responsive 16:9 Stage Scaling
     ======================================================================== */
  function updateStageScale() {
    const isFullscreen = Boolean(document.fullscreenElement);
    viewport.classList.toggle('is-fullscreen', isFullscreen);

    const padX = isFullscreen ? 0 : 40;
    const padY = isFullscreen ? 0 : 40;
    const availW = Math.max(320, window.innerWidth - padX);
    const availH = Math.max(180, window.innerHeight - padY);
    const scale = Math.min(availW / STAGE_W, availH / STAGE_H);

    stageShell.style.transform = `scale(${scale.toFixed(5)})`;
  }

  /* ========================================================================
     2. Slide 1 — Cover Location Marker & Breadcrumb Stroke Choreographer
        - Marker glides smoothly to each breadcrumb (0 -> 1 -> 2 -> exit -> loop)
        - The breadcrumb it is currently moving to has a BLACK stroke
        - Once the marker moves off it, its stroke turns WHITE again
     ======================================================================== */
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function setTargetCrumb(crumbs, targetIdx) {
    crumbs.forEach((crumb, i) => {
      if (crumb) crumb.classList.toggle('is-target', i === targetIdx);
    });
  }

  function stopCoverAnimation() {
    if (coverRafId !== null) {
      cancelAnimationFrame(coverRafId);
      coverRafId = null;
    }
    Object.values(COVER_INSTANCES).forEach(({ crumbs }) => setTargetCrumb(crumbs, -1));
  }

  function startCoverAnimation(targetSlideIndex = 0) {
    stopCoverAnimation();
    const instance = COVER_INSTANCES[targetSlideIndex];
    if (!instance || !instance.markerWrap) return;
    const { markerWrap, crumbs } = instance;

    // Marker circle starts centered at x=14.62px (tx=0).
    // Breadcrumb centers: 238.25, 455.25, 672.25 => tx: 223.63, 440.63, 657.63
    const TX_START = 0;
    const TX_C0 = 223.63;
    const TX_C1 = 440.63;
    const TX_C2 = 657.63;
    const TX_EXIT = 945;
    const TX_REENTER = -44;

    // Timeline segments in milliseconds
    const INITIAL_HOLD = 450;
    const SEG_TO_C0 = 1550;
    const HOLD_C0 = 520;
    const SEG_TO_C1 = 1500;
    const HOLD_C1 = 520;
    const SEG_TO_C2 = 1500;
    const HOLD_C2 = 520;
    const SEG_EXIT = 1650;
    const SEG_REENTER = 800;

    const CYCLE_MS =
      SEG_TO_C0 +
      HOLD_C0 +
      SEG_TO_C1 +
      HOLD_C1 +
      SEG_TO_C2 +
      HOLD_C2 +
      SEG_EXIT +
      SEG_REENTER;

    const startTime = performance.now();

    function tick(now) {
      if (currentIndex !== targetSlideIndex) return;

      const elapsed = now - startTime;
      let tx = TX_START;
      let opacity = 1;
      let targetCrumb = -1;

      if (elapsed < INITIAL_HOLD) {
        tx = TX_START;
        opacity = 1;
        targetCrumb = 0; // Locked onto first breadcrumb as it prepares to move
      } else {
        let t = (elapsed - INITIAL_HOLD) % CYCLE_MS;

        if (t < SEG_TO_C0) {
          const p = easeInOutCubic(t / SEG_TO_C0);
          tx = TX_START + (TX_C0 - TX_START) * p;
          targetCrumb = 0;
        } else if ((t -= SEG_TO_C0) < HOLD_C0) {
          tx = TX_C0;
          targetCrumb = 0;
        } else if ((t -= HOLD_C0) < SEG_TO_C1) {
          const p = easeInOutCubic(t / SEG_TO_C1);
          tx = TX_C0 + (TX_C1 - TX_C0) * p;
          targetCrumb = 1; // Moved off Crumb 0 -> Crumb 0 turns white, Crumb 1 turns black
        } else if ((t -= SEG_TO_C1) < HOLD_C1) {
          tx = TX_C1;
          targetCrumb = 1;
        } else if ((t -= HOLD_C1) < SEG_TO_C2) {
          const p = easeInOutCubic(t / SEG_TO_C2);
          tx = TX_C1 + (TX_C2 - TX_C1) * p;
          targetCrumb = 2; // Moved off Crumb 1 -> Crumb 1 turns white, Crumb 2 turns black
        } else if ((t -= SEG_TO_C2) < HOLD_C2) {
          tx = TX_C2;
          targetCrumb = 2;
        } else if ((t -= HOLD_C2) < SEG_EXIT) {
          const raw = t / SEG_EXIT;
          const p = easeInOutCubic(raw);
          tx = TX_C2 + (TX_EXIT - TX_C2) * p;
          // Moved off Crumb 2 -> Crumb 2 turns white again
          targetCrumb = -1;
          opacity = raw > 0.72 ? Math.max(0, 1 - (raw - 0.72) / 0.28) : 1;
        } else {
          t -= SEG_EXIT;
          const raw = t / SEG_REENTER;
          const p = easeInOutCubic(raw);
          tx = TX_REENTER + (TX_START - TX_REENTER) * p;
          opacity = Math.min(1, raw * 1.6);
          targetCrumb = raw > 0.45 ? 0 : -1;
        }
      }

      markerWrap.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
      markerWrap.style.opacity = opacity.toFixed(3);
      setTargetCrumb(crumbs, targetCrumb);

      coverRafId = requestAnimationFrame(tick);
    }

    coverRafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     3. Slide 4 — Fast Ease-Out Counter (0 -> 17,000) + Hand-Drawn Underline
     ======================================================================== */
  function stopAthletesAnimation() {
    if (counterRafId !== null) {
      cancelAnimationFrame(counterRafId);
      counterRafId = null;
    }
    if (strokeTimerId !== null) {
      clearTimeout(strokeTimerId);
      strokeTimerId = null;
    }
    athleteCounterEl.classList.remove('is-settled');
    athletesUnderlineTarget.classList.remove('is-drawn');
  }

  function startAthletesAnimation(extraDelay = 0) {
    stopAthletesAnimation();

    const TARGET = 17000;
    const DURATION_MS = 2150;
    const DELAY_MS = 180 + extraDelay;
    const startTime = performance.now() + DELAY_MS;

    athleteCounterEl.textContent = '~0';

    // Trigger organic hand-drawn marker stroke right as the number slows into 17,000
    strokeTimerId = setTimeout(() => {
      if (currentIndex === 3) {
        athletesUnderlineTarget.classList.add('is-drawn');
      }
    }, DELAY_MS + 1350);

    function tick(now) {
      if (currentIndex !== 3) return;

      if (now < startTime) {
        counterRafId = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (now - startTime) / DURATION_MS);
      // Strong quintic ease-out: rockets up super fast, slows dramatically near 17,000
      const eased = 1 - Math.pow(1 - progress, 5);
      const val = progress >= 1 ? TARGET : Math.min(TARGET - 1, Math.floor(eased * TARGET));

      athleteCounterEl.textContent = `~${val.toLocaleString('en-US')}`;

      if (progress < 1) {
        counterRafId = requestAnimationFrame(tick);
      } else {
        athleteCounterEl.textContent = `~${TARGET.toLocaleString('en-US')}`;
        athleteCounterEl.classList.add('is-settled');
        counterRafId = null;
      }
    }

    counterRafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     3a. Slides 39 & 43 — Market TAM/SOM & Break-Even Animated Counters
     ======================================================================== */
  function stopBizCounters() {
    if (bizCounterRafId !== null) {
      cancelAnimationFrame(bizCounterRafId);
      bizCounterRafId = null;
    }
  }

  function startMarketCounters(extraDelay = 0) {
    stopBizCounters();
    if (!marketTamVal || !marketSomVal) return;

    const DURATION_MS = 1350;
    const DELAY_MS = 180 + extraDelay;
    const startTime = performance.now() + DELAY_MS;

    marketTamVal.textContent = '~$0M/yr';
    marketSomVal.textContent = '0';

    function tick(now) {
      if (currentIndex !== 37) return;
      if (now < startTime) {
        bizCounterRafId = requestAnimationFrame(tick);
        return;
      }

      const p = Math.min(1, (now - startTime) / DURATION_MS);
      const eased = 1 - Math.pow(1 - p, 4);
      const tam = p >= 1 ? 100 : Math.round(eased * 100);
      const som = p >= 1 ? 15678 : Math.round(eased * 15678);

      marketTamVal.textContent = `~$${tam}M/yr`;
      marketSomVal.textContent = som.toLocaleString('en-US');

      if (p < 1) {
        bizCounterRafId = requestAnimationFrame(tick);
      } else {
        bizCounterRafId = null;
      }
    }

    bizCounterRafId = requestAnimationFrame(tick);
  }

  function startBreakEvenCounter(extraDelay = 0) {
    stopBizCounters();
    if (!breakEvenCounter) return;

    const DURATION_MS = 1100;
    const DELAY_MS = 320 + extraDelay;
    const startTime = performance.now() + DELAY_MS;

    breakEvenCounter.textContent = '~0';

    function tick(now) {
      if (currentIndex !== 41) return;
      if (now < startTime) {
        bizCounterRafId = requestAnimationFrame(tick);
        return;
      }

      const p = Math.min(1, (now - startTime) / DURATION_MS);
      const eased = 1 - Math.pow(1 - p, 4);
      const val = p >= 1 ? 20 : Math.round(eased * 20);
      breakEvenCounter.textContent = `~${val}`;

      if (p < 1) {
        bizCounterRafId = requestAnimationFrame(tick);
      } else {
        bizCounterRafId = null;
      }
    }

    bizCounterRafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     3c. Slide 44 — Beyond the Games Perspective Breadcrumb Path Walker
         Matches the Cover slide rhythm (1500ms chunked step + 520ms hold):
         - Highlights the farther breadcrumb with the black outline as we step toward it
         - Old near breadcrumb grows larger & moves off the bottom of the screen
         - Farther breadcrumb grows larger & moves into the near slot
         - A fresh distant breadcrumb emerges from the horizon into the far slot
     ======================================================================== */
  function stopBeyondAnimation() {
    if (beyondRafId !== null) {
      cancelAnimationFrame(beyondRafId);
      beyondRafId = null;
    }
  }

  function renderBeyondCrumb(el, scale, yInStage, opacity, strokeOpacity) {
    if (!el) return;
    // Element base height is 38.6626px (half = 19.3313px); stage top starts at y=307px
    const ty = yInStage - 307 - 19.3313;
    el.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    el.style.opacity = opacity.toFixed(3);
    const strokePath = el.querySelector('.beyond-crumb-stroke');
    if (strokePath) {
      strokePath.style.opacity = strokeOpacity.toFixed(3);
    }
  }

  function startBeyondAnimation(extraDelay = 0) {
    stopBeyondAnimation();
    if (!beyondCrumbs[0]) return;

    // Exact Figma 29:422 geometry (centers in 906.67x510 stage coordinates):
    // Near slot: top=401, h=38.66 -> cy=420.33, scale=1.0
    // Far slot:  top=325, h=14.33 -> cy=332.17, scale=0.3707
    // Perspective vanishing point derived from those 2 exact Figma trapezoids: y_vp = 280.26
    const Y_VP = 280.26;
    const S_FAR = 0.3707;
    const S_NEAR = 1.0;
    const S_HORIZON = S_FAR * S_FAR; // ~0.1374 (one perspective chunk behind Far)
    const S_EXIT = S_NEAR / S_FAR; // ~2.6976 (one perspective chunk past Near -> off bottom!)
    const Y_NEAR_OFFSET = 420.33 - Y_VP; // 140.07px at scale=1

    function perspectiveY(scale) {
      return Y_VP + Y_NEAR_OFFSET * scale;
    }

    function lerpPerspectiveScale(s0, s1, p) {
      return s0 * Math.pow(s1 / s0, p);
    }

    // Match the exact Cover slide breadcrumb cadence
    const INITIAL_HOLD = 520 + extraDelay;
    const STEP_MOVE_MS = 1500;
    const STEP_HOLD_MS = 520;
    const STEP_CYCLE = STEP_MOVE_MS + STEP_HOLD_MS;

    // Render resting Figma state immediately
    renderBeyondCrumb(beyondCrumbs[0], S_NEAR, perspectiveY(S_NEAR), 1, 1);
    renderBeyondCrumb(beyondCrumbs[1], S_FAR, perspectiveY(S_FAR), 1, 0);
    renderBeyondCrumb(beyondCrumbs[2], S_HORIZON, perspectiveY(S_HORIZON), 0, 0);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const startTime = performance.now();

    function tick(now) {
      if (currentIndex !== 42) return;

      const elapsed = now - startTime;
      if (elapsed < INITIAL_HOLD) {
        renderBeyondCrumb(beyondCrumbs[0], S_NEAR, perspectiveY(S_NEAR), 1, 1);
        renderBeyondCrumb(beyondCrumbs[1], S_FAR, perspectiveY(S_FAR), 1, 0);
        renderBeyondCrumb(beyondCrumbs[2], S_HORIZON, perspectiveY(S_HORIZON), 0, 0);
      } else {
        const t = (elapsed - INITIAL_HOLD) % STEP_CYCLE;
        const moving = t < STEP_MOVE_MS;
        const raw = moving ? t / STEP_MOVE_MS : 1;
        const p = easeInOutCubic(raw);

        // 1. Old near crumb: outline fades off, grows closer and exits smoothly off the bottom
        const sOld = lerpPerspectiveScale(S_NEAR, S_EXIT, p);
        const yOld = perspectiveY(sOld);
        const oldStroke = raw < 0.18 ? 1 - raw / 0.18 : 0;
        const oldOp = yOld > 520 ? Math.max(0, 1 - (yOld - 520) / 55) : 1;

        // 2. Farther crumb (our target!): highlights with black outline right as we start moving,
        //    grows larger & glides smoothly into the near slot
        const sTarget = lerpPerspectiveScale(S_FAR, S_NEAR, p);
        const yTarget = perspectiveY(sTarget);
        const targetStroke = Math.min(1, raw / 0.22);

        // 3. New horizon crumb: emerges cleanly from the horizon into the far slot (no outline)
        const sNew = lerpPerspectiveScale(S_HORIZON, S_FAR, p);
        const yNew = perspectiveY(sNew);
        const newOp = Math.min(1, raw / 0.35);

        renderBeyondCrumb(beyondCrumbs[0], sOld, yOld, oldOp, oldStroke);
        renderBeyondCrumb(beyondCrumbs[1], sTarget, yTarget, 1, targetStroke);
        renderBeyondCrumb(beyondCrumbs[2], sNew, yNew, newOp, 0);
      }

      beyondRafId = requestAnimationFrame(tick);
    }

    beyondRafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     3d. Slide 46 — Closing Q&A Ambient Loop (Figma 140:1974 <-> 141:2017)
         - Starts in Cover Hero mode for 10 seconds with animated breadcrumb trail
         - Magic Moves logo left & starts calm upward carousel of 6 Breadcrumbs phones
         - Once all 6 phones finish gliding upward off-screen, Magic Moves back to Cover & repeats
     ======================================================================== */
  function pauseOutroCarouselVideos() {
    outroCarouselVideos.forEach((vid) => {
      if (!vid.paused) vid.pause();
    });
  }

  function stopOutroLoop() {
    if (outroLoopTimerId !== null) {
      clearTimeout(outroLoopTimerId);
      outroLoopTimerId = null;
    }
    if (outroCarouselRafId !== null) {
      cancelAnimationFrame(outroCarouselRafId);
      outroCarouselRafId = null;
    }
    pauseOutroCarouselVideos();
    if (slideCoverOutro) {
      slideCoverOutro.classList.remove('mode-carousel');
      slideCoverOutro.classList.add('mode-cover');
    }
    if (outroCarouselTrack) {
      outroCarouselTrack.style.transform = 'translate3d(0, 230px, 0)';
    }
  }

  function startOutroLoop() {
    stopOutroLoop();
    if (!slideCoverOutro || !outroCarouselTrack) return;

    const COVER_HOLD_MS = 10000; // 10 seconds on Cover hero before shifting left
    const PHONE_H = 424;
    const PHONE_GAP = 48;
    const PHONE_PITCH = PHONE_H + PHONE_GAP; // 472px per phone
    const NUM_PHONES = outroCarouselVideos.length;
    const START_Y = 230; // Onboarding phone starts already peeking nicely onscreen (exact Figma 141:2017!)
    // Trigger smooth return to Cover when the last phone is still ~85% onscreen (top at -65px)
    const RETURN_TRIGGER_Y = -((NUM_PHONES - 1) * PHONE_PITCH + 65);
    const SPEED_PX_PER_SEC = 52; // Calm, unhurried ambient Q&A glide (~9s per phone)
    const FADE_OUT_MS = 1550; // Matches 1.5s CSS fade-out while phone keeps gently drifting upward

    function runCoverPhase({ initial = false } = {}) {
      if (currentIndex !== 51) return;
      slideCoverOutro.classList.remove('mode-carousel');
      slideCoverOutro.classList.add('mode-cover');
      if (initial) {
        pauseOutroCarouselVideos();
        outroCarouselTrack.style.transform = `translate3d(0, ${START_Y}px, 0)`;
      }
      startCoverAnimation(51);

      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      outroLoopTimerId = setTimeout(() => {
        if (currentIndex !== 51) return;
        runCarouselPhase();
      }, COVER_HOLD_MS);
    }

    function runCarouselPhase() {
      if (currentIndex !== 51) return;
      stopCoverAnimation();

      // Park Onboarding phone at START_Y (already peeking onscreen) & reset videos to 0:00
      outroCarouselTrack.style.transform = `translate3d(0, ${START_Y}px, 0)`;
      outroCarouselVideos.forEach((vid) => {
        if (vid.readyState >= 1) {
          try {
            vid.currentTime = 0;
          } catch (_) {}
        }
      });

      slideCoverOutro.classList.remove('mode-cover');
      slideCoverOutro.classList.add('mode-carousel');

      const startTime = performance.now();
      const startedSet = new Set();
      let returnStartedAt = null;

      function tick(now) {
        if (currentIndex !== 51) return;
        const elapsedSec = (now - startTime) / 1000;
        const y = START_Y - SPEED_PX_PER_SEC * elapsedSec;
        outroCarouselTrack.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;

        // Smart playback: play each phone video while visible on stage, pause once off-screen
        outroCarouselVideos.forEach((vid, idx) => {
          const phoneTop = y + idx * PHONE_PITCH;
          const phoneBottom = phoneTop + PHONE_H;
          const isVisible = phoneBottom > -20 && phoneTop < 530;
          if (isVisible) {
            if (!startedSet.has(idx)) {
              startedSet.add(idx);
              if (vid.readyState >= 1) {
                try {
                  vid.currentTime = 0;
                } catch (_) {}
              }
            }
            if (vid.paused) {
              const p = vid.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          } else if (!vid.paused) {
            vid.pause();
          }
        });

        // Once the last phone is still ~85% onscreen, smoothly glide logo back to Cover while phone fades out
        if (returnStartedAt === null && y <= RETURN_TRIGGER_Y) {
          returnStartedAt = now;
          runCoverPhase({ initial: false });
        }

        if (returnStartedAt !== null && now - returnStartedAt >= FADE_OUT_MS) {
          outroCarouselRafId = null;
          pauseOutroCarouselVideos();
          outroCarouselTrack.style.transform = `translate3d(0, ${START_Y}px, 0)`;
          return;
        }

        outroCarouselRafId = requestAnimationFrame(tick);
      }

      outroCarouselRafId = requestAnimationFrame(tick);
    }

    runCoverPhase({ initial: true });
  }

  /* ========================================================================
     3b. Slide 33 — Side-Cannon Confetti Burst (Orange, Blue & Pink Palette)
         Fires from left and right screen edges as the phone slides away
     ======================================================================== */
  function stopMealConfetti() {
    mealConfettiTimers.forEach((id) => clearTimeout(id));
    mealConfettiTimers = [];
    if (mealConfettiRafId !== null) {
      cancelAnimationFrame(mealConfettiRafId);
      mealConfettiRafId = null;
    }
    if (mealConfettiCanvas && mealConfettiCtx) {
      mealConfettiCtx.setTransform(1, 0, 0, 1, 0, 0);
      mealConfettiCtx.clearRect(0, 0, mealConfettiCanvas.width, mealConfettiCanvas.height);
    }
  }

  function startMealConfetti(extraDelay = 0) {
    stopMealConfetti();
    if (!mealConfettiCanvas || !mealConfettiCtx) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const SCALE = 2; // HiDPI 1814x1020 canvas mapped to 906.67x510 stage
    const W = STAGE_W;
    const H = STAGE_H;

    // Presentation signature Orange, Blue & Pink colors
    const PALETTE = [
      '#ffc355', // Breadcrumbs gold-orange
      '#ffaa2b', // Warm orange
      '#ffd37a', // Soft gold-orange highlight
      '#54bbe1', // Village pin blue
      '#4688f4', // Location dot blue
      '#7dd0f0', // Bright sky blue
      '#c84d91', // Let's Imagine pink
      '#e464ab', // Vibrant pink
      '#f28cc4', // Soft festive pink
    ];

    const particles = [];

    function spawnSideVolley(countPerSide, speedBoost = 1) {
      for (let side = 0; side < 2; side++) {
        const fromLeft = side === 0;
        for (let i = 0; i < countPerSide; i++) {
          const baseAngle = fromLeft
            ? -(0.22 + Math.random() * 0.78) // Up & right (-13deg to -57deg)
            : Math.PI + (0.22 + Math.random() * 0.78); // Up & left
          const speed = (7.2 + Math.random() * 7.8) * speedBoost;
          const shapeRoll = Math.random();
          const shape = shapeRoll < 0.56 ? 'ribbon' : shapeRoll < 0.84 ? 'square' : 'streamer';
          const w =
            shape === 'streamer'
              ? 12 + Math.random() * 7
              : shape === 'ribbon'
                ? 7.5 + Math.random() * 4.5
                : 6.5 + Math.random() * 3.5;
          const h =
            shape === 'streamer'
              ? 3.2 + Math.random() * 1.4
              : shape === 'ribbon'
                ? 4.2 + Math.random() * 2.4
                : w;

          particles.push({
            x: fromLeft ? -10 - Math.random() * 12 : W + 10 + Math.random() * 12,
            y: H * (0.44 + Math.random() * 0.42),
            vx: Math.cos(baseAngle) * speed,
            vy: Math.sin(baseAngle) * speed - (1.0 + Math.random() * 2.0),
            gravity: 0.145 + Math.random() * 0.055,
            drag: 0.985 + Math.random() * 0.006,
            w,
            h,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.22,
            tilt: Math.random() * Math.PI * 2,
            tiltSpeed: 0.09 + Math.random() * 0.14,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.045 + Math.random() * 0.04,
            swayAmp: 0.25 + Math.random() * 0.45,
            age: 0,
            maxAge: 165 + Math.random() * 85,
          });
        }
      }
    }

    let lastTime = 0;

    function tick(now) {
      if (currentIndex !== 32) {
        stopMealConfetti();
        return;
      }

      const dt = lastTime ? Math.min(2, (now - lastTime) / 16.6667) : 1;
      lastTime = now;

      mealConfettiCtx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      mealConfettiCtx.clearRect(0, 0, W, H);

      let alive = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.maxAge || p.y > H + 34) continue;

        const dragFactor = Math.pow(p.drag, dt);
        p.vx *= dragFactor;
        p.vy = p.vy * Math.pow(0.992, dt) + p.gravity * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        p.tilt += p.tiltSpeed * dt;

        const lifeLeft = 1 - p.age / p.maxAge;
        const alpha = lifeLeft < 0.26 ? Math.max(0, lifeLeft / 0.26) : 1;
        const flipScale = 0.22 + 0.78 * Math.abs(Math.cos(p.tilt));

        mealConfettiCtx.save();
        mealConfettiCtx.globalAlpha = alpha;
        mealConfettiCtx.translate(p.x, p.y);
        mealConfettiCtx.rotate(p.rot);
        mealConfettiCtx.scale(1, flipScale);
        mealConfettiCtx.fillStyle = p.color;
        mealConfettiCtx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        mealConfettiCtx.restore();

        alive++;
      }

      if (alive > 0 || mealConfettiTimers.length > 0) {
        mealConfettiRafId = requestAnimationFrame(tick);
      } else {
        mealConfettiCtx.clearRect(0, 0, W, H);
        mealConfettiRafId = null;
      }
    }

    // Fire right as the phone starts sliding down (0.55s CSS delay -> burst at 0.65s + layered follow-up at 0.85s)
    const firstBurstDelay = 650 + extraDelay;
    const secondBurstDelay = 850 + extraDelay;

    const t1 = setTimeout(() => {
      if (currentIndex !== 32) return;
      spawnSideVolley(36, 1.0);
      if (mealConfettiRafId === null) {
        lastTime = 0;
        mealConfettiRafId = requestAnimationFrame(tick);
      }
    }, firstBurstDelay);

    const t2 = setTimeout(() => {
      if (currentIndex !== 32) return;
      spawnSideVolley(22, 0.88);
      mealConfettiTimers = [];
    }, secondBurstDelay);

    mealConfettiTimers = [t1, t2];
  }

  /* ========================================================================
     4. Slides 5 & 6 — Persistent Drone Video & Morphing Dark Card
     ======================================================================== */
  function updateDroneScene(index, { keepPlayingDuringExit = false } = {}) {
    const isCity = index === 4;
    const isTemp = index === 5;
    const showDrone = isCity || isTemp;

    if (isCity) {
      cityMorphCard.classList.remove('mode-temp');
      cityMorphCard.classList.add('mode-city');
    } else if (isTemp) {
      cityMorphCard.classList.remove('mode-city');
      cityMorphCard.classList.add('mode-temp');
    }

    if (showDrone) {
      if (droneVideo.paused) {
        const playPromise = droneVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    } else if (!keepPlayingDuringExit && !droneVideo.paused) {
      droneVideo.pause();
    }
  }

  /* ========================================================================
     5. Slides 7 & 8 — GPS Auto Color -> Grey + Smooth Icon Reposition & Build
     ======================================================================== */
  function setGpsPoint2(revealed) {
    gpsPoint2Revealed = revealed;
    gpsPoint2.classList.toggle('is-revealed', revealed);
  }

  function stopGpsTimer() {
    if (gpsTimerId !== null) {
      clearTimeout(gpsTimerId);
      gpsTimerId = null;
    }
  }

  function updateGpsScene(index, { extraDelay = 0, revealBuild = false, forceReplay = false } = {}) {
    stopGpsTimer();

    if (index === 6) {
      // Slide 7: Large icons, start vibrant color -> automatically transition to greyscale
      gpsIconsRow.classList.remove('is-compact');
      setGpsPoint2(false);

      if (forceReplay || !gpsIconsRow.classList.contains('is-greyed')) {
        gpsIconsRow.classList.remove('is-greyed');
        gpsTimerId = setTimeout(() => {
          if (currentIndex === 6) {
            gpsIconsRow.classList.add('is-greyed');
          }
        }, 1200 + extraDelay);
      }
    } else if (index === 7) {
      // Slide 8: Grayscale icons smoothly animate up to compact positions; Point 2 waits for click
      gpsIconsRow.classList.add('is-greyed', 'is-compact');
      setGpsPoint2(Boolean(revealBuild));
    } else {
      // Leaving GPS scene: reset color state only once outside the GPS scene
      gpsIconsRow.classList.remove('is-compact');
      if (SLIDE_TO_SCENE[index] !== 4) {
        gpsIconsRow.classList.remove('is-greyed');
        setGpsPoint2(false);
      }
    }
  }

  /* ========================================================================
     6. Slides 9–12 — Persistent Magic Move Header Layer
     ======================================================================== */
  function syncPhoneVideos(index, { keepScene = -1, prevIndex = -1, forceReplay = false } = {}) {
    PHONE_VIDEOS.forEach(({ el, slides: targetSlides, scene }) => {
      if (!el) return;
      const shouldPlay = targetSlides.includes(index);
      const wasPlaying = targetSlides.includes(prevIndex);
      if (shouldPlay) {
        if ((forceReplay || !wasPlaying) && el.readyState >= 1) {
          try {
            el.currentTime = 0;
          } catch (_) {}
        }
        if (el.paused) {
          const p = el.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else if (scene !== keepScene && !el.paused) {
        el.pause();
      }
    });
  }

  function updateMagicNeedHeader(index) {
    if (index === 8) {
      magicNeedLayer.classList.remove('mode-top');
      magicNeedLayer.classList.add('mode-center');
    } else if (index >= 9 && index <= 11) {
      magicNeedLayer.classList.remove('mode-center');
      magicNeedLayer.classList.add('mode-top');
    }
  }

  /* ========================================================================
     6B. Product Section Persistent Layers (Scenes 6, 9, 10) & Slide 27 Trail
     ======================================================================== */
  function updateSolutionBrandLayer(index) {
    if (index === 12) {
      solutionBrandLayer.classList.remove('mode-compact', 'mode-hidden');
      solutionBrandLayer.classList.add('mode-hero');
    } else if (index === 13) {
      solutionBrandLayer.classList.remove('mode-hero', 'mode-hidden');
      solutionBrandLayer.classList.add('mode-compact');
    } else if (index === 14) {
      solutionBrandLayer.classList.remove('mode-hero', 'mode-compact');
      solutionBrandLayer.classList.add('mode-hidden');
    }
  }

  function updateFeaturesPhoneStage(index, { instant = false } = {}) {
    if (index !== 15 && index !== 16) return;

    if (instant) {
      featuresPhoneStage.classList.add('is-instant');
    }

    if (index === 15) {
      featuresPhoneStage.classList.remove('mode-02');
      featuresPhoneStage.classList.add('mode-01');
    } else {
      featuresPhoneStage.classList.remove('mode-01');
      featuresPhoneStage.classList.add('mode-02');
    }

    if (instant) {
      void featuresPhoneStage.offsetWidth;
      featuresPhoneStage.classList.remove('is-instant');
    }
  }

  function updatePinningLayer(index) {
    if (index === 18) {
      pinningSharedLayer.classList.remove('mode-navigate');
      pinningSharedLayer.classList.add('mode-row');
    } else if (index === 19) {
      pinningSharedLayer.classList.remove('mode-row');
      pinningSharedLayer.classList.add('mode-navigate');
    }
  }

  function updateGmapsLayer(index) {
    if (index === 20) {
      gmapsSharedLayer.classList.remove('mode-compare');
      gmapsSharedLayer.classList.add('mode-single');
    } else if (index === 21) {
      gmapsSharedLayer.classList.remove('mode-single');
      gmapsSharedLayer.classList.add('mode-compare');
    }
  }

  function updateCrumbsPhoneLayer(index, { instant = false } = {}) {
    if (index !== 23 && index !== 24 && index !== 25) return;

    if (instant) {
      crumbsPhoneLayer.classList.add('is-instant');
    }

    crumbsPhoneLayer.classList.remove('mode-hidden', 'mode-staff', 'mode-follow');
    if (index === 23) {
      crumbsPhoneLayer.classList.add('mode-hidden');
    } else if (index === 24) {
      crumbsPhoneLayer.classList.add('mode-staff');
    } else {
      crumbsPhoneLayer.classList.add('mode-follow');
    }

    if (instant) {
      void crumbsPhoneLayer.offsetWidth;
      crumbsPhoneLayer.classList.remove('is-instant');
    }
  }

  function clearCrumbsGlideClasses() {
    if (crumbsGlideTimerId !== null) {
      clearTimeout(crumbsGlideTimerId);
      crumbsGlideTimerId = null;
    }
    if (followResetTimerId !== null) {
      clearTimeout(followResetTimerId);
      followResetTimerId = null;
    }
    slides[24].classList.remove('from-phone-glide', 'is-glide-leaving');
    slides[25].classList.remove('from-phone-glide', 'is-glide-leaving');
  }

  function setFiftyQuestions(revealed) {
    fiftyQuestionsRevealed = revealed;
    fiftyBody.classList.toggle('is-revealed', revealed);
  }

  function setWhyPoint2(revealed) {
    whyPoint2Revealed = revealed;
    whyPoint2.classList.toggle('is-revealed', revealed);
  }

  /* ========================================================================
     6C. Slides 36–37 — Lily Evidence Videos (1.5x + Boosted Volume)
     ======================================================================== */
  const LILY_PLAYBACK_RATE = 1.5;
  const LILY_AUDIO_GAIN = 3.5;

  function applyLilyPlaybackSettings(videoEl) {
    if (!videoEl) return;
    videoEl.defaultPlaybackRate = LILY_PLAYBACK_RATE;
    videoEl.playbackRate = LILY_PLAYBACK_RATE;
    videoEl.preservesPitch = true;
    videoEl.mozPreservesPitch = true;
    videoEl.webkitPreservesPitch = true;
    videoEl.volume = 1.0;
    videoEl.muted = false;
  }

  function ensureLilyAudioBoost(entry) {
    if (!entry || !entry.video) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!lilyAudioCtx) {
        lilyAudioCtx = new AudioCtx();
      }
      if (!entry.wired) {
        const source = lilyAudioCtx.createMediaElementSource(entry.video);
        const gainNode = lilyAudioCtx.createGain();
        gainNode.gain.value = LILY_AUDIO_GAIN;
        const limiter = lilyAudioCtx.createDynamicsCompressor();
        limiter.threshold.value = -6;
        limiter.knee.value = 12;
        limiter.ratio.value = 10;
        limiter.attack.value = 0.003;
        limiter.release.value = 0.12;

        source.connect(gainNode);
        gainNode.connect(limiter);
        limiter.connect(lilyAudioCtx.destination);
        entry.wired = true;
      }

      if (lilyAudioCtx && lilyAudioCtx.state === 'suspended') {
        lilyAudioCtx.resume().catch(() => {});
      }
    } catch (_) {
      // Fallback gracefully to native video volume = 1.0
    }
  }

  function syncLilyPausedBadge(entry) {
    if (!entry || !entry.pip || !entry.video) return;
    entry.pip.classList.toggle('is-paused', entry.video.paused || entry.video.ended);
  }

  function getLilyEntryForSlide(slideIndex) {
    return LILY_PIP_ENTRIES.find((entry) => entry.slideIndex === slideIndex) || null;
  }

  function startLilyPipVideo(slideIndex, { forceReplay = false } = {}) {
    const entry = getLilyEntryForSlide(slideIndex);
    if (!entry || !entry.video) return;
    const { video } = entry;
    applyLilyPlaybackSettings(video);
    ensureLilyAudioBoost(entry);

    if ((forceReplay || video.ended || video.currentTime > 0) && video.readyState >= 1) {
      try {
        video.currentTime = 0;
      } catch (_) {}
    }

    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        applyLilyPlaybackSettings(video);
        syncLilyPausedBadge(entry);
      }).catch(() => {
        syncLilyPausedBadge(entry);
      });
    } else {
      syncLilyPausedBadge(entry);
    }
  }

  function stopLilyPipVideos({ exceptSlide = -1, reset = true } = {}) {
    LILY_PIP_ENTRIES.forEach((entry) => {
      if (!entry.video || entry.slideIndex === exceptSlide) return;
      if (!entry.video.paused) {
        entry.video.pause();
      }
      if (reset && entry.video.readyState >= 1) {
        try {
          entry.video.currentTime = 0;
        } catch (_) {}
      }
      syncLilyPausedBadge(entry);
    });
  }

  LILY_PIP_ENTRIES.forEach((entry) => {
    const { pip, video } = entry;
    if (!video) return;
    video.addEventListener('loadedmetadata', () => applyLilyPlaybackSettings(video));
    video.addEventListener('play', () => {
      applyLilyPlaybackSettings(video);
      syncLilyPausedBadge(entry);
    });
    video.addEventListener('pause', () => syncLilyPausedBadge(entry));
    video.addEventListener('ended', () => syncLilyPausedBadge(entry));

    if (!pip) return;
    const toggleLilyVideo = (e) => {
      e.stopPropagation();
      if (video.paused || video.ended) {
        applyLilyPlaybackSettings(video);
        ensureLilyAudioBoost(entry);
        if (video.ended && video.readyState >= 1) {
          try {
            video.currentTime = 0;
          } catch (_) {}
        }
        const p = video.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            applyLilyPlaybackSettings(video);
            syncLilyPausedBadge(entry);
          }).catch(() => {
            syncLilyPausedBadge(entry);
          });
        }
      } else {
        video.pause();
        syncLilyPausedBadge(entry);
      }
    };
    pip.addEventListener('click', toggleLilyVideo);
    pip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleLilyVideo(e);
      }
    });
  });

  function updateBeyondEventsLayer(mode, { instant = false } = {}) {
    if (!beyondEventsShared) return;
    if (instant) {
      beyondEventsShared.classList.add('is-instant');
    }
    beyondEventsShared.classList.remove('mode-bg', 'mode-center', 'mode-left');
    beyondEventsShared.classList.add(mode);
    if (instant) {
      void beyondEventsShared.offsetWidth;
      beyondEventsShared.classList.remove('is-instant');
    }
  }

  function setBeyondIgRevealed(revealed, { instant = false } = {}) {
    beyondIgRevealed = revealed;
    updateBeyondEventsLayer(revealed ? 'mode-center' : 'mode-bg', { instant });
    if (videoBeyondIg) {
      if (revealed) {
        if (videoBeyondIg.readyState >= 1) {
          try {
            videoBeyondIg.currentTime = 0;
          } catch (_) {}
        }
        if (videoBeyondIg.paused) {
          const p = videoBeyondIg.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else if (!videoBeyondIg.paused) {
        videoBeyondIg.pause();
      }
    }
  }

  function setBeyondBenefitStep(step) {
    beyondBenefitStep = Math.max(0, Math.min(3, step));
    beyondBenefits.forEach((el, idx) => {
      if (el) el.classList.toggle('is-revealed', idx < beyondBenefitStep);
    });
  }

  function setTaglineShifted(shifted) {
    taglineShifted = shifted;
    if (slideTaglineShift) {
      slideTaglineShift.classList.toggle('is-shifted', shifted);
    }
  }

  // Marker circle starts centered at x=-3.38px (left: -70px, tx: 0).
  // Breadcrumb centers: 172.01, 285.01, 398.01 => tx: 175.4, 288.4, 401.4
  const FOLLOW_TX = [0, 175.4, 288.4, 401.4];

  function setFollowTargetCrumb(targetIdx) {
    followCrumbs.forEach((crumb, i) => {
      crumb.classList.toggle('is-target', i === targetIdx);
    });
  }

  function stopFollowAnimation({ resetSteps = false } = {}) {
    if (followRafId !== null) {
      cancelAnimationFrame(followRafId);
      followRafId = null;
    }
    if (resetSteps) {
      followStepIndex = 0;
      followCurrentTx = 0;
      setFollowTargetCrumb(-1);
      followSteps.forEach((step) => step.classList.remove('is-revealed'));
      followMarkerWrap.style.transform = 'translate3d(0px, 0, 0)';
      followMarkerWrap.style.opacity = '1';
    }
  }

  function setFollowStep(targetStep, { instant = false } = {}) {
    const clampedStep = Math.max(0, Math.min(3, targetStep));
    const prevStep = followStepIndex;
    followStepIndex = clampedStep;

    if (followRafId !== null) {
      cancelAnimationFrame(followRafId);
      followRafId = null;
    }

    const endTx = FOLLOW_TX[clampedStep];
    const targetCrumb = clampedStep === 0 ? 0 : clampedStep - 1;
    setFollowTargetCrumb(targetCrumb);

    if (instant) {
      followCurrentTx = endTx;
      followMarkerWrap.style.transform = `translate3d(${endTx.toFixed(2)}px, 0, 0)`;
      followMarkerWrap.style.opacity = '1';
      followSteps.forEach((step, i) => {
        step.classList.toggle('is-revealed', i < clampedStep);
      });
      return;
    }

    // Immediately sync any earlier steps or hide steps beyond targetStep when stepping back
    followSteps.forEach((step, i) => {
      if (clampedStep < prevStep) {
        step.classList.toggle('is-revealed', i < clampedStep);
      } else if (i < clampedStep - 1) {
        step.classList.add('is-revealed');
      }
    });

    const startTx = followCurrentTx;
    const duration = clampedStep === 1 || (clampedStep === 0 && prevStep === 1) ? 740 : 660;
    const startTime = performance.now();
    let stepRevealed = clampedStep <= prevStep;

    function tick(now) {
      if (currentIndex !== 25) return;

      const raw = Math.min(1, (now - startTime) / duration);
      const p = easeInOutCubic(raw);
      followCurrentTx = startTx + (endTx - startTx) * p;
      followMarkerWrap.style.transform = `translate3d(${followCurrentTx.toFixed(2)}px, 0, 0)`;

      if (!stepRevealed && raw >= 0.62 && clampedStep > 0) {
        stepRevealed = true;
        followSteps[clampedStep - 1].classList.add('is-revealed');
      }

      if (raw < 1) {
        followRafId = requestAnimationFrame(tick);
      } else {
        followCurrentTx = endTx;
        followMarkerWrap.style.transform = `translate3d(${endTx.toFixed(2)}px, 0, 0)`;
        if (clampedStep > 0) {
          followSteps[clampedStep - 1].classList.add('is-revealed');
        }
        followRafId = null;
      }
    }

    followRafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     7. Breadcrumbs Pixelated Wash Sweep Renderer (Scattered Orange Pixels)
     ======================================================================== */
  const ORANGE_PIXELS = ['#ffc355', '#f5b03e', '#e89b2d', '#ffd27a', '#eb9f34'];
  const DARK_PIXELS = ['#242424', '#2a2a2a', '#2d2d2d', '#333333'];

  function stopPixelWash() {
    if (washRafId !== null) {
      cancelAnimationFrame(washRafId);
      washRafId = null;
    }
    slideWashCtx.clearRect(0, 0, slideWashCanvas.width, slideWashCanvas.height);
  }

  function startPixelWash({ direction = 'left', mode = 'wash', duration = 840 } = {}) {
    stopPixelWash();

    const W = slideWashCanvas.width;
    const H = slideWashCanvas.height;
    const CELL = 18;
    const cols = Math.ceil(W / CELL);
    const rows = Math.ceil(H / CELL);

    // Precompute scattered pixel grid for this sweep
    const cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / Math.max(1, cols - 1);
        const pos = direction === 'left' ? 1 - u : u;
        const rand = Math.random();
        const isEdgeMode = mode === 'edge';

        // In 'edge' mode (curtain wipe), only render scattered orange breadcrumb pixels along the edge.
        // In 'wash' mode, render a dense pixel mosaic core with scattered orange breadcrumbs ahead & behind.
        if (isEdgeMode && rand > 0.34) continue;

        const isOrange = isEdgeMode ? true : rand < 0.42;
        const color = isOrange
          ? ORANGE_PIXELS[Math.floor(Math.random() * ORANGE_PIXELS.length)]
          : DARK_PIXELS[Math.floor(Math.random() * DARK_PIXELS.length)];

        // Orange crumbs scatter further ahead & trail longer behind than the dark core tiles
        const jitterSpread = isOrange ? 0.28 : 0.14;
        const jitter = (Math.random() - 0.5) * jitterSpread;
        const halfWidth = isEdgeMode
          ? 0.085 + Math.random() * 0.05
          : isOrange
            ? 0.135 + Math.random() * 0.07
            : 0.125 + Math.random() * 0.035;

        // Slight size variation for scattered orange breadcrumb pixels (pure crisp squares)
        const pixelSize = isOrange
          ? CELL - (Math.random() < 0.45 ? 4 : Math.random() < 0.7 ? 2 : 0)
          : CELL + 1;

        cells.push({
          x: c * CELL,
          y: r * CELL,
          pos: pos + jitter,
          halfWidth,
          color,
          pixelSize,
          isOrange,
          maxAlpha: isOrange ? (0.78 + Math.random() * 0.22) : 0.96,
        });
      }
    }

    const startTime = performance.now();

    function frame(now) {
      const raw = Math.min(1, (now - startTime) / duration);
      // Smooth ease-in-out curve matching scene sweep
      const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const waveCenter = -0.24 + p * 1.48;

      slideWashCtx.clearRect(0, 0, W, H);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dist = Math.abs(cell.pos - waveCenter);
        if (dist >= cell.halfWidth) continue;

        // Crisp stepped pixel pop (feels genuinely pixelated, not blurry)
        const life = 1 - dist / cell.halfWidth;
        const sizeScale = life > 0.45 ? 1 : life > 0.22 ? 0.68 : 0.42;
        const drawSize = Math.max(4, Math.round(cell.pixelSize * sizeScale));
        const offset = Math.round((CELL - drawSize) * 0.5);

        slideWashCtx.globalAlpha = life > 0.25 ? cell.maxAlpha : cell.maxAlpha * (life / 0.25);
        slideWashCtx.fillStyle = cell.color;
        slideWashCtx.fillRect(cell.x + offset, cell.y + offset, drawSize, drawSize);
      }

      slideWashCtx.globalAlpha = 1;

      if (raw < 1) {
        washRafId = requestAnimationFrame(frame);
      } else {
        stopPixelWash();
      }
    }

    washRafId = requestAnimationFrame(frame);
  }

  /* ========================================================================
     8. Physical Scene Transition Picker & Core Navigation Engine
     ======================================================================== */
  function getSceneTransition(prevScene, nextScene) {
    const forward = nextScene > prevScene;
    const lo = Math.min(prevScene, nextScene);
    const hi = Math.max(prevScene, nextScene);
    const dir = forward ? 'left' : 'right';

    // Adjacent purpose boundaries get tailored physical transitions:
    if (lo === 0 && hi === 1) {
      // Cover <-> People: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 1 && hi === 2) {
      // Coaches <-> LA28 ~17k Scale: Quick LA28 Multi-Color Video Wave Swap
      return {
        kind: forward ? 'wave-left' : 'wave-right',
        duration: 1160,
        wash: null,
        la28Wave: { direction: dir },
      };
    }
    if (lo === 2 && hi === 3) {
      // ~17k Scale <-> Village Drone Video: Curtain Wipe + Scattered Orange Breadcrumb Pixels
      return {
        kind: forward ? 'wipe-left' : 'wipe-right',
        duration: 800,
        wash: { direction: dir, mode: 'edge', duration: 780 },
      };
    }
    if (lo === 3 && hi === 4) {
      // Village Drone Video <-> GPS Failure: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 4 && hi === 5) {
      // GPS Failure <-> Athlete Need & Quotes: Full Pixelated Breadcrumbs Wash Sweep
      return {
        kind: forward ? 'wash-left' : 'wash-right',
        duration: 880,
        wash: { direction: dir, mode: 'wash', duration: 860 },
      };
    }
    if (prevScene < 6 && nextScene === 6) {
      // Entering Our Solution: Small orange square in center expands into full orange slide!
      return { kind: 'square-expand', duration: 920, wash: null };
    }
    if (prevScene === 6 && nextScene < 6) {
      // Leaving Our Solution back to Intro/Quotes: Orange slide collapses back into center square
      return { kind: 'square-collapse', duration: 820, wash: null };
    }
    if (lo === 6 && hi === 7) {
      // Our Solution (Orange) <-> Key Features: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 7 && hi === 8) {
      // Key Features <-> How it works (Orange): Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 8 && hi === 9) {
      // How it works <-> Village Pinning: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 9 && hi === 10) {
      // Village Pinning <-> Google Maps Scale Comparison: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 10 && hi === 11) {
      // Google Maps Scale <-> 50% Gap: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 11 && hi === 12) {
      // 50% Gap <-> Our Solution (The Breadcrumbs): Full Pixelated Breadcrumbs Wash Sweep
      return {
        kind: forward ? 'wash-left' : 'wash-right',
        duration: 880,
        wash: { direction: dir, mode: 'wash', duration: 860 },
      };
    }
    if (lo === 12 && hi === 13) {
      // The Breadcrumbs Story <-> Why Breadcrumbs?: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 13 && hi === 14) {
      // Why Breadcrumbs? <-> Let's Imagine!: Slow Dreamy Fade
      return { kind: 'dreamy-fade', duration: 1700, wash: null };
    }
    if (lo === 14 && hi === 15) {
      // Let's Imagine! <-> Split Arrival Video: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 15 && hi === 16) {
      // Split Arrival <-> Alex's Village Journey: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 16 && hi === 17) {
      // Alex's Village Journey <-> Let's go behind the scenes!: Full Pixelated Breadcrumbs Wash Sweep
      return {
        kind: forward ? 'wash-left' : 'wash-right',
        duration: 880,
        wash: { direction: dir, mode: 'wash', duration: 860 },
      };
    }
    if (prevScene === 17 && nextScene === 18) {
      // Let's go behind the scenes! -> Lily's Evidence Slides: Curtain lifts straight up!
      return { kind: 'curtain-up', duration: 860, wash: null };
    }
    if (prevScene === 18 && nextScene === 17) {
      // Lily's Evidence Slides -> Let's go behind the scenes!: Curtain drops back down!
      return { kind: 'curtain-down', duration: 800, wash: null };
    }
    if (lo === 18 && hi === 19) {
      // Evidence <-> Market & Business: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 19 && hi === 20) {
      // Market & Business <-> Financials: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 20 && hi === 21) {
      // Financials <-> Beyond the Games: Quick LA28 Multi-Color Video Wave Swap
      return {
        kind: forward ? 'wave-left' : 'wave-right',
        duration: 1160,
        wash: null,
        la28Wave: { direction: dir },
      };
    }
    if (lo === 21 && hi === 22) {
      // Beyond the Games <-> Campus Events: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 22 && hi === 23) {
      // Campus Events <-> Real-World Venues: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }
    if (lo === 23 && hi === 24) {
      // Real-World Venues <-> Tagline Evolution: Full Pixelated Breadcrumbs Wash Sweep
      return {
        kind: forward ? 'wash-left' : 'wash-right',
        duration: 880,
        wash: { direction: dir, mode: 'wash', duration: 860 },
      };
    }
    if (lo === 24 && hi === 25) {
      // Tagline Evolution <-> Thank You!: Vertical Push
      return { kind: forward ? 'push-up' : 'push-down', duration: 740, wash: null };
    }
    if (lo === 25 && hi === 26) {
      // Thank You! <-> Closing Q&A Loop: Full Pixelated Breadcrumbs Wash Sweep
      return {
        kind: forward ? 'wash-left' : 'wash-right',
        duration: 880,
        wash: { direction: dir, mode: 'wash', duration: 860 },
      };
    }
    if (prevScene >= 18 || nextScene >= 18) {
      // Other jumps among Evidence / Business / Financials / Q&A Backups: Horizontal Push
      return { kind: forward ? 'push-left' : 'push-right', duration: 700, wash: null };
    }

    // Non-adjacent jumps across different purpose groups (e.g. Overview / number keys)
    return {
      kind: forward ? 'wash-left' : 'wash-right',
      duration: 860,
      wash: { direction: dir, mode: 'wash', duration: 840 },
    };
  }

  function stopLa28Wave() {
    if (!la28WaveOverlay || !la28WaveVideo) return;
    la28WaveOverlay.classList.remove('is-sweeping-left', 'is-sweeping-right');
    if (!la28WaveVideo.paused) {
      la28WaveVideo.pause();
    }
  }

  function startLa28Wave({ direction = 'left' } = {}) {
    if (!la28WaveOverlay || !la28WaveVideo) return;
    stopLa28Wave();
    if (la28WaveVideo.readyState >= 1) {
      try {
        la28WaveVideo.currentTime = 0;
      } catch (_) {}
    }
    la28WaveVideo.defaultPlaybackRate = 4.4;
    la28WaveVideo.playbackRate = 4.4;
    const p = la28WaveVideo.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        la28WaveVideo.playbackRate = 4.4;
      }).catch(() => {});
    }
    void la28WaveOverlay.offsetWidth;
    la28WaveOverlay.classList.add(direction === 'left' ? 'is-sweeping-left' : 'is-sweeping-right');
  }

  function clearSceneTransitionClasses() {
    if (sceneTransitionTimerId !== null) {
      clearTimeout(sceneTransitionTimerId);
      sceneTransitionTimerId = null;
    }
    scenes.forEach((s) => s.classList.remove(...SCENE_ANIM_CLASSES));
    slides.forEach((sl) => sl.classList.remove('is-leaving-slide'));
    stopPixelWash();
    stopLa28Wave();
  }

  function goToSlide(nextIndex, { forceReplay = false, revealBuild = false } = {}) {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
    if (
      hasInitialized &&
      clamped === currentIndex &&
      !forceReplay &&
      slides[clamped].classList.contains('is-active')
    ) {
      return;
    }

    const prevIndex = currentIndex;
    const prevSceneIdx = SLIDE_TO_SCENE[prevIndex];
    const nextSceneIdx = SLIDE_TO_SCENE[clamped];
    const wasInitialized = hasInitialized;
    const isSceneChange = wasInitialized && !forceReplay && prevSceneIdx !== nextSceneIdx;

    const isCrumbsGlide =
      wasInitialized &&
      !isSceneChange &&
      !forceReplay &&
      ((prevIndex === 24 && clamped === 25) || (prevIndex === 25 && clamped === 24));

    // Stop previous slide-specific JS animations
    stopCoverAnimation();
    stopOutroLoop();
    stopBeyondAnimation();
    clearCrumbsGlideClasses();
    stopFollowAnimation({ resetSteps: !isSceneChange && !isCrumbsGlide && prevIndex === 25 && clamped !== 25 });
    stopAthletesAnimation();
    stopBizCounters();
    stopMealConfetti();
    stopLilyPipVideos({ exceptSlide: forceReplay ? -1 : clamped, reset: true });
    stopGpsTimer();
    clearSceneTransitionClasses();

    currentIndex = clamped;
    hasInitialized = true;

    if (isSceneChange) {
      const { kind, duration, wash, la28Wave } = getSceneTransition(prevSceneIdx, nextSceneIdx);
      const prevSceneEl = scenes[prevSceneIdx];
      const nextSceneEl = scenes[nextSceneIdx];

      // Keep the departing slide visible inside its leaving scene while the whole scene exits
      slides.forEach((slide, i) => {
        if (i === currentIndex) {
          slide.classList.add('is-active');
        } else {
          slide.classList.remove('is-active');
          if (i === prevIndex) {
            slide.classList.add('is-leaving-slide');
          }
        }
      });

      // Set active scene states for the physical transition
      scenes.forEach((scene, sIdx) => {
        scene.classList.toggle('is-active', sIdx === nextSceneIdx);
      });

      prevSceneEl.classList.add('is-leaving', `anim-leave-${kind}`);
      nextSceneEl.classList.add('is-entering', `anim-enter-${kind}`);

      if (wash) {
        startPixelWash(wash);
      }
      if (la28Wave) {
        startLa28Wave(la28Wave);
      }

      // Keep drone footage & departing phone videos playing smoothly while scene exits
      updateDroneScene(currentIndex, { keepPlayingDuringExit: prevSceneIdx === 3 });
      syncPhoneVideos(currentIndex, { keepScene: prevSceneIdx, prevIndex, forceReplay });
      updateMagicNeedHeader(currentIndex);
      updateSolutionBrandLayer(currentIndex);
      updateFeaturesPhoneStage(currentIndex, { instant: true });
      updatePinningLayer(currentIndex);
      updateGmapsLayer(currentIndex);
      updateCrumbsPhoneLayer(currentIndex, { instant: true });

      sceneTransitionTimerId = setTimeout(() => {
        clearSceneTransitionClasses();
        if (SLIDE_TO_SCENE[currentIndex] !== 3 && !droneVideo.paused) {
          droneVideo.pause();
        }
        syncPhoneVideos(currentIndex, { prevIndex: currentIndex });
        if (SLIDE_TO_SCENE[currentIndex] !== 4) {
          gpsIconsRow.classList.remove('is-greyed', 'is-compact');
          setGpsPoint2(false);
        }
        if (currentIndex !== 22) {
          setFiftyQuestions(false);
        }
        if (currentIndex !== 25) {
          stopFollowAnimation({ resetSteps: true });
        }
        if (currentIndex !== 26) {
          setWhyPoint2(false);
        }
        if (SLIDE_TO_SCENE[currentIndex] !== 22) {
          setBeyondIgRevealed(false, { instant: true });
          setBeyondBenefitStep(0);
        }
        if (currentIndex !== 49) {
          setTaglineShifted(false);
        }
      }, duration);
    } else {
      // Same-purpose scene (or initial load / replay): NO full-slide movement
      scenes.forEach((scene, sIdx) => {
        scene.classList.toggle('is-active', sIdx === nextSceneIdx);
      });

      slides.forEach((slide, i) => {
        if (i === currentIndex) {
          if (isCrumbsGlide) {
            slide.classList.add('from-phone-glide');
          }
          if (forceReplay) {
            slide.classList.remove('is-active');
            void slide.offsetWidth; // Force reflow to replay CSS transitions
          }
          slide.classList.add('is-active');
        } else {
          if (isCrumbsGlide && i === prevIndex) {
            slide.classList.add('is-glide-leaving');
          }
          slide.classList.remove('is-active');
        }
      });

      updateDroneScene(currentIndex);
      syncPhoneVideos(currentIndex, {
        keepScene: isCrumbsGlide ? 12 : -1,
        prevIndex,
        forceReplay,
      });
      updateMagicNeedHeader(currentIndex);
      updateSolutionBrandLayer(currentIndex);
      if (forceReplay && currentIndex === 16) {
        updateFeaturesPhoneStage(15, { instant: true });
        requestAnimationFrame(() => {
          if (currentIndex === 16) updateFeaturesPhoneStage(16);
        });
      } else {
        updateFeaturesPhoneStage(currentIndex, { instant: !wasInitialized });
      }
      updatePinningLayer(currentIndex);
      updateGmapsLayer(currentIndex);
      updateCrumbsPhoneLayer(currentIndex, {
        instant: !wasInitialized || (prevIndex === 23 && currentIndex === 25) || (prevIndex === 25 && currentIndex === 23),
      });

      if (isCrumbsGlide) {
        if (prevIndex === 25) {
          followResetTimerId = setTimeout(() => {
            if (currentIndex !== 25) {
              stopFollowAnimation({ resetSteps: true });
            }
          }, 340);
        }
        crumbsGlideTimerId = setTimeout(() => {
          clearCrumbsGlideClasses();
          syncPhoneVideos(currentIndex, { prevIndex: currentIndex });
        }, 1250);
      }
    }

    // Kick off slide-specific animations (slight delay when arriving via a physical scene transition)
    const entryDelay = isSceneChange
      ? (prevSceneIdx === 1 && nextSceneIdx === 2) || (prevSceneIdx === 20 && nextSceneIdx === 21)
        ? 620
        : 260
      : 0;
    if (currentIndex === 0) {
      startCoverAnimation(0);
    } else if (currentIndex === 51) {
      startOutroLoop();
    } else if (currentIndex === 3) {
      startAthletesAnimation(entryDelay);
    } else if (currentIndex === 22) {
      setFiftyQuestions(Boolean(revealBuild));
    } else if (currentIndex === 25) {
      setFollowStep(revealBuild ? 3 : 0, { instant: true });
    } else if (currentIndex === 26) {
      setWhyPoint2(Boolean(revealBuild));
    } else if (currentIndex === 32) {
      startMealConfetti(entryDelay);
    } else if (currentIndex === 35 || currentIndex === 36) {
      startLilyPipVideo(currentIndex, { forceReplay: forceReplay || prevIndex !== currentIndex });
    } else if (currentIndex === 37) {
      startMarketCounters(entryDelay);
    } else if (currentIndex === 41) {
      startBreakEvenCounter(entryDelay);
    } else if (currentIndex === 42) {
      startBeyondAnimation(entryDelay);
    } else if (currentIndex === 43) {
      setBeyondIgRevealed(Boolean(revealBuild), { instant: isSceneChange || !wasInitialized });
      setBeyondBenefitStep(0);
    } else if (currentIndex === 44) {
      updateBeyondEventsLayer('mode-left', { instant: isSceneChange || !wasInitialized });
      setBeyondBenefitStep(revealBuild ? 3 : 0);
      if (videoBeyondIg && videoBeyondIg.paused) {
        if (prevIndex !== 43 && videoBeyondIg.readyState >= 1) {
          try {
            videoBeyondIg.currentTime = 0;
          } catch (_) {}
        }
        const p = videoBeyondIg.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } else if (currentIndex === 49) {
      setTaglineShifted(Boolean(revealBuild));
    } else if (currentIndex === 6 || currentIndex === 7) {
      // Force fresh color->grey run when arriving onto Slide 7 from another scene or via replay
      const replayGps = forceReplay || (currentIndex === 6 && prevIndex !== 7);
      updateGpsScene(currentIndex, {
        extraDelay: entryDelay,
        revealBuild,
        forceReplay: replayGps,
      });
    } else if (!isSceneChange) {
      updateGpsScene(currentIndex);
      setFiftyQuestions(false);
      setWhyPoint2(false);
    }

    // Update HUD, footer theme, progress bar, URL hash, and overview cards
    clearTimeout(footerThemeTimerId);
    const isDarkFooter = DARK_FOOTER_SLIDES.has(currentIndex);
    const wasDarkFooter = DARK_FOOTER_SLIDES.has(prevIndex);
    slideFooter.classList.toggle('is-minimal', MINIMAL_FOOTER_SLIDES.has(currentIndex));
    slideFooter.classList.toggle('is-hidden', HIDE_FOOTER_SLIDES.has(currentIndex));
    if (isSceneChange && isDarkFooter !== wasDarkFooter) {
      const flipDelay =
        prevSceneIdx < 6 && nextSceneIdx === 6
          ? 360
          : prevSceneIdx === 6 && nextSceneIdx < 6
            ? 120
            : prevSceneIdx === 13 && nextSceneIdx === 14
              ? 720
              : prevSceneIdx === 17 && nextSceneIdx === 18
                ? 110
                : prevSceneIdx === 18 && nextSceneIdx === 17
                  ? 520
                  : prevSceneIdx === 20 && nextSceneIdx === 21
                    ? 560
                    : prevSceneIdx === 21 && nextSceneIdx === 20
                      ? 560
                      : 260;
      footerThemeTimerId = setTimeout(() => {
        slideFooter.classList.toggle('is-dark', DARK_FOOTER_SLIDES.has(currentIndex));
      }, flipDelay);
    } else {
      slideFooter.classList.toggle('is-dark', isDarkFooter);
    }

    const isBackup = slides[currentIndex].dataset.backup === 'true';
    const sequence = isBackup ? backupSlideIndices : mainSlideIndices;
    const sequencePosition = sequence.indexOf(currentIndex);
    const defaultSection =
      currentIndex <= 11
        ? 'Introduction'
        : currentIndex <= 14
          ? 'Our Solution'
          : currentIndex <= 16
            ? 'Key Features'
            : 'How It Works';
    hudSection.textContent = SLIDE_META[currentIndex].section || defaultSection;
    hudCounter.textContent = `${sequencePosition + 1} / ${sequence.length}${isBackup ? ' backups' : ''}`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = isBackup
      ? currentIndex === backupSlideIndices[backupSlideIndices.length - 1]
      : currentIndex === lastMainIndex;
    nextBtn.title = !isBackup && currentIndex === lastMainIndex
      ? 'End of main deck; press G for Q&A backups'
      : 'Next slide (→ / Space)';
    progressBar.style.width = `${isBackup ? 100 : ((sequencePosition + 1) / mainSlideIndices.length) * 100}%`;

    const targetHash = `#slide-${currentIndex + 1}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }

    updateOverviewHighlight();
  }

  function nextSlide() {
    // Slide 8 build step: first click reveals Point 2 before advancing to Slide 9
    if (currentIndex === 7 && !gpsPoint2Revealed) {
      setGpsPoint2(true);
      return;
    }
    // Slide 23 build step: first click reveals the 4 questions before advancing
    if (currentIndex === 22 && !fiftyQuestionsRevealed) {
      setFiftyQuestions(true);
      return;
    }
    // Slide 26 build steps: each click glides the marker to the next breadcrumb (1 -> 2 -> 3)
    if (currentIndex === 25 && followStepIndex < 3) {
      setFollowStep(followStepIndex + 1);
      return;
    }
    // Slide 27 build step: first click reveals Point 2 before advancing
    if (currentIndex === 26 && !whyPoint2Revealed) {
      setWhyPoint2(true);
      return;
    }
    // Slide 44 build step: first click displays the centered Instagram Story video
    if (currentIndex === 43 && !beyondIgRevealed) {
      setBeyondIgRevealed(true);
      return;
    }
    // Slide 45 build steps: click through the 3 benefits one-by-one (1 -> 2 -> 3)
    if (currentIndex === 44 && beyondBenefitStep < 3) {
      setBeyondBenefitStep(beyondBenefitStep + 1);
      return;
    }
    // Slide 50 build step: click crosses out Olympic Village tagline & reveals universal tagline
    if (currentIndex === 49 && !taglineShifted) {
      setTaglineShifted(true);
      return;
    }
    const sequence = slides[currentIndex].dataset.backup === 'true' ? backupSlideIndices : mainSlideIndices;
    const nextIndex = sequence[sequence.indexOf(currentIndex) + 1];
    if (nextIndex !== undefined) {
      goToSlide(nextIndex);
    }
  }

  function prevSlide() {
    // Slide 8 build step: going back hides Point 2 first before returning to Slide 7
    if (currentIndex === 7 && gpsPoint2Revealed) {
      setGpsPoint2(false);
      return;
    }
    // Slide 23 build step: going back hides questions first before returning to Slide 22
    if (currentIndex === 22 && fiftyQuestionsRevealed) {
      setFiftyQuestions(false);
      return;
    }
    // Slide 26 build steps: going back glides marker to previous dot before returning to Slide 25
    if (currentIndex === 25 && followStepIndex > 0) {
      setFollowStep(followStepIndex - 1);
      return;
    }
    // Slide 27 build step: going back hides Point 2 first before returning to Slide 26
    if (currentIndex === 26 && whyPoint2Revealed) {
      setWhyPoint2(false);
      return;
    }
    // Slide 44 build step: going back hides Instagram video first before returning to Beyond the Games
    if (currentIndex === 43 && beyondIgRevealed) {
      setBeyondIgRevealed(false);
      return;
    }
    // Slide 45 build steps: going back steps through benefits (3 -> 2 -> 1 -> 0) before returning to Slide 44
    if (currentIndex === 44 && beyondBenefitStep > 0) {
      setBeyondBenefitStep(beyondBenefitStep - 1);
      return;
    }
    // Slide 50 build step: going back un-crosses tagline before returning to Slide 49
    if (currentIndex === 49 && taglineShifted) {
      setTaglineShifted(false);
      return;
    }
    if (currentIndex > 0) {
      const target = currentIndex - 1;
      // Stepping backward into a build slide shows its revealed state
      goToSlide(target, {
        revealBuild:
          target === 7 ||
          target === 22 ||
          target === 25 ||
          target === 26 ||
          target === 43 ||
          target === 44 ||
          target === 49,
      });
    }
  }

  function replayCurrentSlide() {
    goToSlide(currentIndex, { forceReplay: true });
  }

  /* ========================================================================
     8. Slide Overview Drawer & HUD Auto-Hide
     ======================================================================== */
  function buildOverviewGrid() {
    overviewGrid.innerHTML = '';
    SLIDE_META.forEach((meta, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `overview-card${meta.backup ? ' is-backup' : ''}`;
      btn.dataset.slideIdx = String(idx);
      const sectionLabel = meta.backup
        ? 'Q&A BACKUP'
        : meta.section
          ? `MAIN / ${meta.section.toUpperCase()}`
          : idx <= 11
            ? 'MAIN / INTRODUCTION'
            : 'MAIN / PRODUCT';
      btn.innerHTML = `
        <span class="overview-card-section">${sectionLabel}</span>
        <span class="overview-card-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="overview-card-title">${meta.title}</span>
        <span class="overview-card-note">${meta.note}</span>
      `;
      btn.addEventListener('click', () => {
        setOverviewOpen(false);
        goToSlide(idx);
      });
      overviewGrid.appendChild(btn);
    });
  }

  function updateOverviewHighlight() {
    const cards = overviewGrid.querySelectorAll('.overview-card');
    cards.forEach((card, i) => {
      card.classList.toggle('is-current', i === currentIndex);
    });
  }

  function setOverviewOpen(open) {
    overviewOpen = open;
    overviewModal.classList.toggle('is-open', open);
    overviewModal.setAttribute('aria-hidden', String(!open));
    if (open) {
      updateOverviewHighlight();
      overviewClose.focus();
    } else {
      gridBtn.focus();
    }
  }

  function wakeHud() {
    presenterHud.classList.remove('is-idle');
    clearTimeout(hudIdleTimerId);
    hudIdleTimerId = setTimeout(() => {
      if (!overviewOpen && !presenterHud.matches(':hover')) {
        presenterHud.classList.add('is-idle');
      }
    }, 2600);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  /* ========================================================================
     9. Input Listeners (Keyboard, Pointer, Touch, Hash)
     ======================================================================== */
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (overviewOpen) {
      if (e.key === 'Escape' || e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setOverviewOpen(false);
      }
      return;
    }
    if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (['Enter', ' '].includes(e.key) && e.target.closest?.('a, button')) return;

    switch (e.key) {
      case 'ArrowRight':
      case ' ':
      case 'Enter':
      case 'PageDown':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'Backspace':
      case 'PageUp':
        e.preventDefault();
        prevSlide();
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(lastMainIndex);
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        replayCurrentSlide();
        wakeHud();
        break;
      case 'g':
      case 'G':
        e.preventDefault();
        setOverviewOpen(true);
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      default:
        if (/^[1-9]$/.test(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (idx < totalSlides) {
            e.preventDefault();
            goToSlide(idx);
          }
        }
        break;
    }
  });

  // Click on stage left/right zones to navigate cleanly
  viewport.addEventListener('click', (e) => {
    if (overviewOpen) return;
    if (e.target.closest('.presenter-hud, .overview-modal, .lily-comp-pip, a, button')) return;

    const xRatio = e.clientX / window.innerWidth;
    if (xRatio < 0.28) {
      prevSlide();
    } else {
      nextSlide();
    }
  });

  // Touch swipe support
  viewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  viewport.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    },
    { passive: true }
  );

  // HUD button bindings
  prevBtn.addEventListener('click', () => {
    prevSlide();
    wakeHud();
  });
  nextBtn.addEventListener('click', () => {
    nextSlide();
    wakeHud();
  });
  replayBtn.addEventListener('click', () => {
    replayCurrentSlide();
    wakeHud();
  });
  gridBtn.addEventListener('click', () => setOverviewOpen(true));
  fsBtn.addEventListener('click', () => toggleFullscreen());
  overviewClose.addEventListener('click', () => setOverviewOpen(false));
  overviewModal.addEventListener('click', (e) => {
    if (e.target === overviewModal) setOverviewOpen(false);
  });

  window.addEventListener('mousemove', wakeHud, { passive: true });
  window.addEventListener('resize', updateStageScale);
  window.addEventListener('hashchange', () => {
    const idx = parseInitialSlide();
    if (idx !== currentIndex) {
      goToSlide(idx);
    }
  });
  document.addEventListener('fullscreenchange', updateStageScale);

  /* ========================================================================
     10. Initialization
     ======================================================================== */
  function parseInitialSlide() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (!match) return 0;
    const n = parseInt(match[1], 10) - 1;
    return Number.isNaN(n) ? 0 : Math.max(0, Math.min(totalSlides - 1, n));
  }

  buildOverviewGrid();
  updateStageScale();
  wakeHud();

  const initialSlide = parseInitialSlide();
  goToSlide(initialSlide, { forceReplay: true });
})();
