"use strict";

/**
 * 化学模块：分子、反应位点、反应规则与位点匹配判定。
 * 只做数据与纯逻辑，不接触 DOM。
 */
(function (ChemLab) {
  const REACTION_TYPES = ["取代", "加成", "消去", "氧化", "还原", "酯化", "水解", "缩聚", "加聚"];

  const SITE_INFO = {
    "c=c": { label: "碳碳双键", short: "C=C" },
    "h-oh": { label: "水分子中的 H—OH 键", short: "H—OH" },
    "oh": { label: "羟基 —OH", short: "—OH" },
    "beta-ch": { label: "β-C—H 键", short: "β-C—H" },
    "c-br": { label: "碳溴键 C—Br", short: "C—Br" },
    "h-br": { label: "H—Br 键", short: "H—Br" },
    "o=o": { label: "O=O 键", short: "O=O" },
    "cho": { label: "醛基 —CHO", short: "—CHO" },
    "cooh": { label: "羧基 —COOH", short: "—COOH" },
    "h-h": { label: "H—H 键", short: "H—H" },
    "ester": { label: "酯基 —COO—", short: "—COO—" },
    "br-br": { label: "溴分子中的 Br—Br 键", short: "Br—Br" },
    "c≡c": { label: "碳碳三键", short: "C≡C" },
    "h-cl": { label: "H—Cl 键", short: "H—Cl" },
    "c-cl": { label: "碳氯键 C—Cl", short: "C—Cl" }
  };

  const MOLECULES = {
    ethylene: {
      name: "乙烯",
      parts: [{ text: "CH₂=CH₂", site: "c=c" }]
    },
    water: {
      name: "水",
      parts: [{ text: "H—OH", site: "h-oh" }]
    },
    ethanol: {
      name: "乙醇",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh" }
      ]
    },
    bromoethane: {
      name: "溴乙烷",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "Br", site: "c-br" }
      ]
    },
    hbr: {
      name: "溴化氢",
      parts: [{ text: "H—Br", site: "h-br" }]
    },
    oxygen: {
      name: "氧气",
      parts: [{ text: "O=O", site: "o=o" }]
    },
    hydrogen: {
      name: "氢气",
      parts: [{ text: "H—H", site: "h-h" }]
    },
    acetaldehyde: {
      name: "乙醛",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "CHO", site: "cho" }]
    },
    "acetic-acid": {
      name: "乙酸",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "COOH", site: "cooh" }]
    },
    "ethyl-acetate": {
      name: "乙酸乙酯",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "COO", site: "ester" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₃" }]
    },
    "vinyl-chloride": {
      name: "氯乙烯",
      parts: [{ text: "CH₂=CHCl", site: "c=c" }]
    },
    "pvc-segment": {
      name: "聚氯乙烯链段",
      compact: true,
      parts: [{ text: "…—CH₂—CHCl—CH₂—CHCl—…" }]
    },
    "ethylene-glycol": {
      name: "乙二醇",
      parts: [
        { text: "OH", site: "oh-1", kind: "oh" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh-2", kind: "oh" }
      ]
    },
    "terephthalic-acid": {
      name: "对苯二甲酸",
      parts: [
        { text: "HOOC", site: "cooh-1", kind: "cooh" }, { text: "—" }, { ring: true }, { text: "—" }, { text: "COOH", site: "cooh-2", kind: "cooh" }
      ]
    },
    "pet-segment": {
      name: "聚酯链段",
      compact: true,
      parts: [{ text: "…—O—CH₂—CH₂—O—CO—" }, { ring: true }, { text: "—CO—…" }]
    },
    bromine: {
      name: "溴",
      parts: [{ text: "Br—Br", site: "br-br" }]
    },
    "dibromoethane": {
      name: "1,2-二溴乙烷",
      parts: [
        { text: "Br", site: "c-br-1", kind: "c-br" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "Br", site: "c-br-2", kind: "c-br" }
      ]
    },
    "bromoethanol": {
      name: "2-溴乙醇",
      parts: [
        { text: "Br", site: "c-br", kind: "c-br" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh" }
      ]
    },
    acetylene: {
      name: "乙炔",
      parts: [{ text: "CH≡CH", site: "c≡c" }]
    },
    "hydrogen-chloride": {
      name: "氯化氢",
      parts: [{ text: "H—Cl", site: "h-cl" }]
    },
    ethane: {
      name: "乙烷",
      parts: [{ text: "CH₃—CH₃" }]
    },
    chloroethane: {
      name: "氯乙烷",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "Cl", site: "c-cl", kind: "c-cl" }
      ]
    }
  };

  const REACTIONS = [
    {
      id: "ethylene-hydration", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "催化剂、加热、加压",
      equation: "CH₂=CH₂ + H₂O → CH₃CH₂OH"
    },
    {
      id: "ethylene-hbr-addition", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethane", condition: "催化剂、加热",
      equation: "CH₂=CH₂ + HBr → CH₃CH₂Br"
    },
    {
      id: "ethanol-elimination", type: "消去", scope: "intra", molecule: "ethanol", sites: ["oh", "beta-ch"],
      product: "ethylene", condition: "浓硫酸、170℃",
      equation: "CH₃CH₂OH → CH₂=CH₂↑"
    },
    {
      id: "bromoethane-substitution", type: "取代", scope: "inter",
      a: { molecule: "bromoethane", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "NaOH 水溶液、加热",
      equation: "CH₃CH₂Br + H₂O → CH₃CH₂OH"
    },
    {
      id: "bromoethane-elimination", type: "消去", scope: "intra", molecule: "bromoethane", sites: ["c-br", "beta-ch"],
      product: "ethylene", condition: "NaOH 醇溶液、加热",
      equation: "CH₃CH₂Br → CH₂=CH₂↑"
    },
    {
      id: "ethanol-substitution", type: "取代", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethane", condition: "加热",
      equation: "CH₃CH₂OH + HBr → CH₃CH₂Br"
    },
    {
      id: "ethanol-oxidation", type: "氧化", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "oxygen", site: "o=o" },
      product: "acetaldehyde", condition: "Cu 或 Ag、加热",
      equation: "CH₃CH₂OH + O₂ → CH₃CHO"
    },
    {
      id: "acetaldehyde-oxidation", type: "氧化", scope: "inter",
      a: { molecule: "acetaldehyde", site: "cho" }, b: { molecule: "oxygen", site: "o=o" },
      product: "acetic-acid", condition: "催化剂、加热",
      equation: "CH₃CHO + O₂ → CH₃COOH"
    },
    {
      id: "acetaldehyde-reduction", type: "还原", scope: "inter",
      a: { molecule: "acetaldehyde", site: "cho" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "ethanol", condition: "Ni、加热",
      equation: "CH₃CHO + H₂ → CH₃CH₂OH"
    },
    {
      id: "esterification", type: "酯化", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "acetic-acid", site: "cooh" },
      product: "ethyl-acetate", condition: "浓硫酸、加热",
      equation: "CH₃COOH + CH₃CH₂OH → CH₃COOCH₂CH₃"
    },
    {
      id: "ester-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "ethyl-acetate", site: "ester" }, b: { molecule: "water", site: "h-oh" },
      product: "acetic-acid", condition: "稀硫酸、加热",
      equation: "CH₃COOCH₂CH₃ + H₂O → CH₃COOH"
    },
    {
      id: "pvc-polymerization", type: "加聚", scope: "inter",
      a: { molecule: "vinyl-chloride", site: "c=c" }, b: { molecule: "vinyl-chloride", site: "c=c" },
      product: "pvc-segment", condition: "引发剂、加热、加压",
      equation: "2 CH₂=CHCl → 聚氯乙烯链段（示意）"
    },
    {
      id: "pet-polymerization", type: "缩聚", scope: "inter",
      a: { molecule: "ethylene-glycol", site: "oh" }, b: { molecule: "terephthalic-acid", site: "cooh" },
      product: "pet-segment", condition: "催化剂、加热",
      equation: "乙二醇 + 对苯二甲酸 → 聚酯链段（示意）"
    },
    {
      id: "ethylene-bromination", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "bromine", site: "br-br" },
      product: "dibromoethane", condition: "溴水、常温",
      equation: "CH₂=CH₂ + Br₂ → BrCH₂CH₂Br"
    },
    {
      id: "dibromoethane-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "dibromoethane", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "bromoethanol", condition: "NaOH 水溶液、加热",
      equation: "BrCH₂CH₂Br + H₂O → BrCH₂CH₂OH"
    },
    {
      id: "bromoethanol-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "bromoethanol", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "ethylene-glycol", condition: "NaOH 水溶液、加热",
      equation: "BrCH₂CH₂OH + H₂O → HOCH₂CH₂OH"
    },
    {
      id: "acetylene-hydrochlorination", type: "加成", scope: "inter",
      a: { molecule: "acetylene", site: "c≡c" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "vinyl-chloride", condition: "催化剂、加热",
      equation: "CH≡CH + HCl → CH₂=CHCl"
    },
    {
      id: "ethylene-hydrogenation", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "ethane", condition: "Ni、加热",
      equation: "CH₂=CH₂ + H₂ → CH₃CH₃"
    },
    {
      id: "ethylene-hydrochlorination", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "chloroethane", condition: "催化剂、加热",
      equation: "CH₂=CH₂ + HCl → CH₃CH₂Cl"
    },
    {
      id: "chloroethane-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "chloroethane", site: "c-cl" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "NaOH 水溶液、加热",
      equation: "CH₃CH₂Cl + H₂O → CH₃CH₂OH"
    },
    {
      id: "chloroethane-elimination", type: "消去", scope: "intra", molecule: "chloroethane", sites: ["c-cl", "beta-ch"],
      product: "ethylene", condition: "NaOH 醇溶液、加热",
      equation: "CH₃CH₂Cl → CH₂=CH₂↑"
    },
    {
      id: "ethanol-chlorination", type: "取代", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "chloroethane", condition: "加热",
      equation: "CH₃CH₂OH + HCl → CH₃CH₂Cl"
    },
    {
      id: "glycol-hydrobromination", type: "取代", scope: "inter",
      a: { molecule: "ethylene-glycol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethanol", condition: "加热",
      equation: "HOCH₂CH₂OH + HBr → BrCH₂CH₂OH"
    },
    {
      id: "bromoethanol-hydrobromination", type: "取代", scope: "inter",
      a: { molecule: "bromoethanol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "dibromoethane", condition: "加热",
      equation: "BrCH₂CH₂OH + HBr → BrCH₂CH₂Br"
    }
  ];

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
