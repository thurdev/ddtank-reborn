// Gerado de `ddt/manager/WeaponBallManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { WeaponBallInfoAnalyze } from "../data/analyze/WeaponBallInfoAnalyze";

export class WeaponBallManager {
  static bobms: Dictionary = null;

  constructor() {
    $init(this);
  }

  static setup(param1: WeaponBallInfoAnalyze): void {
    WeaponBallManager.bobms = param1.bombs;
  }

  static getWeaponBallInfo(param1: number): any[] {
    param1 |= 0;
    return WeaponBallManager.bobms.get(param1);
  }

}
$class(WeaponBallManager, "ddt.manager.WeaponBallManager");
