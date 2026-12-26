function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 结构简式排版：字母后的数字转下标 */
function formatFormula(text) {
  return escapeHTML(text).replace(/([A-Za-z)])(\d+)/g, (_, head, digits) => `${head}<sub>${digits}</sub>`);
}

/**
 * 把带 [..] 标记的结构式渲染成 HTML，方括号内的片段即可点的官能团。
 * 例：CH3CH2[OH] → CH₃CH₂<span data-group-index="0">OH</span>
 */
export function structureHTML(substance, { interactive = false, selectedIndexes = [], groupLabels = {} } = {}) {
  const raw = substance.structure || substance.formula;
  let groupIndex = 0;

  return raw
    .split(/\[([^\]]*)\]/)
    .map((part, i) => {
      if (i % 2 === 0) return formatFormula(part);
      const index = groupIndex;
      groupIndex += 1;
      const group = substance.functionalGroups[index] ?? '';
      const label = groupLabels[group] ? `点击选中${groupLabels[group]}` : '点击选中该官能团';
      const selected = selectedIndexes.includes(index) ? ' is-selected' : '';
      if (!interactive) {
        return `<span class="group-anchor group-anchor--static">${formatFormula(part)}</span>`;
      }
      return `<span class="group-anchor${selected}" data-group-index="${index}" role="button" tabindex="0" title="${escapeHTML(label)}">${formatFormula(part)}</span>`;
    })
    .join('');
}

export function substanceCardHTML({ card, substance, selectedIndexes = [], groupLabels = {}, hit = false }) {
  const classes = ['molecule-card'];
  if (substance.isVirtual) classes.push('is-virtual');
  if (hit) classes.push('is-hit');

  const foot = substance.isVirtual
    ? '虚拟位点 · 不消耗，可重复使用'
    : `官能团：${substance.functionalGroups
        .map((group) => groupLabels[group] ?? group)
        .join('、')}`;

  return `
    <article class="${classes.join(' ')}" data-uid="${card.uid}">
      <div class="mol-head">
        <span class="mol-name">${escapeHTML(substance.name)}</span>
        <span class="mol-tag">${escapeHTML(substance.category)}</span>
      </div>
      <div class="mol-structure">${structureHTML(substance, { interactive: true, selectedIndexes, groupLabels })}</div>
      <div class="mol-foot">${escapeHTML(foot)}</div>
    </article>`;
}

export function targetCardHTML(substance, groupLabels = {}) {
  return `
    <div class="molecule-card molecule-card--static">
      <div class="mol-head">
        <span class="mol-name">${escapeHTML(substance.name)}</span>
        <span class="mol-tag">${escapeHTML(substance.category)}</span>
      </div>
      <div class="mol-structure">${structureHTML(substance, { interactive: false, groupLabels })}</div>
      <div class="mol-foot">${escapeHTML(substance.formula)}</div>
    </div>`;
}
