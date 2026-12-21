// Gerado de `giftSystem/data/RecordInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { RecordItemInfo } from "./RecordItemInfo";

export class RecordInfo {
  declare giftCount: number;
  declare recordList: RecordItemInfo[];

  constructor() {
    $init(this);
  }

}
$class(RecordInfo, "giftSystem.data.RecordInfo", {
  fields(this: RecordInfo) {
    this.giftCount = 0;
    this.recordList ??= null;
    this.recordList = [];
  },
  describe: "v:giftCount:int;v:recordList:__AS3__.vec::Vector.<giftSystem.data::RecordItemInfo>",
});
