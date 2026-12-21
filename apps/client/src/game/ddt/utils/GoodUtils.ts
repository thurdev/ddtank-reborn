// Gerado de `ddt/utils/GoodUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { TimeManager } from "../manager/TimeManager";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { InventoryItemInfo } from "../data/goods/InventoryItemInfo";

export class GoodUtils {
  constructor() {
    $init(this);
  }

  static getOverdueItemsFrom(param1: DictionaryData): any[] {
    var _loc4_: Date = null;
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    var _loc7_: InventoryItemInfo = null;
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    for (_loc7_ of $each(param1)) {
      if (_loc7_) {
        if (_loc7_.IsUsed) {
          if (_loc7_.ValidDate != 0) {
            _loc4_ = DateUtils.getDateByStr(_loc7_.BeginDate);
            _loc5_ = TimeManager.Instance.TotalDaysToNow(_loc4_);
            _loc6_ = (_loc7_.ValidDate - _loc5_) * 24;
            if (_loc6_ < 24 && _loc6_ > 0) {
              _loc2_.push(_loc7_);
            }
            else if (_loc6_ <= 0) {
              _loc3_.push(_loc7_);
            }
          }
        }
      }
    }
    return [_loc2_, _loc3_];
  }

}
$class(GoodUtils, "ddt.utils.GoodUtils");
