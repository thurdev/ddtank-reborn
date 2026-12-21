// Gerado de `ddt/manager/PlayerStateManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "./PlayerManager";
import { PlayerState } from "../data/player/PlayerState";
import { SocketManager } from "./SocketManager";

export class PlayerStateManager {
  declare _timer: Timer;

  static readonly AWAY_TIME: number = 300;
  static _instance: PlayerStateManager = null;

  constructor(param1: SingleTonForce) {
    $init(this);
  }

  static get Instance(): PlayerStateManager {
    if (PlayerStateManager._instance == null) {
      PlayerStateManager._instance = new PlayerStateManager(new SingleTonForce());
    }
    return PlayerStateManager._instance;
  }

  setup(): void {
    this._timer = new Timer(PlayerStateManager.AWAY_TIME * 1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "timerComplete"));
    this._timer.start();
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "onStageClick"), false, int.MAX_VALUE);
  }

  timerComplete(param1: TimerEvent): void {
    PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.AWAY);
    SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
  }

  onStageClick(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.playerState.StateID == PlayerState.AWAY) {
      PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.ONLINE, PlayerState.AUTO);
      SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
    }
    this._timer.reset();
    this._timer.start();
  }

}
$class(PlayerStateManager, "ddt.manager.PlayerStateManager", {
  fields(this: PlayerStateManager) {
    this._timer ??= null;
  },
});

class SingleTonForce {
  constructor() {
    $init(this);
  }

}
$class(SingleTonForce, "ddt.manager.SingleTonForce");
