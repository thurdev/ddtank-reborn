// Gerado de `ddt/data/Experience.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { PlayerManager } from "../manager/PlayerManager";
import type { ExpericenceAnalyze } from "./analyze/ExpericenceAnalyze";

export class Experience {
  static expericence: any[] = null;
  static HP: any[] = null;
  static MAX_LEVEL: number = 0;

  constructor() {
    $init(this);
  }

  static getExpPercent(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    if (param1 == Experience.MAX_LEVEL) {
      return 0;
    }
    if (param1 == 1) {
      param2--;
    }
    return (param2 - Experience.expericence[param1 - 1]) / (Experience.expericence[param1] - Experience.expericence[param1 - 1]);
  }

  static getGrade(param1: number): number {
    param1 = +param1;
    var _loc2_: number = PlayerManager.Instance.Self.Grade;
    var _loc3_: number = 0;
    while (_loc3_ < Experience.expericence.length) {
      if (param1 >= Experience.expericence[Experience.MAX_LEVEL - 1]) {
        _loc2_ = Experience.MAX_LEVEL;
        break;
      }
      if (param1 < Experience.expericence[_loc3_]) {
        _loc2_ = _loc3_;
        break;
      }
      if (param1 <= 0) {
        _loc2_ = 0;
        break;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  static getBasicHP(param1: number): number {
    param1 |= 0;
    if (param1 == Experience.MAX_LEVEL) {
      return 0;
    }
    return int(Experience.HP[param1 - 1]);
  }

  static setup(param1: ExpericenceAnalyze): void {
    Experience.expericence = param1.expericence;
    Experience.HP = param1.HP;
    Experience.MAX_LEVEL = param1.expericence.length + 1;
  }

}
$class(Experience, "ddt.data.Experience");
