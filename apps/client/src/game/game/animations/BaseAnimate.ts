// Gerado de `game/animations/BaseAnimate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IAnimate } from "./IAnimate";
import type { AnimationSet } from "./AnimationSet";
import type { MapView } from "../view/map/MapView";

export class BaseAnimate {
  declare _level: number;
  declare _finished: boolean;

  constructor() {
    $init(this);
  }

  get level(): number {
    return this._level;
  }

  prepare(param1: AnimationSet): void {
  }

  canAct(): boolean {
    return !this._finished;
  }

  update(param1: MapView): boolean {
    this._finished = true;
    return false;
  }

  canReplace(param1: IAnimate): boolean {
    return true;
  }

  cancel(): void {
  }

  get finish(): boolean {
    return this._finished;
  }

}
$class(BaseAnimate, "game.animations.BaseAnimate", {
  implements: [IAnimate],
  fields(this: BaseAnimate) {
    this._level = 0;
    this._finished ??= false;
  },
  describe: "a:level:int:readonly;a:finish:Boolean:readonly",
});
