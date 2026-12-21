// Gerado de `game/actions/ChangeNpcAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, int, uint } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { SimpleBox } from "../objects/SimpleBox";
import { GameManager } from "../GameManager";
import { PathInfo } from "../../ddt/data/PathInfo";
import { SmallEnemy } from "../model/SmallEnemy";
import { GameSmallEnemy } from "../objects/GameSmallEnemy";
import type { GameView } from "../view/GameView";
import type { MapView } from "../view/map/MapView";
import type { Living } from "../model/Living";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";

export class ChangeNpcAction extends BaseAction {
  declare _gameView: GameView;
  declare _map: MapView;
  declare _info: Living;
  declare _pkg: PackageIn;
  declare _event: CrazyTankSocketEvent;
  declare _ignoreSmallEnemy: boolean;

  constructor(param1: GameView, param2: MapView, param3: Living, param4: CrazyTankSocketEvent, param5: PackageIn, param6: boolean) {
    super();
    this._gameView = param1;
    this._event = param4;
    this._event.executed = false;
    this._pkg = param5;
    this._map = param2;
    this._info = param3;
    this._ignoreSmallEnemy = param6;
  }

  syncMap(): void {
    var _loc10_: number = 0;
    var _loc1_: boolean = false;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: any[] = null;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    _loc10_ = 0;
    var _loc11_: number = 0;
    var _loc12_: SimpleBox = null;
    if (this._pkg) {
      _loc1_ = this._pkg.readBoolean();
      _loc2_ = this._pkg.readByte();
      _loc3_ = this._pkg.readByte();
      _loc4_ = this._pkg.readByte();
      _loc5_ = new Array();
      _loc5_ = [_loc1_, _loc2_, _loc3_, _loc4_];
      GameManager.Instance.Current.setWind(GameManager.Instance.Current.wind, false, _loc5_);
      this._pkg.readBoolean();
      this._pkg.readInt();
      _loc6_ = this._pkg.readInt();
      _loc7_ = 0;
      while (_loc7_ < _loc6_) {
        _loc8_ = this._pkg.readInt();
        _loc9_ = this._pkg.readInt();
        _loc10_ = this._pkg.readInt();
        _loc11_ = uint(this._pkg.readInt());
        _loc12_ = new SimpleBox(_loc8_, String(PathInfo.GAME_BOXPIC), _loc11_);
        _loc12_.x = _loc9_;
        _loc12_.y = _loc10_;
        this._map.addPhysical(_loc12_);
        _loc7_++;
      }
    }
  }

  updateNpc(): void {
    var _loc1_: Living = null;
    if (GameManager.Instance.Current == null) {
      return;
    }
    for (_loc1_ of $each(GameManager.Instance.Current.livings)) {
      _loc1_.beginNewTurn();
    }
    this._map.cancelFocus();
    this._gameView.setCurrentPlayer(this._info);
    if (!this._map.smallMap.locked) {
      this.focusOnSmallEnemy();
    }
    if (!this._ignoreSmallEnemy) {
      this._ignoreSmallEnemy = true;
      this._gameView.updateControlBarState(GameManager.Instance.Current.selfGamePlayer);
      return;
    }
  }

  getClosestEnemy(): SmallEnemy {
    var _loc3_: SmallEnemy = null;
    var _loc4_: Living = null;
    var _loc1_: number = -1;
    var _loc2_: number = int(GameManager.Instance.Current.selfGamePlayer.pos.x);
    for (_loc4_ of $each(GameManager.Instance.Current.livings)) {
      if ($is(_loc4_, SmallEnemy) && _loc4_.isLiving && _loc4_.typeLiving != 3) {
        if (_loc1_ == -1 || Math.abs(_loc4_.pos.x - _loc2_) < _loc1_) {
          _loc1_ = int(Math.abs(_loc4_.pos.x - _loc2_));
          _loc3_ = $as(_loc4_, SmallEnemy);
        }
      }
    }
    return _loc3_;
  }

  focusOnSmallEnemy(): void {
    var _loc1_: SmallEnemy = this.getClosestEnemy();
    if (_loc1_) {
      if (_loc1_.LivingID && this._map.getPhysical(_loc1_.LivingID)) {
        ($as(this._map.getPhysical(_loc1_.LivingID), GameSmallEnemy)).needFocus();
        this._map.currentFocusedLiving = $as(this._map.getPhysical(_loc1_.LivingID), GameSmallEnemy);
      }
    }
  }

  execute(): void {
    this._event.executed = true;
    this.syncMap();
    this.updateNpc();
    this._isFinished = true;
  }

}
$class(ChangeNpcAction, "game.actions.ChangeNpcAction", {
  fields(this: ChangeNpcAction) {
    this._gameView ??= null;
    this._map ??= null;
    this._info ??= null;
    this._pkg ??= null;
    this._event ??= null;
    this._ignoreSmallEnemy ??= false;
  },
});
