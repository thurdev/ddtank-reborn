// Gerado de `game/view/WebSpeedView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { getTimer } from "@ddt/flash/utils/functions";
import { WebSpeedEvent } from "../../ddt/events/WebSpeedEvent";
import { Event } from "@ddt/flash/events/Event";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GameManager } from "../GameManager";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { WebSpeedInfo } from "../../room/model/WebSpeedInfo";

export class WebSpeedView extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _info: WebSpeedInfo;
  declare _startTime: number;
  declare _count: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.game.webSpdIcon");
    this.addChild(this._bg);
    this._bg.setFrame(1);
    this._startTime = getTimer();
    this.__stateChanged(null);
  }

  dispose(): void {
    this._info.removeEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__stateChanged"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__frame"));
    this._info = null;
    this._bg.dispose();
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  initEvent(): void {
    this._info.addEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__stateChanged"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__frame"));
  }

  __stateChanged(param1: WebSpeedEvent): void {
    this._bg.setFrame(this._info.stateId);
    var _loc2_: any = new Object();
    $dset(_loc2_, "stateTxt", this._info.state);
    $dset(_loc2_, "delayTxt", LanguageMgr.GetTranslation("tank.game.WebSpeedView.delay") + this._info.delay.toString());
    $dset(_loc2_, "fpsTxt", LanguageMgr.GetTranslation("tank.game.WebSpeedView.frame") + this._info.fps.toString());
    $dset(_loc2_, "explain1", LanguageMgr.GetTranslation("tank.game.WebSpeedView.explain1"));
    $dset(_loc2_, "explain2", LanguageMgr.GetTranslation("tank.game.WebSpeedView.explain2"));
    this._bg.tipData = _loc2_;
  }

  __frame(param1: Event): void {
    var _loc2_: number = getTimer() - this._startTime;
    ++this._count;
    this._startTime = getTimer();
    if (this._count < 1500) {
      return;
    }
    this._info.fps = int(1000 / _loc2_);
    this._count = 0;
  }

}
$class(WebSpeedView, "game.view.WebSpeedView", {
  fields(this: WebSpeedView) {
    this._bg ??= null;
    this._info ??= null;
    this._startTime ??= NaN;
    this._count = 1500;
    this._info = GameManager.Instance.Current.selfGamePlayer.webSpeedInfo;
  },
});
