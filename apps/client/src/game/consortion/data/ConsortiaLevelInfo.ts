// Gerado de `consortion/data/ConsortiaLevelInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaLevelInfo {
  declare Level: number;
  declare Count: number;
  declare Deduct: number;
  declare NeedGold: number;
  declare NeedItem: number;
  declare Reward: number;
  declare Riches: number;
  declare DeductDate: string;
  declare StoreRiches: number;
  declare SmithRiches: number;
  declare ShopRiches: number;
  declare BufferRiches: number;

  constructor() {
    $init(this);
  }

}
$class(ConsortiaLevelInfo, "consortion.data.ConsortiaLevelInfo", {
  fields(this: ConsortiaLevelInfo) {
    this.Level ??= 0;
    this.Count ??= 0;
    this.Deduct ??= 0;
    this.NeedGold ??= 0;
    this.NeedItem ??= 0;
    this.Reward ??= 0;
    this.Riches ??= 0;
    this.DeductDate ??= null;
    this.StoreRiches ??= 0;
    this.SmithRiches ??= 0;
    this.ShopRiches ??= 0;
    this.BufferRiches ??= 0;
  },
  describe: "v:Level:int;v:Count:int;v:Deduct:int;v:NeedGold:int;v:NeedItem:int;v:Reward:int;v:Riches:int;v:DeductDate:String;v:StoreRiches:int;v:SmithRiches:int;v:ShopRiches:int;v:BufferRiches:int",
});
