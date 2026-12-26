"use strict";

/**
 * 反应类型与反应规则数据。
 * scope 为 inter 时按两个分子的位点匹配，为 intra 时按同一分子的两个位点匹配。
 */
(function (ChemLab) {
  const data = ChemLab.data = ChemLab.data || {};

  data.reactionTypes = ["取代", "加成", "消去", "氧化", "还原", "酯化", "水解", "缩合", "缩聚", "加聚", "重氮化"];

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
    },
    {
      id: "benzene-nitration", type: "取代", scope: "inter",
      a: { molecule: "benzene", site: "arene" }, b: { molecule: "nitric-acid", site: "hno3" },
      product: "nitrobenzene", condition: "浓硫酸、50–60℃",
      equation: "C₆H₆ + HNO₃ → C₆H₅NO₂"
    },
    {
      id: "benzene-chlorination", type: "取代", scope: "inter",
      a: { molecule: "benzene", site: "arene" }, b: { molecule: "chlorine", site: "cl-cl" },
      product: "chlorobenzene", condition: "FeCl₃ 催化",
      equation: "C₆H₆ + Cl₂ → C₆H₅Cl"
    },
    {
      id: "benzene-sulfonation", type: "取代", scope: "inter",
      a: { molecule: "benzene", site: "arene" }, b: { molecule: "sulfuric-acid", site: "h2so4" },
      product: "benzenesulfonic-acid", condition: "加热",
      equation: "C₆H₆ + H₂SO₄ → C₆H₅SO₃H"
    },
    {
      id: "phenol-bromination", type: "取代", scope: "inter",
      a: { molecule: "phenol", site: "arene" }, b: { molecule: "bromine", site: "br-br" },
      product: "tribromophenol", condition: "溴水、常温",
      equation: "C₆H₅OH + Br₂ → C₆H₂Br₃OH"
    },
    {
      id: "acetic-acid-acyl-chlorination", type: "取代", scope: "inter",
      a: { molecule: "acetic-acid", site: "cooh" }, b: { molecule: "phosphorus-pentachloride", site: "pcl5" },
      product: "acetyl-chloride", condition: "常温",
      equation: "CH₃COOH + PCl₅ → CH₃COCl"
    },
    {
      id: "acetyl-chloride-amination", type: "取代", scope: "inter",
      a: { molecule: "acetyl-chloride", site: "co-cl" }, b: { molecule: "ammonia", site: "nh" },
      product: "acetamide", condition: "常温",
      equation: "CH₃COCl + NH₃ → CH₃CONH₂"
    },
    {
      id: "acetyl-chloride-alcoholysis", type: "取代", scope: "inter",
      a: { molecule: "acetyl-chloride", site: "co-cl" }, b: { molecule: "ethanol", site: "oh" },
      product: "ethyl-acetate", condition: "常温",
      equation: "CH₃COCl + C₂H₅OH → CH₃COOC₂H₅"
    },
    {
      id: "benzene-hydrogenation", type: "加成", scope: "inter",
      a: { molecule: "benzene", site: "arene" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "cyclohexane", condition: "Ni、加热、加压",
      equation: "C₆H₆ + 3H₂ → C₆H₁₂"
    },
    {
      id: "phenol-hydrogenation", type: "加成", scope: "inter",
      a: { molecule: "phenol", site: "arene" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "cyclohexanol", condition: "Ni、加热、加压",
      equation: "C₆H₅OH + 3H₂ → C₆H₁₁OH"
    },
    {
      id: "acetone-grignard", type: "加成", scope: "inter",
      a: { molecule: "acetone", site: "c=o" }, b: { molecule: "grignard", site: "c-mgbr" },
      product: "tert-butanol", condition: "无水乙醚、后酸化",
      equation: "CH₃COCH₃ + CH₃MgBr → (CH₃)₃COH"
    },
    {
      id: "nitrobenzene-reduction", type: "还原", scope: "inter",
      a: { molecule: "nitrobenzene", site: "no2" }, b: { molecule: "hydrogen", site: "h-h" },
      product: "aniline", condition: "Fe/HCl 或 H₂/Ni、加热",
      equation: "C₆H₅NO₂ + H₂ → C₆H₅NH₂"
    },
    {
      id: "toluene-oxidation", type: "氧化", scope: "inter",
      a: { molecule: "toluene", site: "ar-ch" }, b: { molecule: "oxygen", site: "o=o" },
      product: "benzoic-acid", condition: "酸性 KMnO₄、加热",
      equation: "C₆H₅CH₃ + O₂ → C₆H₅COOH"
    },
    {
      id: "benzoic-acid-esterification", type: "酯化", scope: "inter",
      a: { molecule: "benzoic-acid", site: "cooh" }, b: { molecule: "ethanol", site: "oh" },
      product: "ethyl-benzoate", condition: "浓硫酸、加热",
      equation: "C₆H₅COOH + C₂H₅OH → C₆H₅COOC₂H₅"
    },
    {
      id: "diazonium-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "benzene-diazonium", site: "diazonium" }, b: { molecule: "water", site: "h-oh" },
      product: "phenol", condition: "加热",
      equation: "C₆H₅N₂⁺ + H₂O → C₆H₅OH"
    },
    {
      id: "chlorobenzene-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "chlorobenzene", site: "ar-cl" }, b: { molecule: "water", site: "h-oh" },
      product: "phenol", condition: "NaOH、高温高压",
      equation: "C₆H₅Cl + H₂O → C₆H₅OH"
    },
    {
      id: "acetyl-chloride-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "acetyl-chloride", site: "co-cl" }, b: { molecule: "water", site: "h-oh" },
      product: "acetic-acid", condition: "常温",
      equation: "CH₃COCl + H₂O → CH₃COOH"
    },
    {
      id: "acetamide-hydrolysis", type: "水解", scope: "inter",
      a: { molecule: "acetamide", site: "amide" }, b: { molecule: "water", site: "h-oh" },
      product: "acetic-acid", condition: "稀酸或碱、加热",
      equation: "CH₃CONH₂ + H₂O → CH₃COOH"
    },
    {
      id: "aniline-diazotization", type: "重氮化", scope: "inter",
      a: { molecule: "aniline", site: "nh2" }, b: { molecule: "nitrous-acid", site: "hno2" },
      product: "benzene-diazonium", condition: "0–5℃、HCl",
      equation: "C₆H₅NH₂ + HNO₂ → C₆H₅N₂⁺"
    },
    {
      id: "acetaldehyde-aldol", type: "缩合", scope: "inter",
      a: { molecule: "acetaldehyde", site: "alpha-ch" }, b: { molecule: "acetaldehyde", site: "cho" },
      product: "aldol", condition: "稀碱、加热",
      equation: "2 CH₃CHO → CH₃CH(OH)CH₂CHO"
    },
    {
      id: "ethyl-acetate-claisen", type: "缩合", scope: "inter",
      a: { molecule: "ethyl-acetate", site: "alpha-ch" }, b: { molecule: "ethyl-acetate", site: "ester" },
      product: "ethyl-acetoacetate", condition: "强碱（NaOC₂H₅）、加热",
      equation: "2 CH₃COOC₂H₅ → CH₃COCH₂COOC₂H₅"
    },
    {
      id: "aldol-dehydration", type: "消去", scope: "intra", molecule: "aldol", sites: ["oh", "beta-ch"],
      product: "crotonaldehyde", condition: "浓硫酸、加热",
      equation: "CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO"
    },
    {
      id: "tert-butanol-dehydration", type: "消去", scope: "intra", molecule: "tert-butanol", sites: ["oh", "beta-ch"],
      product: "isobutene", condition: "浓硫酸、加热",
      equation: "(CH₃)₃COH → (CH₃)₂C=CH₂"
    }
  ];
})(window.ChemLab);
