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
    feedback: { type: "neutral", title: "先选择一个反应位点", text: "点击结构式中浅绿色高亮的区域，开始这一步反应。" },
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
    setFeedback("neutral", state.selection.length ? "再选一个官能团或关键键" : "先选择一个反应位点", state.selection.length ? "可以在同一分子内选择，也可以选择另一个分子。" : "点击结构式中浅绿色高亮的区域，开始这一步反应。");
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
  if (message) setFeedback("neutral", "先选择一个反应位点", "点击结构式中浅绿色高亮的区域，开始这一步反应。");
  renderGame();
}

function attemptReaction(type) {
  if (state.selection.length !== 2) return;
  const details = getSelectionDetails();
  const matchingRules = getMatchingRules();
  if (!matchingRules.length) {
    setFeedback("error", "这两个反应位点之间不发生反应", "题板保持原样。换一对位点再试试，本次尝试不计步数。");
    renderFeedback();
    return;
  }
  const rule = matchingRules.find(item => item.type === type);
  if (!rule) {
    setFeedback("error", `这一步不是${type}反应，再想想`, "两个位点仍然保留，题板和已有路线都没有改变。 ");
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

initializeReactionPanel();
renderLevelGrid();

if (location.hash === "#dev") {
  renderDevPanel();
  const devDialog = document.getElementById("dev-dialog");
  if (!devDialog.open) devDialog.showModal();
}
