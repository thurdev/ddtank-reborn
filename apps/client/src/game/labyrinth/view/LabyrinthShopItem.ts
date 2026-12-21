// Gerado de `labyrinth/view/LabyrinthShopItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ShopGoodItem } from "../../shop/view/ShopGoodItem";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LabyrinthManager } from "../LabyrinthManager";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShortcutBuyEvent } from "../../ddt/events/ShortcutBuyEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BuyFrame } from "./BuyFrame";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class LabyrinthShopItem extends ShopGoodItem {
  declare _explanation: FilterFrameText;
  declare _frame: BuyFrame;

  constructor() {
    super();
  }

  initContent(): void {
    super.initContent();
    this._itemBg.setFrame(4);
    this._payPaneBuyBtn.x = 135;
    this._payPaneBuyBtn.y = 55;
    this._payPaneGetBtn.x = 135;
    this._payPaneGetBtn.y = 55;
    this._itemNameTxt.x = 73;
    this._explanation = UICreatShortcut.creatTextAndAdd("labyrinth.view.LabyrinthShopItem.explanationText", LanguageMgr.GetTranslation("labyrinth.view.LabyrinthShopItem.explanationText", 1), this);
    this._explanation.visible = false;
    this.setItemCellSize();
    this._shopItemCellTypeBg.parent.removeChild(this._shopItemCellTypeBg);
  }

  initPrice(): void {
    this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).hardCurrencyValue);
    this._payType.setFrame(ShopGoodItem.PAYTYPE_GIFT);
    this._payPaneGivingBtn.visible = false;
  }

  set shopItemInfo(param1: ShopItemInfo) {
    super.shopItemInfo = param1;
    this.setItemName();
    this.setItemCellSize();
    this._itemBg.setFrame(4);
    this.updateCircumscribe();
  }

  updateCircumscribe(): void {
    if (!this._shopItemInfo) {
      this._explanation.visible = false;
      this._payPaneBuyBtn.visible = false;
    }
    else if (this._shopItemInfo.LimitGrade <= LabyrinthManager.Instance.model.myProgress) {
      this._explanation.visible = false;
      this._payPaneBuyBtn.visible = true;
      this._itemCellBtn.filters = null;
    }
    else {
      this._explanation.visible = true;
      this._explanation.text = LanguageMgr.GetTranslation("labyrinth.view.LabyrinthShopItem.explanationText", this._shopItemInfo.LimitGrade);
      this._explanation.y = 58;
      this._payPaneBuyBtn.visible = false;
      this._itemCellBtn.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
    }
  }

  __payPanelClick(param1: MouseEvent): void {
    var _loc2_: QuickBuyFrame = null;
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (LabyrinthManager.Instance.buyFrameEnable) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      _loc2_.setItemID(this.shopItemInfo.TemplateID, 1);
      _loc2_.buyFrom = 0;
      _loc2_.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY, $m(this, "__shortCutBuyHandler"));
      _loc2_.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    else {
      this.buy();
    }
  }

  removeFromStageHandler(param1: Event): void {
    BagStore.instance.reduceTipPanelNumber();
  }

  __shortCutBuyHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    this.dispatchEvent(new ShortcutBuyEvent(param1.ItemID, param1.ItemNum));
  }

  __onframeEvent(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.buy();
    }
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onframeEvent"));
    ObjectUtils.disposeObject(this._frame);
    this._frame = null;
  }

  buy(): void {
    var _loc1_: any[] = new Array();
    var _loc2_: any[] = new Array();
    var _loc3_: any[] = new Array();
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = [];
    var _loc7_: any[] = [];
    _loc1_.push(this.shopItemInfo.GoodsID);
    _loc2_.push(1);
    _loc3_.push("");
    _loc4_.push("");
    _loc5_.push("");
    _loc6_.push(1);
    _loc7_.push("");
    SocketManager.Instance.out.sendBuyGoods(_loc1_, _loc2_, _loc3_, _loc5_, _loc4_, null, 0, _loc6_, _loc7_);
  }

  get shopItemInfo(): any { return super.shopItemInfo; }
}
$class(LabyrinthShopItem, "labyrinth.view.LabyrinthShopItem", {
  fields(this: LabyrinthShopItem) {
    this._explanation ??= null;
    this._frame ??= null;
  },
  describe: "a:shopItemInfo:ddt.data.goods::ShopItemInfo:writeonly",
});
