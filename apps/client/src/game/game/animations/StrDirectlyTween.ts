// Gerado de `game/animations/StrDirectlyTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStageTween } from "./BaseStageTween";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class StrDirectlyTween extends BaseStageTween {
  constructor(param1: TweenObject = null) {
    super(param1);
  }

  get type(): string {
    return "StrDirectlyTween";
  }

  update(param1: DisplayObject): Point {
    this._isFinished = true;
    return this.target;
  }

  get propertysNeed(): any[] {
    return ["target"];
  }

}
$class(StrDirectlyTween, "game.animations.StrDirectlyTween", {
  describe: "a:type:String:readonly",
});
