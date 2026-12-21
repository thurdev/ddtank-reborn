// Gerado de `game/view/effects/ReduceStrengthEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";
import { MirariType } from "../../objects/MirariType";
import type { Living } from "../../model/Living";

export class ReduceStrengthEffect extends BaseMirariEffectIcon {
  declare strength: number;

  constructor() {
    super();
    this._iconClass = "asset.game.tiredAsset";
  }

  get mirariType(): number {
    return MirariType.ReduceStrength;
  }

  excuteEffectImp(param1: Living): void {
    param1.energy = this.strength;
    super.excuteEffectImp(param1);
  }

}
$class(ReduceStrengthEffect, "game.view.effects.ReduceStrengthEffect", {
  fields(this: ReduceStrengthEffect) {
    this.strength ??= 0;
  },
  describe: "v:strength:int;a:mirariType:int:readonly",
});
