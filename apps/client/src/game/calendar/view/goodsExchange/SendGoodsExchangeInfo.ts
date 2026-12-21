// Gerado de `calendar/view/goodsExchange/SendGoodsExchangeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SendGoodsExchangeInfo {
  declare id: number;
  declare place: number;
  declare bagType: number;

  constructor() {
    $init(this);
  }

}
$class(SendGoodsExchangeInfo, "calendar.view.goodsExchange.SendGoodsExchangeInfo", {
  fields(this: SendGoodsExchangeInfo) {
    this.id ??= 0;
    this.place ??= 0;
    this.bagType ??= 0;
  },
  describe: "v:id:int;v:place:int;v:bagType:int",
});
