// Gerado de `ddt/view/scenePathSearcher/PathNode.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export class PathNode {
  declare costFromStart: number;
  declare costToGoal: number;
  declare totalCost: number;
  declare location: Point;
  declare parent: PathNode;

  constructor() {
    $init(this);
  }

  equals(param1: PathNode): boolean {
    return param1.location.equals(this.location);
  }

  toString(): string {
    return "x=" + this.location.x + " y=" + this.location.y + " G=" + this.costFromStart + " H=" + this.costToGoal + " F=" + this.totalCost;
  }

}
$class(PathNode, "ddt.view.scenePathSearcher.PathNode", {
  fields(this: PathNode) {
    this.costFromStart = 0;
    this.costToGoal = 0;
    this.totalCost = 0;
    this.location ??= null;
    this.parent ??= null;
  },
  describe: "v:costFromStart:int;v:costToGoal:int;v:totalCost:int;v:location:flash.geom::Point;v:parent:ddt.view.scenePathSearcher::PathNode",
});
