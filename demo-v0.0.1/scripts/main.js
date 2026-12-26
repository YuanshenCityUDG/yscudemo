import { loadLevel } from './dataLoader.js';
import { getSubstance, setData, startLevel, state } from './state.js';
import { initBGM } from './audio.js';
import { runBoot } from './scenes/boot.js';
import { mountMenu } from './scenes/menu.js';
import { mountGame } from './scenes/game.js';
import { resultHTML } from './scenes/result.js';
import { helpHTML } from './scenes/help.js';

const app = document.getElementById('app');
const overlayRoot = document.getElementById('overlay-root');

initBGM();

function closeOverlay() {
  overlayRoot.innerHTML = '';
}

function showHelp() {
  overlayRoot.innerHTML = helpHTML();
  overlayRoot.querySelector('[data-action="close-help"]')?.addEventListener('click', closeOverlay);
}

overlayRoot.addEventListener('click', (event) => {
  if (event.target === overlayRoot) closeOverlay();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeOverlay();
});

function goMenu() {
  closeOverlay();
  if (app.__gameActions) {
    app.removeEventListener('click', app.__gameActions);
    app.__gameActions = null;
  }
  mountMenu(app, {
    data: state.data,
    cleared: state.cleared,
    onSelectLevel: openLevel,
    onHelp: showHelp,
  });
}

async function openLevel(levelId) {
  const entry = state.data.levels.find((item) => item.id === levelId);
  if (!entry) return;

  app.innerHTML = '<section class="boot"><p class="boot-text">正在加载关卡…</p></section>';
  const level = await loadLevel(entry.file);
  startLevel(entry, level);
  closeOverlay();

  mountGame(app, {
    onMenu: goMenu,
    onHelp: showHelp,
    onWin: showResult,
  });
}

function showResult({ steps, minSteps, levelName }) {
  const levels = state.data.levels;
  const index = levels.findIndex((item) => item.id === state.levelEntry?.id);
  const next = index >= 0 ? levels[index + 1] ?? null : null;

  overlayRoot.innerHTML = resultHTML({
    levelName,
    steps,
    minSteps,
    route: state.route,
    hasNext: Boolean(next),
    getSubstance,
  });

  overlayRoot.querySelector('[data-action="next"]')?.addEventListener('click', () => {
    if (next) openLevel(next.id);
  });
  overlayRoot.querySelector('[data-action="replay"]')?.addEventListener('click', () => {
    openLevel(state.levelEntry.id);
  });
  overlayRoot.querySelector('[data-action="menu"]')?.addEventListener('click', goMenu);
}

runBoot(app, {
  onReady: (data) => {
    setData(data);
    goMenu();
  },
});
