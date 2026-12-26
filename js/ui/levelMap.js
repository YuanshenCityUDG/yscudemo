"use strict";

/** 关卡地图：卡片、已通关计数、继续按钮。 */
(function (ChemLab) {
  ChemLab.ui = ChemLab.ui || {};

  function render() {
    const list = ChemLab.levels.list();
    const progress = ChemLab.progress;
    const grid = document.getElementById("level-grid");
    grid.innerHTML = list.map((level, index) => {
      const unlocked = progress.isUnlocked(index);
      const completedSteps = progress.stepsFor(level.id);
      const completed = completedSteps !== undefined;
      const status = !unlocked ? "尚未解锁" : completed ? `已完成 · ${completedSteps} 步` : "可以挑战";
      return `<button class="level-card${completed ? " completed" : ""}" type="button" data-level="${index}" ${unlocked ? "" : "disabled"}>
        <div class="level-card-top"><span class="level-number">${String(index + 1).padStart(2, "0")}</span><span class="level-status">${status}</span></div>
        <h3>${level.title}</h3><p>${level.description}</p>
        <div class="level-card-bottom"><span>${level.tag}</span><span>${unlocked ? "→" : "·"}</span></div>
      </button>`;
    }).join("");

    const completedCount = progress.completedCount();
    document.getElementById("progress-copy").textContent = `已完成 ${completedCount} / ${list.length} 关`;
    const nextIndex = list.findIndex((level, index) => progress.isUnlocked(index) && progress.stepsFor(level.id) === undefined);
    const continueIndex = nextIndex === -1 ? 0 : nextIndex;
    const continueButton = document.getElementById("continue-button");
    continueButton.dataset.level = String(continueIndex);
    continueButton.innerHTML = `${completedCount ? "继续下一关" : "开始第一关"}<span aria-hidden="true">→</span>`;
  }

  function init() {
    document.getElementById("level-grid").addEventListener("click", event => {
      const card = event.target.closest("[data-level]");
      if (card && !card.disabled) ChemLab.ui.dialogs.openLevel(Number(card.dataset.level));
    });
    document.getElementById("continue-button").addEventListener("click", event => {
      ChemLab.ui.dialogs.openLevel(Number(event.currentTarget.dataset.level));
    });
    document.getElementById("reset-progress").addEventListener("click", () => {
      if (!ChemLab.progress.completedCount() || window.confirm("确定清除全部关卡的本地通关记录吗？")) {
        ChemLab.progress.clearAll();
      }
    });
    ChemLab.events.on("levels:change", render);
    ChemLab.events.on("progress:change", render);
  }

  ChemLab.ui.levelMap = { render, init };
})(window.ChemLab);
