"use strict";

/** 启动入口：按依赖顺序初始化各模块，之后通知扩展可以挂载。 */
(function (ChemLab) {
  ChemLab.ui.game.init();
  ChemLab.ui.levelMap.init();
  ChemLab.ui.dialogs.init();
  ChemLab.ui.devPanel.init();
  ChemLab.background.init();
  ChemLab.audio.init();

  ChemLab.ui.game.buildReactionTypes();
  ChemLab.ui.levelMap.render();

  document.getElementById("home-button").addEventListener("click", () => ChemLab.ui.game.goHome());

  document.addEventListener("keydown", event => {
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "d") {
      event.preventDefault();
      ChemLab.ui.devPanel.toggle();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && ChemLab.state.get().selection.length && !document.querySelector("dialog[open]")) {
      ChemLab.ui.game.clearSelection();
    }
  });

  if (location.hash === "#dev") {
    ChemLab.ui.devPanel.open();
  }

  ChemLab.markReady();
})(window.ChemLab);
