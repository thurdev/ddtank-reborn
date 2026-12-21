// Gerado de `store/view/strength/BuyGiftBagButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BuyItemButton } from "../../../ddt/view/common/BuyItemButton";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { ShortcutBuyEvent } from "../../../ddt/events/ShortcutBuyEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BuyGiftBagButton extends BuyItemButton {
  static readonly GIFTBAG_PRICE: number = 988;

  constructor() {
    super();
  }

  initliziItemTemplate(): void {
    this._itemInfo = new ItemTemplateInfo();
    this._itemInfo.Name = LanguageMgr.GetTranslation("tank.view.common.BuyGiftBagButton.initliziItemTemplate.excellent");
    this._itemInfo.Quality = 4;
    this._itemInfo.TemplateID = 2;
    this._itemInfo.CategoryID = 11;
    this._itemInfo.Description = LanguageMgr.GetTranslation("tank.view.common.BuyGiftBagButton.initliziItemTemplate.info");
    var _loc1_: GoodTipInfo = new GoodTipInfo();
    _loc1_.itemInfo = this._itemInfo;
    _loc1_.isBalanceTip = false;
    _loc1_.typeIsSecond = false;
    this.tipData = _loc1_;
  }

  __onMouseClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    if (this._enable) {
      param1.stopImmediatePropagation();
      SoundManager.instance.play("008");
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      if (PlayerManager.Instance.Self.Money < BuyGiftBagButton.GIFTBAG_PRICE) {
        LeavePageManager.showFillFrame();
        return;
      }
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.strength.buyGift"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    }
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.doBuy();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  doBuy(): void {
    SocketManager.Instance.out.sendBuyGiftBag(EquipType.STRENGTH_GIFT_BAG);
    this.dispatchEvent(new ShortcutBuyEvent(2, 5));
  }

}
$class(BuyGiftBagButton, "store.view.strength.BuyGiftBagButton");
