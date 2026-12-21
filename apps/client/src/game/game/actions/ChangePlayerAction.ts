// Gerado de `game/actions/ChangePlayerAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { SimpleBox } from "../objects/SimpleBox";
import { LocalPlayer } from "../model/LocalPlayer";
import { GameManager } from "../GameManager";
import { RoomManager } from "../../room/RoomManager";
import { PathInfo } from "../../ddt/data/PathInfo";
import { Point } from "@ddt/flash/geom/Point";
import { TurnedLiving } from "../model/TurnedLiving";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { GameLiving } from "../objects/GameLiving";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import type { MapView } from "../view/map/MapView";
import type { Living } from "../model/Living";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";

export class ChangePlayerAction extends BaseAction {
  declare _map: MapView;
  declare _info: Living;
  declare _count: number;
  declare _changed: boolean;
  declare _pkg: PackageIn;
  declare _event: CrazyTankSocketEvent;

  constructor(param1: MapView, param2: Living, param3: CrazyTankSocketEvent, param4: PackageIn, param5: number = 200) {
    param5 = +param5;
    super();
    this._event = param3;
    this._event.executed = false;
    this._pkg = param4;
    this._map = param1;
    this._info = param2;
    this._count = int(param5 / 40);
  }

  syncMap(): void {
    var _loc14_: number = 0;
    var _loc16_: SimpleBox = null;
    var _loc7_: LocalPlayer = null;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    _loc14_ = 0;
    var _loc15_: number = 0;
    _loc16_ = null;
    var _loc17_: number = 0;
    var _loc18_: boolean = false;
    var _loc19_: number = 0;
    var _loc20_: number = 0;
    var _loc21_: number = 0;
    var _loc22_: boolean = false;
    var _loc23_: number = 0;
    var _loc24_: number = 0;
    var _loc25_: number = 0;
    var _loc26_: number = 0;
    var _loc27_: number = 0;
    var _loc28_: number = 0;
    var _loc29_: number = 0;
    var _loc30_: Living = null;
    var _loc1_: boolean = this._pkg.readBoolean();
    var _loc2_: number = this._pkg.readByte();
    var _loc3_: number = this._pkg.readByte();
    var _loc4_: number = this._pkg.readByte();
    var _loc5_: any[] = new Array();
    _loc5_ = [_loc1_, _loc2_, _loc3_, _loc4_];
    GameManager.Instance.Current.setWind(GameManager.Instance.Current.wind, this._info.LivingID == GameManager.Instance.Current.selfGamePlayer.LivingID, _loc5_);
    this._info.isHidden = this._pkg.readBoolean();
    var _loc6_: number = this._pkg.readInt();
    if ($is(this._info, LocalPlayer)) {
      _loc7_ = (this._info as LocalPlayer);
      if (_loc6_ > 0) {
        _loc7_.turnTime = _loc6_;
      }
      else {
        _loc7_.turnTime = RoomManager.getTurnTimeByType(RoomManager.Instance.current.timeType);
      }
      if (_loc6_ != RoomManager.getTurnTimeByType(RoomManager.Instance.current.timeType)) {}
    }
    var _loc8_: number = this._pkg.readInt();
    var _loc9_: number = 0;
    while (_loc9_ < _loc8_) {
      _loc12_ = this._pkg.readInt();
      _loc13_ = this._pkg.readInt();
      _loc14_ = this._pkg.readInt();
      _loc15_ = this._pkg.readInt();
      _loc16_ = new SimpleBox(_loc12_, String(PathInfo.GAME_BOXPIC), _loc15_);
      _loc16_.x = _loc13_;
      _loc16_.y = _loc14_;
      this._map.addPhysical(_loc16_);
      _loc9_++;
    }
    var _loc10_: number = this._pkg.readInt();
    var _loc11_: number = 0;
    while (_loc11_ < _loc10_) {
      _loc17_ = this._pkg.readInt();
      _loc18_ = this._pkg.readBoolean();
      _loc19_ = this._pkg.readInt();
      _loc20_ = this._pkg.readInt();
      _loc21_ = this._pkg.readInt();
      _loc22_ = this._pkg.readBoolean();
      _loc23_ = this._pkg.readInt();
      _loc24_ = this._pkg.readInt();
      _loc25_ = this._pkg.readInt();
      _loc26_ = this._pkg.readInt();
      _loc27_ = this._pkg.readInt();
      _loc28_ = this._pkg.readInt();
      _loc29_ = this._pkg.readInt();
      _loc30_ = GameManager.Instance.Current.livings.get(_loc17_);
      if (_loc30_) {
        _loc30_.updateBlood(_loc21_, 5);
        _loc30_.isNoNole = _loc22_;
        _loc30_.maxEnergy = _loc23_;
        _loc30_.psychic = _loc24_;
        if (_loc30_.isSelf) {
          _loc7_ = (_loc30_ as LocalPlayer);
          _loc7_.energy = _loc30_.maxEnergy;
          _loc7_.shootCount = _loc28_;
          _loc7_.dander = _loc25_;
          if (_loc7_.currentPet) {
            _loc7_.currentPet.MaxMP = _loc26_;
            _loc7_.currentPet.MP = _loc27_;
          }
          _loc7_.soulPropCount = 0;
          _loc7_.flyCount = _loc29_;
        }
        if (!_loc18_) {
          _loc30_.die();
        }
        else {
          _loc30_.onChange = false;
          _loc30_.pos = new Point(_loc19_, _loc20_);
          _loc30_.onChange = true;
        }
      }
      _loc11_++;
    }
    this._map.currentTurn = this._pkg.readInt();
  }

  execute(): void {
    if (!this._changed) {
      if (this._map.hasSomethingMoving() == false && (this._map.currentPlayer == null || this._map.currentPlayer.actionCount == 0)) {
        this.executeImp(false);
      }
    }
    else {
      --this._count;
      if (this._count <= 0) {
        this.changePlayer();
      }
    }
  }

  changePlayer(): void {
    if ($is(this._info, TurnedLiving)) {
      (this._info as TurnedLiving).isAttacking = true;
    }
    this._map.gameView.updateControlBarState(this._info);
    this._isFinished = true;
  }

  cancel(): void {
    this._event.executed = true;
  }

  executeImp(param1: boolean): void {
    var _loc3_: MovieClipWrapper = null;
    var _loc2_: Living = null;
    _loc3_ = null;
    if (!this._info.isExist) {
      this._isFinished = true;
      this._map.gameView.updateControlBarState(null);
      return;
    }
    if (!this._changed) {
      this._event.executed = true;
      this._changed = true;
      if (this._pkg) {
        this.syncMap();
      }
      for (_loc2_ of $each(GameManager.Instance.Current.livings)) {
        _loc2_.beginNewTurn();
      }
      this._map.gameView.setCurrentPlayer(this._info);
      ($as(this._map.getPhysical(this._info.LivingID), GameLiving)).needFocus(0, 0, { "priority": 3 });
      this._info.gemDefense = false;
      if ($is(this._info, LocalPlayer) && !param1) {
        KeyboardManager.getInstance().reset();
        SoundManager.instance.play("016");
        _loc3_ = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.TurnAsset") as MovieClip), true, true);
        _loc3_.repeat = false;
        _loc3_.movie.mouseChildren = _loc3_.movie.mouseEnabled = false;
        _loc3_.movie.x = 440;
        _loc3_.movie.y = 180;
        this._map.gameView.addChild(_loc3_.movie);
      }
      else {
        SoundManager.instance.play("038");
        this.changePlayer();
      }
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this.executeImp(true);
  }

}
$class(ChangePlayerAction, "game.actions.ChangePlayerAction", {
  fields(this: ChangePlayerAction) {
    this._map ??= null;
    this._info ??= null;
    this._count ??= 0;
    this._changed ??= false;
    this._pkg ??= null;
    this._event ??= null;
  },
});
