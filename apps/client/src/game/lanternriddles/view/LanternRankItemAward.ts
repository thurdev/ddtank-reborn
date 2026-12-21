// Gerado de `lanternriddles/view/LanternRankItemAward.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import type { LanternAwardInfo } from "../data/LanternAwardInfo";

export class LanternRankItemAward extends Sprite {
  declare _awardVec: BagCell[];

  static AWARD_NUM: number = 3;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    var _loc1_: BagCell = null;
    this._awardVec = [];
    var _loc2_: number = 0;
    while (_loc2_ < LanternRankItemAward.AWARD_NUM) {
      _loc1_ = new BagCell(_loc2_, null, true, null, false);
      _loc1_.BGVisible = false;
      _loc1_.setContentSize(28, 28);
      _loc1_.x = _loc2_ * 35;
      _loc1_.y = 3;
      this.addChild(_loc1_);
      this._awardVec.push(_loc1_);
      _loc2_++;
    }
  }

  set info(param1: LanternAwardInfo[]) {
    var _loc3_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new InventoryItemInfo();
      _loc3_.TemplateID = param1[_loc2_].TempId;
      _loc3_.IsBinds = param1[_loc2_].IsBind;
      _loc3_.ValidDate = param1[_loc2_].ValidDate;
      this._awardVec[_loc2_].info = ItemManager.fill(_loc3_);
      this._awardVec[_loc2_].setCount(param1[_loc2_].AwardNum);
      _loc2_++;
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    if (this._awardVec) {
      _loc1_ = 0;
      while (_loc1_ < LanternRankItemAward.AWARD_NUM) {
        this._awardVec[_loc1_].dispose();
        this._awardVec[_loc1_] = null;
        _loc1_++;
      }
      this._awardVec.length = 0;
      this._awardVec = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LanternRankItemAward, "lanternriddles.view.LanternRankItemAward", {
  fields(this: LanternRankItemAward) {
    this._awardVec ??= null;
  },
  describe: "a:info:__AS3__.vec::Vector.<lanternriddles.data::LanternAwardInfo>:writeonly",
});
