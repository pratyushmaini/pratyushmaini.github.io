/* Shared nav + footer injected on every page */

function renderNav() {
  return `
  <nav class="nav" role="navigation">
    <div class="nav__inner">
      <a href="/" class="nav__logo">Pratyush Maini</a>
      <button class="nav__hamburger" aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <ul class="nav__links">
        <li><a href="/">About</a></li>
        <li><a href="/publications.html">Publications</a></li>
        <li><a href="/talks.html">Talks</a></li>
        <li><a href="/teaching.html">Teaching</a></li>
        <li><a href="/mentorship.html">Mentorship</a></li>
        <li><a href="/blog/">Blog</a></li>
      </ul>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      Pratyush Maini &middot; ${new Date().getFullYear()}
    </div>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const navSlot = document.getElementById('nav-slot');
  const footerSlot = document.getElementById('footer-slot');
  if (navSlot) navSlot.innerHTML = renderNav();
  if (footerSlot) footerSlot.innerHTML = renderFooter();
});
