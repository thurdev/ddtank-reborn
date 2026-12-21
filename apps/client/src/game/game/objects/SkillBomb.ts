// Gerado de `game/objects/SkillBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $pre } from "@ddt/flash/as3";
import { BaseBomb } from "../../phy/bombs/BaseBomb";
import { LaserAction } from "../actions/SkillActions/LaserAction";
import { MapView } from "../view/map/MapView";
import { ActionType } from "./ActionType";
import { Player } from "../model/Player";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import type { Bomb } from "../view/Bomb";
import type { Living } from "../model/Living";
import type { BombAction } from "./BombAction";
import type { GameInfo } from "../model/GameInfo";
import type { Map } from "../../phy/maps/Map";

export class SkillBomb extends BaseBomb {
  declare _info: Bomb;
  declare _owner: Living;
  declare _lifeTime: number;
  declare _cunrrentAction: BombAction;
  declare _laserAction: LaserAction;
  declare _game: GameInfo;

  constructor(param1: Bomb, param2: Living) {
    var $pre__info: Bomb = null;
    $pre__info = param1;
    var $pre__owner: Living = null;
    $pre__owner = param2;
    super(...$pre(new.target, { "_info": $pre__info, "_owner": $pre__owner }, [$pre__info.Id]) as [any]);
  }

  get map(): MapView {
    return $as(this._map, MapView);
  }

  setMap(param1: Map): void {
    super.setMap(param1);
    if (param1) {
      this._game = this.map.game;
    }
  }

  update(param1: number): void {
    param1 = +param1;
    var _loc2_: Living = null;
    var _loc3_: Living = null;
    if (this._cunrrentAction == null) {
      this._cunrrentAction = this._info.Actions.shift();
    }
    if (this._cunrrentAction == null) {
      this.bomb();
    }
    else if (this._cunrrentAction.type == ActionType.Laser) {
      if (this._laserAction == null) {
        _loc2_ = this._game.findLiving(this._cunrrentAction.param1);
        this._laserAction = new LaserAction(_loc2_, this.map, this._cunrrentAction.param2);
        this._laserAction.prepare();
      }
      else if (this._laserAction.isFinished) {
        this._cunrrentAction = this._info.Actions.shift();
      }
      else {
        this._laserAction.execute();
      }
    }
    else if (this._cunrrentAction.type == ActionType.KILL_PLAYER) {
      _loc3_ = this._game.findLiving(this._cunrrentAction.param1);
      if (_loc3_) {
        if (Math.abs(_loc3_.blood - this._cunrrentAction.param4) > 30000 && $is(this._owner, Player)) {
          SocketManager.Instance.out.sendErrorMsg("客户端发现异常:" + this._owner.playerInfo.NickName + "打出单发炮弹" + Math.abs(_loc3_.blood - this._cunrrentAction.param4) + "的伤害");
        }
        _loc3_.updateBlood(this._cunrrentAction.param4, this._cunrrentAction.param3, 0 - this._cunrrentAction.param2);
        _loc3_.isHidden = false;
        _loc3_.bomd();
      }
      this._cunrrentAction = this._info.Actions.shift();
    }
    else {
      this._cunrrentAction = this._info.Actions.shift();
    }
  }

  DigMap(): void {
  }

  die(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    super.die();
    this.dispose();
  }

}
$class(SkillBomb, "game.objects.SkillBomb", {
  fields(this: SkillBomb) {
    this._info ??= null;
    this._owner ??= null;
    this._lifeTime ??= 0;
    this._cunrrentAction ??= null;
    this._laserAction ??= null;
    this._game ??= null;
    this._lifeTime = 0;
  },
  describe: "a:map:game.view.map::MapView:readonly",
});
