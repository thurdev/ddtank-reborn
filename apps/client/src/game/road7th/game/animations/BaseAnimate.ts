// Gerado de `road7th/game/animations/BaseAnimate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IAnimate } from "./IAnimate";
import type { AnimationSet } from "./AnimationSet";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseAnimate {
  declare _level: number;
  declare _finished: boolean;

  constructor() {
    $init(this);
  }

  get finish(): boolean {
    return this._finished;
  }

  get level(): number {
    return this._level;
  }

  prepare(aniset: AnimationSet): void {
  }

  canAct(): boolean {
    return !this._finished;
  }

  update(movie: DisplayObject): boolean {
    this._finished = true;
    return false;
  }

  canReplace(anit: IAnimate): boolean {
    return true;
  }

  cancel(): void {
  }

}
$class(BaseAnimate, "road7th.game.animations.BaseAnimate", {
  implements: [IAnimate],
  fields(this: BaseAnimate) {
    this._level = 0;
    this._finished ??= false;
  },
  describe: "a:finish:Boolean:readonly;a:level:int:readonly",
});
