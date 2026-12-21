// Gerado de `hotSpring/vo/MapVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class MapVO {
  declare _mapWidth: number;
  declare _mapHeight: number;

  constructor() {
    $init(this);
  }

  get mapWidth(): number {
    return this._mapWidth;
  }

  get mapHeight(): number {
    return this._mapHeight;
  }

}
$class(MapVO, "hotSpring.vo.MapVO", {
  fields(this: MapVO) {
    this._mapWidth = 1200;
    this._mapHeight = 1077;
  },
  describe: "a:mapWidth:Number:readonly;a:mapHeight:Number:readonly",
});
