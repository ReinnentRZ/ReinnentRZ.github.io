import {
  BUDDY_LINES,
  CARD_ICONS,
  DEFAULT_REPOS,
  EXPERIENCE_DATA,
  GITHUB_REPOS_URL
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
  return typeof url === 'string' && /^https?:\/\//i.test(url) ? url : 'https://github.com/ReinnentRZ';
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
      renderInventory(DEFAULT_REPOS);
    });
}
