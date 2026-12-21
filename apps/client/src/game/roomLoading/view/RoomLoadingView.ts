// Gerado de `roomLoading/view/RoomLoadingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomLoadingCharacterItem } from "./RoomLoadingCharacterItem";
import { Timer } from "@ddt/flash/utils/Timer";
import { TrainerLoader } from "../../ddt/loader/TrainerLoader";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { LevelRewardManager } from "../../trainer/controller/LevelRewardManager";
import { KeyboardShortcutsManager } from "../../ddt/manager/KeyboardShortcutsManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { RoomPlayer } from "../../room/model/RoomPlayer";
import { LoadBombManager } from "../../ddt/manager/LoadBombManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { IMController } from "../../im/IMController";
import { RoomPlayerEvent } from "../../room/events/RoomPlayerEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Quint } from "../../com/greensock/easing/Quint";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import { BallManager } from "../../ddt/manager/BallManager";
import { MapManager } from "../../ddt/manager/MapManager";
import { MapLoader } from "../../ddt/loader/MapLoader";
import { Event } from "@ddt/flash/events/Event";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { LabyrinthManager } from "../../labyrinth/LabyrinthManager";
import { WorldBossManager } from "../../worldboss/WorldBossManager";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GameInfo } from "../../game/model/GameInfo";
import type { RoomLoadingVersusItem } from "./RoomLoadingVersusItem";
import type { RoomLoadingCountDownNum } from "./RoomLoadingCountDownNum";
import type { RoomLoadingBattleFieldItem } from "./RoomLoadingBattleFieldItem";
import type { RoomLoadingTipsItem } from "./RoomLoadingTipsItem";
import type { RoomLoadingViewerItem } from "./RoomLoadingViewerItem";
import type { RoomLoadingDungeonMapItem } from "./RoomLoadingDungeonMapItem";
import type { GameNeedPetSkillInfo } from "../../game/model/GameNeedPetSkillInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { Player } from "../../game/model/Player";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";
import type { BallInfo } from "../../ddt/data/BallInfo";

export class RoomLoadingView extends Sprite {
  declare _bg: Bitmap;
  declare _gameInfo: GameInfo;
  declare _versus: RoomLoadingVersusItem;
  declare _countDownTxt: RoomLoadingCountDownNum;
  declare _battleField: RoomLoadingBattleFieldItem;
  declare _tipsItem: RoomLoadingTipsItem;
  declare _viewerItem: RoomLoadingViewerItem;
  declare _dungeonMapItem: RoomLoadingDungeonMapItem;
  declare _characterItems: RoomLoadingCharacterItem[];
  declare _countDownTimer: Timer;
  declare _selfFinish: boolean;
  declare _trainerLoad: TrainerLoader;
  declare _startTime: number;
  declare _leaving: boolean;
  declare _amountOfFinishedPlayer: number;
  declare _hasLoadedFinished: DictionaryData;
  declare blueCharacterIndex: number;
  declare redCharacterIndex: number;
  declare _unloadedmsg: string;

  constructor(param1: GameInfo) {
    super();
    $init(this);
    this._gameInfo = param1;
    this.init();
  }

  init(): void {
    if (NewHandGuideManager.Instance.mapID == 111) {
      this._startTime = new Date().getTime();
    }
    TimeManager.Instance.enterFightTime = new Date().getTime();
    LevelRewardManager.Instance.hide();
    this._characterItems = [];
    KeyboardShortcutsManager.Instance.forbiddenFull();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.Bg");
    this._versus = ComponentFactory.Instance.creatCustomObject("roomLoading.VersusItem", [RoomManager.Instance.current.gameMode]);
    this._countDownTxt = ComponentFactory.Instance.creatCustomObject("roomLoading.CountDownItem");
    this._battleField = ComponentFactory.Instance.creatCustomObject("roomLoading.BattleFieldItem", [this._gameInfo.mapIndex]);
    this._tipsItem = ComponentFactory.Instance.creatCustomObject("roomLoading.TipsItem");
    this._viewerItem = ComponentFactory.Instance.creatCustomObject("roomLoading.ViewerItem");
    if (this._gameInfo.gameMode == 7 || this._gameInfo.gameMode == 8 || this._gameInfo.gameMode == 10) {
      this._dungeonMapItem = ComponentFactory.Instance.creatCustomObject("roomLoading.DungeonMapItem");
    }
    this._selfFinish = false;
    this.addChild(this._bg);
    this.addChild(this._versus);
    this.addChild(this._countDownTxt);
    this.addChild(this._battleField);
    this.addChild(this._tipsItem);
    this.initLoadingItems();
    if (this._dungeonMapItem) {
      this.addChild(this._dungeonMapItem);
    }
    var _loc1_: number = RoomManager.Instance.current.type == RoomInfo.DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.ACADEMY_DUNGEON_ROOM ? int(int(94)) : int(int(64));
    this._countDownTimer = new Timer(1000, _loc1_);
    this._countDownTimer.addEventListener(TimerEvent.TIMER, $m(this, "__countDownTick"));
    this._countDownTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__countDownComplete"));
    this._countDownTimer.start();
    StateManager.currentStateType = StateType.GAME_LOADING;
  }

  initLoadingItems(): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: RoomPlayer = null;
    var _loc9_: RoomPlayer = null;
    var _loc10_: number = 0;
    var _loc12_: GameNeedPetSkillInfo = null;
    var _loc13_: RoomPlayer = null;
    var _loc14_: RoomLoadingCharacterItem = null;
    var _loc15_: Point = null;
    var _loc16_: Player = null;
    var _loc17_: PetInfo = null;
    var _loc18_: number = 0;
    var _loc19_: PetSkillTemplateInfo = null;
    var _loc20_: BallInfo = null;
    var _loc1_: number = this._gameInfo.roomPlayers.length;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc6_: any[] = this._gameInfo.roomPlayers;
    LoadBombManager.Instance.loadFullRoomPlayersBomb(_loc6_);
    LoadBombManager.Instance.loadSpecialBomb();
    for (_loc8_ of $each(_loc6_)) {
      if (PlayerManager.Instance.Self.ID == _loc8_.playerInfo.ID) {
        _loc7_ = _loc8_.team;
      }
    }
    for (_loc9_ of $each(_loc6_)) {
      if (!_loc9_.isViewer) {
        if (_loc9_.team == RoomPlayer.BLUE_TEAM) {
          _loc4_++;
        }
        else {
          _loc5_++;
        }
        if (!(RoomManager.Instance.current.type == RoomInfo.FREE_MODE && _loc9_.team != _loc7_)) {
          IMController.Instance.saveRecentContactsID(_loc9_.playerInfo.ID);
        }
      }
    }
    _loc10_ = 0;
    while (_loc10_ < _loc1_) {
      _loc13_ = this._gameInfo.roomPlayers[_loc10_];
      _loc13_.addEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__onLoadingFinished"));
      if (_loc13_.isViewer) {
        if (this.contains(this._tipsItem)) {
          this.removeChild(this._tipsItem);
        }
        this.addChild(this._viewerItem);
      }
      else {
        _loc14_ = new RoomLoadingCharacterItem(_loc13_);
        if (_loc13_.team == RoomPlayer.BLUE_TEAM) {
          PositionUtils.setPos(_loc14_, "asset.roomLoading.CharacterItemBluePos_" + _loc4_.toString() + "_" + (_loc2_ + 1).toString());
          _loc15_ = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.CharacterItemBlueFromPos_" + (_loc2_ + 1).toString());
          TweenMax.from(_loc14_, 0.5, { "x": _loc15_.x, "y": _loc15_.y, "ease": $m(Quint, "easeIn"), "delay": 1 + _loc2_ * 0.2 });
          _loc2_++;
        }
        else {
          PositionUtils.setPos(_loc14_, "asset.roomLoading.CharacterItemRedPos_" + _loc5_.toString() + "_" + (_loc3_ + 1).toString());
          _loc15_ = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.CharacterItemRedFromPos_" + (_loc3_ + 1).toString());
          TweenMax.from(_loc14_, 0.5, { "x": _loc15_.x, "y": _loc15_.y, "ease": $m(Quint, "easeIn"), "delay": 1 + _loc3_ * 0.2 });
          _loc3_++;
        }
        this._characterItems.push(_loc14_);
        this.addChild(_loc14_);
        _loc16_ = this._gameInfo.findLivingByPlayerID(_loc13_.playerInfo.ID, _loc13_.playerInfo.ZoneID);
        _loc16_.movie = _loc13_.movie;
        _loc16_.character = _loc13_.character;
        _loc16_.character.showGun = true;
        if (_loc14_.x < 500) {
          _loc16_.character.x = -118;
          _loc16_.character.show(false, -1);
          _loc14_.index = this.blueCharacterIndex;
          ++this.blueCharacterIndex;
        }
        else {
          _loc16_.character.x = 37;
          _loc16_.character.show(false, 1);
          _loc14_.index = this.redCharacterIndex;
          ++this.redCharacterIndex;
        }
        _loc16_.character.y = 32;
        _loc16_.movie.show(true, -1);
        _loc17_ = _loc16_.playerInfo.currentPet;
        if (_loc17_) {
          LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetGameAssetUrl(_loc17_.GameAssetUrl), BaseLoader.MODULE_LOADER);
          for (_loc18_ of $each(_loc17_.equipdSkills)) {
            if (_loc18_ > 0) {
              _loc19_ = PetSkillManager.getSkillByID(_loc18_);
              if (_loc19_.EffectPic) {
                LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetSkillEffect(_loc19_.EffectPic), BaseLoader.MODULE_LOADER);
              }
              if (_loc19_.NewBallID != -1) {
                _loc20_ = BallManager.findBall(_loc19_.NewBallID);
                _loc20_.loadBombAsset();
                _loc20_.loadCraterBitmap();
              }
            }
          }
        }
      }
      _loc10_++;
    }
    var _loc11_: number = 0;
    while (_loc11_ < this._gameInfo.neededMovies.length) {
      if (this._gameInfo.neededMovies[_loc11_].type == 2) {
        this._gameInfo.neededMovies[_loc11_].startLoad();
      }
      else if (this._gameInfo.neededMovies[_loc11_].type == 1) {
        this._gameInfo.neededMovies[_loc11_].startLoad();
      }
      _loc11_++;
    }
    for (_loc12_ of $each(this._gameInfo.neededPetSkillResource)) {
      _loc12_.startLoad();
    }
    this._gameInfo.loaderMap = new MapLoader(MapManager.getMapInfo(this._gameInfo.mapIndex));
    this._gameInfo.loaderMap.load();
    switch (NewHandGuideManager.Instance.mapID) {
      case 111:
        this._trainerLoad = new TrainerLoader("1");
        break;
      case 112:
        this._trainerLoad = new TrainerLoader("2");
        break;
      case 113:
        this._trainerLoad = new TrainerLoader("3");
        break;
      case 114:
        this._trainerLoad = new TrainerLoader("4");
        break;
      case 115:
        this._trainerLoad = new TrainerLoader("5");
        break;
      case 116:
        this._trainerLoad = new TrainerLoader("6");
    }
    if (this._trainerLoad) {
      this._trainerLoad.load();
    }
  }

  __onLoadingFinished(param1: Event): void {
    var _loc2_: RoomPlayer = $as(param1.currentTarget, RoomPlayer);
    if (_loc2_.progress < 100 || this._hasLoadedFinished.hasKey(_loc2_)) {
      return;
    }
    ++this._amountOfFinishedPlayer;
    this._hasLoadedFinished.add(_loc2_, _loc2_);
    if (this._amountOfFinishedPlayer == this._gameInfo.roomPlayers.length) {
      this.leave();
    }
  }

  leave(): void {
    if (!this._leaving) {
      this._characterItems.forEach((param1: RoomLoadingCharacterItem, param2: number, param3: RoomLoadingCharacterItem[]): void => {
        param2 |= 0;
        param1.disappear(param1.index.toString());
      });
      this._leaving = true;
    }
  }

  __countDownTick(param1: TimerEvent): void {
    this._selfFinish = this.checkProgress();
    this._countDownTxt.updateNum();
    if (this._selfFinish) {
      this.dispatchEvent(new Event(Event.COMPLETE));
      if (NewHandGuideManager.Instance.mapID == 111) {
        WeakGuildManager.Instance.timeStatistics(1, this._startTime);
      }
    }
  }

  __countDownComplete(param1: TimerEvent): void {
    if (!this._selfFinish) {
      if (RoomManager.Instance.current.type == RoomInfo.MATCH_ROOM || RoomManager.Instance.current.type == RoomInfo.CHALLENGE_ROOM) {
        StateManager.setState(StateType.ROOM_LIST);
      }
      else if (RoomManager.Instance.current.type == RoomInfo.FRESHMAN_ROOM) {
        StateManager.setState(StateType.MAIN);
      }
      else if (RoomManager.Instance.current.type == RoomInfo.FIGHT_LIB_ROOM) {
        StateManager.setState(StateType.MAIN);
      }
      else if (RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
        StateManager.setState(StateType.MAIN, $m(LabyrinthManager.Instance, "show"));
      }
      else if (RoomManager.Instance.current.type == RoomInfo.WORLD_BOSS_FIGHT) {
        WorldBossManager.IsSuccessStartGame = false;
        StateManager.setState(StateType.WORLDBOSS_ROOM);
      }
      else {
        StateManager.setState(StateType.DUNGEON_LIST);
      }
    }
  }

  checkProgress(): boolean {
    var _loc3_: RoomPlayer = null;
    var _loc4_: GameNeedPetSkillInfo = null;
    var _loc5_: number = 0;
    var _loc7_: Player = null;
    var _loc8_: PetInfo = null;
    var _loc9_: number = 0;
    var _loc10_: PetSkillTemplateInfo = null;
    var _loc11_: BallInfo = null;
    this._unloadedmsg = "";
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    for (_loc3_ of $each(this._gameInfo.roomPlayers)) {
      if (!_loc3_.isViewer) {
        _loc7_ = this._gameInfo.findLivingByPlayerID(_loc3_.playerInfo.ID, _loc3_.playerInfo.ZoneID);
        if (_loc7_.character.completed) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += _loc3_.playerInfo.NickName + "gameplayer.character.completed false\n";
          this._unloadedmsg += _loc7_.character.getCharacterLoadLog();
        }
        _loc1_++;
        if (_loc7_.movie.completed) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += _loc3_.playerInfo.NickName + "gameplayer.movie.completed false\n";
        }
        _loc1_++;
        if (LoadBombManager.Instance.getLoadBombComplete(_loc3_.currentWeapInfo)) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += "LoadBombManager.getLoadBombComplete(info.currentWeapInfo) false" + LoadBombManager.Instance.getUnloadedBombString(_loc3_.currentWeapInfo) + "\n";
        }
        _loc1_++;
        _loc8_ = _loc7_.playerInfo.currentPet;
        if (_loc8_) {
          if (_loc8_.assetReady) {
            _loc2_++;
          }
          _loc1_++;
          for (_loc9_ of $each(_loc8_.equipdSkills)) {
            if (_loc9_ > 0) {
              _loc10_ = PetSkillManager.getSkillByID(_loc9_);
              if (_loc10_.EffectPic) {
                if (ModuleLoader.hasDefinition(_loc10_.EffectClassLink)) {
                  _loc2_++;
                }
                else {
                  this._unloadedmsg += "ModuleLoader.hasDefinition(skill.EffectClassLink):" + _loc10_.EffectClassLink + " false\n";
                }
                _loc1_++;
              }
              if (_loc10_.NewBallID != -1) {
                _loc11_ = BallManager.findBall(_loc10_.NewBallID);
                if (_loc11_.isComplete()) {
                  _loc2_++;
                }
                else {
                  this._unloadedmsg += "BallManager.findBall(skill.NewBallID):" + _loc10_.NewBallID + "false\n";
                }
                _loc1_++;
              }
            }
          }
        }
      }
    }
    for (_loc4_ of $each(this._gameInfo.neededPetSkillResource)) {
      if (_loc4_.effect) {
        if (ModuleLoader.hasDefinition(_loc4_.effectClassLink)) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += "ModuleLoader.hasDefinition(" + _loc4_.effectClassLink + ") false\n";
        }
        _loc1_++;
      }
    }
    _loc5_ = 0;
    while (_loc5_ < this._gameInfo.neededMovies.length) {
      if (this._gameInfo.neededMovies[_loc5_].type == 2) {
        if (ModuleLoader.hasDefinition(this._gameInfo.neededMovies[_loc5_].classPath)) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += "ModuleLoader.hasDefinition(_gameInfo.neededMovies[i].classPath):" + this._gameInfo.neededMovies[_loc5_].classPath + " false\n";
        }
        _loc1_++;
      }
      else if (this._gameInfo.neededMovies[_loc5_].type == 1) {
        if (LoadBombManager.Instance.getLivingBombComplete(this._gameInfo.neededMovies[_loc5_].bombId)) {
          _loc2_++;
        }
        else {
          this._unloadedmsg += "LoadBombManager.getLivingBombComplete(_gameInfo.neededMovies[i].bombId):" + this._gameInfo.neededMovies[_loc5_].bombId + " false\n";
        }
        _loc1_++;
      }
      _loc5_++;
    }
    if (this._gameInfo.loaderMap.completed) {
      _loc2_++;
    }
    else {
      this._unloadedmsg += "_gameInfo.loaderMap.completed false\n";
    }
    _loc1_++;
    if (LoadBombManager.Instance.getLoadSpecialBombComplete()) {
      _loc2_++;
    }
    else {
      this._unloadedmsg += "LoadBombManager.getLoadSpecialBombComplete() false  " + LoadBombManager.Instance.getUnloadedSpecialBombString() + "\n";
    }
    _loc1_++;
    if (this._trainerLoad) {
      if (this._trainerLoad.completed) {
        _loc2_++;
      }
      else {
        this._unloadedmsg += "_trainerLoad.completed false\n";
      }
      _loc1_++;
    }
    var _loc6_: number = int(_loc2_ / _loc1_ * 100);
    GameInSocketOut.sendLoadingProgress(_loc6_);
    RoomManager.Instance.current.selfRoomPlayer.progress = _loc6_;
    return _loc1_ == _loc2_;
  }

  dispose(): void {
    KeyboardShortcutsManager.Instance.cancelForbidden();
    this._countDownTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__countDownTick"));
    this._countDownTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__countDownComplete"));
    this._countDownTimer.stop();
    this._countDownTimer = null;
    ObjectUtils.disposeObject(this._trainerLoad);
    ObjectUtils.disposeObject(this._bg);
    this._versus.dispose();
    this._countDownTxt.dispose();
    this._battleField.dispose();
    this._tipsItem.dispose();
    this._viewerItem.dispose();
    var _loc1_: number = 0;
    while (_loc1_ < this._characterItems.length) {
      TweenMax.killTweensOf(this._characterItems[_loc1_]);
      this._characterItems[_loc1_].dispose();
      this._characterItems[_loc1_] = null;
      _loc1_++;
    }
    if (this._dungeonMapItem) {
      ObjectUtils.disposeObject(this._dungeonMapItem);
      this._dungeonMapItem = null;
    }
    this._characterItems = null;
    this._trainerLoad = null;
    this._bg = null;
    this._gameInfo = null;
    this._versus = null;
    this._countDownTxt = null;
    this._battleField = null;
    this._tipsItem = null;
    this._countDownTimer = null;
    this._viewerItem = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingView, "roomLoading.view.RoomLoadingView", {
  implements: [Disposeable],
  fields(this: RoomLoadingView) {
    this._bg ??= null;
    this._gameInfo ??= null;
    this._versus ??= null;
    this._countDownTxt ??= null;
    this._battleField ??= null;
    this._tipsItem ??= null;
    this._viewerItem ??= null;
    this._dungeonMapItem ??= null;
    this._characterItems ??= null;
    this._countDownTimer ??= null;
    this._selfFinish ??= false;
    this._trainerLoad ??= null;
    this._startTime ??= NaN;
    this._leaving = false;
    this._amountOfFinishedPlayer = 0;
    this._hasLoadedFinished ??= null;
    this.blueCharacterIndex = 1;
    this.redCharacterIndex = 1;
    this._unloadedmsg = "";
    this._hasLoadedFinished = new DictionaryData();
  },
});
