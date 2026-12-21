// Gerado de `game/actions/SelfPlayerWalkAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { KeyStroke } from "../../org/aswing/KeyStroke";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { AnimationLevel } from "../animations/AnimationLevel";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Player } from "../model/Player";
import { GameLiving } from "../objects/GameLiving";
import { PlayerFallingAction } from "./PlayerFallingAction";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { SimpleObject } from "../objects/SimpleObject";
import type { GameLocalPlayer } from "../objects/GameLocalPlayer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class SelfPlayerWalkAction extends BaseAction {
  declare _player: GameLocalPlayer;
  declare _end: Point;
  declare _count: number;
  declare _transmissionGate: boolean;

  constructor(param1: GameLocalPlayer) {
    super();
    this._player = param1;
    this._count = 0;
    this._isFinished = false;
  }

  connect(param1: BaseAction): boolean {
    return $is(param1, SelfPlayerWalkAction);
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
    var _loc1_: Point = null;
    var _loc2_: number = NaN;
    if (!this._player || !this._player.info) {
      this._isFinished = true;
      return;
    }
    if (this.isDirkeyDown() && (this._player.localPlayer.powerRatio == 0 || this._player.localPlayer.energy > 0) && this._player.localPlayer.isAttacking) {
      _loc1_ = this._player.getNextWalkPoint(this._player.info.direction * this._player.player.reverse);
      if (_loc1_) {
        this._player.info.pos = _loc1_;
        this._player.body.doAction(this._player.body.walkAction);
        this._player.body.WingState = GameCharacter.GAME_WING_MOVE;
        SoundManager.instance.play("044", false, false);
        this._player.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.MIDDLE });
        ++this._count;
        if (this._count >= 20) {
          this.sendAction();
        }
      }
      else {
        this.sendAction();
        this.finish();
        _loc2_ = this._player.x + this._player.info.direction * Player.MOVE_SPEED;
        if (this._player.canMoveDirection(this._player.info.direction) && this._player.canStand(_loc2_, this._player.y) == false) {
          _loc1_ = this._player.map.findYLineNotEmptyPointDown(_loc2_, this._player.y - GameLiving.stepY, this._player.map.bound.height);
          if (_loc1_) {
            this._player.act(new PlayerFallingAction(this._player, _loc1_, true, false));
            GameInSocketOut.sendGameStartMove(1, _loc1_.x, _loc1_.y, 0, true, this._player.map.currentTurn);
          }
          else {
            this._player.act(new PlayerFallingAction(this._player, new Point(_loc2_, this._player.map.bound.height - 70), false, false));
            GameInSocketOut.sendGameStartMove(1, _loc2_, this._player.map.bound.height, 0, false, this._player.map.currentTurn);
          }
        }
      }
    }
    else {
      if (this._player.localPlayer.energy <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.actions.SelfPlayerWalkAction"));
      }
      this.sendAction();
      this.finish();
    }
    if (RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
      this.transmissionGate();
    }
  }

  transmissionGate(): void {
    var _loc3_: any = null;
    var _loc1_: Rectangle = this._player.getCollideRect();
    _loc1_.offset(this._player.x, this._player.y);
    var _loc2_: any[] = this._player.map.getCollidedPhysicalObjects(_loc1_, this._player);
    if (_loc2_.length != 0 && this._transmissionGate) {
      for (_loc3_ of $each(_loc2_)) {
        if ($is(_loc3_, SimpleObject) && _loc3_.layerType == 3) {
          this._player.localPlayer.isAttacking = false;
          this._player.showTransmissionEffoct();
          GameInSocketOut.sendTransmissionGate(true);
          this._transmissionGate = false;
        }
      }
    }
  }

  sendAction(): void {
    GameInSocketOut.sendGameStartMove(0, this._player.x, this._player.y, this._player.info.direction, this._player.isLiving, this._player.map.currentTurn);
    this._count = 0;
  }

  finish(): void {
    this._player.stopMoving();
    this._player.doAction(GameCharacter.STAND);
    this._isFinished = true;
  }

}
$class(SelfPlayerWalkAction, "game.actions.SelfPlayerWalkAction", {
  fields(this: SelfPlayerWalkAction) {
    this._player ??= null;
    this._end ??= null;
    this._count ??= 0;
    this._transmissionGate = true;
  },
});
