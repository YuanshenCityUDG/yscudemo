/**
 * 入口：初始化数据、关卡选择、状态机与事件绑定。
 */
(function () {
  'use strict';
  const { el, renderMoleculeCard, renderTargetCard, renderRoute } = window.YS;
  const { evaluate, canReact } = window.YS;
  const { GameState } = window.YS;
  const { buildData } = window.YS;

  let data = null;
  let state = new GameState();
  let currentLevelIndex = 0;

  const app = document.getElementById('app');
  const feedbackEl = document.getElementById('feedback');
  const panelEl = document.getElementById('panel');

  function setFeedback(text, kind = 'info') {
    feedbackEl.textContent = text;
    feedbackEl.className = `feedback ${kind}`;
  }

  function renderBoard() {
    const boardEl = document.getElementById('board');
    boardEl.innerHTML = '';
    for (const mol of state.board) {
      boardEl.appendChild(renderMoleculeCard(mol, data, state, onSelectGroup));
    }
  }

  function renderTarget() {
    const targetEl = document.getElementById('target');
    targetEl.innerHTML = '';
    targetEl.appendChild(renderTargetCard(state.target, data));
  }

  function renderRoutePanel() {
    renderRoute(state.route, data, document.getElementById('route'));
    document.getElementById('steps').textContent = state.steps;
  }

  function renderLevelName() {
    document.getElementById('level-name').textContent =
      `第 ${state.level.id} 关 · ${state.level.name}`;
  }

  function renderAll() {
    renderBoard();
    renderTarget();
    renderRoutePanel();
    renderLevelName();
  }

  function onSelectGroup(instanceId, groupId, index) {
    if (state.cleared) return;
    if (panelEl.classList.contains('open')) return;

    const result = state.select(instanceId, groupId, index);
    if (result.message) setFeedback(result.message, 'info');
    else setFeedback('', 'info');

    if (result.ready) {
      const [a, b] = state.selected;
      if (canReact(a.groupId, b.groupId, data.reactions)) {
        openPanel();
      } else {
        // 这对官能团之间没有任何反应，直接提示，不弹面板
        state.clearSelection();
        setFeedback('这两个官能团之间不发生反应。', 'warn');
      }
    }
    renderBoard();
  }

  function openPanel() {
    panelEl.classList.add('open');
    const list = document.getElementById('type-list');
    list.innerHTML = '';
    data.reactionTypes.forEach((type) => {
      const btn = el('button', 'type-btn', type);
      btn.type = 'button';
      btn.addEventListener('click', () => chooseType(type));
      list.appendChild(btn);
    });
  }

  function closePanel() {
    panelEl.classList.remove('open');
    document.getElementById('type-list').innerHTML = '';
  }

  function chooseType(type) {
    const [a, b] = state.selected;
    const result = evaluate({
      a, b, chosenType: type,
      reactions: data.reactions,
      substanceById: data.substanceById,
      substanceByStructure: data.substanceByStructure,
    });

    if (result.ok) {
      state.applySuccess(result, data);
      setFeedback('反应成立。', 'ok');
      closePanel();
      renderAll();
      if (state.cleared) {
        setFeedback(`通关！共走了 ${state.steps} 步。`, 'ok');
      }
    } else {
      // 只提示不惩罚：不断链、不扣步，清空选中让玩家重试
      state.clearSelection();
      closePanel();
      setFeedback(result.message, 'warn');
      renderBoard();
    }
  }

  function loadLevel(index) {
    currentLevelIndex = index;
    const level = data.levels[index];
    if (!level) return;
    state.loadLevel(level);
    setFeedback('', 'info');
    renderAll();
  }

  function onUndo() {
    if (state.undo()) {
      setFeedback('已撤回上一步。', 'info');
      renderAll();
    } else {
      setFeedback('没有可撤回的步骤。', 'info');
    }
  }

  function onRestart() {
    state.loadLevel(data.levels[currentLevelIndex]);
    setFeedback('已重新开始本关。', 'info');
    renderAll();
  }

  function buildLevelNav() {
    const nav = document.getElementById('level-nav');
    nav.innerHTML = '';
    data.levels.forEach((level, i) => {
      const btn = el('button', 'level-btn', `第 ${level.id} 关`);
      btn.type = 'button';
      btn.addEventListener('click', () => loadLevel(i));
      nav.appendChild(btn);
    });
  }

  function init() {
    try {
      data = buildData();
    } catch (err) {
      app.innerHTML = '';
      app.appendChild(el('div', 'load-error', '数据加载失败：' + err.message));
      return;
    }
    document.getElementById('btn-undo').addEventListener('click', onUndo);
    document.getElementById('btn-restart').addEventListener('click', onRestart);
    buildLevelNav();
    loadLevel(0);
  }

  init();
})();
