// Page behaviours shared by every page: mobile nav, news year rules, clips, lightbox.
(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Mobile nav: the hamburger drops the nav down as a panel (CSS owns the 800px breakpoint).
  (function navMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.topbar .nav');
    if (!toggle || !nav) return;
    const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== toggle) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 800) close(); });
  })();

  // News: a hairline where the year changes
  document.querySelectorAll('.log').forEach(log => {
    let prev = null;
    log.querySelectorAll(':scope > li').forEach((li, i) => {
      const d = li.querySelector('.date');
      const y = d && (d.textContent.match(/\d{4}/) || [])[0];
      if (i > 0 && y && y !== prev) li.classList.add('year-start');
      prev = y;
    });
  });

  // Clips: muted autoplay while on screen (unless reduced motion), click to pause, sound toggle.
  document.querySelectorAll('video[data-clip]').forEach(video => {
    video.removeAttribute('controls');   // native controls stay as the no-JS fallback
    video.muted = true;
    const wrap = video.closest('.clip');
    const btn = wrap && wrap.querySelector('.clip-btn');
    let userPaused = reducedMotion;

    if (reducedMotion) {
      video.setAttribute('controls', '');
    } else if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting && !userPaused) video.play().catch(() => {});
          else if (!en.isIntersecting) video.pause();
        });
      }, { threshold: 0.25 }).observe(video);
    } else {
      video.play().catch(() => {});
    }

    if (wrap && !reducedMotion) {
      video.addEventListener('click', (e) => {
        e.preventDefault();
        if (video.paused) { userPaused = false; video.play().catch(() => {}); }
        else { userPaused = true; video.pause(); }
      });
    }
    if (btn) {
      btn.addEventListener('click', () => {
        video.muted = !video.muted;
        btn.setAttribute('aria-pressed', String(!video.muted));
        if (!video.muted && video.paused) { userPaused = false; video.play().catch(() => {}); }
      });
    }
  });

  // Lightbox for photo cards
  (function lightbox() {
    const triggers = document.querySelectorAll('[data-full]');
    if (!triggers.length) return;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo');
    box.innerHTML = '<button class="lightbox-close" aria-label="Close">×</button><img alt=""><div class="lightbox-caption"></div>';
    document.body.appendChild(box);
    const img = box.querySelector('img');
    const cap = box.querySelector('.lightbox-caption');
    const closeBtn = box.querySelector('.lightbox-close');
    let opener = null;
    const close = () => {
      box.classList.remove('open');
      document.body.style.overflow = '';
      img.removeAttribute('src');
      if (opener) opener.focus();
    };
    triggers.forEach(t => t.addEventListener('click', () => {
      opener = t;
      const thumb = t.querySelector('img');
      img.src = t.getAttribute('data-full');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = t.getAttribute('data-caption') || '';
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }));
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', (e) => { if (e.target === box || e.target === img) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
  })();
})();
