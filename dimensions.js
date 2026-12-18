import { DIMENSIONS_CATEGORIES, DIMENSIONS_CATEGORY_ORDER } from './dimensions-data.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSlugFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const queryCat = params.get('category');
  if (queryCat && DIMENSIONS_CATEGORIES[queryCat]) {
    return queryCat;
  }

  const pathname = window.location.pathname.replace(/\/+$/, '');
  const parts = pathname.split('/').filter(Boolean);
  const dimIdx = parts.indexOf('dimensions');
  if (dimIdx !== -1 && parts[dimIdx + 1] && DIMENSIONS_CATEGORIES[parts[dimIdx + 1]]) {
    return parts[dimIdx + 1];
  }

  return 'flanges';
}

function initDimensionsCatalogue() {
  const root = document.getElementById('dimCatalogueRoot');
  if (!root) return;

  const state = {
    slug: getSlugFromLocation(),
    subId: null,
    searchQuery: '',
  };

  function syncSubId() {
    const cat = DIMENSIONS_CATEGORIES[state.slug] || DIMENSIONS_CATEGORIES.flanges;
    if (!cat.subcategories.some((s) => s.id === state.subId)) {
      state.subId = cat.subcategories[0].id;
    }
  }

  function updateSeoAndActions(cat) {
    const fullTitle = `${cat.title} | Apollo Forge & Fitting`;
    document.title = fullTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', cat.description);
    }

    const origin =
      typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null'
        ? window.location.origin
        : 'https://apolloforge.in';
    const canonicalUrl = `${origin}/dimensions/${cat.slug}`;

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const ogMap = {
      'og:title': fullTitle,
      'og:description': cat.description,
      'og:url': canonicalUrl,
    };
    Object.entries(ogMap).forEach(([prop, val]) => {
      let tag = document.querySelector(`meta[property="${prop}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', prop);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', val);
    });

    const ctaQuoteLink = document.getElementById('dimCtaQuoteLink');
    if (ctaQuoteLink) {
      ctaQuoteLink.setAttribute('href', `/get-quote?category=${encodeURIComponent(cat.slug)}`);
    }

    // Highlight active category link inside navbar dropdown & mobile menu
    document.querySelectorAll('.dim-nav-link').forEach((link) => {
      const linkSlug = link.getAttribute('data-dim-slug');
      link.classList.toggle('is-current-dim', linkSlug === cat.slug);
    });
  }

  function renderHero(cat) {
    const prodImg = cat.productImage;
    const isCoverFit = prodImg?.fit === 'cover';
    return `
      <section class="dim-hero">
        <div class="dim-hero-grid" aria-hidden="true"></div>
        <div class="dim-container">
          <nav class="dim-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span class="dim-breadcrumb-sep" aria-hidden="true">/</span>
            <a href="/dimensions/flanges" class="dim-cat-nav" data-slug="flanges">Dimensions</a>
            <span class="dim-breadcrumb-sep" aria-hidden="true">/</span>
            <span class="dim-breadcrumb-current">${escapeHtml(cat.shortTitle)}</span>
          </nav>

          <div class="dim-hero-layout">
            <div>
              <span class="dim-hero-eyebrow">${escapeHtml(cat.eyebrow)}</span>
              <h1 class="dim-hero-title">${escapeHtml(cat.headline)}</h1>
              <p class="dim-hero-desc">${escapeHtml(cat.description)}</p>

              <div class="dim-hero-basis">
                <div class="dim-hero-unit-label">Measurement Basis</div>
                <p class="dim-hero-unit-text">${escapeHtml(cat.unitNote)}</p>
              </div>

              <div class="dim-hero-actions">
                <a href="/get-quote?category=${encodeURIComponent(cat.slug)}" class="dim-btn-primary">
                  <span>Request Quote</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
                ${
                  cat.relatedProducts?.[0]
                    ? `<a href="${escapeHtml(cat.relatedProducts[0].href)}" class="dim-btn-outline">View Product</a>`
                    : ''
                }
              </div>
            </div>

            ${
              prodImg
                ? `
            <div class="dim-hero-visual-card">
              <div
                class="dim-hero-visual-stage ${isCoverFit ? 'is-cover' : ''}"
                role="button"
                tabindex="0"
                aria-label="Inspect product image: ${escapeHtml(prodImg.caption)}"
                data-zoom-src="${escapeHtml(prodImg.src)}"
                data-zoom-title="${escapeHtml(prodImg.caption)}"
                data-zoom-alt="${escapeHtml(prodImg.alt)}"
              >
                <img
                  src="${escapeHtml(prodImg.src)}"
                  alt="${escapeHtml(prodImg.alt)}"
                  class="dim-hero-visual-img"
                  loading="eager"
                />
              </div>
              <div class="dim-hero-visual-footer">
                <span>${escapeHtml(prodImg.caption)}</span>
                <span class="dim-diagram-tag">${escapeHtml(cat.shortTitle)}</span>
              </div>
            </div>
            `
                : ''
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderCategoryStrip(activeSlug) {
    const buttons = DIMENSIONS_CATEGORY_ORDER.map((slug) => {
      const item = DIMENSIONS_CATEGORIES[slug];
      const tableCount = item.subcategories.reduce(
        (acc, sub) => acc + (sub.tables?.length || (sub.toleranceSections ? 1 : 0)),
        0
      );
      const isActive = slug === activeSlug;
      return `
        <a
          href="/dimensions/${escapeHtml(slug)}"
          class="dim-cat-btn dim-cat-nav ${isActive ? 'is-active' : ''}"
          data-slug="${escapeHtml(slug)}"
          aria-current="${isActive ? 'page' : 'false'}"
        >
          <span>${escapeHtml(item.shortTitle)}</span>
          <span class="dim-cat-count" title="${tableCount} Standard Schedule(s)">${tableCount}</span>
        </a>
      `;
    }).join('');

    return `
      <div class="dim-cat-strip-wrap">
        <div class="dim-container">
          <div class="dim-cat-strip" role="navigation" aria-label="Dimension Categories">
            ${buttons}
          </div>
        </div>
      </div>
    `;
  }

  function renderTableHeader(table) {
    const stickyKey = table.columns.find((c) => c.sticky)?.key;

    if (!table.headerGroups || table.headerGroups.length === 0) {
      return `
        <thead>
          <tr>
            ${table.columns
              .map(
                (col) =>
                  `<th scope="col" class="${col.sticky ? 'is-sticky-col' : ''}">${escapeHtml(col.label)}</th>`
              )
              .join('')}
          </tr>
        </thead>
      `;
    }

    return `
      <thead>
        ${table.headerGroups
          .map(
            (rowGroup) => `
          <tr>
            ${rowGroup
              .map((cell) => {
                const isSticky = cell.key && cell.key === stickyKey;
                const rowSpanAttr = cell.rowSpan > 1 ? ` rowspan="${cell.rowSpan}"` : '';
                const colSpanAttr = cell.colSpan > 1 ? ` colspan="${cell.colSpan}"` : '';
                return `<th scope="col"${rowSpanAttr}${colSpanAttr} class="${isSticky ? 'is-sticky-col' : ''}">${escapeHtml(cell.label)}</th>`;
              })
              .join('')}
          </tr>
        `
          )
          .join('')}
      </thead>
    `;
  }

  function renderTableBody(table, filterQuery) {
    const q = filterQuery.trim().toLowerCase();
    const filteredRows = q
      ? table.rows.filter((row) =>
          table.columns.some((col) => String(row[col.key] ?? '').toLowerCase().includes(q))
        )
      : table.rows;

    if (filteredRows.length === 0) {
      return {
        matchedCount: 0,
        totalCount: table.rows.length,
        html: `
          <tbody>
            <tr class="dim-table-empty">
              <td colspan="${table.columns.length}">
                No matching dimensions for "<strong>${escapeHtml(filterQuery)}</strong>".
                <button type="button" class="dim-reset-filter-btn">Reset Filter</button>
              </td>
            </tr>
          </tbody>
        `,
      };
    }

    const rowsHtml = filteredRows
      .map((row) => {
        return `
          <tr>
            ${table.columns
              .map((col) => {
                const rawVal = row[col.key] ?? '-';
                const valStr = String(rawVal);
                const classes = [];
                if (col.sticky) classes.push('is-sticky-col');
                if (valStr.length > 18) classes.push('is-wide-note');
                return `<td class="${classes.join(' ')}">${escapeHtml(valStr)}</td>`;
              })
              .join('')}
          </tr>
        `;
      })
      .join('');

    return {
      matchedCount: filteredRows.length,
      totalCount: table.rows.length,
      html: `<tbody>${rowsHtml}</tbody>`,
    };
  }

  function renderToleranceCards(sections) {
    return `
      <div class="dim-tolerance-grid">
        ${sections
          .map(
            (sec) => `
          <article class="dim-tol-card">
            <div class="dim-tol-head">
              <span class="dim-tol-num">${escapeHtml(sec.num)}</span>
              <h2 class="dim-tol-title">${escapeHtml(sec.title)}</h2>
            </div>
            ${sec.intro ? `<p class="dim-tol-intro">${escapeHtml(sec.intro)}</p>` : ''}
            <div class="dim-tol-list">
              ${sec.items
                .map(
                  (item) => `
                <div class="dim-tol-row">
                  <div>
                    <div class="dim-tol-row-label">${escapeHtml(item.label)}</div>
                    <div class="dim-tol-row-detail">${escapeHtml(item.detail)}</div>
                  </div>
                  <span class="dim-tol-row-val">${escapeHtml(item.value)}</span>
                </div>
              `
                )
                .join('')}
            </div>
            ${sec.note ? `<p class="dim-tol-note">${escapeHtml(sec.note)}</p>` : ''}
          </article>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderDiagramSection(cat, subcat) {
    const diagram = subcat.diagram;
    if (!diagram) return '';

    const heading = `${subcat.standard || subcat.label} — Technical Profiles & Dimension Identifiers`;

    return `
      <section class="dim-diagram-card" aria-label="${escapeHtml(heading)}">
        <div class="dim-diagram-header">
          <div class="dim-diagram-title-col">
            <div class="dim-diagram-eyebrow-row">
              <span class="dim-diagram-tag">${escapeHtml(cat.shortTitle)} Drawing</span>
              <h2 class="dim-diagram-heading">${escapeHtml(heading)}</h2>
            </div>
            <p class="dim-diagram-caption">${escapeHtml(diagram.caption)}</p>
          </div>
          <button
            type="button"
            class="dim-zoom-btn"
            data-zoom-src="${escapeHtml(diagram.src)}"
            data-zoom-title="${escapeHtml(diagram.caption)}"
            data-zoom-alt="${escapeHtml(diagram.alt)}"
            aria-label="Enlarge technical drawing"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
            <span>Zoom Drawing</span>
          </button>
        </div>
        <div
          class="dim-diagram-stage"
          role="button"
          tabindex="0"
          aria-label="Enlarge technical drawing: ${escapeHtml(diagram.caption)}"
          data-zoom-src="${escapeHtml(diagram.src)}"
          data-zoom-title="${escapeHtml(diagram.caption)}"
          data-zoom-alt="${escapeHtml(diagram.alt)}"
        >
          <img
            src="${escapeHtml(diagram.src)}"
            alt="${escapeHtml(diagram.alt)}"
            class="dim-diagram-img"
            loading="eager"
          />
        </div>
      </section>
    `;
  }

  function renderTablesArea(subcat) {
    if (subcat.toleranceSections && subcat.toleranceSections.length > 0) {
      return {
        totalRows: subcat.toleranceSections.reduce((acc, s) => acc + s.items.length, 0),
        matchedRows: subcat.toleranceSections.reduce((acc, s) => acc + s.items.length, 0),
        html: renderToleranceCards(subcat.toleranceSections),
      };
    }

    let totalRows = 0;
    let matchedRows = 0;

    const html = subcat.tables
      .map((table) => {
        const thead = renderTableHeader(table);
        const bodyRes = renderTableBody(table, state.searchQuery);
        totalRows += bodyRes.totalCount;
        matchedRows += bodyRes.matchedCount;

        const notesHtml =
          table.notes && table.notes.length > 0
            ? `
          <div class="dim-table-notes">
            ${table.notes.map((n) => `<p class="dim-table-note-item">${escapeHtml(n)}</p>`).join('')}
          </div>
        `
            : '';

        return `
          <article class="dim-table-card" data-table-id="${escapeHtml(table.id)}">
            <div class="dim-table-head-bar">
              <div>
                <h2 class="dim-table-title">${escapeHtml(table.title)}</h2>
                ${table.subtitle ? `<p class="dim-table-subtitle">${escapeHtml(table.subtitle)}</p>` : ''}
              </div>
              <span class="dim-scroll-hint" hidden>Scroll table horizontally →</span>
            </div>
            <div class="dim-table-scroll">
              <table class="dim-table">
                ${thead}
                ${bodyRes.html}
              </table>
            </div>
            ${notesHtml}
          </article>
        `;
      })
      .join('');

    return { totalRows, matchedRows, html };
  }

  function updateStickyHeaderOffsets() {
    root.querySelectorAll('.dim-table').forEach((tableEl) => {
      const headerRows = Array.from(tableEl.querySelectorAll('thead tr'));
      if (headerRows.length <= 1) return;

      let cumulativeTop = 0;
      headerRows.forEach((tr) => {
        tr.querySelectorAll('th').forEach((th) => {
          th.style.top = `${cumulativeTop}px`;
        });
        cumulativeTop += tr.getBoundingClientRect().height;
      });
    });

    root.querySelectorAll('.dim-table-card').forEach((card) => {
      const scroller = card.querySelector('.dim-table-scroll');
      const hint = card.querySelector('.dim-scroll-hint');
      if (scroller && hint) {
        hint.hidden = scroller.scrollWidth <= scroller.clientWidth + 2;
      }
    });
  }

  function renderWorkspaceOnly() {
    const cat = DIMENSIONS_CATEGORIES[state.slug] || DIMENSIONS_CATEGORIES.flanges;
    const subcat = cat.subcategories.find((s) => s.id === state.subId) || cat.subcategories[0];

    const tablesHost = document.getElementById('dimTablesHost');
    const rowBadge = document.getElementById('dimRowBadge');
    const clearBtn = document.getElementById('dimSearchClear');

    if (clearBtn) {
      clearBtn.hidden = state.searchQuery.length === 0;
    }

    if (tablesHost) {
      const result = renderTablesArea(subcat);
      tablesHost.innerHTML = result.html;
      if (rowBadge) {
        rowBadge.textContent =
          subcat.toleranceSections && subcat.toleranceSections.length > 0
            ? `${result.totalRows} tolerance specs`
            : `Showing ${result.matchedRows} of ${result.totalRows} nominal sizes`;
      }
      requestAnimationFrame(updateStickyHeaderOffsets);
    }
  }

  function renderFullPage() {
    syncSubId();
    const cat = DIMENSIONS_CATEGORIES[state.slug] || DIMENSIONS_CATEGORIES.flanges;
    const subcat = cat.subcategories.find((s) => s.id === state.subId) || cat.subcategories[0];

    updateSeoAndActions(cat);

    const hasSearch = !(subcat.toleranceSections && subcat.toleranceSections.length > 0);
    const result = renderTablesArea(subcat);

    const subTabsHtml = cat.subcategories
      .map(
        (s) => `
      <button
        type="button"
        class="dim-subtab-btn ${s.id === subcat.id ? 'is-active' : ''}"
        data-sub-id="${escapeHtml(s.id)}"
        aria-pressed="${s.id === subcat.id ? 'true' : 'false'}"
      >
        ${escapeHtml(s.label)}
      </button>
    `
      )
      .join('');

    const relatedLinksHtml =
      cat.relatedProducts && cat.relatedProducts.length > 0
        ? `
      <div class="dim-related-strip">
        <span class="dim-related-label">Related Apollo Supply Range</span>
        <div class="dim-related-links">
          ${cat.relatedProducts
            .map(
              (rel) =>
                `<a href="${escapeHtml(rel.href)}" class="dim-btn-outline">${escapeHtml(rel.label)}</a>`
            )
            .join('')}
        </div>
      </div>
    `
        : '';

    const rowSummaryText = hasSearch
      ? `Showing ${result.matchedRows} of ${result.totalRows} nominal sizes`
      : `${result.totalRows} tolerance specifications`;

    root.innerHTML = `
      ${renderHero(cat)}
      ${renderCategoryStrip(cat.slug)}
      <div class="dim-workspace">
        <div class="dim-container">
          <div class="dim-controls-panel">
            <div class="dim-subtabs" role="tablist" aria-label="Standards & Classes">
              ${subTabsHtml}
            </div>
            <span class="dim-info-unit-pill">${escapeHtml(cat.shortTitle)} • ${escapeHtml(subcat.label)}</span>
          </div>

          <div id="dimDiagramHost">
            ${renderDiagramSection(cat, subcat)}
          </div>

          <div class="dim-info-bar">
            <div class="dim-info-meta">
              <span class="dim-info-standard-pill">Standard: ${escapeHtml(subcat.standard || subcat.label)}</span>
              <span id="dimRowBadge" class="dim-info-count-text">${escapeHtml(rowSummaryText)}</span>
            </div>
            ${
              hasSearch
                ? `
            <div class="dim-search-group">
              <div class="dim-search-box">
                <svg class="dim-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="search"
                  id="dimSearchInput"
                  class="dim-search-input"
                  value="${escapeHtml(state.searchQuery)}"
                  placeholder="Search size, NB, DN, OD, or value..."
                  aria-label="Filter dimension rows"
                />
                <button
                  type="button"
                  id="dimSearchClear"
                  class="dim-search-clear"
                  aria-label="Clear search filter"
                  ${state.searchQuery ? '' : 'hidden'}
                >×</button>
              </div>
            </div>
            `
                : ''
            }
          </div>

          <div id="dimTablesHost">
            ${result.html}
          </div>

          ${relatedLinksHtml}
        </div>
      </div>
    `;

    requestAnimationFrame(updateStickyHeaderOffsets);
  }

  function navigateToCategory(newSlug, pushHistory = true) {
    if (!DIMENSIONS_CATEGORIES[newSlug]) return;
    if (state.slug === newSlug) return;
    state.slug = newSlug;
    state.subId = null;
    state.searchQuery = '';

    if (pushHistory && window.location.protocol !== 'file:') {
      window.history.pushState({ slug: newSlug }, '', `/dimensions/${newSlug}`);
    }

    renderFullPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Delegate clicks inside catalogue root
  root.addEventListener('click', (e) => {
    const catLink = e.target.closest('.dim-cat-nav');
    if (catLink) {
      e.preventDefault();
      navigateToCategory(catLink.getAttribute('data-slug'), true);
      return;
    }

    const subBtn = e.target.closest('.dim-subtab-btn');
    if (subBtn) {
      const newSub = subBtn.getAttribute('data-sub-id');
      if (newSub && newSub !== state.subId) {
        state.subId = newSub;
        state.searchQuery = '';
        renderFullPage();
      }
      return;
    }

    if (e.target.closest('#dimSearchClear') || e.target.closest('.dim-reset-filter-btn')) {
      state.searchQuery = '';
      const inputEl = document.getElementById('dimSearchInput');
      if (inputEl) inputEl.value = '';
      renderWorkspaceOnly();
      inputEl?.focus();
      return;
    }

    const zoomTrigger = e.target.closest('[data-zoom-src]');
    if (zoomTrigger) {
      openLightbox(
        zoomTrigger.getAttribute('data-zoom-src'),
        zoomTrigger.getAttribute('data-zoom-title'),
        zoomTrigger.getAttribute('data-zoom-alt')
      );
    }
  });

  root.addEventListener('keydown', (e) => {
    const stage = e.target.closest('.dim-diagram-stage, .dim-hero-visual-stage');
    if (stage && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openLightbox(
        stage.getAttribute('data-zoom-src'),
        stage.getAttribute('data-zoom-title'),
        stage.getAttribute('data-zoom-alt')
      );
    }
  });

  root.addEventListener('input', (e) => {
    if (e.target.id === 'dimSearchInput') {
      state.searchQuery = e.target.value;
      renderWorkspaceOnly();
    }
  });

  // Intercept navbar Dimensions links while already on dimensions.html
  document.addEventListener('click', (e) => {
    const navDim = e.target.closest('.dim-nav-link');
    if (navDim) {
      const slug = navDim.getAttribute('data-dim-slug');
      if (slug && DIMENSIONS_CATEGORIES[slug]) {
        e.preventDefault();
        navigateToCategory(slug, true);
        // Close mobile drawer if open
        const drawer = document.getElementById('mobileNavDrawer');
        const menuBtn = document.getElementById('mobileMenuBtn');
        if (drawer && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          menuBtn?.classList.remove('is-open');
          drawer.setAttribute('aria-hidden', 'true');
        }
      }
    }
  });

  window.addEventListener('popstate', () => {
    const urlSlug = getSlugFromLocation();
    if (urlSlug !== state.slug) {
      state.slug = urlSlug;
      state.subId = null;
      state.searchQuery = '';
      renderFullPage();
    }
  });

  // Lightbox Modal Controls
  const lightbox = document.getElementById('dimLightbox');
  const lightboxImg = document.getElementById('dimLightboxImg');
  const lightboxTitle = document.getElementById('dimLightboxTitle');
  const lightboxClose = document.getElementById('dimLightboxClose');
  let lastTriggerEl = null;

  function openLightbox(src, title, alt) {
    if (!lightbox || !lightboxImg) return;
    lastTriggerEl = document.activeElement;
    lightboxImg.src = src || '';
    lightboxImg.alt = alt || title || 'Technical Drawing';
    if (lightboxTitle) lightboxTitle.textContent = title || 'Technical Engineering Drawing';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  window.addEventListener('resize', () => {
    requestAnimationFrame(updateStickyHeaderOffsets);
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      requestAnimationFrame(updateStickyHeaderOffsets);
    });
  }

  renderFullPage();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDimensionsCatalogue);
} else {
  initDimensionsCatalogue();
}
