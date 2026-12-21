// Gerado de `game/view/effects/LimitMaxForceEffectIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";
import { MirariType } from "../../objects/MirariType";

export class LimitMaxForceEffectIcon extends BaseMirariEffectIcon {
  declare force: number;

  constructor() {
    super();
    this._iconClass = "asset.game.limitForceAsset";
  }

  get mirariType(): number {
    return MirariType.LimitMaxForce;
  }

  get single(): boolean {
    return true;
  }

}
$class(LimitMaxForceEffectIcon, "game.view.effects.LimitMaxForceEffectIcon", {
  fields(this: LimitMaxForceEffectIcon) {
    this.force ??= 0;
  },
  describe: "v:force:int;a:mirariType:int:readonly;a:single:Boolean:readonly",
});
