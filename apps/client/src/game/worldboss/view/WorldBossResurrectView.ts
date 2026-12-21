// Gerado de `worldboss/view/WorldBossResurrectView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { WorldBossManager } from "../WorldBossManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PackageOut } from "../../road7th/comm/PackageOut";
import { ePackageType } from "../../ddt/data/socket/ePackageType";
import { WorldBossGamePackageType } from "../model/WorldBossGamePackageType";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class WorldBossResurrectView extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _resurrectBtn: BaseButton;
  declare _timeCD: MovieClip;
  declare _txtProp: FilterFrameText;
  declare _totalCount: number;
  declare timer: Timer;
  declare alert: BaseAlerFrame;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._totalCount = param1;
    this.init();
    this.addEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("worldBossRoom.resurrectBg");
    this.addChild(this._bg);
    this._txtProp = ComponentFactory.Instance.creat("worldBossRoom.resurrect.txtProp");
    this.addChild(this._txtProp);
    this._txtProp.text = LanguageMgr.GetTranslation("worldboss.resurrectView.prop");
    this._resurrectBtn = ComponentFactory.Instance.creat("worldbossRoom.resurrect.btn");
    this.addChild(this._resurrectBtn);
    this._timeCD = ComponentFactory.Instance.creat("asset.worldboosRoom.timeCD");
    this.addChild(this._timeCD);
    this.timer = new Timer(1000, this._totalCount + 1);
    this.timer.addEventListener(TimerEvent.TIMER, $m(this, "__startCount"));
    this.timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this.timer.start();
  }

  addEvent(): void {
    this._resurrectBtn.addEventListener(MouseEvent.CLICK, $m(this, "__resurrect"));
  }

  __resurrect(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("worldboss.revive.propMoney", WorldBossManager.Instance.bossInfo.reviveMoney), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __startCount(param1: TimerEvent): void {
    if (this._totalCount < 0) {
      this.__timerComplete();
      return;
    }
    var _loc2_: string = this.setFormat(int(this._totalCount / 3600)) + ":" + this.setFormat(int(this._totalCount / 60 % 60)) + ":" + this.setFormat(int(this._totalCount % 60));
    ($as(this._timeCD["timeHour2"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(0));
    ($as(this._timeCD["timeHour"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(1));
    ($as(this._timeCD["timeMint2"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(3));
    ($as(this._timeCD["timeMint"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(4));
    ($as(this._timeCD["timeSecond2"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(6));
    ($as(this._timeCD["timeSecond"], MovieClip)).gotoAndStop("num_" + _loc2_.charAt(7));
    --this._totalCount;
  }

  removeEvent(): void {
    this._resurrectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__resurrect"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    this.alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (PlayerManager.Instance.Self.Money >= WorldBossManager.Instance.bossInfo.reviveMoney) {
          this.requestRevive();
        }
        else {
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
        }
        this.alert.dispose();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.alert.dispose();
    }
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  requestRevive(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc1_.writeByte(WorldBossGamePackageType.REQUEST_REVIVE);
    SocketManager.Instance.socket.send(_loc1_);
  }

  setFormat(param1: number): string {
    param1 |= 0;
    var _loc2_: string = param1.toString();
    if (param1 < 10) {
      _loc2_ = "0" + _loc2_;
    }
    return _loc2_;
  }

  __timerComplete(param1: TimerEvent = null): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    this.removeEvent();
    this.timer.stop();
    this.timer.removeEventListener(TimerEvent.TIMER, $m(this, "__startCount"));
    this.timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    if (this.alert) {
      this.alert.dispose();
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._bg = null;
    this._txtProp = null;
    this._resurrectBtn = null;
    this._timeCD = null;
  }

}
$class(WorldBossResurrectView, "worldboss.view.WorldBossResurrectView", {
  implements: [Disposeable],
  fields(this: WorldBossResurrectView) {
    this._bg ??= null;
    this._resurrectBtn ??= null;
    this._timeCD ??= null;
    this._txtProp ??= null;
    this._totalCount ??= 0;
    this.timer ??= null;
    this.alert ??= null;
  },
});
