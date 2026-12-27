/* ==========================================================================
   ENSAR KARAYAY — PORTFOLIO INTERACTIONS
   ========================================================================== */

(() => {
  'use strict';

  let currentLang = localStorage.getItem('ek-portfolio-lang') || 'tr';

  /* ---------- 1. Bilingual TR / EN ---------- */
  const applyLanguage = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'tr';
    document.documentElement.lang = currentLang;
    localStorage.setItem('ek-portfolio-lang', currentLang);

    document.querySelectorAll('[data-tr][data-en]').forEach((el) => {
      const val = el.getAttribute(`data-${currentLang}`);
      if (val !== null) el.innerHTML = val;
    });

    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.textContent = currentLang === 'tr' ? 'EN' : 'TR';
      toggle.setAttribute('aria-label', currentLang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    }

    updateShowMoreLabel();
  };

  /* ---------- 3. Mobile Nav ---------- */
  const initMobileNav = () => {
    const btn = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav-links');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '☰';
      });
    });
  };

  /* ---------- 4. Teneke Adam 4-Stage Breakdown ---------- */
  const breakdownStages = {
    render: {
      src: 'images/3d/badcanned-render.png',
      hud: { tr: '01 · DOKULU RENDER', en: '01 · TEXTURED RENDER' },
      tr: 'Paslı bir konserve kutusundan esinlenen stilize karakter. Kapak, kol ve bacak kontrolleriyle animasyona hazır rig yapısı.',
      en: 'A stylized character inspired by a rusted tin can, rigged with lid, arm and leg controllers ready for animation.'
    },
    wireframe: {
      src: 'images/3d/badcanned-wireframe.png',
      hud: { tr: '02 · TEL KAFES (WIREFRAME)', en: '02 · WIREFRAME TOPOLOGY' },
      tr: 'Oyun motoruna uygun temiz topoloji ve dengeli poligon dağılımı.',
      en: 'Clean game-ready topology and balanced polygon flow for deformation.'
    },
    rig: {
      src: 'images/3d/badcanned-rig.png',
      hud: { tr: '03 · RİG & İSKELET', en: '03 · ARMATURE RIG' },
      tr: 'Kapak, kol ve bacak kontrollerini barındıran özel Blender rig kurulumu.',
      en: 'Custom Blender armature rig with lid, arm and leg controllers.'
    },
    pose: {
      src: 'images/3d/badcanned-pose.png',
      hud: { tr: '04 · ANİMASYON POZU', en: '04 · ANIMATION POSE' },
      tr: 'Rig üzerinde test edilmiş hareket ve karakter animasyon pozu.',
      en: 'Animation keyframe pose tested directly on the character rig.'
    }
  };

  const initBreakdown = () => {
    const img = document.getElementById('bd-image');
    const hud = document.getElementById('bd-hud-stage');
    const desc = document.getElementById('bd-desc');
    const buttons = document.querySelectorAll('.stage-btn');
    if (!img || !buttons.length) return;

    const setStage = (key) => {
      const st = breakdownStages[key];
      if (!st) return;
      img.src = st.src;
      img.alt = `Teneke Adam — ${st.hud[currentLang]}`;
      if (hud) {
        hud.setAttribute('data-tr', st.hud.tr);
        hud.setAttribute('data-en', st.hud.en);
        hud.textContent = st.hud[currentLang];
      }
      if (desc) {
        desc.setAttribute('data-tr', st.tr);
        desc.setAttribute('data-en', st.en);
        desc.textContent = st[currentLang];
      }
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stage === key)));
    };

    buttons.forEach((b) => b.addEventListener('click', () => setStage(b.dataset.stage)));

    img.addEventListener('click', () => {
      const activeBtn = document.querySelector('.stage-btn[aria-pressed="true"]');
      const key = activeBtn ? activeBtn.dataset.stage : 'render';
      const st = breakdownStages[key];
      openLightboxSingle(
        st.src,
        currentLang === 'tr' ? `Teneke Adam — ${st.hud.tr}` : `Tin Can Character — ${st.hud.en}`,
        st[currentLang],
        '3D · BREAKDOWN'
      );
    });
  };

  /* ---------- 5. 3D Filter & Expand ---------- */
  const INITIAL_VISIBLE = 9;
  let activeFilter = 'all';
  let isExpanded = false;

  const updateShowMoreLabel = () => {
    const btn = document.getElementById('show-more');
    const cards = Array.from(document.querySelectorAll('#model-grid .archive-card'));
    if (!btn || !cards.length) return;

    const total = cards.length;
    if (activeFilter !== 'all') {
      btn.hidden = true;
      return;
    }
    btn.hidden = total <= INITIAL_VISIBLE;
    const span = btn.querySelector('span');
    if (!span) return;
    if (isExpanded) {
      span.textContent = currentLang === 'tr' ? 'Daha Az Göster −' : 'Show Less −';
    } else {
      span.textContent = currentLang === 'tr'
        ? `Tüm 3D Varlıkları Göster (${total}) +`
        : `View All 3D Assets (${total}) +`;
    }
  };

  const applyModelFilter = () => {
    const cards = Array.from(document.querySelectorAll('#model-grid .archive-card'));
    const countEl = document.getElementById('result-count');
    if (!cards.length) return;

    let matching = 0;
    let shown = 0;

    cards.forEach((card) => {
      const matches = activeFilter === 'all' || card.dataset.category === activeFilter;
      if (matches) matching++;

      const shouldShow = matches && (activeFilter !== 'all' || isExpanded || shown < INITIAL_VISIBLE);
      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) shown++;
    });

    if (countEl) countEl.textContent = `${shown} / ${matching}`;
    updateShowMoreLabel();
  };

  const initModelFilters = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const showMoreBtn = document.getElementById('show-more');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        applyModelFilter();
      });
    });

    showMoreBtn?.addEventListener('click', () => {
      isExpanded = !isExpanded;
      applyModelFilter();
    });

    applyModelFilter();
  };

  /* ---------- 6. Game Dossiers ---------- */
  const dossiers = {
    'bereket-tarlasi': {
      code: { tr: '01 · BAŞTAN SONA SOLO ÜRETİM', en: '01 · COMPLETE SOLO PRODUCTION' },
      title: 'Bereket Tarlası',
      subtitle: {
        tr: 'Tasarım, ekonomi, 3B modelleme, arayüz, Unity kodlaması ve müziğine kadar tamamını tek başıma geliştirdiğim inkremental çiftlik oyunu.',
        en: 'An incremental farming game developed completely solo — covering design, economy, 3D modeling, UI, Unity programming and audio.'
      },
      facts: [
        { label: { tr: 'Yıl', en: 'Year' }, val: { tr: '2026', en: '2026' } },
        { label: { tr: 'Üretim', en: 'Production' }, val: { tr: 'Tamamen Solo', en: '100% Solo' } },
        { label: { tr: 'Araçlar', en: 'Tools' }, val: { tr: 'Unity / Blender / Krita', en: 'Unity / Blender / Krita' } },
        { label: { tr: 'Platform', en: 'Platform' }, val: { tr: 'PC & Mobil', en: 'PC & Mobile' } }
      ],
      gallery: [
        'images/games/bereket-gameplay.jpg',
        'images/games/bereket-cover.png',
        'images/2d/farm-environment.png'
      ],
      bullets: {
        tr: [
          'Baştan Sona Tek Kişilik Geliştirme: GDD, ekonomi dengesi, tüm 3B low-poly modeller, 2B mekân konsepti, Unity C# sistemleri ve 8-bit müzik denemesi.',
          'Temel Döngü: Ek → Sula → Hasat et → Sat → Geliştir → Devir.',
          'Oyuncu kazandığı altını yeni tohumlara veya verimi artıran gübreye harcar; seviye yükseldikçe yeni ürün çeşitleri açılır.'
        ],
        en: [
          '100% Solo Production: GDD, economy balancing, all 3D low-poly assets, 2D concept art, Unity C# gameplay systems and 8-bit music sketch.',
          'Core Loop: Plant → Water → Harvest → Sell → Upgrade → Prestige.',
          'Players reinvest gold into new seeds and yield-boosting fertilizer; leveling up unlocks new crop varieties.'
        ]
      },
      links: []
    },
    'kizma-arena': {
      code: { tr: '02 · 3D ART, TASARIM & GELİŞTİRME', en: '02 · 3D ART, DESIGN & DEVELOPMENT' },
      title: 'Kızma Arena',
      subtitle: {
        tr: 'İstanbul’un iki yakasını köprülerle birleştiren 4 oyunculu dijital masa oyunu — modelleme, tasarım ve geliştirmenin büyük bölümünü üstlendim.',
        en: 'A 4-player digital tabletop party game connecting both sides of Istanbul with bridges — I led and built the majority of the art, design and gameplay.'
      },
      facts: [
        { label: { tr: 'Yıl', en: 'Year' }, val: { tr: '2026', en: '2026' } },
        { label: { tr: 'Rolüm', en: 'My Role' }, val: { tr: 'Ana Geliştirici & 3D Artist', en: 'Lead Dev & 3D Artist' } },
        { label: { tr: 'Oyuncu', en: 'Players' }, val: { tr: '2–4 Oyuncu', en: '2–4 Players' } },
        { label: { tr: 'Araçlar', en: 'Tools' }, val: { tr: 'Unity · Blender · Krita', en: 'Unity · Blender · Krita' } }
      ],
      gallery: [
        'images/games/kizma-menu.jpg',
        'images/games/kizma-gameplay.jpg',
        'images/3d/istanbul-landmarks.jpg',
        'images/games/kizma-minigame.png'
      ],
      bullets: {
        tr: [
          'Projenin Büyük Bölümü: İstanbul’un simge yapıları (Ayasofya, Kız Kulesi, Galata) ve şehir evlerinin 3B modelleri, oyun tahtası düzeni, mini oyun tasarımları, arayüz ve Unity oynanış kodlamasının çoğu.',
          'Köprüler iki yakadaki oyun karelerini birbirine bağlar; şaka/tepki ve Boya Savaşı gibi mini oyunlar rekabeti canlı tutar.',
          'Süreç: Simge yapılar → Oyun alanı → Mini oyunlar → Kodlama.'
        ],
        en: [
          'Core Ownership: Modeled Istanbul’s iconic landmarks (Hagia Sophia, Maiden’s Tower, Galata) and housing kit, designed the board and minigames, and built most of the UI and Unity gameplay code.',
          'Bridges link board tiles across both sides while pranks and minigames like Paint Battle drive player interaction.',
          'Flow: Landmarks → Board Layout → Minigames → Programming.'
        ]
      },
      links: []
    },
    sandpuzzle: {
      code: { tr: '03 · MOBİL ARAYÜZ & BULMACA', en: '03 · MOBILE UI & PUZZLE' },
      title: 'Sand Puzzle',
      subtitle: {
        tr: 'Oyuncu, renkli kumları aynı renkteki haznelere yönlendirir.',
        en: 'Players guide colored sand into matching colored containers.'
      },
      facts: [
        { label: { tr: 'Yıl', en: 'Year' }, val: { tr: '2026', en: '2026' } },
        { label: { tr: 'Üretim', en: 'Production' }, val: { tr: 'Solo Proje', en: 'Solo Project' } },
        { label: { tr: 'Motor', en: 'Engine' }, val: { tr: 'Unity (C#)', en: 'Unity (C#)' } },
        { label: { tr: 'Platform', en: 'Platform' }, val: { tr: 'Mobil (Android)', en: 'Mobile (Android)' } }
      ],
      gallery: [
        'images/games/sandpuzzle-cover.png',
        'images/games/sandpuzzle-gameplay.jpg',
        'images/games/sandpuzzle-1.png',
        'images/games/sandpuzzle-2.png'
      ],
      bullets: {
        tr: [
          'Bölüm Hedefi: Üst şeritteki hedef ve kalan hamle sayısı tek bakışta takip edilir.',
          'Renk Eşleştirme: Çerçeve rengi hazneye hangi renk kumun gideceğini, yüzdeler ise doluluk oranını gösterir.',
          'Yardımcı Araçlar & Erişilebilirlik: İpucu/çekiç sayaçları, renk körü modu ve haptik geri bildirim.'
        ],
        en: [
          'Level Goal: Top bar clearly tracks target progress alongside remaining moves.',
          'Color Matching: Container borders indicate target sand color while percentages show fill progress.',
          'Tools & Accessibility: Hint/hammer counters, colorblind pattern mode and custom haptics.'
        ]
      },
      links: []
    },
    basaban: {
      code: { tr: '04 · YAYINLANMIŞ MOBİL OYUN', en: '04 · PUBLISHED MOBILE GAME' },
      title: 'Basaban',
      subtitle: {
        tr: 'Renk eşleştirme ve kutu itme mekaniği üzerine kurulu 45+ bölümlü 3B bulmaca oyunu.',
        en: 'A 3D Sokoban-style puzzle game with 45+ levels built around color matching and pushing boxes.'
      },
      facts: [
        { label: { tr: 'Platform', en: 'Platform' }, val: { tr: 'Android (Google Play)', en: 'Android (Google Play)' } },
        { label: { tr: 'Tür', en: 'Genre' }, val: { tr: '3D Bulmaca', en: '3D Puzzle' } },
        { label: { tr: 'Üretim', en: 'Production' }, val: { tr: 'Ekip Projesi', en: 'Team Project' } },
        { label: { tr: 'Araçlar', en: 'Tools' }, val: { tr: 'Unity · Blender · C#', en: 'Unity · Blender · C#' } }
      ],
      gallery: [
        'images/basaban-screenshot1.png',
        'images/basaban-screenshot2.png',
        'images/basaban-screenshot3.png',
        'images/basaban-screenshot4.png'
      ],
      bullets: {
        tr: [
          '45+ el yapımı bulmaca seviyesi ve stratejik kutu itme mekaniği.',
          'Karakter tacı özelleştirme sistemi ve otomatik ilerleme kaydı.',
          'Google Play Store’da yayınlanmış ekip projesi.'
        ],
        en: [
          '45+ handcrafted puzzle levels with strategic box-pushing mechanics.',
          'Character crown customization system and automatic save continuity.',
          'Team project published on Google Play Store.'
        ]
      },
      links: [
        { label: { tr: 'Google Play’de İncele ↗', en: 'View on Google Play ↗' }, href: 'https://play.google.com/store/apps/details?id=com.Order66Studios.Basaban', primary: true, external: true },
        { label: { tr: 'Detay Sayfası ↗', en: 'Detail Page ↗' }, href: 'proje-detay.html', primary: false, external: false }
      ]
    }
  };

  const initDossierModal = () => {
    const dialog = document.getElementById('dossier-modal');
    if (!dialog) return;

    const codeEl = document.getElementById('dossier-code');
    const titleEl = document.getElementById('dossier-title');
    const subEl = document.getElementById('dossier-subtitle');
    const factsEl = document.getElementById('dossier-facts');
    const galleryEl = document.getElementById('dossier-gallery');
    const bulletsEl = document.getElementById('dossier-bullets');
    const footerEl = document.getElementById('dossier-footer');

    const openDossier = (id) => {
      const data = dossiers[id];
      if (!data) return;

      codeEl.textContent = data.code[currentLang];
      titleEl.textContent = data.title;
      subEl.textContent = data.subtitle[currentLang];

      factsEl.innerHTML = data.facts.map((f) => `
        <div class="fact-box">
          <small>${f.label[currentLang]}</small>
          <strong>${f.val[currentLang]}</strong>
        </div>
      `).join('');

      galleryEl.innerHTML = data.gallery.map((src, idx) => `
        <button type="button" aria-label="${data.title} ${idx + 1}">
          <img src="${src}" alt="${data.title} — ${idx + 1}" loading="lazy">
        </button>
      `).join('');

      galleryEl.querySelectorAll('button').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const items = data.gallery.map((s, i) => ({
            src: s,
            title: `${data.title} — 0${i + 1}`,
            desc: data.subtitle[currentLang],
            code: data.code[currentLang]
          }));
          dialog.close();
          openLightboxGroup(items, idx);
        });
      });

      bulletsEl.innerHTML = data.bullets[currentLang].map((b) => `<li>${b}</li>`).join('');

      footerEl.innerHTML = data.links.map((l) => `
        <a class="btn ${l.primary ? 'btn-primary' : 'btn-ghost'}"
           href="${l.href}"
           ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          ${l.label[currentLang]}
        </a>
      `).join('');

      dialog.showModal();
    };

    document.querySelectorAll('[data-dossier]').forEach((el) => {
      el.addEventListener('click', () => openDossier(el.dataset.dossier));
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDossier(el.dataset.dossier);
          }
        });
      }
    });
  };

  /* ---------- 7. Universal Lightbox ---------- */
  let lbItems = [];
  let lbIndex = 0;

  const renderLightbox = () => {
    const dialog = document.getElementById('lightbox');
    const img = document.getElementById('lb-image');
    const title = document.getElementById('lb-title');
    const desc = document.getElementById('lb-desc');
    const code = document.getElementById('lb-code');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    if (!dialog || !lbItems.length) return;

    const item = lbItems[lbIndex];
    img.src = item.src;
    img.alt = item.title;
    title.textContent = item.title;
    desc.textContent = item.desc;
    code.textContent = `${item.code} (${lbIndex + 1}/${lbItems.length})`;

    const multi = lbItems.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
  };

  const openLightboxGroup = (items, index) => {
    const dialog = document.getElementById('lightbox');
    if (!dialog || !items.length) return;
    lbItems = items;
    lbIndex = Math.max(0, Math.min(index, items.length - 1));
    renderLightbox();
    if (!dialog.open) dialog.showModal();
  };

  const openLightboxSingle = (src, title, desc, code) => {
    openLightboxGroup([{ src, title, desc, code }], 0);
  };

  const initLightbox = () => {
    const dialog = document.getElementById('lightbox');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    if (!dialog) return;

    const step = (delta) => {
      if (lbItems.length <= 1) return;
      lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
      renderLightbox();
    };

    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));

    window.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    document.querySelectorAll('[data-lb-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.lbGroup || 'default';
        const groupBtns = Array.from(document.querySelectorAll(`[data-lb-group="${group}"]`))
          .filter((b) => !b.closest('.is-hidden'));

        const items = groupBtns.map((b) => {
          const card = b.closest('article');
          const h3 = card?.querySelector('h3');
          const note = card?.querySelector('.archive-note') || card?.querySelector('.art-feature-body p:not(.eyebrow)');
          const yr = card?.querySelector('.archive-year');
          return {
            src: b.dataset.lbSrc,
            title: h3 ? h3.textContent.trim() : (b.querySelector('img')?.alt || ''),
            desc: note ? note.textContent.trim() : '',
            code: yr ? yr.textContent.trim() : 'PORTFOLYO'
          };
        });

        const idx = groupBtns.indexOf(btn);
        openLightboxGroup(items, idx >= 0 ? idx : 0);
      });
    });

    document.querySelectorAll('dialog').forEach((d) => {
      d.querySelectorAll('[data-close-dialog]').forEach((c) => c.addEventListener('click', () => d.close()));
      d.addEventListener('click', (e) => {
        if (e.target === d) d.close();
      });
    });
  };

  /* ---------- 8. Audio Player ---------- */
  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const initAudioPlayers = () => {
    const cards = Array.from(document.querySelectorAll('[data-audio-card]'));
    if (!cards.length) return;

    const pauseOthers = (exceptAudio) => {
      cards.forEach((c) => {
        const a = c.querySelector('audio');
        if (a && a !== exceptAudio && !a.paused) a.pause();
      });
    };

    cards.forEach((card) => {
      const audio = card.querySelector('audio');
      const playBtn = card.querySelector('.play-btn');
      const seek = card.querySelector('.audio-seek');
      const curEl = card.querySelector('.time-cur');
      const durEl = card.querySelector('.time-dur');
      if (!audio || !playBtn || !seek) return;

      audio.addEventListener('loadedmetadata', () => {
        if (durEl && Number.isFinite(audio.duration)) durEl.textContent = formatTime(audio.duration);
      });

      audio.addEventListener('timeupdate', () => {
        if (curEl) curEl.textContent = formatTime(audio.currentTime);
        if (audio.duration) seek.value = String((audio.currentTime / audio.duration) * 100);
      });

      audio.addEventListener('play', () => {
        pauseOthers(audio);
        card.classList.add('is-playing');
        playBtn.textContent = '❚❚';
      });

      audio.addEventListener('pause', () => {
        card.classList.remove('is-playing');
        playBtn.textContent = '▶';
      });

      audio.addEventListener('ended', () => {
        card.classList.remove('is-playing');
        playBtn.textContent = '▶';
        seek.value = '0';
      });

      playBtn.addEventListener('click', () => {
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
      });

      seek.addEventListener('input', () => {
        if (audio.duration) audio.currentTime = (Number(seek.value) / 100) * audio.duration;
      });
    });
  };

  /* ---------- 9. Copy Email ---------- */
  let noticeTimer = null;
  const showNotice = (msg) => {
    const el = document.getElementById('notice');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => el.classList.remove('show'), 2600);
  };

  const initCopyEmail = () => {
    const btn = document.getElementById('copy-email');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const email = 'ensarkarayay0758@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showNotice(currentLang === 'tr' ? 'E-POSTA KOPYALANDI · ' + email : 'EMAIL COPIED · ' + email);
      } catch {
        showNotice(email);
      }
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initBreakdown();
    initModelFilters();
    initDossierModal();
    initLightbox();
    initAudioPlayers();
    initCopyEmail();

    const langBtn = document.getElementById('lang-toggle');
    langBtn?.addEventListener('click', () => applyLanguage(currentLang === 'tr' ? 'en' : 'tr'));
    applyLanguage(currentLang);
  });
})();
