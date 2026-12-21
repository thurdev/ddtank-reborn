// Gerado de `ddt/data/PetExperience.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $sort, $class, $init, int } from "@ddt/flash/as3";
import type { PetExpericenceAnalyze } from "./analyze/PetExpericenceAnalyze";

export class PetExperience {
  static expericence: any[] = null;
  static MAX_LEVEL: number = 0;

  constructor() {
    $init(this);
  }

  static setup(param1: PetExpericenceAnalyze): void {
    PetExperience.expericence = param1.expericence;
    $sort(PetExperience.expericence, Array.NUMERIC);
    PetExperience.MAX_LEVEL = param1.expericence.length;
  }

  static getExpMax(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < PetExperience.expericence.length) {
      if (PetExperience.expericence[_loc2_] > param1) {
        return int(PetExperience.expericence[_loc2_]);
      }
      _loc2_++;
    }
    return int(PetExperience.expericence[_loc2_]);
  }

  static getLevelByGP(param1: number): number {
    param1 |= 0;
    var _loc2_: number = PetExperience.MAX_LEVEL - 1;
    while (_loc2_ > -1) {
      if (PetExperience.expericence[_loc2_] <= param1) {
        return _loc2_ + 1;
      }
      _loc2_--;
    }
    return 1;
  }

}
$class(PetExperience, "ddt.data.PetExperience");
