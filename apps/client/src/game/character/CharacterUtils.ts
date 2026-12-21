// Gerado de `character/CharacterUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";

export class CharacterUtils {
  constructor() {
    $init(this);
  }

  static creatFrames(frames: string): number[] {
    var n: string = null;
    var start: number = 0;
    var end: number = 0;
    var j: number = 0;
    var result: number[] = [];
    var fs: any[] = frames.split(",");
    for (var i: number = 0; i < fs.length; i++) {
      n = fs[i];
      if (n.indexOf("-") > -1) {
        start = int(n.split("-")[0]);
        end = int(n.split("-")[1]);
        for (j = start; j <= end; j++) {
          result.push(j);
        }
      }
      else {
        result.push(int(n));
      }
    }
    return result;
  }

  static creatPoints(points: string): Point[] {
    var n: string = null;
    var p: Point = null;
    var result: Point[] = [];
    var ps: any[] = points.split("|");
    for (var i: number = 0; i < ps.length; i++) {
      n = ps[i];
      p = new Point(Number(n.split(",")[0]), Number(n.split(",")[1]));
      result.push(p);
    }
    return result;
  }

}
$class(CharacterUtils, "character.CharacterUtils");
