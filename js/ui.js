import {
  BUDDY_LINES,
  CARD_ICONS,
  DEFAULT_REPOS,
  EXPERIENCE_DATA,
  FALLBACK_COMMITS,
  GITHUB_EVENTS_URL,
  GITHUB_REPOS_URL,
  GITHUB_STATS_URL,
  GISCUS_CONFIG
} from './data.js';

let score = 0;

export function addScore(points) {
  score += points;
  const scoreEl = document.getElementById('hud-score');
  if (scoreEl) {
    scoreEl.textContent = 'SCORE: ' + String(score).padStart(6, '0');
  }
}

export function initHudAndMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const pressStart = document.getElementById('press-start-btn');
  if (pressStart) {
    pressStart.addEventListener('click', () => addScore(100));
  }

  document.addEventListener('click', (event) => {
    if (event.target && event.target.closest('.coin-action')) {
      addScore(200);
    }
  });
}

export function initBuddy() {
  const buddyBtn = document.getElementById('buddy-btn');
  const buddyBubble = document.getElementById('buddy-bubble');
  let buddyIdx = 0;

  if (buddyBtn && buddyBubble) {
    buddyBtn.addEventListener('click', () => {
      buddyIdx = (buddyIdx + 1) % BUDDY_LINES.length;
      buddyBubble.textContent = BUDDY_LINES[buddyIdx];
      addScore(50);
    });
  }
}

export function initMysteryBlocks() {
  document.querySelectorAll('[data-qblock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.remove('animate-q-bounce');
      void btn.offsetWidth;
      btn.classList.add('animate-q-bounce');
      addScore(100);

      const pop = document.createElement('span');
      pop.setAttribute('aria-hidden', 'true');
      pop.className = 'animate-coin-pop absolute -top-6 left-1/2 -translate-x-1/2 font-label text-label-sm text-coin-gold [text-shadow:2px_2px_0px_#000000] pointer-events-none whitespace-nowrap';
      pop.textContent = btn.getAttribute('data-fact') || '+100';
      btn.parentElement.appendChild(pop);
      setTimeout(() => pop.remove(), 700);
    });
  });
}

export function renderQuests() {
  const container = document.getElementById('quests-grid');
  if (!container) return;
  container.innerHTML = '';

  EXPERIENCE_DATA.forEach((item) => {
    const article = document.createElement('article');
    article.className = `${item.cardBg} border-4 border-pure-black shadow-[6px_6px_0px_0px_#000000] p-gutter-lg flex flex-col gap-gutter-md`;

    const topRow = document.createElement('div');
    topRow.className = 'flex flex-wrap items-center justify-between gap-gutter-sm';

    const qBadge = document.createElement('span');
    qBadge.setAttribute('data-design-text-token', 'label-sm');
    qBadge.className = `font-label text-label-sm ${item.badgeBg} border-2 border-pure-black px-gutter-sm py-gutter-xs`;
    qBadge.textContent = item.questId;

    const sBadge = document.createElement('span');
    sBadge.setAttribute('data-design-text-token', 'label-sm');
    sBadge.className = `font-label text-label-sm ${item.statusBg} text-pure-black border-2 border-pure-black px-gutter-sm py-gutter-xs`;
    sBadge.textContent = item.status;

    topRow.append(qBadge, sBadge);
    article.appendChild(topRow);

    const orgWrap = document.createElement('div');
    const orgTitle = document.createElement('h3');
    orgTitle.setAttribute('data-design-text-token', 'title-md');
    orgTitle.className = 'font-title text-title-md text-pure-black';
    orgTitle.textContent = item.org;
    orgWrap.appendChild(orgTitle);

    if (item.meta) {
      const metaEl = document.createElement('p');
      metaEl.setAttribute('data-design-text-token', 'label-sm');
      metaEl.className = 'font-label text-label-sm text-pure-black/75 mt-gutter-xs';
      metaEl.textContent = item.meta;
      orgWrap.appendChild(metaEl);
    }
    article.appendChild(orgWrap);

    const rolesWrap = document.createElement('div');
    rolesWrap.className = 'border-l-4 border-pure-black pl-gutter-md flex flex-col gap-gutter-md';

    item.roles.forEach((role) => {
      const roleDiv = document.createElement('div');
      const rTitle = document.createElement('p');
      rTitle.setAttribute('data-design-text-token', 'body-md');
      rTitle.className = 'font-title text-body-md text-pure-black';
      rTitle.textContent = role.title;

      const rPeriod = document.createElement('p');
      rPeriod.setAttribute('data-design-text-token', 'label-sm');
      rPeriod.className = 'font-label text-label-sm text-pure-black/75 mt-gutter-xs';
      rPeriod.textContent = role.period;

      roleDiv.append(rTitle, rPeriod);

      if (role.summary) {
        const rSum = document.createElement('p');
        rSum.setAttribute('data-design-text-token', 'body-md');
        rSum.className = 'font-body text-body-md text-pure-black mt-gutter-xs text-pretty';
        rSum.textContent = role.summary;
        roleDiv.appendChild(rSum);
      }
      rolesWrap.appendChild(roleDiv);
    });

    article.appendChild(rolesWrap);
    container.appendChild(article);
  });
}

export function initInventoryScroll(reducedMotion) {
  const invGrid = document.getElementById('inventory-grid');
  const invPrev = document.getElementById('inv-prev');
  const invNext = document.getElementById('inv-next');
  if (invGrid && invPrev && invNext) {
    const behavior = reducedMotion ? 'auto' : 'smooth';
    invPrev.addEventListener('click', () => invGrid.scrollBy({ left: -380, behavior }));
    invNext.addEventListener('click', () => invGrid.scrollBy({ left: 380, behavior }));
  }
}

function formatRepoTitle(name) {
  if (!name) return 'Untitled Quest';
  return String(name)
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => (word.length <= 3 && word === word.toUpperCase() ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');
}

function getSafeRepoUrl(url) {
  if (typeof url !== 'string') return 'https://github.com/ReinnentRZ';
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : 'https://github.com/ReinnentRZ';
  } catch {
    return 'https://github.com/ReinnentRZ';
  }
}

function buildTechTags(repo) {
  const tags = [];
  const seen = Object.create(null);
  const pushTag = (rawLabel) => {
    const label = String(rawLabel || '').trim();
    if (!label) return;
    const key = label.toLowerCase();
    if (key === 'portfolio' || seen[key]) return;
    seen[key] = true;
    tags.push(label);
  };

  if (repo.language) pushTag(repo.language);
  if (Array.isArray(repo.topics)) {
    repo.topics.forEach((topic) => {
      if (String(topic).toLowerCase() !== 'portfolio') {
        pushTag(String(topic).replace(/[-_]+/g, ' ').trim());
      }
    });
  }
  return tags;
}

function createProjectCard(repo, index) {
  const isEven = index % 2 === 0;
  const cardBg = isEven ? 'bg-pure-white' : 'bg-light-yellow';
  const itemBadgeBg = isEven ? 'bg-coin-gold' : 'bg-overworld-green';
  const actionBtnBg = isEven ? 'bg-coin-gold' : 'bg-overworld-green';
  const itemNumber = String(index + 1).padStart(2, '0');
  const iconName = CARD_ICONS[index % CARD_ICONS.length];

  const article = document.createElement('article');
  article.setAttribute('data-component-id', 'card-elevated');
  article.setAttribute('data-component-type', 'card');
  article.setAttribute('data-component-variant', 'elevated');
  article.className = `w-[85vw] sm:w-[360px] md:w-[400px] shrink-0 snap-start ${cardBg} border-4 border-pure-black rounded-none shadow-[6px_6px_0px_0px_#000000] p-gutter-lg flex flex-col gap-gutter-md`;

  const header = document.createElement('header');
  header.className = 'flex flex-col gap-gutter-sm';

  const topRow = document.createElement('div');
  topRow.className = 'flex items-center justify-between gap-gutter-sm';

  const itemBadge = document.createElement('span');
  itemBadge.setAttribute('data-design-text-token', 'label-sm');
  itemBadge.className = `font-label text-label-sm ${itemBadgeBg} text-pure-black border-2 border-pure-black rounded-none px-gutter-sm py-gutter-xs`;
  itemBadge.textContent = `ITEM ${itemNumber}`;

  const iconEl = document.createElement('span');
  iconEl.className = 'material-symbols-outlined text-title-md text-pure-black';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.textContent = iconName;

  topRow.append(itemBadge, iconEl);

  const title = document.createElement('h3');
  title.setAttribute('data-design-text-token', 'title-md');
  title.className = 'font-title text-title-md text-pure-black';
  title.textContent = formatRepoTitle(repo.name);

  const desc = document.createElement('p');
  desc.setAttribute('data-design-text-token', 'body-md');
  desc.className = 'font-body text-body-md text-pure-black text-pretty';
  desc.textContent = (repo.description && String(repo.description).trim()) || 'A featured power-up project crafted in the ReinnentRZ lab.';

  header.append(topRow, title, desc);
  article.appendChild(header);

  const tags = buildTechTags(repo);
  if (tags.length > 0) {
    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'flex flex-wrap gap-gutter-sm pt-gutter-xs';
    tags.forEach((tag, tagIndex) => {
      const tagBg = (index + tagIndex) % 2 === 0 ? 'bg-overworld-green' : 'bg-coin-gold';
      const badge = document.createElement('span');
      badge.setAttribute('data-design-text-token', 'label-sm');
      badge.className = `font-label text-label-sm ${tagBg} text-pure-black border-2 border-pure-black rounded-none px-gutter-sm py-gutter-xs`;
      badge.textContent = tag;
      tagsWrap.appendChild(badge);
    });
    article.appendChild(tagsWrap);
  }

  const footer = document.createElement('footer');
  footer.className = 'mt-auto pt-gutter-md border-t-4 border-pure-black flex items-center justify-end';

  const link = document.createElement('a');
  link.href = getSafeRepoUrl(repo.html_url);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('data-component-id', 'button-with-icon');
  link.setAttribute('data-component-type', 'button');
  link.setAttribute('data-component-variant', 'with-icon');
  link.className = `coin-action inline-flex items-center justify-center gap-gutter-sm ${actionBtnBg} text-pure-black border-4 border-pure-black rounded-none px-gutter-md py-gutter-sm shadow-[4px_4px_0px_0px_#000000] transition-transform duration-arcade-press ease-arcade-press hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000000]`;

  const linkIcon = document.createElement('span');
  linkIcon.className = 'material-symbols-outlined text-label-lg';
  linkIcon.setAttribute('aria-hidden', 'true');
  linkIcon.textContent = 'code';

  const linkText = document.createElement('span');
  linkText.setAttribute('data-design-text-token', 'label-sm');
  linkText.className = 'font-label text-label-sm';
  linkText.textContent = 'VIEW REPO';

  link.append(linkIcon, linkText);
  footer.appendChild(link);
  article.appendChild(footer);

  return article;
}

function renderInventory(repos) {
  const grid = document.getElementById('inventory-grid');
  if (!grid) return;

  const items = Array.isArray(repos) && repos.length > 0 ? repos : DEFAULT_REPOS;
  const fragment = document.createDocumentFragment();
  items.forEach((repo, index) => fragment.appendChild(createProjectCard(repo, index)));

  grid.innerHTML = '';
  grid.appendChild(fragment);
}

function showInventoryLoading() {
  const grid = document.getElementById('inventory-grid');
  if (!grid || document.getElementById('inventory-loading')) return;

  grid.innerHTML = '';
  const box = document.createElement('div');
  box.id = 'inventory-loading';
  box.className = 'w-full shrink-0 bg-pure-black border-4 border-pure-white outline outline-4 outline-pure-black rounded-none shadow-[6px_6px_0px_0px_#000000] p-gutter-xl flex items-center justify-center text-center';

  const msg = document.createElement('p');
  msg.setAttribute('data-design-text-token', 'title-md');
  msg.className = 'font-title text-label-lg md:text-title-md text-coin-gold animate-retro-blink';
  msg.textContent = 'LOADING INVENTORY...';

  box.appendChild(msg);
  grid.appendChild(box);
}

function updateDebugBadge(message, state) {
  const badge = document.getElementById('inventory-debug-badge');
  if (!badge) return;

  let toneClasses = 'bg-pure-black text-coin-gold border-2 border-pure-white outline outline-2 outline-pure-black';
  if (state === 'api') {
    toneClasses = 'bg-overworld-green text-pure-black border-2 border-pure-black';
  } else if (state === 'fallback') {
    toneClasses = 'bg-mario-red text-pure-white border-2 border-pure-black';
  }

  badge.className = `inline-block font-label text-label-sm ${toneClasses} rounded-none shadow-[4px_4px_0px_0px_#000000] px-gutter-sm py-gutter-xs`;
  badge.textContent = message;
}

export function loadGitHubInventory() {
  showInventoryLoading();
  updateDebugBadge('DEBUG: Fetching repos from GitHub API...', 'loading');

  fetch(GITHUB_REPOS_URL, {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}${response.statusText ? ' ' + response.statusText : ''}`);
      }
      return response.json();
    })
    .then((repos) => {
      if (!Array.isArray(repos)) {
        throw new Error('Unexpected GitHub API payload (expected array)');
      }

      renderRepoStats(repos);

      const portfolioRepos = repos.filter(
        (repo) =>
          repo &&
          Array.isArray(repo.topics) &&
          repo.topics.some((topic) => String(topic).toLowerCase() === 'portfolio')
      );

      if (portfolioRepos.length > 0) {
        updateDebugBadge(`DEBUG: Loaded ${portfolioRepos.length} repos from API`, 'api');
        renderInventory(portfolioRepos);
      } else {
        updateDebugBadge(`DEBUG: Fallback active - Reason: 0 of ${repos.length} repos have topic "portfolio"`, 'fallback');
        renderInventory(DEFAULT_REPOS);
      }
    })
    .catch((error) => {
      const reason = error && error.message ? error.message : String(error || 'Unknown error');
      updateDebugBadge(`DEBUG: Fallback active - Reason: ${reason}`, 'fallback');
      renderRepoStats(DEFAULT_REPOS);
      renderInventory(DEFAULT_REPOS);
    });
}

function renderRepoStats(repos) {
  const reposEl = document.getElementById('stat-repos');
  const starsEl = document.getElementById('stat-stars');
  const barsEl = document.getElementById('lang-bars');
  if (!reposEl || !starsEl || !barsEl || !Array.isArray(repos)) return;

  reposEl.textContent = String(repos.length);
  starsEl.textContent = String(repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0));

  const counts = Object.create(null);
  repos.forEach((r) => {
    if (r && r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const total = sorted.reduce((acc, entry) => acc + entry[1], 0) || 1;
  const barColors = ['#FBD000', '#43B047', '#5C94FC', '#E52521'];

  barsEl.innerHTML = '';
  sorted.forEach(([lang, count], idx) => {
    const pct = Math.round((count / total) * 100);
    const row = document.createElement('div');
    row.className = 'flex flex-col gap-gutter-xs';

    const labelRow = document.createElement('div');
    labelRow.className = 'flex justify-between font-label text-label-sm text-pure-black';
    const langSpan = document.createElement('span');
    langSpan.textContent = lang;
    const pctSpan = document.createElement('span');
    pctSpan.textContent = `${pct}%`;
    labelRow.append(langSpan, pctSpan);

    const track = document.createElement('div');
    track.className = 'w-full h-4 bg-[#111524] border-2 border-pure-black';
    const fill = document.createElement('div');
    fill.className = 'h-full';
    fill.style.width = `${pct}%`;
    fill.style.backgroundColor = barColors[idx % barColors.length];
    track.appendChild(fill);

    row.append(labelRow, track);
    barsEl.appendChild(row);
  });
}

export function initContributionHeatmap() {
  const grid = document.getElementById('heatmap-grid');
  const hint = document.getElementById('heatmap-hint');
  if (!grid) return;

  const colors = ['#1E2440', '#2B7A30', '#43B047', '#7CE078', '#FBD000'];

  function renderWeeks(weeks, total, isSample) {
    grid.innerHTML = '';
    weeks.forEach((week, wIdx) => {
      const days = Array.isArray(week.contributionDays) ? week.contributionDays : [];
      days.forEach((day, dIdx) => {
        const rawCount = Number(day && day.contributionCount);
        const count = Number.isFinite(rawCount) && rawCount >= 0 ? Math.floor(rawCount) : 0;
        const rawLvl = Number(day && day.level);
        const lvl = Number.isInteger(rawLvl) && rawLvl >= 0 && rawLvl <= 4
          ? rawLvl
          : (count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'w-3 h-3 border border-black/60 cursor-pointer focus:outline-none focus:ring-1 focus:ring-coin-gold';
        cell.style.backgroundColor = colors[lvl];
        const rawDate = day && typeof day.date === 'string' ? day.date.slice(0, 32) : '';
        const dateLabel = rawDate || `Week ${wIdx + 1}, Day ${dIdx + 1}`;
        cell.title = `${dateLabel}: ${count} contributions`;
        cell.setAttribute('aria-label', `${dateLabel}: ${count} contributions`);
        cell.addEventListener('click', () => {
          addScore(10);
          if (hint) hint.textContent = `${dateLabel}: ${count} COMMITS (+10 SCORE!)`;
        });
        grid.appendChild(cell);
      });
    });
    if (hint && typeof total === 'number') {
      hint.textContent = `${total} CONTRIBUTIONS${isSample ? ' (SAMPLE)' : ' (1 YEAR)'} · CLICK A TILE`;
    }
  }

  fetch(GITHUB_STATS_URL)
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then((data) => {
      if (data && Array.isArray(data.weeks) && data.weeks.length > 0) {
        renderWeeks(data.weeks, data.totalContributions, Boolean(data.isSample));
      } else {
        throw new Error('Empty stats');
      }
    })
    .catch(() => {
      const fallbackWeeks = Array.from({ length: 52 }, (_, w) => ({
        contributionDays: Array.from({ length: 7 }, (_, d) => {
          const seed = (w * 7 + d * 13 + (w % 5)) % 11;
          return { contributionCount: seed < 4 ? 0 : seed - 3, date: `Week ${w + 1} Day ${d + 1}` };
        })
      }));
      renderWeeks(fallbackWeeks, 482, true);
    });
}

export function loadRecentCommits() {
  const feed = document.getElementById('commit-feed');
  const status = document.getElementById('events-status');
  if (!feed) return;

  function renderFeed(items, label) {
    if (status) status.textContent = label;
    feed.innerHTML = '';
    items.slice(0, 3).forEach((it) => {
      const row = document.createElement('div');
      row.className = 'bg-light-yellow border-2 border-pure-black p-gutter-sm flex flex-col gap-1';

      const top = document.createElement('div');
      top.className = 'flex justify-between gap-2 font-label text-label-sm';
      const repoSpan = document.createElement('span');
      repoSpan.className = 'text-mario-red';
      repoSpan.textContent = it.repo;
      const dateSpan = document.createElement('span');
      dateSpan.className = 'text-pure-black/70';
      dateSpan.textContent = it.date;
      top.append(repoSpan, dateSpan);

      const msgEl = document.createElement('p');
      msgEl.className = 'font-body text-label-sm text-pure-black mt-1 text-pretty';
      msgEl.textContent = it.msg;

      row.append(top, msgEl);
      feed.appendChild(row);
    });
  }

  const CACHE_KEY = 'rei_gh_events_v1';
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (
      cached &&
      typeof cached.ts === 'number' &&
      Date.now() - cached.ts < 15 * 60 * 1000 &&
      Array.isArray(cached.items) &&
      cached.items.length > 0
    ) {
      const safeCached = cached.items
        .filter((it) => it && typeof it.repo === 'string' && typeof it.msg === 'string')
        .map((it) => ({
          repo: it.repo.slice(0, 100),
          msg: it.msg.slice(0, 200),
          date: typeof it.date === 'string' ? it.date.slice(0, 20) : ''
        }));
      if (safeCached.length > 0) {
        renderFeed(safeCached, 'LIVE API (CACHED)');
        return;
      }
    }
  } catch {
    // Ignore storage read errors
  }

  fetch(GITHUB_EVENTS_URL, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then((events) => {
      const pushes = [];
      if (Array.isArray(events)) {
        events.forEach((ev) => {
          if (ev.type === 'PushEvent' && ev.payload && Array.isArray(ev.payload.commits)) {
            ev.payload.commits.forEach((c) => {
              pushes.push({
                repo: ev.repo ? ev.repo.name : 'ReinnentRZ',
                msg: String(c.message || '').split('\n')[0],
                date: ev.created_at ? ev.created_at.slice(0, 10) : ''
              });
            });
          }
        });
      }
      if (pushes.length > 0) {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), items: pushes }));
        } catch {
          // Ignore quota errors
        }
        renderFeed(pushes, 'LIVE API');
      } else {
        renderFeed(FALLBACK_COMMITS, 'SAMPLE FALLBACK');
      }
    })
    .catch(() => renderFeed(FALLBACK_COMMITS, 'SAMPLE FALLBACK'));
}

export function initGuestbook() {
  const container = document.getElementById('giscus-container');
  if (container && GISCUS_CONFIG.repoId && GISCUS_CONFIG.categoryId) {
    container.innerHTML = '';
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.setAttribute('data-repo', GISCUS_CONFIG.repo);
    script.setAttribute('data-repo-id', GISCUS_CONFIG.repoId);
    script.setAttribute('data-category', GISCUS_CONFIG.category);
    script.setAttribute('data-category-id', GISCUS_CONFIG.categoryId);
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-theme', 'dark');
    script.setAttribute('crossorigin', 'anonymous');
    script.async = true;
    container.appendChild(script);
    return;
  }

  const gInput = document.getElementById('guest-input');
  const gBtn = document.getElementById('guest-submit');
  const gList = document.getElementById('guest-list');
  if (gBtn && gInput && gList) {
    gBtn.addEventListener('click', () => {
      const val = gInput.value.trim().slice(0, 280);
      if (!val) return;
      const item = document.createElement('div');
      item.className = 'bg-[#111524] border-2 border-coin-gold p-gutter-sm';
      const author = document.createElement('div');
      author.className = 'font-label text-label-sm text-coin-gold';
      author.textContent = '@you · local preview';
      const body = document.createElement('p');
      body.className = 'font-body text-label-sm mt-1 text-pure-white';
      body.textContent = val;
      item.append(author, body);
      gList.prepend(item);
      while (gList.children.length > 20) {
        gList.removeChild(gList.lastElementChild);
      }
      gInput.value = '';
      addScore(50);
    });
  }
}
