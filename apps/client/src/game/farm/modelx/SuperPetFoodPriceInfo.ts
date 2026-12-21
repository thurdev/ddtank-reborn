// Gerado de `farm/modelx/SuperPetFoodPriceInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SuperPetFoodPriceInfo {
  declare Count: number;
  declare Money: number;
  declare ItemCount: number;

  constructor() {
    $init(this);
  }

}
$class(SuperPetFoodPriceInfo, "farm.modelx.SuperPetFoodPriceInfo", {
  fields(this: SuperPetFoodPriceInfo) {
    this.Count ??= 0;
    this.Money ??= 0;
    this.ItemCount ??= 0;
  },
  describe: "v:Count:int;v:Money:int;v:ItemCount:int",
});
