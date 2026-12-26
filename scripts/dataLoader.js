/**
 * 数据层：从 window.APP_DATA（由 data/data.js 提供）构建索引。
 * 不再使用 fetch，因此 index.html 双击（file:// 协议）也能运行。
 */
(function () {
  'use strict';
  window.YS = window.YS || {};
  const YS = window.YS;

  function normalizeStructure(str) {
    return String(str).replace(/-/g, '').toUpperCase();
  }

  /**
   * 构建运行时数据索引。
   * @returns { groupMap, substanceList, substanceById, substanceByStructure,
   *            reactions, reactionTypes, levels }
   */
  function buildData() {
    const D = window.APP_DATA;

    const groupMap = Object.fromEntries(D.functionalGroups.map((g) => [g.id, g]));
    const substanceList = D.substances;
    const substanceById = Object.fromEntries(substanceList.map((s) => [s.id, s]));

    const substanceByStructure = {};
    for (const s of substanceList) {
      substanceByStructure[normalizeStructure(s.structure)] = s;
    }

    return {
      groupMap,
      substanceList,
      substanceById,
      substanceByStructure,
      reactions: D.reactions,
      reactionTypes: D.reactionTypes,
      levels: D.levels,
    };
  }

  YS.normalizeStructure = normalizeStructure;
  YS.buildData = buildData;
})();
