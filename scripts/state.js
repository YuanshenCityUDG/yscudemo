/**
 * 游戏状态：关卡、题板分子实例、选中官能团、路线记录。
 * 纯数据 + 简单操作，不碰 DOM。
 */
(function () {
  'use strict';
  window.YS = window.YS || {};
  const YS = window.YS;

  class GameState {
    constructor() {
      this.level = null;        // 当前关卡对象
      this.board = [];          // 题板分子实例 [{ instanceId, substanceId, consumed }]
      this.selected = [];       // 已选官能团 [{ instanceId, groupId, index, substanceId }]
      this.route = [];          // 路线记录 [{ step, groups, type, productId, conditionNote }]
      this.steps = 0;           // 成功步数
      this.target = null;       // 目标产物 id
      this.cleared = false;
      this.history = [];        // 每步成功前的快照，用于撤回
      this._seq = 0;
    }

    loadLevel(level) {
      this.level = level;
      this.target = level.target;
      this.board = [];
      this.selected = [];
      this.route = [];
      this.steps = 0;
      this.cleared = false;
      this.history = [];
      this._seq = 0;
      for (const entry of level.board) {
        for (let i = 0; i < entry.count; i++) {
          this.board.push({
            instanceId: `m${++this._seq}`,
            substanceId: entry.substanceId,
            consumed: false,
          });
        }
      }
    }

    _snapshot() {
      return {
        board: this.board.map((m) => ({ ...m })),
        route: this.route.map((r) => ({ ...r })),
        steps: this.steps,
        cleared: this.cleared,
        _seq: this._seq,
      };
    }

    /** 撤回上一步成功反应；无历史则返回 false */
    undo() {
      if (this.history.length === 0) return false;
      const s = this.history.pop();
      this.board = s.board;
      this.route = s.route;
      this.steps = s.steps;
      this.cleared = s.cleared;
      this._seq = s._seq;
      this.selected = [];
      return true;
    }

    select(instanceId, groupId, index) {
      const mol = this.board.find((m) => m.instanceId === instanceId);
      if (!mol) return { ready: false };
      // 同一实例同一官能团序号再次点击 = 取消
      const existing = this.selected.findIndex(
        (s) => s.instanceId === instanceId && s.groupId === groupId && s.index === index
      );
      if (existing >= 0) {
        this.selected.splice(existing, 1);
        return { ready: false };
      }
      // 同一实例只允许选一个官能团（分子内反应留作后续版本）
      if (this.selected.some((s) => s.instanceId === instanceId)) {
        return { ready: false, message: '先点另一个分子上的官能团。' };
      }
      this.selected.push({ instanceId, groupId, index, substanceId: mol.substanceId });
      if (this.selected.length === 1) {
        return { ready: false, message: '再选一个官能团。' };
      }
      return { ready: true };
    }

    clearSelection() {
      this.selected = [];
    }

    /**
     * 反应成功：消耗两个分子（虚拟试剂不消耗），产物入板，记录路线。
     */
    applySuccess(result, data) {
      this.history.push(this._snapshot());

      const [a, b] = this.selected;
      for (const sel of [a, b]) {
        const mol = this.board.find((m) => m.instanceId === sel.instanceId);
        const sub = data.substanceById[mol.substanceId];
        if (!sub.isVirtual) mol.consumed = true;
      }
      const productInstanceId = `m${++this._seq}`;
      this.board.push({ instanceId: productInstanceId, substanceId: result.productId, consumed: false });

      this.steps += 1;
      this.route.push({
        step: this.steps,
        groups: [a.groupId, b.groupId],
        type: result.reactionType,
        productId: result.productId,
        conditionNote: result.conditionNote,
      });

      this.selected = [];

      if (result.productId === this.target) {
        this.cleared = true;
      }
      return { cleared: this.cleared };
    }
  }

  YS.GameState = GameState;
})();
