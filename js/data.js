export const GITHUB_REPOS_URL = 'https://api.github.com/users/ReinnentRZ/repos?sort=updated&per_page=100';
export const GITHUB_EVENTS_URL = 'https://api.github.com/users/ReinnentRZ/events/public?per_page=15';
export const GITHUB_STATS_URL = 'data/github-stats.json';

// Fill repoId & categoryId from https://giscus.app after enabling Discussions on your repo
export const GISCUS_CONFIG = {
  repo: 'ReinnentRZ/portofolio-rei',
  repoId: '',
  category: 'General',
  categoryId: ''
};

export const FALLBACK_COMMITS = [
  { repo: 'ReinnentRZ/portofolio-rei', msg: 'refactor: modularize index.html with separation of concerns', date: 'Recent' },
  { repo: 'ReinnentRZ/adaptive-trading-system', msg: 'feat: tune HMM regime detection parameters', date: 'Recent' },
  { repo: 'ReinnentRZ/automated-message', msg: 'fix: handle QRIS payment timeout state', date: 'Recent' }
];

export const CARD_ICONS = [
  'smart_toy',
  'monitoring',
  'terminal',
  'memory',
  'deployed_code',
  'sports_esports'
];

export const BUDDY_LINES = [
  'HI! CLICK ME!',
  'SUNSET TO CAVE!',
  'TRY ? BLOCKS!',
  'CHECK POWER-UPS!'
];

export const DEFAULT_REPOS = [
  {
    name: 'automated-message',
    description: 'An AI-assisted WhatsApp reseller automation bot utilizing a state machine to parse orders and manage QRIS payments.',
    language: 'Go',
    topics: ['gemini-api', 'sql', 'portfolio'],
    html_url: 'https://github.com/ReinnentRZ/automated-message'
  },
  {
    name: 'adaptive-trading-system',
    description: 'A quantitative trading system with multi-pair scanning and Hidden Markov Model regime detection.',
    language: 'Python',
    topics: ['docker', 'portfolio'],
    html_url: 'https://github.com/ReinnentRZ/adaptive-trading-system'
  }
];

export const EXPERIENCE_DATA = [
  {
    questId: 'QUEST 01 · CONTRACT · 9 MOS',
    status: 'PRESENT',
    statusBg: 'bg-overworld-green',
    badgeBg: 'bg-mario-red text-pure-white',
    cardBg: 'bg-pure-white',
    org: 'RUVY',
    meta: 'Yogyakarta, Indonesia · On-site',
    roles: [
      {
        title: 'GCS Operator',
        period: 'Aug 2026 - Present · 5 mos',
        summary: 'ArduPilot and Unmanned Aerial Vehicle (UAV)'
      },
      {
        title: 'Assistant GCS Operator',
        period: 'Apr 2026 - Aug 2026 · 5 mos',
        summary: 'Assisted the Main GCS Operator in monitoring real-time flight parameters and telemetry data.'
      }
    ]
  },
  {
    questId: 'QUEST 02 · 1 YR 9 MOS',
    status: 'PRESENT',
    statusBg: 'bg-overworld-green',
    badgeBg: 'bg-coin-gold text-pure-black',
    cardBg: 'bg-light-yellow',
    org: 'Kelompok Studi Linux UPN "Veteran" Yogyakarta',
    meta: '',
    roles: [
      {
        title: 'Deputy Director of Research Development',
        period: 'Jul 2026 - Present · 6 mos',
        summary: 'Research & Development (R&D)'
      },
      {
        title: 'Research And Development Engineer',
        period: 'Apr 2025 - Jul 2026 · 1 yr 4 mos · Kota Yogyakarta · On-site',
        summary: 'Python, Steganography'
      }
    ]
  },
  {
    questId: 'QUEST 03 · CONTRACT · 11 MOS',
    status: 'CLEAR',
    statusBg: 'bg-pure-white',
    badgeBg: 'bg-mario-sky text-pure-black',
    cardBg: 'bg-pure-white',
    org: 'HIMATIF UPN "Veteran" Yogyakarta',
    meta: 'May 2025 - Mar 2026 · Kota Yogyakarta',
    roles: [
      {
        title: 'Human Resource Development Staff',
        period: 'May 2025 - Mar 2026 · 11 mos',
        summary: 'Communication, Team Collaboration'
      }
    ]
  }
];
