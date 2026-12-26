"use strict";

/**
 * 关卡注册表
 * 关卡数据由 js/data/levels.js 通过 register() 写入；
 * 新增关卡可在任意数据脚本里再次 register，无需改动游戏主体。
 */
(function (ChemLab) {
  const list = [];

  ChemLab.levels = {
    register(items) {
      const incoming = Array.isArray(items) ? items : [items];
      incoming.forEach(item => {
        if (!item || !item.id) {
          console.warn("[ChemLab] 关卡缺少 id，已忽略", item);
          return;
        }
        if (list.some(level => level.id === item.id)) {
          console.warn(`[ChemLab] 关卡 ${item.id} 重复注册，已忽略`);
          return;
        }
        list.push(item);
      });
      ChemLab.events.emit("levels:change", { levels: list.slice() });
    },
    list() {
      return list;
    },
    get(index) {
      return list[index];
    },
    find(id) {
      return list.find(level => level.id === id) || null;
    },
    indexOf(id) {
      return list.findIndex(level => level.id === id);
    },
    count() {
      return list.length;
    }
  };
})(window.ChemLab);
