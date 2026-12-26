"use strict";

/**
 * 关卡数据（唯一需要修改的关卡文件）
 *
 * 字段说明：
 *   id          关卡唯一标识，用于保存进度，请不要与其他关卡重复
 *   title       关卡名
 *   tag         卡片右下角的标签
 *   hint        "full" 前四关提前提示两个位点能否反应；"late" 后四关关闭提示
 *   par         参考步数（开发者面板默认值）
 *   description 关卡说明
 *   target      目标产物的分子 id（见 js/data/molecules.js 的 ChemLab.data.molecules）
 *   starts      起点列表，items 为题板上的起始物质（可重复）
 *
 * 新增关卡：在本文件数组里追加，或新建 js/data/levels-extra.js：
 *   ChemLab.levels.register([{ ... }]);
 * 并在 index.html 中加一行 script。核心游戏文件无需改动。
 */
(function (ChemLab) {
  ChemLab.levels.register([
    {
      id: "aldehyde-two-step", title: "两步抵达", tag: "2 步 · 入门", hint: "full", par: 2,
      description: "用乙烯、水和氧气合成乙醛。先想清楚每一步需要哪两种物质。",
      target: "acetaldehyde",
      starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "oxygen", "bromine", "hbr"] }]
    },
    {
      id: "acid-chain", title: "连续氧化", tag: "3 步 · 多步合成", hint: "full", par: 3,
      description: "从乙烯制取乙酸。题板上有两份氧气，想清楚它们分别用在哪一步。",
      target: "acetic-acid",
      starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "oxygen", "oxygen", "hbr", "hydrogen"] }]
    },
    {
      id: "glycol-chain", title: "两个碳溴键", tag: "3 步 · 卤代烃水解", hint: "full", par: 3,
      description: "以乙烯和溴为原料合成乙二醇。注意：题板上只有两份水。",
      target: "ethylene-glycol",
      starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "bromine", "water", "water", "ethanol", "bromoethane"] }]
    },
    {
      id: "ester-fork", title: "酯化之前", tag: "2–3 步 · 多路线", hint: "full", par: 2,
      description: "合成乙酸乙酯。题板上的溴化氢会让路线变长，也可能把你带偏。",
      target: "ethyl-acetate",
      starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "water", "hbr", "acetic-acid", "oxygen", "hydrogen"] }]
    },
    {
      id: "haloalkane-branch", title: "从溴乙烷出发", tag: "3 步 · 关闭即时判定", hint: "late", par: 3,
      description: "从溴乙烷制取乙酸。从这一关开始，系统不再提前告诉你两个位点能否反应。",
      target: "acetic-acid",
      starts: [{ id: "halo", label: "从溴乙烷出发", items: ["bromoethane", "water", "oxygen", "oxygen", "hydrogen-chloride", "hbr"] }]
    },
    {
      id: "five-step-ester", title: "五步成酯", tag: "5 步 · 路线规划", hint: "late", par: 5,
      description: "只用两份乙烯、两份水和两份氧气合成乙酸乙酯。原料刚好够用，顺序错了就会卡住。",
      target: "ethyl-acetate",
      starts: [{ id: "alkene", label: "从两份乙烯出发", items: ["ethylene", "ethylene", "water", "water", "oxygen", "oxygen", "hydrogen", "hydrogen-chloride"] }]
    },
    {
      id: "vinyl-route", title: "先造单体", tag: "3 步 · 加成与加聚", hint: "late", par: 3,
      description: "用两份乙炔和两份氯化氢制备聚氯乙烯链段。先得到两份单体，再让它们连成链。",
      target: "pvc-segment",
      starts: [{ id: "alkyne", label: "从两份乙炔出发", items: ["acetylene", "acetylene", "hydrogen-chloride", "hydrogen-chloride", "ethanol", "acetic-acid"] }]
    },
    {
      id: "pet-route", title: "自制二元醇", tag: "4 步 · 综合", hint: "late", par: 4,
      description: "从乙烯出发，先自制聚酯所需的二元醇，再与对苯二甲酸缩聚。题板上的溴化氢要慎用。",
      target: "pet-segment",
      starts: [{ id: "alkene", label: "从乙烯出发", items: ["ethylene", "bromine", "water", "water", "terephthalic-acid", "hbr", "oxygen", "hydrogen"] }]
    }
  ]);
})(window.ChemLab);
