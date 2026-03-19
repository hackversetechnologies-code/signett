/* ─────────────────────────────────────────────
   SIGNET — Shared JavaScript
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ══ NAV: scroll effect ══ */
  const nav = document.getElementById('nav');
  const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ══ NAV: active link ══ */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .drawer-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (
      (page === 'index.html' && (href === 'index.html' || href === './')) ||
      (page !== 'index.html' && href.includes(page.replace('.html', '')))
    ) {
      a.classList.add('active');
    }
  });

  /* ══ MOBILE MENU ══ */
  const burger  = document.getElementById('burger');
  const drawer  = document.getElementById('drawer');
  const overlay = document.getElementById('overlay');

  const openMenu  = () => { burger?.classList.add('open'); drawer?.classList.add('open'); overlay?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { burger?.classList.remove('open'); drawer?.classList.remove('open'); overlay?.classList.remove('open'); document.body.style.overflow = ''; };

  burger?.addEventListener('click',  openMenu);
  overlay?.addEventListener('click', closeMenu);
  document.getElementById('drawerClose')?.addEventListener('click', closeMenu);

  // Close on drawer link click
  drawer?.querySelectorAll('.drawer-link').forEach(a => a.addEventListener('click', closeMenu));

  /* ══ TICKER & MARQUEE: duplicate for seamless loop ══ */
  document.querySelectorAll('.ticker-track, .marquee-track, .cases-marquee-track, .brands-marquee-track').forEach(track => {
    const items = track.innerHTML;
    track.innerHTML = items + items; // seamless loop
  });

  /* ══ REVEAL ON SCROLL ══ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  /* ══ WAITLIST FORM ══ */
  const form    = document.getElementById('waitlistForm');
  const success = document.getElementById('waitlistSuccess');
  const spinner = document.getElementById('btnSpinner');
  const btnText = document.getElementById('btnText');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name  = document.getElementById('wlName')?.value?.trim();
    const email = document.getElementById('wlEmail')?.value?.trim();
    if (!name || !email) return;

    // Loading state
    if (spinner) spinner.style.display = 'block';
    if (btnText) btnText.textContent = 'Joining...';
    form.querySelector('button[type=submit]').disabled = true;

    // ── Connect to Airtable: replace this block ──
    await new Promise(r => setTimeout(r, 1200));
    /*
    await fetch('https://api.airtable.com/v0/YOUR_BASE_ID/Waitlist', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer YOUR_API_KEY', 'Content-Type': 'application/json' },
      body: JSON.stringify({ records: [{ fields: { Name: name, Email: email } }] })
    });
    */

    // Show success
    form.style.display = 'none';
    if (success) success.style.display = 'block';
  });

  /* ══ CUSTOM CURSOR (desktop only) ══ */
  if (window.innerWidth >= 1024) {
    const dot = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    if (dot && ring) {
      let mx = 0, my = 0, rx = 0, ry = 0;
      document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top  = my + 'px';
      });
      const animRing = () => {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top  = ry + 'px';
        requestAnimationFrame(animRing);
      };
      animRing();
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => { dot.classList.add('cursor-hovered'); ring.classList.add('cursor-follower-hovered'); });
        el.addEventListener('mouseleave', () => { dot.classList.remove('cursor-hovered'); ring.classList.remove('cursor-follower-hovered'); });
      });
    }
  }

  /* ══ HERO STAT COUNTER ══ */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target;
          const target = parseFloat(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const isFloat = el.dataset.float === 'true';
          const duration = 1600;
          const start = performance.now();
          const update = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const val = target * ease;
            el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
          countObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => countObs.observe(el));
  }


  /* ══ DRAG TO SCROLL — case study marquee ══ */
  document.querySelectorAll('.cases-marquee-outer').forEach(outer => {
    const track = outer.querySelector('.cases-marquee-track');
    let isDragging = false, startX = 0, offsetX = 0, animPaused = false;

    const pause  = () => { track.style.animationPlayState = 'paused'; };
    const resume = () => { if (!animPaused) track.style.animationPlayState = 'running'; };

    outer.addEventListener('mousedown', e => {
      isDragging = true; startX = e.clientX; offsetX = 0;
      track.style.animationPlayState = 'paused';
      outer.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      offsetX = e.clientX - startX;
      // We shift the track temporarily — real nudge feel
      track.style.transform = `translateX(calc(-50% + ${offsetX}px))`;
    });
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      outer.style.cursor = 'grab';
      // Snap back to CSS animation
      track.style.transform = '';
      track.style.animationPlayState = 'running';
    });

    // Touch drag
    outer.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      track.style.animationPlayState = 'paused';
    }, { passive: true });
    outer.addEventListener('touchend', () => {
      track.style.animationPlayState = 'running';
    });
  });

});