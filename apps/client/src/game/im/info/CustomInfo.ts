// Gerado de `im/info/CustomInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class CustomInfo {
  declare ID: number;
  declare Name: string;

  constructor() {
    $init(this);
  }

}
$class(CustomInfo, "im.info.CustomInfo", {
  fields(this: CustomInfo) {
    this.ID ??= 0;
    this.Name ??= null;
  },
  describe: "v:ID:int;v:Name:String",
});
