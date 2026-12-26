import {
  clearSelection,
  commitRule,
  getSubstance,
  markCleared,
  selectGroup,
  state,
  undo,
} from '../state.js';
import { groupPairText, judge } from '../engine.js';
import { substanceCardHTML, targetCardHTML } from '../ui/molecule.js';
import { reactionPanelHTML } from '../ui/panel.js';
import { routeListHTML } from '../ui/route.js';
import { showHint } from '../ui/toast.js';

function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 题板场景：选官能团 → 选反应类型 → 产物上题板 */
export function mountGame(root, { onMenu, onHelp, onWin }) {
  const { data, level, levelEntry } = state;
  const groupLabels = data.groupLabels;
  const levelName = level.name ?? levelEntry.name;
  const minSteps = level.minSteps ?? levelEntry.minSteps;
  const target = getSubstance(level.target);

  root.innerHTML = `
    <div class="game">
      <aside class="side">
        <button class="btn btn--ghost" type="button" data-action="menu">← 关卡列表</button>
        <div>
          <p class="side-title">LEVEL ${String(level.id).padStart(2, '0')}</p>
          <h1 class="level-name">${escapeHTML(levelName)}</h1>
        </div>
        <div>
          <p class="field-label">目标产物</p>
          <div class="target-card" id="target-card">
            ${targetCardHTML(target, groupLabels)}
          </div>
        </div>
        <dl class="meta-list">
          <div class="meta-item"><dt>已走步数</dt><dd id="steps">0</dd></div>
          <div class="meta-item"><dt>最少步数</dt><dd>${minSteps}</dd></div>
        </dl>
        <p class="side-note">点选两个官能团 → 判断反应类型。<br />选错只提示，不扣步数，可随时撤销。</p>
        <div class="side-actions">
          <button class="btn" type="button" data-action="help">玩法说明</button>
        </div>
      </aside>

      <section class="board-col">
        <div class="board-head">
          <h3>题板</h3>
          <div class="board-head__right">
            <span class="board-tip" id="sel-tip">已选 0 / 2</span>
            <button class="btn btn--small" type="button" data-action="undo">撤销上一步</button>
          </div>
        </div>
        <div class="board" id="board"></div>
        <div class="panel-slot" id="panel-slot"></div>
      </section>

      <aside class="side side--route">
        <div class="side-head">
          <h3 class="side-title">路线记录</h3>
          <span class="board-tip" id="route-count">0 步</span>
        </div>
        <div id="route"></div>
      </aside>
    </div>
    <div class="toast" id="toast" role="status"></div>`;

  const boardEl = root.querySelector('#board');
  const panelSlot = root.querySelector('#panel-slot');
  const routeEl = root.querySelector('#route');
  const stepsEl = root.querySelector('#steps');
  const routeCountEl = root.querySelector('#route-count');
  const selTipEl = root.querySelector('#sel-tip');
  const toastEl = root.querySelector('#toast');

  function renderPanel() {
    if (state.selection.length !== 2) {
      panelSlot.innerHTML = '';
      return;
    }
    const pairText = groupPairText(state.selection.map((item) => item.group));
    const pairDetail = state.selection
      .map((item) => {
        const substance = getSubstance(item.substanceId);
        return `${groupLabels[item.group] ?? item.group}·${substance.name}`;
      })
      .join(' + ');

    panelSlot.innerHTML = reactionPanelHTML({
      types: data.reactionTypes,
      pairText,
      pairDetail,
    });
  }

  function render(hitUid = null) {
    boardEl.innerHTML = state.cards
      .map((card) =>
        substanceCardHTML({
          card,
          substance: getSubstance(card.substanceId),
          selectedIndexes: state.selection
            .filter((item) => item.cardUid === card.uid)
            .map((item) => item.groupIndex),
          groupLabels,
          hit: card.uid === hitUid,
        }),
      )
      .join('');

    if (!state.cards.length) {
      boardEl.innerHTML = '<p class="board-empty">题板空了……撤销上一步重新试试。</p>';
    }

    stepsEl.textContent = String(state.route.length);
    routeCountEl.textContent = `${state.route.length} 步`;
    selTipEl.textContent = `已选 ${state.selection.length} / 2`;
    routeEl.innerHTML = routeListHTML(state.route, getSubstance, groupLabels);
    renderPanel();
  }

  function handleType(type) {
    const result = judge({
      selected: state.selection,
      reactionType: type,
      reactions: data.reactions,
    });

    if (result.status === 'ok') {
      const { product, card } = commitRule(result.rule);
      const reachedTarget = product.id === level.target;
      render(reachedTarget ? card.uid : null);
      showHint(toastEl, `成立：生成${product.name}　教材条件：${result.rule.conditionNote}`, 'success');
      if (reachedTarget) {
        const targetCard = root.querySelector('#target-card .molecule-card');
        targetCard?.classList.add('is-hit');
        markCleared(level.id);
        onWin({ steps: state.route.length, minSteps, levelName });
      }
      return;
    }

    if (result.status === 'wrongType') {
      clearSelection();
      render();
      showHint(toastEl, `这一步不是${type}反应，再想想`, 'warn');
      return;
    }

    clearSelection();
    render();
    showHint(toastEl, '这两个官能团之间不发生反应', 'warn');
  }

  boardEl.addEventListener('click', (event) => {
    const anchor = event.target.closest('[data-group-index]');
    if (!anchor) return;
    const cardEl = anchor.closest('[data-uid]');
    if (!cardEl) return;

    const { reason } = selectGroup(cardEl.dataset.uid, Number(anchor.dataset.groupIndex));
    render();

    if (reason === 'needMore') {
      showHint(toastEl, '再选一个官能团', 'info');
    }
  });

  boardEl.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const anchor = event.target.closest('[data-group-index]');
    if (!anchor) return;
    event.preventDefault();
    anchor.click();
  });

  panelSlot.addEventListener('click', (event) => {
    const typeButton = event.target.closest('[data-type]');
    if (typeButton) {
      handleType(typeButton.dataset.type);
      return;
    }
    if (event.target.closest('[data-action="cancel-selection"]')) {
      clearSelection();
      render();
    }
  });

  if (root.__gameActions) root.removeEventListener('click', root.__gameActions);
  const onAction = (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'menu') {
      onMenu();
    } else if (action === 'help') {
      onHelp();
    } else if (action === 'undo') {
      if (undo()) {
        render();
        showHint(toastEl, '已撤销上一步', 'info');
      } else {
        showHint(toastEl, '已经回到出发状态，没有可撤销的步骤', 'info');
      }
    }
  };
  root.__gameActions = onAction;
  root.addEventListener('click', onAction);

  render();
}
