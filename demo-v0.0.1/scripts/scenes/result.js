function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 通关浮层内容 */
export function resultHTML({ levelName, steps, minSteps, route, hasNext, getSubstance }) {
  const best = steps <= minSteps ? '已到达最少步数' : `最少 ${minSteps} 步可完成`;
  const routeItems = route
    .map((step) => {
      const product = getSubstance(step.productId);
      return `<li>${escapeHTML(step.groupPair.join(' + '))} → ${escapeHTML(step.type)}，得到${escapeHTML(product.name)}</li>`;
    })
    .join('');

  return `
    <div class="overlay">
      <section class="dialog" role="dialog" aria-modal="true" aria-label="通关">
        <h2>通关：${escapeHTML(levelName)}</h2>
        <p class="dialog-sub">${best}。题板上的产物与目标产物已同时高亮。</p>
        <dl class="dialog-stats">
          <div class="stat"><dt>本关步数</dt><dd>${steps}</dd></div>
          <div class="stat"><dt>参考最少步数</dt><dd>${minSteps}</dd></div>
        </dl>
        <div class="dialog-route">
          <h3>本局路线</h3>
          <ol>${routeItems}</ol>
        </div>
        <div class="dialog-actions">
          ${hasNext ? '<button class="btn btn--primary" type="button" data-action="next">下一关</button>' : ''}
          <button class="btn" type="button" data-action="replay">重玩本关</button>
          <button class="btn" type="button" data-action="menu">返回关卡列表</button>
        </div>
      </section>
    </div>`;
}
