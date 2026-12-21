// Gerado de `road7th/game/animations/ShockMapAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IAnimate } from "./IAnimate";
import { AnimationLevel } from "./AnimationLevel";
import type { PhysicalObj } from "../../../phy/object/PhysicalObj";
import type { AnimationSet } from "./AnimationSet";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShockMapAnimation {
  declare _bomb: PhysicalObj;
  declare _finished: boolean;
  declare _age: number;
  declare _life: number;
  declare _radius: number;
  declare _x: number;
  declare _y: number;

  constructor(bomb: PhysicalObj, radius: number = 7, life: number = 0) {
    radius = +radius; life = +life;
    $init(this);
    this._age = 0;
    this._life = life;
    this._finished = false;
    this._bomb = bomb;
    this._radius = radius;
  }

  get level(): number {
    return AnimationLevel.HIGHT;
  }

  canAct(): boolean {
    return !this._finished || this._life > 0;
  }

  canReplace(anit: IAnimate): boolean {
    return true;
  }

  prepare(aniset: AnimationSet): void {
  }

  cancel(): void {
    this._finished = true;
    this._life = 0;
  }

  update(movie: DisplayObject): boolean {
    --this._life;
    if (!this._finished) {
      if (this._age == 0) {
        this._x = movie.x;
        this._y = movie.y;
      }
      this._age += 0.25;
      if (this._age < 1.5) {
        this._radius = -this._radius;
        movie.x = this._x + this._radius;
        movie.y = this._y + this._radius;
      }
      else {
        movie.x = this._x;
        movie.y = this._y;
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
$class(ShockMapAnimation, "road7th.game.animations.ShockMapAnimation", {
  implements: [IAnimate],
  fields(this: ShockMapAnimation) {
    this._bomb ??= null;
    this._finished ??= false;
    this._age ??= NaN;
    this._life ??= NaN;
    this._radius ??= NaN;
    this._x ??= NaN;
    this._y ??= NaN;
  },
  describe: "a:level:int:readonly;a:finish:Boolean:readonly",
});
