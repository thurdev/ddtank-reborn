// Gerado de `AvatarCollection/view/AvatarCollectionTimeView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AvatarCollectionDelayConfirmFrame } from "./AvatarCollectionDelayConfirmFrame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";

export class AvatarCollectionTimeView extends Sprite {
  declare _txt: FilterFrameText;
  declare _btn: SimpleBitmapButton;
  declare _timer: Timer;
  declare _data: AvatarCollectionUnitVo;
  declare _needHonor: number;

  constructor() {
    super();
    $init(this);
    this.x = 295;
    this.y = 391;
    this.initView();
    this.initEvent();
    this.initTimer();
    this.setDefaultView();
  }

  initView(): void {
    this._txt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.timeView.txt");
    this._btn = ComponentFactory.Instance.creatComponentByStylename("avatarColl.timeView.btn");
    this.addChild(this._txt);
    this.addChild(this._btn);
  }

  initEvent(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"), false, 0, true);
  }

  clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    //var _loc2_:int = 0 / this._needHonor;//PlayerManager.Instance.Self.myHonor / this._needHonor;
    var _loc2_: number = int(PlayerManager.Instance.Self.myHonor / this._needHonor);
    var _loc3_: AvatarCollectionDelayConfirmFrame = ComponentFactory.Instance.creatComponentByStylename("avatarColl.delayConfirmFrame");
    _loc3_.show(this._needHonor, _loc2_);
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onConfirmResponse"));
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onConfirmResponse(param1: FrameEvent): void {
    var _loc3_: number = 0;
    SoundManager.instance.play("008");
    var _loc2_: AvatarCollectionDelayConfirmFrame = $as(param1.currentTarget, AvatarCollectionDelayConfirmFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onConfirmResponse"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = _loc2_.selectValue;
      if (0 < this._needHonor * _loc3_) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("avatarCollection.delayConfirmFrame.noEnoughHonor"));
      }
      else {
        SocketManager.Instance.out.sendAvatarCollectionDelayTime(this._data.id, _loc3_);
      }
    }
    _loc2_.dispose();
  }

  initTimer(): void {
    this._timer = new Timer(1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "timerHandler"), false, 0, true);
  }

  timerHandler(param1: TimerEvent): void {
    this.refreshTimePlayTxt();
  }

  refreshView(param1: AvatarCollectionUnitVo): void {
    this._data = param1;
    if (!this._data) {
      this.setDefaultView();
      this._timer.stop();
      return;
    }
    var _loc2_: number = this._data.totalItemList.length;
    var _loc3_: number = this._data.totalActivityItemCount;
    if (_loc3_ < _loc2_ / 2) {
      this.setDefaultView();
      this._timer.stop();
      this._needHonor = 99999999;
      return;
    }
    if (_loc3_ == _loc2_) {
      this._needHonor = this._data.needHonor * 2;
    }
    else {
      this._needHonor = this._data.needHonor;
    }
    this._btn.enable = true;
    this.refreshTimePlayTxt();
    this._timer.start();
  }

  refreshTimePlayTxt(): void {
    var _loc5_: string = null;
    var _loc1_: number = this._data.endTime.getTime();
    var _loc2_: number = TimeManager.Instance.Now().getTime();
    var _loc3_: number = _loc1_ - _loc2_;
    _loc3_ = _loc3_ < 0 ? Number(0) : Number(_loc3_);
    var _loc4_: number = 0;
    if (_loc3_ / TimeManager.DAY_TICKS > 1) {
      _loc4_ = int(_loc3_ / TimeManager.DAY_TICKS);
      _loc5_ = _loc4_ + LanguageMgr.GetTranslation("day");
    }
    else if (_loc3_ / TimeManager.HOUR_TICKS > 1) {
      _loc4_ = int(_loc3_ / TimeManager.HOUR_TICKS);
      _loc5_ = _loc4_ + LanguageMgr.GetTranslation("hour");
    }
    else if (_loc3_ / TimeManager.Minute_TICKS > 1) {
      _loc4_ = int(_loc3_ / TimeManager.Minute_TICKS);
      _loc5_ = _loc4_ + LanguageMgr.GetTranslation("minute");
    }
    else {
      _loc4_ = int(_loc3_ / TimeManager.Second_TICKS);
      _loc5_ = _loc4_ + LanguageMgr.GetTranslation("second");
    }
    this._txt.text = LanguageMgr.GetTranslation("avatarCollection.timeView.txt") + _loc5_;
  }

  setDefaultView(): void {
    this._txt.text = LanguageMgr.GetTranslation("avatarCollection.timeView.txt") + 0 + LanguageMgr.GetTranslation("day");
    this._btn.enable = false;
  }

  removeEvent(): void {
    this._btn.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "timerHandler"));
    }
    ObjectUtils.disposeAllChildren(this);
    this._txt = null;
    this._btn = null;
    this._timer = null;
    this._data = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionTimeView, "AvatarCollection.view.AvatarCollectionTimeView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionTimeView) {
    this._txt ??= null;
    this._btn ??= null;
    this._timer ??= null;
    this._data ??= null;
    this._needHonor ??= 0;
  },
});
