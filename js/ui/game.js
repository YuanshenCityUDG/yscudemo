"use strict";

/** 游戏页：题板、反应面板、合成路线、反馈与通关判定。 */
(function (ChemLab) {
  ChemLab.ui = ChemLab.ui || {};

  function renderFeedback() {
    const feedback = ChemLab.state.get().feedback;
    const container = document.getElementById("feedback");
    container.className = `feedback ${feedback.type}`;
    document.getElementById("feedback-title").textContent = feedback.title;
    document.getElementById("feedback-text").textContent = feedback.text;
    container.querySelector(".feedback-icon").textContent = feedback.type === "error" ? "!" : feedback.type === "success" ? "✓" : "i";
  }

  function renderBoard() {
    const state = ChemLab.state.get();
    const board = document.getElementById("molecule-board");
    board.innerHTML = state.board.map(item => {
      const molecule = ChemLab.chemistry.molecules[item.moleculeId];
      const selectedSiteIds = state.selection.filter(selected => selected.uid === item.uid).map(selected => selected.siteId);
      const origin = item.bornStep === 0 ? "起始物质" : `第 ${item.bornStep} 步产物`;
      const hasSites = molecule.parts.some(part => part.site);
      return `<article class="molecule-card${selectedSiteIds.length ? " has-selection" : ""}${state.lastProductUid === item.uid ? " is-new" : ""}${hasSites ? "" : " is-inert"}">
        <div class="molecule-meta"><strong>${molecule.name}</strong><span>${origin}</span></div>
        <div class="molecule-formula">${ChemLab.ui.structure.render(item.moleculeId, { interactive: true, uid: item.uid, selectedSiteIds })}</div>
        <div class="molecule-name"><span>${hasSites ? "点击高亮结构选择位点" : "没有可反应的官能团"}</span><i>${String(item.uid).padStart(2, "0")}</i></div>
      </article>`;
    }).join("");
  }

  function renderSelectionSummary() {
    const state = ChemLab.state.get();
    const details = ChemLab.chemistry.getSelectionDetails(state.board, state.selection);
    const slots = [0, 1].map(index => {
      const detail = details[index];
      if (!detail) return `<div class="selection-slot"><span class="slot-number">${index + 1}</span><span>等待选择位点</span></div>`;
      return `<div class="selection-slot filled"><span class="slot-number">${index + 1}</span><span><strong>${detail.site.short}</strong><small>${ChemLab.chemistry.moleculeName(detail.item.moleculeId)} · ${detail.site.label}</small></span></div>`;
    }).join("");
    document.getElementById("selection-summary").innerHTML = slots;
    document.querySelectorAll(".reaction-type").forEach(button => {
      button.disabled = details.length !== 2;
    });
  }

  function renderRoute() {
    const state = ChemLab.state.get();
    const list = document.getElementById("route-list");
    list.innerHTML = state.steps.map((step, index) => `<li class="route-step">
      <span class="route-step-index">${index + 1}</span>
      <div class="route-step-head"><strong>${step.product}</strong><span>${step.type}反应</span></div>
      <p class="route-equation">${step.equation}</p>
      <p class="route-condition">${step.condition}</p>
    </li>`).join("");
    document.getElementById("route-empty").hidden = state.steps.length > 0;
    document.getElementById("route-count").textContent = `${state.steps.length} STEPS`;
    document.getElementById("step-count").textContent = String(state.steps.length);
    document.getElementById("undo-button").disabled = state.history.length === 0;
    list.scrollTop = list.scrollHeight;
  }

  function render() {
    const state = ChemLab.state.get();
    if (state.levelIndex === null) return;
    const level = ChemLab.levels.get(state.levelIndex);
    document.getElementById("level-kicker").textContent = `LEVEL ${String(state.levelIndex + 1).padStart(2, "0")} / ${level.tag}`;
    document.getElementById("level-title").textContent = level.title;
    document.getElementById("target-name").textContent = ChemLab.chemistry.moleculeName(level.target);
    document.getElementById("target-structure").innerHTML = ChemLab.ui.structure.render(level.target);
    document.getElementById("start-label").textContent = `起点：${state.start.label}`;
    renderFeedback();
    renderBoard();
    renderSelectionSummary();
    renderRoute();
  }

  function buildReactionTypes() {
    document.getElementById("reaction-types").innerHTML = ChemLab.chemistry.reactionTypes
      .map(type => `<button class="reaction-type" type="button" data-type="${type}" disabled>${type}反应</button>`)
      .join("");
  }

  function selectSite(uid, siteId) {
    const result = ChemLab.state.select(uid, siteId);
    const state = ChemLab.state.get();
    if (result.status === "removed") {
      ChemLab.state.setFeedback("neutral",
        result.count ? "再选一个官能团或关键键" : "先选择一个反应位点",
        result.count ? "可以在同一分子内选择，也可以选择另一个分子。" : "点击结构式中浅绿色高亮的区域，开始这一步反应。");
      render();
      return;
    }
    if (result.status === "full") {
      ChemLab.state.setFeedback("neutral", "已经选满两个位点", "请先判断反应类型，或点击已选位点取消选择。");
      renderFeedback();
      return;
    }

    const level = ChemLab.levels.get(state.levelIndex);
    if (result.count === 1) {
      ChemLab.state.setFeedback("neutral", "再选一个官能团或关键键", "可以在同一分子内选择，也可以选择另一个分子。");
    } else if (level.hint === "late") {
      ChemLab.state.setFeedback("neutral", "两个位点已选好", "自己判断这一步能否发生反应、属于哪一类。本关不会提前提示。");
    } else {
      const rules = ChemLab.chemistry.getMatchingRules(state.board, state.selection);
      if (rules.length) {
        ChemLab.state.setFeedback("neutral", "两个位点已就绪", "在反应面板中判断这一步属于哪一类反应。");
      } else {
        ChemLab.state.setFeedback("error", "这两个反应位点之间不发生反应", "可以换一对位点，或选择一种反应类型进行验证；本次尝试不计步数。");
      }
    }
    render();
  }

  function clearSelection(message = true) {
    ChemLab.state.clearSelection();
    if (message) ChemLab.state.setFeedback("neutral", "先选择一个反应位点", "点击结构式中浅绿色高亮的区域，开始这一步反应。");
    render();
  }

  function attemptReaction(type) {
    const state = ChemLab.state.get();
    if (state.selection.length !== 2) return;
    const details = ChemLab.chemistry.getSelectionDetails(state.board, state.selection);
    const matchingRules = ChemLab.chemistry.getMatchingRules(state.board, state.selection);
    if (!matchingRules.length) {
      ChemLab.state.setFeedback("error", "这两个反应位点之间不发生反应", "题板保持原样。换一对位点再试试，本次尝试不计步数。");
      ChemLab.audio.error();
      renderFeedback();
      return;
    }
    const rule = matchingRules.find(item => item.type === type);
    if (!rule) {
      ChemLab.state.setFeedback("error", `这一步不是${type}反应，再想想`, "两个位点仍然保留，题板和已有路线都没有改变。 ");
      ChemLab.audio.error();
      renderFeedback();
      return;
    }

    ChemLab.state.commitReaction(rule, details);
    const nextState = ChemLab.state.get();
    const level = ChemLab.levels.get(nextState.levelIndex);
    const productName = ChemLab.chemistry.moleculeName(rule.product);
    ChemLab.state.setFeedback("success", `${type}反应成立`, `生成了${productName}。教材条件已补充到左侧路线记录中。`);
    ChemLab.audio.success();
    render();
    ChemLab.events.emit("step:success", {
      levelId: level.id,
      level,
      steps: nextState.steps.length,
      step: nextState.steps[nextState.steps.length - 1],
      product: productName
    });

    if (nextState.board.some(item => item.moleculeId === level.target)) {
      completeLevel(level);
    }
  }

  function completeLevel(level) {
    const state = ChemLab.state.get();
    const steps = state.steps.length;
    ChemLab.progress.markComplete(level.id, steps);
    ChemLab.ui.dialogs.showWin(level, steps);
    ChemLab.events.emit("level:complete", {
      levelId: level.id,
      level,
      steps,
      route: state.steps.map(step => ({ ...step }))
    });
  }

  function undoStep() {
    if (!ChemLab.state.undo()) return;
    ChemLab.state.setFeedback("neutral", "已撤回上一个成功步骤", "物质和路线都已恢复到反应前，可以重新选择。 ");
    render();
  }

  function start(levelIndex, startId) {
    const level = ChemLab.levels.get(levelIndex);
    if (!level) return;
    const start = level.starts.find(item => item.id === startId);
    if (!start) return;
    ChemLab.state.reset(levelIndex, start);
    ChemLab.ui.dialogs.closeStart();
    ChemLab.ui.dialogs.closeWin();
    document.getElementById("level-screen").hidden = true;
    document.getElementById("game-screen").hidden = false;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    ChemLab.events.emit("game:start", { index: levelIndex, level });
  }

  function restart() {
    const state = ChemLab.state.get();
    if (state.levelIndex === null || !state.start) return;
    start(state.levelIndex, state.start.id);
  }

  function goHome() {
    ChemLab.ui.dialogs.closeStart();
    ChemLab.ui.dialogs.closeWin();
    document.getElementById("game-screen").hidden = true;
    document.getElementById("level-screen").hidden = false;
    ChemLab.ui.levelMap.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    document.getElementById("molecule-board").addEventListener("click", event => {
      const site = event.target.closest(".formula-site[data-uid]");
      if (site) selectSite(Number(site.dataset.uid), site.dataset.site);
    });
    document.getElementById("reaction-types").addEventListener("click", event => {
      const button = event.target.closest("[data-type]");
      if (button && !button.disabled) attemptReaction(button.dataset.type);
    });
    document.getElementById("clear-selection").addEventListener("click", () => clearSelection());
    document.getElementById("undo-button").addEventListener("click", undoStep);
    document.getElementById("restart-button").addEventListener("click", restart);
    document.getElementById("back-button").addEventListener("click", goHome);
  }

  ChemLab.ui.game = {
    init,
    render,
    start,
    restart,
    goHome,
    clearSelection,
    buildReactionTypes
  };
})(window.ChemLab);
