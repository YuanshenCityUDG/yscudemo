"use strict";

/**
 * 分子与反应位点数据。
 * parts 同时描述结构式片段和可点击位点；kind 用于同类位点的规则匹配。
 */
(function (ChemLab) {
  const data = ChemLab.data = ChemLab.data || {};

  data.siteInfo = {
    "c=c": { label: "碳碳双键", short: "C=C" },
    "h-oh": { label: "水分子中的 H—OH 键", short: "H—OH" },
    "oh": { label: "羟基 —OH", short: "—OH" },
    "beta-ch": { label: "β-C—H 键", short: "β-C—H" },
    "c-br": { label: "碳溴键 C—Br", short: "C—Br" },
    "h-br": { label: "H—Br 键", short: "H—Br" },
    "o=o": { label: "O=O 键", short: "O=O" },
    "cho": { label: "醛基 —CHO", short: "—CHO" },
    "cooh": { label: "羧基 —COOH", short: "—COOH" },
    "h-h": { label: "H—H 键", short: "H—H" },
    "ester": { label: "酯基 —COO—", short: "—COO—" },
    "br-br": { label: "溴分子中的 Br—Br 键", short: "Br—Br" },
    "c≡c": { label: "碳碳三键", short: "C≡C" },
    "h-cl": { label: "H—Cl 键", short: "H—Cl" },
    "c-cl": { label: "碳氯键 C—Cl", short: "C—Cl" },
    "arene": { label: "苯环 C—H 键", short: "Ar—H" },
    "ar-ch": { label: "苄位 C—H 键（甲苯侧链）", short: "Ar—CH₃" },
    "ar-cl": { label: "苯环上的 C—Cl 键", short: "Ar—Cl" },
    "ph-oh": { label: "酚羟基 —OH", short: "Ph—OH" },
    "no2": { label: "硝基 —NO₂", short: "—NO₂" },
    "nh2": { label: "氨基 —NH₂", short: "—NH₂" },
    "nh": { label: "氨分子中的 N—H 键", short: "N—H" },
    "c=o": { label: "羰基 C=O", short: "C=O" },
    "alpha-ch": { label: "α-C—H 键（羰基 α 位）", short: "α-C—H" },
    "c-mgbr": { label: "C—MgBr 键", short: "C—MgBr" },
    "co-cl": { label: "酰氯 —COCl", short: "—COCl" },
    "amide": { label: "酰胺基 —CONH₂", short: "—CONH₂" },
    "hno3": { label: "硝酸中的 O—NO₂ 键", short: "HO—NO₂" },
    "h2so4": { label: "硫酸中的 S—O 键", short: "HO—SO₂H" },
    "hno2": { label: "亚硝酸中的 O—N 键", short: "HNO₂" },
    "cl-cl": { label: "氯分子中的 Cl—Cl 键", short: "Cl—Cl" },
    "pcl5": { label: "五氯化磷中的 P—Cl 键", short: "PCl₅" },
    "diazonium": { label: "重氮基 —N₂⁺", short: "—N₂⁺" }
  };

  data.molecules = {
    ethylene: {
      name: "乙烯",
      parts: [{ text: "CH₂=CH₂", site: "c=c" }]
    },
    water: {
      name: "水",
      parts: [{ text: "H—OH", site: "h-oh" }]
    },
    ethanol: {
      name: "乙醇",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh" }
      ]
    },
    bromoethane: {
      name: "溴乙烷",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "Br", site: "c-br" }
      ]
    },
    hbr: {
      name: "溴化氢",
      parts: [{ text: "H—Br", site: "h-br" }]
    },
    oxygen: {
      name: "氧气",
      parts: [{ text: "O=O", site: "o=o" }]
    },
    hydrogen: {
      name: "氢气",
      parts: [{ text: "H—H", site: "h-h" }]
    },
    acetaldehyde: {
      name: "乙醛",
      parts: [{ text: "CH₃", site: "alpha-ch" }, { text: "—" }, { text: "CHO", site: "cho" }]
    },
    "acetic-acid": {
      name: "乙酸",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "COOH", site: "cooh" }]
    },
    "ethyl-acetate": {
      name: "乙酸乙酯",
      parts: [{ text: "CH₃", site: "alpha-ch" }, { text: "—" }, { text: "COO", site: "ester" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₃" }]
    },
    "vinyl-chloride": {
      name: "氯乙烯",
      parts: [{ text: "CH₂=CHCl", site: "c=c" }]
    },
    "pvc-segment": {
      name: "聚氯乙烯链段",
      compact: true,
      parts: [{ text: "…—CH₂—CHCl—CH₂—CHCl—…" }]
    },
    "pe-segment": {
      name: "聚乙烯链段",
      compact: true,
      parts: [{ text: "…—CH₂—CH₂—CH₂—CH₂—…" }]
    },
    "ethylene-glycol": {
      name: "乙二醇",
      parts: [
        { text: "OH", site: "oh-1", kind: "oh" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh-2", kind: "oh" }
      ]
    },
    "terephthalic-acid": {
      name: "对苯二甲酸",
      parts: [
        { text: "HOOC", site: "cooh-1", kind: "cooh" }, { text: "—" }, { ring: true }, { text: "—" }, { text: "COOH", site: "cooh-2", kind: "cooh" }
      ]
    },
    "pet-segment": {
      name: "聚酯链段",
      compact: true,
      parts: [{ text: "…—O—CH₂—CH₂—O—CO—" }, { ring: true }, { text: "—CO—…" }]
    },
    bromine: {
      name: "溴",
      parts: [{ text: "Br—Br", site: "br-br" }]
    },
    "dibromoethane": {
      name: "1,2-二溴乙烷",
      parts: [
        { text: "Br", site: "c-br-1", kind: "c-br" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "Br", site: "c-br-2", kind: "c-br" }
      ]
    },
    "bromoethanol": {
      name: "2-溴乙醇",
      parts: [
        { text: "Br", site: "c-br", kind: "c-br" }, { text: "CH₂" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "OH", site: "oh" }
      ]
    },
    acetylene: {
      name: "乙炔",
      parts: [{ text: "CH≡CH", site: "c≡c" }]
    },
    "hydrogen-chloride": {
      name: "氯化氢",
      parts: [{ text: "H—Cl", site: "h-cl" }]
    },
    ethane: {
      name: "乙烷",
      parts: [{ text: "CH₃—CH₃" }]
    },
    chloroethane: {
      name: "氯乙烷",
      parts: [
        { text: "CH₃", site: "beta-ch" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "Cl", site: "c-cl", kind: "c-cl" }
      ]
    },
    benzene: {
      name: "苯",
      parts: [{ ring: true, site: "arene" }]
    },
    nitrobenzene: {
      name: "硝基苯",
      parts: [
        { text: "NO₂", site: "no2" }, { text: "—" }, { ring: true }
      ]
    },
    aniline: {
      name: "苯胺",
      parts: [
        { text: "NH₂", site: "nh2" }, { text: "—" }, { ring: true }
      ]
    },
    chlorobenzene: {
      name: "氯苯",
      parts: [
        { text: "Cl", site: "ar-cl" }, { text: "—" }, { ring: true }
      ]
    },
    phenol: {
      name: "苯酚",
      parts: [
        { ring: true, site: "arene" }, { text: "—OH", site: "ph-oh" }
      ]
    },
    toluene: {
      name: "甲苯",
      parts: [
        { text: "CH₃", site: "ar-ch" }, { text: "—" }, { ring: true }
      ]
    },
    "benzoic-acid": {
      name: "苯甲酸",
      parts: [
        { text: "COOH", site: "cooh" }, { text: "—" }, { ring: true }
      ]
    },
    "ethyl-benzoate": {
      name: "苯甲酸乙酯",
      parts: [
        { ring: true }, { text: "—COO", site: "ester" }, { text: "—CH₂CH₃" }
      ]
    },
    "benzenesulfonic-acid": {
      name: "苯磺酸",
      parts: [
        { ring: true }, { text: "—SO₃H" }
      ]
    },
    "benzene-diazonium": {
      name: "氯化重氮苯",
      parts: [
        { ring: true }, { text: "—N₂⁺Cl⁻", site: "diazonium" }
      ]
    },
    tribromophenol: {
      name: "2,4,6-三溴苯酚",
      parts: [
        { ring: true }, { text: "—OH", site: "ph-oh" }, { text: "(2,4,6-Br₃)" }
      ]
    },
    cyclohexanol: {
      name: "环己醇",
      parts: [{ text: "C₆H₁₁—OH", site: "oh" }]
    },
    cyclohexane: {
      name: "环己烷",
      parts: [{ text: "C₆H₁₂" }]
    },
    "nitric-acid": {
      name: "硝酸",
      parts: [{ text: "HO—NO₂", site: "hno3" }]
    },
    "sulfuric-acid": {
      name: "硫酸",
      parts: [{ text: "HO—SO₂—OH", site: "h2so4" }]
    },
    chlorine: {
      name: "氯气",
      parts: [{ text: "Cl—Cl", site: "cl-cl" }]
    },
    "nitrous-acid": {
      name: "亚硝酸",
      parts: [{ text: "HO—N=O", site: "hno2" }]
    },
    ammonia: {
      name: "氨",
      parts: [{ text: "NH₃", site: "nh" }]
    },
    "phosphorus-pentachloride": {
      name: "五氯化磷",
      parts: [{ text: "PCl₅", site: "pcl5" }]
    },
    acetone: {
      name: "丙酮",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "CO", site: "c=o" }, { text: "—" }, { text: "CH₃" }
      ]
    },
    grignard: {
      name: "甲基溴化镁",
      parts: [{ text: "CH₃—MgBr", site: "c-mgbr" }]
    },
    "tert-butanol": {
      name: "叔丁醇",
      parts: [
        { text: "(CH₃)₃C", site: "beta-ch" }, { text: "—" }, { text: "OH", site: "oh" }
      ]
    },
    isobutene: {
      name: "异丁烯",
      parts: [{ text: "(CH₃)₂C=CH₂", site: "c=c" }]
    },
    aldol: {
      name: "3-羟基丁醛",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "CH(OH)", site: "oh" }, { text: "—" }, { text: "CH₂", site: "beta-ch" }, { text: "—" }, { text: "CHO", site: "cho" }
      ]
    },
    crotonaldehyde: {
      name: "2-丁烯醛",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "CH=CH", site: "c=c" }, { text: "—" }, { text: "CHO", site: "cho" }
      ]
    },
    "acetyl-chloride": {
      name: "乙酰氯",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "COCl", site: "co-cl" }
      ]
    },
    acetamide: {
      name: "乙酰胺",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "CONH₂", site: "amide" }
      ]
    },
    "ethyl-acetoacetate": {
      name: "乙酰乙酸乙酯",
      parts: [
        { text: "CH₃" }, { text: "—" }, { text: "CO" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "COO", site: "ester" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₃" }
      ]
    }
  };
})(window.ChemLab);
