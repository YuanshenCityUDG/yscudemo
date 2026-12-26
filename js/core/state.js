"use strict";

/**
 * 局内状态：题板、选择、步骤与历史记录。
 * 只维护数据，反馈文案与渲染由 ui/game.js 负责。
 */
(function (ChemLab) {
  const DEFAULT_FEEDBACK = {
    type: "neutral",
    title: "先选择一个反应位点",
    text: "点击结构式中浅绿色高亮的区域，开始这一步反应。"
  };

  function createEmptyState() {
    return {
      levelIndex: null,
      start: null,
      board: [],
      selection: [],
      steps: [],
      history: [],
      feedback: { ...DEFAULT_FEEDBACK },
      lastProductUid: null
    };
  }

  function createBoard(moleculeIds) {
    return moleculeIds.map(moleculeId => ({ uid: ChemLab.utils.nextUid(), moleculeId, bornStep: 0 }));
  }

  let state = createEmptyState();

  ChemLab.state = {
    get() {
      return state;
    },
    reset(levelIndex, start) {
      state = createEmptyState();
      state.levelIndex = levelIndex;
      state.start = start;
      state.board = createBoard(start.items);
      return state;
    },
    setFeedback(type, title, text) {
      state.feedback = { type, title, text };
    },
    resetFeedback() {
      state.feedback = { ...DEFAULT_FEEDBACK };
    },
    select(uid, siteId) {
      const index = state.selection.findIndex(item => item.uid === uid && item.siteId === siteId);
      if (index >= 0) {
        state.selection.splice(index, 1);
        return { status: "removed", count: state.selection.length };
      }
      if (state.selection.length >= 2) {
        return { status: "full", count: state.selection.length };
      }
      state.selection.push({ uid, siteId });
      return { status: "added", count: state.selection.length };
    },
    clearSelection() {
      state.selection = [];
    },
    commitReaction(rule, details) {
      state.history.push({
        board: state.board.map(item => ({ ...item })),
        steps: state.steps.map(step => ({ ...step }))
      });
      const result = ChemLab.chemistry.applyReaction(rule, details, state.board, state.steps.length + 1);
      state.board = result.board;
      state.lastProductUid = result.product.uid;
      state.steps.push({
        reactionId: rule.id,
        type: rule.type,
        condition: rule.condition,
        equation: rule.equation,
        product: ChemLab.chemistry.moleculeName(rule.product)
      });
      state.selection = [];
      return result;
    },
    undo() {
      const previous = state.history.pop();
      if (!previous) return false;
      state.board = previous.board;
      state.steps = previous.steps;
      state.selection = [];
      state.lastProductUid = null;
      return true;
    }
  };
})(window.ChemLab);
