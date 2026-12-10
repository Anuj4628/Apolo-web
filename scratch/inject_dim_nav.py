import os
import re

DESKTOP_NAV_BLOCK = '''          <li class="nav-menu-item has-dropdown" id="navDimensionsItem">
            <a href="/dimensions/flanges" class="nav-item-link nav-dropdown-trigger" id="dimensionsNavTrigger" aria-haspopup="true" aria-expanded="false">
              <span>Dimensions</span>
              <svg class="dropdown-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </a>

            <!-- Dimensions Hover Dropdown -->
            <div class="product-mega-dropdown dimensions-dropdown" id="dimensionsDropdown" role="menu" aria-label="Dimension Catalogue Categories">
              <div class="product-dropdown-inner">
                <div class="product-dropdown-accent-line" aria-hidden="true"></div>
                <div class="cert-dropdown-list">
                  <a href="/dimensions/flanges" class="cert-dropdown-item dim-nav-link" data-dim-slug="flanges" role="menuitem">
                    <div class="cert-dropdown-info">
                      <span class="cert-dropdown-title">FLANGES</span>
                      <span class="cert-dropdown-desc">ASME B16.5, DIN EN 1092-1, BS-10</span>
                    </div>
                    <svg class="cert-dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </a>
                  <a href="/dimensions/forge-fittings" class="cert-dropdown-item dim-nav-link" data-dim-slug="forge-fittings" role="menuitem">
                    <div class="cert-dropdown-info">
                      <span class="cert-dropdown-title">FORGE FITTINGS</span>
                      <span class="cert-dropdown-desc">ANSI B16.11 Screwed &amp; Socket Weld</span>
                    </div>
                    <svg class="cert-dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </a>
                  <a href="/dimensions/butt-weld-fittings" class="cert-dropdown-item dim-nav-link" data-dim-slug="butt-weld-fittings" role="menuitem">
                    <div class="cert-dropdown-info">
                      <span class="cert-dropdown-title">BUTT WELD FITTINGS</span>
                      <span class="cert-dropdown-desc">ANSI B16.9 - 2018 &amp; MSS SP-43</span>
                    </div>
                    <svg class="cert-dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </a>
                  <a href="/dimensions/pipes-tubes" class="cert-dropdown-item dim-nav-link" data-dim-slug="pipes-tubes" role="menuitem">
                    <div class="cert-dropdown-info">
                      <span class="cert-dropdown-title">PIPES &amp; TUBES</span>
                      <span class="cert-dropdown-desc">ASME B36.10M / B36.19M Schedules</span>
                    </div>
                    <svg class="cert-dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </a>
                  <a href="/dimensions/fasteners" class="cert-dropdown-item dim-nav-link" data-dim-slug="fasteners" role="menuitem">
                    <div class="cert-dropdown-info">
                      <span class="cert-dropdown-title">FASTENERS</span>
                      <span class="cert-dropdown-desc">Screw Sizes #1–#24 &amp; UNC/UNF</span>
                    </div>
                    <svg class="cert-dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
'''

MOBILE_NAV_BLOCK = '''        <li class="mobile-dropdown-item">
          <button type="button" class="mobile-menu-link mobile-dropdown-toggle" id="mobileDimensionsToggle" aria-expanded="false" aria-controls="mobileDimensionsMenu">
            <span>Dimensions</span>
            <svg class="mobile-dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <div class="mobile-dropdown-menu" id="mobileDimensionsMenu" role="region" aria-label="Dimension categories">
            <a href="/dimensions/flanges" class="mobile-subproduct-link">FLANGES</a>
            <a href="/dimensions/forge-fittings" class="mobile-subproduct-link">FORGE FITTINGS</a>
            <a href="/dimensions/butt-weld-fittings" class="mobile-subproduct-link">BUTT WELD FITTINGS</a>
            <a href="/dimensions/pipes-tubes" class="mobile-subproduct-link">PIPES &amp; TUBES</a>
            <a href="/dimensions/fasteners" class="mobile-subproduct-link">FASTENERS</a>
          </div>
        </li>
'''

FOOTER_LINK_LINE = '            <li><a href="/dimensions/flanges" class="footer-link"><span>Dimensions</span></a></li>\n'

FILES = [
    'index.html',
    'about.html',
    'materials.html',
    'contact.html',
    'certificate.html',
    'get-quote.html',
    'product-materials.html',
]

for fname in FILES:
    with open(fname, 'r', encoding='utf-8') as f:
        text = f.read()

    if 'id="navDimensionsItem"' in text:
        print(f'{fname}: already updated, skipping')
        continue

    # 1. Desktop nav before Contact
    desktop_pattern = re.compile(r'([ \t]*<li class="nav-menu-item">\s*<a href="/contact")')
    new_text, n_desktop = desktop_pattern.subn(DESKTOP_NAV_BLOCK + r'\1', text, count=1)
    assert n_desktop == 1, f'{fname}: desktop nav match count = {n_desktop}'

    # 2. Mobile nav before Contact (or before </ul>\n...mobile-drawer-cta if no Contact in index.html)
    mobile_contact_pat = re.compile(r'([ \t]*<li><a href="/contact" class="mobile-menu-link)')
    if mobile_contact_pat.search(new_text):
        new_text, n_mob = mobile_contact_pat.subn(MOBILE_NAV_BLOCK + r'\1', new_text, count=1)
        assert n_mob == 1, f'{fname}: mobile contact match = {n_mob}'
    else:
        mobile_end_pat = re.compile(r'([ \t]*</ul>\s*<div class="mobile-drawer-cta">)')
        new_text, n_mob = mobile_end_pat.subn(MOBILE_NAV_BLOCK + r'\1', new_text, count=1)
        assert n_mob == 1, f'{fname}: mobile end match = {n_mob}'

    # 3. Footer Quick Link after Materials
    footer_pat = re.compile(r'(<li><a href="/materials" class="footer-link"><span>Materials</span></a></li>\r?\n)')
    new_text, n_foot = footer_pat.subn(r'\1' + FOOTER_LINK_LINE, new_text, count=1)
    assert n_foot == 1, f'{fname}: footer match = {n_foot}'

    with open(fname, 'w', encoding='utf-8') as f:
        f.write(new_text)
    print(f'{fname}: updated desktop + mobile + footer cleanly')
