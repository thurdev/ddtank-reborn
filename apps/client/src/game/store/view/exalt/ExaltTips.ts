// Gerado de `store/view/exalt/ExaltTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StrengthTips } from "../strength/StrengthTips";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ItemStrengthenGoodsInfoManager } from "../strength/manager/ItemStrengthenGoodsInfoManager";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { LaterEquipmentView } from "../strength/LaterEquipmentView";
import type { ItemStrengthenGoodsInfo } from "../strength/vo/ItemStrengthenGoodsInfo";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class ExaltTips extends StrengthTips {
  constructor() {
    super();
  }

  laterEquipment(param1: GoodTipInfo): void {
    var _loc5_: ItemStrengthenGoodsInfo = null;
    var _loc6_: ItemTemplateInfo = null;
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: GoodTipInfo = null;
    var _loc4_: InventoryItemInfo = null;
    if (param1) {
      _loc4_ = $as(param1.itemInfo, InventoryItemInfo);
    }
    if (_loc4_ && _loc4_.StrengthenLevel < 15) {
      _loc3_ = new GoodTipInfo();
      _loc2_ = new InventoryItemInfo();
      ObjectUtils.copyProperties(_loc2_, _loc4_);
      _loc2_.StrengthenLevel += 1;
      _loc5_ = ItemStrengthenGoodsInfoManager.findItemStrengthenGoodsInfo(_loc2_.TemplateID, _loc2_.StrengthenLevel);
      if (_loc5_) {
        _loc2_.TemplateID = _loc5_.GainEquip;
        _loc6_ = ItemManager.Instance.getTemplateById(_loc2_.TemplateID);
        if (_loc6_) {
          _loc2_.Attack = _loc6_.Attack;
          _loc2_.Defence = _loc6_.Defence;
          _loc2_.Agility = _loc6_.Agility;
          _loc2_.Luck = _loc6_.Luck;
        }
      }
      _loc3_.itemInfo = _loc2_;
      if (!this._laterEquipmentView) {
        this._laterEquipmentView = new LaterEquipmentView();
      }
      this._laterEquipmentView.x = this._tipbackgound.x + this._tipbackgound.width + 35;
      if (!this.contains(this._laterEquipmentView)) {
        this.addChild(this._laterEquipmentView);
      }
      this._laterEquipmentView.tipData = _loc3_;
    }
    else {
      if (this._laterEquipmentView) {
        ObjectUtils.disposeObject(this._laterEquipmentView);
      }
      this._laterEquipmentView = null;
    }
  }

}
$class(ExaltTips, "store.view.exalt.ExaltTips");
