// Gerado de `worldboss/view/WaitingWorldBossView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { ParticleManager } from "../../par/ParticleManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { GameManager } from "../../game/GameManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import { StateManager } from "../../ddt/manager/StateManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StateType } from "../../ddt/states/StateType";
import { WorldBossRoomEvent } from "../event/WorldBossRoomEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class WaitingWorldBossView extends Component {
  declare WAITING_TIME: number;
  declare _bg: Sprite;
  declare _loadingArr: any[];
  declare _loadingText: FilterFrameText;
  declare _timeText: FilterFrameText;
  declare _waitTimer: Timer;
  declare _currentCountDown: number;
  declare _loadingIdx: number;
  declare _frame: number;

  constructor() {
    super();
    ParticleManager.initPartical(PathManager.FLASHSITE);
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
    GameManager.Instance.addEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    this._waitTimer = new Timer(1000, this.WAITING_TIME);
    this._waitTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this._waitTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
  }

  __startLoading(param1: Event): void {
    StateManager.getInGame_Step_6 = true;
    ChatManager.Instance.input.faceEnabled = false;
    if (GameManager.Instance.Current == null) {
      return;
    }
    LayerManager.Instance.clearnGameDynamic();
    StateManager.setState(StateType.ROOM_LOADING, GameManager.Instance.Current);
    StateManager.getInGame_Step_7 = true;
    this._waitTimer.stop();
    this.visible = false;
  }

  __onTimerComplete(param1: TimerEvent): void {
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.ENTER_GAME_TIME_OUT));
  }

  __onTimer(param1: TimerEvent): void {
    --this._currentCountDown;
    this._timeText.text = this._currentCountDown.toString();
  }

  initView(): void {
    this._bg = new Sprite();
    this._bg.graphics.beginFill(0, 0.6);
    this._bg.graphics.drawRect(0, 0, 1000, 600);
    this._bg.graphics.endFill();
    this._loadingText = ComponentFactory.Instance.creatComponentByStylename("worldBoss.WaitingView.loadingText");
    this._loadingText.text = this._loadingArr[0];
    this._timeText = ComponentFactory.Instance.creatComponentByStylename("worldBoss.WaitingView.timeText");
    this._timeText.text = this.WAITING_TIME.toString();
    this.addChild(this._bg);
    this.addChild(this._loadingText);
    this.addChild(this._timeText);
  }

  removeEvent(): void {
    GameManager.Instance.removeEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    this._waitTimer.stop();
    this._waitTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this._waitTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
  }

  start(): void {
    this._waitTimer.reset();
    this._waitTimer.start();
    this._frame = 0;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
  }

  __onEnterFrame(param1: Event): void {
    ++this._frame;
    if (this._frame >= 10) {
      this._loadingIdx = (this._loadingIdx + 1) % this._loadingArr.length;
      this._loadingText.text = this._loadingArr[this._loadingIdx];
      this._frame = 0;
    }
  }

  stop(): void {
    this._waitTimer.stop();
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._loadingText = null;
    this._timeText = null;
    this._waitTimer = null;
  }

}
$class(WaitingWorldBossView, "worldboss.view.WaitingWorldBossView", {
  fields(this: WaitingWorldBossView) {
    this.WAITING_TIME = 20;
    this._bg ??= null;
    this._loadingArr ??= null;
    this._loadingText ??= null;
    this._timeText ??= null;
    this._waitTimer ??= null;
    this._currentCountDown = 20;
    this._loadingIdx = 0;
    this._frame ??= 0;
    this._loadingArr = ["loading", "loading.", "loading..", "loading..."];
  },
});
