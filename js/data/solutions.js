"use strict";

/**
 * 各关参考答案（开发者模式「显示参考答案」用）。
 * 每个值是由 reaction id 组成的合成路线，按顺序执行即得目标产物。
 * reaction id 见 js/data/reactions.js。
 */
(function (ChemLab) {
  ChemLab.solutions = {
    "aldehyde-two-step": ["ethylene-hydration", "ethanol-oxidation"],
    "acid-chain": ["ethylene-hydration", "ethanol-oxidation", "acetaldehyde-oxidation"],
    "glycol-chain": ["ethylene-bromination", "dibromoethane-hydrolysis", "bromoethanol-hydrolysis"],
    "ester-fork": ["ethylene-hydration", "esterification"],
    "haloalkane-branch": ["bromoethane-substitution", "ethanol-oxidation", "acetaldehyde-oxidation"],
    "five-step-ester": ["ethylene-hydration", "ethylene-hydration", "ethanol-oxidation", "acetaldehyde-oxidation", "esterification"],
    "vinyl-route": ["acetylene-hydrochlorination", "acetylene-hydrochlorination", "pvc-polymerization"],
    "pet-route": ["ethylene-bromination", "dibromoethane-hydrolysis", "bromoethanol-hydrolysis", "pet-polymerization"],
    "benzene-nitro-reduce": ["benzene-nitration", "nitrobenzene-reduction"],
    "benzene-to-phenol": ["benzene-nitration", "nitrobenzene-reduction", "aniline-diazotization", "diazonium-hydrolysis"],
    "toluene-to-ester": ["toluene-oxidation", "benzoic-acid-esterification"],
    "benzene-to-tribromophenol": ["benzene-chlorination", "chlorobenzene-hydrolysis", "phenol-bromination"],
    "aldol-condensation": ["acetaldehyde-aldol", "aldol-dehydration"],
    "grignard-synthesis": ["acetone-grignard", "tert-butanol-dehydration"],
    "acyl-derivatives": ["acetic-acid-acyl-chlorination", "acetyl-chloride-amination"],
    "claisen-condensation": ["esterification", "esterification", "ethyl-acetate-claisen"]
  };
})(window.ChemLab);
