// Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Contrôle segmenté 1re / 2e année ----------
const tabs = [...document.querySelectorAll('.segmented [role="tab"]')];

function selectTab(tab, focus = false) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  if (focus) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next, true);
      e.preventDefault();
    }
  });
});

// Un lien vers un projet caché ouvre d'abord le bon onglet
function revealTarget(hash) {
  const el = hash && document.getElementById(hash.slice(1));
  if (!el) return;
  const panel = el.closest('[role="tabpanel"]');
  if (panel && panel.hidden) {
    selectTab(document.querySelector(`[aria-controls="${panel.id}"]`));
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}
window.addEventListener('hashchange', () => revealTarget(location.hash));
revealTarget(location.hash);

// ---------- Section active dans la navigation ----------
const navLinks = document.querySelectorAll('[data-nav]');
const sections = ['top', 'projets', 'competences', 'matieres', 'parcours', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    navLinks.forEach((a) => {
      if (a.dataset.nav === e.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((s) => io.observe(s));
