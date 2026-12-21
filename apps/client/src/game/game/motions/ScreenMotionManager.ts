// Gerado de `game/motions/ScreenMotionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { BaseMotionFunc } from "./BaseMotionFunc";

export class ScreenMotionManager {
  declare _motions: DictionaryData;

  constructor() {
    $init(this);
  }

  addMotion(param1: BaseMotionFunc): void {
  }

  removeMotion(param1: BaseMotionFunc): void {
  }

  execute(): void {
    var _loc1_: BaseMotionFunc = null;
    for (_loc1_ of $each(this._motions)) {
      _loc1_.getResult();
    }
  }

}
$class(ScreenMotionManager, "game.motions.ScreenMotionManager", {
  fields(this: ScreenMotionManager) {
    this._motions ??= null;
  },
});
