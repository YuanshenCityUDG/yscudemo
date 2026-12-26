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
    "c-cl": { label: "碳氯键 C—Cl", short: "C—Cl" }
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
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "CHO", site: "cho" }]
    },
    "acetic-acid": {
      name: "乙酸",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "COOH", site: "cooh" }]
    },
    "ethyl-acetate": {
      name: "乙酸乙酯",
      parts: [{ text: "CH₃" }, { text: "—" }, { text: "COO", site: "ester" }, { text: "—" }, { text: "CH₂" }, { text: "—" }, { text: "CH₃" }]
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
    }
  };
})(window.ChemLab);
