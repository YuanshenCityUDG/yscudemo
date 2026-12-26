/**
 * 规则引擎：官能团驱动。
 * - 只按「官能团对」匹配反应规则，绝不引用任何具体物质 id。
 * - 产物通过通用 transform 对结构做官能团级改写，再按结构串在物质库匹配。
 */
(function () {
  'use strict';
  window.YS = window.YS || {};
  const YS = window.YS;
  const normalizeStructure = YS.normalizeStructure;

  /* ---------- 结构辅助：只依赖官能团与结构串，与具体物质无关 ---------- */

  // 剥离醇的羟基（保留碳骨架）：R-CH2-OH → R-CH2
  function stripHydroxyl(structure) {
    return structure.replace(/OH$/, '');
  }

  // 按碳基团单元反转烷基（CH3CH2 → CH2CH3），用于把醇的烷基按「连接碳在前」书写
  function reverseAlkyl(s) {
    const units = s.match(/CH3|CH2|CH|C/g) || [];
    return units.reverse().join('');
  }

  // 伯醇 → 醛：R-CH2OH → R-CHO
  function alcoholToAldehyde(structure) {
    return structure.replace(/CH2OH$/, 'CHO').replace(/CH3OH$/, 'CHO');
  }

  // 醛 → 羧酸：R-CHO → R-COOH
  function aldehydeToCarboxylic(structure) {
    return structure.replace(/CHO$/, 'COOH').replace(/OHC-/, 'HOOC-');
  }

  /* ---------- 通用变换：参数为官能团，不针对具体物质 ---------- */

  const transforms = {
    /**
     * 酯化：羧酸 R1-COOH + 醇 R2-OH → R1-COO-R2
     * 支持两种羧基书写：后缀 -COOH（R1-COOH）与 前缀 HOOC-（HOOC-R1）。
     */
    esterify({ acid, alcohol }) {
      const alkyl = stripHydroxyl(alcohol.structure); // 醇烷基（普通方向），如 CH3CH2
      const as = acid.structure;

      // 后缀羧基：R1-COOH + R2-OH → R1-COO-R2（醇烷基反转：连接碳在前）
      if (/COOH$/.test(as)) {
        const r1 = as.replace(/COOH$/, '');
        return { productStructure: `${r1}COO${reverseAlkyl(alkyl)}` };
      }
      // 前缀羧基：HOOC-R1 + R2-OH → R2-OOC-R1（醇烷基不反转）
      if (/^HOOC/.test(as)) {
        const r1 = as.replace(/^HOOC/, '');
        return { productStructure: `${alkyl}OOC${r1}` };
      }
      return { productStructure: null };
    },

    /** 伯醇 → 醛 */
    oxidizeAlcohol({ alcohol }) {
      return { productStructure: alcoholToAldehyde(alcohol.structure) };
    },

    /** 醛 → 羧酸 */
    oxidizeAldehyde({ aldehyde }) {
      return { productStructure: aldehydeToCarboxylic(aldehyde.structure) };
    },

    /** 烯 + H2O → 醇（v1 仅乙烯 CH2=CH2 → CH3CH2OH） */
    hydrateAlkene({ alkene }) {
      if (alkene.structure === 'CH2=CH2') {
        return { productStructure: 'CH3CH2OH' };
      }
      const m = alkene.structure.match(/^(.*)CH=CH2$/);
      if (m) return { productStructure: `${m[1]}CH2CH2OH` };
      return { productStructure: null };
    },
  };

  /* ---------- 规则匹配 ---------- */

  function findRule(reactions, groupA, groupB) {
    return reactions.find((r) =>
      r.groupPair.length === 2 &&
      r.groupPair.includes(groupA) &&
      r.groupPair.includes(groupB) &&
      (groupA !== groupB ? true : r.groupPair[0] === r.groupPair[1])
    );
  }

  /** 官能团对是否存在任何有效反应（供 UI 决定是否弹面板） */
  function canReact(groupA, groupB, reactions) {
    return !!findRule(reactions, groupA, groupB);
  }

  /**
   * 判定一次操作。
   * @param {object} params
   *  - a, b：被选中的两个分子实例（{ instanceId, groupId, substanceId }）
   *  - chosenType：用户在面板选的 9 类反应类型之一
   *  - reactions：反应规则数组
   *  - substanceById / substanceByStructure：物质索引
   */
  function evaluate({ a, b, chosenType, reactions, substanceById, substanceByStructure }) {
    const subA = substanceById[a.substanceId];
    const subB = substanceById[b.substanceId];
    if (!subA || !subB) return { ok: false, kind: 'error', message: '分子数据缺失。' };

    const rule = findRule(reactions, a.groupId, b.groupId);

    // 1. 官能团对之间没有任何规则
    if (!rule) {
      return { ok: false, kind: 'no-reaction', message: '这两个官能团之间不发生反应。' };
    }

    // 2. 有规则但类型选错
    if (rule.type !== chosenType) {
      return { ok: false, kind: 'wrong-type', message: `这一步不是${chosenType}反应，再想想。` };
    }

    // 3. 官能团对 + 类型正确 → 执行通用变换
    const result = applyTransform(rule, { subA, subB, a, b });
    if (!result || !result.productStructure) {
      return { ok: false, kind: 'error', message: '该反应暂不支持（结构无法推导）。' };
    }

    const product = substanceByStructure[normalizeStructure(result.productStructure)];
    if (!product) {
      return { ok: false, kind: 'error', message: '产物尚未收录，请先在物质库补充。' };
    }

    return {
      ok: true,
      kind: 'success',
      productId: product.id,
      conditionNote: rule.conditionNote || '',
      reactionType: rule.type,
    };
  }

  function applyTransform(rule, { subA, subB, a, b }) {
    switch (rule.transform) {
      case 'esterify': {
        const acid = a.groupId === 'carboxyl' ? subA : subB;
        const alcohol = a.groupId === 'carboxyl' ? subB : subA;
        return transforms.esterify({ acid, alcohol });
      }
      case 'oxidizeAlcohol': {
        const alcohol = a.groupId === 'hydroxyl' ? subA : subB;
        return transforms.oxidizeAlcohol({ alcohol });
      }
      case 'oxidizeAldehyde': {
        const aldehyde = a.groupId === 'aldehyde' ? subA : subB;
        return transforms.oxidizeAldehyde({ aldehyde });
      }
      case 'hydrateAlkene': {
        const alkene = a.groupId === 'alkene' ? subA : subB;
        return transforms.hydrateAlkene({ alkene });
      }
      default:
        return null;
    }
  }

  YS.canReact = canReact;
  YS.evaluate = evaluate;
})();
