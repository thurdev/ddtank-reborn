// Gerado de `ddt/dailyRecord/DailiyRecordInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DailiyRecordInfo {
  declare index: number;
  declare type: number;
  declare value: string;

  constructor() {
    $init(this);
  }

  get valueList(): any[] {
    return this.value.split(",");
  }

}
$class(DailiyRecordInfo, "ddt.dailyRecord.DailiyRecordInfo", {
  fields(this: DailiyRecordInfo) {
    this.index ??= 0;
    this.type ??= 0;
    this.value ??= null;
  },
  describe: "v:index:int;v:type:int;v:value:String;a:valueList:Array:readonly",
});
