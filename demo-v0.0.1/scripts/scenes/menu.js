import { structureHTML } from '../ui/molecule.js';

function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 菜单场景：列出全部关卡卡片 */
export function mountMenu(root, { data, cleared, onSelectLevel, onHelp }) {
  const cards = data.levels
    .map((entry) => {
      const target = data.substances.get(entry.target);
      const clearedBadge = cleared.has(entry.id)
        ? '<span class="badge">已通关</span>'
        : '<span class="badge badge--muted">未通关</span>';
      return `
        <button class="level-card" type="button" data-level-id="${entry.id}">
          <div class="level-card__top">
            <span class="level-card__index">LEVEL ${String(entry.id).padStart(2, '0')}</span>
            <span class="level-card__name">${escapeHTML(entry.name)}</span>
          </div>
          <div class="level-card__target">
            <span class="level-card__goal">目标产物 · ${escapeHTML(target.name)}</span>
            <span class="mol-structure">${structureHTML(target, { groupLabels: data.groupLabels })}</span>
          </div>
          <div class="level-card__foot">
            <span>最少 ${entry.minSteps} 步</span>
            ${clearedBadge}
          </div>
        </button>`;
    })
    .join('');

  root.innerHTML = `
    <section class="menu">
      <header class="menu-head">
        <div>
          <h1 class="menu-title">有机合成闯关</h1>
          <p class="menu-sub">在结构式上点选两个官能团，判断它们能发生哪一类反应，一步步把起始分子拼成目标产物。</p>
          <p class="menu-meta">DEMO v0.0.1 · 高二选修有机化学 · 6 关</p>
        </div>
        <button class="btn" type="button" data-action="help">玩法说明</button>
      </header>
      <div class="level-grid">${cards}</div>
    </section>`;

  root.querySelector('[data-action="help"]')?.addEventListener('click', onHelp);
  root.querySelectorAll('[data-level-id]').forEach((card) => {
    card.addEventListener('click', () => onSelectLevel(Number(card.dataset.levelId)));
  });
}
