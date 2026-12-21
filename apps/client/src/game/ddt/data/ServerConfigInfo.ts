// Gerado de `ddt/data/ServerConfigInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ServerConfigInfo {
  declare Name: string;
  declare Value: string;

  constructor() {
    $init(this);
  }

}
$class(ServerConfigInfo, "ddt.data.ServerConfigInfo", {
  fields(this: ServerConfigInfo) {
    this.Name ??= null;
    this.Value ??= null;
  },
  describe: "v:Name:String;v:Value:String",
});
