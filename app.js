/* ── State ────────────────────────────────────────────────── */
let currentRegion = 'all';
let currentSort   = 'year';   // 'year' | 'prestige'
let searchQuery   = '';
let expandedCards = new Set();

/* ── Region colour helpers ────────────────────────────────── */
const REGION_CSS_VAR = {
  'Speyside':    'var(--speyside)',
  'Highlands':   'var(--highlands)',
  'Lowlands':    'var(--lowlands)',
  'Islay':       'var(--islay)',
  'Campbeltown': 'var(--campbeltown)',
  'Islands':     'var(--islands)'
};

function regionColor(region) {
  return REGION_CSS_VAR[region] || 'var(--amber)';
}

/* ── Sorting ──────────────────────────────────────────────── */
function sorted(list) {
  if (currentSort === 'prestige') {
    return [...list].sort((a, b) => b.rank - a.rank || a.founded - b.founded);
  }
  return [...list].sort((a, b) => a.founded - b.founded);
}

/* ── Search / filter ──────────────────────────────────────── */
function matchesQuery(d, q) {
  if (!q) return true;
  const hay = [
    d.name, d.region, d.nearestTown,
    String(d.founded),
    ...(d.expressions || []).map(e => e.name + ' ' + e.profile)
  ].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every(word => hay.includes(word));
}

function getFilteredDistilleries() {
  return distilleries.filter(d => {
    const regionOk = currentRegion === 'all' || d.region === currentRegion;
    const searchOk = matchesQuery(d, searchQuery);
    return regionOk && searchOk;
  });
}

/* ── Text highlighting ────────────────────────────────────── */
function highlight(text, query) {
  if (!query) return escHtml(text);
  const words = query.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return escHtml(text);
  const escaped = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'gi');
  return escHtml(text).replace(re, '<mark>$1</mark>');
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Card HTML ────────────────────────────────────────────── */
function buildCard(d) {
  const isExpanded = expandedCards.has(d.id);
  const color      = regionColor(d.region);
  const hl         = t => highlight(t, searchQuery);

  const expressionsHtml = d.expressions.map(e => `
    <div class="expression-item">
      <div class="expression-name">${hl(e.name)}</div>
      <div class="expression-profile">${hl(e.profile)}</div>
    </div>`).join('');

  const noteHtml = d.note
    ? `<div class="card-note">⟳ ${escHtml(d.note)}</div>` : '';

  const featuredHtml = d.featured
    ? '<span class="featured-star" title="Notable distillery">★</span>' : '';

  return `
    <div class="distillery-card${isExpanded ? ' expanded' : ''}"
         data-id="${d.id}" role="button" tabindex="0"
         aria-expanded="${isExpanded}">
      <div class="card-header">
        <div class="year-badge">
          <span class="year">${d.founded}</span>
          <span class="year-label">Est.</span>
        </div>
        <div class="card-info">
          <div class="card-name">${hl(d.name)}${featuredHtml}</div>
          <div class="card-meta">
            <span class="card-town">${hl(d.nearestTown)}</span>
            <span class="card-region-tag"
                  style="background:${color}">
              ${escHtml(d.region)}
            </span>
          </div>
          ${noteHtml}
        </div>
        <div class="card-expand-icon">▼</div>
      </div>
      <div class="expressions-wrap">
        <div class="expressions-inner">
          <div class="expressions-title">Notable Expressions</div>
          ${expressionsHtml}
        </div>
      </div>
    </div>`;
}

/* ── Region section HTML ──────────────────────────────────── */
function buildRegionSection(region, list) {
  const meta  = REGION_META[region];
  const color = regionColor(region);
  const cards = sorted(list).map(buildCard).join('');

  return `
    <div class="region-section" id="region-${region.replace(/\s/g,'_')}">
      <div class="region-heading">
        <div class="region-stripe" style="background:${color}"></div>
        <h2 class="region-name">${escHtml(region)}</h2>
        <span class="region-count">${list.length} distiller${list.length !== 1 ? 'ies' : 'y'}</span>
      </div>
      <p class="region-desc">${escHtml(meta.desc)}</p>
      <div class="distillery-grid">${cards}</div>
    </div>`;
}

/* ── Render ───────────────────────────────────────────────── */
function render() {
  const main    = document.getElementById('main');
  const banner  = document.getElementById('searchBanner');
  const filtered = getFilteredDistilleries();

  /* Search banner */
  if (searchQuery) {
    banner.classList.add('visible');
    banner.innerHTML = filtered.length
      ? `Showing <strong>${filtered.length}</strong> result${filtered.length !== 1 ? 's' : ''} for &ldquo;<strong>${escHtml(searchQuery)}</strong>&rdquo;`
      : `No results for &ldquo;<strong>${escHtml(searchQuery)}</strong>&rdquo;`;
  } else {
    banner.classList.remove('visible');
  }

  /* Empty state */
  if (!filtered.length) {
    main.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🥃</div>
        <h3>No distilleries found</h3>
        <p>Try a different search term, region, or clear the search.</p>
      </div>`;
    return;
  }

  /* All-regions view groups by region in canonical order */
  if (currentRegion === 'all') {
    const byRegion = {};
    REGIONS.forEach(r => { byRegion[r] = []; });
    filtered.forEach(d => { if (byRegion[d.region]) byRegion[d.region].push(d); });

    const html = REGIONS
      .filter(r => byRegion[r].length > 0)
      .map((r, i, arr) =>
        buildRegionSection(r, byRegion[r]) +
        (i < arr.length - 1 ? '<div class="region-divider"></div>' : '')
      ).join('');

    main.innerHTML = html;
  } else {
    /* Single-region view */
    main.innerHTML = buildRegionSection(currentRegion, filtered);
  }

  attachCardListeners();
}

/* ── Card expand/collapse ─────────────────────────────────── */
function toggleCard(id) {
  if (expandedCards.has(id)) {
    expandedCards.delete(id);
  } else {
    expandedCards.add(id);
  }
  /* Update only the clicked card to avoid full re-render jank */
  const el = document.querySelector(`.distillery-card[data-id="${id}"]`);
  if (!el) return;
  const isNowExpanded = expandedCards.has(id);
  el.classList.toggle('expanded', isNowExpanded);
  el.setAttribute('aria-expanded', isNowExpanded);
}

function attachCardListeners() {
  document.querySelectorAll('.distillery-card').forEach(card => {
    card.addEventListener('click', () => toggleCard(Number(card.dataset.id)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard(Number(card.dataset.id));
      }
    });
  });
}

/* ── Nav tabs ─────────────────────────────────────────────── */
function buildNav() {
  const nav = document.getElementById('regionNav');

  const counts = { all: distilleries.length };
  REGIONS.forEach(r => {
    counts[r] = distilleries.filter(d => d.region === r).length;
  });

  const tabs = [
    { key: 'all', label: 'All Regions', color: 'var(--amber)' },
    ...REGIONS.map(r => ({ key: r, label: r, color: regionColor(r) }))
  ];

  nav.innerHTML = tabs.map(t => `
    <button class="region-tab${t.key === currentRegion ? ' active' : ''}"
            data-region="${t.key}">
      <span class="dot" style="background:${t.color}"></span>
      ${escHtml(t.label)}
      <span class="badge">${counts[t.key] || 0}</span>
    </button>`).join('');

  nav.querySelectorAll('.region-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentRegion = btn.dataset.region;
      expandedCards.clear();
      nav.querySelectorAll('.region-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ── Sort buttons ─────────────────────────────────────────── */
function buildSortBar() {
  document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sort === currentSort);
    btn.addEventListener('click', () => {
      currentSort = btn.dataset.sort;
      document.querySelectorAll('.sort-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.sort === currentSort));
      render();
    });
  });
}

/* ── Search input ─────────────────────────────────────────── */
function initSearch() {
  const input = document.getElementById('searchInput');
  let debounceTimer;

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = input.value.trim();
      expandedCards.clear();
      /* When searching, switch to All Regions for widest results */
      if (searchQuery && currentRegion !== 'all') {
        currentRegion = 'all';
        document.querySelectorAll('.region-tab').forEach(b =>
          b.classList.toggle('active', b.dataset.region === 'all'));
      }
      render();
    }, 200);
  });

  /* Clear on Escape */
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      input.value = '';
      searchQuery = '';
      expandedCards.clear();
      render();
    }
  });
}

/* ── Back-to-top ──────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Header stats ─────────────────────────────────────────── */
function updateStats() {
  const el = document.getElementById('headerStats');
  if (!el) return;
  const regions = new Set(distilleries.map(d => d.region)).size;
  el.innerHTML = `<strong>${distilleries.length}</strong> distilleries &middot; <strong>${regions}</strong> regions`;
}

/* ── Init ─────────────────────────────────────────────────── */
function init() {
  updateStats();
  buildNav();
  buildSortBar();
  initSearch();
  initBackToTop();
  render();
}

document.addEventListener('DOMContentLoaded', init);
