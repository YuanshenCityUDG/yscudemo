"use strict";

/**
 * 化学规则引擎：反应位点匹配、规则查询与产物生成。
 * 分子数据见 js/data/molecules.js，反应数据见 js/data/reactions.js。
 * 只做纯逻辑，不接触 DOM。
 */
(function (ChemLab) {
  const REACTION_TYPES = ChemLab.data.reactionTypes;
  const SITE_INFO = ChemLab.data.siteInfo;
  const MOLECULES = ChemLab.data.molecules;
  const REACTIONS = ChemLab.data.reactions;

  function getSite(moleculeId, siteId) {
    const molecule = MOLECULES[moleculeId];
    if (!molecule) return null;
    const part = molecule.parts.find(item => item.site === siteId);
    if (!part) return null;
    const kind = part.kind || part.site;
    return { id: siteId, kind, ...SITE_INFO[kind] };
  }

  function getSelectionDetails(board, selection) {
    return selection.map(selected => {
      const item = board.find(entry => entry.uid === selected.uid);
      if (!item) return null;
      const site = getSite(item.moleculeId, selected.siteId);
      return site ? { item, site } : null;
    }).filter(Boolean);
  }

  function matchesEndpoint(detail, endpoint) {
    return detail.item.moleculeId === endpoint.molecule && detail.site.kind === endpoint.site;
  }

  function getMatchingRules(board, selection) {
    const details = getSelectionDetails(board, selection);
    if (details.length !== 2) return [];
    const [first, second] = details;
    const sameMolecule = first.item.uid === second.item.uid;

    return REACTIONS.filter(reaction => {
      if (reaction.scope === "intra") {
        if (!sameMolecule || first.item.moleculeId !== reaction.molecule) return false;
        const selectedKinds = [first.site.kind, second.site.kind];
        return reaction.sites.every(kind => selectedKinds.includes(kind)) && new Set(selectedKinds).size === reaction.sites.length;
      }
      if (sameMolecule) return false;
      return (matchesEndpoint(first, reaction.a) && matchesEndpoint(second, reaction.b)) ||
        (matchesEndpoint(first, reaction.b) && matchesEndpoint(second, reaction.a));
    });
  }

  function applyReaction(rule, details, board, bornStep) {
    const consumed = new Set(details.map(detail => detail.item.uid));
    const product = { uid: ChemLab.utils.nextUid(), moleculeId: rule.product, bornStep };
    return {
      board: [...board.filter(item => !consumed.has(item.uid)), product],
      product
    };
  }

  function moleculeName(moleculeId) {
    const molecule = MOLECULES[moleculeId];
    return molecule ? molecule.name : moleculeId;
  }

  ChemLab.chemistry = {
    reactionTypes: REACTION_TYPES,
    siteInfo: SITE_INFO,
    molecules: MOLECULES,
    reactions: REACTIONS,
    getSite,
    getSelectionDetails,
    getMatchingRules,
    applyReaction,
    moleculeName
  };
})(window.ChemLab);
