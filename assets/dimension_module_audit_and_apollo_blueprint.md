# Complete Dimension Module Audit & Apollo Replication Blueprint

**Audited Codebase:** Rudhira Metal Industries Web Application  
**Audit Date:** 2026-12-10  
**Scope:** Strictly read-only architectural, UI/UX, data, asset, and functional audit + turnkey replication blueprint for **Apollo Metal Industries**.  
**Modification Status:** Zero files modified in the Rudhira Metal Industries codebase.

---

## 1. Executive Summary

The **Dimensions** module on the Rudhira Metal Industries website is a multi-route, data-driven engineering reference system built with React 19, Vite 8, and Tailwind CSS v4. It converts industrial engineering dimension standards (from a 16-page raster PDF catalogue and a fastener reference chart) into interactive, searchable, responsive HTML specification tables paired with cropped technical drawings and quote-request conversion paths.

### Architectural Highlights
- **Navigation Integration:** Integrated into the global fixed header (`Navbar.jsx`) as a hover-activated desktop dropdown (`DimensionsDropdown.jsx`) and an expandable accordion inside the mobile slide-out drawer, plus a Quick Link in `Footer.jsx`.
- **5 Active Category Pages:** Implemented as five dedicated route views under `/dimensions/*`:
  1. **Flanges** (`/dimensions/flanges`) — 7 sub-tabs covering 11 datasets and 1 tolerance guide (`ASME B16.5`, `EN 1092-1 / DIN`, `BS-10`).
  2. **Forge Fitting** (`/dimensions/forge-fittings`) — 2 sub-tabs covering Screwed/Threaded and Socket Weld fittings (`ANSI/ASME B16.11`, 3000# & 6000#).
  3. **Buttweld Fitting** (`/dimensions/buttweld-fittings`) — 1 comprehensive 15-column matrix (`ANSI B16.9 - 2018`, `1/2"` to `36"` NB).
  4. **Fasteners** (`/dimensions/fasteners`) — 2 sub-tabs covering Machine Screw Gauge Sizes (`#1`–`#24`) and Standard Unified Threads (`UNC` / `UNF`).
  5. **Pipes & Tubes** (`/dimensions/pipes-tubes`) — 3 schedule view tabs covering `ANSI / ASME B36.10M & B36.19M` wall thickness & kg/m weights (`1/8"` to `48"` NB).
- **Zero-Rebuild Replication Value:** Although the module contains **16+ distinct engineering table datasets** stored cleanly in `src/data/dimensionsData.js`, its UI design system (brand-navy hero banners, breadcrumbs, category switcher strip, tab + live-search filter bar, sticky-header responsive tables, diagram cards with lightbox zoom, and technical notes cards) is modular and straightforward to adapt for **Apollo Metal Industries** using Apollo's own PDFs, diagrams, and branding.

---

## 2. Existing Dimension Module Overview

### How It Is Organized
Rather than crowding all dimensional specs onto one long scrollable page or an unsearchable PDF dump, the Rudhira Dimension module follows a **Hub-Free Direct Category Architecture**:
- Clicking **"Dimensions"** in the navbar directly routes to the primary category (`/dimensions/flanges`).
- Hovering over **"Dimensions"** on desktop opens a compact 5-item dropdown (`DimensionsDropdown.jsx`) allowing direct jumps to any of the 5 product categories.
- Once inside any `/dimensions/*` page, a persistent **"SELECT CATALOGUE"** pill bar inside the hero banner lets engineers switch across all 5 categories with a single click, while internal sub-tabs (`activeTab`) organize subcategories, standards, or pressure classes within that category.

### User Discovery Flow
```
Navbar ("Dimensions")
 ├── Desktop Hover ──► DimensionsDropdown (5 vertical links) ──► /dimensions/:categorySlug
 ├── Desktop Click ──► /dimensions/flanges (Default landing)
 └── Mobile Drawer ──► Expandable "Dimensions" Accordion ──► /dimensions/:categorySlug
       │
       ▼
 Inside Category Page (/dimensions/:categorySlug)
  ├── Hero Banner: Breadcrumbs + Title + "Request Quote" CTA + 5-Category Switcher Bar
  ├── Sub-Tab Filter Bar: Subcategory / Standard / Class Tabs + Live Size Search Input
  ├── Engineering Diagram Card (Flanges, Forge, Buttweld): Thumbnail + Click-to-Zoom Lightbox
  ├── Responsive Data Table(s): Horizontally scrollable container + sticky thead
  ├── Technical Notes / Tolerances Card
  └── Shared <FinalCTA /> + <Footer /> + <FloatingActions />
```

### Layout Patterns Used Across Categories
- **Separate Pages:** Top-level categories (Flanges, Forge Fitting, Buttweld Fitting, Fasteners, Pipes & Tubes).
- **Horizontal Sub-Tabs (`activeTab`):** Standards/classes/groups within Flanges (7 tabs), Forge Fittings (2 tabs), Fasteners (2 tabs), and Pipes & Tubes (3 schedule views).
- **Multi-Table Stacking / Grids:** Two stacked tables inside a tab (e.g., Class 150 + Class 300), or a 2-column desktop grid for compact tables (BS-10 Tables D, E, F, H).
- **Card Grid:** Structured tolerance rules in `Flanges` Tab 7 (`FLANGES_GENERAL_TOLERANCES`).
- **Accordion:** Used exclusively inside the mobile navigation drawer (`mobileDimensionsExpanded`).

---

## 3. Complete Category & Subcategory Tree

This tree reflects the exact hierarchy implemented in `src/data/dimensionsData.js` and the 5 page components in `src/pages/dimensions/`:

```text
Dimensions Module (/dimensions/*)
│
├── 1. Flanges (/dimensions/flanges) [FlangesDimensionsPage.jsx]
│   ├── Tab 1: ASME Class 150 & 300
│   │   ├── Diagram: ASME B16.5 Flange Cross-Sectional Engineering Reference
│   │   ├── Table: Dimensions of Class 150 Flanges (ASME B16.5, 20 sizes: 1/2" - 24", 19 cols)
│   │   └── Table: Dimensions of Class 300 Flanges (ASME B16.5, 20 sizes: 1/2" - 24", 20 cols)
│   ├── Tab 2: ASME Class 600 & 900
│   │   ├── Table: Dimensions of Class 600 Flanges (ASME B16.5, 19 sizes: 1/2" - 24", 18 cols)
│   │   └── Table: Dimensions of Class 900 Flanges (ASME B16.5, 19 sizes: 1/2" - 24", 18 cols)
│   ├── Tab 3: ASME Class 1500 & 2500
│   │   ├── Table: Dimensions of Class 1500 Flanges (ASME B16.5, 19 sizes: 1/2" - 24", 18 cols)
│   │   └── Table: Dimensions of Class 2500 Flanges (ASME B16.5, 14 sizes: 1/2" - 12", 16 cols)
│   ├── Tab 4: Bores & Weights
│   │   ├── Diagram: Welding Neck Flange Bore Profile (B)
│   │   ├── Table: Welding Neck Flange Bores (B) (Class 150#, 19 sizes: 15 mm - 600 mm, 11 cols)
│   │   └── Table: ANSI Flange Estimated Weights (Kgs) (WN & SO, 150#-900#, 19 sizes, 10 cols)
│   ├── Tab 5: DIN EN 1092-1 (PN 10 & PN 16)
│   │   ├── Diagram: EN 1092-1 / DIN Flange Types (01, 02/32-37, 04/34, 05, 11, 12, 13, 21)
│   │   ├── Table: Dimensions of PN 10 Flanges (22 sizes: DN 10 - DN 800, 11 cols)
│   │   └── Table: Dimensions of PN 16 Flanges (22 sizes: DN 10 - DN 800, 11 cols)
│   ├── Tab 6: BS-10 Tables D, E, F, H
│   │   ├── Diagram: BS-10 Plate Flange Cross Section
│   │   ├── Table: BS-10 Table D (250–350 lbs/sq.in, 19 sizes: 15 mm - 600 mm, 6 cols)
│   │   ├── Table: BS-10 Table E (350–450 lbs/sq.in, 19 sizes: 16 mm - 600 mm, 6 cols)
│   │   ├── Table: BS-10 Table F (250–350 lbs/sq.in, 19 sizes: 15 mm - 600 mm, 6 cols)
│   │   └── Table: BS-10 Table H (350–450 lbs/sq.in, 19 sizes: 15 mm - 600 mm, 6 cols)
│   └── Tab 7: General Tolerances
│       └── 6 Tolerance Cards: Facings, Flange Thickness, Welding Ends & Hubs,
│           Length Through Hub (WN), Flange Bore, Drilling & Facing
│
├── 2. Forge Fitting (/dimensions/forge-fittings) [ForgeFittingsDimensionsPage.jsx]
│   ├── Tab 1: Forged Screwed (Threaded) Fittings — ASME B16.11 / ASA B2.1
│   │   ├── Diagram: Threaded Fitting Technical Diagrams (90° Elbow, Tee, 45° Elbow, Union,
│   │   │            Coupling, Pipe Cap, Bushing, Hex Head Plug, Half Coupling G/2)
│   │   ├── Table: 3000 L.B.S., Common Factors & 6000 L.B.S. (12 sizes: 1/8" - 4", 20 cols)
│   │   └── Notes Card (A–L symbol definitions & Half Coupling = G/2)
│   └── Tab 2: Socket Weld Fittings — ASME B16.11 - 2016
│       ├── Diagram: Socket Weld Fitting Technical Diagrams (90° Elbow, Tee, 45° Elbow,
│       │            Union, Coupling, Reducer, Half Coupling, Cap)
│       ├── Table: 3000 L.B.S., Common Factors & 6000 L.B.S. (12 sizes: 1/8" - 4", 20 cols)
│       └── Notes Card (A–Q symbol definitions)
│
├── 3. Buttweld Fitting (/dimensions/buttweld-fittings) [ButtweldFittingsDimensionsPage.jsx]
│   ├── Diagram: ANSI B16.9 Technical Fitting Profiles (90° LR, 45°, 90° SR, 180° Returns,
│   │            Equal Tee, Caps, Stub-Ends)
│   ├── Table: Dimensions of Butt-Welding Fittings (ANSI B 16.9 - 2018, 27 sizes: 1/2" - 36" NB, 15 cols)
│   └── Notes Card (Symbol key A, B, C, N, E, F, G, R, M, S, L)
│
├── 4. Fasteners (/dimensions/fasteners) [FastenersDimensionsPage.jsx]
│   ├── Tab 1: Screw Sizes Chart (#1 to #24)
│   │   └── Table: Gauge #, Fractions (Inch), Decimals (Inch), Millimeter (17 rows, 4 cols)
│   ├── Tab 2: Standard Threads (UNC Coarse & UNF Fine)
│   │   └── Table: Nominal Dia, UNC, UNF, UNC TPI, UNF TPI, Major Dia (9 rows: 1/4" - 1", 6 cols)
│   └── Notes Card: UNC vs UNF, TPI & Available Metallurgy Grades
│
└── 5. Pipes & Tubes (/dimensions/pipes-tubes) [PipesDimensionsPage.jsx]
    ├── Tab 1: Carbon & Commercial Schedules (STD, 40, XS, 80, 160, XXS) — 14 cols
    ├── Tab 2: Stainless Steel Schedules (5S, 10S, 40S, 80S) — 10 cols
    ├── Tab 3: Comprehensive Master Matrix (All Schedules) — 22 cols (36 pipe sizes: 1/8" - 48" NB)
    └── Notes Card: ANSI / ASME B36.10M & B36.19M Wall Thickness & Weight Definitions
```

---

## 4. UI/UX Design Specification

### Brand Palette & CSS Variables (`src/index.css`)
| Role | Hex / Value | Token / Usage |
|---|---|---|
| Primary Brand Navy | `#123F91` | Hero banner background, dropdown bg, active sub-tabs, primary table headers, active nav text |
| Deep Brand Navy | `#0B2863` | Borders, alternating table header banners, secondary schedule header highlight, `<FinalCTA />` base |
| Dark Technical Heading Navy | `#102D65` | Diagram card headings, sticky `<thead>` text, lightbox titles, metric highlight values |
| Light Tint Surface | `#EEF3FA` | Sticky `<thead>` background, hover row tint (`hover:bg-[#EEF3FA]/70`), hero body text |
| Page Canvas | `#F7F9FC` | Main outer container background on all 5 dimension pages |
| Card Header / Notes Bg | `#FAF9F7` | Sub-header panels, tolerance/notes surfaces, mobile drawer sub-list background |
| Primary Text | `#171A1C` / `#1C2024` | Page base text and card headings |
| Muted Body Text | `#667085` / `gray-500–600` | Subtitles, column explanations, row counters |
| Alternating Row Surface | `#FFFFFF` & `#F9FAFC` / `gray-50/40` | Zebra striping across dimensional data rows |
| Border Colors | `gray-200` / `gray-300` | Card borders (`rounded-2xl border border-gray-200`), inner cell dividers |

### Typography System (`index.html` & `src/index.css`)
- **UI & Headings (`--font-sans`):** `Manrope`, `Plus Jakarta Sans`, system sans-serif.
  - Hero `<h1>`: `text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight`
  - Hero subtitle: `text-base sm:text-lg leading-relaxed`
  - Table title `<h2>`: `text-base sm:text-lg font-bold`
- **Numerical Dimensions & Technical Labels (`--font-mono`):** `JetBrains Mono`, monospace.
  - Badges & micro-labels: `text-[10px]–text-xs font-mono font-bold uppercase tracking-wider`
  - Table body cells (`<tbody>`): `text-xs font-mono` (ensures vertical digit alignment across rows)
- **Display Font (`--font-display`):** `Barlow Condensed` (loaded globally, primarily used elsewhere on site).

### Page Layout & Spacing Anatomy
Every dimension page shares an identical outer wrapper:
```jsx
<div className="min-h-screen bg-[#F7F9FC] text-[#171A1C] pt-[92px] sm:pt-[104px] md:pt-[116px] lg:pt-[128px]">
```
- **Top Offset:** The `pt-[92px] ... lg:pt-[128px]` padding clears the fixed top header (`Navbar.jsx`, which combines the `md:block` info strip + the `h-[76px]..xl:h-[112px]` main navbar).
- **1. Hero & Navigation Banner (`bg-[#123F91]`):**
  - Background technical overlay: `.bg-steel-grid-pattern opacity-10` (36px subtle white grid).
  - Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` with `py-10 sm:py-14`.
  - **Breadcrumbs:** `Home > Dimensions > [Category Name]` using `ChevronRight` (`w-3.5 h-3.5`).
  - **Title Block + CTA Row (`flex-col lg:flex-row lg:items-center lg:justify-between gap-6`):** Left side has eyebrow pill (`Ruler` icon + `TECHNICAL SPECIFICATION CATALOGUE`), `<h1>`, and supporting summary paragraph. Right side has crisp white `Request Quote` button (`bg-white text-[#123F91] hover:bg-[#EEF3FA] px-6 py-3 rounded-lg font-bold text-sm`).
  - **Category Switcher Bar:** Bottom border-t (`border-white/15 pt-6 mt-8`), label `SELECT CATALOGUE:`, and 5 pill buttons. Current category gets `bg-white text-[#123F91] shadow-md ring-2 ring-white/50`; inactive siblings get `bg-white/10 hover:bg-white/20 text-white`.
- **2. Main Technical Body (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14`):**
  - **Controls Bar (`bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm mb-8`):** Horizontal sub-tabs (or standard info pill) on the left + Search input (`Search` icon) on the right.
  - **Diagram Card (where applicable):** `bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm`, header with title, subtitle, and `Maximize2` zoom button, followed by clickable preview container (`bg-slate-50 p-3 sm:p-4 rounded-xl border border-gray-100`).
  - **Table Card(s):** `bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm`. Colored header strip (`bg-[#123F91]` or `#0B2863` alternating when stacked; `#FAF9F7` neutral header on Pipes & Fasteners), sticky `<thead>` inside `overflow-x-auto max-h-[600px/700px] sidebar-sticky-scroll`, monospace data rows.
  - **Technical Notes Card:** Bottom summary box (`bg-white` or `bg-[#FAF9F7]`, `rounded-2xl border p-6`) listing dimension symbols (`A`, `B`, `C`, etc.), units, and material availability.
  - **Lightbox Modal (where diagrams exist):** Fixed overlay (`fixed inset-0 z-50 bg-black/85 backdrop-blur-sm`) with centered white card (`max-w-5xl rounded-2xl`), close button, and scrollable `max-h-[75vh]` high-res image viewer.
  - **Shared Bottom Flow:** `<FinalCTA onOpenEnquiry={onOpenEnquiry} />` rendered inside each dimension page, followed by `<Footer />` and `<FloatingActions />` rendered globally in `App.jsx`.

### Hover Dropdown Design (`DimensionsDropdown.jsx`)
- **Geometry:** Centered directly beneath the `Dimensions` nav link (`absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[210px] z-50`).
- **Hover Bridge:** Combines `pt-2.5` wrapper padding with an extra invisible bridge div (`absolute -top-3 left-0 right-0 h-6 bg-transparent pointer-events-auto`) so cursor travel between trigger and card never triggers `onMouseLeave`.
- **Pointer Notch:** `w-3 h-3 bg-[#123F91] rotate-45 border-t border-l border-[#0B2863]`.
- **Animation:** `.dimensions-dropdown-enter` (pure opacity `0 -> 1` in `0.15s`; zero Y-translation during entry so the target does not shift under the mouse).
- **Item Styling:** `px-3.5 py-2.5 rounded-lg text-sm font-semibold text-white hover:bg-white/15`.

---

## 5. Dimension Table Structure

Unlike uniform e-commerce tables, industrial dimension tables vary significantly by engineering standard. Rudhira handles **4 distinct table topologies** cleanly:

### Topology A: Standard Single-Header Wide Tables (Flanges ASME / DIN / WN Bores / Weights & Buttweld B16.9)
- Column definitions are stored cleanly as `{ key, label }` arrays in `dimensionsData.js` and iterated dynamically.
- **Units:** Explicitly documented as `Millimeters (mm)` in header sub-captions (except `FLANGES_ANSI_WEIGHTS`, which is `Kilograms (Kgs)`, plus nominal inch labels like `1/2"`, `24"`). Missing/N/A sizes are explicitly rendered as `'-'` (e.g., Socket Depth `d` above `3"`, or `180° Returns` above `24"` in B16.9) and purchaser-specified bores appear verbatim as `'To be Specified by Purchaser'`.

| Dataset | Standard | Size Range | Rows | Cols | Key Columns |
|---|---|---|---|---|---|
| `FLANGES_CLASS_150` | ASME B16.5 (2020) | `1/2"` – `24"` | 20 | 19 | `NPS`, `O`, `tf`, `tfLap`, `W`, `Bolt Hole Dia`, `No. of Bolts`, `X`, `A`, `Y (Thd/SO/SW)`, `Y (Lap)`, `Y (WN)`, `T`, `B (SO)`, `B (Lap)`, `B (WN)`, `R`, `D`, `RF Dia` |
| `FLANGES_CLASS_300` | ASME B16.5 (2020) | `1/2"` – `24"` | 20 | 20 | Adds `Counterbore Thd Q` |
| `FLANGES_CLASS_600` | ASME B16.5 (2020) | `1/2"` – `24"` | 19 | 18 | Omits separate `tfLap` & `B (WN)`; uses `Thickness t`, `RF = 6.4 mm` |
| `FLANGES_CLASS_900` | ASME B16.5 (2020) | `1/2"` – `24"` | 19 | 18 | Same 18 columns as Class 600 (`RF = 6.4 mm`) |
| `FLANGES_CLASS_1500` | ASME B16.5 (2020) | `1/2"` – `24"` | 19 | 18 | `Thd/SO` marked `-` for `3"` and above |
| `FLANGES_CLASS_2500` | ASME B16.5 (2020) | `1/2"` – `12"` | 14 | 16 | Omits `B (SO)` and `Socket Weld D` |
| `FLANGES_WELDING_NECK_BORES` | ASME B16.5 (2020) | `15` – `600 mm` | 19 | 11 | `NPS (mm)`, `OD`, `Sch 20`, `30`, `Std/40S`, `40`, `XS`, `80`, `120`, `160`, `XXS` |
| `FLANGES_ANSI_WEIGHTS` | ASME B16.5 (2020) | `15` – `600 mm` (`1/2"`–`24"`) | 19 | 10 | `NB (mm)`, `Size (Inch)`, `150/300/600/900 Lb WN` & `SO` (Kgs) |
| `FLANGES_PN10` & `FLANGES_PN16` | EN 1092-1 / DIN | `DN 10` – `DN 800` | 22 each | 11 | `DN`, `D`, `K`, `L`, `Bolt No.`, `Bolt Size (M12-M36)`, `A`, `B1`, `C1`, `H2`, `N1` |
| `BUTTWELD_FITTINGS_B16_9` | ANSI B16.9 - 2018 | `1/2"` – `36"` NB | 27 | 15 | `Size (Inch)`, `NB`, `OD`, `A`, `B`, `C`, `N`, `E`, `F`, `G`, `R`, `M`, `S`, `Short L`, `Long L` |

### Topology B: Multi-Group Grouped Header (`rowSpan` / `colSpan`) Tables (Forge Fittings & Pipes)
- **Forge Fittings (`FORGED_SCREWED_FITTINGS_B16_11` & `FORGED_SOCKET_WELD_FITTINGS_B16_11`):**
  - Custom JSX `<thead>` with 2 rows:
    - Row 1 uses `rowSpan="2"` for `Nom Bore` (`1/8"`–`4"`) & `Pipe O.D.` (`10.3`–`114.5 mm`), then `colSpan` group headers: `3000 L.B.S.` (`blue-100/70`), `Common Factors` (`gray-200/80`), `6000 L.B.S.` (`blue-200/70`).
    - Row 2 renders exact single-letter engineering symbol keys (`A, B, C, G, H, K` | `D, E, F, I, J, L` | `A, B, C, G, H, K` for Screwed; `A, B, K, J, L, M, N, P, Q` | `C min, D min, O min, O max` | `A, B, M, K, N` for Socket Weld — **20 total columns**, 12 rows each).
- **Pipes & Tubes (`PIPES_ASME_B36_10M`):**
  - Custom JSX `<thead>` pairing each schedule header (`colSpan="2"`) with two sub-columns: **`mm` (Wall Thickness)** and **`kg/m` (Weight per meter)** across 36 NPS rows (`1/8"` / `10.30 mm` OD up to `48"` / `1219.00 mm` OD).
  - First two columns (`NPS (inch)` and `OD (mm)`) remain visible across all tabs; schedule groups toggle dynamically based on `activeTab` (`standard-schedules` = 14 cols, `stainless-schedules` = 10 cols, `all-schedules` = 22 cols). Notice the `sticky left-0 z-10` freeze on column 1 (`NPS (inch)`).
  - *Implementation Detail:* While source PDF Page 13 includes Schedules `10`, `20`, `30`, `60`, `100`, `120`, `140` alongside `STD`, `40`, `XS`, `80`, `160`, `XXS` (and all of those numeric keys *are* stored in `dimensionsData.js` rows!), `PipesDimensionsPage.jsx` currently renders `STD`, `SCH 40`, `XS`, `SCH 80`, `SCH 160`, `XXS`, plus `5S`, `10S`, `40S`, `80S`. Keep this in mind for Apollo: verify every column in Apollo's source PDF actually gets a corresponding `<th>`/`<td>` renderer!

### Topology C: Paired Multi-Table Grid (`FLANGES_BS10_TABLES`)
- Four independent sub-tables (`Table D`, `Table E`, `Table F`, `Table H`), each with 19 rows (`15`–`600 mm`, note Table E starts at `16 mm`) and 6 uniform columns (`Size (mm)`, `Dia Flange`, `PCD`, `Bolts`, `Bolt Dia`, `Thickness`), rendered in a responsive `grid-cols-1 lg:grid-cols-2 gap-8` layout.

### Topology D: Structured Reference Tables (`FastenersDimensionsPage.jsx`)
- `FASTENERS_SCREW_SIZES`: 17 rows (`#1` to `#24`), 4 columns (`Screw Size`, `Fractions`, `Decimals`, `Millimeter`).
- `FASTENERS_STANDARD_THREADS`: 9 rows (`1/4"` to `1"`), 6 columns (`Nominal Diameter`, `UNC`, `UNF`, `UNC Pitch TPI`, `UNF Pitch TPI`, `Major Diameter Metric`).

---

## 6. PDF & Image Asset Mapping

### Source PDF Audit (`src/assets/Dimension/catalogue.pdf`)
- **File Specs:** 16 pages, `17,355,041 bytes` (~16.55 MB), dimensions `~593.5 x 839.1 pt` (A4 portrait).
- **Encoding Characteristic:** **100% rasterized pages** (`text_len = 0`, 1 embedded raster image per page). Direct PDF text extraction returns empty strings; extraction required high-DPI raster rendering (`fitz` / PyMuPDF) + OCR/visual transcription, followed by image cropping to separate diagrams from tables.

| Source PDF Page | Original Content in `catalogue.pdf` | Rudhira Category / Target Mapping | Rudhira Diagram Asset (`src/assets/dimensions/diagrams/`) | Status on Site |
|---|---|---|---|---|
| Page 1 | Cover ("Precision Forged Flanges") | Reference company branding only — excluded | — | Excluded |
| Page 2 | Reference company profile & certificates | Excluded | — | Excluded |
| Page 3 | Product grades & range summary | Reference only (grades live in `productsData.js`) | — | Excluded |
| Page 4 | Class 150 & Class 300 Flanges + Cross-section diagram | **Flanges** → `FLANGES_CLASS_150`, `FLANGES_CLASS_300` | `flanges_asme_b16_5_types.png` (`2227x270`) | Active |
| Page 5 | Class 600 & Class 900 Flanges | **Flanges** → `FLANGES_CLASS_600`, `FLANGES_CLASS_900` | Reuses `flanges_asme_b16_5_types.png` | Active |
| Page 6 | Class 1500 & Class 2500 Flanges | **Flanges** → `FLANGES_CLASS_1500`, `FLANGES_CLASS_2500` | Reuses `flanges_asme_b16_5_types.png` | Active |
| Page 7 | Welding Neck Flange Bores (B) + ANSI Flange Weights | **Flanges** → `FLANGES_WELDING_NECK_BORES`, `FLANGES_ANSI_WEIGHTS` | `flange_welding_neck_bore.png` (`842x455`) | Active |
| Page 8 | DIN PN 10 Flanges + Type 01–37 drawings | **Flanges** → `FLANGES_PN10` | `flanges_din_en1092_types.png` (`2227x1014`) | Active |
| Page 9 | DIN PN 16 Flanges + Type 01–37 drawings | **Flanges** → `FLANGES_PN16` | Reuses `flanges_din_en1092_types.png` | Active |
| Page 10 | BS-10 Plate Flanges (Tables D, E, F, H) + Diagram | **Flanges** → `FLANGES_BS10_TABLES` | `flanges_bs10_plate.png` (`741x384`) | Active |
| Page 11 | ANSI B16.9 Butt-Welding Fittings + Fitting drawings | **Buttweld Fitting** → `BUTTWELD_FITTINGS_B16_9` | `buttweld_fittings_types.png` (`2227x438`) | Active |
| Page 12 | ANSI B16.11 Screwed & Socket Weld Fittings + Diagrams | **Forge Fitting** → `FORGED_SCREWED_FITTINGS_B16_11`, `FORGED_SOCKET_WELD_FITTINGS_B16_11` | `forged_fittings_threaded_types.png` (`2227x361`), `forged_fittings_socket_weld_types.png` (`2227x339`) | Active |
| Page 13 | ASME B36.10M / 10M Pipe Schedules (5S–XXS) | **Pipes & Tubes** → `PIPES_ASME_B36_10M` | `pipes_asme_b36_10m.png` (`1650x2331`, full page) | Image **unused** in UI (table active; diagram showcase removed by user) |
| Page 14 | General Tolerance (Flanges Sections 1–6) | **Flanges** → `FLANGES_GENERAL_TOLERANCES` | Text-only tolerance cards | Active |
| Pages 15–16 | Testing, QA/QC, Back cover contacts | Reference company branding — excluded | — | Excluded |
| *External Image* | User-uploaded PNG (`Screw Sizes` + `Standard Threads`) | **Fasteners** → `FASTENERS_SCREW_SIZES`, `FASTENERS_STANDARD_THREADS` | `fasteners_screw_sizes_threads.png` (`440x363` RGBA) | Image **unused** in UI (tables active; diagram showcase removed by user). **No Fasteners PDF in assets.** |

### Pre-Generated Rebranded PDFs (`public/catalogues/` — Currently Unlinked in UI)
Three rebranded PDFs (`1650 x 2331` pt) exist in `public/catalogues/` along with `src/components/common/DimensionsPdfViewerModal.jsx`:
- `Rudhira_Metal_Industries_Flanges_Dimensions.pdf` (9 pages, `8,647,246 bytes`)
- `Rudhira_Metal_Industries_Buttweld_Fittings_Dimensions.pdf` (2 pages, `1,431,768 bytes`)
- `Rudhira_Metal_Industries_Forge_Fittings_Dimensions.pdf` (2 pages, `1,359,743 bytes`)
- **Current Status:** View/Download buttons were removed from all page headers per client request, leaving these files and `DimensionsPdfViewerModal.jsx` unused in the UI (`DIMENSIONS_CATEGORIES` still stores `pdfUrl` / `pdfTitle` metadata on the first 3 categories).

---

## 7. Functional Features

1. **Desktop Hover Dropdown (`Navbar.jsx` + `DimensionsDropdown.jsx`):**
   - `onMouseEnter` opens `dimensionsDropdownOpen` immediately while closing sibling mega-menus (`Product`, `Material`, `Certificates`).
   - `onMouseLeave` applies a `350ms` timeout via `dimensionsTimeoutRef` to prevent flicker when moving diagonally from nav link to menu.
   - `<header onMouseLeave>` and `window` `Escape` keydown / outside click cleanly dismiss all menus.
2. **Mobile Drawer Accordion (`Navbar.jsx`):**
   - Renders inside `<div className="lg:hidden ...">` slide-out drawer.
   - Splits header row into direct navigation on `"Dimensions"` label and expand/collapse toggle (`ChevronDown`) via `mobileDimensionsExpanded`, revealing touch buttons for all 5 categories.
3. **Top-Level Category Switcher Tabs:**
   - Embedded inside every Dimension page hero banner so visitors can switch among all 5 categories without returning to the top navbar.
4. **Subcategory / Standard / Schedule Sub-Tabs (`activeTab`):**
   - Instant React state switching between pressure classes, fitting types, thread types, or pipe schedules with zero network round-trips.
5. **Live Size / Parameter Search Filtering:**
   - Controlled `<input>` (`searchQuery`) filters table rows in real time via case-insensitive substring matching (`toLowerCase().includes(q)`):
     - **Flanges:** searches specific columns per table (`['nps', 'o', 'w']`, `['nps', 'od']`, `['nb', 'inch']`, `['dn', 'd', 'k']`, `['nps', 'diaFlange', 'pcd']`).
     - **Forge Fittings:** searches `nomBore` and `pipeOd`.
     - **Buttweld Fittings:** searches `inch`, `nb`, and `od`.
     - **Pipes & Tubes:** searches `inch` and `od`.
     - **Fasteners:** searches `screwSize`, `fraction`, `decimal`, `mm` (Tab 1) or `size`, `unc`, `unf`, `majorDia` (Tab 2).
6. **Technical Diagram Lightbox Inspection:**
   - Clicking a diagram thumbnail or its `Maximize2` button opens a full-viewport backdrop-blur lightbox (`lightboxImage` / `lightboxOpen`). Clicking the backdrop or Close button dismisses it.
7. **Horizontal & Vertical Table Scrolling + Sticky Headers:**
   - Tables wrap in `overflow-x-auto` with `max-h-[600px]` or `max-h-[700px]` (`max-h-[460px]` on BS-10 cards) and custom slim scrollbar `.sidebar-sticky-scroll`.
   - `<thead>` uses `sticky top-0 z-10`. On `PipesDimensionsPage.jsx`, the `NPS` column additionally uses `sticky left-0 z-10` for horizontal pin-scrolling.
8. **Quote Conversion Integration (`onOpenEnquiry`):**
   - Clicking `Request Quote` in any page hero calls `handleOpenEnquiry(productName, standardSpec)`, prefilling the global `<EnquiryModal />`. Clicking `Send an Enquiry` in `<FinalCTA />` opens the general enquiry modal.
9. **Client-Side History Routing & Dynamic SEO (`App.jsx`):**
   - `window.history.pushState` + `popstate` listener support clean `/dimensions/*` URLs (plus singular aliases like `/dimension/flange`, `/dimensions/pipes`, etc.).
   - Dynamically sets `document.title`, `<meta name="description">`, and `<link rel="canonical">` per route.

---

## 8. Technical Code Architecture

### File Inventory & Responsibilities
| File Path | Role & Key Exports | Connected To |
|---|---|---|
| [`src/data/dimensionsData.js`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/data/dimensionsData.js) | Central technical database (1,852 lines). Exports `DIMENSIONS_CATEGORIES` + 16 dimensional datasets/tolerance configs. | `Navbar`, `DimensionsDropdown`, all 5 pages |
| [`src/components/mega-menu/DimensionsDropdown.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/mega-menu/DimensionsDropdown.jsx) | Compact 210px desktop hover dropdown listing `DIMENSIONS_CATEGORIES`. | `Navbar.jsx`, `index.css` |
| [`src/components/Navbar.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/Navbar.jsx) | Hosts `Dimensions` nav link, hover timers, `isLinkActive` multi-slug matching, and mobile drawer accordion. | `App.jsx`, `DimensionsDropdown.jsx` |
| [`src/App.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/App.jsx) | `parseUrl`, `navigateTo`, dynamic SEO `useEffect`, and route switch rendering the 5 pages + global `Navbar`, `Footer`, `FloatingActions`, `EnquiryModal`. | All 5 Dimension pages |
| [`src/pages/dimensions/FlangesDimensionsPage.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/pages/dimensions/FlangesDimensionsPage.jsx) | Renders 7 tabs, 4 cropped diagrams, 11 tables, 6 tolerance cards, search, lightbox, `<FinalCTA />`. | `dimensionsData.js`, 4 flange PNGs, `FinalCTA.jsx` |
| [`src/pages/dimensions/ForgeFittingsDimensionsPage.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/pages/dimensions/ForgeFittingsDimensionsPage.jsx) | Renders 2 tabs (Screwed & Socket Weld), 2 grouped `colSpan`/`rowSpan` 20-col tables, 2 diagrams, lightbox, `<FinalCTA />`. | `dimensionsData.js`, 2 forged PNGs, `FinalCTA.jsx` |
| [`src/pages/dimensions/ButtweldFittingsDimensionsPage.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/pages/dimensions/ButtweldFittingsDimensionsPage.jsx) | Renders ANSI B16.9 diagram, 15-col table, search, notes grid, lightbox, `<FinalCTA />`. | `dimensionsData.js`, `buttweld_fittings_types.png`, `FinalCTA.jsx` |
| [`src/pages/dimensions/FastenersDimensionsPage.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/pages/dimensions/FastenersDimensionsPage.jsx) | Renders Screw Sizes & Standard Threads UNC/UNF tabs, search, engineering notes, `<FinalCTA />`. | `dimensionsData.js`, `FinalCTA.jsx` |
| [`src/pages/dimensions/PipesDimensionsPage.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/pages/dimensions/PipesDimensionsPage.jsx) | Renders ASME B36.10M / B36.19M 3-mode schedule table with sticky `NPS` column, search, `<FinalCTA />`. | `dimensionsData.js`, `FinalCTA.jsx` |
| [`src/components/Footer.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/Footer.jsx) | Includes `Dimensions` Quick Link navigating to `/dimensions/flanges`. | `App.jsx` |
| [`src/components/FinalCTA.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/FinalCTA.jsx) | Shared bottom inquiry CTA section rendered at the end of all 5 Dimension pages. | All 5 Dimension pages |
| [`src/components/common/DimensionsPdfViewerModal.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/common/DimensionsPdfViewerModal.jsx) | Embedded iframe PDF viewer modal (`#toolbar=1&navpanes=1&scrollbar=1`). **Currently unimported / orphaned.** | `public/catalogues/*.pdf` |
| [`src/index.css`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/index.css) | Defines `@theme` palette/fonts, `.sidebar-sticky-scroll`, `.bg-steel-grid-pattern`, `.dimensions-dropdown-enter`. | Global styles |
| [`src/components/QualityStandards.jsx`](file:///c:/Users/anujm/OneDrive/Desktop/Rudhira%20Metal/src/components/QualityStandards.jsx) | Contains legacy scroll target divs `id="dimensions"` / `id="dimension"` above quality cards. | `App.jsx` (Home) |

### Dependencies Used
- `react` (`^19.2.8`) & `react-dom`
- `lucide-react` (`^1.56.0`) — `Ruler`, `Search`, `ChevronRight`, `Maximize2`, `CheckCircle2`, `Info`
- `tailwindcss` (`^4.3.3`) + `@tailwindcss/vite`
- No external UI table library (e.g., TanStack Table) or client-side PDF rendering library (`pdfjs`) is required; all tables are native semantic HTML `<table>` elements.

---

## 9. Responsive Design Specification

### Breakpoint Matrix
| Viewport | Navbar & Dimensions Menu | Hero & Category Switcher | Sub-Tabs & Search | Tables & Diagrams |
|---|---|---|---|---|
| **Desktop (`lg` ≥1024px / `xl` ≥1280px)** | Horizontal nav bar (`h-[106px]` / `h-[112px]`) + top info strip; hover opens `210px` `DimensionsDropdown`. | Side-by-side title & CTA (`lg:flex-row`); 5 category pills inline; `pt-[128px]` header offset. | Inline row (`md:flex-row`): left sub-tabs + right `w-72` search box. | Tables expand nicely with `max-h-[600px/700px]` vertical scroll + sticky `<thead>`; BS-10 uses 2-col grid (`lg:grid-cols-2`). |
| **Tablet (`md` 768px–1023px / `sm` ≥640px)** | Mobile hamburger trigger (`lg:hidden`) opens drawer accordion; info strip hidden below `md`. | Stacked title + CTA; `flex-wrap` category pills wrap gracefully. | Stacked or compact flex wrap (`sm:flex-row`); scrollable Flanges sub-tab strip. | Wide tables (`Class 150/300`, `Forge 20-col`, `Pipes 22-col`) scroll horizontally inside card; diagrams scale via `object-contain`. |
| **Mobile (`<640px`)** | Full-screen slide-out drawer with expandable `Dimensions` accordion; `pt-[92px]` clearance. | Compact `py-10`, `text-3xl` heading, wrapped pills; `overflow-x-hidden` on `<body>` prevents page-level overflow. | Full-width stacked search (`w-full`) & scrollable horizontal tabs (`overflow-x-auto`). | Individual card `overflow-x-auto` handles horizontal table scrolling cleanly; diagrams capped (`max-h-[140px..220px]`) and tappable for lightbox zoom. |

### Observed Audit Limitations & Quirks in Current Rudhira Implementation
*Documented accurately so Apollo improves on these without touching Rudhira:*
1. **No Sticky Size Column on Flanges, Buttweld, or Forge:** Only `PipesDimensionsPage.jsx` pins its first column (`sticky left-0`). On mobile, scrolling right across 15–20 columns in Flanges, Buttweld, or Forge scrolls the `NPS` / `Nom Bore` column out of sight.
2. **Semi-Transparent Sticky Cell Background on Pipes:** `PipesDimensionsPage.jsx` alternates rows with `bg-white` and `bg-gray-50/40` and applies `bg-inherit` on the sticky `<td>`. Because `bg-gray-50/40` has 40% alpha, scrolling text briefly shows through behind even rows. Use opaque alternating fills (`bg-white` and `bg-[#F9FAFC]`) on sticky cells.
3. **Missing Empty Search States (3 Pages) & Wrong `colSpan` (1 Page):** `FlangesDimensionsPage.jsx`, `ButtweldFittingsDimensionsPage.jsx`, and `ForgeFittingsDimensionsPage.jsx` render an empty `<tbody>` with no feedback if a search yields 0 matches. `PipesDimensionsPage.jsx` renders an empty row with `colSpan="18"`, whereas its 3 modes actually have `14`, `10`, and `22` columns.
4. **Search Bar Scope:** In `FlangesDimensionsPage.jsx`, the search bar remains visible on `General Tolerances` (Tab 7), where it filters nothing; and in `Class 150–2500`, it only filters `['nps', 'o', 'w']` (not bolt counts or thickness).
5. **Close Button Clear / ESC Behavior:** `FlangesDimensionsPage.jsx`, `ButtweldFittingsDimensionsPage.jsx`, and `ForgeFittingsDimensionsPage.jsx` display `"Close (ESC)"` on diagram lightboxes, yet only `DimensionsPdfViewerModal.jsx` actually binds a `keydown` Escape listener — the diagram lightboxes rely on clicking the backdrop or Close button.
6. **Code Duplication Across Page Files:** All 5 pages duplicate the hero banner, breadcrumbs, category switcher bar, and search input markup instead of using a shared `<DimensionsPageShell>` component.
7. **Pipes Dataset Columns Partially Unrendered:** `PIPES_ASME_B36_10M` rows store Schedules `10`, `20`, `30`, `60`, `100`, `120`, `140`, yet `PipesDimensionsPage.jsx` only renders `STD`, `40`, `XS`, `80`, `160`, `XXS`, and `5S/10S/40S/80S`.

---

## 10. Replication Blueprint for Apollo Metal Industries

This section provides the exact reusable vs. replaceable boundaries for another Antigravity agent building the **Apollo Metal Industries** Dimensions module.

### A. What to Reuse (Design & Structural Patterns)
- **Architectural Pattern:** Dedicated `/dimensions/:categorySlug` routes + centralized `src/data/dimensionsData.js` data schema + `DimensionsDropdown.jsx` desktop hover bridge (`pt-2.5` + `-top-3` invisible bridge + opacity-only enter keyframe + 350ms leave timeout) + mobile drawer accordion.
- **UX Features:** Breadcrumbs, 1-click top catalogue switcher strip, category sub-tabs for pressure classes/standards, monospace numeric alignment in data tables, zebra striping, sticky `<thead>` + `sticky left-0` size column, click-to-zoom diagram lightbox with real `Escape` key handler, technical notes/tolerances cards, and `"Request Quote"` prefilled enquiry integration.
- **Improvements Recommended for Apollo:** Extract shared components (`DimensionsLayout.jsx`, `DimensionTable.jsx`, `DiagramLightbox.jsx`) instead of duplicating markup across 5 page files, ensure opaque row backgrounds behind sticky first columns, and ensure every table displays a `"No matching sizes"` empty state.

### B. What Must Be Replaced (Zero Copying Rule)
- **100% of Company Identity:** Replace all brand names, logos, ISO text, addresses, phone numbers, WhatsApp links, emails, and Apollo's existing theme colors, fonts, header, footer, and CTA components.
- **100% of Product Categories & Technical Data:** Do **not** assume Apollo has the same 5 categories (`Flanges`, `Forge Fitting`, `Buttweld Fitting`, `Fasteners`, `Pipes & Tubes`) or the same tables/standards. Derive `DIMENSIONS_CATEGORIES` and every table strictly from Apollo's client-provided PDFs and reference images.
- **100% of Visual Assets:** Extract diagrams directly from Apollo's own technical PDFs/images; strip out any third-party/reference branding from cropped diagrams and inspect at high resolution before saving.

### C. Canonical Data Schema Template for Apollo
Design Apollo's `src/data/dimensionsData.js` with uniform self-describing objects so a generic `<DimensionTable />` can render any standard:
```javascript
export const APOLLO_DIMENSIONS_CATEGORIES = [
  {
    id: 'category-slug',          // From Apollo PDF
    name: 'Display Name',         // From Apollo PDF
    slug: 'category-slug',
    path: '/dimensions/category-slug',
    standardSummary: 'ASME ...',  // Only if in Apollo PDF
    active: true
  }
];

// Single-header table example
export const APOLLO_TABLE_EXAMPLE = {
  id: 'unique-table-id',
  sourcePage: 4,                  // Traceability back to Apollo PDF page index
  title: 'Exact Table Title from Apollo PDF',
  standard: 'Exact Standard from Apollo PDF',
  unit: 'Millimeters (mm)',       // Exact unit stated in Apollo PDF
  searchableKeys: ['nps', 'od'],
  notes: ['Exact footnote 1 from PDF', 'Exact footnote 2 from PDF'],
  columns: [
    { key: 'nps', label: 'NPS', sticky: true },
    { key: 'od', label: 'Outside Dia (mm)' }
  ],
  rows: [
    // Exact transcribed rows, preserving '-' or text annotations verbatim
  ]
};
```
For 2-tier grouped tables (like forged fittings or pipe schedules), include a `headerGroups: [{ label: '3000 LBS', colSpan: 6, className: '...' }]` property so `<DimensionTable />` supports `rowSpan` / `colSpan` headers cleanly.

### D. Mandatory Rules for the Apollo Implementation
1. **Apollo's original PDF is the primary source of truth** for all technical dimensions.
2. **Never copy Rudhira's product dimensions or technical specifications** into Apollo.
3. **Never invent missing measurements or technical values** (preserve `-`, blank cells, or special strings verbatim; flag illegible values for human verification).
4. **Preserve original units, tolerances, symbols, and technical notations** (do not round or convert units unless the source explicitly shows both).
5. **Use Apollo's actual product categories and subcategories** in its navbar dropdown, breadcrumbs, routes, and switcher tabs.
6. **Match reference images to their correct product categories** and display diagrams directly beside the table(s) they explain.
7. **Maintain a clean, professional industrial website design** aligned seamlessly with Apollo's existing theme colors, typography, and layout spacing.
8. **Ensure desktop and mobile responsiveness** (`overflow-x-auto`, sticky `<thead>`, sticky first column with opaque background, no horizontal page overflow).
9. **Do not change unrelated Apollo website sections.**
10. **Reuse design patterns and functionality, not Rudhira's company-specific content.**

---

## 11. Step-by-Step Implementation Workflow (For Apollo Antigravity Project)

1. **Step 1 — Inspect Apollo's Existing Codebase:** Audit Apollo's `package.json`, `index.css` / theme tokens, `App.jsx` router pattern, `Navbar.jsx`, `Footer.jsx`, CTA component, and existing Enquiry/Modal handler. Confirm navbar height so `pt-[...]` on Dimensions pages matches exactly. Confirm whether Apollo wants PDF view/download buttons or on-page HTML tables only (do not build unused PDF modals if unwanted).
2. **Step 2 — Deeply Inspect All Apollo PDFs & Reference Images:** Check whether Apollo's PDFs contain selectable text streams or full-page raster images (`page.get_text()` vs `page.get_pixmap(dpi=250-300)`). Catalog every single page into a **Page-to-Category Extraction Map** (`PDF File | Page # | Printed Page # | Category | Subcategory / Standard | Table Title | Diagram Needed? | Units & Notes`).
3. **Step 3 — Extract & Verify Technical Data + Crop Diagrams:**
   - Transcribe every table into `src/data/dimensionsData.js` preserving original column names, symbols, row order, and units. Cross-check min/max rows, `'-'` entries, and tricky digits against 300 DPI crops.
   - Crop engineering drawings cleanly using PyMuPDF/Pillow, removing any third-party watermarks/logos if reference material came from an external supplier. Store in `src/assets/dimensions/diagrams/` using clear snake_case names.
4. **Step 4 — Build Shared UI Primitives (Apollo-Branded):** Create reusable components styled exclusively with Apollo's existing brand palette:
   - `DimensionsDropdown.jsx` (desktop hover dropdown with zero hover gap, invisible top bridge, opacity-only animation, 300–350ms leave delay).
   - `DimensionsLayout.jsx` (header clearance padding, hero banner, breadcrumbs, `"Request Quote"` CTA, category switcher tabs).
   - `DimensionTable.jsx` (supports 1-row and 2-row grouped headers, sticky `<thead>`, opaque sticky first column, monospace values, and empty-search state).
   - `DiagramCard.jsx` & `DiagramLightbox.jsx` (with `Escape` key + backdrop click to close).
5. **Step 5 — Build Apollo Category Pages & Wire Routing:** Create one page component per actual Apollo category, add `Dimensions` hover dropdown + mobile accordion to Apollo's `Navbar.jsx`, add routes + `parseUrl` + `navigateTo` + SEO `<title>`/`<meta>` updates to Apollo's `App.jsx`, and link `<Footer />` and quote actions.
6. **Step 6 — Verify Build, Routes & Visual Responsiveness:** Run `npm run build` and `npm run lint`; test every desktop hover transition, mobile drawer accordion, sub-tab switch, size search filter, diagram lightbox, quote button prefill, and horizontal table scroll at 1440px, 1024px, 768px, and 375px widths.

---

## 12. Important Precautions & Validation Checklist

### Engineering Precautions
- **Raster PDFs Need Visual Verification:** OCR frequently misreads fractions (`1 1/4` vs `11/4`), decimal points (`63.5` vs `6.5`), and superscripts/letters (`B`, `D`, `O`). Always cross-check extracted numbers directly against high-res cropped images.
- **Nav Hover Flickering Prevention:** Never apply `translateY` animation on the hover wrapper itself or leave an unbridged margin (`mt-2`) between the trigger link and the dropdown panel. Always use padding (`pt-2.5`) + an invisible top bridge + pure opacity entrance.
- **Sticky Column Contrast:** Never combine `sticky left-0` on `<td>` with semi-transparent `bg-gray-50/40` on `<tr>`; always use solid hex backgrounds on striped rows (`bg-white` and `bg-[#F9FAFC]`).
- **Keep Only Used Assets:** Do not bundle large unreferenced PNGs or unused PDFs inside `src/assets/` or `public/` if the corresponding feature (e.g., reference chart cards or PDF download modal) is excluded.

### Pre-Delivery Validation Checklist for Apollo
- [ ] Zero Rudhira branding, colors, copy, data rows, or assets copied into Apollo.
- [ ] Complete 1-to-1 mapping verified between every page of Apollo's PDF(s) and Apollo's live dimension tables.
- [ ] Every numerical value, unit (`mm`, `inch`, `kg`, `TPI`), symbol (`A`, `B`, `O`, `tf`, `PCD`), and tolerance note verified against Apollo's source PDF.
- [ ] All diagrams match their adjacent tables and contain zero third-party logos.
- [ ] Desktop hover on `Dimensions` opens smoothly with zero flicker or random closing when moving between navbar and menu links.
- [ ] Mobile menu opens `Dimensions` submenu via tap accordion without relying on hover.
- [ ] All `/dimensions/*` routes work on direct URL load, browser back/forward navigation, and category switcher clicks.
- [ ] Live search filter works accurately per table and shows an empty-state message (with accurate dynamic `colSpan`) when 0 rows match.
- [ ] Tables scroll horizontally inside their containers on 375px mobile viewports with zero whole-page horizontal overflow.
- [ ] Shared CTA, footer, floating contact buttons, and prefilled quote modal work identically across every Dimension page.
- [ ] `npm run build` completes with zero errors.
