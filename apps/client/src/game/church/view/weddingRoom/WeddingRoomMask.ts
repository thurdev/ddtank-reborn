// Gerado de `church/view/weddingRoom/WeddingRoomMask.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { WeddingRoomSwitchMovie } from "./WeddingRoomSwitchMovie";
import { ChatData } from "../../../ddt/view/chat/ChatData";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatInputView } from "../../../ddt/view/chat/ChatInputView";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { Event } from "@ddt/flash/events/Event";
import type { ChurchRoomController } from "../../controller/ChurchRoomController";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class WeddingRoomMask extends Sprite {
  declare _controller: ChurchRoomController;
  declare _timer: Timer;
  declare _totalTimes: number;
  declare countDownMovie: ScaleFrameImage;
  declare switchMovie: WeddingRoomSwitchMovie;
  declare _chatMsg: ChatData;

  constructor(param1: ChurchRoomController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
  }

  init(): void {
    this.countDownMovie = ComponentFactory.Instance.creat("church.room.startWeddingCountDownAsset");
    this.countDownMovie.setFrame(1);
    LayerManager.Instance.addToLayer(this.countDownMovie, LayerManager.GAME_TOP_LAYER);
    this._timer = new Timer(1000, 11);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerAlarm"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._timer.start();
  }

  __timerAlarm(param1: TimerEvent): void {
    --this._totalTimes;
    if (this._totalTimes % 2 && this._totalTimes >= 0) {
      SoundManager.instance.play("050");
    }
    this.countDownMovie.setFrame(this.countDownMovie.getFrame + 1);
  }

  __timerComplete(param1: TimerEvent): void {
    SoundManager.instance.playMusic("3001");
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerAlarm"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this.switchMovie = new WeddingRoomSwitchMovie(false);
    this.switchMovie.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.switchMovie.addEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__switchComplete"));
    this.addChild(this.switchMovie);
    this.switchMovie.playMovie();
    if (this.countDownMovie && this.countDownMovie.parent) {
      this.countDownMovie.parent.removeChild(this.countDownMovie);
    }
  }

  showMaskMovie(): void {
    this.switchMovie.playMovie();
  }

  showAlarm(param1: number): void {
    param1 >>>= 0;
    this._chatMsg = new ChatData();
    this._chatMsg.channel = ChatInputView.SYS_NOTICE;
    this._chatMsg.msg = LanguageMgr.GetTranslation("church.churchScene.SceneMask.chatMsg.msg") + param1;
    ChatManager.Instance.chat(this._chatMsg);
  }

  __click(param1: MouseEvent): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneMask.click"));
  }

  __switchComplete(param1: Event): void {
    this.dispatchEvent(new Event(WeddingRoomSwitchMovie.SWITCH_COMPLETE));
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this._chatMsg = null;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerAlarm"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    }
    this._timer = null;
    if (this.switchMovie) {
      this.switchMovie.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
      this.switchMovie.removeEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__switchComplete"));
      this.switchMovie.dispose();
    }
    this.switchMovie = null;
    if (this.countDownMovie) {
      if (this.countDownMovie.parent) {
        this.countDownMovie.parent.removeChild(this.countDownMovie);
      }
      this.countDownMovie.dispose();
    }
    this.countDownMovie = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeddingRoomMask, "church.view.weddingRoom.WeddingRoomMask", {
  fields(this: WeddingRoomMask) {
    this._controller ??= null;
    this._timer ??= null;
    this._totalTimes = 10;
    this.countDownMovie ??= null;
    this.switchMovie ??= null;
    this._chatMsg ??= null;
  },
});
