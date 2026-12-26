window.APP_DATA = {
  "functionalGroups": [
    {
      "id": "hydroxyl",
      "name": "羟基",
      "symbol": "-OH",
      "kind": "terminal"
    },
    {
      "id": "carboxyl",
      "name": "羧基",
      "symbol": "-COOH",
      "kind": "terminal"
    },
    {
      "id": "aldehyde",
      "name": "醛基",
      "symbol": "-CHO",
      "kind": "terminal"
    },
    {
      "id": "bromo",
      "name": "溴原子",
      "symbol": "-Br",
      "kind": "terminal"
    },
    {
      "id": "ester",
      "name": "酯基",
      "symbol": "-COO-",
      "kind": "connecting"
    },
    {
      "id": "alkene",
      "name": "碳碳双键",
      "symbol": "C=C",
      "kind": "connecting"
    },
    {
      "id": "oxygen",
      "name": "氧气",
      "symbol": "O₂",
      "kind": "reagent"
    },
    {
      "id": "water",
      "name": "水",
      "symbol": "H₂O",
      "kind": "reagent"
    }
  ],
  "substances": [
    {
      "id": "ethanol",
      "name": "乙醇",
      "structure": "CH3CH2OH",
      "category": "醇",
      "functionalGroups": [
        "hydroxyl"
      ],
      "isVirtual": false
    },
    {
      "id": "aceticAcid",
      "name": "乙酸",
      "structure": "CH3COOH",
      "category": "羧酸",
      "functionalGroups": [
        "carboxyl"
      ],
      "isVirtual": false
    },
    {
      "id": "acetaldehyde",
      "name": "乙醛",
      "structure": "CH3CHO",
      "category": "醛",
      "functionalGroups": [
        "aldehyde"
      ],
      "isVirtual": false
    },
    {
      "id": "bromoethane",
      "name": "溴乙烷",
      "structure": "CH3CH2Br",
      "category": "卤代烃",
      "functionalGroups": [
        "bromo"
      ],
      "isVirtual": false
    },
    {
      "id": "ethylAcetate",
      "name": "乙酸乙酯",
      "structure": "CH3COOCH2CH3",
      "category": "酯",
      "functionalGroups": [
        "ester"
      ],
      "isVirtual": false
    },
    {
      "id": "ethylene",
      "name": "乙烯",
      "structure": "CH2=CH2",
      "category": "烯烃",
      "functionalGroups": [
        "alkene"
      ],
      "isVirtual": false
    },
    {
      "id": "oxalicAcid",
      "name": "乙二酸",
      "structure": "HOOC-COOH",
      "category": "二元羧酸",
      "functionalGroups": [
        "carboxyl",
        "carboxyl"
      ],
      "isVirtual": false
    },
    {
      "id": "monoethylOxalate",
      "name": "乙二酸单乙酯",
      "structure": "HOOC-COOCH2CH3",
      "category": "酯/羧酸",
      "functionalGroups": [
        "carboxyl",
        "ester"
      ],
      "isVirtual": false
    },
    {
      "id": "diethylOxalate",
      "name": "乙二酸二乙酯",
      "structure": "CH3CH2OOC-COOCH2CH3",
      "category": "酯",
      "functionalGroups": [
        "ester",
        "ester"
      ],
      "isVirtual": false
    },
    {
      "id": "oxygen",
      "name": "氧气",
      "structure": "O2",
      "category": "虚拟试剂",
      "functionalGroups": [
        "oxygen"
      ],
      "isVirtual": true
    },
    {
      "id": "water",
      "name": "水",
      "structure": "H2O",
      "category": "虚拟试剂",
      "functionalGroups": [
        "water"
      ],
      "isVirtual": true
    }
  ],
  "reactions": [
    {
      "id": "esterify",
      "type": "酯化",
      "groupPair": [
        "hydroxyl",
        "carboxyl"
      ],
      "transform": "esterify",
      "conditionNote": "浓硫酸、加热"
    },
    {
      "id": "oxidizePrimaryAlcohol",
      "type": "氧化",
      "groupPair": [
        "hydroxyl",
        "oxygen"
      ],
      "transform": "oxidizeAlcohol",
      "conditionNote": "Cu 催化、加热"
    },
    {
      "id": "oxidizeAldehyde",
      "type": "氧化",
      "groupPair": [
        "aldehyde",
        "oxygen"
      ],
      "transform": "oxidizeAldehyde",
      "conditionNote": "催化剂、加热"
    },
    {
      "id": "hydrateAlkene",
      "type": "加成",
      "groupPair": [
        "alkene",
        "water"
      ],
      "transform": "hydrateAlkene",
      "conditionNote": "催化剂、加热加压"
    }
  ],
  "reactionTypes": [
    "取代",
    "加成",
    "消去",
    "氧化",
    "还原",
    "酯化",
    "水解",
    "缩聚",
    "加聚"
  ],
  "levels": [
    {
      "id": 1,
      "name": "一步成酯",
      "target": "ethylAcetate",
      "board": [
        {
          "substanceId": "ethanol",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "aceticAcid",
          "count": 1,
          "role": "reactant"
        }
      ],
      "minSteps": 1
    },
    {
      "id": 2,
      "name": "成酯·识干扰",
      "target": "ethylAcetate",
      "board": [
        {
          "substanceId": "ethanol",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "aceticAcid",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "acetaldehyde",
          "count": 1,
          "role": "distractor"
        },
        {
          "substanceId": "bromoethane",
          "count": 1,
          "role": "distractor"
        }
      ],
      "minSteps": 1
    },
    {
      "id": 3,
      "name": "两步氧化",
      "target": "aceticAcid",
      "board": [
        {
          "substanceId": "ethanol",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "oxygen",
          "count": 1,
          "role": "reactant"
        }
      ],
      "minSteps": 2
    },
    {
      "id": 4,
      "name": "三步成酯",
      "target": "ethylAcetate",
      "board": [
        {
          "substanceId": "ethanol",
          "count": 2,
          "role": "reactant"
        },
        {
          "substanceId": "oxygen",
          "count": 1,
          "role": "reactant"
        }
      ],
      "minSteps": 3
    },
    {
      "id": 5,
      "name": "四步成酯",
      "target": "ethylAcetate",
      "board": [
        {
          "substanceId": "ethylene",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "water",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "oxygen",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "ethanol",
          "count": 1,
          "role": "reactant"
        }
      ],
      "minSteps": 4
    },
    {
      "id": 6,
      "name": "双酯收尾",
      "target": "diethylOxalate",
      "board": [
        {
          "substanceId": "oxalicAcid",
          "count": 1,
          "role": "reactant"
        },
        {
          "substanceId": "ethanol",
          "count": 2,
          "role": "reactant"
        },
        {
          "substanceId": "acetaldehyde",
          "count": 1,
          "role": "distractor"
        },
        {
          "substanceId": "bromoethane",
          "count": 1,
          "role": "distractor"
        }
      ],
      "minSteps": 2
    }
  ]
};
