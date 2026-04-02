/* ============================================================
   PRATYUSH MAINI — Site JS
   Mobile nav, scroll animations, pub filters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile nav ---
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks = document.querySelector('.nav__links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // --- Active nav link ---
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav__links a').forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '') || '/';
    if (currentPath === href || (href !== '/' && currentPath.startsWith(href))) {
      a.classList.add('active');
    }
  });

  // --- Scroll animations ---
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // --- Publication tabs ---
  const tabs = document.querySelectorAll('.pub-tab');
  const sections = document.querySelectorAll('.pub-section');
  if (tabs.length && sections.length) {
    const urlTab = new URLSearchParams(location.search).get('tab');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target;
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        sections.forEach(s => s.classList.toggle('hidden', s.id !== target));
        history.replaceState(null, '', `?tab=${target}`);
      });
    });

    if (urlTab) {
      const t = document.querySelector(`.pub-tab[data-target="${urlTab}"]`);
      if (t) t.click();
    }
  }

  // --- Research Highlights arch expand/collapse ---
  document.querySelectorAll('.arch-card').forEach(card => {
    const btn = card.querySelector('.arch-card__cta');
    const panelId = btn ? btn.getAttribute('aria-controls') : null;
    const panel = panelId ? document.getElementById(panelId) : null;

    function toggle() {
      if (!panel) return;
      const isOpen = !panel.hidden;
      // Close all panels and deactivate cards
      document.querySelectorAll('.arch-panel').forEach(p => p.hidden = true);
      document.querySelectorAll('.arch-card').forEach(c => c.classList.remove('active'));
      document.querySelectorAll('.arch-card__cta').forEach(b => b.setAttribute('aria-expanded', 'false'));

      if (!isOpen) {
        panel.hidden = false;
        card.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
      }
    }

    card.addEventListener('click', toggle);
  });

  // Close buttons on panels
  document.querySelectorAll('.arch-panel__close').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const panel = closeBtn.closest('.arch-panel');
      panel.hidden = true;
      document.querySelectorAll('.arch-card').forEach(c => c.classList.remove('active'));
      document.querySelectorAll('.arch-card__cta').forEach(b => b.setAttribute('aria-expanded', 'false'));
    });
  });

  // --- Mentee image fallback ---
  document.querySelectorAll('.mentee-avatar img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const initials = img.parentElement.querySelector('.mentee-initials');
      if (initials) initials.style.display = 'flex';
    });
  });
});
