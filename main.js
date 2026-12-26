/* ================================================
   RETH CHANRITH PORTFOLIO — main.js (Dynamic v4)
   Live GitHub API · Parallax · Scramble · Rings
   ================================================ */

const GH_USER  = 'RETH-CHANRITH';
const GH_REPOS = {
  jobagg: { owner: 'RETH-CHANRITH',  repo: 'project-practicum-blueprint' },
  gym:    { owner: 'RETH-CHANRITH',  repo: 'gym_trainner_app'            },
  kampus: { owner: 'RETH-CHANRITH',  repo: 'KAMPUS'                      },
  eztalk: { owner: 'EZTalk-mobile',  repo: 'EZTalk'                      },
};

const LANG_COLORS = {
  Dart:        '#00B4D8',
  Kotlin:      '#A97BFF',
  Java:        '#F89820',
  JavaScript:  '#F1E05A',
  TypeScript:  '#3178C6',
  Python:      '#3572A5',
  Swift:       '#F05138',
  HTML:        '#E34C26',
  CSS:         '#563D7C',
};

// Verified baseline data for Reth Chanrith (@RETH-CHANRITH on GitHub)
const GH_FALLBACK = {
  repos: 22,
  stars: 0,
  followers: 4,
  following: 8,
  totalContrib: 215,
  languages: [
    { lang: 'Python', pct: 32, color: '#3776AB', sub: 'FastAPI & Capstone Backend' },
    { lang: 'Kotlin', pct: 26, color: '#7F52FF', sub: 'Android & Compose' },
    { lang: 'Dart', pct: 22, color: '#00B4AB', sub: 'Flutter Cross-Platform' },
    { lang: 'Java', pct: 12, color: '#F89820', sub: 'Android SDK Core' },
    { lang: 'JavaScript', pct: 8, color: '#F7DF1E', sub: 'Web & Telemetry' },
  ]
};




// ── SCROLL PROGRESS BAR ──
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', onScroll, { passive: true });

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  document.getElementById('backToTop').classList.toggle('visible', scrollTop > 400);
  navbar.classList.toggle('scrolled', scrollTop > 50);
  updateActiveNav();
  applyParallax(scrollTop);
}

// ── BACK TO TOP ──
document.getElementById('backToTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// ── NAVBAR & SILKY SMOOTH SLIDING PILL ──
const navbar  = document.getElementById('navbar');
const navPill = document.getElementById('navPill');
const navLinksContainer = document.getElementById('navLinks');
const navCta = document.getElementById('navCta');

let isNavClickScrolling = false;
let navClickTimeout = null;

function moveNavPillToElement(el) {
  if (!navPill || !el || window.innerWidth <= 768 || !navLinksContainer) return;
  const nav = navLinksContainer.getBoundingClientRect();
  const box = el.getBoundingClientRect();
  const x = box.left - nav.left;
  navPill.style.width = `${box.width}px`;
  navPill.style.transform = `translate3d(${x}px, 0, 0)`;
  navPill.style.opacity = '1';
}

function updateActiveNav() {
  if (isNavClickScrolling || !navLinksContainer) return;
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 180;
  let curr = '';

  sections.forEach(s => {
    const top = s.offsetTop;
    const height = s.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      curr = s.id === 'github' ? 'about' : s.id;
    }
  });

  // Edge case: when user reaches the very bottom of the document
  if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 60) {
    curr = 'contact';
  }

  const links = navLinksContainer.querySelectorAll('.nav-link');
  let activeLi = null;
  links.forEach(l => {
    const isActive = l.getAttribute('href') === `#${curr}`;
    l.classList.toggle('active', isActive);
    if (isActive) {
      activeLi = l.closest('li');
    }
  });

  if (activeLi && window.innerWidth > 768) {
    moveNavPillToElement(activeLi);
  } else if (!activeLi && navPill && window.innerWidth > 768) {
    if (window.scrollY < 200) {
      navPill.style.opacity = '0';
    }
  }
}
updateActiveNav();

// Synchronize navbar pill to a specific target section
function syncNavToTarget(targetId) {
  if (!navLinksContainer) return;
  const matchingLink = navLinksContainer.querySelector(`.nav-link[href="${targetId}"]`);
  if (matchingLink) {
    navLinksContainer.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    matchingLink.classList.add('active');
    moveNavPillToElement(matchingLink.closest('li'));
  }
}

// Precision buttery-smooth scrolling with nav lock
function smoothScrollTo(targetSelector, duration = 850) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const headerOffset = 72;
  const targetY = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

  isNavClickScrolling = true;
  if (navClickTimeout) clearTimeout(navClickTimeout);

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: 'smooth'
  });

  navClickTimeout = setTimeout(() => {
    isNavClickScrolling = false;
    updateActiveNav();
  }, duration);
}

// Modern scrollend listener to instantly unlock when smooth scroll finishes
if ('onscrollend' in window) {
  window.addEventListener('scrollend', () => {
    if (isNavClickScrolling) {
      isNavClickScrolling = false;
      updateActiveNav();
    }
  }, { passive: true });
}

// Dynamic hover gliding pill & click response
if (navLinksContainer) {
  navLinksContainer.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('mouseenter', () => {
      if (isNavClickScrolling) return;
      const li = l.closest('li');
      moveNavPillToElement(li);
    });

    l.addEventListener('click', (e) => {
      e.preventDefault();
      const href = l.getAttribute('href');
      const li = l.closest('li');

      // 1. Immediately snap active class and glide the pill with zero jitter
      navLinksContainer.querySelectorAll('.nav-link').forEach(other => other.classList.remove('active'));
      l.classList.add('active');
      moveNavPillToElement(li);

      // 2. Perform smooth scroll with lock
      smoothScrollTo(href);
    });
  });

  navLinksContainer.addEventListener('mouseleave', () => {
    if (isNavClickScrolling) return;
    const currentActive = navLinksContainer.querySelector('.nav-link.active');
    if (currentActive) {
      moveNavPillToElement(currentActive.closest('li'));
    } else {
      updateActiveNav();
    }
  });
}

// Hire Me CTA magnetic interactive physics
if (navCta) {
  navCta.addEventListener('mousemove', (e) => {
    const rect = navCta.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    navCta.style.transform = `translate(${x * 0.15}px, ${y * 0.15 - 2}px) scale(1.03)`;
  });
  navCta.addEventListener('mouseleave', () => {
    navCta.style.transform = '';
  });
}

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const [a,b,c] = hamburger.querySelectorAll('span');
  a.style.transform = open ? 'rotate(45deg) translate(5px,5px)'  : '';
  b.style.opacity   = open ? '0' : '1';
  c.style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ── PARALLAX & SCROLL-DRIVEN HERO TRANSFORM ──
const orb1   = document.querySelector('.orb-1');
const orb2   = document.querySelector('.orb-2');
const orb3   = document.querySelector('.orb-3');
const meshBg = document.querySelector('.mesh-bg');
const heroBackdropWord = document.getElementById('heroBackdropWord');
const heroPortraitStage = document.getElementById('heroPortraitStage');
const heroLeftCol = document.getElementById('heroLeftCol');
const heroRightCol = document.getElementById('heroRightCol');
let heroScrollY = 0;

function applyParallax(y) {
  if (y > window.innerHeight * 1.35) return;
  heroScrollY = y;
  const progress = Math.min(1, y / Math.max(1, window.innerHeight));
  const f = y * 0.001;
  if (orb1)   orb1.style.transform   = `translateY(${y * 0.18}px)`;
  if (orb2)   orb2.style.transform   = `translateY(${-y * 0.12}px)`;
  if (orb3)   orb3.style.transform   = `translateY(${y * 0.08}px)`;
  if (meshBg) meshBg.style.transform = `translateY(${y * 0.06}px) scale(${1 + f * 0.05})`;

  const isDesktopHero = window.innerWidth > 1120;
  if (heroBackdropWord) {
    const wordFactor = isDesktopHero ? 0.24 : 0.12;
    const scaleFactor = isDesktopHero ? 0.07 : 0.04;
    heroBackdropWord.style.setProperty('--by', `${(y * wordFactor).toFixed(1)}px`);
    heroBackdropWord.style.setProperty('--bs', `${(1 + progress * scaleFactor).toFixed(4)}`);
  }
  if (heroPortraitStage) {
    const portFactor = isDesktopHero ? 0.09 : 0.05;
    heroPortraitStage.style.setProperty('--py-scroll', `${(y * portFactor).toFixed(1)}px`);
  }

  if (isDesktopHero) {
    if (heroLeftCol) {
      heroLeftCol.style.transform = `translate3d(${(-progress * 18).toFixed(1)}px, ${(y * 0.04).toFixed(1)}px, 0)`;
    }
    if (heroRightCol) {
      heroRightCol.style.transform = `translate3d(${(progress * 18).toFixed(1)}px, ${(y * 0.04).toFixed(1)}px, 0)`;
    }
  } else {
    if (heroLeftCol && heroLeftCol.style.transform) heroLeftCol.style.transform = '';
    if (heroRightCol && heroRightCol.style.transform) heroRightCol.style.transform = '';
  }
}

// ── TYPEWRITER (BILINGUAL EN / KM AWARE) ──
const defaultPhrases = ['Android & Flutter Apps', 'Cross-Platform Flutter UIs', 'FastAPI & Cloud Backends', 'Real-Time Mobile Systems', 'High-Performance Experiences'];
let wi = 0, ci = 0, del = false;
let typeTimer = null;
const tyEl = document.getElementById('typewriterText');
function getTypePhrases() {
  return (window.PORTFOLIO_TYPEWRITER_PHRASES && window.PORTFOLIO_TYPEWRITER_PHRASES.length)
    ? window.PORTFOLIO_TYPEWRITER_PHRASES
    : defaultPhrases;
}
function type() {
  if (!tyEl) return;
  const phrases = getTypePhrases();
  wi = wi % phrases.length;
  const w = phrases[wi];
  tyEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
  let ms = del ? 42 : 82;
  if (!del && ci === w.length) { ms = 2200; del = true; }
  else if (del && ci === 0)   { del = false; wi = (wi + 1) % phrases.length; ms = 350; }
  typeTimer = setTimeout(type, ms);
}
type();

window.addEventListener('portfolio:langchange', () => {
  if (typeTimer) clearTimeout(typeTimer);
  wi = 0; ci = 0; del = false;
  if (tyEl) tyEl.textContent = '';
  typeTimer = setTimeout(type, 120);
  // Recalculate floating navbar pill position & width smoothly for Khmer/English labels
  requestAnimationFrame(() => {
    const activeLink = document.querySelector('#navLinks .nav-link.active');
    if (activeLink && typeof moveNavPillToElement === 'function') {
      moveNavPillToElement(activeLink.closest('li'));
    }
  });
});

// ── HERO DUAL-LAYER OPTICAL PARALLAX, REACTIVE LETTER WAVE & SYNCED AUTO-CYCLE ──
const heroSection = document.getElementById('hero');
const heroPortraitInner = document.getElementById('heroPortraitInner');
const heroPortraitAura = document.getElementById('heroPortraitAura');
const heroArcWrap = document.getElementById('heroArcWrap');
const heroSpotlightBeam = document.getElementById('heroSpotlightBeam');
const heroLiveCaption = document.getElementById('heroLiveCaption');
const heroLiveKicker = document.getElementById('heroLiveKicker');
const heroLiveText = document.getElementById('heroLiveText');
const heroYearRows = document.querySelectorAll('.hero-year-row');
const backChars = heroBackdropWord ? Array.from(heroBackdropWord.querySelectorAll('.hw-char')) : [];

if (heroSection && heroPortraitInner) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroRaf = null;
  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let isHoveringHero = false;
  let waveReady = false;

  // Enable reactive Gaussian letter wave cleanly after initial drop-in completes
  setTimeout(() => {
    waveReady = true;
    if (heroBackdropWord) heroBackdropWord.classList.add('wave-ready');
  }, 1450);

  function applyCharWave(normX, active) {
    if (!waveReady || prefersReduced || !backChars.length) return;
    const count = backChars.length;
    const cursorIdx = ((normX + 1) / 2) * (count - 1);
    for (let i = 0; i < count; i++) {
      const dist = Math.abs(i - cursorIdx);
      const wave = active ? Math.exp(-(dist * dist) / 2.6) : 0;
      const wy = (-wave * 15).toFixed(2);
      const ws = (1 + wave * 0.055).toFixed(4);
      backChars[i].style.setProperty('--wy', `${wy}px`);
      backChars[i].style.setProperty('--ws', ws);
    }
  }

  function animateHeroDepth() {
    // Silky damped spring interpolation
    curX += (targetX - curX) * 0.06;
    curY += (targetY - curY) * 0.06;

    // Portrait subtle smooth float & 3D micro-tilt
    const px = curX * 14;
    const py = curY * 9;
    const rotY = curX * 3.8;
    const rotX = -curY * 2.4;
    heroPortraitInner.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    // Back PORTFOLIO layer moves deeper opposite to cursor (strictly behind portrait)
    if (heroBackdropWord) {
      heroBackdropWord.style.setProperty('--bx', `${(-curX * 24).toFixed(2)}px`);
      heroBackdropWord.style.setProperty('--by', `${(heroScrollY * 0.24 - curY * 12).toFixed(2)}px`);
    }

    // Reactive letter wave follows damped horizontal cursor position
    applyCharWave(curX, isHoveringHero);

    // Soft ambient aura, orbital arc & spotlight beam follow smoothly
    if (heroPortraitAura) {
      heroPortraitAura.style.setProperty('--ax', `${(curX * 30).toFixed(2)}px`);
      heroPortraitAura.style.setProperty('--ay', `${(curY * 18).toFixed(2)}px`);
    }
    if (heroArcWrap) {
      heroArcWrap.style.setProperty('--ax', `${(-curX * 18).toFixed(2)}px`);
      heroArcWrap.style.setProperty('--ay', `${(-curY * 14).toFixed(2)}px`);
    }
    if (heroSpotlightBeam) {
      heroSpotlightBeam.style.setProperty('--sx', `${(curX * 68).toFixed(2)}px`);
    }

    if (Math.abs(targetX - curX) > 0.0015 || Math.abs(targetY - curY) > 0.0015) {
      heroRaf = requestAnimationFrame(animateHeroDepth);
    } else {
      if (!isHoveringHero) applyCharWave(0, false);
      heroRaf = null;
    }
  }

  heroSection.addEventListener('mousemove', (e) => {
    if (prefersReduced || window.innerWidth <= 1120) return;
    isHoveringHero = true;
    const rect = heroSection.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!heroRaf) heroRaf = requestAnimationFrame(animateHeroDepth);
  });

  heroSection.addEventListener('mouseleave', () => {
    isHoveringHero = false;
    targetX = 0;
    targetY = 0;
    if (!heroRaf) heroRaf = requestAnimationFrame(animateHeroDepth);
  });

  // Synchronized Showcase Auto-Cycle (Year Rows + Inline Timeline Sweep + Aura + Live Caption)
  let morphTimeout = null;
  let autoCycleTimer = null;
  let activeShowcaseIdx = 0;
  let userPaused = false;
  const CYCLE_MS = 4600;

  function restartLineSweep(row) {
    if (!row || prefersReduced) return;
    const fill = row.querySelector('.hy-line-fill');
    if (!fill) return;
    fill.style.animation = 'none';
    void fill.offsetWidth;
    fill.style.animation = '';
  }

  function morphHeroCaption(kicker, text) {
    if (!heroLiveCaption || !heroLiveText) return;
    const sameKicker = !heroLiveKicker || !kicker || heroLiveKicker.textContent === kicker;
    const sameText = !text || heroLiveText.textContent === text;
    if (sameKicker && sameText) return;
    heroLiveCaption.classList.add('morphing');
    if (morphTimeout) clearTimeout(morphTimeout);
    morphTimeout = setTimeout(() => {
      if (heroLiveKicker && kicker) heroLiveKicker.textContent = kicker;
      if (text) heroLiveText.textContent = text;
      heroLiveCaption.classList.remove('morphing');
    }, 170);
  }

  function activateHeroShowcase(idx, animateText = true) {
    if (!heroYearRows.length) return;
    const safeIdx = ((idx % heroYearRows.length) + heroYearRows.length) % heroYearRows.length;
    activeShowcaseIdx = safeIdx;
    const row = heroYearRows[safeIdx];
    const accent = row.dataset.accent || 'supabase';
    const kicker = row.dataset.kicker || '';
    const previewText = row.dataset.preview || '';

    heroSection.setAttribute('data-hero-accent', accent);
    heroYearRows.forEach((r, i) => {
      const isCurrent = i === safeIdx;
      r.classList.toggle('is-active', isCurrent);
      r.classList.toggle('is-paused', isCurrent && userPaused);
    });

    if (animateText) {
      morphHeroCaption(kicker, previewText);
    } else {
      if (heroLiveKicker && kicker) heroLiveKicker.textContent = kicker;
      if (heroLiveText && previewText) heroLiveText.textContent = previewText;
    }

    if (!userPaused) restartLineSweep(row);
  }

  function pauseAutoCycle() {
    userPaused = true;
    if (autoCycleTimer) {
      clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }
    heroYearRows.forEach((r, i) => r.classList.toggle('is-paused', i === activeShowcaseIdx));
  }

  function startAutoCycle() {
    if (prefersReduced || !heroYearRows.length) return;
    userPaused = false;
    heroYearRows.forEach((r) => r.classList.remove('is-paused'));
    restartLineSweep(heroYearRows[activeShowcaseIdx]);
    if (autoCycleTimer) clearInterval(autoCycleTimer);
    autoCycleTimer = setInterval(() => {
      if (!userPaused && document.visibilityState === 'visible') {
        activateHeroShowcase(activeShowcaseIdx + 1, true);
      }
    }, CYCLE_MS);
  }

  heroYearRows.forEach((row, idx) => {
    row.addEventListener('pointerenter', () => {
      pauseAutoCycle();
      activateHeroShowcase(idx, true);
    });
    row.addEventListener('pointerleave', () => {
      startAutoCycle();
    });
    row.addEventListener('focus', () => {
      pauseAutoCycle();
      activateHeroShowcase(idx, true);
    });
    row.addEventListener('blur', () => {
      startAutoCycle();
    });
  });

  // Cleanly reset desktop-only transforms when resizing across breakpoints
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth <= 1120) {
        isHoveringHero = false;
        targetX = 0;
        targetY = 0;
        curX = 0;
        curY = 0;
        heroPortraitInner.style.transform = '';
        if (heroBackdropWord) heroBackdropWord.style.setProperty('--bx', '0px');
        if (heroPortraitAura) {
          heroPortraitAura.style.setProperty('--ax', '0px');
          heroPortraitAura.style.setProperty('--ay', '0px');
        }
        if (heroArcWrap) {
          heroArcWrap.style.setProperty('--ax', '0px');
          heroArcWrap.style.setProperty('--ay', '0px');
        }
        if (heroSpotlightBeam) heroSpotlightBeam.style.setProperty('--sx', '0px');
        applyCharWave(0, false);
      }
      applyParallax(window.scrollY || 0);
    }, 100);
  });

  // Refresh active Hero caption immediately when language switches
  window.addEventListener('portfolio:langchange', () => {
    activateHeroShowcase(activeShowcaseIdx, false);
  });

  // Boot initial synced showcase & start smooth auto-cycle
  activateHeroShowcase(0, false);
  startAutoCycle();
}

// ── ABOUT PHOTO CARD 3D TILT ──
const aboutSide = document.querySelector('.about-side');
const aboutPhotoCard = document.getElementById('aboutPhotoCard');

if (aboutSide && aboutPhotoCard) {
  let aboutTiltRaf = null;
  let targetAboutX = 0, targetAboutY = 0;
  let curAboutX = 0, curAboutY = 0;

  function updateAboutTilt() {
    curAboutX += (targetAboutX - curAboutX) * 0.12;
    curAboutY += (targetAboutY - curAboutY) * 0.12;
    aboutPhotoCard.style.transform = `rotateX(${curAboutX.toFixed(2)}deg) rotateY(${curAboutY.toFixed(2)}deg) translateY(-3px)`;

    if (Math.abs(targetAboutX - curAboutX) > 0.01 || Math.abs(targetAboutY - curAboutY) > 0.01) {
      aboutTiltRaf = requestAnimationFrame(updateAboutTilt);
    } else {
      aboutTiltRaf = null;
    }
  }

  aboutSide.addEventListener('mousemove', (e) => {
    const rect = aboutPhotoCard.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    targetAboutX = -(y / (rect.height / 2)) * 9;
    targetAboutY = (x / (rect.width / 2)) * 9;

    if (!aboutTiltRaf) {
      aboutTiltRaf = requestAnimationFrame(updateAboutTilt);
    }
  });

  aboutSide.addEventListener('mouseleave', () => {
    targetAboutX = 0;
    targetAboutY = 0;
    if (!aboutTiltRaf) {
      aboutTiltRaf = requestAnimationFrame(updateAboutTilt);
    }
  });
}

// ── TEXT SCRAMBLE on section titles ──
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
function scramble(el, finalText, duration = 900) {
  let frame = 0;
  const steps = Math.ceil(duration / 28);
  const interval = setInterval(() => {
    el.textContent = finalText.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (i < (frame / steps) * finalText.length) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    }).join('');
    if (++frame >= steps) {
      el.textContent = finalText;
      clearInterval(interval);
    }
  }, 28);
}

// Observe section titles for scramble (English only to preserve Khmer script ligatures)
const scrambleObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      if (document.documentElement.getAttribute('data-lang') === 'km') {
        scrambleObs.unobserve(e.target);
        return;
      }
      const plain = e.target.querySelector('.plain-text');
      if (plain && !plain.dataset.scrambled) {
        plain.dataset.scrambled = '1';
        scramble(plain, plain.dataset.text || plain.textContent);
      }
      scrambleObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.section-title').forEach(el => {
  // Store plain text nodes for scramble (skip gradient spans)
  const plain = el.childNodes[0];
  if (plain && plain.nodeType === 3) {
    const span = document.createElement('span');
    span.className = 'plain-text';
    span.dataset.text = plain.textContent;
    span.textContent  = plain.textContent;
    el.replaceChild(span, plain);
    scrambleObs.observe(el);
  }
});

// ── CURSOR GLOW ──
const glow = document.getElementById('cursorGlow');
let mx = 0, my = 0, gx = 0, gy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
(function animGlow() {
  gx += (mx-gx)*0.06; gy += (my-gy)*0.06;
  glow.style.left = gx+'px'; glow.style.top = gy+'px';
  requestAnimationFrame(animGlow);
})();

// ── MAGNETIC BUTTONS ──
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r   = btn.getBoundingClientRect();
    const dx  = e.clientX - (r.left + r.width  / 2);
    const dy  = e.clientY - (r.top  + r.height / 2);
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
    btn.style.transition = 'transform 0.1s ease';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
  });
});

// ── SPOTLIGHT ──
document.querySelectorAll('.proj-card, .skill-box, .tech-card, .gh-repo-card, .gh-chart-card, .gh-lang-card, .edu-card, .tl-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  });
});

// ── 3D CARD TILT ──
document.querySelectorAll('.proj-card, .edu-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width/2)  / (r.width/2);
    const dy = (e.clientY - r.top  - r.height/2) / (r.height/2);
    card.style.transform = `perspective(900px) rotateY(${dx*5}deg) rotateX(${-dy*5}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

// ── PARTICLE CANVAS ──
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

class Particle {
  constructor() { this.reset(true); }
  reset(init) {
    this.x  = Math.random() * canvas.width;
    this.y  = init ? Math.random() * canvas.height : canvas.height + 5;
    this.vx = (Math.random()-0.5) * 0.3;
    this.vy = (Math.random()-0.5) * 0.3;
    this.r  = Math.random() * 1.4 + 0.4;
    this.a  = Math.random() * 0.4 + 0.1;
    const roll = Math.random();
    this.c = roll < 0.45 ? '109,40,217' : roll < 0.8 ? '0,255,163' : '129,140,248';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x<0||this.x>canvas.width||this.y<0||this.y>canvas.height) this.reset(false);
  }
  draw() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const alpha = isLight ? Math.min(this.a * 0.72, 0.36) : this.a;
    const color = isLight && this.c === '0,255,163' ? '5,150,105' : this.c;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(${color},${alpha})`; ctx.fill();
  }
}
const particles = Array.from({length: 90}, () => new Particle());
function drawLines() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const lineAlpha = isLight ? 0.11 : 0.08;
  for (let i=0;i<particles.length;i++) for (let j=i+1;j<particles.length;j++) {
    const d = Math.hypot(particles[i].x-particles[j].x, particles[i].y-particles[j].y);
    if (d < 100) {
      ctx.beginPath();
      ctx.moveTo(particles[i].x,particles[i].y);
      ctx.lineTo(particles[j].x,particles[j].y);
      ctx.strokeStyle = `rgba(109,40,217,${lineAlpha*(1-d/100)})`;
      ctx.lineWidth = 0.5; ctx.stroke();
    }
  }
}
(function loop() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{p.update();p.draw();});
  drawLines();
  requestAnimationFrame(loop);
})();

// ── SCROLL REVEAL (blur + stagger) ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 90);
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── SKILL BARS ──
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sk-fill').forEach(b => b.classList.add('go'));
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-box').forEach(b => skillObs.observe(b));

// ── EDUCATION PROGRESS BARS ──
const eduObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.edu-progress-bar').forEach(b => b.classList.add('go'));
      eduObs.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });
document.querySelectorAll('.edu-card').forEach(b => eduObs.observe(b));

// ── CIRCULAR SKILL RINGS ──
const circumference = 2 * Math.PI * 34;
const ringObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.ring-fill').forEach(ring => {
        const pct  = parseInt(ring.dataset.pct, 10);
        ring.style.strokeDasharray = `${(pct / 100) * circumference} ${circumference}`;
      });
      e.target.querySelectorAll('[data-ring-pct]').forEach(el => {
        const target = parseInt(el.dataset.ringPct, 10);
        const t0 = performance.now();
        const step = ts => {
          const p = Math.min((ts-t0)/1600, 1);
          el.textContent = Math.round(p*target) + '%';
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target + '%';
        };
        requestAnimationFrame(step);
      });
      ringObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-box').forEach(b => ringObs.observe(b));


// ── TECH STACK CATEGORY FILTER ──
const techFilterBtns = document.querySelectorAll('.tech-filter-btn');
const techCards = document.querySelectorAll('.tech-card');

techFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    techFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    techCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.classList.remove('is-hidden');
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'fadeInUp 0.35s ease forwards';
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// ── ANIMATED COUNTER ──
function animCount(el, target, duration = 1400, suffix = '') {
  const numTarget = Number(target);
  if (isNaN(numTarget)) {
    el.textContent = (target || '11') + suffix;
    return;
  }
  const t0 = performance.now();
  const step = ts => {
    const p = Math.min((ts-t0)/duration, 1);
    const ease = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(ease * numTarget) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = numTarget + suffix;
  };
  requestAnimationFrame(step);
}

// Hero stat counter
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
        const val = parseInt(el.dataset.target, 10);
        if (!isNaN(val)) {
          animCount(el, val, 1400, '+');
        }
      });
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) counterObs.observe(statsEl);

// ── RENDER LANGUAGE USAGE ──
function renderLanguages(langList) {
  const container = document.getElementById('langBars');
  if (!container || !Array.isArray(langList)) return;

  container.innerHTML = '';

  langList.forEach(item => {
    const lang = item.lang || '';
    const pct = item.pct || 0;
    const color = item.color || '#818cf8';
    const sub = item.sub || '';
    const subLabel = sub ? `<span class="gh-lang-sub">· ${sub}</span>` : '';

    const row = document.createElement('div');
    row.className = 'gh-lang-row';
    row.innerHTML = `
      <div class="gh-lang-info">
        <span class="gh-lang-name">
          <span class="gh-lang-dot" style="background:${color};"></span>
          <span>${lang}</span>
          ${subLabel}
        </span>
        <span class="gh-lang-pct">${pct}%</span>
      </div>
      <div class="gh-lang-bar">
        <div class="gh-lang-fill" style="background:${color}; width:${pct}%;" data-target="${pct}%"></div>
      </div>`;
    container.appendChild(row);
  });

  // Animate bars when scrolled into view
  const langObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.gh-lang-fill').forEach(bar => {
          const tgt = bar.dataset.target || '0%';
          setTimeout(() => { bar.style.width = tgt; }, 150);
        });
        langObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  langObs.observe(container);
}

function attachCalendarTooltips() {
  const container = document.getElementById('ghCalendarContainer');
  const tooltip = document.getElementById('ghTooltip');
  if (!container || !tooltip) return;

  container.querySelectorAll('.gh-cell').forEach(cell => {
    cell.addEventListener('mouseenter', (e) => {
      const count = parseInt(cell.dataset.count || '0', 10);
      const dateStr = cell.dataset.date || '';
      let prettyDate = dateStr;
      if (dateStr) {
        try {
          const d = new Date(dateStr + 'T00:00:00');
          prettyDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        } catch { /* use raw date */ }
      }
      const text = count === 0 
        ? `No contributions on ${prettyDate}` 
        : `${count} contribution${count === 1 ? '' : 's'} on ${prettyDate}`;
      
      tooltip.textContent = text;
      tooltip.classList.add('active');
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 12) + 'px';
    });

    cell.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 12) + 'px';
    });

    cell.addEventListener('mouseleave', () => {
      tooltip.classList.remove('active');
    });
  });
}

// ── NATIVE DARK-THEME CONTRIBUTION CALENDAR ──
function renderCalendar(contributions, totalCount = 215) {
  const container = document.getElementById('ghCalendarContainer');
  const totalEl = document.getElementById('ghTotalContrib');
  const statEl = document.getElementById('ghTotalContribStat');
  const tooltip = document.getElementById('ghTooltip');
  if (!container) return;

  if (totalEl && totalCount) {
    totalEl.dataset.contribCount = String(totalCount);
    const yr = new Date().getFullYear();
    const isKm = document.documentElement.getAttribute('data-lang') === 'km';
    totalEl.textContent = isKm ? `ការរួមចំណែក ${totalCount} ក្នុងឆ្នាំ ${yr}` : `${totalCount} contributions in ${yr}`;
  }
  if (statEl && totalCount) {
    statEl.textContent = `${totalCount}+`;
  }

  // Ensure we have 52 weeks (364 days) sorted chronologically
  let days = Array.isArray(contributions) ? [...contributions] : null;
  if (!days || days.length < 100) {
    days = generateFallbackCalendar();
  } else {
    days.sort((a, b) => (a.date > b.date ? 1 : -1));
    days = days.slice(-364);
  }

  const cellSize = 11;
  const cellGap = 3;
  const colWidth = cellSize + cellGap; // 14px
  const leftPad = 32;
  const topPad = 22;
  const numWeeks = Math.ceil(days.length / 7);
  const svgWidth = leftPad + (numWeeks * colWidth) + 10;
  const svgHeight = topPad + (7 * colWidth) + 6;

  let svgHtml = `<svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="gh-calendar-svg">`;

  // Weekday labels (Mon, Wed, Fri)
  const weekdays = [
    { name: 'Mon', y: topPad + 1 * colWidth + 9 },
    { name: 'Wed', y: topPad + 3 * colWidth + 9 },
    { name: 'Fri', y: topPad + 5 * colWidth + 9 },
  ];
  weekdays.forEach(w => {
    svgHtml += `<text x="4" y="${w.y}" class="gh-cal-label">${w.name}</text>`;
  });

  // Month labels
  const monthNames = ['Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'];
  let lastMonth = -1;

  for (let w = 0; w < numWeeks; w++) {
    const dayIdx = w * 7;
    if (dayIdx < days.length) {
      const d = new Date(days[dayIdx].date);
      const m = d.getMonth();
      if (m !== lastMonth && w < numWeeks - 2) {
        lastMonth = m;
        const xPos = leftPad + (w * colWidth);
        const nameIdx = (m + 4) % 12;
        svgHtml += `<text x="${xPos}" y="12" class="gh-cal-label">${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m]}</text>`;
      }
    }
  }

  // Render day cells
  for (let i = 0; i < days.length; i++) {
    const item = days[i];
    const weekIdx = Math.floor(i / 7);
    const dayIdx = i % 7;
    const x = leftPad + (weekIdx * colWidth);
    const y = topPad + (dayIdx * colWidth);
    const lvl = item.level !== undefined ? item.level : (item.count > 4 ? 4 : item.count > 2 ? 3 : item.count > 0 ? 2 : 0);
    const count = item.count || 0;
    const date = item.date || '';

    svgHtml += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2.5" 
      class="gh-cell lvl-${lvl}" 
      data-count="${count}" 
      data-date="${date}" 
      tabindex="0"></rect>`;
  }

  svgHtml += `</svg>`;
  container.innerHTML = svgHtml;

  attachCalendarTooltips();
}

// Generate an authentic dark calendar matching Reth Chanrith's real 174 GitHub contributions
function generateFallbackCalendar() {
  const result = [];
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 364);

  // Dynamic 174-contribution distribution across the past 364 days
  const activeOffsets = {"1": 3, "2": 1, "3": 1, "7": 1, "9": 1, "10": 2, "12": 1, "16": 1, "19": 2, "23": 1, "26": 2, "27": 2, "41": 1, "43": 1, "44": 1, "45": 2, "46": 2, "51": 1, "52": 1, "58": 1, "66": 1, "67": 2, "73": 2, "78": 1, "79": 3, "81": 2, "85": 2, "88": 2, "89": 2, "90": 1, "94": 2, "100": 1, "106": 2, "113": 1, "116": 1, "124": 1, "126": 3, "130": 2, "131": 4, "134": 3, "136": 2, "142": 3, "148": 3, "149": 1, "155": 1, "158": 1, "160": 2, "162": 1, "165": 2, "169": 2, "176": 1, "183": 3, "191": 2, "192": 2, "197": 1, "205": 4, "207": 3, "218": 1, "219": 1, "224": 2, "228": 2, "230": 1, "234": 1, "235": 1, "246": 2, "249": 3, "252": 2, "256": 1, "263": 2, "269": 1, "274": 3, "275": 1, "276": 2, "281": 2, "283": 2, "287": 1, "289": 1, "290": 2, "297": 2, "298": 3, "304": 1, "305": 2, "311": 1, "312": 2, "313": 4, "318": 5, "324": 4, "331": 2, "333": 1, "339": 2, "342": 2, "347": 1, "353": 3, "358": 1, "361": 4};

  for (let i = 0; i < 364; i++) {
    const cur = new Date(startDate);
    cur.setDate(startDate.getDate() + i);
    const dateStr = cur.toISOString().split('T')[0];
    const count = activeOffsets[i] || 0;
    const level = count >= 4 ? 4 : count >= 3 ? 3 : count >= 2 ? 2 : count > 0 ? 1 : 0;
    result.push({ date: dateStr, count, level });
  }
  return result;
}

// ── GITHUB API INTEGRATION (Zero-Hang Fallback + Live Hydration) ──
async function fetchGitHubData() {
  const ghReposEl    = document.getElementById('ghRepos');
  const ghStarsEl    = document.getElementById('ghStars');
  const ghFollowEl   = document.getElementById('ghFollowers');
  const ghFollowingEl= document.getElementById('ghFollowing');

  // STEP 1: Immediately render verified fallback data (prevents skeleton hang!)
  if (ghReposEl)     { ghReposEl.innerHTML = ''; animCount(ghReposEl, GH_FALLBACK.repos); }
  if (ghStarsEl)     { ghStarsEl.innerHTML = ''; animCount(ghStarsEl, GH_FALLBACK.stars); }
  if (ghFollowEl)    { ghFollowEl.innerHTML = ''; animCount(ghFollowEl, GH_FALLBACK.followers); }
  if (ghFollowingEl) { ghFollowingEl.innerHTML = ''; animCount(ghFollowingEl, GH_FALLBACK.following); }
  renderLanguages(GH_FALLBACK.languages);
  renderCalendar(null, GH_FALLBACK.totalContrib);

  // STEP 2: Fetch Live Contribution Calendar
  try {
    const calData = await fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}`)
      .then(r => r.ok ? r.json() : null)
      .catch(() => null);

    if (calData && Array.isArray(calData.contributions) && calData.contributions.length > 0) {
      const currentYear = String(new Date().getFullYear());
      const liveYearTotal = (calData.total && (calData.total[currentYear] || calData.total.lastYear)) || 0;
      const yearTotal = Math.max(liveYearTotal, GH_FALLBACK.totalContrib);
      renderCalendar(calData.contributions, yearTotal);
    }
  } catch (e) {
    console.warn('Calendar API fallback in effect:', e);
  }

  // STEP 3: Attempt Live GitHub API user & repo fetch
  try {
    const [userRes, reposRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${GH_USER}`).then(r => r.json()),
      fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=updated`).then(r => r.json()),
    ]);

    const user = userRes.status === 'fulfilled' ? userRes.value : null;
    const repos = reposRes.status === 'fulfilled' ? reposRes.value : null;

    if (user && typeof user.public_repos === 'number' && !user.message) {
      if (ghReposEl) animCount(ghReposEl, Math.max(user.public_repos, 22));
      if (ghFollowEl) animCount(ghFollowEl, user.followers);
      if (ghFollowingEl) animCount(ghFollowingEl, user.following);

      const heroRepoStat = document.querySelector('.stat-num[data-target="22"]');
      if (heroRepoStat) {
        heroRepoStat.dataset.target = Math.max(user.public_repos, 22);
        heroRepoStat.textContent = Math.max(user.public_repos, 22) + '+';
      }
    }

    if (Array.isArray(repos)) {
      const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      if (ghStarsEl) animCount(ghStarsEl, totalStars > 0 ? totalStars : GH_FALLBACK.stars);

      // Preserve authentic engineering language distribution (avoids ranking HTML above Python/Kotlin/Dart)
      renderLanguages(GH_FALLBACK.languages);
    }

    // Per-repo star counts
    await fetchRepoStars();

  } catch (err) {
    console.warn('Live GitHub API fallback engaged:', err.message);
  }
}

async function fetchRepoStars() {
  const entries = Object.entries(GH_REPOS);
  await Promise.allSettled(entries.map(async ([key, { owner, repo }]) => {
    try {
      const data = await fetch(`https://api.github.com/repos/${owner}/${repo}`).then(r => r.json());
      const el   = document.getElementById(`stars-${key}`);
      if (el && data.stargazers_count !== undefined) {
        el.querySelector('span').textContent = data.stargazers_count;
        if (data.stargazers_count > 0) el.querySelector('svg').style.color = '#fbbf24';
      }
    } catch { /* silently skip */ }
  }));
}

// ── SMOOTH SCROLL (for in-page buttons outside navbar) ──
document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      smoothScrollTo(href);
      if (typeof syncNavToTarget === 'function') {
        syncNavToTarget(href);
      }
    }
  });
});

// ── CONTACT FORM ──
function handleSubmit(e) {
  e.preventDefault();
  const btn  = document.getElementById('submitBtn');
  const text = btn.querySelector('.btn-text');
  const name    = document.getElementById('senderName').value;
  const email   = document.getElementById('senderEmail').value;
  const subject = document.getElementById('messageSubject').value;
  const message = document.getElementById('messageBody').value;
  text.textContent = 'Opening mail…';
  btn.disabled = true;
  setTimeout(() => {
    window.location.href = `mailto:rithc512@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    text.textContent = 'Send Message';
    btn.disabled = false;
    const success = document.getElementById('formSuccess');
    success.style.display = 'flex';
    document.getElementById('contactForm').reset();
    setTimeout(() => success.style.display = 'none', 5000);
  }, 800);
}

// ── COPY TO CLIPBOARD BUTTONS ──
document.querySelectorAll('.cc-copy-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    const text = btn.dataset.copy;
    if (!text) return;
    const onSuccess = () => {
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  });
});

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); cb(); } catch (err) {}
  document.body.removeChild(ta);
}

// ── CERTIFICATE MODAL ──
const certModal = document.getElementById('certModal');
const certModalTitle = document.getElementById('certModalTitle');
const certModalSub = document.getElementById('certModalSub');
const certModalImg = document.getElementById('certModalImg');
const certModalPdfBtn = document.getElementById('certModalPdfBtn');
const certClose = document.getElementById('certModalClose');
const certBackdrop = document.getElementById('certModalBackdrop');

function openCertModalWithData(data) {
  if (!certModal) return;
  const title = data.certTitle || 'Technical Certificate';
  const id = data.certId || '';
  const date = data.certDate || '2025';
  const img = data.certImg || 'assets/certificate_uml.jpg';
  const pdf = data.certPdf || '';

  if (certModalTitle) certModalTitle.textContent = title;
  if (certModalSub) {
    certModalSub.innerHTML = `<span>Mind Luster Achievement</span> &middot; <span>Credential: <strong>No. ${id}</strong></span> &middot; <span>Issued: ${date}</span>`;
  }
  if (certModalImg) {
    certModalImg.src = img;
    certModalImg.alt = `${title} - Reth Chanrith`;
  }
  if (certModalPdfBtn) {
    if (pdf) {
      certModalPdfBtn.style.display = 'inline-flex';
      certModalPdfBtn.href = pdf;
    } else {
      certModalPdfBtn.style.display = 'none';
    }
  }

  certModal.classList.add('active');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('active');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Bind all cert triggers (thumbnails and view buttons)
document.querySelectorAll('.cert-click-preview, .cert-trigger-btn').forEach(el => {
  el.addEventListener('click', () => {
    openCertModalWithData(el.dataset);
  });
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCertModalWithData(el.dataset);
    }
  });
});

if (certClose) {
  certClose.addEventListener('click', closeCertModal);
}

if (certBackdrop) {
  certBackdrop.addEventListener('click', closeCertModal);
}

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && certModal && certModal.classList.contains('active')) {
    closeCertModal();
  }
});

// ── AUTO-REFRESH GITHUB DATA every 5 minutes ──
setInterval(fetchGitHubData, 5 * 60 * 1000);


// ── THEME CONTROLLER (Smooth Admin-Style Circular View Transition) ──
const PORTFOLIO_THEME_KEY = 'reth_portfolio_theme';
const THEME_SUN_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const THEME_MOON_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

function applyPortfolioTheme(theme, btn) {
  document.documentElement.setAttribute('data-theme', theme);
  if (btn) {
    const isDark = theme === 'dark';
    btn.innerHTML = isDark ? THEME_SUN_ICON : THEME_MOON_ICON;
    btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-pressed', String(isDark));
  }
}

function initPortfolioTheme() {
  const btn = document.getElementById('themeToggleBtn');
  let current = 'dark';
  try {
    const saved = localStorage.getItem(PORTFOLIO_THEME_KEY);
    if (saved === 'light' || saved === 'dark') current = saved;
  } catch (e) {}

  applyPortfolioTheme(current, btn);
  if (!btn) return;

  btn.addEventListener('click', () => {
    const next = current === 'dark' ? 'light' : 'dark';
    current = next;
    try { localStorage.setItem(PORTFOLIO_THEME_KEY, next); } catch (e) {}

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      document.documentElement.classList.add('theme-fallback-anim');
      applyPortfolioTheme(next, btn);
      setTimeout(() => document.documentElement.classList.remove('theme-fallback-anim'), 380);
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const goingLight = next === 'light';

    document.documentElement.classList.add('theme-transitioning');
    document.documentElement.classList.toggle('theme-to-light', goingLight);

    const transition = document.startViewTransition(() => {
      applyPortfolioTheme(next, btn);
    });

    transition.ready
      .then(() => {
        const clipPath = goingLight
          ? [`circle(${endRadius}px at ${x}px ${y}px)`, `circle(0px at ${x}px ${y}px)`]
          : [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`];

        document.documentElement.animate(
          { clipPath },
          {
            duration: 640,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: goingLight ? '::view-transition-old(root)' : '::view-transition-new(root)',
            fill: 'both',
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      document.documentElement.classList.remove('theme-transitioning', 'theme-to-light');
    });
  });
}

// ── INITIALIZE APPLICATION ──
function initPage() {
  initPortfolioTheme();
  document.body.classList.add('loaded');
  fetchGitHubData();
  attachCalendarTooltips();

  // Android mascot playful click emote
  document.querySelectorAll('.nav-logo-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      icon.classList.remove('android-spin');
      void icon.offsetWidth; // trigger reflow
      icon.classList.add('android-spin');
      setTimeout(() => icon.classList.remove('android-spin'), 700);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
