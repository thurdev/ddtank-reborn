// Gerado de `game/view/effects/FiringEffectIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";
import { MirariType } from "../../objects/MirariType";

export class FiringEffectIcon extends BaseMirariEffectIcon {
  static readonly MIRARI_TYPE: number = 2;

  constructor() {
    super();
    this._iconClass = "asset.game.fireAsset";
  }

  get mirariType(): number {
    return MirariType.Firing;
  }

}
$class(FiringEffectIcon, "game.view.effects.FiringEffectIcon", {
  describe: "a:mirariType:int:readonly",
});
