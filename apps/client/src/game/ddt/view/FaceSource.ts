// Gerado de `ddt/view/FaceSource.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";

export class FaceSource {
  constructor() {
    $init(this);
  }

  static getFaceById(param1: number): MovieClip {
    param1 |= 0;
    if (param1 < 75 && param1 > 0) {
      return $as(ClassUtils.CreatInstance("asset.core.expression.Expresion0" + (param1 < 10 ? "0" + String(param1) : String(param1))), MovieClip);
    }
    return null;
  }

  static getSFaceById(param1: number): MovieClip {
    param1 |= 0;
    if (param1 < 49 && param1 > 0) {
      return $as(ClassUtils.CreatInstance("sFace_0" + (param1 < 10 ? "0" + String(param1) : String(param1))), MovieClip);
    }
    return null;
  }

  static stringIsFace(param1: string): number {
    if (param1.length != 3 && param1.length != 2 || param1.slice(0, 1) != "/") {
      return -1;
    }
    var _loc2_: number = Number(param1.slice(1));
    if (_loc2_ < 49 && _loc2_ > 0) {
      return int(_loc2_);
    }
    return -1;
  }

}
$class(FaceSource, "ddt.view.FaceSource");
