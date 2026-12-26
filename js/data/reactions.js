"use strict";

/**
 * 反应类型与反应规则数据。
 * scope 为 inter 时按两个分子的位点匹配，为 intra 时按同一分子的两个位点匹配。
 */
(function (ChemLab) {
  const data = ChemLab.data = ChemLab.data || {};

  data.reactionTypes = ["取代", "加成", "消去", "氧化", "还原", "酯化", "水解", "缩聚", "加聚"];

  data.reactions = [
    {
      id: "ethylene-hydration", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "催化剂、加热、加压",
      equation: "CH₂=CH₂ + H₂O → CH₃CH₂OH"
    },
    {
      id: "ethylene-hbr-addition", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethane", condition: "催化剂、加热",
      equation: "CH₂=CH₂ + HBr → CH₃CH₂Br"
    },
    {
      id: "ethanol-elimination", type: "消去", scope: "intra", molecule: "ethanol", sites: ["oh", "beta-ch"],
      product: "ethylene", condition: "浓硫酸、170℃",
      equation: "CH₃CH₂OH → CH₂=CH₂↑"
    },
    {
      id: "bromoethane-substitution", type: "取代", scope: "inter",
      a: { molecule: "bromoethane", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "NaOH 水溶液、加热",
      equation: "CH₃CH₂Br + H₂O → CH₃CH₂OH"
    },
    {
      id: "bromoethane-elimination", type: "消去", scope: "intra", molecule: "bromoethane", sites: ["c-br", "beta-ch"],
      product: "ethylene", condition: "NaOH 醇溶液、加热",
      equation: "CH₃CH₂Br → CH₂=CH₂↑"
    },
    {
      id: "ethanol-substitution", type: "取代", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethane", condition: "加热",
      equation: "CH₃CH₂OH + HBr → CH₃CH₂Br"
    },
    {
      id: "ethanol-oxidation", type: "氧化", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "oxygen", site: "o=o" },
      product: "acetaldehyde", condition: "Cu 或 Ag、加热",
      equation: "CH₃CH₂OH + O₂ → CH₃CHO"
    },
    {
      id: "acetaldehyde-oxidation", type: "氧化", scope: "inter",
      a: { molecule: "acetaldehyde", site: "cho" }, b: { molecule: "oxygen", site: "o=o" },
      product: "acetic-acid", condition: "催化剂、加热",
      equation: "CH₃CHO + O₂ → CH₃COOH"
    },
    {
      id: "acetaldehyde-reduction", type: "还原", scope: "inter",
      a: { molecule: "acetaldehyde", site: "cho" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "ethanol", condition: "Ni、加热",
      equation: "CH₃CHO + H₂ → CH₃CH₂OH"
    },
    {
      id: "esterification", type: "酯化", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "acetic-acid", site: "cooh" },
      product: "ethyl-acetate", condition: "浓硫酸、加热",
      equation: "CH₃COOH + CH₃CH₂OH → CH₃COOCH₂CH₃"
    },
    {
      id: "ester-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "ethyl-acetate", site: "ester" }, b: { molecule: "water", site: "h-oh" },
      product: "acetic-acid", condition: "稀硫酸、加热",
      equation: "CH₃COOCH₂CH₃ + H₂O → CH₃COOH"
    },
    {
      id: "pvc-polymerization", type: "加聚", scope: "inter",
      a: { molecule: "vinyl-chloride", site: "c=c" }, b: { molecule: "vinyl-chloride", site: "c=c" },
      product: "pvc-segment", condition: "引发剂、加热、加压",
      equation: "2 CH₂=CHCl → 聚氯乙烯链段（示意）"
    },
    {
      id: "pe-polymerization", type: "加聚", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "ethylene", site: "c=c" },
      product: "pe-segment", condition: "催化剂、加热、加压",
      equation: "2 CH₂=CH₂ → 聚乙烯链段（示意）"
    },
    {
      id: "pet-polymerization", type: "缩聚", scope: "inter",
      a: { molecule: "ethylene-glycol", site: "oh" }, b: { molecule: "terephthalic-acid", site: "cooh" },
      product: "pet-segment", condition: "催化剂、加热",
      equation: "乙二醇 + 对苯二甲酸 → 聚酯链段（示意）"
    },
    {
      id: "ethylene-bromination", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "bromine", site: "br-br" },
      product: "dibromoethane", condition: "溴水、常温",
      equation: "CH₂=CH₂ + Br₂ → BrCH₂CH₂Br"
    },
    {
      id: "dibromoethane-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "dibromoethane", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "bromoethanol", condition: "NaOH 水溶液、加热",
      equation: "BrCH₂CH₂Br + H₂O → BrCH₂CH₂OH"
    },
    {
      id: "bromoethanol-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "bromoethanol", site: "c-br" }, b: { molecule: "water", site: "h-oh" },
      product: "ethylene-glycol", condition: "NaOH 水溶液、加热",
      equation: "BrCH₂CH₂OH + H₂O → HOCH₂CH₂OH"
    },
    {
      id: "acetylene-hydrochlorination", type: "加成", scope: "inter",
      a: { molecule: "acetylene", site: "c≡c" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "vinyl-chloride", condition: "催化剂、加热",
      equation: "CH≡CH + HCl → CH₂=CHCl"
    },
    {
      id: "ethylene-hydrogenation", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "ethane", condition: "Ni、加热",
      equation: "CH₂=CH₂ + H₂ → CH₃CH₃"
    },
    {
      id: "ethylene-hydrochlorination", type: "加成", scope: "inter",
      a: { molecule: "ethylene", site: "c=c" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "chloroethane", condition: "催化剂、加热",
      equation: "CH₂=CH₂ + HCl → CH₃CH₂Cl"
    },
    {
      id: "chloroethane-hydrolysis", type: "取代", scope: "inter",
      a: { molecule: "chloroethane", site: "c-cl" }, b: { molecule: "water", site: "h-oh" },
      product: "ethanol", condition: "NaOH 水溶液、加热",
      equation: "CH₃CH₂Cl + H₂O → CH₃CH₂OH"
    },
    {
      id: "chloroethane-elimination", type: "消去", scope: "intra", molecule: "chloroethane", sites: ["c-cl", "beta-ch"],
      product: "ethylene", condition: "NaOH 醇溶液、加热",
      equation: "CH₃CH₂Cl → CH₂=CH₂↑"
    },
    {
      id: "ethanol-chlorination", type: "取代", scope: "inter",
      a: { molecule: "ethanol", site: "oh" }, b: { molecule: "hydrogen-chloride", site: "h-cl" },
      product: "chloroethane", condition: "加热",
      equation: "CH₃CH₂OH + HCl → CH₃CH₂Cl"
    },
    {
      id: "glycol-hydrobromination", type: "取代", scope: "inter",
      a: { molecule: "ethylene-glycol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "bromoethanol", condition: "加热",
      equation: "HOCH₂CH₂OH + HBr → BrCH₂CH₂OH"
    },
    {
      id: "bromoethanol-hydrobromination", type: "取代", scope: "inter",
      a: { molecule: "bromoethanol", site: "oh" }, b: { molecule: "hbr", site: "h-br" },
      product: "dibromoethane", condition: "加热",
      equation: "BrCH₂CH₂OH + HBr → BrCH₂CH₂Br"
    }
  ];
})(window.ChemLab);
