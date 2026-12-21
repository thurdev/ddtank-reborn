// Gerado de `store/fineStore/view/pageBringUp/FineBringUpUpgradeTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { GoodTip } from "../../../../ddt/view/tips/GoodTip";
import { GoodTipInfo } from "../../../../ddt/view/tips/GoodTipInfo";
import { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import type { ItemTemplateInfo } from "../../../../ddt/data/goods/ItemTemplateInfo";
import type { Image } from "../../../../com/pickgliss/ui/image/Image";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class FineBringUpUpgradeTip extends GoodTip {
  declare _upgradeBeadTip: GoodTip;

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
    this.bringUpUpgradeTip($as(param1, GoodTipInfo));
  }

  showTip(param1: ItemTemplateInfo, param2: boolean = false): void {
    super.showTip(param1, param2);
  }

  bringUpUpgradeTip(param1: GoodTipInfo): void {
    var _loc3_: Image = null;
    var _loc4_: Bitmap = null;
    var _loc2_: ItemTemplateInfo = null;
    _loc3_ = null;
    _loc4_ = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc6_: GoodTipInfo = null;
    var _loc7_: InventoryItemInfo = null;
    if (param1) {
      _loc7_ = $as(param1.itemInfo, InventoryItemInfo);
    }
    if (_loc7_ && _loc7_.FusionType != 0) {
      _loc6_ = new GoodTipInfo();
      _loc5_ = new InventoryItemInfo();
      ObjectUtils.copyProperties(_loc5_, _loc7_);
      _loc2_ = ItemManager.Instance.getTemplateById(_loc7_.FusionType);
      _loc5_.TemplateID = _loc2_.TemplateID;
      _loc5_.Name = _loc2_.Name;
      _loc5_.Attack = _loc2_.Attack;
      _loc5_.Defence = _loc2_.Defence;
      _loc5_.Agility = _loc2_.Agility;
      _loc5_.Luck = _loc2_.Luck;
      _loc5_.FusionType = _loc2_.FusionType;
      _loc5_.curExp = int(_loc2_.Property2);
      if (_loc2_.FusionType == 0) {
        _loc5_.Property2 = "0";
      }
      else {
        _loc5_.Property2 = ItemManager.Instance.getTemplateById(_loc2_.FusionType).Property2;
      }
      _loc6_.itemInfo = _loc5_;
      _loc6_.beadName = ItemManager.Instance.getTemplateById(_loc5_.TemplateID).Name;
      if (!this._upgradeBeadTip) {
        this._upgradeBeadTip = new GoodTip();
      }
      this._upgradeBeadTip.tipData = _loc6_;
      _loc3_ = ComponentFactory.Instance.creat("ddtstore.strengthTips.strengthenImageBG");
      this._upgradeBeadTip.tipbackgound = _loc3_;
      _loc3_.width += 10;
      _loc3_.height += 10;
      _loc3_.x -= 5;
      _loc3_.y -= 5;
      this._upgradeBeadTip.x = this._tipbackgound.x + this._tipbackgound.width + 8;
      if (!this.contains(this._upgradeBeadTip)) {
        this.addChild(this._upgradeBeadTip);
      }
      _loc4_ = ComponentFactory.Instance.creatBitmap("asset.ddtstore.rightArrows");
      _loc4_.x = 190;
      _loc4_.y = 90;
      this.addChild(_loc4_);
    }
    else {
      if (this._upgradeBeadTip) {
        ObjectUtils.disposeObject(this._upgradeBeadTip);
      }
      this._upgradeBeadTip = null;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._upgradeBeadTip) {
      ObjectUtils.disposeObject(this._upgradeBeadTip);
    }
    this._upgradeBeadTip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any { return super.tipData; }
}
$class(FineBringUpUpgradeTip, "store.fineStore.view.pageBringUp.FineBringUpUpgradeTip", {
  fields(this: FineBringUpUpgradeTip) {
    this._upgradeBeadTip ??= null;
  },
  describe: "a:tipData:Object:writeonly",
});
