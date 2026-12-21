(() => {
  const EMAIL = 'akalieksakhina@gmail.com';
  const STORAGE_KEY = 'anna-portfolio-theme';

  // 1. Theme Toggle (Light #FFF / Dark #000)
  const root = document.documentElement;
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  let redrawFooterCanvas = null;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      toggleBtn.setAttribute('aria-label', nextLabel);
      toggleBtn.setAttribute('title', nextLabel);
      toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    if (typeof redrawFooterCanvas === 'function') {
      redrawFooterCanvas();
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage restrictions
      }
    });
  }

  // 2. Scroll-Driven Header Identity (nickclement.com style)
  const header = document.querySelector('.site-header');
  if (header && !header.classList.contains('always-show-brand')) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3. One-Click Copy Email with Accessible Toast
  let toastEl = document.getElementById('portfolio-toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'portfolio-toast';
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async (event) => {
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast('Email copied: ' + EMAIL);
      } catch (_) {
        window.location.href = 'mailto:' + EMAIL;
      }
    });
  });

  // 4. Subtle Entrance Reveal (respects prefers-reduced-motion & direct hash jumps)
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window) || window.location.hash) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -24px 0px', threshold: 0.02 }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  // 5. Nick Clement-Inspired Generative Monochrome Geometric Footer <canvas>
  const canvas = document.querySelector('[data-footer-canvas]');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointer = { x: -9999, y: -9999 };
    let phase = 0;

    function drawPattern() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(rect.width * dpr);
      const targetH = Math.floor(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const isDark = root.getAttribute('data-theme') === 'dark';
      const baseRgb = isDark ? '255, 255, 255' : '0, 0, 0';
      const step = 22;
      const cols = Math.ceil(rect.width / step);
      const rows = Math.ceil(rect.height / step);

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const wave =
            Math.sin(c * 0.22 + phase) * 0.5 +
            Math.cos(r * 0.28 - c * 0.12 + phase * 0.7) * 0.5;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const boost = dist < 130 ? (1 - dist / 130) * 0.45 : 0;

          const intensity = Math.max(0.06, Math.min(0.45, (wave + 1) * 0.13 + boost));
          ctx.fillStyle = `rgba(${baseRgb}, ${intensity.toFixed(3)})`;
          ctx.strokeStyle = `rgba(${baseRgb}, ${(intensity * 1.15).toFixed(3)})`;
          ctx.lineWidth = 1;

          const glyph = (r * 7 + c * 3 + Math.floor((wave + 1) * 2.5)) % 5;
          if (glyph === 0) {
            ctx.beginPath();
            ctx.arc(x, y, 1.5 + boost * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (glyph === 1) {
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.stroke();
          } else if (glyph === 2) {
            ctx.beginPath();
            ctx.moveTo(x - 3, y);
            ctx.lineTo(x + 3, y);
            ctx.moveTo(x, y - 3);
            ctx.lineTo(x, y + 3);
            ctx.stroke();
          } else if (glyph === 3) {
            ctx.strokeRect(x - 2.5, y - 2.5, 5, 5);
          } else {
            ctx.beginPath();
            ctx.moveTo(x, y - 3);
            ctx.lineTo(x + 3, y + 2.5);
            ctx.lineTo(x - 3, y + 2.5);
            ctx.closePath();
            ctx.stroke();
          }
        }
      }
    }

    redrawFooterCanvas = drawPattern;
    drawPattern();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(drawPattern, 120);
    });

    if (!prefersReduced) {
      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        drawPattern();
      });
      canvas.addEventListener('mouseleave', () => {
        pointer.x = -9999;
        pointer.y = -9999;
        drawPattern();
      });
    }
  }
})();
