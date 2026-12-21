// Gerado de `ddt/view/scenePathSearcher/PathIHitTester.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export interface PathIHitTester {
  isHit(param1: Point): boolean;
  getNextMoveAblePoint(param1: Point, param2: number, param3: number, param4: number): Point;
}
export const PathIHitTester = $interface("ddt.view.scenePathSearcher.PathIHitTester");
