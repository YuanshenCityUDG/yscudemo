function sorted(list) {
  return [...list].sort();
}

function sameMultiset(a, b) {
  if (a.length !== b.length) return false;
  const x = sorted(a);
  const y = sorted(b);
  return x.every((value, i) => value === y[i]);
}

/**
 * 判定一次反应。
 * @param {object} params
 * @param {Array<{substanceId: string, group: string}>} params.selected 已选的两个官能团
 * @param {string} params.reactionType 玩家点选的反应类型
 * @param {Array<object>} params.reactions 反应规则表
 * @returns {{status: 'ok', rule: object} | {status: 'wrongType', correctType: string} | {status: 'noRule'}}
 */
export function judge({ selected, reactionType, reactions }) {
  if (selected.length !== 2) {
    return { status: 'noRule' };
  }

  const groups = selected.map((item) => item.group);
  const substances = selected.map((item) => item.substanceId);
  const matched = reactions.filter((rule) => sameMultiset(rule.reactants, substances));

  const hit = matched.find((rule) => rule.type === reactionType);
  if (hit) {
    return { status: 'ok', rule: hit };
  }
  if (matched.length > 0) {
    return { status: 'wrongType', correctType: matched[0].type };
  }
  return { status: 'noRule' };
}

/** 官能团对文案，如「-OH + -COOH」 */
export function groupPairText(groups) {
  return groups.join(' + ');
}
