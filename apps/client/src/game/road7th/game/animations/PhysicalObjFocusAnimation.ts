// Gerado de `road7th/game/animations/PhysicalObjFocusAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { AnimationLevel } from "./AnimationLevel";
import type { PhysicalObj } from "../../../phy/object/PhysicalObj";
import type { IAnimate } from "./IAnimate";

export class PhysicalObjFocusAnimation extends BaseSetCenterAnimation {
  declare _phy: PhysicalObj;

  constructor(phy: PhysicalObj, life: number = 100, offsetY: number = 0) {
    life |= 0; offsetY |= 0;
    super(phy.x, phy.y + offsetY, life);
    this._phy = phy;
    this._level = AnimationLevel.MIDDLE;
  }

  canReplace(anit: IAnimate): boolean {
    var at: PhysicalObjFocusAnimation = $as(anit, PhysicalObjFocusAnimation);
    if (Boolean(at) && at._phy != this._phy) {}
    return true;
  }

}
$class(PhysicalObjFocusAnimation, "road7th.game.animations.PhysicalObjFocusAnimation", {
  fields(this: PhysicalObjFocusAnimation) {
    this._phy ??= null;
  },
});
