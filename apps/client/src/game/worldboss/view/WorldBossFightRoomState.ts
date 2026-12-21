// Gerado de `worldboss/view/WorldBossFightRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseRoomState } from "../../room/view/states/BaseRoomState";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { StateType } from "../../ddt/states/StateType";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { WorldBossManager } from "../WorldBossManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { StateManager } from "../../ddt/manager/StateManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { BaseStateView } from "../../ddt/states/BaseStateView";

export class WorldBossFightRoomState extends BaseRoomState {
  declare black: Sprite;
  declare timer: Timer;

  static IsSuccessStartGame: boolean = false;

  constructor() {
    super();
  }

  getType(): string {
    return StateType.WORLDBOSS_FIGHT_ROOM;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    MainToolBar.Instance.hide();
    LayerManager.Instance.clearnGameDynamic();
    this.black = new Sprite();
    this.black.graphics.beginFill(0, 1);
    this.black.graphics.drawRect(0, 0, 1000, 600);
    this.black.graphics.endFill();
    this.addChild(this.black);
    SocketManager.Instance.out.enterUserGuide(WorldBossManager.Instance.currentPVE_ID, 14);
    if (!WorldBossManager.Instance.bossInfo.fightOver) {
      WorldBossFightRoomState.IsSuccessStartGame = true;
      GameInSocketOut.sendGameStart();
      SocketManager.Instance.out.sendWorldBossRoomStauts(2);
      this.waitForGameStart();
    }
    else {
      StateManager.setState(StateType.WORLDBOSS_ROOM);
    }
  }

  waitForGameStart(): void {
    this.timer = new Timer(10000, 1);
    this.timer.addEventListener(TimerEvent.TIMER, $m(this, "__gotoBack"));
    this.timer.start();
  }

  __gotoBack(param1: TimerEvent): void {
    this.timer.reset();
    this.timer.removeEventListener(TimerEvent.TIMER, $m(this, "__gotoBack"));
    WorldBossFightRoomState.IsSuccessStartGame = false;
    StateManager.setState(StateType.WORLDBOSS_ROOM);
  }

  leaving(param1: BaseStateView): void {
    if (this.timer && this.timer.running) {
      this.timer.reset();
      this.timer.removeEventListener(TimerEvent.TIMER, $m(this, "__gotoBack"));
    }
    if (this.black && this.black.parent) {
      this.black.parent.removeChild(this.black);
    }
    super.leaving(param1);
  }

}
$class(WorldBossFightRoomState, "worldboss.view.WorldBossFightRoomState", {
  fields(this: WorldBossFightRoomState) {
    this.black ??= null;
    this.timer ??= null;
  },
});
