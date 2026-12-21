// Gerado de `ddt/data/goods/CateCoryInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class CateCoryInfo {
  declare ID: number;
  declare Name: string;
  declare Place: string;
  declare Remark: string;

  constructor() {
    $init(this);
  }

}
$class(CateCoryInfo, "ddt.data.goods.CateCoryInfo", {
  fields(this: CateCoryInfo) {
    this.ID ??= NaN;
    this.Name ??= null;
    this.Place ??= null;
    this.Remark ??= null;
  },
  describe: "v:ID:Number;v:Name:String;v:Place:String;v:Remark:String",
});
