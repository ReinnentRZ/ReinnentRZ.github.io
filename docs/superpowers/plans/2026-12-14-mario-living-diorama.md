# Mario Living Diorama Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade `index.html` with animated procedural pixel-art `<canvas>` worlds (Golden Sunset → Surface Overworld → Underground Power-Ups → Glowing Cavern → Cozy Campfire), an interactive pixel buddy, interactive `?` blocks, `Power-Ups` (9 tech stack items), `Active Quests` (3 LinkedIn experiences), and horizontal-scrolling `World 2: Inventory` while preserving `Press Start 2P` and the existing GitHub API inventory logic.

**Architecture:** All changes live in the self-contained `index.html` using the existing Tailwind CSS CDN, Google Fonts (`Press Start 2P`, `Material Symbols Outlined`), and vanilla JavaScript. Each section renders a low-resolution logical-pixel `<canvas>` (`CELL = 6`, `image-rendering: pixelated`) managed by a shared `setupCanvas` helper with `ResizeObserver`, `IntersectionObserver` viewport pausing, and `prefers-reduced-motion` support.

**Tech Stack:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript, HTML5 Canvas 2D, SVG pixel sprites, GitHub REST API (`ReinnentRZ/repos`).

**Spec:** `docs/superpowers/specs/2026-12-14-mario-living-diorama-design.md`

---

## Global Constraints

- Single-file architecture: all HTML, Tailwind config, CSS, and vanilla JS remain inside `index.html` with no build step.
- Typography lock: keep `Press Start 2P` (`font-display`, `font-headline`, `font-title`, `font-body`, `font-label`) and all existing `data-design-text-token` sizes/line-heights unchanged.
- Bio & copy constraint: strictly Software Engineering & Machine Learning focus; remove all IoT hardware mentions.
- Education preservation: `STAGE 1-1` (`Universitas Pembangunan Nasional “Veteran” Yogyakarta` / `S1 Informatika`) and `STAGE 1-0` (`SMA N 4 Yogyakarta` / `Mathematics & Natural Sciences`).
- Inventory logic preservation: keep `GITHUB_REPOS_URL` (`https://api.github.com/users/ReinnentRZ/repos?sort=updated&per_page=100`), topic `"portfolio"` filter, `DEFAULT_REPOS` fallback, and `#inventory-debug-badge` behavior intact.
- Contact links: `mailto:reinnent@gmail.com`, `https://www.linkedin.com/in/reinnent-rasika-zahrain-bb10b5310`, `https://github.com/ReinnentRZ`.
- Accessibility & performance: `aria-hidden="true"` + `pointer-events-none` on decorative canvases; keyboard-accessible `<button>` controls with focus rings; `IntersectionObserver` pausing off-screen canvases; `prefers-reduced-motion: reduce` disables continuous animation loops and cursor sparkles.

## Review Focus

1. **Avatar card overlap on desktop/mobile:** Interactive pixel buddy must sit beside the `AVATAR_01` card without overlapping `LVL 99` or `HP 100%` (verified in Task 1).
2. **Horizontal overflow on mobile/desktop:** Adding `<canvas>` layers, `?` blocks, `Active Quests`, and horizontal `#inventory-grid` must not cause `document.documentElement.scrollWidth > window.innerWidth` (verified in Task 3 & Task 4).
3. **GitHub API failure / empty `"portfolio"` topic fallback:** `#inventory-grid` must gracefully render `DEFAULT_REPOS` in the horizontal scroll track if the API returns 0 matching repos or errors (verified in Task 3).
4. **Reduced motion (`prefers-reduced-motion: reduce`):** Canvases must still draw a crisp static frame on load/resize without running `requestAnimationFrame` loops or spawning cursor sparkles (verified in Task 1 & Task 4).
5. **Canvas zero-size or resize glitch:** Resizing the viewport must cleanly recompute logical pixel dimensions (`Math.max(1, Math.floor(rect.width / CELL))`) without blurring or blanking out (verified in Task 1).

---

### Task 1: HUD Navigation, Sunset Hero (`#start`), Pixel Buddy & Shared Canvas Engine

**Files:**
- Modify: `index.html:111-212` (HUD nav + `#start` hero markup)
- Modify: `index.html:74-108` (pixel canvas, buddy, coin-pop, and scrollbar CSS)
- Modify: `index.html:356-397` (canvas engine + buddy + cursor micro-sparkle JS)

**Interfaces:**
- Produces: `setupCanvas(id, drawFrame)`, `drawCloud(ctx, x, y, color)`, `drawHill(ctx, cx, baseY, r, color, highlight)`, `drawPipe(ctx, x, groundY, height)`, `addScore(points)`, `reducedMotion`, `mouseNX`, `mouseNY`.

- [ ] **Step 1: Add pixel canvas, buddy bob, coin-pop, q-bounce, and retro scrollbar CSS to `index.html` `<style>` block**
  Add `.pixel-bg { image-rendering: pixelated; image-rendering: crisp-edges; }`, `@keyframes buddy-bob`, `@keyframes coin-pop`, `@keyframes q-bounce`, `.pixel-scrollbar` styling, and `@media (prefers-reduced-motion: reduce)` rules.

- [ ] **Step 2: Update sticky HUD navigation links (desktop & mobile)**
  Update links in `<header>` (`#mobile-menu` and desktop nav) to: `START` (`#start`), `WORLD 1` (`#world-1`), `POWER-UPS` (`#power-ups`), `WORLD 2` (`#world-2`), `PLAYER 2` (`#player-2`), preserving `#hud-score` and `#mobile-menu-btn` behavior.

- [ ] **Step 3: Update `#start` Hero markup, bio, and interactive pixel buddy**
  - Add `<canvas id="canvas-sunset" class="pixel-bg absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true"></canvas>` inside `#start`.
  - Wrap foreground grid in `relative z-10`.
  - Update bio text to: `"I embrace a generalist approach to learning. I build web interfaces and train machine learning models."`
  - Place the interactive pixel buddy (`#buddy-btn` + `#buddy-bubble`) cleanly beside the `AVATAR_01` card (`flex-col sm:flex-row` layout) so it never overlaps `LVL 99` or `HP 100%`.

- [ ] **Step 4: Implement shared canvas engine, mouse parallax, cursor micro-sparkle, and `#canvas-sunset` renderer**
  - Implement `setupCanvas(id, drawFrame)` using `CELL = 6`, `ResizeObserver`, `IntersectionObserver`, and `reducedMotion` guard.
  - Implement `#canvas-sunset` with Golden Sunset bands, setting sun, flying pixel birds, drifting clouds with mouse parallax, horizon hills, bottom-right warp pipe, swaying grass tufts, and falling leaves.
  - Wire `#buddy-btn` click to cycle greetings and call `addScore(50)`.

- [ ] **Step 5: Verify Task 1 in browser**
  Serve `d:\portofolio-rei` locally and verify in browser:
  - `#start` renders Golden Sunset canvas, `Press Start 2P` font, and updated SWE/ML bio (zero IoT mentions).
  - `#buddy-btn` sits beside `AVATAR_01` with zero overlap on `LVL 99`; clicking updates `#buddy-bubble` and increments `#hud-score` to `000050`.
  - Zero console errors; resize and `prefers-reduced-motion` render a clean static frame.

- [ ] **Step 6: Commit Task 1**
  ```bash
  git add index.html
  git commit -m "feat: add sunset canvas backdrop, pixel buddy, and updated HUD nav"
  ```

---

### Task 2: Surface Overworld (`#world-1`), Interactive `?` Blocks & `EXPERIENCE_DATA` Quests

**Files:**
- Modify: `index.html:213-283` (`#world-1` markup)
- Modify: `index.html` script section (add `EXPERIENCE_DATA`, `renderQuests()`, `?` block handlers, and `#canvas-surface`)

**Interfaces:**
- Consumes: `setupCanvas`, `addScore`, `reducedMotion` from Task 1.
- Produces: `EXPERIENCE_DATA` array and `renderQuests()` function.

- [ ] **Step 1: Update `#world-1` markup with `<canvas id="canvas-surface">` and interactive `?` blocks**
  - Keep `#43B047` overworld grass strip and `#CE7700` `.brick-pattern` surface background.
  - Add `<canvas id="canvas-surface" class="pixel-bg absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true"></canvas>`.
  - Update section heading to `WORLD 1: EDUCATION & QUESTS` and add two keyboard-accessible `?` mystery `<button data-qblock>` elements.
  - Preserve exact Education cards: `STAGE 1-1` (`Universitas Pembangunan Nasional “Veteran” Yogyakarta` / `S1 Informatika`) and `STAGE 1-0` (`SMA N 4 Yogyakarta` / `Mathematics & Natural Sciences`).

- [ ] **Step 2: Add `ACTIVE QUESTS (EXPERIENCE)` container and `EXPERIENCE_DATA` renderer**
  - Add `<div id="quests-grid" class="grid grid-cols-1 gap-6"></div>` under `ACTIVE QUESTS (EXPERIENCE)`.
  - Define `EXPERIENCE_DATA` containing the 3 LinkedIn experiences (`RUVY`, `Kelompok Studi Linux UPN "Veteran" Yogyakarta`, `HIMATIF UPN "Veteran" Yogyakarta`) with roles, dates, locations, and skills, and render them via `renderQuests()`.

- [ ] **Step 3: Implement `#canvas-surface` sparkles and `?` block click animation**
  - Render warm gold/cream pixel sparkles on `#canvas-surface`.
  - Wire `[data-qblock]` clicks to trigger `.animate-q-bounce`, pop a `+100` / fact label (`.animate-coin-pop` with SWE/ML copy, no IoT), and call `addScore(100)`.

- [ ] **Step 4: Verify Task 2 in browser**
  - Confirm `STAGE 1-1` shows `S1 Informatika` and `STAGE 1-0` shows `SMA N 4 Yogyakarta` / `Mathematics & Natural Sciences`.
  - Confirm all 3 `EXPERIENCE_DATA` quests render cleanly with zero horizontal overflow.
  - Click `?` block and confirm `#hud-score` increments by `100` and coin-pop animates.

- [ ] **Step 5: Commit Task 2**
  ```bash
  git add index.html
  git commit -m "feat: add surface sparkles, interactive ? blocks, and experience quests"
  ```

---

### Task 3: Underground Power-Ups (`#power-ups`) & Horizontal Glowing Cavern Inventory (`#world-2`)

**Files:**
- Modify: `index.html:284-311` (insert `#power-ups` before `#world-2`, update `#world-2` markup)
- Modify: `index.html` script section (add `#canvas-powerups`, `#canvas-cavern`, horizontal scroll buttons, update `createProjectCard` card width classes)

**Interfaces:**
- Consumes: `setupCanvas`, `drawPipe`, `addScore`, `mouseNX`, `reducedMotion` from Task 1.
- Preserves: `GITHUB_REPOS_URL`, `DEFAULT_REPOS`, `loadGitHubInventory()`, `renderInventory(repos)`, `updateDebugBadge(message, state)`.

- [ ] **Step 1: Add `#power-ups` section with `<canvas id="canvas-powerups">` and 9 tech stack badges**
  - Insert `<section id="power-ups">` between `#world-1` and `#world-2` with `bg-[#1D223D]` and `<canvas id="canvas-powerups">`.
  - Render two groups:
    - `FIRE FLOWER · INFRA & TOOLS`: `Linux`, `Git`, `Docker`, `Kubernetes`
    - `SUPER STAR · LANGUAGES`: `C`, `C++`, `Python`, `PHP`, `Java`
  - Implement `#canvas-powerups` with side warp pipes and rising pixel energy/star particles.

- [ ] **Step 2: Update `#world-2` with `<canvas id="canvas-cavern">` and horizontal `#inventory-grid`**
  - Add `<canvas id="canvas-cavern">` inside `#world-2` rendering pulsing crystals, falling cave water droplets, warp pipe with mouse parallax, and drifting spores.
  - Add `◀` (`#inv-prev`) and `▶` (`#inv-next`) arcade buttons beside the `#world-2` header.
  - Change `#inventory-grid` to `pixel-scrollbar flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-6 pb-4 items-stretch`.
  - Update `createProjectCard` root class from `h-full ...` to `w-[85vw] sm:w-[360px] md:w-[400px] shrink-0 snap-start ...` while keeping `loadGitHubInventory()` and `DEFAULT_REPOS` fallback untouched.
  - Wire `#inv-prev` and `#inv-next` to `scrollBy({ left: ±380, behavior: reducedMotion ? 'auto' : 'smooth' })`.

- [ ] **Step 3: Verify Task 3 in browser**
  - Confirm `#power-ups` shows all 9 technologies and animated `#canvas-powerups`.
  - Confirm `#world-2` fetches GitHub repos (`DEBUG: Loaded ... repos from API`) and renders cards horizontally; test `#inv-next` / `#inv-prev` scrolling.
  - Also test fallback path (e.g., offline/empty filter) to confirm `DEFAULT_REPOS` renders horizontally in `#inventory-grid`.

- [ ] **Step 4: Commit Task 3**
  ```bash
  git add index.html
  git commit -m "feat: add underground power-ups and horizontal glowing cavern inventory"
  ```

---

### Task 4: Cozy Campfire Night (`#player-2`) & Final Verification

**Files:**
- Modify: `index.html:312-355` (`#player-2` markup + contact links)
- Modify: `index.html` script section (add `#canvas-night` renderer)

**Interfaces:**
- Consumes: `setupCanvas`, `reducedMotion` from Task 1.

- [ ] **Step 1: Update `#player-2` markup and contact links**
  - Add `<canvas id="canvas-night" class="pixel-bg absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true"></canvas>` inside `#player-2` (`bg-[#111524]`).
  - Wrap foreground content in `relative z-10`.
  - Update contact links to:
    - `mailto:reinnent@gmail.com`
    - `https://www.linkedin.com/in/reinnent-rasika-zahrain-bb10b5310`
    - `https://github.com/ReinnentRZ`
  - Ensure zero IoT mentions in copy.

- [ ] **Step 2: Implement `#canvas-night` campfire, stars, and shooting star**
  - Draw deep night sky (`#111524`), twinkling stars, occasional shooting star, warm campfire ground glow reflection, flickering pixel campfire, and rising embers.

- [ ] **Step 3: Full-page verification (Desktop + Mobile + Reduced Motion)**
  - Run local server and inspect in browser at `1280x720` and `375x812`:
    - Zero console errors, zero 404s.
    - `document.documentElement.scrollWidth <= window.innerWidth` (no horizontal page overflow).
    - All 5 sections (`#start`, `#world-1`, `#power-ups`, `#world-2`, `#player-2`) animate smoothly and pause when off-screen or under `prefers-reduced-motion: reduce`.
    - HUD nav links, mobile menu, buddy click, `?` blocks, `#inv-prev`/`#inv-next`, and GitHub inventory all work end-to-end.

- [ ] **Step 4: Commit Task 4**
  ```bash
  git add index.html
  git commit -m "feat: add cozy campfire night backdrop and updated contact links"
  ```
