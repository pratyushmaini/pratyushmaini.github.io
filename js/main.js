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

  // --- Mentee image fallback ---
  document.querySelectorAll('.mentee-avatar img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const initials = img.parentElement.querySelector('.mentee-initials');
      if (initials) initials.style.display = 'flex';
    });
  });
});
