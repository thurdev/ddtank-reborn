// Gerado de `game/view/effects/ResolveHurtEffectIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";
import { MirariType } from "../../objects/MirariType";
import type { IAnimate } from "../../animations/IAnimate";

export class ResolveHurtEffectIcon extends BaseMirariEffectIcon {
  declare _skillAnimation: IAnimate;

  constructor() {
    super();
    this._iconClass = "asset.game.resolveHurtAsset";
  }

  get mirariType(): number {
    return MirariType.ResolveHurt;
  }

}
$class(ResolveHurtEffectIcon, "game.view.effects.ResolveHurtEffectIcon", {
  fields(this: ResolveHurtEffectIcon) {
    this._skillAnimation ??= null;
  },
  describe: "a:mirariType:int:readonly",
});
