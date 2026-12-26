"use strict";

/**
 * ChemLab 全局命名空间
 * 所有模块挂载在 window.ChemLab 下，按 index.html 中的 script 顺序加载。
 * 扩展（排行榜等）只需在加载后使用 ChemLab.events / ChemLab.onReady，无需改动核心文件。
 */
window.ChemLab = window.ChemLab || {};

(function (ChemLab) {
  const eventHandlers = new Map();
  const readyCallbacks = [];
  let uidCounter = 1;

  ChemLab.events = {
    on(name, handler) {
      if (typeof handler !== "function") return () => {};
      if (!eventHandlers.has(name)) eventHandlers.set(name, []);
      eventHandlers.get(name).push(handler);
      return () => ChemLab.events.off(name, handler);
    },
    off(name, handler) {
      const handlers = eventHandlers.get(name);
      if (!handlers) return;
      const index = handlers.indexOf(handler);
      if (index >= 0) handlers.splice(index, 1);
    },
    emit(name, payload) {
      const handlers = eventHandlers.get(name);
      if (!handlers) return;
      handlers.slice().forEach(handler => {
        try {
          handler(payload);
        } catch (error) {
          console.error(`[ChemLab] 事件 ${name} 的处理函数出错`, error);
        }
      });
    }
  };

  ChemLab.utils = {
    escapeHTML(value) {
      return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
    },
    nextUid() {
      return uidCounter++;
    }
  };

  ChemLab.ready = false;

  /** 主程序初始化完成后执行；扩展脚本可安全挂载界面与事件。 */
  ChemLab.onReady = function (callback) {
    if (typeof callback !== "function") return;
    if (ChemLab.ready) {
      callback(ChemLab);
      return;
    }
    readyCallbacks.push(callback);
  };

  ChemLab.markReady = function () {
    ChemLab.ready = true;
    readyCallbacks.splice(0).forEach(callback => {
      try {
        callback(ChemLab);
      } catch (error) {
        console.error("[ChemLab] 扩展初始化失败", error);
      }
    });
  };
})(window.ChemLab);
