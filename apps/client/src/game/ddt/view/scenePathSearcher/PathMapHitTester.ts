// Gerado de `ddt/view/scenePathSearcher/PathMapHitTester.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PathIHitTester } from "./PathIHitTester";
import { Geometry } from "../../utils/Geometry";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Point } from "@ddt/flash/geom/Point";

export class PathMapHitTester {
  declare mc: Sprite;

  constructor(param1: Sprite) {
    $init(this);
    this.mc = param1;
  }

  isHit(param1: Point): boolean {
    var _loc2_: Point = this.mc.localToGlobal(param1);
    return this.mc.hitTestPoint(_loc2_.x, _loc2_.y, true);
  }

  getNextMoveAblePoint(param1: Point, param2: number, param3: number, param4: number): Point {
    param2 = +param2; param3 = +param3; param4 = +param4;
    var _loc5_: number = 0;
    while (this.isHit(param1)) {
      param1 = Geometry.nextPoint(param1, param2, param3);
      _loc5_ += param3;
      if (_loc5_ > param4) {
        return null;
      }
    }
    return param1;
  }

}
$class(PathMapHitTester, "ddt.view.scenePathSearcher.PathMapHitTester", {
  implements: [PathIHitTester],
  fields(this: PathMapHitTester) {
    this.mc ??= null;
  },
});
