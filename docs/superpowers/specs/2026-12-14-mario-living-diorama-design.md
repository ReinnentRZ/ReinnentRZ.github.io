# Design Spec: Mario Living Diorama Portfolio (`PLAYER 1: REINNENT`)

**Date:** 2026-12-14  
**Target File:** `index.html`  
**Inspiration:** `https://kizupi.com/?ref=onepagelove` (Referensi 3 — Living Diorama + Interactive Buddy)

---

## 1. Intent & Why

The current portfolio (`index.html`) establishes a strong 8-bit Mario identity ("PLAYER 1: REINNENT") using `Press Start 2P`, arcade cards, and a HUD score bar, but its backgrounds (`#start` and `#world-2` using solid `#5C94FC` sky with a single static CSS cloud) feel empty and static, and it lacks dedicated sections for the owner's **Tech Stack (Power-Ups)** and **Experience (Quests)**.

This upgrade keeps the 8-bit Mario theme and `Press Start 2P` typography intact while bringing in Kizupi's warmth, living procedural pixel-art worlds, a descending **Sunset → Underground → Glowing Cavern → Campfire** progression, and playful micro-interactions.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Replace flat/empty section backgrounds with **animated procedural pixel-art `<canvas>` backdrops** that descend naturally from **Golden Sunset** (`#start`) into **Underground Brick** (`#world-1` / `#power-ups`), **Glowing Crystal/Mushroom Cavern** (`#world-2`), and **Cozy Campfire** (`#player-2`).
- Add two new portfolio sections:
  - **Power-Ups (Tech Stack):** Showcasing `Linux`, `Git`, `Kubernetes`, `Docker`, `C`, `C++`, `Python`, `PHP`, and `Java`.
  - **Quests (Experience):** Structured quest cards for work/lab/organization/freelance experience (using clean editable templates where real entries aren't yet supplied).
- Add **living, interactive 8-bit elements**: an animated pixel companion ("buddy") positioned cleanly beside the `AVATAR_01` card (without overlapping `LVL 99` or card text) with mood states and a speech bubble on click, plus interactive `?` blocks that pop coins and increment `#hud-score`.
- Preserve **100% of existing typography** (`Press Start 2P` font family and all existing `data-design-text-token` sizes/weights) and **100% of existing functional logic** (Education cards, GitHub API inventory fetch + `DEFAULT_REPOS` fallback in `#world-2`, contact links in `#player-2`, mobile HUD menu).

### Non-Goals
- Changing the portfolio's core Mario theme or `Press Start 2P` font.
- Adding a build step, bundler, or external image/sprite-sheet assets (everything stays self-contained in `index.html`).
- Building a full playable platformer game with physics/collision.

### Anti-Goals
- **Unreadable text over busy backgrounds:** Background animations and horizon elements must never collide with or reduce contrast behind cards, headings, or body text.
- **Overlapping UI elements:** The interactive buddy and `?` blocks must sit cleanly outside text/card boundaries on both desktop and mobile.
- **CPU/battery drain:** Off-screen canvases must pause when scrolled out of view, and `prefers-reduced-motion: reduce` must render a calm static frame.

---

## 3. Constraints

- **Single-file architecture:** All HTML, Tailwind config, CSS, and vanilla JS remain inside `index.html` (using the existing Tailwind CSS CDN).
- **Typography lock:** Keep `Press Start 2P` (`font-display`, `font-headline`, `font-title`, `font-body`, `font-label`) and all existing font-size/line-height tokens unchanged.
- **HUD Navigation:** Update the sticky HUD nav links (desktop & mobile) so visitors can jump cleanly to `START`, `WORLD 1` (Education & Quests), `POWER-UPS` (Tech Stack), `WORLD 2` (Inventory), and `PLAYER 2` (Contact).
- **Accessibility:**
  - Respect `prefers-reduced-motion: reduce` (render crisp static pixel scenes, disable continuous bobbing/particles/blinking).
  - Decorative canvases use `aria-hidden="true"` and `pointer-events-none`.
  - Interactive buddy and `?` blocks are keyboard-accessible (`<button>` with `aria-label` and visible focus rings).
- **Performance:** Crisp pixel scaling (`image-rendering: pixelated`), pause `requestAnimationFrame` loops for off-screen sections via `IntersectionObserver`, and observe layout resizes via `ResizeObserver`.

---

## 4. Approaches Considered

1. **Referensi 1 — Warm Overworld (Pagi → Bata → Senja → Malam):** Warm pastel Mario palette, but lacks interactive buddy/block charm and starts in morning sky.
2. **Referensi 2 — Classic NES Stages (Overworld → Underground → Sky → Castle):** Strict NES primary colors, harsher arcade contrast.
3. **Referensi 3 — Living Diorama + Interactive Buddy (Selected & Refined):** Descending **Sunset → Underground → Glowing Cavern → Campfire** progression with Kizupi-style living sprites, interactive `?` blocks wired to `#hud-score`, preserved `Press Start 2P` typography, and dedicated **Power-Ups** & **Quests** sections.

---

## 5. Design Details

### 5.1 Descending World Progression & Sections
Each section has its own background `<canvas>` layer (`position: absolute; inset: 0; z-index: 0; pointer-events: none`) behind a `relative z-10` content container:

1. **`#start` (Hero — Golden Sunset Overworld / Langit Sore):**
   - Bio copy updated to focus strictly on **Software Engineering & Machine Learning** (removing IoT hardware): `"I embrace a generalist approach to learning. I build web interfaces and train machine learning models."`
   - Warm sunset sky gradient (`#E76F51` / `#F4A261` → `#FFE5B4`), setting pixel sun near the horizon, drifting sunset clouds, flying pixel birds, swaying horizon grass, gentle falling pixel leaves, dark-green/warm horizon hills with 2.5D mouse parallax, and a decorative green warp pipe at the bottom-right hinting at the descent underground.
   - Right column (`AVATAR_01` card): keeps the existing avatar card and places the **interactive pixel buddy** cleanly beside the card (`-left-14` or below/outside the border on desktop, tucked cleanly below on mobile) so it never overlaps `LVL 99`, with idle bob/blink and a `Press Start 2P` speech bubble on click.
2. **`#world-1` (Education & Quests — Surface Overworld Brick / Permukaan):**
   - Retains the `#43B047` overworld grass strip and warm `#CE7700` surface brick pattern from `index.html`, enhanced with subtle drifting coin-gold/cream pixel sparkles and **interactive `?` mystery blocks** that bounce, pop `+100` coins, and increment `#hud-score`.
   - Contains **Education** (`STAGE 1-1` Universitas Pembangunan Nasional “Veteran” Yogyakarta / `S1 Informatika`, `STAGE 1-0` SMA N 4 Yogyakarta / `Mathematics & Natural Sciences`) and **Active Quests (Experience)** rendered from a structured `EXPERIENCE_DATA` array (making future updates single-place edits), pre-populated with:
     - **RUVY** (Contract, 9 mos, Yogyakarta · On-site): *GCS Operator* (Aug 2026–Present, ArduPilot & UAV) and *Assistant GCS Operator* (Apr–Aug 2026, monitoring real-time flight parameters and telemetry data).
     - **Kelompok Studi Linux UPN "Veteran" Yogyakarta** (1 yr 9 mos): *Deputy Director of Research Development* (Jul 2026–Present, R&D) and *Research And Development Engineer* (Apr 2025–Jul 2026, Python & Steganography).
     - **HIMATIF UPN "Veteran" Yogyakarta** (Contract, May 2025–Mar 2026): *Human Resource Development Staff* (Communication & Team Collaboration).
3. **`#power-ups` (Tech Stack — Underground Entry Chamber):**
   - Transitions underground (`#1D223D`) after the surface brick section with an animated `<canvas>` featuring side warp pipes emitting rising pixel bubbles and floating power-up/star particles.
   - Displays the user's 9 technologies grouped into two clear Mario Power-Up categories:
     - **Systems & Infra (Fire Flower / Pipe Tools):** `Linux`, `Git`, `Docker`, `Kubernetes`
     - **Languages (Super Mushroom / Star):** `C`, `C++`, `Python`, `PHP`, `Java`
4. **`#world-2` (Inventory / Projects — Glowing Crystal & Mushroom Cavern):**
   - Deep atmospheric cavern gradient (`#181C32` → `#252042`) with pulsing pixel crystals, falling cave water droplets, decorative warp pipes with subtle parallax, and slow-drifting luminescent spores/fireflies.
   - `#inventory-grid` uses a **horizontal scrollable track** (`overflow-x-auto snap-x`) with `◀` / `▶` arcade navigation buttons so newly fetched GitHub repos scroll side-by-side instead of stacking vertically. Keeps the existing GitHub API + `DEFAULT_REPOS` logic untouched.
5. **`#player-2` (Contact — Cozy Campfire):**
   - Deep night/cavern exit (`#111524`) with twinkling pixel stars, occasional shooting star, and a **warm animated pixel campfire** (flickering flame pixels + rising warm sparks) keeping the existing gold/green/white contact buttons prominent (`mailto:reinnent@gmail.com`, `https://www.linkedin.com/in/reinnent-rasika-zahrain-bb10b5310`, `https://github.com/ReinnentRZ`).

### 5.2 Procedural Canvas & Keepout Behavior
- Draw onto low-resolution logical pixel cells (`4px`–`6px`) with `imageSmoothingEnabled = false` for crisp 8-bit edges.
- Keep tall horizon hills, pipes, crystals, and campfire positioned along the bottom/side margins so foreground text and cards remain clean and legible.

---

## 6. What's Left to the Builder

- Exact pixel matrices (16×16 / 12×12) for the buddy sprite, `?` block, glowing mushrooms/crystals, and campfire frames.
- Exact copy for the buddy's cycling speech bubbles and placeholder quest titles/descriptions (clearly marked for easy editing by the owner).
- Exact animation speeds, particle counts, and responsive positioning for mobile screens.
