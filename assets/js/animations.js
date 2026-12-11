/* =====================================================================
   ANIMASI & INTERAKTIVITAS
   Alpine.js  -> state drawer, copy email, render data
   GSAP       -> entrance, scroll stagger, progres, bar bahasa
   ===================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DATA = window.PORTFOLIO || {};

  /* ===================================================================
     1. ALPINE — komponen halaman
  =================================================================== */
  document.addEventListener('alpine:init', function () {
    Alpine.data('page', function () {
      const skills = DATA.skills || [];
      const names = skills.map(function (s) { return s.name; });

      return {
        // --- data (dari assets/js/data.js) ---
        profile: DATA.profile || {},
        disciplines: (DATA.profile && DATA.profile.disciplines) || [],
        contact: DATA.contact || {},
        stats: DATA.stats || [],
        skills: skills,
        skillGroups: DATA.skillGroups || [],
        experience: DATA.experience || [],
        projects: DATA.projects || [],
        education: DATA.education || [],
        certifications: DATA.certifications || [],
        languages: DATA.languages || [],
        interests: DATA.interests || [],
        focus: DATA.focus || [],

        // --- state ---
        year: new Date().getFullYear(),
        openId: null,
        feedback: null,          // null | 'copied' | 'manual'
        toastTimer: null,

        // dua salinan list untuk marquee tanpa jeda
        marquee: names.concat(names),

        get selected() {
          if (!this.openId) return null;
          return this.experience.find(function (e) { return e.id === this.openId; }, this) || null;
        },

        get copyLabel() {
          if (this.feedback === 'copied') return 'Copied!';
          if (this.feedback === 'manual') return 'Press Ctrl+C';
          return 'Copy email';
        },

        get toastText() {
          return this.feedback === 'manual'
            ? 'Email selected — press Ctrl+C'
            : 'Email copied to clipboard';
        },

        copyEmail() {
          const email = this.contact.email || '';
          const ok = () => this.flash('copied');
          const fail = () => {
            this.selectEmail();
            this.flash('manual');
          };

          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(ok).catch(() => this.legacyCopy(email, ok, fail));
          } else {
            this.legacyCopy(email, ok, fail);
          }
        },

        flash(kind) {
          this.feedback = kind;
          clearTimeout(this.toastTimer);
          this.toastTimer = setTimeout(() => { this.feedback = null; }, 2600);
        },

        // jalur cadangan untuk file://, http, atau browser tanpa Clipboard API
        legacyCopy(text, ok, fail) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          let done = false;
          try { done = document.execCommand('copy'); } catch (e) { done = false; }
          document.body.removeChild(ta);
          done ? ok() : fail();
        },

        // pilih teks email supaya pengunjung tinggal Ctrl+C
        selectEmail() {
          const el = this.$refs.emailText;
          if (!el || !window.getSelection) return;
          const range = document.createRange();
          range.selectNodeContents(el);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      };
    });
  });

  /* ===================================================================
     2. CURSOR SPOTLIGHT di kartu bento
  =================================================================== */
  function initSpotlight() {
    const cards = document.querySelectorAll('[data-spotlight]');

    cards.forEach(function (card) {
      let raf = null;
      let mx = 0, my = 0;

      card.addEventListener('pointermove', function (e) {
        if (reduceMotion || e.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          card.style.setProperty('--mx', mx + 'px');
          card.style.setProperty('--my', my + 'px');
          raf = null;
        });
      });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '0%');
      });
    });
  }

  /* ===================================================================
     3. HEADER STICKY + PROGRES SCROLL
  =================================================================== */
  function initScrollUI() {
    const head = document.querySelector('.site-head');
    const bar = document.getElementById('progressBar');
    let ticking = false;

    function update() {
      const y = window.scrollY || window.pageYOffset;
      if (head) head.classList.toggle('is-stuck', y > 24);

      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
        bar.style.width = (p * 100).toFixed(2) + '%';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ===================================================================
     4. GSAP — entrance hero + scroll stagger
  =================================================================== */
  function initMotion() {
    if (!window.gsap) return;

    const hasST = !!window.ScrollTrigger;
    if (hasST) gsap.registerPlugin(ScrollTrigger);

    // --- reduced motion: show everything, no tweens ---
    if (reduceMotion) {
      gsap.set(['[data-reveal]', '#home .panel', '.site-head > div'], { clearProps: 'opacity,transform' });
      document.querySelectorAll('.lang-bar').forEach(function (el) { el.classList.add('is-on'); });
      return;
    }

    const head = document.querySelector('.site-head > div');
    const heroPanels = gsap.utils.toArray('#home .panel');

    gsap.set(heroPanels, { opacity: 0, y: 16 });
    gsap.set('[data-reveal]', { opacity: 0, y: 16 });
    if (head) gsap.set(head, { opacity: 0, y: -8 });

    // --- entrance ---
    const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
    if (head) intro.to(head, { opacity: 1, y: 0, duration: 0.65 }, 0);
    intro.to(heroPanels, { opacity: 1, y: 0, duration: 0.75, stagger: 0.07 }, 0.05);

    const heroType = gsap.utils.toArray('#home h1, #home .label, #home .btn, #home .status, #home .avatar');
    if (heroType.length) {
      gsap.set(heroType, { opacity: 0, y: 10 });
      intro.to(heroType, { opacity: 1, y: 0, duration: 0.6, stagger: 0.018 }, 0.2);
    }

    // --- scroll stagger ---
    if (hasST) {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 92%',
        once: true,
        batchMax: 6,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power2.out',
            overwrite: true
          });
        }
      });

      gsap.utils.toArray('.lang-bar').forEach(function (el) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 96%',
          once: true,
          onEnter: function () { el.classList.add('is-on'); }
        });
      });
    }

    window.addEventListener('load', function () {
      if (hasST) ScrollTrigger.refresh();
    });
  }

  /* ===================================================================
     5. BOOT
  =================================================================== */
  function boot() {
    initSpotlight();
    initScrollUI();
    // beri waktu Alpine merender template sebelum mengukur
    requestAnimationFrame(function () {
      requestAnimationFrame(initMotion);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
