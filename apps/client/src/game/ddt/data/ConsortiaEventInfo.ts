// Gerado de `ddt/data/ConsortiaEventInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaEventInfo {
  declare ID: number;
  declare ConsortiaID: number;
  declare Date: string;
  declare Type: number;
  declare NickName: string;
  declare EventValue: number;
  declare ManagerName: string;

  constructor() {
    $init(this);
  }

}
$class(ConsortiaEventInfo, "ddt.data.ConsortiaEventInfo", {
  fields(this: ConsortiaEventInfo) {
    this.ID ??= 0;
    this.ConsortiaID ??= 0;
    this.Date ??= null;
    this.Type ??= 0;
    this.NickName ??= null;
    this.EventValue ??= 0;
    this.ManagerName ??= null;
  },
  describe: "v:ID:int;v:ConsortiaID:int;v:Date:String;v:Type:int;v:NickName:String;v:EventValue:int;v:ManagerName:String",
});
