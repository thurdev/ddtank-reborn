// Gerado de `latentEnergy/LatentEnergyPreTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { GoodTip } from "../ddt/view/tips/GoodTip";
import { GoodTipInfo } from "../ddt/view/tips/GoodTipInfo";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../ddt/manager/ItemManager";
import { TimeManager } from "../ddt/manager/TimeManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";

export class LatentEnergyPreTip extends GoodTip {
  declare _rightArrow: Bitmap;
  declare _laterGoodTip: GoodTip;

  constructor() {
    super();
  }

  set tipData(param1: any) {
    super.tipData = param1;
    if (!param1) {
      return;
    }
    var _loc2_: GoodTipInfo = this.getPreGoodTipInfo($as(param1, GoodTipInfo));
    if (!_loc2_) {
      return;
    }
    if (!this._rightArrow) {
      this._rightArrow = ComponentFactory.Instance.creatBitmap("asset.latentEnergy.rightArrows");
      this._rightArrow.x = this.width - 10;
      this._rightArrow.y = (this.height - this._rightArrow.height) / 2;
    }
    if (!this._laterGoodTip) {
      this._laterGoodTip = new GoodTip();
      this._laterGoodTip.x = this._tipbackgound.x + this._tipbackgound.width + 35;
    }
    this.addChild(this._laterGoodTip);
    this._laterGoodTip.tipData = _loc2_;
    this.addChild(this._rightArrow);
    this._width = this._laterGoodTip.x + this._laterGoodTip.width;
    this._height = this._laterGoodTip.height;
  }

  getPreGoodTipInfo(param1: GoodTipInfo): GoodTipInfo {
    var _loc7_: Date = null;
    var _loc2_: InventoryItemInfo = $as(param1.itemInfo, InventoryItemInfo);
    var _loc3_: GoodTipInfo = new GoodTipInfo();
    var _loc4_: InventoryItemInfo = new InventoryItemInfo();
    ObjectUtils.copyProperties(_loc4_, _loc2_);
    _loc4_.gemstoneList = _loc2_.gemstoneList;
    _loc4_.IsBinds = true;
    var _loc5_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1.latentEnergyItemId);
    if (!_loc5_) {
      return null;
    }
    var _loc6_: string = _loc5_.Property3;
    _loc4_.latentEnergyCurStr = _loc6_ + "," + _loc6_ + "," + _loc6_ + "," + _loc6_;
    if (_loc2_.isHasLatentEnergy) {
      _loc4_.latentEnergyEndTime = _loc2_.latentEnergyEndTime;
    }
    else {
      _loc7_ = new Date(TimeManager.Instance.Now().getTime() + int(_loc5_.Property4) * TimeManager.DAY_TICKS - TimeManager.HOUR_TICKS);
      _loc4_.latentEnergyEndTime = _loc7_;
    }
    _loc3_.itemInfo = _loc4_;
    return _loc3_;
  }

  get tipData(): any { return super.tipData; }
}
$class(LatentEnergyPreTip, "latentEnergy.LatentEnergyPreTip", {
  fields(this: LatentEnergyPreTip) {
    this._rightArrow ??= null;
    this._laterGoodTip ??= null;
  },
  describe: "a:tipData:Object:writeonly",
});
