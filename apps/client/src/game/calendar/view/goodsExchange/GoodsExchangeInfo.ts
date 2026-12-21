// Gerado de `calendar/view/goodsExchange/GoodsExchangeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GoodsExchangeInfo {
  declare goodsExchangeType: number;
  declare limitType: number;
  declare limitValue: number;
  declare GoodsExchangeNum: number;

  constructor() {
    $init(this);
  }

}
$class(GoodsExchangeInfo, "calendar.view.goodsExchange.GoodsExchangeInfo", {
  fields(this: GoodsExchangeInfo) {
    this.goodsExchangeType ??= 0;
    this.limitType ??= 0;
    this.limitValue ??= 0;
    this.GoodsExchangeNum ??= 0;
  },
  describe: "v:goodsExchangeType:int;v:limitType:int;v:limitValue:int;v:GoodsExchangeNum:int",
});
