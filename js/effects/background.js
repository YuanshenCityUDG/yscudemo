"use strict";

/** 背景：浮动化学键线式。 */
(function (ChemLab) {
  const BOND_SHAPES = [
    // 苯环
    '<svg viewBox="0 0 140 140"><polygon points="70,16 116,42 116,94 70,120 24,94 24,42"/><circle cx="70" cy="68" r="27"/></svg>',
    // 锯齿碳链
    '<svg viewBox="0 0 140 140"><polyline points="8,98 32,64 56,98 80,64 104,98 128,64"/></svg>',
    // 环与侧链
    '<svg viewBox="0 0 140 140"><polygon points="52,52 80,68 80,100 52,116 24,100 24,68"/><polyline points="80,68 108,52 132,68"/></svg>',
    // 碳碳双键片段
    '<svg viewBox="0 0 140 140"><line x1="16" y1="96" x2="64" y2="36"/><line x1="28" y1="102" x2="76" y2="42"/><line x1="64" y1="36" x2="120" y2="60"/></svg>',
    // 碳碳三键片段
    '<svg viewBox="0 0 140 140"><line x1="26" y1="70" x2="40" y2="70"/><line x1="40" y1="30" x2="40" y2="110"/><line x1="52" y1="30" x2="52" y2="110"/><line x1="64" y1="30" x2="64" y2="110"/><polyline points="78,110 102,80 126,110"/></svg>',
    // 酯基片段
    '<svg viewBox="0 0 140 140"><polyline points="8,92 32,64 56,92"/><line x1="56" y1="92" x2="72" y2="70"/><text x="76" y="58">O</text><line x1="88" y1="66" x2="104" y2="92"/><polyline points="104,92 122,64 136,84"/></svg>',
    // 稠环
    '<svg viewBox="0 0 140 140"><polygon points="46,24 82,44 82,84 46,104 10,84 10,44"/><polygon points="82,44 118,24 132,44 132,84 118,104 82,84"/><circle cx="46" cy="64" r="18"/></svg>',
    // 羟基片段
    '<svg viewBox="0 0 140 140"><polyline points="10,96 34,66 58,96 82,66 100,84"/><text x="104" y="96">OH</text></svg>'
  ];

  const BOND_LAYOUT = [
    { left: 1, top: 8, size: 250, rot: -10, dur: 46, delay: -4, dx: 28, dy: -22 },
    { left: 77, top: 4, size: 280, rot: 12, dur: 52, delay: -12, dx: -30, dy: 26, tone: "cyan" },
    { left: 88, top: 42, size: 205, rot: -6, dur: 40, delay: -20, dx: -24, dy: -30 },
    { left: 4, top: 55, size: 255, rot: 8, dur: 48, delay: -8, dx: 30, dy: 20, tone: "amber" },
    { left: 45, top: 79, size: 220, rot: -14, dur: 44, delay: -16, dx: -26, dy: -24, tone: "cyan" },
    { left: 31, top: 28, size: 160, rot: 18, dur: 36, delay: -2, dx: 18, dy: 24 },
    { left: 66, top: 67, size: 185, rot: -4, dur: 42, delay: -26, dx: -20, dy: -18, tone: "amber" },
    { left: 12, top: 86, size: 195, rot: 14, dur: 50, delay: -30, dx: 24, dy: -20 },
    { left: 91, top: 81, size: 170, rot: -18, dur: 38, delay: -6, dx: -18, dy: 22, tone: "cyan" }
  ];

  function render() {
    const layer = document.getElementById("bg-bonds");
    if (!layer) return;
    layer.innerHTML = BOND_LAYOUT.map((item, index) => {
      const tone = item.tone ? ` bond-${item.tone}` : "";
      return `<div class="bond${tone}" style="left:${item.left}%;top:${item.top}%;width:${item.size}px;--rot:${item.rot}deg;--dur:${item.dur}s;--delay:${item.delay}s;--dx:${item.dx}px;--dy:${item.dy}px">${BOND_SHAPES[index % BOND_SHAPES.length]}</div>`;
    }).join("");
  }

  function init() {
    render();
  }

  ChemLab.background = { init, render };
})(window.ChemLab);
