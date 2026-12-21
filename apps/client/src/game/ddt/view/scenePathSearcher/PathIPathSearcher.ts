// Gerado de `ddt/view/scenePathSearcher/PathIPathSearcher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";
import type { PathIHitTester } from "./PathIHitTester";

export interface PathIPathSearcher {
  search(param1: Point, param2: Point, param3: PathIHitTester): any[];
}
export const PathIPathSearcher = $interface("ddt.view.scenePathSearcher.PathIPathSearcher");
