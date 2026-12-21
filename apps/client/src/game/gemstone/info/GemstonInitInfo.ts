// Gerado de `gemstone/info/GemstonInitInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { GemstListInfo } from "./GemstListInfo";

export class GemstonInitInfo {
  declare userId: number;
  declare isUp: boolean;
  declare figSpiritIdValue: string;
  declare equipPlace: number;
  declare figSpiritId: number;
  declare list: GemstListInfo[];

  constructor() {
    $init(this);
  }

}
$class(GemstonInitInfo, "gemstone.info.GemstonInitInfo", {
  fields(this: GemstonInitInfo) {
    this.userId ??= 0;
    this.isUp ??= false;
    this.figSpiritIdValue ??= null;
    this.equipPlace ??= 0;
    this.figSpiritId ??= 0;
    this.list ??= null;
  },
  describe: "v:userId:int;v:isUp:Boolean;v:figSpiritIdValue:String;v:equipPlace:int;v:figSpiritId:int;v:list:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>",
});
