// Gerado de `gemstone/info/GemstnoeSendInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GemstnoeSendInfo {
  declare autoBuyId: number;
  declare goodsId: number;
  declare type: number;
  declare templeteId: number;
  declare fightSpiritId: number;
  declare equipPlayce: number;
  declare place: number;
  declare pointXY: number;

  constructor() {
    $init(this);
  }

}
$class(GemstnoeSendInfo, "gemstone.info.GemstnoeSendInfo", {
  fields(this: GemstnoeSendInfo) {
    this.autoBuyId = 0;
    this.goodsId = 10010001;
    this.type = 1;
    this.templeteId = 100100;
    this.fightSpiritId = 100001;
    this.equipPlayce = 2;
    this.place ??= 0;
    this.pointXY ??= 0;
  },
  describe: "v:autoBuyId:int;v:goodsId:int;v:type:int;v:templeteId:int;v:fightSpiritId:int;v:equipPlayce:int;v:place:int;v:pointXY:int",
});
