"use strict";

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

const LEVELS = [
  {
    id: "aldehyde-two-step", title: "两步抵达", tag: "2 步 · 入门", hint: "full", par: 2,
    description: "用乙烯、水和氧气合成乙醛。先想清楚每一步需要哪两种物质。",
    target: "acetaldehyde",
    starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "oxygen", "bromine", "hbr"] }]
  },
  {
    id: "acid-chain", title: "连续氧化", tag: "3 步 · 多步合成", hint: "full", par: 3,
    description: "从乙烯制取乙酸。题板上有两份氧气，想清楚它们分别用在哪一步。",
    target: "acetic-acid",
    starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "oxygen", "oxygen", "hbr", "hydrogen"] }]
  },
  {
    id: "glycol-chain", title: "两个碳溴键", tag: "3 步 · 卤代烃水解", hint: "full", par: 3,
    description: "以乙烯和溴为原料合成乙二醇。注意：题板上只有两份水。",
    target: "ethylene-glycol",
    starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "bromine", "water", "water", "ethanol", "bromoethane"] }]
  },
  {
    id: "ester-fork", title: "酯化之前", tag: "2–3 步 · 多路线", hint: "full", par: 2,
    description: "合成乙酸乙酯。题板上的溴化氢会让路线变长，也可能把你带偏。",
    target: "ethyl-acetate",
    starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "hbr", "acetic-acid", "oxygen", "hydrogen"] }]
  },
  {
    id: "haloalkane-branch", title: "从溴乙烷出发", tag: "3 步 · 关闭即时判定", hint: "late", par: 3,
    description: "从溴乙烷制取乙酸。从这一关开始，系统不再提前告诉你两个位点能否反应。",
    target: "acetic-acid",
    starts: [{ id: "halo", label: "从溴乙烷出发", items: ["bromoethane", "water", "oxygen", "oxygen", "hydrogen-chloride", "hbr"] }]
  },
  {
    id: "five-step-ester", title: "五步成酯", tag: "5 步 · 路线规划", hint: "late", par: 5,
    description: "只用两份乙烯、两份水和两份氧气合成乙酸乙酯。原料刚好够用，顺序错了就会卡住。",
    target: "ethyl-acetate",
    starts: [{ id: "alkene", label: "从两份乙烯出发", items: ["ethylene", "ethylene", "water", "water", "oxygen", "oxygen", "hydrogen", "hydrogen-chloride"] }]
  },
  {
    id: "vinyl-route", title: "先造单体", tag: "3 步 · 加成与加聚", hint: "late", par: 3,
    description: "用两份乙炔和两份氯化氢制备聚氯乙烯链段。先得到两份单体，再让它们连成链。",
    target: "pvc-segment",
    starts: [{ id: "alkyne", label: "从两份乙炔出发", items: ["acetylene", "acetylene", "hydrogen-chloride", "hydrogen-chloride", "ethanol", "acetic-acid"] }]
  },
  {
    id: "pet-route", title: "自制二元醇", tag: "4 步 · 综合", hint: "late", par: 4,
    description: "从乙烯出发，先自制聚酯所需的二元醇，再与对苯二甲酸缩聚。题板上的溴化氢要慎用。",
    target: "pet-segment",
    starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "bromine", "water", "water", "terephthalic-acid", "hbr", "oxygen", "hydrogen"] }]
  }
];

const STORAGE_KEY = "organic-synthesis-progress-v1";
let uidCounter = 1;
let progress = loadProgress();
let state = createEmptyState();

function createEmptyState() {
  return {
    levelIndex: null,
    start: null,
    board: [],
    selection: [],
    steps: [],
    history: [],
    feedback: { type: "neutral", title: "先选择一个反应位点", text: "点击结构式中浅蓝色高亮的区域，开始这一步反应。" },
    lastProductUid: null
  };
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      completed: saved.completed && typeof saved.completed === "object" ? saved.completed : {},
      unlockedAll: saved.unlockedAll === true
    };
  } catch {
    return { completed: {}, unlockedAll: false };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    return;
  }
}

function createBoard(moleculeIds) {
  return moleculeIds.map(moleculeId => ({ uid: uidCounter++, moleculeId, bornStep: 0 }));
}

function getSite(moleculeId, siteId) {
  const part = MOLECULES[moleculeId].parts.find(item => item.site === siteId);
  if (!part) return null;
  const kind = part.kind || part.site;
  return { id: siteId, kind, ...SITE_INFO[kind] };
}

function getSelectionDetails(board = state.board, selection = state.selection) {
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

function getMatchingRules(board = state.board, selection = state.selection) {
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

function applyReaction(rule, details) {
  const consumed = new Set(details.map(detail => detail.item.uid));
  const product = { uid: uidCounter++, moleculeId: rule.product, bornStep: state.steps.length + 1 };
  return {
    board: [...state.board.filter(item => !consumed.has(item.uid)), product],
    product
  };
}

function isUnlocked(index) {
  return index === 0 || progress.unlockedAll === true ||
    progress.completed[LEVELS[index].id] !== undefined ||
    Boolean(progress.completed[LEVELS[index - 1].id]);
}

function completedCount() {
  return LEVELS.filter(level => progress.completed[level.id] !== undefined).length;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function ringSVG() {
  return '<svg class="benzene-ring" viewBox="0 0 40 40" fill="none" aria-label="苯环"><polygon points="20,3 34.7,11.5 34.7,28.5 20,37 5.3,28.5 5.3,11.5" stroke="currentColor" stroke-width="1.7"/><circle cx="20" cy="20" r="10.5" stroke="currentColor" stroke-width="1.3"/></svg>';
}

function renderStructure(moleculeId, options = {}) {
  const { interactive = false, uid = null, selectedSiteIds = [] } = options;
  const molecule = MOLECULES[moleculeId];
  const content = molecule.parts.map(part => {
    if (part.ring) return ringSVG();
    const text = escapeHTML(part.text);
    if (!part.site) return `<span class="formula-token">${text}</span>`;
    const site = getSite(moleculeId, part.site);
    const selected = selectedSiteIds.includes(part.site);
    if (!interactive) return `<span class="formula-site static" title="${escapeHTML(site.label)}">${text}</span>`;
    return `<button type="button" class="formula-site${selected ? " selected" : ""}" data-uid="${uid}" data-site="${escapeHTML(part.site)}" aria-pressed="${selected}" aria-label="${escapeHTML(molecule.name)}：${escapeHTML(site.label)}" title="${escapeHTML(site.label)}">${text}</button>`;
  }).join("");
  return `<div class="structure${molecule.compact ? " compact" : ""}">${content}</div>`;
}

function renderLevelGrid() {
  const grid = document.getElementById("level-grid");
  grid.innerHTML = LEVELS.map((level, index) => {
    const unlocked = isUnlocked(index);
    const completedSteps = progress.completed[level.id];
    const completed = completedSteps !== undefined;
    const status = !unlocked ? "尚未解锁" : completed ? `已完成 · ${completedSteps} 步` : "可以挑战";
    return `<button class="level-card${completed ? " completed" : ""}" type="button" data-level="${index}" ${unlocked ? "" : "disabled"}>
      <div class="level-card-top"><span class="level-number">${String(index + 1).padStart(2, "0")}</span><span class="level-status">${status}</span></div>
      <h3>${level.title}</h3><p>${level.description}</p>
      <div class="level-card-bottom"><span>${level.tag}</span><span>${unlocked ? "→" : "·"}</span></div>
    </button>`;
  }).join("");

  document.getElementById("progress-copy").textContent = `已完成 ${completedCount()} / ${LEVELS.length} 关`;
  const nextIndex = LEVELS.findIndex((level, index) => isUnlocked(index) && progress.completed[level.id] === undefined);
  const continueIndex = nextIndex === -1 ? 0 : nextIndex;
  const continueButton = document.getElementById("continue-button");
  continueButton.dataset.level = String(continueIndex);
  continueButton.innerHTML = `${completedCount() ? "继续下一关" : "开始第一关"}<span aria-hidden="true">→</span>`;
}

function renderDevPanel() {
  document.getElementById("dev-level-list").innerHTML = LEVELS.map((level, index) => {
    const saved = progress.completed[level.id];
    const completed = saved !== undefined;
    const steps = completed ? saved : level.par;
    return `<div class="dev-row" data-level="${index}">
      <span class="dev-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="dev-title">${level.title}</span>
      <label class="dev-check"><input type="checkbox" data-dev-complete ${completed ? "checked" : ""}> 已通关</label>
      <label class="dev-steps">步数 <input type="number" min="1" max="99" inputmode="numeric" data-dev-steps value="${steps}" ${completed ? "" : "disabled"}></label>
      <button class="dev-enter" type="button" data-dev-enter>进入</button>
    </div>`;
  }).join("");
  const unlockButton = document.getElementById("dev-unlock-all");
  unlockButton.classList.toggle("active", progress.unlockedAll === true);
  unlockButton.textContent = progress.unlockedAll === true ? "取消全解锁" : "全部解锁";
}

function toggleDevPanel() {
  const dialog = document.getElementById("dev-dialog");
  if (dialog.open) {
    dialog.close();
    return;
  }
  renderDevPanel();
  dialog.showModal();
}

function openLevel(index, force = false) {
  if (!force && !isUnlocked(index)) return;
  const level = LEVELS[index];
  document.getElementById("start-kicker").textContent = `LEVEL ${String(index + 1).padStart(2, "0")} / ${level.tag}`;
  document.getElementById("start-title").textContent = level.title;
  document.getElementById("start-description").textContent = level.description;
  document.getElementById("start-target-name").textContent = MOLECULES[level.target].name;
  document.getElementById("start-target-structure").innerHTML = renderStructure(level.target);
  document.getElementById("start-options").innerHTML = level.starts.map(start => {
    const names = [...new Set(start.items.map(id => MOLECULES[id].name))].join("、");
    return `<button class="start-option" type="button" data-level="${index}" data-start="${start.id}"><span><strong>${start.label}</strong><small>题板物质：${names}</small></span><span>→</span></button>`;
  }).join("");
  const dialog = document.getElementById("start-dialog");
  if (!dialog.open) dialog.showModal();
}

function startLevel(levelIndex, startId) {
  const level = LEVELS[levelIndex];
  const start = level.starts.find(item => item.id === startId);
  state = createEmptyState();
  state.levelIndex = levelIndex;
  state.start = start;
  state.board = createBoard(start.items);
  document.getElementById("start-dialog").close();
  if (document.getElementById("win-dialog").open) document.getElementById("win-dialog").close();
  document.getElementById("level-screen").hidden = true;
  document.getElementById("game-screen").hidden = false;
  renderGame();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  ["start-dialog", "win-dialog"].forEach(id => {
    const dialog = document.getElementById(id);
    if (dialog.open) dialog.close();
  });
  document.getElementById("game-screen").hidden = true;
  document.getElementById("level-screen").hidden = false;
  renderLevelGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setFeedback(type, title, text) {
  state.feedback = { type, title, text };
}

function selectSite(uid, siteId) {
  const existingIndex = state.selection.findIndex(item => item.uid === uid && item.siteId === siteId);
  if (existingIndex >= 0) {
    state.selection.splice(existingIndex, 1);
    setFeedback("neutral", state.selection.length ? "再选一个官能团或关键键" : "先选择一个反应位点", state.selection.length ? "可以在同一分子内选择，也可以选择另一个分子。" : "点击结构式中浅蓝色高亮的区域，开始这一步反应。");
    renderGame();
    return;
  }
  if (state.selection.length >= 2) {
    setFeedback("neutral", "已经选满两个位点", "请先判断反应类型，或点击已选位点取消选择。");
    renderFeedback();
    return;
  }

  state.selection.push({ uid, siteId });
  if (state.selection.length === 1) {
    setFeedback("neutral", "再选一个官能团或关键键", "可以在同一分子内选择，也可以选择另一个分子。");
  } else if (LEVELS[state.levelIndex].hint === "late") {
    setFeedback("neutral", "两个位点已选好", "自己判断这一步能否发生反应、属于哪一类。本关不会提前提示。");
  } else {
    const rules = getMatchingRules();
    if (rules.length) {
      setFeedback("neutral", "两个位点已就绪", "在反应面板中判断这一步属于哪一类反应。");
    } else {
      setFeedback("error", "这两个反应位点之间不发生反应", "可以换一对位点，或选择一种反应类型进行验证；本次尝试不计步数。");
    }
  }
  renderGame();
}

function clearSelection(message = true) {
  state.selection = [];
  if (message) setFeedback("neutral", "先选择一个反应位点", "点击结构式中浅蓝色高亮的区域，开始这一步反应。");
  renderGame();
}

function attemptReaction(type) {
  if (state.selection.length !== 2) return;
  const details = getSelectionDetails();
  const matchingRules = getMatchingRules();
  if (!matchingRules.length) {
    setFeedback("error", "这两个反应位点之间不发生反应", "题板保持原样。换一对位点再试试，本次尝试不计步数。");
    SoundKit.error();
    renderFeedback();
    return;
  }
  const rule = matchingRules.find(item => item.type === type);
  if (!rule) {
    setFeedback("error", `这一步不是${type}反应，再想想`, "两个位点仍然保留，题板和已有路线都没有改变。 ");
    SoundKit.error();
    renderFeedback();
    return;
  }

  state.history.push({
    board: state.board.map(item => ({ ...item })),
    steps: state.steps.map(step => ({ ...step }))
  });
  const result = applyReaction(rule, details);
  state.board = result.board;
  state.lastProductUid = result.product.uid;
  state.steps.push({
    reactionId: rule.id,
    type: rule.type,
    condition: rule.condition,
    equation: rule.equation,
    product: MOLECULES[rule.product].name
  });
  state.selection = [];
  setFeedback("success", `${type}反应成立`, `生成了${MOLECULES[rule.product].name}。教材条件已补充到左侧路线记录中。`);
  SoundKit.success();
  renderGame();

  const level = LEVELS[state.levelIndex];
  if (state.board.some(item => item.moleculeId === level.target)) {
    completeLevel(level);
  }
}

function completeLevel(level) {
  const steps = state.steps.length;
  progress.completed[level.id] = steps;
  saveProgress();
  document.getElementById("win-product").textContent = MOLECULES[level.target].name;
  document.getElementById("win-copy").textContent = `这条路线由你亲手完成，共使用了 ${steps} 个成功步骤。错误尝试没有计入步数。`;
  document.getElementById("next-level-button").textContent = state.levelIndex === LEVELS.length - 1 ? "回到练习册 →" : "下一关 →";
  window.setTimeout(() => {
    const dialog = document.getElementById("win-dialog");
    if (!dialog.open) dialog.showModal();
    SoundKit.win();
  }, 450);
}

function undoStep() {
  const previous = state.history.pop();
  if (!previous) return;
  state.board = previous.board;
  state.steps = previous.steps;
  state.selection = [];
  state.lastProductUid = null;
  setFeedback("neutral", "已撤回上一个成功步骤", "物质和路线都已恢复到反应前，可以重新选择。 ");
  renderGame();
}

function restartLevel() {
  if (state.levelIndex === null || !state.start) return;
  startLevel(state.levelIndex, state.start.id);
}

function renderFeedback() {
  const feedback = state.feedback;
  const container = document.getElementById("feedback");
  container.className = `feedback ${feedback.type}`;
  document.getElementById("feedback-title").textContent = feedback.title;
  document.getElementById("feedback-text").textContent = feedback.text;
  container.querySelector(".feedback-icon").textContent = feedback.type === "error" ? "!" : feedback.type === "success" ? "✓" : "i";
}

function renderBoard() {
  const board = document.getElementById("molecule-board");
  board.innerHTML = state.board.map(item => {
    const molecule = MOLECULES[item.moleculeId];
    const selectedSiteIds = state.selection.filter(selected => selected.uid === item.uid).map(selected => selected.siteId);
    const origin = item.bornStep === 0 ? "起始物质" : `第 ${item.bornStep} 步产物`;
    const hasSites = molecule.parts.some(part => part.site);
    return `<article class="molecule-card${selectedSiteIds.length ? " has-selection" : ""}${state.lastProductUid === item.uid ? " is-new" : ""}${hasSites ? "" : " is-inert"}">
      <div class="molecule-meta"><strong>${molecule.name}</strong><span>${origin}</span></div>
      <div class="molecule-formula">${renderStructure(item.moleculeId, { interactive: true, uid: item.uid, selectedSiteIds })}</div>
      <div class="molecule-name"><span>${hasSites ? "点击高亮结构选择位点" : "没有可反应的官能团"}</span><i>${String(item.uid).padStart(2, "0")}</i></div>
    </article>`;
  }).join("");
}

function renderSelectionSummary() {
  const details = getSelectionDetails();
  const slots = [0, 1].map(index => {
    const detail = details[index];
    if (!detail) return `<div class="selection-slot"><span class="slot-number">${index + 1}</span><span>等待选择位点</span></div>`;
    return `<div class="selection-slot filled"><span class="slot-number">${index + 1}</span><span><strong>${detail.site.short}</strong><small>${MOLECULES[detail.item.moleculeId].name} · ${detail.site.label}</small></span></div>`;
  }).join("");
  document.getElementById("selection-summary").innerHTML = slots;
  document.querySelectorAll(".reaction-type").forEach(button => {
    button.disabled = details.length !== 2;
  });
}

function renderRoute() {
  const list = document.getElementById("route-list");
  list.innerHTML = state.steps.map((step, index) => `<li class="route-step">
    <span class="route-step-index">${index + 1}</span>
    <div class="route-step-head"><strong>${step.product}</strong><span>${step.type}反应</span></div>
    <p class="route-equation">${step.equation}</p>
    <p class="route-condition">${step.condition}</p>
  </li>`).join("");
  document.getElementById("route-empty").hidden = state.steps.length > 0;
  document.getElementById("route-count").textContent = `${state.steps.length} STEPS`;
  document.getElementById("step-count").textContent = String(state.steps.length);
  document.getElementById("undo-button").disabled = state.history.length === 0;
  list.scrollTop = list.scrollHeight;
}

function renderGame() {
  if (state.levelIndex === null) return;
  const level = LEVELS[state.levelIndex];
  document.getElementById("level-kicker").textContent = `LEVEL ${String(state.levelIndex + 1).padStart(2, "0")} / ${level.tag}`;
  document.getElementById("level-title").textContent = level.title;
  document.getElementById("target-name").textContent = MOLECULES[level.target].name;
  document.getElementById("target-structure").innerHTML = renderStructure(level.target);
  document.getElementById("start-label").textContent = `起点：${state.start.label}`;
  renderFeedback();
  renderBoard();
  renderSelectionSummary();
  renderRoute();
}

function initializeReactionPanel() {
  document.getElementById("reaction-types").innerHTML = REACTION_TYPES.map(type => `<button class="reaction-type" type="button" data-type="${type}" disabled>${type}反应</button>`).join("");
}

document.getElementById("level-grid").addEventListener("click", event => {
  const card = event.target.closest("[data-level]");
  if (card && !card.disabled) openLevel(Number(card.dataset.level));
});

document.getElementById("continue-button").addEventListener("click", event => {
  openLevel(Number(event.currentTarget.dataset.level));
});

document.getElementById("start-options").addEventListener("click", event => {
  const option = event.target.closest("[data-start]");
  if (option) startLevel(Number(option.dataset.level), option.dataset.start);
});

document.getElementById("molecule-board").addEventListener("click", event => {
  const site = event.target.closest(".formula-site[data-uid]");
  if (site) selectSite(Number(site.dataset.uid), site.dataset.site);
});

document.getElementById("reaction-types").addEventListener("click", event => {
  const button = event.target.closest("[data-type]");
  if (button && !button.disabled) attemptReaction(button.dataset.type);
});

document.getElementById("home-button").addEventListener("click", goHome);
document.getElementById("back-button").addEventListener("click", goHome);
document.getElementById("win-home-button").addEventListener("click", goHome);
document.getElementById("clear-selection").addEventListener("click", () => clearSelection());
document.getElementById("undo-button").addEventListener("click", undoStep);
document.getElementById("restart-button").addEventListener("click", restartLevel);
document.getElementById("replay-button").addEventListener("click", restartLevel);
document.getElementById("next-level-button").addEventListener("click", () => {
  if (state.levelIndex === LEVELS.length - 1) {
    goHome();
    return;
  }
  const nextIndex = state.levelIndex + 1;
  document.getElementById("win-dialog").close();
  openLevel(nextIndex);
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});

document.getElementById("reset-progress").addEventListener("click", () => {
  if (!completedCount() || window.confirm("确定清除全部关卡的本地通关记录吗？")) {
    progress = { completed: {}, unlockedAll: false };
    saveProgress();
    renderLevelGrid();
  }
});

function commitDevChange() {
  saveProgress();
  renderLevelGrid();
}

document.getElementById("dev-level-list").addEventListener("change", event => {
  const row = event.target.closest("[data-level]");
  if (!row) return;
  const level = LEVELS[Number(row.dataset.level)];
  const completeBox = row.querySelector("[data-dev-complete]");
  const stepsInput = row.querySelector("[data-dev-steps]");
  const value = Math.floor(Number(stepsInput.value));
  if (event.target === completeBox) {
    if (completeBox.checked) {
      progress.completed[level.id] = value >= 1 ? value : level.par;
    } else {
      delete progress.completed[level.id];
    }
  } else if (event.target === stepsInput && completeBox.checked) {
    progress.completed[level.id] = value >= 1 ? value : level.par;
  }
  renderDevPanel();
  commitDevChange();
});

document.getElementById("dev-level-list").addEventListener("click", event => {
  const button = event.target.closest("[data-dev-enter]");
  if (!button) return;
  const index = Number(button.closest("[data-level]").dataset.level);
  document.getElementById("dev-dialog").close();
  openLevel(index, true);
});

document.getElementById("dev-complete-all").addEventListener("click", () => {
  LEVELS.forEach(level => {
    if (progress.completed[level.id] === undefined) progress.completed[level.id] = level.par;
  });
  renderDevPanel();
  commitDevChange();
});

document.getElementById("dev-unlock-all").addEventListener("click", () => {
  progress.unlockedAll = progress.unlockedAll !== true;
  renderDevPanel();
  commitDevChange();
});

document.getElementById("dev-clear-all").addEventListener("click", () => {
  progress = { completed: {}, unlockedAll: false };
  renderDevPanel();
  commitDevChange();
});

document.addEventListener("keydown", event => {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "d") {
    event.preventDefault();
    toggleDevPanel();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && state.selection.length && !document.querySelector("dialog[open]")) {
    clearSelection();
  }
});

/* ---------- 背景：浮动化学键线式 ---------- */
const BOND_SHAPES = [
  // 苯环
  '<svg viewBox="0 0 140 140"><polygon points="70,16 116,42 116,94 70,120 24,94 24,42"/><circle cx="70" cy="68" r="27"/></svg>',
  // 锯齿碳链
  '<svg viewBox="0 0 140 140"><polyline points="8,98 32,64 56,98 80,64 104,98 128,64"/></svg>',
  // 环与侧链
  '<svg viewBox="0 0 140 140"><polygon points="52,52 80,68 80,100 52,116 24,100 24,68"/><polyline points="80,68 108,52 132,68"/></svg>',
  // 碳碳双键片段
  '<svg viewBox="0 0 140 140"><line x1="16" y1="96" x2="64" y2="36"/><line x1="28" y1="102" x2="76" y2="42"/><line x1="64" y1="36" x2="120" y2="60"/></svg>',
  // 碳碳三键片段
  '<svg viewBox="0 0 140 140"><line x1="26" y1="70" x2="40" y2="70"/><line x1="40" y1="30" x2="40" y2="110"/><line x1="52" y1="30" x2="52" y2="110"/><line x1="64" y1="30" x2="64" y2="110"/><polyline points="78,110 102,80 126,110"/></svg>',
  // 酯基片段
  '<svg viewBox="0 0 140 140"><polyline points="8,92 32,64 56,92"/><line x1="56" y1="92" x2="72" y2="70"/><text x="76" y="58">O</text><line x1="88" y1="66" x2="104" y2="92"/><polyline points="104,92 122,64 136,84"/></svg>',
  // 稠环
  '<svg viewBox="0 0 140 140"><polygon points="46,24 82,44 82,84 46,104 10,84 10,44"/><polygon points="82,44 118,24 132,44 132,84 118,104 82,84"/><circle cx="46" cy="64" r="18"/></svg>',
  // 羟基片段
  '<svg viewBox="0 0 140 140"><polyline points="10,96 34,66 58,96 82,66 100,84"/><text x="104" y="96">OH</text></svg>'
];

const BOND_LAYOUT = [
  { left: 1, top: 8, size: 250, rot: -10, dur: 46, delay: -4, dx: 28, dy: -22 },
  { left: 77, top: 4, size: 280, rot: 12, dur: 52, delay: -12, dx: -30, dy: 26, tone: "cyan" },
  { left: 88, top: 42, size: 205, rot: -6, dur: 40, delay: -20, dx: -24, dy: -30 },
  { left: 4, top: 55, size: 255, rot: 8, dur: 48, delay: -8, dx: 30, dy: 20, tone: "amber" },
  { left: 45, top: 79, size: 220, rot: -14, dur: 44, delay: -16, dx: -26, dy: -24, tone: "cyan" },
  { left: 31, top: 28, size: 160, rot: 18, dur: 36, delay: -2, dx: 18, dy: 24 },
  { left: 66, top: 67, size: 185, rot: -4, dur: 42, delay: -26, dx: -20, dy: -18, tone: "amber" },
  { left: 12, top: 86, size: 195, rot: 14, dur: 50, delay: -30, dx: 24, dy: -20 },
  { left: 91, top: 81, size: 170, rot: -18, dur: 38, delay: -6, dx: -18, dy: 22, tone: "cyan" }
];

function renderBackgroundBonds() {
  const layer = document.getElementById("bg-bonds");
  if (!layer) return;
  layer.innerHTML = BOND_LAYOUT.map((item, index) => {
    const tone = item.tone ? ` bond-${item.tone}` : "";
    return `<div class="bond${tone}" style="left:${item.left}%;top:${item.top}%;width:${item.size}px;--rot:${item.rot}deg;--dur:${item.dur}s;--delay:${item.delay}s;--dx:${item.dx}px;--dy:${item.dy}px">${BOND_SHAPES[index % BOND_SHAPES.length]}</div>`;
  }).join("");
}

/* ---------- 声音：生成式背景音乐与界面音效 ---------- */
const AUDIO_STORAGE_KEY = "organic-synthesis-audio-v1";

const SoundKit = (() => {
  const prefs = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || "{}");
      return { music: saved.music !== false, sfx: saved.sfx !== false };
    } catch {
      return { music: true, sfx: true };
    }
  })();

  const CHORDS = [
    [110.00, 164.81, 261.63, 329.63],
    [87.31, 174.61, 220.00, 329.63],
    [130.81, 196.00, 261.63, 392.00],
    [98.00, 146.83, 246.94, 293.66]
  ];
  const MELODY = [440.00, 523.25, 587.33, 659.25, 783.99];

  let ctx = null;
  let master = null;
  let musicBus = null;
  let sfxBus = null;
  let timer = null;
  let nextBar = 0;
  let bar = 0;
  const voices = [];

  function savePrefs() {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      return;
    }
  }

  function impulse(seconds, decay) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(2, length, rate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return buffer;
  }

  function ensure() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor();
    master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = impulse(2.6, 2.4);
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    reverb.connect(wet);
    wet.connect(master);

    musicBus = ctx.createGain();
    musicBus.gain.value = 0.0001;
    musicBus.connect(master);
    musicBus.connect(reverb);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);
    sfxBus.connect(reverb);
    return ctx;
  }

  function track(osc) {
    voices.push(osc);
    osc.addEventListener("ended", () => {
      const index = voices.indexOf(osc);
      if (index >= 0) voices.splice(index, 1);
    });
  }

  function playPad(freqs, start, duration) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, start);
    filter.frequency.linearRampToValueAtTime(1500, start + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(700, start + duration);
    filter.Q.value = 1.1;

    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.linearRampToValueAtTime(0.1, start + 3.4);
    envelope.gain.linearRampToValueAtTime(0.0001, start + duration);
    filter.connect(envelope);
    envelope.connect(musicBus);

    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;
      osc.detune.value = index % 2 ? 7 : -7;
      osc.connect(filter);
      osc.start(start);
      osc.stop(start + duration + 0.1);
      track(osc);
    });
  }

  function playBell(freq, start) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.045, start + 0.03);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 3.6);
    osc.connect(envelope);
    envelope.connect(musicBus);
    osc.start(start);
    osc.stop(start + 3.8);
    track(osc);
  }

  function scheduleBar() {
    if (!ctx || !prefs.music) return;
    if (nextBar < ctx.currentTime) nextBar = ctx.currentTime + 0.1;
    playPad(CHORDS[bar % CHORDS.length], nextBar, 9);
    const bellCount = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < bellCount; i++) {
      playBell(MELODY[Math.floor(Math.random() * MELODY.length)], nextBar + 1.6 + Math.random() * 5.6);
    }
    bar += 1;
    nextBar += 8;
  }

  function startMusic() {
    if (!prefs.music || !ensure()) return;
    if (timer) return;
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(0.0001, now);
    musicBus.gain.exponentialRampToValueAtTime(0.46, now + 2.4);
    nextBar = now + 0.15;
    bar = 0;
    scheduleBar();
    timer = window.setInterval(scheduleBar, 7200);
  }

  function stopMusic() {
    if (!ctx) return;
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
    musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    voices.slice().forEach(osc => {
      try {
        osc.stop(now + 1.3);
      } catch {
        return;
      }
    });
  }

  function tone({ freq, to = null, type = "triangle", gain = 0.05, attack = 0.006, decay = 0.12, delay = 0 }) {
    if (!prefs.sfx || !ensure()) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + decay);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(gain, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + decay);
    osc.connect(envelope);
    envelope.connect(sfxBus);
    osc.start(start);
    osc.stop(start + decay + 0.05);
  }

  function click() {
    tone({ freq: 540, to: 430, gain: 0.035, decay: 0.075 });
  }

  function tick() {
    tone({ freq: 920, to: 1240, type: "sine", gain: 0.045, decay: 0.1 });
  }

  function success() {
    [523.25, 659.25, 783.99].forEach((freq, index) => {
      tone({ freq, type: "sine", gain: 0.05, decay: 0.42, delay: 0.02 + index * 0.075 });
    });
  }

  function error() {
    tone({ freq: 240, to: 170, gain: 0.045, decay: 0.2 });
    tone({ freq: 190, to: 140, gain: 0.04, decay: 0.24, delay: 0.1 });
  }

  function win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      tone({ freq, type: "sine", gain: 0.05, decay: 0.9, delay: index * 0.12 });
    });
  }

  function toggleMusic() {
    prefs.music = !prefs.music;
    savePrefs();
    if (prefs.music) {
      startMusic();
    } else {
      stopMusic();
    }
    return prefs.music;
  }

  function toggleSfx() {
    prefs.sfx = !prefs.sfx;
    savePrefs();
    if (prefs.sfx) tone({ freq: 700, to: 940, type: "sine", gain: 0.045, decay: 0.14 });
    return prefs.sfx;
  }

  function unlock() {
    if (!ensure()) return;
    if (prefs.music) startMusic();
  }

  return { prefs, unlock, click, tick, success, error, win, toggleMusic, toggleSfx };
})();

function syncAudioButtons() {
  document.getElementById("music-toggle").setAttribute("aria-pressed", String(SoundKit.prefs.music));
  document.getElementById("sfx-toggle").setAttribute("aria-pressed", String(SoundKit.prefs.sfx));
}

document.getElementById("music-toggle").addEventListener("click", () => {
  SoundKit.toggleMusic();
  syncAudioButtons();
});

document.getElementById("sfx-toggle").addEventListener("click", () => {
  SoundKit.toggleSfx();
  syncAudioButtons();
});

["pointerdown", "keydown"].forEach(eventType => {
  document.addEventListener(eventType, () => SoundKit.unlock(), { once: true });
});

document.addEventListener("click", event => {
  const control = event.target.closest("button, summary");
  if (!control) return;
  if (control.classList.contains("formula-site")) {
    SoundKit.tick();
  } else {
    SoundKit.click();
  }
}, true);

renderBackgroundBonds();
syncAudioButtons();

initializeReactionPanel();
renderLevelGrid();

if (location.hash === "#dev") {
  renderDevPanel();
  const devDialog = document.getElementById("dev-dialog");
  if (!devDialog.open) devDialog.showModal();
}
