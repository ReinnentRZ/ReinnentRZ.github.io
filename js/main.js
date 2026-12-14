import { initWorlds } from './canvas-worlds.js';
import {
  initBuddy,
  initHudAndMenu,
  initInventoryScroll,
  initMysteryBlocks,
  loadGitHubInventory,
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
