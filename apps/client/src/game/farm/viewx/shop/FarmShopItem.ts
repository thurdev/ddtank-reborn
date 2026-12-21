// Gerado de `farm/viewx/shop/FarmShopItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ServerConfigManager } from "../../../ddt/manager/ServerConfigManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ShopBuyManager } from "../../../shop/manager/ShopBuyManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class FarmShopItem extends Sprite {
  declare _payPaneBuyBtn: BaseButton;
  declare _payPaneBuyBtnHotArea: Sprite;
  declare _itemBg: Bitmap;
  declare _itemCell: ShopItemCell;
  declare _shopItemInfo: ShopItemInfo;
  declare _canBuy: boolean;
  declare _shopType: number;

  constructor() {
    super();
    $init(this);
    this.initContent();
    this.addEvent();
  }

  initContent(): void {
    this.buttonMode = true;
    this._itemBg = ComponentFactory.Instance.creatBitmap("assets.farmShop.goodItemBg");
    this._payPaneBuyBtn = ComponentFactory.Instance.creatComponentByStylename("farmshop.PayPaneBuyBtn");
    this._payPaneBuyBtnHotArea = new Sprite();
    this._payPaneBuyBtnHotArea.graphics.beginFill(0, 0);
    this._payPaneBuyBtnHotArea.graphics.drawRect(0, 0, 78, 96);
    this._payPaneBuyBtnHotArea.mouseEnabled = false;
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 60, 60);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 50;
    PositionUtils.setPos(this._itemCell, "farm.shopItem.pos");
    this.addChild(this._itemBg);
    this.addChild(this._itemCell);
    this.addChild(this._payPaneBuyBtn);
    this.addChild(this._payPaneBuyBtnHotArea);
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outhandler"));
    this._payPaneBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneBuyBtnHotArea.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__payPaneOver"));
    this._payPaneBuyBtnHotArea.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__payPaneOut"));
  }

  __payPaneOut(param1: MouseEvent): void {
    ShowTipManager.Instance.removeTip(this._payPaneBuyBtn);
  }

  __payPaneOver(param1: MouseEvent): void {
    if (this._shopItemInfo && this._shopItemInfo.LimitGrade > PlayerManager.Instance.Self.Grade) {
      this._payPaneBuyBtn.tipStyle = "ddt.view.tips.OneLineTip";
      this._payPaneBuyBtn.tipData = LanguageMgr.GetTranslation("ddt.shop.LimitGradeBuy", this._shopItemInfo.LimitGrade);
      this._payPaneBuyBtn.tipDirctions = "3,7,6";
      ShowTipManager.Instance.showTip(this._payPaneBuyBtn);
    }
    else if (!this.canBuyFert()) {
      this._payPaneBuyBtn.tipStyle = "ddt.view.tips.OneLineTip";
      this._payPaneBuyBtn.tipData = LanguageMgr.GetTranslation("ddt.shop.MinBuyFertLevel", ServerConfigManager.instance.getPrivilegeMinLevel(ServerConfigManager.PRIVILEGE_CANBUYFERT));
      this._payPaneBuyBtn.tipDirctions = "3,7,6";
      ShowTipManager.Instance.showTip(this._payPaneBuyBtn);
    }
  }

  __overHandler(param1: MouseEvent): void {
    if (!this._canBuy) {
      return;
    }
    this.filters = null;
  }

  __outhandler(param1: MouseEvent): void {
    if (!this._canBuy) {
      return;
    }
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  removeEvent(): void {
    this._payPaneBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneBuyBtnHotArea.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__payPaneOver"));
    this._payPaneBuyBtnHotArea.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__payPaneOut"));
  }

  set shopItemInfo(param1: ShopItemInfo) {
    if (this._shopItemInfo == param1) {
      return;
    }
    this._shopItemInfo = param1;
    if (param1) {
      this._itemCell.info = param1.TemplateInfo;
    }
    else {
      this._itemCell.info = null;
    }
    this.updateBtn();
  }

  invalidateItemCell(): void {
    this._payPaneBuyBtn.enable = false;
    this._payPaneBuyBtnHotArea.mouseEnabled = true;
    this.mouseEnabled = false;
    this.buttonMode = false;
    this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    this._canBuy = false;
  }

  canBuyFert(): boolean {
    return PlayerManager.Instance.Self.VIPLevel >= ServerConfigManager.instance.getPrivilegeMinLevel(ServerConfigManager.PRIVILEGE_CANBUYFERT) && PlayerManager.Instance.Self.IsVIP;
  }

  updateBtn(): void {
    if (this._shopItemInfo && PlayerManager.Instance.Self.Grade < this._shopItemInfo.LimitGrade) {
      this.invalidateItemCell();
    }
    else if (this._shopItemInfo && this._shopItemInfo.TemplateInfo.CategoryID == 32 && this._shopItemInfo.TemplateInfo.Property7 == "1") {
      if (!this.canBuyFert()) {
        this.invalidateItemCell();
      }
    }
    else {
      this._payPaneBuyBtn.enable = true;
      this._payPaneBuyBtnHotArea.mouseEnabled = false;
      this.mouseEnabled = true;
      this.buttonMode = true;
      this.filters = null;
      this._canBuy = true;
    }
  }

  __payPanelClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    if (!this._canBuy) {
      return;
    }
    if (this._shopItemInfo != null) {
      SoundManager.instance.play("008");
      ShopBuyManager.Instance.buyFarmShop(this._shopItemInfo.GoodsID, this._shopType);
    }
  }

  get shopType(): number {
    return this._shopType;
  }

  set shopType(param1: number) {
    param1 |= 0;
    if (this._shopType == param1) {
      return;
    }
    this._shopType = param1;
    this.updateBtnText();
  }

  updateBtnText(): void {
    if (this._shopType == ShopType.FARM_SEED_TYPE) {
      this._payPaneBuyBtn.backStyle = "asset.ddtshop.PayPaneBuyBtn";
      PositionUtils.setPos(this._payPaneBuyBtn, "asset.ddtshop.PayPaneBuyBtnPos");
    }
    else if (this._shopType == ShopType.FARM_PETEGG_TYPE) {
      this._payPaneBuyBtn.backStyle = "assets.farmShop.exchange";
      PositionUtils.setPos(this._payPaneBuyBtn, "asset.ddtshop.exchangePos");
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._payPaneBuyBtn) {
      ObjectUtils.disposeObject(this._payPaneBuyBtn);
    }
    this._payPaneBuyBtn = null;
    if (this._payPaneBuyBtnHotArea) {
      ObjectUtils.disposeObject(this._payPaneBuyBtnHotArea);
    }
    this._payPaneBuyBtnHotArea = null;
    if (this._itemBg) {
      ObjectUtils.disposeObject(this._itemBg);
    }
    this._itemBg = null;
    if (this._itemCell) {
      ObjectUtils.disposeObject(this._itemCell);
    }
    this._itemCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmShopItem, "farm.viewx.shop.FarmShopItem", {
  implements: [Disposeable],
  fields(this: FarmShopItem) {
    this._payPaneBuyBtn ??= null;
    this._payPaneBuyBtnHotArea ??= null;
    this._itemBg ??= null;
    this._itemCell ??= null;
    this._shopItemInfo ??= null;
    this._canBuy = true;
    this._shopType = 0;
  },
  describe: "a:shopItemInfo:ddt.data.goods::ShopItemInfo:writeonly;a:shopType:int:readwrite",
});
