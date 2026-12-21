// Gerado de `game/view/effects/DisenableFlyEffectIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";
import { MirariType } from "../../objects/MirariType";
import type { Living } from "../../model/Living";

export class DisenableFlyEffectIcon extends BaseMirariEffectIcon {
  constructor() {
    super();
    this._iconClass = "asset.game.forbidFlyAsset";
  }

  get mirariType(): number {
    return MirariType.DisenableFly;
  }

  excuteEffectImp(param1: Living): void {
    param1.isLockFly = true;
    super.excuteEffectImp(param1);
  }

  unExcuteEffect(param1: Living): void {
    param1.isLockFly = false;
  }

}
$class(DisenableFlyEffectIcon, "game.view.effects.DisenableFlyEffectIcon", {
  describe: "a:mirariType:int:readonly",
});
