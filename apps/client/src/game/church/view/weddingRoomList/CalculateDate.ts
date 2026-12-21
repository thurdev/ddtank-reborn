// Gerado de `church/view/weddingRoomList/CalculateDate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { Point } from "@ddt/flash/geom/Point";

export class CalculateDate {
  constructor() {
    $init(this);
  }

  static start(param1: Date): any[] {
    var _loc2_: Date = new Date();
    var _loc3_: any[] = new Array();
    var _loc4_: Point = ComponentFactory.Instance.creatCustomObject("church.view.weddingRoomList.pointout");
    var _loc5_: number = int((_loc2_.valueOf() - param1.valueOf()) / (60 * 60000));
    if (_loc5_ >= 720) {
      _loc3_[0] = "<font COLOR=\'#FF0000\'>" + LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.exceedmounth") + "</font>";
      _loc3_[1] = "<font COLOR=\'#FF0000\'>" + String(_loc4_.y) + "</font>";
    }
    else if (_loc5_ >= 24 && _loc5_ < 720) {
      _loc3_[0] = "<font COLOR=\'#FF0000\'>" + String(int(_loc5_ / 24)) + LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.day") + "</font>";
      _loc3_[1] = "<font COLOR=\'#FF0000\'>" + String(_loc4_.x) + "</font>";
    }
    else if (_loc5_ < 24) {
      _loc3_[0] = LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.notenoughday");
      _loc3_[1] = "<font COLOR=\'#FF0000\'>" + String(_loc4_.x) + "</font>";
    }
    return _loc3_;
  }

  static needMoney(param1: Date): number {
    var _loc4_: number = 0;
    var _loc2_: Date = new Date();
    var _loc3_: number = int((_loc2_.valueOf() - param1.valueOf()) / (60 * 60000));
    if (_loc3_ >= 720) {
      _loc4_ = 999;
    }
    else {
      _loc4_ = 5214;
    }
    return _loc4_;
  }

}
$class(CalculateDate, "church.view.weddingRoomList.CalculateDate");
