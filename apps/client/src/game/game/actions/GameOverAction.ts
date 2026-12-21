// Gerado de `game/actions/GameOverAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameManager } from "../GameManager";
import { RoomManager } from "../../room/RoomManager";
import { ExpView } from "../view/experience/ExpView";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { MapView } from "../view/map/MapView";
import type { GameInfo } from "../model/GameInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Living } from "../model/Living";
import type { Player } from "../model/Player";

export class GameOverAction extends BaseAction {
  declare _event: CrazyTankSocketEvent;
  declare _executed: boolean;
  declare _count: number;
  declare _map: MapView;
  declare _current: GameInfo;
  declare _func: Function;

  constructor(param1: MapView, param2: CrazyTankSocketEvent, param3: Function, param4: number = 3000) {
    param4 = +param4;
    super();
    this._func = param3;
    this._event = param2;
    this._map = param1;
    this._count = int(param4 / 40);
    this._current = GameManager.Instance.Current;
    this.readInfo(param2);
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this._executed = true;
    }
  }

  readInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: Living = null;
    var _loc6_: number = 0;
    var _loc7_: boolean = false;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: any = null;
    var _loc11_: Player = null;
    if (this._current) {
      _loc2_ = param1.pkg;
      _loc3_ = _loc2_.readInt();
      _loc4_ = 0;
      while (_loc4_ < _loc3_) {
        _loc6_ = _loc2_.readInt();
        _loc7_ = _loc2_.readBoolean();
        _loc8_ = _loc2_.readInt();
        _loc9_ = _loc2_.readInt();
        _loc10_ = {};
        _loc10_.killGP = _loc2_.readInt();
        _loc10_.hertGP = _loc2_.readInt();
        _loc10_.fightGP = _loc2_.readInt();
        _loc10_.ghostGP = _loc2_.readInt();
        _loc10_.gpForVIP = _loc2_.readInt();
        _loc10_.gpForConsortia = _loc2_.readInt();
        _loc10_.gpForSpouse = _loc2_.readInt();
        _loc10_.gpForServer = _loc2_.readInt();
        _loc10_.gpForApprenticeOnline = _loc2_.readInt();
        _loc10_.gpForApprenticeTeam = _loc2_.readInt();
        _loc10_.gpForDoubleCard = _loc2_.readInt();
        _loc10_.gpForPower = _loc2_.readInt();
        _loc10_.consortiaSkill = _loc2_.readInt();
        _loc10_.luckyExp = _loc2_.readInt();
        _loc10_.gainGP = _loc2_.readInt();
        _loc10_.offerFight = _loc2_.readInt();
        _loc10_.offerDoubleCard = _loc2_.readInt();
        _loc10_.offerVIP = _loc2_.readInt();
        _loc10_.offerService = _loc2_.readInt();
        _loc10_.offerBuff = _loc2_.readInt();
        _loc10_.offerConsortia = _loc2_.readInt();
        _loc10_.luckyOffer = _loc2_.readInt();
        _loc10_.gainOffer = _loc2_.readInt();
        _loc10_.canTakeOut = _loc2_.readInt();
        _loc10_.gameOverType = ExpView.GAME_OVER_TYPE_1;
        _loc11_ = this._current.findPlayer(_loc6_);
        if (_loc11_) {
          _loc11_.isWin = _loc7_;
          _loc11_.CurrentGP = _loc9_;
          _loc11_.CurrentLevel = _loc8_;
          _loc11_.expObj = _loc10_;
          _loc11_.GainGP = int(_loc10_.gainGP);
          _loc11_.GainOffer = int(_loc10_.gainOffer);
          _loc11_.GetCardCount = int(_loc10_.canTakeOut);
        }
        _loc4_++;
      }
      this._current.GainRiches = _loc2_.readInt();
      for (_loc5_ of $each(this._current.livings)) {
        if (_loc5_.character) {
          _loc5_.character.resetShowBitmapBig();
        }
      }
    }
  }

  cancel(): void {
    this._event.executed = true;
    this._current = null;
    this._map = null;
    this._event = null;
    this._func = null;
  }

  execute(): void {
    var _loc1_: MovieClipWrapper = null;
    _loc1_ = null;
    if (!this._executed) {
      if (this._map.hasSomethingMoving() == false && (this._map.currentPlayer == null || this._map.currentPlayer.actionCount == 0)) {
        this._executed = true;
        this._event.executed = true;
        if (this._map.currentPlayer && this._map.currentPlayer.isExist) {
          this._map.currentPlayer.beginNewTurn();
        }
        if (GameManager.Instance.Current.selfGamePlayer.isWin) {
          _loc1_ = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.winAsset") as MovieClip), true, true);
        }
        else {
          _loc1_ = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.lostAsset") as MovieClip), true, true);
        }
        SoundManager.instance.play("040");
        _loc1_.movie.x = 500;
        _loc1_.movie.y = 360;
        this._map.gameView.addChild(_loc1_.movie);
      }
    }
    else {
      --this._count;
      if (this._count <= 0) {
        this._func();
        this._isFinished = true;
        this.cancel();
      }
    }
  }

}
$class(GameOverAction, "game.actions.GameOverAction", {
  fields(this: GameOverAction) {
    this._event ??= null;
    this._executed ??= false;
    this._count ??= 0;
    this._map ??= null;
    this._current ??= null;
    this._func ??= null;
  },
});
