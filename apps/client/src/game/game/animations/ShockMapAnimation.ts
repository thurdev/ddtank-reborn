// Gerado de `game/animations/ShockMapAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is } from "@ddt/flash/as3";
import { IAnimate } from "./IAnimate";
import { SimpleBomb } from "../objects/SimpleBomb";
import { AnimationLevel } from "./AnimationLevel";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";
import type { AnimationSet } from "./AnimationSet";
import type { MapView } from "../view/map/MapView";

export class ShockMapAnimation {
  declare _bomb: PhysicalObj;
  declare _finished: boolean;
  declare _age: number;
  declare _life: number;
  declare _radius: number;
  declare _x: number;
  declare _y: number;
  declare _scale: number;

  constructor(param1: PhysicalObj, param2: number = 7, param3: number = 0) {
    param2 = +param2; param3 = +param3;
    $init(this);
    var _loc4_: SimpleBomb = null;
    this._age = 0;
    this._life = param3;
    this._finished = false;
    this._bomb = param1;
    this._radius = param2;
    this._scale = 1;
    if ($is(this._bomb, SimpleBomb)) {
      _loc4_ = $as(this._bomb, SimpleBomb);
      if (_loc4_.target && _loc4_.owner) {
        if (_loc4_.target.x - _loc4_.owner.pos.x < 0) {
          this._scale = -1;
        }
      }
    }
  }

  get level(): number {
    return AnimationLevel.HIGHT;
  }

  get scale(): number {
    return this._scale;
  }

  canAct(): boolean {
    return !this._finished || this._life > 0;
  }

  canReplace(param1: IAnimate): boolean {
    return true;
  }

  prepare(param1: AnimationSet): void {
  }

  cancel(): void {
    this._finished = true;
    this._life = 0;
  }

  update(param1: MapView): boolean {
    --this._life;
    if (!this._finished) {
      if (this._age == 0) {
        this._x = param1.x;
        this._y = param1.y;
      }
      this._age += 0.25;
      if (this._age < 1.5) {
        this._radius = -this._radius;
        param1.x = this._x + this._radius * this.scale;
        param1.y = this._y + this._radius;
      }
      else {
        param1.x = this._x;
        param1.y = this._y;
        this._finished = true;
      }
      return true;
    }
    return false;
  }

  get finish(): boolean {
    return this._finished;
  }

}
$class(ShockMapAnimation, "game.animations.ShockMapAnimation", {
  implements: [IAnimate],
  fields(this: ShockMapAnimation) {
    this._bomb ??= null;
    this._finished ??= false;
    this._age ??= NaN;
    this._life ??= NaN;
    this._radius ??= NaN;
    this._x ??= NaN;
    this._y ??= NaN;
    this._scale ??= 0;
  },
  describe: "a:level:int:readonly;a:scale:int:readonly;a:finish:Boolean:readonly",
});
