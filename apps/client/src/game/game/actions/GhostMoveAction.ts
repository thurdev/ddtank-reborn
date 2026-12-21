// Gerado de `game/actions/GhostMoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { Player } from "../model/Player";
import { GameLocalPlayer } from "../objects/GameLocalPlayer";
import type { GamePlayer } from "../objects/GamePlayer";
import type { PickBoxAction } from "./PickBoxAction";

export class GhostMoveAction extends BaseAction {
  declare _startPos: Point;
  declare _target: Point;
  declare _player: GamePlayer;
  declare _vp: Point;
  declare _start: Point;
  declare _life: number;
  declare _pickBoxActions: any[];

  constructor(param1: GamePlayer, param2: Point, param3: any[] = null) {
    super();
    this._target = param2;
    this._player = param1;
    this._startPos = this._player.pos;
    this._pickBoxActions = param3;
    this._vp = this._target.subtract(this._startPos);
    this._vp.normalize(2);
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    SoundManager.instance.play("010", true);
    this._player.startMoving();
    this._player.body.doAction(GameCharacter.SOUL_MOVE);
  }

  execute(): void {
    var _loc1_: PickBoxAction = null;
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    this._player.info.direction = this._vp.x > 0 ? int(int(1)) : int(int(-1));
    if (Point.distance(this._startPos, this._target) > this._vp.length) {
      if (this._vp.length < Player.GHOST_MOVE_SPEED) {
        this._vp.normalize(this._vp.length * 1.1);
      }
      _loc2_ = this._startPos;
      this._startPos = this._startPos.add(this._vp);
      this._player.info.pos = this._startPos;
      _loc3_ = this._startPos;
      if ($is(this._player, GameLocalPlayer)) {
        ($as(this._player, GameLocalPlayer)).localPlayer.energy -= Math.round(Point.distance(_loc2_, _loc3_) / 1.5);
      }
    }
    else {
      this._player.info.pos = this._target;
      if ($is(this._player, GameLocalPlayer)) {
        (this._player as GameLocalPlayer).hideTargetMouseTip();
      }
      this.finish();
    }
    this._life += 40;
    for (_loc1_ of $each(this._pickBoxActions)) {
      if (this._life >= _loc1_.time && !_loc1_.executed) {
        _loc1_.execute(this._player);
      }
    }
  }

  finish(): void {
    this._player.body.doAction(GameCharacter.SOUL);
    this._player.stopMoving();
    this._isFinished = true;
  }

  executeAtOnce(): void {
    this._player.pos = this._target;
    super.executeAtOnce();
  }

}
$class(GhostMoveAction, "game.actions.GhostMoveAction", {
  fields(this: GhostMoveAction) {
    this._startPos ??= null;
    this._target ??= null;
    this._player ??= null;
    this._vp ??= null;
    this._start ??= null;
    this._life = 0;
    this._pickBoxActions ??= null;
  },
});
