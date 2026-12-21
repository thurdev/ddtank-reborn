// Gerado de `road7th/game/actions/SelfPlayerWalkAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { AnimationLevel } from "../animations/AnimationLevel";
import { GameManager } from "../../manager/GameManager";
import { GameLiving } from "../object/GameLiving";
import { PlayerFallingAction } from "./PlayerFallingAction";
import { PromptManager } from "../view/prompt/PromptManager";
import type { GameLocalPlayer } from "../object/GameLocalPlayer";

export class SelfPlayerWalkAction extends BaseAction {
  declare _player: GameLocalPlayer;
  declare _end: Point;
  declare _count: number;

  constructor(player: GameLocalPlayer) {
    super();
    this._player = player;
    this._count = 0;
    this._isFinished = false;
  }

  connect(action: BaseAction): boolean {
    return $is(action, SelfPlayerWalkAction);
  }

  isDirkeyDown(): boolean {
    if (this._player.info.direction == -1) {
      return KeyboardManager.isDown(KeyStroke.VK_A.getCode()) || KeyboardManager.isDown(Keyboard.LEFT);
    }
    return KeyboardManager.isDown(KeyStroke.VK_D.getCode()) || KeyboardManager.isDown(Keyboard.RIGHT);
  }

  prepare(): void {
    this._player.startMoving();
    this._player.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.MIDDLE });
  }

  execute(): void {
    var pos: any = null;
    var tx: number = NaN;
    if (this.isDirkeyDown() && (this._player.localPlayer.powerRatio == 0 || this._player.localPlayer.energy > 0) && this._player.localPlayer.isAttacking) {
      pos = this._player.getNextWalkPoint(this._player.info.direction);
      if (Boolean(pos)) {
        this._player.info.pos = pos;
        this._player.body.doAction(this._player.body.walkAction);
        this._player.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.MIDDLE });
        ++this._count;
        if (this._count >= 20) {
          this.sendAction();
        }
      }
      else {
        this.sendAction();
        this.finish();
        tx = this._player.x + this._player.info.direction * GameManager.MOVE_SPEED;
        if (this._player.canMoveDirection(this._player.info.direction) && this._player.canStand(tx, this._player.y) == false) {
          pos = this._player.map.findYLineNotEmptyPointDown(tx, this._player.y - GameLiving.stepY, this._player.map.bound.height);
          if (Boolean(pos)) {
            this._player.act(new PlayerFallingAction(this._player, pos, true, false));
          }
          else {
            this._player.act(new PlayerFallingAction(this._player, new Point(tx, this._player.map.bound.height - 70), false, false));
          }
        }
      }
    }
    else {
      if (this._player.localPlayer.energy <= 0) {
        PromptManager.Instance.show(PromptManager.Instance.SHOW_POWER_NOTENOGH);
      }
      this.sendAction();
      this.finish();
    }
  }

  sendAction(): void {
    this._count = 0;
  }

  finish(): void {
    this._player.stopMoving();
    this._isFinished = true;
  }

}
$class(SelfPlayerWalkAction, "road7th.game.actions.SelfPlayerWalkAction", {
  fields(this: SelfPlayerWalkAction) {
    this._player ??= null;
    this._end ??= null;
    this._count ??= 0;
  },
});
