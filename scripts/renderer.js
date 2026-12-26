/**
 * 渲染层：所有 DOM 输出集中在这里。
 * 只读数据与状态，通过回调把用户操作交还给 main.js。
 */
(function () {
  'use strict';
  window.YS = window.YS || {};
  const YS = window.YS;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /**
   * 渲染一个分子卡。
   * 结构式整体展示，官能团以「标签按钮」形式列在下方，可点击选择。
   */
  function renderMoleculeCard(mol, data, state, onSelectGroup) {
    const sub = data.substanceById[mol.substanceId];
    const card = el('div', 'mol-card');
    card.dataset.instanceId = mol.instanceId;
    if (sub.isVirtual) card.classList.add('virtual');
    if (mol.consumed) card.classList.add('consumed');

    card.appendChild(el('div', 'mol-name', sub.name));
    card.appendChild(el('div', 'mol-structure', sub.structure));
    card.appendChild(el('div', 'mol-cat', sub.category));

    const fgWrap = el('div', 'fg-wrap');
    sub.functionalGroups.forEach((gid, idx) => {
      const g = data.groupMap[gid];
      if (!g) return;
      const btn = el('button', 'fg', `${g.name} ${g.symbol}`);
      btn.type = 'button';
      const isSel = state.selected.some(
        (s) => s.instanceId === mol.instanceId && s.groupId === gid && s.index === idx
      );
      if (isSel) btn.classList.add('selected');
      btn.addEventListener('click', () => onSelectGroup(mol.instanceId, gid, idx));
      fgWrap.appendChild(btn);
    });
    card.appendChild(fgWrap);
    return card;
  }

  function renderTargetCard(targetId, data) {
    const sub = data.substanceById[targetId];
    const card = el('div', 'mol-card target');
    card.appendChild(el('div', 'mol-name', sub.name));
    card.appendChild(el('div', 'mol-structure', sub.structure));
    card.appendChild(el('div', 'mol-cat', '目标产物'));
    return card;
  }

  function renderRoute(route, data, container) {
    container.innerHTML = '';
    if (route.length === 0) {
      container.appendChild(el('div', 'route-empty', '尚未进行任何反应'));
      return;
    }
    route.forEach((r) => {
      const step = el('div', 'route-step');
      const gNames = r.groups.map((g) => data.groupMap[g]?.name || g).join(' + ');
      step.appendChild(el('div', 'route-line', `第 ${r.step} 步：${gNames} → ${r.type}`));
      if (r.conditionNote) {
        step.appendChild(el('div', 'route-cond', `条件：${r.conditionNote}`));
      }
      container.appendChild(step);
    });
  }

  YS.el = el;
  YS.renderMoleculeCard = renderMoleculeCard;
  YS.renderTargetCard = renderTargetCard;
  YS.renderRoute = renderRoute;
})();
