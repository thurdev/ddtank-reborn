// Gerado de `consortion/data/ConsortiaAssetLevelOffer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaAssetLevelOffer {
  declare Type: number;
  declare Level: number;
  declare Riches: number;

  constructor() {
    $init(this);
  }

}
$class(ConsortiaAssetLevelOffer, "consortion.data.ConsortiaAssetLevelOffer", {
  fields(this: ConsortiaAssetLevelOffer) {
    this.Type ??= 0;
    this.Level ??= 0;
    this.Riches ??= 0;
  },
  describe: "v:Type:int;v:Level:int;v:Riches:int",
});
