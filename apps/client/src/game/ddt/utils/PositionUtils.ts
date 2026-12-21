// Gerado de `ddt/utils/PositionUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Point } from "@ddt/flash/geom/Point";

export class PositionUtils {
  constructor() {
    $init(this);
  }

  static setPos(param1: any, param2: any): any {
    var _loc3_: Point = null;
    if ($is(param2, "String")) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject(param2);
      param1.x = _loc3_.x;
      param1.y = _loc3_.y;
    }
    else if ($is(param2, "Object")) {
      param1.x = param2.x;
      param1.y = param2.y;
    }
    return param1;
  }

  static creatPoint(param1: string): Point {
    return ComponentFactory.Instance.creatCustomObject(param1);
  }

}
$class(PositionUtils, "ddt.utils.PositionUtils");
