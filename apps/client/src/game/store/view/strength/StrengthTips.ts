// Gerado de `store/view/strength/StrengthTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { GoodTip } from "../../../ddt/view/tips/GoodTip";
import { LaterEquipmentView } from "./LaterEquipmentView";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ItemStrengthenGoodsInfoManager } from "./manager/ItemStrengthenGoodsInfoManager";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { ItemStrengthenGoodsInfo } from "./vo/ItemStrengthenGoodsInfo";

export class StrengthTips extends GoodTip {
  declare _laterEquipmentView: LaterEquipmentView;

  constructor() {
    super();
  }

  init(): void {
    super.init();
  }

  addChildren(): void {
    super.addChildren();
  }

  set tipData(param1: any) {
    super.tipData = param1;
    this.laterEquipment($as(param1, GoodTipInfo));
  }

  showTip(param1: ItemTemplateInfo, param2: boolean = false): void {
    super.showTip(param1, param2);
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
    if (_loc4_ && _loc4_.StrengthenLevel < 12) {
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

  dispose(): void {
    super.dispose();
    if (this._laterEquipmentView) {
      ObjectUtils.disposeObject(this._laterEquipmentView);
    }
    this._laterEquipmentView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any { return super.tipData; }
}
$class(StrengthTips, "store.view.strength.StrengthTips", {
  fields(this: StrengthTips) {
    this._laterEquipmentView ??= null;
  },
  describe: "a:tipData:Object:writeonly",
});
