// Gerado de `game/animations/StrStayTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStageTween } from "./BaseStageTween";
import { Point } from "@ddt/flash/geom/Point";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StrStayTween extends BaseStageTween {
  constructor(param1: TweenObject = null) {
    super(param1);
  }

  get type(): string {
    return "StrStay";
  }

  get isFinished(): boolean {
    return true;
  }

  update(param1: DisplayObject): Point {
    if (!this._prepared) {
      return null;
    }
    return new Point(param1.x, param1.y);
  }

}
$class(StrStayTween, "game.animations.StrStayTween", {
  describe: "a:type:String:readonly;a:isFinished:Boolean:readonly",
});
