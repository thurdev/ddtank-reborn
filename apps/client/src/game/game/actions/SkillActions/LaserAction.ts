// Gerado de `game/actions/SkillActions/LaserAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAction } from "../BaseAction";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SkillManager } from "../../../ddt/manager/SkillManager";
import { Player } from "../../model/Player";
import { GameCharacter } from "../../../ddt/view/character/GameCharacter";
import { Event } from "@ddt/flash/events/Event";
import { ShockMapAnimation } from "../../animations/ShockMapAnimation";
import type { GamePlayer } from "../../objects/GamePlayer";
import type { PlayerAction } from "../../../ddt/command/PlayerAction";
import type { Living } from "../../model/Living";
import type { MapView } from "../../view/map/MapView";

export class LaserAction extends BaseAction {
  declare _player: GamePlayer;
  declare _laserMovie: MovieClipWrapper;
  declare _movieComplete: boolean;
  declare _movieStarted: boolean;
  declare _shocked: boolean;
  declare _showAction: PlayerAction;
  declare _hideAction: PlayerAction;
  declare _living: Living;
  declare _map: MapView;
  declare _angle: number;
  declare _speed: number;

  static readonly radius: number = 60;

  constructor(param1: Living, param2: MapView, param3: number) {
    param3 |= 0;
    super();
    this._living = param1;
    this._map = param2;
    this._angle = param3;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    this._laserMovie = new MovieClipWrapper($as(SkillManager.createWeaponSkillMovieAsset((this._living as Player).currentWeapInfo.skill), MovieClip));
    var _loc2_: number = 0;
    if (this._living.direction == -1) {
      _loc2_ = 180 + this._angle;
      this._laserMovie.movie.scaleX = -1;
    }
    else {
      _loc2_ = this._angle;
      this._laserMovie.movie.scaleX = 1;
    }
    this._laserMovie.movie.rotation = _loc2_;
    this._laserMovie.movie.x = this._living.pos.x;
    this._laserMovie.movie.y = this._living.pos.y;
    this._map.addChild(this._laserMovie.movie);
    this._showAction = GameCharacter.SHOT;
    this._hideAction = GameCharacter.HIDEGUN;
  }

  execute(): void {
    if (!this._movieStarted) {
      this._laserMovie.addEventListener(Event.COMPLETE, $m(this, "__movieComplete"));
      this._laserMovie.movie.addEventListener(Event.ENTER_FRAME, $m(this, "__laserFrame"));
      this._laserMovie.gotoAndPlay(1);
      this._movieStarted = true;
    }
  }

  __laserFrame(param1: Event): void {
    if (this._laserMovie.movie.currentFrame >= this._laserMovie.movie.totalFrames - 6 && !this._shocked) {
      this._map.animateSet.addAnimation(new ShockMapAnimation(null));
    }
  }

  __movieComplete(param1: Event): void {
    this._laserMovie.removeEventListener(Event.COMPLETE, $m(this, "__movieComplete"));
    this._laserMovie.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__laserFrame"));
    if (this._laserMovie.movie.parent) {
      this._laserMovie.movie.parent.removeChild(this._laserMovie.movie);
    }
    this._laserMovie.dispose();
    this._isFinished = true;
  }

}
$class(LaserAction, "game.actions.SkillActions.LaserAction", {
  fields(this: LaserAction) {
    this._player ??= null;
    this._laserMovie ??= null;
    this._movieComplete = false;
    this._movieStarted = false;
    this._shocked = false;
    this._showAction ??= null;
    this._hideAction ??= null;
    this._living ??= null;
    this._map ??= null;
    this._angle ??= 0;
    this._speed ??= 0;
  },
});
