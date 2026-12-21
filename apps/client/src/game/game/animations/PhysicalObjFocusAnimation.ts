// Gerado de `game/animations/PhysicalObjFocusAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { AnimationLevel } from "./AnimationLevel";
import { SimpleBomb } from "../objects/SimpleBomb";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";
import type { IAnimate } from "./IAnimate";

export class PhysicalObjFocusAnimation extends BaseSetCenterAnimation {
  declare _phy$PhysicalObjFocusAnimation: PhysicalObj;

  constructor(param1: PhysicalObj, param2: number = 100, param3: number = 0) {
    param2 |= 0; param3 |= 0;
    super(param1.x, param1.y + param3, param2, false);
    this._phy$PhysicalObjFocusAnimation = param1;
    this._level = AnimationLevel.MIDDLE;
  }

  canReplace(param1: IAnimate): boolean {
    var _loc2_: PhysicalObjFocusAnimation = $as(param1, PhysicalObjFocusAnimation);
    if (_loc2_ && _loc2_._phy$PhysicalObjFocusAnimation != this._phy$PhysicalObjFocusAnimation) {
      if ($is(this._phy$PhysicalObjFocusAnimation, SimpleBomb) && $is(_loc2_._phy$PhysicalObjFocusAnimation, SimpleBomb)) {
        if (!this._phy$PhysicalObjFocusAnimation.isLiving || (this._phy$PhysicalObjFocusAnimation as SimpleBomb).info.Id > (_loc2_._phy$PhysicalObjFocusAnimation as SimpleBomb).info.Id) {
          return true;
        }
        return false;
      }
    }
    return true;
  }

}
$class(PhysicalObjFocusAnimation, "game.animations.PhysicalObjFocusAnimation", {
  fields(this: PhysicalObjFocusAnimation) {
    this._phy$PhysicalObjFocusAnimation ??= null;
  },
});
