// Gerado de `ddt/view/common/BuyItemButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { ItemManager } from "../../manager/ItemManager";
import { ShopManager } from "../../manager/ShopManager";
import { GoodTipInfo } from "../tips/GoodTipInfo";
import { ComponentSetting } from "../../../com/pickgliss/ui/ComponentSetting";
import { SoundManager } from "../../manager/SoundManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../manager/LeavePageManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ShortcutBuyEvent } from "../../events/ShortcutBuyEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { BagStore } from "../../bagStore/BagStore";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { ShopItemInfo } from "../../data/goods/ShopItemInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { QuickBuyFrame } from "../../command/QuickBuyFrame";

export class BuyItemButton extends BaseButton {
  declare _itemInfo: ItemTemplateInfo;
  declare _shopItemInfo: ShopItemInfo;
  declare _needDispatchEvent: boolean;
  declare _storeTab: number;
  declare _itemID: number;

  constructor() {
    super();
  }

  setup(param1: number, param2: number, param3: boolean = false): void {
    param1 |= 0; param2 |= 0;
    this._itemID = param1;
    this._storeTab = param2;
    this._needDispatchEvent = param3;
    this.initliziItemTemplate();
  }

  initliziItemTemplate(): void {
    this._itemInfo = ItemManager.Instance.getTemplateById(this._itemID);
    this._shopItemInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(this._itemID);
    var _loc1_: GoodTipInfo = new GoodTipInfo();
    _loc1_.itemInfo = this._itemInfo;
    _loc1_.isBalanceTip = false;
    _loc1_.typeIsSecond = false;
    this.tipData = _loc1_;
  }

  __onMouseClick(param1: MouseEvent): void {
    var _loc2_: QuickBuyFrame = null;
    if (this._enable) {
      param1.stopImmediatePropagation();
      if (this.useLogID != 0 && ComponentSetting.SEND_USELOG_ID != null) {
        ComponentSetting.SEND_USELOG_ID(this.useLogID);
      }
      SoundManager.instance.play("008");
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      if (PlayerManager.Instance.Self.Money < this._shopItemInfo.getItemPrice(1).moneyValue) {
        LeavePageManager.showFillFrame();
      }
      else {
        _loc2_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
        _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
        _loc2_.itemID = this._itemID;
        _loc2_.buyFrom = this._storeTab;
        _loc2_.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY, $m(this, "__shortCutBuyHandler"));
        _loc2_.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
        LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      }
    }
  }

  removeFromStageHandler(param1: Event): void {
    BagStore.instance.reduceTipPanelNumber();
  }

  __shortCutBuyHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    if (this._needDispatchEvent) {
      this.dispatchEvent(new ShortcutBuyEvent(param1.ItemID, param1.ItemNum));
    }
  }

  dispose(): void {
    super.dispose();
    this._itemInfo = null;
    this._shopItemInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuyItemButton, "ddt.view.common.BuyItemButton", {
  fields(this: BuyItemButton) {
    this._itemInfo ??= null;
    this._shopItemInfo ??= null;
    this._needDispatchEvent ??= false;
    this._storeTab ??= 0;
    this._itemID ??= 0;
  },
});
