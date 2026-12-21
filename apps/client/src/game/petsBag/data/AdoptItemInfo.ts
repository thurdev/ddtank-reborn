// Gerado de `petsBag/data/AdoptItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class AdoptItemInfo {
  declare place: number;
  declare itemAmount: number;
  declare itemTemplateId: number;

  constructor() {
    $init(this);
  }

}
$class(AdoptItemInfo, "petsBag.data.AdoptItemInfo", {
  fields(this: AdoptItemInfo) {
    this.place ??= 0;
    this.itemAmount ??= 0;
    this.itemTemplateId ??= 0;
  },
  describe: "v:place:int;v:itemAmount:int;v:itemTemplateId:int",
});
