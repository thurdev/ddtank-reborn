// Gerado de `game/actions/LivingTurnAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import type { GameLiving } from "../objects/GameLiving";

export class LivingTurnAction extends BaseAction {
  declare _movie: GameLiving;
  declare _rotation: number;
  declare _speed: number;
  declare _endPlay: string;
  declare _dir: number;
  declare _turnRo: number;
  declare isVXTGplayer: boolean;

  static readonly PLUS: number = 0;
  static readonly REDUCE: number = 1;

  constructor(param1: GameLiving, param2: number, param3: number, param4: string) {
    param2 |= 0; param3 |= 0;
    super();
    this._isFinished = false;
    this._movie = param1;
    this._rotation = param2;
    this._speed = param3;
    this._endPlay = param4;
    if (param2 == 0) {
      this.isVXTGplayer = true;
    }
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: LivingTurnAction = $as(param1, LivingTurnAction);
    if (_loc2_) {
      this._rotation = _loc2_._rotation;
      this._speed = _loc2_._speed;
      this._endPlay = _loc2_._endPlay;
      this._dir = this._movie.rotation > this._rotation ? int(int(LivingTurnAction.REDUCE)) : int(int(LivingTurnAction.PLUS));
      return true;
    }
    return false;
  }

  prepare(): void {
    if (this._rotation == 0) {
      this._movie.rotation = 0;
    }
    if (this._movie) {
      this._dir = this._movie.rotation > this._rotation ? int(int(LivingTurnAction.REDUCE)) : int(int(LivingTurnAction.PLUS));
      this._turnRo = int(this._movie.rotation);
      if (this._rotation == 0) {
        this._movie.rotation = 0;
      }
    }
    else {
      this._isFinished = true;
    }
  }

  execute(): void {
    var _loc1_: boolean = false;
    if (this._rotation == 0) {
      _loc1_ = true;
      this._movie.rotation = 0;
    }
    if (this._dir == LivingTurnAction.PLUS) {
      if (this._turnRo + this._speed >= this._rotation) {
        this.finish();
      }
      else {
        this._turnRo += this._speed;
        this._movie.rotation = this._turnRo;
        if (_loc1_) {
          this._movie.rotation = 0;
        }
      }
    }
    else if (this._turnRo - this._speed <= this._rotation) {
      this.finish();
    }
    else {
      this._turnRo -= this._speed;
      this._movie.rotation = this._turnRo;
      if (_loc1_) {
        this._movie.rotation = 0;
      }
    }
  }

  finish(): void {
    this._movie.rotation = this._rotation;
    this._movie.doAction(this._endPlay);
    if (this._rotation == 0) {
      this._movie.rotation = 0;
    }
    this._isFinished = true;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._movie.rotation = this._rotation;
    this._movie.doAction(this._endPlay);
  }

}
$class(LivingTurnAction, "game.actions.LivingTurnAction", {
  fields(this: LivingTurnAction) {
    this._movie ??= null;
    this._rotation ??= 0;
    this._speed ??= 0;
    this._endPlay ??= null;
    this._dir ??= 0;
    this._turnRo ??= 0;
    this.isVXTGplayer = false;
  },
});
