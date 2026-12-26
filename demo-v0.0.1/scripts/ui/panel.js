export function reactionPanelHTML({ types, pairText, pairDetail }) {
  const buttons = types
    .map((type) => `<button class="type-btn" type="button" data-type="${type}">${type}反应</button>`)
    .join('');

  return `
    <section class="reaction-panel" aria-label="反应类型">
      <div class="reaction-panel__head">
        <span class="reaction-panel__title">
          已选 <span class="reaction-panel__pair">${pairText}</span>
          ${pairDetail ? `<span class="reaction-panel__detail">${pairDetail}</span>` : ''}
        </span>
        <button class="btn btn--ghost" type="button" data-action="cancel-selection">取消选择</button>
      </div>
      <div class="type-grid">${buttons}</div>
    </section>`;
}
