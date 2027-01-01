/* ============================================================================
   «جاسوس» — موتور اصلی بازی، وضعیت، تایمر، رأی‌گیری و گرافیک پس‌زمینه
   ============================================================================ */

(function () {
  'use strict';

  const { WORD_PACKS, shuffle, toFaDigits } = window.JasoosData;
  const Audio = window.JasoosAudio;

  const STORAGE_KEY = 'jasoos_persian_v1';
  const RING_CIRCUMFERENCE = 2 * Math.PI * 96; // 603.19
  const HOLD_CIRCUMFERENCE = 2 * Math.PI * 52; // 326.73

  /* -------------------- آیکون‌های SVG دسته‌بندی‌ها -------------------- */
  const ICONS = {
    'map-pin': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    spyRole: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16" opacity="0.5"/></svg>',
    citizenRole: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    winShield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    winSpy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>'
  };

  /* -------------------- وضعیت پیش‌فرض و ذخیره‌سازی -------------------- */
  const DEFAULT_STATE = {
    playerCount: 5,
    spyCount: 1,
    timerMinutes: 5,
    playerNames: Array.from({ length: 12 }, (_, i) => `بازیکن ${toFaDigits(i + 1)}`),
    selectedPackIds: WORD_PACKS.map((p) => p.id),
    customWords: [],
    options: {
      spyCategory: true,
      spyPartners: true,
      undercover: false,
      starter: true
    },
    prefs: {
      sound: true,
      holdReveal: false,
      noRepeat: true
    },
    usedWords: [],
    scores: {}
  };

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        options: { ...DEFAULT_STATE.options, ...(parsed.options || {}) },
        prefs: { ...DEFAULT_STATE.prefs, ...(parsed.prefs || {}) },
        playerNames:
          Array.isArray(parsed.playerNames) && parsed.playerNames.length === 12
            ? parsed.playerNames
            : structuredClone(DEFAULT_STATE.playerNames),
        selectedPackIds:
          Array.isArray(parsed.selectedPackIds) && parsed.selectedPackIds.length > 0
            ? parsed.selectedPackIds
            : structuredClone(DEFAULT_STATE.selectedPackIds),
        customWords: Array.isArray(parsed.customWords) ? parsed.customWords : [],
        usedWords: Array.isArray(parsed.usedWords) ? parsed.usedWords : [],
        scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {}
      };
    } catch (err) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (err) {
      // Ignore quota errors
    }
  }

  let store = loadStore();
  Audio.setEnabled(store.prefs.sound);

  /* -------------------- وضعیت دور جاری -------------------- */
  let currentView = 'home';
  let round = null;
  let timerHandle = null;
  let holdTimer = null;
  let holdRaf = null;
  let holdStartAt = 0;
  let isHolding = false;

  /* -------------------- ابزارهای کمکی DOM -------------------- */
  const $ = (id) => document.getElementById(id);

  function getAllPacks() {
    const packs = WORD_PACKS.slice();
    if (store.customWords.length > 0) {
      packs.push({
        id: 'custom',
        name: 'کلمات دلخواه من',
        icon: 'star',
        color: '#facc15',
        description: 'کلمات اختصاصی اضافه‌شده توسط شما',
        words: store.customWords.slice()
      });
    }
    return packs;
  }

  function getPlayerName(index) {
    const raw = (store.playerNames[index] || '').trim();
    return raw || `بازیکن ${toFaDigits(index + 1)}`;
  }

  function maxSpiesFor(playerCount) {
    return Math.max(1, Math.min(3, Math.floor((playerCount - 1) / 2)));
  }

  function formatTime(totalSeconds) {
    const sec = Math.max(0, Math.ceil(totalSeconds));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return toFaDigits(`${mm}:${ss}`);
  }

  function showToast(message) {
    const container = $('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2500);
  }

  /* -------------------- ناوبری صفحات -------------------- */
  function showView(viewId) {
    currentView = viewId;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = $(`view-${viewId}`);
    if (target) target.classList.add('active');

    const isHome = viewId === 'home';
    $('btn-back').hidden = isHome;
    $('brand-mini').hidden = isHome;

    if (viewId !== 'discuss') {
      pauseTimer(true);
    }
    if (viewId === 'home') updateHomeStats();
    if (viewId === 'setup') renderSetup();
    if (viewId === 'words') renderWordManager();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBack() {
    Audio.click();
    if (currentView === 'setup' || currentView === 'words') {
      showView('home');
    } else if (currentView === 'reveal') {
      if (confirm('آیا می‌خواهید این دور را لغو کرده و به تنظیمات برگردید؟')) {
        showView('setup');
      }
    } else if (currentView === 'discuss') {
      if (confirm('پایان دادن به دور فعلی و بازگشت به تنظیمات؟')) {
        stopTimer();
        showView('setup');
      }
    } else if (currentView === 'vote') {
      showView('discuss');
      if (round && !round.timerPaused && round.remainingSeconds > 0 && round.totalSeconds > 0) {
        resumeTimer();
      }
    } else if (currentView === 'spy-guess') {
      showView('discuss');
      if (round && !round.timerPaused && round.remainingSeconds > 0 && round.totalSeconds > 0) {
        resumeTimer();
      }
    } else if (currentView === 'result') {
      showView('setup');
    }
  }

  /* -------------------- مودال‌ها -------------------- */
  function openModal(id) {
    Audio.click();
    const modal = $(id);
    if (!modal) return;
    modal.hidden = false;
    if (id === 'modal-settings') {
      $('pref-sound').checked = store.prefs.sound;
      $('pref-hold-reveal').checked = store.prefs.holdReveal;
      $('pref-no-repeat').checked = store.prefs.noRepeat;
    }
    if (id === 'modal-cheatsheet') {
      renderCheatSheet();
    }
  }

  function closeModal(id) {
    const modal = $(id);
    if (modal) modal.hidden = true;
  }

  /* -------------------- ۱. آمار صفحه اصلی -------------------- */
  function updateHomeStats() {
    const packs = getAllPacks();
    const totalWords = packs.reduce((sum, p) => sum + p.words.length, 0);
    $('home-pack-count').textContent = toFaDigits(packs.length);
    $('home-word-count').textContent = toFaDigits(totalWords);
  }

  function updateSoundIcon() {
    $('icon-sound-on').hidden = !store.prefs.sound;
    $('icon-sound-off').hidden = store.prefs.sound;
  }

  /* -------------------- ۲. صفحه تنظیمات بازی -------------------- */
  function renderSetup() {
    const maxS = maxSpiesFor(store.playerCount);
    if (store.spyCount > maxS) store.spyCount = maxS;

    $('players-val').textContent = toFaDigits(store.playerCount);
    $('spies-val').textContent = toFaDigits(store.spyCount);
    $('spy-cap-hint').textContent = `حداکثر ${toFaDigits(maxS)} جاسوس مجاز است`;

    const badge = $('balance-badge');
    const ratio = store.spyCount / store.playerCount;
    if (ratio <= 0.22) {
      badge.textContent = 'استاندارد و متعادل';
      badge.className = 'chip chip-gold';
    } else if (ratio <= 0.34) {
      badge.textContent = 'چالشی و هیجان‌انگیز';
      badge.className = 'chip chip-crimson';
    } else {
      badge.textContent = 'سخت برای شهروندان';
      badge.className = 'chip chip-crimson';
    }

    // نام بازیکنان
    const namesGrid = $('player-names-grid');
    namesGrid.innerHTML = '';
    for (let i = 0; i < store.playerCount; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'name-input-wrap';

      const num = document.createElement('span');
      num.className = 'name-input-num';
      num.textContent = toFaDigits(i + 1);

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'name-input';
      input.maxLength = 20;
      input.value = store.playerNames[i] || '';
      input.placeholder = `بازیکن ${toFaDigits(i + 1)}`;
      input.addEventListener('input', () => {
        store.playerNames[i] = input.value;
        saveStore();
      });

      wrap.appendChild(num);
      wrap.appendChild(input);
      namesGrid.appendChild(wrap);
    }

    // زمان
    $('timer-summary-chip').textContent =
      store.timerMinutes > 0 ? `${toFaDigits(store.timerMinutes)} دقیقه` : 'بدون محدودیت';
    document.querySelectorAll('#timer-chips .seg-chip').forEach((btn) => {
      const mins = Number(btn.dataset.minutes);
      btn.classList.toggle('active', mins === store.timerMinutes);
    });

    // سوییچ‌های حالت بازی
    $('opt-spy-category').checked = store.options.spyCategory;
    $('opt-spy-partners').checked = store.options.spyPartners;
    $('opt-undercover').checked = store.options.undercover;
    $('opt-starter').checked = store.options.starter;

    // بسته‌های کلمات
    const packs = getAllPacks();
    const validIds = packs.map((p) => p.id);
    store.selectedPackIds = store.selectedPackIds.filter((id) => validIds.includes(id));
    if (store.selectedPackIds.length === 0) {
      store.selectedPackIds = [WORD_PACKS[0].id];
    }

    const packsGrid = $('setup-packs-grid');
    packsGrid.innerHTML = '';
    let activeWordTotal = 0;

    packs.forEach((pack) => {
      const isSelected = store.selectedPackIds.includes(pack.id);
      if (isSelected) activeWordTotal += pack.words.length;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `pack-card${isSelected ? ' selected' : ''}`;
      card.style.setProperty('--pack-color', pack.color);

      const top = document.createElement('div');
      top.className = 'pack-top';

      const icon = document.createElement('span');
      icon.className = 'pack-icon';
      icon.innerHTML = ICONS[pack.icon] || ICONS.box;

      const check = document.createElement('span');
      check.className = 'pack-check';
      check.textContent = '✓';

      top.appendChild(icon);
      top.appendChild(check);

      const title = document.createElement('span');
      title.className = 'pack-name';
      title.textContent = pack.name;

      const count = document.createElement('span');
      count.className = 'pack-count';
      count.textContent = `${toFaDigits(pack.words.length)} کلمه`;

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(count);

      card.addEventListener('click', () => {
        Audio.click();
        const idx = store.selectedPackIds.indexOf(pack.id);
        if (idx >= 0) {
          if (store.selectedPackIds.length === 1) {
            showToast('حداقل یک دسته باید فعال باشد');
            return;
          }
          store.selectedPackIds.splice(idx, 1);
        } else {
          store.selectedPackIds.push(pack.id);
        }
        saveStore();
        renderSetup();
      });

      packsGrid.appendChild(card);
    });

    $('active-words-summary').textContent =
      `${toFaDigits(store.selectedPackIds.length)} دسته فعال · ${toFaDigits(activeWordTotal)} کلمه آماده بازی`;
  }

  /* -------------------- ۳. شروع دور و انتخاب کلمه -------------------- */
  function pickRoundWord() {
    const packs = getAllPacks().filter((p) => store.selectedPackIds.includes(p.id));
    let pool = [];
    packs.forEach((pack) => {
      pack.words.forEach((word) => {
        const key = `${pack.id}::${word}`;
        pool.push({ pack, word, key });
      });
    });

    if (store.prefs.noRepeat) {
      const fresh = pool.filter((item) => !store.usedWords.includes(item.key));
      if (fresh.length === 0) {
        // پاک کردن تاریخچه این دسته‌ها تا دوباره بازی شوند
        const poolKeys = new Set(pool.map((i) => i.key));
        store.usedWords = store.usedWords.filter((k) => !poolKeys.has(k));
        showToast('همه کلمات این بسته‌ها بازی شدند — فهرست بازنشانی شد');
      } else {
        pool = fresh;
      }
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (store.prefs.noRepeat) {
      store.usedWords.push(chosen.key);
      saveStore();
    }

    // انتخاب کلمه نزدیک (برای حالت نفوذی)
    let decoyWord = null;
    if (store.options.undercover && chosen.pack.words.length >= 2) {
      const others = chosen.pack.words.filter((w) => w !== chosen.word);
      decoyWord = others[Math.floor(Math.random() * others.length)];
    }

    // ساخت لیست کلمات احتمالی (۱۲ یا ۱۶ کلمه شامل کلمه اصلی)
    let candidateSource = chosen.pack.words.filter((w) => w !== chosen.word);
    if (candidateSource.length < 11) {
      const extras = WORD_PACKS.flatMap((p) => p.words).filter(
        (w) => w !== chosen.word && !candidateSource.includes(w)
      );
      candidateSource = candidateSource.concat(shuffle(extras).slice(0, 11 - candidateSource.length));
    }
    const candidates = shuffle([chosen.word, ...shuffle(candidateSource).slice(0, 11)]);
    const cheatCandidates = shuffle([chosen.word, ...shuffle(candidateSource).slice(0, 15)]);

    return {
      pack: chosen.pack,
      word: chosen.word,
      decoyWord,
      candidates,
      cheatCandidates
    };
  }

  function startNewRound() {
    Audio.cardFlip();
    const { pack, word, decoyWord, candidates, cheatCandidates } = pickRoundWord();

    const players = Array.from({ length: store.playerCount }, (_, i) => ({
      index: i,
      name: getPlayerName(i),
      role: 'citizen',
      suspicion: 0 // 0=normal, 1=sus, 2=clear
    }));

    const spyIndices = shuffle(players.map((p) => p.index)).slice(0, store.spyCount);
    spyIndices.forEach((idx) => {
      players[idx].role = 'spy';
    });

    const starterIndex = Math.floor(Math.random() * players.length);
    const totalSeconds = store.timerMinutes * 60;

    round = {
      players,
      spyIndices,
      starterIndex,
      pack,
      word,
      decoyWord,
      isUndercover: Boolean(store.options.undercover && decoyWord),
      candidates,
      cheatCandidates,
      struckWords: new Set(),
      revealCursor: 0,
      hasSeenCurrent: false,
      totalSeconds,
      remainingSeconds: totalSeconds,
      timerPaused: false,
      lastTickAt: 0,
      lastBeepSecond: -1,
      // رأی‌گیری
      voteMode: 'group',
      groupSelectedIndex: null,
      ballotCursor: 0,
      ballotSelection: null,
      ballotTallies: {},
      allowedSuspects: null, // در حالت تساوی
      guessTrigger: 'caught', // 'caught' | 'interrupt'
      accusedIndex: null
    };

    showView('reveal');
    renderRevealCard();
  }

  /* -------------------- ۴. نمایش نوبتی کارت -------------------- */
  function renderRevealCard() {
    const player = round.players[round.revealCursor];
    const isLast = round.revealCursor === round.players.length - 1;
    const isSpy = player.role === 'spy';

    round.hasSeenCurrent = false;
    clearHoldState();

    // بازگرداندن کارت به حالت پشت
    const cardEl = $('role-card');
    cardEl.classList.remove('flipped');

    // اطلاعات هدر و پیشرفت
    $('reveal-progress-label').textContent =
      `نفر ${toFaDigits(round.revealCursor + 1)} از ${toFaDigits(round.players.length)}`;
    $('reveal-avatar').textContent = player.name.charAt(0) || toFaDigits(round.revealCursor + 1);
    $('reveal-player-name').textContent = player.name;

    const holdMode = store.prefs.holdReveal;
    $('reveal-mode-hint').textContent = holdMode
      ? 'حالت امن: برای دیدن کارت نگه دارید'
      : 'برای دیدن نقش، کارت را لمس کنید';
    $('card-back-title').textContent = holdMode
      ? 'انگشت خود را نگه دارید'
      : 'لمس کنید تا کارت باز شود';

    // نقاط پیشرفت
    const dots = $('reveal-dots');
    dots.innerHTML = '';
    round.players.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'progress-dot';
      if (idx < round.revealCursor) dot.classList.add('done');
      else if (idx === round.revealCursor) dot.classList.add('active');
      dots.appendChild(dot);
    });

    // آماده‌سازی روی کارت
    const front = $('card-front');
    const stamp = $('card-role-stamp');
    const roleIcon = $('card-role-icon');
    const eyebrow = $('card-role-eyebrow');
    const secretWord = $('card-secret-word');
    const badges = $('card-meta-badges');
    const tip = $('card-tip');

    badges.innerHTML = '';

    if (isSpy && !round.isUndercover) {
      front.classList.add('is-spy');
      stamp.textContent = 'مأمور نفوذی';
      roleIcon.innerHTML = ICONS.spyRole;
      eyebrow.textContent = 'مأموریت شما';
      secretWord.textContent = 'شما جاسوس هستید!';

      if (store.options.spyCategory) {
        const catChip = document.createElement('span');
        catChip.className = 'chip chip-gold';
        catChip.textContent = `دسته: ${round.pack.name}`;
        badges.appendChild(catChip);
      }

      if (store.options.spyPartners && round.spyIndices.length > 1) {
        const partnerNames = round.spyIndices
          .filter((i) => i !== player.index)
          .map((i) => round.players[i].name)
          .join('، ');
        const pChip = document.createElement('span');
        pChip.className = 'chip chip-crimson';
        pChip.textContent = `هم‌دست شما: ${partnerNames}`;
        badges.appendChild(pChip);
      }

      tip.textContent =
        'با هوشمندی سؤال بپرسید و جواب بدهید تا کسی شک نکند و هم‌زمان کلمه اصلی را کشف کنید!';
    } else {
      // شهروند یا نفوذی (در حالت کلمه نزدیک، کارت نفوذی دقیقاً شبیه شهروند است)
      front.classList.remove('is-spy');
      stamp.textContent = 'شهروند';
      roleIcon.innerHTML = ICONS.citizenRole;
      eyebrow.textContent = 'کلمه مخفی این دور';
      secretWord.textContent = isSpy && round.isUndercover ? round.decoyWord : round.word;

      const catChip = document.createElement('span');
      catChip.className = 'chip chip-cyan';
      catChip.textContent = `دسته: ${round.pack.name}`;
      badges.appendChild(catChip);

      tip.textContent =
        'سؤال‌هایی بپرسید که هم‌تیمی‌ها متوجه شوند شما کلمه را می‌دانید، اما جاسوس سرنخ نگیرد.';
    }

    const nextBtn = $('btn-next-player');
    nextBtn.disabled = true;
    $('btn-next-player-label').textContent = isLast
      ? 'پنهان کردن و شروع گفتگو!'
      : 'پنهان کردن و نفر بعدی';
  }

  function revealCardOpen() {
    const cardEl = $('role-card');
    if (cardEl.classList.contains('flipped')) return;
    cardEl.classList.add('flipped');

    const player = round.players[round.revealCursor];
    if (!round.hasSeenCurrent) {
      if (player.role === 'spy' && !round.isUndercover) {
        Audio.revealSpy();
      } else {
        Audio.revealCitizen();
      }
      round.hasSeenCurrent = true;
      $('btn-next-player').disabled = false;
    } else {
      Audio.cardFlip();
    }
  }

  function revealCardClose() {
    const cardEl = $('role-card');
    if (!cardEl.classList.contains('flipped')) return;
    cardEl.classList.remove('flipped');
    Audio.cardFlip();
  }

  function clearHoldState() {
    isHolding = false;
    clearTimeout(holdTimer);
    cancelAnimationFrame(holdRaf);
    const ring = $('hold-ring-progress');
    if (ring) ring.style.strokeDashoffset = String(HOLD_CIRCUMFERENCE);
  }

  function bindCardInteractions() {
    const card = $('role-card');
    const ring = $('hold-ring-progress');
    const HOLD_MS = 220;

    card.addEventListener('pointerdown', (e) => {
      if (!store.prefs.holdReveal || currentView !== 'reveal') return;
      e.preventDefault();
      isHolding = true;
      holdStartAt = performance.now();

      const step = (now) => {
        if (!isHolding) return;
        const pct = Math.min(1, (now - holdStartAt) / HOLD_MS);
        ring.style.strokeDashoffset = String(HOLD_CIRCUMFERENCE * (1 - pct));
        if (pct < 1) {
          holdRaf = requestAnimationFrame(step);
        }
      };
      holdRaf = requestAnimationFrame(step);

      holdTimer = setTimeout(() => {
        if (isHolding) revealCardOpen();
      }, HOLD_MS);
    });

    const endHold = () => {
      if (!store.prefs.holdReveal) return;
      clearHoldState();
      revealCardClose();
    };

    card.addEventListener('pointerup', endHold);
    card.addEventListener('pointerleave', endHold);
    card.addEventListener('pointercancel', endHold);

    card.addEventListener('click', () => {
      if (store.prefs.holdReveal || currentView !== 'reveal') return;
      if (card.classList.contains('flipped')) {
        revealCardClose();
      } else {
        revealCardOpen();
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (card.classList.contains('flipped')) revealCardClose();
        else revealCardOpen();
      }
    });
  }

  function advanceRevealPlayer() {
    Audio.click();
    const cardEl = $('role-card');
    const proceed = () => {
      if (round.revealCursor < round.players.length - 1) {
        round.revealCursor += 1;
        renderRevealCard();
      } else {
        enterDiscussion();
      }
    };

    if (cardEl.classList.contains('flipped')) {
      cardEl.classList.remove('flipped');
      setTimeout(proceed, 260);
    } else {
      proceed();
    }
  }

  /* -------------------- ۵. مرحله گفتگو و تایمر -------------------- */
  function enterDiscussion() {
    showView('discuss');

    const starterBanner = $('starter-banner');
    if (store.options.starter) {
      starterBanner.hidden = false;
      $('starter-name').textContent = round.players[round.starterIndex].name;
    } else {
      starterBanner.hidden = true;
    }

    $('discuss-category-chip').textContent = `دسته: ${round.pack.name}`;
    $('discuss-spy-count-chip').textContent = `${toFaDigits(round.spyIndices.length)} ${
      round.isUndercover ? 'نفوذی' : 'جاسوس'
    } در جمع`;

    renderSuspectsGrid();
    updateTimerUI();

    if (round.totalSeconds > 0) {
      round.timerPaused = false;
      startTimerLoop();
    } else {
      $('timer-status').textContent = 'زمان آزاد';
      $('timer-digits').textContent = '∞';
      $('timer-fg-ring').style.strokeDashoffset = '0';
      $('btn-timer-toggle').hidden = true;
      $('btn-timer-add').hidden = true;
    }
  }

  function renderSuspectsGrid() {
    const grid = $('suspects-grid');
    grid.innerHTML = '';
    round.players.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suspect-chip';
      if (p.suspicion === 1) btn.classList.add('state-sus');
      if (p.suspicion === 2) btn.classList.add('state-clear');

      const nameSpan = document.createElement('span');
      nameSpan.textContent = p.name;

      const badge = document.createElement('span');
      badge.className = 'mark-badge';
      badge.textContent = p.suspicion === 1 ? 'مشکوک' : p.suspicion === 2 ? 'تبرئه' : '؟';

      btn.appendChild(nameSpan);
      btn.appendChild(badge);

      btn.addEventListener('click', () => {
        Audio.click();
        p.suspicion = (p.suspicion + 1) % 3;
        renderSuspectsGrid();
      });

      grid.appendChild(btn);
    });
  }

  function startTimerLoop() {
    stopTimer();
    $('btn-timer-toggle').hidden = false;
    $('btn-timer-add').hidden = false;
    round.lastTickAt = Date.now();
    $('icon-timer-pause').hidden = false;
    $('icon-timer-play').hidden = true;
    $('timer-status').textContent = 'در حال گفتگو';

    timerHandle = setInterval(() => {
      if (!round || round.timerPaused) return;
      const now = Date.now();
      const dt = (now - round.lastTickAt) / 1000;
      round.lastTickAt = now;
      round.remainingSeconds = Math.max(0, round.remainingSeconds - dt);

      const ceilSec = Math.ceil(round.remainingSeconds);
      if (ceilSec <= 10 && ceilSec > 0 && ceilSec !== round.lastBeepSecond) {
        round.lastBeepSecond = ceilSec;
        Audio.tick(ceilSec <= 5);
      }

      updateTimerUI();

      if (round.remainingSeconds <= 0) {
        stopTimer();
        Audio.alarm();
        $('timer-status').textContent = 'زمان تمام شد!';
        showToast('زمان تمام شد! حالا باید رأی‌گیری کنید');
      }
    }, 150);
  }

  function pauseTimer(silent) {
    if (!round) return;
    if (!silent) round.timerPaused = true;
    clearInterval(timerHandle);
    timerHandle = null;
    if (!silent) {
      $('icon-timer-pause').hidden = true;
      $('icon-timer-play').hidden = false;
      $('timer-status').textContent = 'متوقف شده';
    }
  }

  function resumeTimer() {
    if (!round || round.totalSeconds <= 0 || round.remainingSeconds <= 0) return;
    round.timerPaused = false;
    startTimerLoop();
  }

  function stopTimer() {
    clearInterval(timerHandle);
    timerHandle = null;
  }

  function updateTimerUI() {
    if (!round) return;
    const stage = $('timer-stage');
    if (round.totalSeconds <= 0) return;

    $('timer-digits').textContent = formatTime(round.remainingSeconds);
    const ratio = Math.min(1, round.remainingSeconds / round.totalSeconds);
    $('timer-fg-ring').style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

    stage.classList.remove('warning', 'danger');
    if (round.remainingSeconds <= 15) stage.classList.add('danger');
    else if (round.remainingSeconds <= 35) stage.classList.add('warning');
  }

  /* -------------------- ۶. لیست کلمات احتمالی (Cheat Sheet) -------------------- */
  function renderCheatSheet() {
    if (!round) return;
    $('cheat-subtitle').textContent = `دسته «${round.pack.name}» — روی هر کلمه بزنید تا خط بخورد`;
    const grid = $('cheatsheet-grid');
    grid.innerHTML = '';

    round.cheatCandidates.forEach((word) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cheat-item${round.struckWords.has(word) ? ' struck' : ''}`;
      btn.textContent = word;
      btn.addEventListener('click', () => {
        Audio.click();
        if (round.struckWords.has(word)) round.struckWords.delete(word);
        else round.struckWords.add(word);
        btn.classList.toggle('struck');
      });
      grid.appendChild(btn);
    });
  }

  /* -------------------- ۷. رأی‌گیری -------------------- */
  function openVoting(allowedSuspects) {
    Audio.click();
    pauseTimer(true);
    round.allowedSuspects = allowedSuspects || null;
    round.groupSelectedIndex = null;
    round.ballotCursor = 0;
    round.ballotSelection = null;
    round.ballotTallies = {};
    round.players.forEach((p) => {
      round.ballotTallies[p.index] = 0;
    });

    setVoteMode(allowedSuspects ? 'group' : 'group');
    showView('vote');
    renderVoteGroup();
    renderVoteSecret();

    if (allowedSuspects) {
      $('vote-subtitle').textContent = 'تساوی در رأی‌گیری! حالا به صورت گروهی یکی از متهمان مساوی را انتخاب کنید';
    } else {
      $('vote-subtitle').textContent = 'بازیکنی که گروه او را جاسوس می‌داند انتخاب کنید';
    }
  }

  function setVoteMode(mode) {
    round.voteMode = mode;
    $('tab-vote-group').classList.toggle('active', mode === 'group');
    $('tab-vote-secret').classList.toggle('active', mode === 'secret');
    $('vote-group-panel').hidden = mode !== 'group';
    $('vote-secret-panel').hidden = mode !== 'secret';
  }

  function renderVoteGroup() {
    const grid = $('vote-group-grid');
    grid.innerHTML = '';
    const confirmBtn = $('btn-confirm-group-vote');
    confirmBtn.disabled = round.groupSelectedIndex === null;

    round.players.forEach((p) => {
      if (round.allowedSuspects && !round.allowedSuspects.includes(p.index)) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vote-card${round.groupSelectedIndex === p.index ? ' selected' : ''}`;

      const av = document.createElement('span');
      av.className = 'vote-avatar';
      av.textContent = p.name.charAt(0) || toFaDigits(p.index + 1);

      const name = document.createElement('span');
      name.textContent = p.name;

      btn.appendChild(av);
      btn.appendChild(name);

      btn.addEventListener('click', () => {
        Audio.click();
        round.groupSelectedIndex = p.index;
        renderVoteGroup();
      });

      grid.appendChild(btn);
    });
  }

  function renderVoteSecret() {
    const voter = round.players[round.ballotCursor];
    $('ballot-avatar').textContent = voter.name.charAt(0) || toFaDigits(voter.index + 1);
    $('ballot-step-label').textContent =
      `رأی‌دهنده ${toFaDigits(round.ballotCursor + 1)} از ${toFaDigits(round.players.length)}`;
    $('ballot-voter-name').textContent = voter.name;

    const btnCast = $('btn-cast-ballot');
    btnCast.disabled = round.ballotSelection === null;
    btnCast.textContent =
      round.ballotCursor === round.players.length - 1
        ? 'ثبت آخرین رأی و شمارش آرا'
        : 'ثبت رأی مخفی و نفر بعدی';

    const grid = $('vote-secret-grid');
    grid.innerHTML = '';
    round.players.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vote-card${round.ballotSelection === p.index ? ' selected' : ''}`;
      btn.disabled = p.index === voter.index;

      const av = document.createElement('span');
      av.className = 'vote-avatar';
      av.textContent = p.name.charAt(0) || toFaDigits(p.index + 1);

      const name = document.createElement('span');
      name.textContent = p.index === voter.index ? `${p.name} (شما)` : p.name;

      btn.appendChild(av);
      btn.appendChild(name);

      btn.addEventListener('click', () => {
        Audio.click();
        round.ballotSelection = p.index;
        renderVoteSecret();
      });

      grid.appendChild(btn);
    });
  }

  function handleAccusation(accusedIndex) {
    round.accusedIndex = accusedIndex;
    const accused = round.players[accusedIndex];
    if (accused.role === 'spy') {
      // جاسوس شناسایی شد -> فرصت طلایی حدس آخر!
      Audio.revealSpy();
      round.guessTrigger = 'caught';
      openSpyGuess();
    } else {
      // شهروند بی‌گناه متهم شد -> پیروزی جاسوس!
      finalizeRound({
        winner: 'spy',
        reason: 'wrong-vote',
        title: 'جاسوس فرار کرد!',
        desc: `گروه به اشتباه «${accused.name}» را متهم کرد؛ در حالی که او یک شهروند بی‌گناه بود.`
      });
    }
  }

  /* -------------------- ۸. حدس کلمه توسط جاسوس -------------------- */
  function openSpyGuess() {
    showView('spy-guess');
    if (round.guessTrigger === 'interrupt') {
      $('spy-guess-badge').textContent = 'حدس زودهنگام جاسوس';
      $('spy-guess-title').textContent = 'ریسک بزرگ برای پیروزی فوری!';
      $('spy-guess-desc').textContent =
        'اگر درست حدس بزنید فوراً پیروز می‌شوید (+۴ امتیاز)، اما اگر اشتباه باشد شهروندان برنده‌اند.';
      $('btn-skip-spy-guess').textContent = 'بازگشت به گفتگو';
    } else {
      const spyName = round.players[round.accusedIndex].name;
      $('spy-guess-badge').textContent = `«${spyName}» جاسوس بود!`;
      $('spy-guess-title').textContent = 'فرصت آخر برای حدس کلمه';
      $('spy-guess-desc').textContent =
        'جاسوس شناسایی شد، اما اگر کلمه مخفی را درست حدس بزند، بازی را برمی‌گرداند!';
      $('btn-skip-spy-guess').textContent = 'انصراف و نتیجه';
    }

    $('spy-guess-category').textContent = `دسته: ${round.pack.name}`;
    const grid = $('spy-guess-grid');
    grid.innerHTML = '';

    round.candidates.forEach((word) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'guess-word-btn';
      btn.textContent = word;
      btn.addEventListener('click', () => {
        const isCorrect = word === round.word;
        if (round.guessTrigger === 'interrupt') {
          if (isCorrect) {
            finalizeRound({
              winner: 'spy',
              reason: 'early-guess',
              title: 'حدس فوق‌العاده جاسوس!',
              desc: `جاسوس با موفقیت کلمه «${round.word}» را قبل از دستگیری کشف کرد و مأموریت را برد!`
            });
          } else {
            finalizeRound({
              winner: 'citizens',
              reason: 'wrong-early-guess',
              title: 'شهروندان پیروز شدند!',
              desc: `جاسوس «${word}» را حدس زد اما اشتباه بود؛ هویتش فاش شد.`
            });
          }
        } else {
          if (isCorrect) {
            finalizeRound({
              winner: 'spy',
              reason: 'last-guess',
              title: 'بازگشت دراماتیک جاسوس!',
              desc: `با اینکه جاسوس شناسایی شد، اما در آخرین لحظه کلمه «${round.word}» را درست حدس زد!`
            });
          } else {
            finalizeRound({
              winner: 'citizens',
              reason: 'caught',
              title: 'شهروندان پیروز شدند!',
              desc: `جاسوس به‌درستی شناسایی شد و حدس «${word}» هم اشتباه بود.`
            });
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  /* -------------------- ۹. نتیجه و امتیازدهی -------------------- */
  function finalizeRound({ winner, reason, title, desc }) {
    stopTimer();
    if (winner === 'citizens') Audio.victory();
    else Audio.defeat();

    // محاسبه امتیاز این دور
    const deltas = {};
    round.players.forEach((p) => {
      let d = 0;
      if (winner === 'citizens' && p.role === 'citizen') d = 2;
      if (winner === 'spy' && p.role === 'spy') {
        if (reason === 'early-guess') d = 4;
        else if (reason === 'last-guess') d = 2;
        else d = 3;
      }
      deltas[p.index] = d;
      if (d > 0) {
        store.scores[p.name] = (store.scores[p.name] || 0) + d;
      }
    });
    saveStore();

    showView('result');

    const banner = $('result-banner');
    banner.classList.toggle('spy-win', winner === 'spy');
    $('result-emblem').innerHTML = winner === 'spy' ? ICONS.winSpy : ICONS.winShield;
    $('result-eyebrow').textContent = winner === 'spy' ? 'پیروزی تیم جاسوس' : 'پیروزی شهروندان';
    $('result-title').textContent = title;
    $('result-desc').textContent = desc;

    $('result-secret-word').textContent = round.word;
    $('result-secret-cat').textContent = `دسته‌بندی: ${round.pack.name}`;

    const decoyNote = $('result-decoy-note');
    if (round.isUndercover && round.decoyWord) {
      decoyNote.hidden = false;
      decoyNote.textContent = `کلمه نفوذی: ${round.decoyWord}`;
    } else {
      decoyNote.hidden = true;
    }

    // نمایش نقش همه بازیکنان
    const rolesList = $('roles-reveal-list');
    rolesList.innerHTML = '';
    round.players.forEach((p) => {
      const row = document.createElement('div');
      row.className = `reveal-row${p.role === 'spy' ? ' is-spy' : ''}`;

      const left = document.createElement('div');
      left.className = 'row-player';
      left.textContent = p.name;

      const right = document.createElement('div');
      right.className = 'row-right';

      if (deltas[p.index] > 0) {
        const dBadge = document.createElement('span');
        dBadge.className = 'delta-badge';
        dBadge.textContent = `+${toFaDigits(deltas[p.index])}`;
        right.appendChild(dBadge);
      }

      const roleChip = document.createElement('span');
      roleChip.className = `chip ${p.role === 'spy' ? 'chip-crimson' : 'chip-cyan'}`;
      roleChip.textContent =
        p.role === 'spy' ? (round.isUndercover ? 'نفوذی' : 'جاسوس') : 'شهروند';
      right.appendChild(roleChip);

      row.appendChild(left);
      row.appendChild(right);
      rolesList.appendChild(row);
    });

    renderScoreboard();
  }

  function renderScoreboard() {
    const list = $('scoreboard-list');
    list.innerHTML = '';

    // نمایش امتیاز بازیکنان فعلی + هر کس دیگری که امتیاز دارد
    const namesSet = new Set(round ? round.players.map((p) => p.name) : []);
    Object.keys(store.scores).forEach((name) => namesSet.add(name));

    const ranked = Array.from(namesSet)
      .map((name) => ({ name, score: store.scores[name] || 0 }))
      .sort((a, b) => b.score - a.score);

    ranked.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = 'score-row';

      const left = document.createElement('div');
      left.className = 'row-player';

      const rank = document.createElement('span');
      rank.className = 'row-rank';
      rank.textContent = toFaDigits(idx + 1);

      const name = document.createElement('span');
      name.textContent = entry.name;

      left.appendChild(rank);
      left.appendChild(name);

      const scoreVal = document.createElement('span');
      scoreVal.className = 'score-val';
      scoreVal.textContent = `${toFaDigits(entry.score)} امتیاز`;

      row.appendChild(left);
      row.appendChild(scoreVal);
      list.appendChild(row);
    });
  }

  /* -------------------- ۱۰. مدیریت دفترچه کلمات -------------------- */
  function renderWordManager(query) {
    const q = (query || $('word-search-input').value || '').trim().toLowerCase();

    // کلمات دلخواه
    $('custom-count-chip').textContent = `${toFaDigits(store.customWords.length)} کلمه`;
    const customWrap = $('custom-words-wrap');
    customWrap.innerHTML = '';
    if (store.customWords.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'panel-sub';
      empty.textContent = 'هنوز کلمه دلخواهی اضافه نکرده‌اید.';
      customWrap.appendChild(empty);
    } else {
      store.customWords.forEach((word, idx) => {
        const tag = document.createElement('span');
        tag.className = 'word-tag';
        tag.textContent = word;

        const del = document.createElement('button');
        del.type = 'button';
        del.title = 'حذف';
        del.textContent = '×';
        del.addEventListener('click', () => {
          Audio.click();
          store.customWords.splice(idx, 1);
          saveStore();
          renderWordManager(q);
          updateHomeStats();
        });

        tag.appendChild(del);
        customWrap.appendChild(tag);
      });
    }

    // مرور همه دسته‌ها
    const browser = $('word-browser-list');
    browser.innerHTML = '';
    const packs = getAllPacks();
    let anyMatch = false;

    packs.forEach((pack) => {
      const packMatches = q && pack.name.toLowerCase().includes(q);
      const matchedWords = q
        ? packMatches
          ? pack.words
          : pack.words.filter((w) => w.toLowerCase().includes(q))
        : pack.words;

      if (matchedWords.length === 0) return;
      anyMatch = true;

      const block = document.createElement('div');
      block.className = 'browser-pack-block';

      const heading = document.createElement('h4');
      const hName = document.createElement('span');
      hName.textContent = pack.name;
      const hCount = document.createElement('span');
      hCount.className = 'chip chip-gold';
      hCount.textContent = toFaDigits(matchedWords.length);
      heading.appendChild(hName);
      heading.appendChild(hCount);

      const wordsWrap = document.createElement('div');
      wordsWrap.className = 'browser-words-wrap';
      matchedWords.forEach((w) => {
        const chip = document.createElement('span');
        chip.className = 'browser-word';
        chip.textContent = w;
        wordsWrap.appendChild(chip);
      });

      block.appendChild(heading);
      block.appendChild(wordsWrap);
      browser.appendChild(block);
    });

    if (!anyMatch) {
      const none = document.createElement('p');
      none.className = 'panel-sub';
      none.style.textAlign = 'center';
      none.textContent = 'کلمه‌ای با این عبارت پیدا نشد.';
      browser.appendChild(none);
    }
  }

  /* -------------------- ۱۱. پس‌زمینه گرافیکی Canvas (رادار + ذرات) -------------------- */
  function initAmbienceCanvas() {
    const canvas = $('ambience-canvas');
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let sweepAngle = 0;
    const particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedParticles() {
      particles.length = 0;
      const count = Math.min(44, Math.max(20, Math.floor((width * height) / 28000)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.5,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -Math.random() * 0.18 - 0.04,
          alpha: Math.random() * 0.42 + 0.1,
          gold: Math.random() > 0.35
        });
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // حلقه‌های رادار ظریف در مرکز
      const cx = width * 0.5;
      const cy = height * 0.42;
      const maxR = Math.min(width, height) * 0.46;

      ctx.save();
      ctx.strokeStyle = 'rgba(229, 184, 105, 0.045)';
      ctx.lineWidth = 1;
      [0.36, 0.68, 1].forEach((f) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
        ctx.stroke();
      });

      // پرتو چرخان رادار
      if (!reduced) {
        sweepAngle = (sweepAngle + 0.0045) % (Math.PI * 2);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
        grad.addColorStop(0, 'rgba(229, 184, 105, 0.06)');
        grad.addColorStop(1, 'rgba(229, 184, 105, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, sweepAngle, sweepAngle + 0.38);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // ذرات نورانی معلق
      particles.forEach((p) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -6) {
            p.y = height + 6;
            p.x = Math.random() * width;
          }
          if (p.x < -6) p.x = width + 6;
          if (p.x > width + 6) p.x = -6;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(245, 211, 140, ${p.alpha})`
          : `rgba(56, 189, 248, ${p.alpha * 0.75})`;
        ctx.fill();
      });

      if (!reduced) requestAnimationFrame(drawFrame);
    }

    resize();
    seedParticles();
    drawFrame();
    window.addEventListener('resize', () => {
      resize();
      seedParticles();
      if (reduced) drawFrame();
    });
  }

  /* -------------------- ۱۲. اتصال رویدادها -------------------- */
  function bindEvents() {
    // نوار بالایی
    $('btn-back').addEventListener('click', handleBack);
    $('btn-rules').addEventListener('click', () => openModal('modal-rules'));
    $('btn-home-rules').addEventListener('click', () => openModal('modal-rules'));
    $('btn-settings').addEventListener('click', () => openModal('modal-settings'));
    $('btn-sound').addEventListener('click', () => {
      store.prefs.sound = !store.prefs.sound;
      Audio.setEnabled(store.prefs.sound);
      saveStore();
      updateSoundIcon();
      if (store.prefs.sound) Audio.click();
      showToast(store.prefs.sound ? 'صدا فعال شد' : 'صدا بی‌صدا شد');
    });

    // بستن مودال‌ها
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Audio.click();
        closeModal(btn.dataset.closeModal);
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    // صفحه اصلی
    $('btn-go-setup').addEventListener('click', () => {
      Audio.click();
      showView('setup');
    });
    $('btn-go-words').addEventListener('click', () => {
      Audio.click();
      showView('words');
    });

    // تنظیمات بازی
    $('players-dec').addEventListener('click', () => {
      if (store.playerCount > 3) {
        Audio.click();
        store.playerCount -= 1;
        saveStore();
        renderSetup();
      }
    });
    $('players-inc').addEventListener('click', () => {
      if (store.playerCount < 12) {
        Audio.click();
        store.playerCount += 1;
        saveStore();
        renderSetup();
      }
    });
    $('spies-dec').addEventListener('click', () => {
      if (store.spyCount > 1) {
        Audio.click();
        store.spyCount -= 1;
        saveStore();
        renderSetup();
      }
    });
    $('spies-inc').addEventListener('click', () => {
      const cap = maxSpiesFor(store.playerCount);
      if (store.spyCount < cap) {
        Audio.click();
        store.spyCount += 1;
        saveStore();
        renderSetup();
      } else {
        showToast(`برای ${toFaDigits(store.playerCount)} بازیکن حداکثر ${toFaDigits(cap)} جاسوس مجاز است`);
      }
    });

    $('btn-reset-names').addEventListener('click', () => {
      Audio.click();
      store.playerNames = structuredClone(DEFAULT_STATE.playerNames);
      saveStore();
      renderSetup();
      showToast('نام بازیکنان به پیش‌فرض بازگشت');
    });

    document.querySelectorAll('#timer-chips .seg-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        Audio.click();
        store.timerMinutes = Number(chip.dataset.minutes);
        saveStore();
        renderSetup();
      });
    });

    $('opt-spy-category').addEventListener('change', (e) => {
      store.options.spyCategory = e.target.checked;
      saveStore();
    });
    $('opt-spy-partners').addEventListener('change', (e) => {
      store.options.spyPartners = e.target.checked;
      saveStore();
    });
    $('opt-undercover').addEventListener('change', (e) => {
      store.options.undercover = e.target.checked;
      saveStore();
    });
    $('opt-starter').addEventListener('change', (e) => {
      store.options.starter = e.target.checked;
      saveStore();
    });

    $('btn-select-all-packs').addEventListener('click', () => {
      Audio.click();
      store.selectedPackIds = getAllPacks().map((p) => p.id);
      saveStore();
      renderSetup();
    });
    $('btn-setup-manage-words').addEventListener('click', () => {
      Audio.click();
      showView('words');
    });
    $('btn-start-round').addEventListener('click', startNewRound);

    // کارت نقش
    bindCardInteractions();
    $('btn-next-player').addEventListener('click', advanceRevealPlayer);

    // گفتگو و تایمر
    $('btn-timer-toggle').addEventListener('click', () => {
      Audio.click();
      if (!round || round.totalSeconds <= 0) return;
      if (round.timerPaused) resumeTimer();
      else pauseTimer(false);
    });
    $('btn-timer-add').addEventListener('click', () => {
      Audio.click();
      if (!round || round.totalSeconds <= 0) return;
      round.remainingSeconds += 60;
      round.totalSeconds = Math.max(round.totalSeconds, round.remainingSeconds);
      updateTimerUI();
      showToast('یک دقیقه به زمان اضافه شد');
      if (!timerHandle && !round.timerPaused) startTimerLoop();
    });
    $('btn-open-cheatsheet').addEventListener('click', () => openModal('modal-cheatsheet'));
    $('btn-clear-strikes').addEventListener('click', () => {
      Audio.click();
      if (round) round.struckWords.clear();
      renderCheatSheet();
    });
    $('btn-spy-interrupt').addEventListener('click', () => {
      Audio.revealSpy();
      pauseTimer(true);
      round.guessTrigger = 'interrupt';
      openSpyGuess();
    });
    $('btn-go-vote').addEventListener('click', () => openVoting(null));

    // رأی‌گیری
    $('tab-vote-group').addEventListener('click', () => {
      Audio.click();
      setVoteMode('group');
    });
    $('tab-vote-secret').addEventListener('click', () => {
      Audio.click();
      if (round.allowedSuspects) {
        showToast('در مرحله تساوی از رأی گروهی استفاده کنید');
        return;
      }
      setVoteMode('secret');
    });

    $('btn-confirm-group-vote').addEventListener('click', () => {
      if (round.groupSelectedIndex === null) return;
      handleAccusation(round.groupSelectedIndex);
    });

    $('btn-cast-ballot').addEventListener('click', () => {
      if (round.ballotSelection === null) return;
      Audio.click();
      round.ballotTallies[round.ballotSelection] = (round.ballotTallies[round.ballotSelection] || 0) + 1;
      round.ballotSelection = null;

      if (round.ballotCursor < round.players.length - 1) {
        round.ballotCursor += 1;
        renderVoteSecret();
        showToast('رأی ثبت شد — گوشی را به نفر بعدی بدهید');
      } else {
        // شمارش آرا
        let maxVotes = 0;
        let topPlayers = [];
        Object.entries(round.ballotTallies).forEach(([idxStr, count]) => {
          const idx = Number(idxStr);
          if (count > maxVotes) {
            maxVotes = count;
            topPlayers = [idx];
          } else if (count === maxVotes) {
            topPlayers.push(idx);
          }
        });

        if (topPlayers.length === 1) {
          handleAccusation(topPlayers[0]);
        } else {
          showToast('آرا مساوی شد! بین نفرات مساوی تصمیم بگیرید');
          openVoting(topPlayers);
        }
      }
    });

    // انصراف از حدس جاسوس
    $('btn-skip-spy-guess').addEventListener('click', () => {
      Audio.click();
      if (round.guessTrigger === 'interrupt') {
        showView('discuss');
        if (!round.timerPaused && round.totalSeconds > 0 && round.remainingSeconds > 0) {
          resumeTimer();
        }
      } else {
        finalizeRound({
          winner: 'citizens',
          reason: 'caught',
          title: 'شهروندان پیروز شدند!',
          desc: 'جاسوس شناسایی شد و از حدس کلمه انصراف داد.'
        });
      }
    });

    // نتیجه
    $('btn-play-again').addEventListener('click', startNewRound);
    $('btn-result-setup').addEventListener('click', () => {
      Audio.click();
      showView('setup');
    });
    $('btn-reset-scores').addEventListener('click', () => {
      Audio.click();
      store.scores = {};
      saveStore();
      renderScoreboard();
      showToast('امتیازها صفر شدند');
    });

    // دفترچه کلمات
    $('add-word-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('custom-word-input');
      const val = input.value.trim();
      if (!val) return;
      if (store.customWords.includes(val)) {
        showToast('این کلمه قبلاً اضافه شده است');
        return;
      }
      store.customWords.unshift(val);
      if (!store.selectedPackIds.includes('custom')) {
        store.selectedPackIds.push('custom');
      }
      saveStore();
      input.value = '';
      Audio.revealCitizen();
      renderWordManager();
      updateHomeStats();
      showToast(`«${val}» اضافه شد!`);
    });
    $('word-search-input').addEventListener('input', (e) => {
      renderWordManager(e.target.value);
    });

    // مودال تنظیمات برنامه
    $('pref-sound').addEventListener('change', (e) => {
      store.prefs.sound = e.target.checked;
      Audio.setEnabled(store.prefs.sound);
      updateSoundIcon();
      saveStore();
    });
    $('pref-hold-reveal').addEventListener('change', (e) => {
      store.prefs.holdReveal = e.target.checked;
      saveStore();
      if (currentView === 'reveal' && round) renderRevealCard();
    });
    $('pref-no-repeat').addEventListener('change', (e) => {
      store.prefs.noRepeat = e.target.checked;
      saveStore();
    });
    $('btn-clear-all-data').addEventListener('click', () => {
      if (confirm('آیا مطمئن هستید؟ همه نام‌ها، امتیازها و کلمات دلخواه پاک می‌شوند.')) {
        localStorage.removeItem(STORAGE_KEY);
        store = structuredClone(DEFAULT_STATE);
        Audio.setEnabled(store.prefs.sound);
        updateSoundIcon();
        updateHomeStats();
        closeModal('modal-settings');
        showView('home');
        showToast('همه داده‌ها پاک‌سازی شدند');
      }
    });

    // میانبر صفحه‌کلید دسکتاپ
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => {
          m.hidden = true;
        });
      }
    });
  }

  /* -------------------- ۱۲.۵ سازگاری با اپلیکیشن اندروید (Capacitor) -------------------- */
  function initAndroidBridge() {
    const cap = window.Capacitor;
    if (!cap || !cap.Plugins) return;

    // هماهنگی رنگ نوار وضعیت اندروید با تم تیره برنامه
    const StatusBar = cap.Plugins.StatusBar;
    if (StatusBar) {
      try {
        StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
        StatusBar.setBackgroundColor({ color: '#070c12' }).catch(() => {});
      } catch (err) {
        // Ignore on unsupported platforms
      }
    }

    // پشتیبانی کامل از دکمه سخت‌افزاری / ژست Back اندروید
    const CapApp = cap.Plugins.App;
    if (CapApp && typeof CapApp.addListener === 'function') {
      let lastBackPress = 0;
      CapApp.addListener('backButton', () => {
        const openModalEl = Array.from(document.querySelectorAll('.modal-backdrop')).find(
          (m) => !m.hidden
        );
        if (openModalEl) {
          closeModal(openModalEl.id);
          return;
        }
        if (currentView === 'home') {
          const now = Date.now();
          if (now - lastBackPress < 2000) {
            CapApp.exitApp();
          } else {
            lastBackPress = now;
            showToast('برای خروج دوباره دکمه بازگشت را بزنید');
          }
          return;
        }
        handleBack();
      });
    }
  }

  /* -------------------- راه‌اندازی اولیه -------------------- */
  function init() {
    updateSoundIcon();
    updateHomeStats();
    bindEvents();
    initAmbienceCanvas();
    initAndroidBridge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
