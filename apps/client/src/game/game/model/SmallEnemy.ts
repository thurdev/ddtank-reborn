// Gerado de `game/model/SmallEnemy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Living } from "./Living";
import { LivingEvent } from "../../ddt/events/LivingEvent";

export class SmallEnemy extends Living {
  declare _modelID: number;

  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
  }

  set modelID(param1: number) {
    param1 |= 0;
    var _loc2_: number = this._modelID;
    this._modelID = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.MODEL_CHANGED, this._modelID, _loc2_));
  }

  get modelID(): number {
    return this._modelID;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(SmallEnemy, "game.model.SmallEnemy", {
  fields(this: SmallEnemy) {
    this._modelID ??= 0;
  },
  describe: "a:modelID:int:readwrite",
});
