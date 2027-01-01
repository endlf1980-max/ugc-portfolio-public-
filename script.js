/* =========================================================
   두두 UGC — script.js
   - sticky header state + mobile menu
   - smooth anchor scroll (header offset)
   - email copy-to-clipboard + toast
   - contact mailto composer (client-side only, nothing stored)
   - reveal-on-scroll micro-interaction
   ========================================================= */
(function () {
  'use strict';

  var MAIL_TO = 'endlf22@naver.com';

  var header = document.getElementById('siteHeader');
  var navToggle = document.getElementById('navToggle');
  var toastEl = document.getElementById('toast');
  var reduceMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return !!(reduceMotionQuery && reduceMotionQuery.matches);
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ---------- Clipboard (with legacy fallback) ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return legacyCopy(text);
        }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  /* ---------- Header scroll state ---------- */
  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ---------- Mobile nav ---------- */
  function setNavOpen(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  function closeNav() {
    if (!header || !header.classList.contains('is-open')) return;
    setNavOpen(false);
  }

  if (navToggle && header) {
    navToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setNavOpen(!header.classList.contains('is-open'));
    });

    document.addEventListener('click', function (event) {
      if (!header.classList.contains('is-open')) return;
      if (!header.contains(event.target)) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- Smooth anchor scroll ---------- */
  function headerOffset() {
    var h = header ? header.getBoundingClientRect().height : 68;
    return h + 14;
  }

  function scrollToTarget(target) {
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();
    var safeTop = Math.max(top, 0);
    try {
      window.scrollTo({
        top: safeTop,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    } catch (err) {
      window.scrollTo(0, safeTop);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var target = null;
      try {
        target = document.querySelector(hash);
      } catch (err) {
        target = null;
      }
      if (!target) return;

      event.preventDefault();
      closeNav();
      scrollToTarget(target);

      // skip link: move keyboard focus into the main content as well
      if (link.classList.contains('skip-link')) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        try {
          target.focus({ preventScroll: true });
        } catch (err) {
          target.focus();
        }
      }

      if (window.history && typeof window.history.pushState === 'function') {
        try {
          window.history.pushState(null, '', hash);
        } catch (err) {
          /* file:// or sandboxed contexts may refuse pushState; ignore */
        }
      }
    });
  });

  /* ---------- Copy email buttons ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      if (!value) return;
      copyText(value).then(function (ok) {
        showToast(
          ok
            ? '이메일 주소를 복사했어요: ' + value
            : '복사에 실패했어요. 주소를 길게 눌러 직접 복사해 주세요.'
        );
      });
    });
  });

  /* ---------- Contact mailto composer ---------- */
  var form = document.getElementById('inquiryForm');
  var inqType = document.getElementById('inqType');
  var inqBrand = document.getElementById('inqBrand');
  var inqReply = document.getElementById('inqReply');
  var inqMsg = document.getElementById('inqMsg');
  var composeCopy = document.getElementById('composeCopy');

  function buildInquiry() {
    var type = inqType ? inqType.value : '브랜드 협업 일반';
    var brand = inqBrand ? inqBrand.value.trim() : '';
    var reply = inqReply ? inqReply.value.trim() : '';
    var msg = inqMsg ? inqMsg.value.trim() : '';

    var subject = '[UGC 협업 문의] ' + type + (brand ? ' · ' + brand : '');
    var body = [
      '안녕하세요, 두두님.',
      '',
      '문의 유형: ' + type,
      '브랜드·담당자: ' + (brand || '-'),
      '회신 이메일: ' + (reply || '-'),
      '',
      '문의 내용:',
      msg,
      '',
      '감사합니다.'
    ].join('\n');

    return { subject: subject, body: body };
  }

  function buildMailtoHref(subject, body) {
    return 'mailto:' + MAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (typeof form.checkValidity === 'function' && !form.checkValidity()) {
        if (typeof form.reportValidity === 'function') form.reportValidity();
        return;
      }
      var inquiry = buildInquiry();
      window.location.href = buildMailtoHref(inquiry.subject, inquiry.body);
      showToast('메일 앱을 여는 중이에요. 열리지 않으면 이메일 주소를 복사해 보내 주세요.');
    });
  }

  if (composeCopy) {
    composeCopy.addEventListener('click', function () {
      if (inqMsg && !inqMsg.value.trim()) {
        showToast('문의 내용을 먼저 적어 주세요.');
        inqMsg.focus();
        return;
      }
      if (inqReply && inqReply.value.trim() && typeof inqReply.checkValidity === 'function') {
        if (!inqReply.checkValidity()) {
          showToast('회신 이메일 형식을 한 번 더 확인해 주세요.');
          inqReply.focus();
          return;
        }
      }
      var inquiry = buildInquiry();
      var text = '받는 사람: ' + MAIL_TO + '\n제목: ' + inquiry.subject + '\n\n' + inquiry.body;
      copyText(text).then(function (ok) {
        showToast(
          ok
            ? '문의 문구를 복사했어요. 메일 본문에 붙여넣어 주세요.'
            : '복사에 실패했어요. 문의 내용을 직접 복사해 주세요.'
        );
      });
    });
  }

  /* ---------- Package quick-select -> composer ---------- */
  document.querySelectorAll('[data-inquiry]').forEach(function (link) {
    link.addEventListener('click', function () {
      var value = link.getAttribute('data-inquiry');
      if (!inqType || !value) return;
      var exists = Array.prototype.some.call(inqType.options, function (opt) {
        return opt.value === value;
      });
      if (!exists) return;
      inqType.value = value;
      showToast("문의 폼에 '" + value + "' 항목을 선택해 두었어요.");
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Reveal on scroll ---------- */
  (function initReveal() {
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) return;

    try {
      document.documentElement.classList.add('js');

      var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
      if (!revealEls.length) return;

      function finish(el) {
        window.setTimeout(function () {
          el.classList.remove('reveal', 'is-visible');
        }, 1150);
      }

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            el.classList.add('is-visible');
            observer.unobserve(el);
            finish(el);
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
      );

      revealEls.forEach(function (el) {
        observer.observe(el);
      });

      // Safety net: if anything above the fold is still hidden after load, show it.
      window.addEventListener('load', function () {
        window.setTimeout(function () {
          revealEls.forEach(function (el) {
            if (!el.classList.contains('reveal')) return;
            if (el.classList.contains('is-visible')) return;
            var rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              el.classList.add('is-visible');
              finish(el);
            }
          });
        }, 1800);
      });
    } catch (err) {
      document.documentElement.classList.remove('js');
    }
  })();
})();
