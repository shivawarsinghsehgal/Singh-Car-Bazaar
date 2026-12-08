/**
 * SINGH CAR BAZAR — ANIMATIONS, PARALLAX, SCROLL REVEALS & SECTION TRANSITIONS
 * Pure Vanilla JavaScript — GPU-accelerated & reduced-motion aware
 */
(function (global) {
  'use strict';

  var prefersReduced = function () {
    return (
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  function initHeroEntranceAndParallax() {
    var hero = document.getElementById('home');
    if (!hero) return;

    // Trigger entrance animations on next frame
    if (prefersReduced()) {
      hero.classList.add('is-ready');
      return;
    }

    global.requestAnimationFrame(function () {
      global.requestAnimationFrame(function () {
        hero.classList.add('is-ready');
      });
    });

    // Smooth spring-interpolated pointer parallax for the Range Rover & ground shadow
    var carParallax = document.getElementById('hero-car-parallax');
    var shadowEl = document.getElementById('hero-car-shadow');
    if (!carParallax) return;

    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var rafId = null;

    function tick() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      carParallax.style.transform =
        'translate3d(' +
        (currentX * 28).toFixed(2) +
        'px, ' +
        (currentY * 14).toFixed(2) +
        'px, 0)';

      if (shadowEl) {
        shadowEl.style.transform =
          'translate3d(' + (currentX * 14).toFixed(2) + 'px, 0, 0)';
      }

      if (
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001
      ) {
        rafId = global.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function scheduleTick() {
      if (!rafId) {
        rafId = global.requestAnimationFrame(tick);
      }
    }

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      scheduleTick();
    });

    hero.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    });
  }

  function initScrollReveals() {
    var revealNodes = document.querySelectorAll(
      '.scb-reveal, .scb-section-transition, .scb-divider, .scb-showroom__accent-bar'
    );

    if (prefersReduced() || !('IntersectionObserver' in global)) {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
        if (node.classList.contains('scb-section-transition')) {
          node.classList.add('is-settled');
        }
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.classList.add('is-visible');
            if (el.classList.contains('scb-section-transition')) {
              // Remove transform after entrance settles so position:sticky works cleanly
              global.setTimeout(function () {
                el.classList.add('is-settled');
              }, 900);
            }
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function initHeritageWordLight() {
    var manifesto = document.getElementById('heritage-manifesto');
    if (!manifesto) return;

    var words = manifesto.querySelectorAll('.scb-heritage__word');
    if (!words.length) return;

    if (prefersReduced()) {
      words.forEach(function (w) {
        w.classList.add('is-lit');
      });
      return;
    }

    var ticking = false;
    function updateWords() {
      ticking = false;
      var rect = manifesto.getBoundingClientRect();
      var vh = global.innerHeight || 800;
      var progress = Math.min(1, Math.max(0, (vh * 0.92 - rect.top) / (vh * 0.65)));
      var litCount = Math.round(progress * words.length);
      for (var i = 0; i < words.length; i++) {
        if (i < litCount) {
          words[i].classList.add('is-lit');
        } else {
          words[i].classList.remove('is-lit');
        }
      }
    }

    global.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          global.requestAnimationFrame(updateWords);
        }
      },
      { passive: true }
    );

    updateWords();
  }

  function initScrollProgressAndChapters() {
    var bar = document.getElementById('scroll-progress-bar');
    var chapterLinks = document.querySelectorAll('.scb-chapter-link');
    var chapters = (global.SCB && global.SCB.SECTION_CHAPTERS) || [];

    // Smooth scroll progress bar
    if (bar) {
      var ticking = false;
      var updateBar = function () {
        ticking = false;
        var docEl = document.documentElement;
        var scrollMax = docEl.scrollHeight - global.innerHeight;
        var ratio = scrollMax > 0 ? Math.min(1, Math.max(0, global.scrollY / scrollMax)) : 0;
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      };

      global.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            global.requestAnimationFrame(updateBar);
          }
        },
        { passive: true }
      );
      global.addEventListener('resize', updateBar, { passive: true });
      updateBar();
    }

    // Active chapter indicator via IntersectionObserver
    if (chapterLinks.length && 'IntersectionObserver' in global) {
      var sections = chapters
        .map(function (c) {
          return document.getElementById(c.id);
        })
        .filter(Boolean);

      var setActive = function (id) {
        chapterLinks.forEach(function (link) {
          if (link.getAttribute('data-chapter-id') === id) {
            link.classList.add('is-active');
          } else {
            link.classList.remove('is-active');
          }
        });
      };

      var sectionObserver = new IntersectionObserver(
        function (entries) {
          var visible = entries
            .filter(function (e) {
              return e.isIntersecting;
            })
            .sort(function (a, b) {
              return b.intersectionRatio - a.intersectionRatio;
            });
          if (visible[0] && visible[0].target && visible[0].target.id) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: '-32% 0px -48% 0px', threshold: [0.05, 0.2, 0.45] }
      );

      sections.forEach(function (sec) {
        sectionObserver.observe(sec);
      });
    }

    // Architectural Light Curtain Veil on anchor clicks
    var curtain = document.getElementById('section-curtain');
    var curtainMeta = document.getElementById('section-curtain-meta');
    var curtainTitle = document.getElementById('section-curtain-title');
    if (!curtain || prefersReduced()) return;

    var timerA = null;
    var timerB = null;
    var timerC = null;

    document.addEventListener('click', function (e) {
      var anchor = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!anchor) return;

      var hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      var destId = hash.slice(1);
      var destEl = document.getElementById(destId);
      if (!destEl) return;

      var chapter = null;
      for (var i = 0; i < chapters.length; i++) {
        if (chapters[i].id === destId) {
          chapter = chapters[i];
          break;
        }
      }
      if (!chapter) return;

      e.preventDefault();
      global.clearTimeout(timerA);
      global.clearTimeout(timerB);
      global.clearTimeout(timerC);

      if (curtainMeta) {
        curtainMeta.textContent = chapter.index + ' · Singh Car Bazar';
      }
      if (curtainTitle) {
        curtainTitle.textContent = chapter.label;
      }

      curtain.classList.remove('is-leaving');
      curtain.classList.add('is-entering');

      timerA = global.setTimeout(function () {
        var navOffset = global.innerWidth <= 900 ? 70 : 84;
        var top =
          destId === 'home'
            ? 0
            : Math.max(0, destEl.getBoundingClientRect().top + global.scrollY - navOffset + 4);
        global.scrollTo({ top: top, behavior: 'auto' });
        if (global.history && global.history.replaceState) {
          global.history.replaceState(null, '', hash);
        }
      }, 240);

      timerB = global.setTimeout(function () {
        curtain.classList.remove('is-entering');
        curtain.classList.add('is-leaving');
      }, 420);

      timerC = global.setTimeout(function () {
        curtain.classList.remove('is-leaving');
      }, 780);
    });
  }

  global.SCB = global.SCB || {};
  global.SCB.initAnimations = function () {
    initHeroEntranceAndParallax();
    initScrollReveals();
    initHeritageWordLight();
    initScrollProgressAndChapters();
  };
})(window);
