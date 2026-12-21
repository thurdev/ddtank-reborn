// Gerado de `church/vo/SceneMapVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export class SceneMapVO {
  declare mapID: number;
  declare mapName: string;
  declare mapW: number;
  declare mapH: number;
  declare defaultPos: Point;

  constructor() {
    $init(this);
  }

}
$class(SceneMapVO, "church.vo.SceneMapVO", {
  fields(this: SceneMapVO) {
    this.mapID = 1;
    this.mapName ??= null;
    this.mapW ??= NaN;
    this.mapH ??= NaN;
    this.defaultPos ??= null;
  },
  describe: "v:mapID:int;v:mapName:String;v:mapW:Number;v:mapH:Number;v:defaultPos:flash.geom::Point",
});
