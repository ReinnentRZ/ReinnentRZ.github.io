import { initWorlds } from './canvas-worlds.js';
import {
  initBuddy,
  initContributionHeatmap,
  initGuestbook,
  initHudAndMenu,
  initInventoryScroll,
  initMysteryBlocks,
  loadGitHubInventory,
  loadRecentCommits,
  renderQuests
} from './ui.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

initHudAndMenu();
initBuddy();
initMysteryBlocks();
renderQuests();
initWorlds(reducedMotion);
initInventoryScroll(reducedMotion);
loadGitHubInventory();
initContributionHeatmap();
loadRecentCommits();
initGuestbook();
