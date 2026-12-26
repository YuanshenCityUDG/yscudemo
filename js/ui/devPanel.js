"use strict";

/** 开发者面板：Ctrl + Shift + D 或地址栏 #dev 打开。 */
(function (ChemLab) {
  ChemLab.ui = ChemLab.ui || {};

  function render() {
    const list = ChemLab.levels.list();
    document.getElementById("dev-level-list").innerHTML = list.map((level, index) => {
      const saved = ChemLab.progress.stepsFor(level.id);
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

    const unlockedAll = ChemLab.progress.isUnlockedAll();
    const unlockButton = document.getElementById("dev-unlock-all");
    unlockButton.classList.toggle("active", unlockedAll);
    unlockButton.textContent = unlockedAll ? "取消全解锁" : "全部解锁";
  }

  function open() {
    render();
    const dialog = document.getElementById("dev-dialog");
    if (!dialog.open) dialog.showModal();
  }

  function toggle() {
    const dialog = document.getElementById("dev-dialog");
    if (dialog.open) {
      dialog.close();
      return;
    }
    open();
  }

  function init() {
    const list = document.getElementById("dev-level-list");

    list.addEventListener("change", event => {
      const row = event.target.closest("[data-level]");
      if (!row) return;
      const level = ChemLab.levels.get(Number(row.dataset.level));
      const completeBox = row.querySelector("[data-dev-complete]");
      const stepsInput = row.querySelector("[data-dev-steps]");
      const value = Math.floor(Number(stepsInput.value));
      if (event.target === completeBox) {
        if (completeBox.checked) {
          ChemLab.progress.markComplete(level.id, value >= 1 ? value : level.par);
        } else {
          ChemLab.progress.unmarkComplete(level.id);
        }
      } else if (event.target === stepsInput && completeBox.checked) {
        ChemLab.progress.markComplete(level.id, value >= 1 ? value : level.par);
      }
      render();
    });

    list.addEventListener("click", event => {
      const button = event.target.closest("[data-dev-enter]");
      if (!button) return;
      const index = Number(button.closest("[data-level]").dataset.level);
      document.getElementById("dev-dialog").close();
      ChemLab.ui.dialogs.openLevel(index, true);
    });

    document.getElementById("dev-complete-all").addEventListener("click", () => {
      ChemLab.levels.list().forEach(level => {
        if (ChemLab.progress.stepsFor(level.id) === undefined) {
          ChemLab.progress.markComplete(level.id, level.par);
        }
      });
      render();
    });

    document.getElementById("dev-unlock-all").addEventListener("click", () => {
      ChemLab.progress.setUnlockedAll(!ChemLab.progress.isUnlockedAll());
      render();
    });

    document.getElementById("dev-clear-all").addEventListener("click", () => {
      ChemLab.progress.clearAll();
      render();
    });
  }

  ChemLab.ui.devPanel = { init, render, open, toggle };
})(window.ChemLab);
