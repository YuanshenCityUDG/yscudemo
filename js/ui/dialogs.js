"use strict";

/** 起点弹窗与通关弹窗。 */
(function (ChemLab) {
  ChemLab.ui = ChemLab.ui || {};

  function openLevel(index, force = false) {
    if (!force && !ChemLab.progress.isUnlocked(index)) return;
    const level = ChemLab.levels.get(index);
    if (!level) return;
    document.getElementById("start-kicker").textContent = `LEVEL ${String(index + 1).padStart(2, "0")} / ${level.tag}`;
    document.getElementById("start-title").textContent = level.title;
    document.getElementById("start-description").textContent = level.description;
    document.getElementById("start-target-name").textContent = ChemLab.chemistry.moleculeName(level.target);
    document.getElementById("start-target-structure").innerHTML = ChemLab.ui.structure.render(level.target);
    document.getElementById("start-options").innerHTML = level.starts.map(start => {
      const names = [...new Set(start.items.map(id => ChemLab.chemistry.moleculeName(id)))].join("、");
      return `<button class="start-option" type="button" data-level="${index}" data-start="${start.id}"><span><strong>${start.label}</strong><small>题板物质：${names}</small></span><span>→</span></button>`;
    }).join("");
    const dialog = document.getElementById("start-dialog");
    if (!dialog.open) dialog.showModal();
  }

  function closeStart() {
    const dialog = document.getElementById("start-dialog");
    if (dialog.open) dialog.close();
  }

  function closeWin() {
    const dialog = document.getElementById("win-dialog");
    if (dialog.open) dialog.close();
  }

  function closeAll() {
    ["start-dialog", "win-dialog"].forEach(id => {
      const dialog = document.getElementById(id);
      if (dialog.open) dialog.close();
    });
  }

  function showWin(level, steps) {
    const state = ChemLab.state.get();
    document.getElementById("win-product").textContent = ChemLab.chemistry.moleculeName(level.target);
    document.getElementById("win-copy").textContent = `这条路线由你亲手完成，共使用了 ${steps} 个成功步骤。错误尝试没有计入步数。`;
    document.getElementById("next-level-button").textContent = state.levelIndex === ChemLab.levels.count() - 1 ? "回到练习册 →" : "下一关 →";
    window.setTimeout(() => {
      const dialog = document.getElementById("win-dialog");
      if (!dialog.open) dialog.showModal();
      ChemLab.audio.win();
    }, 450);
  }

  function goNextLevel() {
    const state = ChemLab.state.get();
    const isLast = state.levelIndex === ChemLab.levels.count() - 1;
    closeWin();
    if (isLast) {
      ChemLab.ui.game.goHome();
      return;
    }
    openLevel(state.levelIndex + 1);
  }

  function init() {
    document.getElementById("start-options").addEventListener("click", event => {
      const option = event.target.closest("[data-start]");
      if (option) ChemLab.ui.game.start(Number(option.dataset.level), option.dataset.start);
    });
    document.querySelectorAll("[data-close]").forEach(button => {
      button.addEventListener("click", () => {
        const dialog = document.getElementById(button.dataset.close);
        if (dialog && dialog.open) dialog.close();
      });
    });
    document.getElementById("replay-button").addEventListener("click", () => ChemLab.ui.game.restart());
    document.getElementById("next-level-button").addEventListener("click", goNextLevel);
    document.getElementById("win-home-button").addEventListener("click", () => ChemLab.ui.game.goHome());
  }

  ChemLab.ui.dialogs = { init, openLevel, showWin, closeStart, closeWin, closeAll };
})(window.ChemLab);
