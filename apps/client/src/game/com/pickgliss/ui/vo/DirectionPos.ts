// Gerado de `com/pickgliss/ui/vo/DirectionPos.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DirectionPos {
  declare offsetX: number;
  declare offsetY: number;
  declare direction: number;

  constructor() {
    $init(this);
  }

}
$class(DirectionPos, "com.pickgliss.ui.vo.DirectionPos", {
  fields(this: DirectionPos) {
    this.offsetX ??= 0;
    this.offsetY ??= 0;
    this.direction ??= 0;
  },
  describe: "v:offsetX:int;v:offsetY:int;v:direction:int",
});
