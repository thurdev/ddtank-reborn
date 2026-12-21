// Gerado de `cardSystem/data/SetsPropertyInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class SetsPropertyInfo extends EventDispatcher {
  declare condition: number;
  declare PropertiesDscripID: string;
  declare value: string;
  declare Description: string;

  constructor() {
    super();
    $init(this);
  }

}
$class(SetsPropertyInfo, "cardSystem.data.SetsPropertyInfo", {
  fields(this: SetsPropertyInfo) {
    this.condition ??= 0;
    this.PropertiesDscripID ??= null;
    this.value ??= null;
    this.Description ??= null;
  },
  describe: "v:condition:int;v:PropertiesDscripID:String;v:value:String;v:Description:String",
});
