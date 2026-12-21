// Gerado de `ddt/view/scenePathSearcher/PathAstarPoint.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";

export class PathAstarPoint extends Point {
  declare g: number;
  declare h: number;
  declare f: number;
  declare source_point: PathAstarPoint;

  constructor(param1: number = 0, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    super(param1, param2);
    $init(this);
    this.source_point = null;
  }

}
$class(PathAstarPoint, "ddt.view.scenePathSearcher.PathAstarPoint", {
  fields(this: PathAstarPoint) {
    this.g ??= 0;
    this.h ??= 0;
    this.f ??= 0;
    this.source_point ??= null;
  },
  describe: "v:g:int;v:h:int;v:f:int;v:source_point:ddt.view.scenePathSearcher::PathAstarPoint",
});
