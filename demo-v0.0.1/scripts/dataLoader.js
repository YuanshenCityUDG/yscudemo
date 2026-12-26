const levelCache = new Map();

async function fetchJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path} 加载失败（HTTP ${res.status}）`);
  return res.json();
}

function validateCore(substances, reactionsData, indexData) {
  for (const rule of reactionsData.reactions) {
    for (const id of [...rule.reactants, rule.product]) {
      if (!substances.has(id)) {
        throw new Error(`反应规则 ${rule.id} 引用了不存在的物质：${id}`);
      }
    }
  }
  for (const entry of indexData.levels) {
    if (!substances.has(entry.target)) {
      throw new Error(`关卡 ${entry.id} 的目标产物不存在：${entry.target}`);
    }
  }
}

/** 加载物质库、反应规则与关卡索引 */
export async function loadCore() {
  const [substancesData, reactionsData, indexData] = await Promise.all([
    fetchJSON('data/substances.json'),
    fetchJSON('data/reactions.json'),
    fetchJSON('data/levels/index.json'),
  ]);

  const substances = new Map(substancesData.substances.map((item) => [item.id, item]));
  validateCore(substances, reactionsData, indexData);

  return {
    substances,
    reactionTypes: reactionsData.reactionTypes,
    groupLabels: reactionsData.groupLabels ?? {},
    reactions: reactionsData.reactions,
    levels: indexData.levels,
  };
}

/** 按需加载单个关卡文件并缓存 */
export async function loadLevel(file) {
  if (!levelCache.has(file)) {
    levelCache.set(file, await fetchJSON(`data/levels/${file}`));
  }
  return levelCache.get(file);
}
