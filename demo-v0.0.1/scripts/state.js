const STORAGE_KEY = 'organic-synthesis-demo-v0.0.1:cleared';

function readCleared() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeCleared(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* 隐私模式下写入失败不影响游戏 */
  }
}

let uidSeed = 0;

function nextUid() {
  uidSeed += 1;
  return `card-${uidSeed}`;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export const state = {
  data: null,
  levelEntry: null,
  level: null,
  cards: [],
  route: [],
  selection: [],
  history: [],
  cleared: readCleared(),
};

export function setData(data) {
  state.data = data;
}

export function getSubstance(id) {
  return state.data.substances.get(id);
}

/** 进入一关：按关卡配置铺满题板 */
export function startLevel(entry, level) {
  state.levelEntry = entry;
  state.level = level;
  state.cards = [];
  state.route = [];
  state.selection = [];
  state.history = [];

  for (const slot of level.board) {
    const count = Math.max(1, slot.count ?? 1);
    for (let i = 0; i < count; i += 1) {
      state.cards.push({ uid: nextUid(), substanceId: slot.substanceId });
    }
  }
}

export function findCard(uid) {
  return state.cards.find((card) => card.uid === uid) ?? null;
}

/**
 * 点选官能团。再次点同一个即取消；已选满两个时，改从新点选的开始重选。
 * @returns {{reason: 'deselected' | 'needMore' | 'ready', selection: Array<object>}}
 */
export function selectGroup(cardUid, groupIndex) {
  const card = findCard(cardUid);
  if (!card) return { reason: 'needMore', selection: state.selection };

  const substance = getSubstance(card.substanceId);
  const group = substance.functionalGroups[groupIndex];
  if (!group) return { reason: 'needMore', selection: state.selection };

  const existingIndex = state.selection.findIndex(
    (item) => item.cardUid === cardUid && item.groupIndex === groupIndex,
  );

  if (existingIndex >= 0) {
    state.selection.splice(existingIndex, 1);
    return { reason: 'deselected', selection: state.selection };
  }

  const picked = { cardUid, groupIndex, group, substanceId: card.substanceId };
  if (state.selection.length >= 2) {
    state.selection = [picked];
    return { reason: 'needMore', selection: state.selection };
  }

  state.selection.push(picked);
  return {
    reason: state.selection.length === 2 ? 'ready' : 'needMore',
    selection: state.selection,
  };
}

export function clearSelection() {
  state.selection = [];
}

/** 结算一次成立的反应：消耗非虚拟分子，产物进题板，记入路线 */
export function commitRule(rule) {
  state.history.push({
    cards: clone(state.cards),
    route: clone(state.route),
  });

  const consumed = state.selection.filter((item) => {
    const substance = getSubstance(item.substanceId);
    return !substance.isVirtual;
  });
  const consumedUids = new Set(consumed.map((item) => item.cardUid));

  state.cards = state.cards.filter((card) => !consumedUids.has(card.uid));
  const productCard = { uid: nextUid(), substanceId: rule.product };
  state.cards.push(productCard);

  state.route.push({
    step: state.route.length + 1,
    type: rule.type,
    groupPair: [...rule.groupPair],
    reactants: [...rule.reactants],
    productId: rule.product,
    conditionNote: rule.conditionNote,
  });

  state.selection = [];
  return { product: getSubstance(rule.product), card: productCard };
}

export function undo() {
  const snapshot = state.history.pop();
  if (!snapshot) return false;
  state.cards = snapshot.cards;
  state.route = snapshot.route;
  state.selection = [];
  return true;
}

export function markCleared(levelId) {
  state.cleared.add(levelId);
  writeCleared(state.cleared);
}

export function isCleared(levelId) {
  return state.cleared.has(levelId);
}
