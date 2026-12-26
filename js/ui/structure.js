"use strict";

/** 结构式渲染：分子式片段、可点击位点、苯环。 */
(function (ChemLab) {
  ChemLab.ui = ChemLab.ui || {};
  const { escapeHTML } = ChemLab.utils;

  function ringSVG() {
    return '<svg class="benzene-ring" viewBox="0 0 40 40" fill="none" aria-label="苯环"><polygon points="20,3 34.7,11.5 34.7,28.5 20,37 5.3,28.5 5.3,11.5" stroke="currentColor" stroke-width="1.7"/><circle cx="20" cy="20" r="10.5" stroke="currentColor" stroke-width="1.3"/></svg>';
  }

  function render(moleculeId, options = {}) {
    const { interactive = false, uid = null, selectedSiteIds = [] } = options;
    const molecule = ChemLab.chemistry.molecules[moleculeId];
    if (!molecule) return "";
    const content = molecule.parts.map(part => {
      if (part.ring) {
        if (interactive && part.site) {
          const site = ChemLab.chemistry.getSite(moleculeId, part.site);
          const selected = selectedSiteIds.includes(part.site);
          return `<button type="button" class="formula-site ring-site${selected ? " selected" : ""}" data-uid="${uid}" data-site="${escapeHTML(part.site)}" aria-pressed="${selected}" aria-label="${escapeHTML(molecule.name)}：${escapeHTML(site.label)}" title="${escapeHTML(site.label)}">${ringSVG()}</button>`;
        }
        return ringSVG();
      }
      const text = escapeHTML(part.text);
      if (!part.site) return `<span class="formula-token">${text}</span>`;
      const site = ChemLab.chemistry.getSite(moleculeId, part.site);
      const selected = selectedSiteIds.includes(part.site);
      if (!interactive) return `<span class="formula-site static" title="${escapeHTML(site.label)}">${text}</span>`;
      return `<button type="button" class="formula-site${selected ? " selected" : ""}" data-uid="${uid}" data-site="${escapeHTML(part.site)}" aria-pressed="${selected}" aria-label="${escapeHTML(molecule.name)}：${escapeHTML(site.label)}" title="${escapeHTML(site.label)}">${text}</button>`;
    }).join("");
    return `<div class="structure${molecule.compact ? " compact" : ""}">${content}</div>`;
  }

  ChemLab.ui.structure = { render, ringSVG };
})(window.ChemLab);
