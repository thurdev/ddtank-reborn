// Gerado de `store/data/StoreEquipExperience.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { StoreEquipExpericenceAnalyze } from "../analyze/StoreEquipExpericenceAnalyze";

export class StoreEquipExperience {
  static expericence: any[] = null;
  static MAX_LEVEL: number = 0;
  static NECKLACE_MAX_LEVEL: number = 12;
  static necklaceStrengthExpList: DictionaryData = null;
  static necklaceStrengthPlusList: DictionaryData = null;

  constructor() {
    $init(this);
  }

  static setup(param1: StoreEquipExpericenceAnalyze): void {
    StoreEquipExperience.expericence = param1.expericence;
    StoreEquipExperience.MAX_LEVEL = param1.expericence.length;
    StoreEquipExperience.necklaceStrengthExpList = param1.necklaceStrengthExpList;
    StoreEquipExperience.necklaceStrengthPlusList = param1.necklaceStrengthPlusList;
  }

  static getNecklaceStrengthPlus(param1: number): number {
    param1 |= 0;
    return int(StoreEquipExperience.necklaceStrengthPlusList.get(param1));
  }

  static getExpPercent(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    if (StoreEquipExperience.expericence.hasOwnProperty(param1)) {
      return Math.floor(param2 / StoreEquipExperience.expericence[param1 + 1] * 10000) / 100;
    }
    return 0;
  }

  static getExpMax(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < StoreEquipExperience.expericence.length) {
      if (StoreEquipExperience.expericence[_loc2_] > param1) {
        return int(StoreEquipExperience.expericence[_loc2_]);
      }
      _loc2_++;
    }
    return int(StoreEquipExperience.expericence[_loc2_]);
  }

  static getLevelByGP(param1: number): number {
    param1 |= 0;
    var _loc2_: number = StoreEquipExperience.MAX_LEVEL - 1;
    while (_loc2_ > -1) {
      if (StoreEquipExperience.expericence[_loc2_] <= param1) {
        return _loc2_ + 1;
      }
      _loc2_--;
    }
    return 1;
  }

  static getNecklaceLevelByGP(param1: number): number {
    param1 |= 0;
    var _loc2_: number = StoreEquipExperience.NECKLACE_MAX_LEVEL;
    while (_loc2_ > -1) {
      if (StoreEquipExperience.necklaceStrengthExpList.list[_loc2_] <= param1) {
        return _loc2_;
      }
      _loc2_--;
    }
    return 1;
  }

  static getNecklaceExpMax(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < StoreEquipExperience.expericence.length) {
      if (StoreEquipExperience.necklaceStrengthExpList.list[_loc2_] > param1) {
        return int(StoreEquipExperience.necklaceStrengthExpList.list[_loc2_]);
      }
      _loc2_++;
    }
    return int(StoreEquipExperience.necklaceStrengthExpList.list[_loc2_]);
  }

  static getNecklaceCurrentlevelExp(param1: number): number {
    param1 |= 0;
    var _loc2_: number = StoreEquipExperience.getNecklaceLevelByGP(param1);
    return int(param1 - StoreEquipExperience.necklaceStrengthExpList.get(_loc2_));
  }

  static getNecklaceCurrentlevelMaxExp(param1: number): number {
    param1 |= 0;
    if (param1 < StoreEquipExperience.NECKLACE_MAX_LEVEL) {
      return int(StoreEquipExperience.necklaceStrengthExpList.get(param1 + 1) - StoreEquipExperience.necklaceStrengthExpList.get(param1));
    }
    return int(StoreEquipExperience.necklaceStrengthExpList.get(param1) - StoreEquipExperience.necklaceStrengthExpList.get(param1 - 1));
  }

}
$class(StoreEquipExperience, "store.data.StoreEquipExperience");
