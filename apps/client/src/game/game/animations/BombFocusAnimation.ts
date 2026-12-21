// Gerado de `game/animations/BombFocusAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { PhysicalObjFocusAnimation } from "./PhysicalObjFocusAnimation";
import { GameLiving } from "../objects/GameLiving";
import { AnimationLevel } from "./AnimationLevel";
import type { SimpleBomb } from "../objects/SimpleBomb";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";
import type { MapView } from "../view/map/MapView";

export class BombFocusAnimation extends PhysicalObjFocusAnimation {
  declare _phy: SimpleBomb;
  declare _owner: GameLiving;

  constructor(param1: SimpleBomb, param2: number = 100, param3: number = 0, param4: PhysicalObj = null) {
    param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
    this._phy = param1;
    this._level = AnimationLevel.MIDDLE;
    this._owner = $as(param4, GameLiving);
  }

  update(param1: MapView): boolean {
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    var _loc9_: number = NaN;
    var _loc10_: number = NaN;
    var _loc11_: number = NaN;
    return super.update(param1);
  }

  smoothDown(param1: number, param2: number, param3: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3;
    param3 = Math.sqrt(param3);
    var _loc4_: number = (param2 - param1) * param3;
    return param1 + _loc4_;
  }

  smoothUp(param1: number, param2: number, param3: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3;
    param3 *= param3;
    var _loc4_: number = (param2 - param1) * param3;
    return param1 + _loc4_;
  }

}
$class(BombFocusAnimation, "game.animations.BombFocusAnimation", {
  fields(this: BombFocusAnimation) {
    this._phy ??= null;
    this._owner ??= null;
  },
});
