function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function routeListHTML(route, getSubstance, groupLabels = {}) {
  if (route.length === 0) {
    return `<p class="route-empty">还没有步骤。<br />在题板上点选两个官能团，再判断它们能发生哪一类反应。</p>`;
  }

  const items = route
    .map((step) => {
      const product = getSubstance(step.productId);
      const pair = step.groupPair
        .map((group) => `${group}${groupLabels[group] ? `（${groupLabels[group]}）` : ''}`)
        .join(' + ');
      return `
        <li class="route-item">
          <div class="route-item__top">
            <span class="route-step">STEP ${String(step.step).padStart(2, '0')}</span>
            <span class="route-type">${escapeHTML(step.type)}反应</span>
          </div>
          <div class="route-pair">${escapeHTML(pair)}</div>
          <div class="route-product">生成 ${escapeHTML(product.name)}</div>
          <div class="route-note">教材条件：${escapeHTML(step.conditionNote)}</div>
        </li>`;
    })
    .join('');

  return `<ol class="route-list">${items}</ol>`;
}
