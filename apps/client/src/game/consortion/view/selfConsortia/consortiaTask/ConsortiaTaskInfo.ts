// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaTaskInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init } from "@ddt/flash/as3";

export class ConsortiaTaskInfo {
  declare itemList: any[];
  declare exp: number;
  declare offer: number;
  declare riches: number;
  declare buffID: number;
  declare beginTime: Date;
  declare time: number;
  declare sortKey: any[];

  constructor() {
    $init(this);
    this.itemList = [];
  }

  addItemData(param1: number, param2: string, param3: number = 0, param4: number = 0, param5: number = 0, param6: number = 0): void {
    param1 |= 0; param3 |= 0; param4 = +param4; param5 |= 0; param6 |= 0;
    var _loc7_: any = new Object();
    $dset(_loc7_, "id", param1);
    $dset(_loc7_, "taskType", param3);
    $dset(_loc7_, "content", param2);
    $dset(_loc7_, "currenValue", param4);
    $dset(_loc7_, "targetValue", param5);
    $dset(_loc7_, "finishValue", param6);
    this.itemList.push(_loc7_);
  }

  sortItem(): void {
    var _loc2_: number = 0;
    var _loc3_: any = null;
    var _loc1_: any[] = [];
    while (_loc2_ < this.sortKey.length) {
      for (_loc3_ of $each(this.itemList)) {
        if (this.sortKey[_loc2_] == _loc3_["taskType"]) {
          _loc1_.push(_loc3_);
        }
      }
      _loc2_++;
    }
    this.itemList = _loc1_;
  }

  updateItemData(param1: number, param2: number = 0, param3: number = 0): void {
    param1 |= 0; param2 = +param2; param3 |= 0;
    var _loc4_: any = null;
    for (_loc4_ of $each(this.itemList)) {
      if (_loc4_["id"] == param1) {
        $dset(_loc4_, "currenValue", param2);
        $dset(_loc4_, "finishValue", param3);
      }
    }
  }

}
$class(ConsortiaTaskInfo, "consortion.view.selfConsortia.consortiaTask.ConsortiaTaskInfo", {
  fields(this: ConsortiaTaskInfo) {
    this.itemList ??= null;
    this.exp ??= 0;
    this.offer ??= 0;
    this.riches ??= 0;
    this.buffID ??= 0;
    this.beginTime ??= null;
    this.time ??= 0;
    this.sortKey ??= null;
    this.sortKey = [3, 4, 1, 5, 2];
  },
  describe: "v:itemList:__AS3__.vec::Vector.<Object>;v:exp:int;v:offer:int;v:riches:int;v:buffID:int;v:beginTime:Date;v:time:int",
});
