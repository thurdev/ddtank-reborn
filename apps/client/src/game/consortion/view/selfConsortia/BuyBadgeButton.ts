// Gerado de `consortion/view/selfConsortia/BuyBadgeButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Badge } from "./Badge";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BadgeShopFrame } from "./BadgeShopFrame";

export class BuyBadgeButton extends Sprite {
  declare _bg: Bitmap;
  declare _buyBadgeTxt: Bitmap;
  declare _badge: Badge;
  declare _badgeID: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  onClick(param1: MouseEvent): void {
    var _loc2_: BadgeShopFrame = null;
    if (PlayerManager.Instance.Self.consortiaInfo.ChairmanID == PlayerManager.Instance.Self.ID) {
      SoundManager.instance.playButtonSound();
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("consortion.badgeShopFrame");
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND, true);
    }
  }

  onMouseOver(param1: MouseEvent): void {
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  onMouseOut(param1: MouseEvent): void {
    this.filters = [];
  }

  initView(): void {
    this.buttonMode = PlayerManager.Instance.Self.consortiaInfo.ChairmanID == PlayerManager.Instance.Self.ID;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.buyBadgeBtnBg");
    this._buyBadgeTxt = ComponentFactory.Instance.creatBitmap("asset.consortion.buyBadgeBtnTxt");
    this._badge = new Badge(Badge.LARGE);
    this.addChild(this._bg);
    this.addChild(this._buyBadgeTxt);
    this.addChild(this._badge);
    PositionUtils.setPos(this._badge, "consortiaBadgeBtn.badge.pos");
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "onMouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "onMouseOut"));
  }

  get badgeID(): number {
    return this._badgeID;
  }

  set badgeID(param1: number) {
    param1 |= 0;
    if (this._badgeID == param1) {
      return;
    }
    this._badgeID = param1;
    this._buyBadgeTxt.visible = this._badgeID == 0;
    if (PlayerManager.Instance.Self.consortiaInfo.BadgeID > 0) {
      this._badge.buyDate = DateUtils.dealWithStringDate(PlayerManager.Instance.Self.consortiaInfo.BadgeBuyTime);
      ShowTipManager.Instance.addTip(this._badge);
    }
    this._badge.badgeID = param1;
    this._badge.visible = this._badgeID > 0;
  }

  dispose(): void {
    this.removeEvent();
    ShowTipManager.Instance.removeTip(this._badge);
    this._badge.dispose();
    this._badge = null;
    ObjectUtils.disposeObject(this._buyBadgeTxt);
    this._buyBadgeTxt = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuyBadgeButton, "consortion.view.selfConsortia.BuyBadgeButton", {
  implements: [Disposeable],
  fields(this: BuyBadgeButton) {
    this._bg ??= null;
    this._buyBadgeTxt ??= null;
    this._badge ??= null;
    this._badgeID ??= 0;
  },
  describe: "a:badgeID:int:readwrite",
});
