"use strict";

/** 本地进度：通关步数、解锁状态，写入 localStorage 并广播 progress:change。 */
(function (ChemLab) {
  const STORAGE_KEY = "organic-synthesis-progress-v1";
  let data = load();

  function load() {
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

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      return;
    }
    ChemLab.events.emit("progress:change", { completed: data.completed, unlockedAll: data.unlockedAll });
  }

  function isUnlocked(index) {
    const levels = ChemLab.levels.list();
    const level = levels[index];
    if (!level) return false;
    return index === 0 || data.unlockedAll === true ||
      data.completed[level.id] !== undefined ||
      Boolean(data.completed[levels[index - 1].id]);
  }

  function completedCount() {
    return ChemLab.levels.list().filter(level => data.completed[level.id] !== undefined).length;
  }

  ChemLab.progress = {
    isUnlocked,
    completedCount,
    stepsFor(levelId) {
      return data.completed[levelId];
    },
    isUnlockedAll() {
      return data.unlockedAll === true;
    },
    markComplete(levelId, steps) {
      data.completed[levelId] = steps;
      save();
    },
    unmarkComplete(levelId) {
      delete data.completed[levelId];
      save();
    },
    setUnlockedAll(value) {
      data.unlockedAll = value === true;
      save();
    },
    clearAll() {
      data = { completed: {}, unlockedAll: false };
      save();
    },
    raw() {
      return data;
    }
  };
})(window.ChemLab);
