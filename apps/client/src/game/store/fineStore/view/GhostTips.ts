// Gerado de `store/fineStore/view/GhostTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, uint } from "@ddt/flash/as3";
import { StrengthTips } from "../../view/strength/StrengthTips";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipGhostManager } from "../../equipGhost/EquipGhostManager";
import { LaterEquipmentView } from "../../view/strength/LaterEquipmentView";

export class GhostTips extends StrengthTips {
  constructor() {
    super();
  }

  clearNextTip(): void {
    if (this._laterEquipmentView) {
      ObjectUtils.disposeObject(this._laterEquipmentView);
    }
    this._laterEquipmentView = null;
  }

  laterEquipment(param1: GoodTipInfo): void {
    var _loc2_: any = 0;
    var _loc3_: any = null;
    var _loc4_: any = 0;
    var _loc5_: any = null;
    var _loc6_: any = null;
    var _loc7_: InventoryItemInfo = null;
    if (param1) {
      _loc7_ = $as(param1.itemInfo, InventoryItemInfo);
    }
    if (_loc7_ == null) {
      this.clearNextTip();
    }
    else {
      _loc2_ = uint(0);
      if (_loc3_ = PlayerManager.Instance.Self.getGhostDataByCategoryID(_loc7_.CategoryID)) {
        _loc2_ = uint(_loc3_.level);
      }
      _loc4_ = uint(EquipGhostManager.getInstance().model.topLvDic.get(_loc7_.CategoryID));
      if (_loc2_ >= _loc4_) {
        this.clearNextTip();
      }
      else {
        _loc5_ = new GoodTipInfo();
        _loc6_ = new InventoryItemInfo();
        ObjectUtils.copyProperties(_loc6_, _loc7_);
        _loc5_.ghostLv = _loc2_ + 1;
        _loc5_.itemInfo = _loc6_;
        if (!this._laterEquipmentView) {
          this._laterEquipmentView = new LaterEquipmentView();
        }
        this._laterEquipmentView.x = this._tipbackgound.x + this._tipbackgound.width + 35;
        if (!this.contains(this._laterEquipmentView)) {
          this.addChild(this._laterEquipmentView);
        }
        this._laterEquipmentView.tipData = _loc5_;
      }
    }
  }

}
$class(GhostTips, "store.fineStore.view.GhostTips");
