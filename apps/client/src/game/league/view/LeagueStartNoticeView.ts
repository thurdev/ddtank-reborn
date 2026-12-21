// Gerado de `league/view/LeagueStartNoticeView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class LeagueStartNoticeView extends BaseAlerFrame {
  declare _bmpNpc: Bitmap;
  declare _bmpTxt: Bitmap;

  constructor() {
    super();
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.initView();
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.dispose();
    }
  }

  initView(): void {
    this.info = new AlertInfo();
    this._info.showCancel = false;
    this._info.moveEnable = false;
    this._info.autoButtonGape = false;
    this._info.customPos = ComponentFactory.Instance.creatCustomObject("trainer.league.posBtn");
    this._bmpNpc = ComponentFactory.Instance.creatBitmap("asset.trainer.welcome.girl2");
    PositionUtils.setPos(this._bmpNpc, "league.LeagueStartNoticeView.girlPos");
    this.addToContent(this._bmpNpc);
    this._bmpTxt = ComponentFactory.Instance.creatBitmap("asset.league.leagueNotice");
    this.addToContent(this._bmpTxt);
    ChatManager.Instance.releaseFocus();
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    this._bmpTxt = null;
    this._bmpNpc = null;
  }

  show(): void {
    var _loc1_: Point = null;
    if (PlayerManager.Instance.Self._hasPopupLeagueNotice) {
      return;
    }
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.posLeagueStart");
    this.x = _loc1_.x;
    this.y = _loc1_.y;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    PlayerManager.Instance.Self._hasPopupLeagueNotice = true;
  }

}
$class(LeagueStartNoticeView, "league.view.LeagueStartNoticeView", {
  fields(this: LeagueStartNoticeView) {
    this._bmpNpc ??= null;
    this._bmpTxt ??= null;
  },
});
