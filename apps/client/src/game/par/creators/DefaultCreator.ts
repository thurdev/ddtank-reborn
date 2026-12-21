// Gerado de `par/creators/DefaultCreator.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IParticalCreator } from "./IParticalCreator";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DefaultCreator {
  constructor() {
    $init(this);
  }

  createPartical(): DisplayObject {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(0);
    _loc1_.graphics.drawCircle(0, 0, 10);
    _loc1_.graphics.endFill();
    return _loc1_;
  }

}
$class(DefaultCreator, "par.creators.DefaultCreator", {
  implements: [IParticalCreator],
});
