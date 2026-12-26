"use strict";

/**
 * 关卡数据（唯一需要修改的关卡文件）
 *
 * 字段说明：
 *   id          关卡唯一标识，用于保存进度，请不要与其他关卡重复
 *   title       关卡名
 *   tag         卡片右下角的标签
 *   hint        "full" 前四关提前提示两个位点能否反应；"late" 之后各关关闭提示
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
    },
    {
      id: "benzene-nitro-reduce", title: "苯环第一课", tag: "2 步 · 芳香取代与还原", hint: "late", par: 2,
      description: "从苯出发，先取代、再还原，得到苯胺。注意：苯环本身就是一个可点击的反应位点。",
      target: "aniline",
      starts: [{ id: "arene", label: "从苯出发", items: ["benzene", "nitric-acid", "hydrogen", "water", "sulfuric-acid", "oxygen"] }]
    },
    {
      id: "benzene-to-phenol", title: "重氮盐制苯酚", tag: "4 步 · 重氮化", hint: "late", par: 4,
      description: "用硝化、还原、重氮化、水解四步把苯变成苯酚。这是大学有机里制苯酚的经典路线，中间要经过重氮盐。",
      target: "phenol",
      starts: [{ id: "arene", label: "从苯出发", items: ["benzene", "nitric-acid", "hydrogen", "nitrous-acid", "water", "oxygen"] }]
    },
    {
      id: "toluene-to-ester", title: "侧链氧化成酯", tag: "2 步 · 氧化与酯化", hint: "late", par: 2,
      description: "把甲苯的侧链甲基氧化成羧基，再与乙醇酯化。要认准甲苯上真正参与反应的是侧链 C—H，而不是苯环。",
      target: "ethyl-benzoate",
      starts: [{ id: "toluene", label: "从甲苯出发", items: ["toluene", "oxygen", "ethanol", "water", "hydrogen", "nitric-acid"] }]
    },
    {
      id: "benzene-to-tribromophenol", title: "从苯到三溴苯酚", tag: "3 步 · 卤代与水解", hint: "late", par: 3,
      description: "先把苯卤代成氯苯，再水解成苯酚，最后与溴水反应。题板上的氢气会把苯或苯酚带向另一条死路。",
      target: "tribromophenol",
      starts: [{ id: "arene", label: "从苯出发", items: ["benzene", "chlorine", "water", "bromine", "hydrogen", "oxygen"] }]
    },
    {
      id: "aldol-condensation", title: "羟醛缩合", tag: "2 步 · 缩合与消去", hint: "late", par: 2,
      description: "两个乙醛分子发生羟醛缩合，再分子内消去脱水。注意缩合要在两个乙醛分子上各选一个位点，而不是同一分子内。",
      target: "crotonaldehyde",
      starts: [{ id: "aldol", label: "从两份乙醛出发", items: ["acetaldehyde", "acetaldehyde", "water", "oxygen", "hydrogen", "hbr"] }]
    },
    {
      id: "grignard-synthesis", title: "格氏试剂", tag: "2 步 · 加成与消去", hint: "late", par: 2,
      description: "格氏试剂对丙酮的羰基做亲核加成得到叔丁醇，再消去一分子水得到异丁烯。",
      target: "isobutene",
      starts: [{ id: "grignard", label: "从丙酮出发", items: ["acetone", "grignard", "water", "oxygen", "hydrogen"] }]
    },
    {
      id: "acyl-derivatives", title: "羧酸衍生物", tag: "2 步 · 酰氯化与酰胺化", hint: "late", par: 2,
      description: "先把乙酸变成乙酰氯，再与氨反应得到乙酰胺。题板上的水和乙醇会把乙酰氯带偏，想清楚要用哪条路。",
      target: "acetamide",
      starts: [{ id: "acyl", label: "从乙酸出发", items: ["acetic-acid", "phosphorus-pentachloride", "ammonia", "water", "ethanol", "oxygen"] }]
    },
    {
      id: "claisen-condensation", title: "酯缩合", tag: "3 步 · Claisen 缩合", hint: "late", par: 3,
      description: "先用两份乙酸和两份乙醇各自酯化得到两份乙酸乙酯，再让它们发生 Claisen 酯缩合。缩合同样要跨两个分子选位点。",
      target: "ethyl-acetoacetate",
      starts: [{ id: "claisen", label: "从两份乙酸出发", items: ["acetic-acid", "acetic-acid", "ethanol", "ethanol", "water", "oxygen"] }]
    }
  ]);
})(window.ChemLab);
