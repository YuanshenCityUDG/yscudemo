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
        <button class="dev-answer" type="button" data-dev-answer>答案</button>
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

  function showAnswer(index) {
    const level = ChemLab.levels.get(index);
    if (!level) return;
    const solution = (ChemLab.solutions && ChemLab.solutions[level.id]) || [];
    const byId = id => ChemLab.chemistry.reactions.find(reaction => reaction.id === id);

    document.getElementById("answer-kicker").textContent = `LEVEL ${String(index + 1).padStart(2, "0")} / ${level.tag}`;
    document.getElementById("answer-title").textContent = level.title;
    const start = level.starts[0];
    const startNames = start ? [...new Set(start.items.map(id => ChemLab.chemistry.moleculeName(id)))].join("、") : "";
    document.getElementById("answer-start").textContent = `起点：${start ? start.label : "—"}（${startNames}）→ 目标：${ChemLab.chemistry.moleculeName(level.target)}`;

    const list = document.getElementById("answer-route");
    list.innerHTML = solution.map((rid, i) => {
      const reaction = byId(rid);
      if (!reaction) return "";
      const product = ChemLab.utils.escapeHTML(ChemLab.chemistry.moleculeName(reaction.product));
      const type = ChemLab.utils.escapeHTML(reaction.type);
      const equation = ChemLab.utils.escapeHTML(reaction.equation);
      const condition = ChemLab.utils.escapeHTML(reaction.condition);
      return `<li class="route-step">
        <span class="route-step-index">${i + 1}</span>
        <div class="route-step-head"><strong>${product}</strong><span>${type}反应</span></div>
        <p class="route-equation">${equation}</p>
        <p class="route-condition">${condition}</p>
      </li>`;
    }).join("");
    document.getElementById("answer-par").textContent = `参考路线 · 共 ${solution.length} 步`;

    const dialog = document.getElementById("answer-dialog");
    if (dialog && !dialog.open) dialog.showModal();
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
      const enterButton = event.target.closest("[data-dev-enter]");
      if (enterButton) {
        const index = Number(enterButton.closest("[data-level]").dataset.level);
        document.getElementById("dev-dialog").close();
        ChemLab.ui.dialogs.openLevel(index, true);
        return;
      }
      const answerButton = event.target.closest("[data-dev-answer]");
      if (answerButton) {
        showAnswer(Number(answerButton.closest("[data-level]").dataset.level));
      }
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
