// Gerado de `consortion/view/selfConsortia/BadgeShopItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Badge } from "./Badge";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BadgeInfo } from "../../data/BadgeInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class BadgeShopItem extends Sprite {
  declare _badge: Badge;
  declare _btn: SimpleBitmapButton;
  declare _nametxt: FilterFrameText;
  declare _day: FilterFrameText;
  declare _pay: FilterFrameText;
  declare _info: BadgeInfo;
  declare _bg: Bitmap;
  declare _alert: BaseAlerFrame;

  constructor(param1: BadgeInfo) {
    super();
    $init(this);
    this._info = param1;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consotiaii.badgeShopItemBg");
    this.addChild(this._bg);
    this._badge = new Badge(Badge.NORMAL);
    this._badge.badgeID = this._info.BadgeID;
    PositionUtils.setPos(this._badge, "badgeshopItem.pos");
    ShowTipManager.Instance.addTip(this._badge);
    this._nametxt = ComponentFactory.Instance.creatComponentByStylename("consortion.badgeShopItem.name");
    this.addChild(this._nametxt);
    this._nametxt.text = this._info.BadgeName;
    this._btn = ComponentFactory.Instance.creatComponentByStylename("consortion.buyBadgeItemBtn");
    this._day = ComponentFactory.Instance.creatComponentByStylename("consortion.shopItemBtn.day");
    this._pay = ComponentFactory.Instance.creatComponentByStylename("consortion.shopItemBtn.Pay");
    this.addChild(this._badge);
    this.addChild(this._btn);
    this._btn.addChild(this._day);
    this._btn.addChild(this._pay);
    this._pay.text = this._info.Cost.toString() + LanguageMgr.GetTranslation("consortia.Money");
    this._day.text = this._info.ValidDate.toString() + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
    if (PlayerManager.Instance.Self.consortiaInfo.Level < this._info.LimitLevel) {
      this._bg.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
  }

  initEvent(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "onClick"));
  }

  removeEvent(): void {
    this._btn.removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
  }

  onClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.consortiaInfo.Level >= this._info.LimitLevel) {
      if (PlayerManager.Instance.Self.consortiaInfo.Riches >= this._info.Cost) {
        if (this._alert) {
          this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
          ObjectUtils.disposeObject(this._alert);
        }
        this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.common.AddPricePanel.pay"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        this._alert.addEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.skillItem.click.enough1"));
        ConsortionModelControl.Instance.alertTaxFrame();
      }
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.buyBadge.levelTooLow"));
    }
  }

  onResponse(param1: FrameEvent): void {
    this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
    this._alert.dispose();
    this._alert = null;
    SoundManager.instance.playButtonSound();
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SocketManager.Instance.out.sendBuyBadge(this._info.BadgeID);
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._alert) {
      this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
      this._alert.dispose();
    }
    this._alert = null;
    ShowTipManager.Instance.removeTip(this._badge);
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    ObjectUtils.disposeObject(this._btn);
    this._btn = null;
    ObjectUtils.disposeObject(this._nametxt);
    this._nametxt = null;
    ObjectUtils.disposeObject(this._day);
    this._day = null;
    ObjectUtils.disposeObject(this._pay);
    this._pay = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadgeShopItem, "consortion.view.selfConsortia.BadgeShopItem", {
  implements: [Disposeable],
  fields(this: BadgeShopItem) {
    this._badge ??= null;
    this._btn ??= null;
    this._nametxt ??= null;
    this._day ??= null;
    this._pay ??= null;
    this._info ??= null;
    this._bg ??= null;
    this._alert ??= null;
  },
});
