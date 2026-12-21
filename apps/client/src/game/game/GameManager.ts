// Gerado de `game/GameManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GameInfo } from "./model/GameInfo";
import { BloodNumberCreater } from "./view/effects/BloodNumberCreater";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { RoomInfo } from "../room/model/RoomInfo";
import { SocketManager } from "../ddt/manager/SocketManager";
import { GameEvent } from "../ddt/events/GameEvent";
import { Event } from "@ddt/flash/events/Event";
import { Player } from "./model/Player";
import { RoomManager } from "../room/RoomManager";
import { RoomPlayer } from "../room/model/RoomPlayer";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LocalPlayer } from "./model/LocalPlayer";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { MissionInfo } from "../ddt/data/map/MissionInfo";
import { PetInfo } from "../pet/date/PetInfo";
import { SelfInfo } from "../ddt/data/player/SelfInfo";
import { PetInfoManager } from "../ddt/manager/PetInfoManager";
import { QueueManager } from "../ddt/manager/QueueManager";
import { BuffInfo } from "../ddt/data/BuffInfo";
import { GameNeedMovieInfo } from "./model/GameNeedMovieInfo";
import { GameNeedPetSkillInfo } from "./model/GameNeedPetSkillInfo";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ExpTweenManager } from "./view/experience/ExpTweenManager";
import { Point } from "@ddt/flash/geom/Point";
import { BuffManager } from "../ddt/manager/BuffManager";
import { Pet } from "./model/Pet";
import { PathManager } from "../ddt/manager/PathManager";
import { WeakGuildManager } from "../trainer/controller/WeakGuildManager";
import { TimeManager } from "../ddt/manager/TimeManager";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { PetSkillManager } from "../ddt/manager/PetSkillManager";
import { BallManager } from "../ddt/manager/BallManager";
import { ChatData } from "../ddt/view/chat/ChatData";
import { ChatInputView } from "../ddt/view/chat/ChatInputView";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ChatFormats } from "../ddt/view/chat/ChatFormats";
import { ChatManager } from "../ddt/manager/ChatManager";
import type { GameView } from "./view/GameView";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import type { FightBuffInfo } from "../ddt/data/FightBuffInfo";
import type { PetSkillTemplateInfo } from "../pet/date/PetSkillTemplateInfo";
import type { BallInfo } from "../ddt/data/BallInfo";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { DictionaryData } from "../road7th/data/DictionaryData";

export class GameManager extends EventDispatcher {
  declare _current: GameInfo;
  declare _numCreater: BloodNumberCreater;
  declare currentNum: number;
  declare bossName: string;
  declare _loaderArray: any[];
  declare _gameView: GameView;
  declare _addLivingEvtVec: CrazyTankSocketEvent[];
  declare _setPropertyEvtVec: CrazyTankSocketEvent[];
  declare _livingFallingEvtVec: CrazyTankSocketEvent[];
  declare _livingShowBloodEvtVec: CrazyTankSocketEvent[];
  declare _addMapThingEvtVec: CrazyTankSocketEvent[];
  declare _livingActionMappingEvtVec: CrazyTankSocketEvent[];
  declare _updatePhysicObjectEvtVec: CrazyTankSocketEvent[];
  declare _playerBloodEvtVec: CrazyTankSocketEvent[];
  declare viewCompleteFlag: boolean;
  declare TryAgain: number;
  declare petSkillList: any[];
  declare _recevieLoadSocket: boolean;

  static readonly START_LOAD: string = "StartLoading";
  static MinLevelDuplicate: number = 8;
  static readonly SKILL_INFO_INIT_GAME: string = "skillInfoInitGame";
  static readonly ENTER_MISSION_RESULT: string = "EnterMissionResult";
  static readonly ENTER_ROOM: string = "EnterRoom";
  static readonly LEAVE_MISSION: string = "leaveMission";
  static readonly ENTER_DUNGEON: string = "EnterDungeon";
  static readonly PLAYER_CLICK_PAY: string = "PlayerClickPay";
  static _instance: GameManager = null;
  static readonly MissionGiveup: number = 0;
  static readonly MissionAgain: number = 1;
  static readonly MissionTimeout: number = 2;

  constructor() {
    super();
    $init(this);
  }

  static isAcademyRoom(param1: GameInfo): boolean {
    return param1.roomType == RoomInfo.ACADEMY_DUNGEON_ROOM;
  }

  static isDungeonRoom(param1: GameInfo): boolean {
    return param1.roomType == RoomInfo.DUNGEON_ROOM || param1.roomType == RoomInfo.LANBYRINTH_ROOM || param1.roomType == RoomInfo.SPECIAL_ACTIVITY_DUNGEON;
  }

  static isLanbyrinthRoom(param1: GameInfo): boolean {
    return param1.roomType == RoomInfo.LANBYRINTH_ROOM;
  }

  static isFightLib(param1: GameInfo): boolean {
    return param1.roomType == RoomInfo.FIGHT_LIB_ROOM;
  }

  static isFreshMan(param1: GameInfo): boolean {
    return param1.roomType == RoomInfo.FRESHMAN_ROOM;
  }

  static get Instance(): GameManager {
    if (GameManager._instance == null) {
      GameManager._instance = new GameManager();
    }
    return GameManager._instance;
  }

  get Current(): GameInfo {
    return this._current;
  }

  initData(): void {
    this._loaderArray = new Array();
    this._addLivingEvtVec = [];
    this._setPropertyEvtVec = [];
    this._livingFallingEvtVec = [];
    this._livingShowBloodEvtVec = [];
    this._addMapThingEvtVec = [];
    this._livingActionMappingEvtVec = [];
    this._updatePhysicObjectEvtVec = [];
    this._playerBloodEvtVec = [];
  }

  set trainerCurrent(param1: GameInfo) {
    this._current = param1;
  }

  setup(): void {
    this.initData();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ADD_LIVING, $m(this, "__addLiving"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_PROPERTY, $m(this, "__objectSetProperty"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LIVING_FALLING, $m(this, "__livingFalling"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LIVING_SHOW_BLOOD, $m(this, "__livingShowBlood"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_CREATE, $m(this, "__createGame"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_START, $m(this, "__gameStart"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_LOAD, $m(this, "__beginLoad"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOAD, $m(this, "__loadprogress"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_ALL_MISSION_OVER, $m(this, "__missionAllOver"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_TAKE_OUT, $m(this, "__takeOut"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SHOW_CARDS, $m(this, "__showAllCard"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_MISSION_INFO, $m(this, "__gameMissionInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_MISSION_START, $m(this, "__gameMissionStart"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_MISSION_PREPARE, $m(this, "__gameMissionPrepare"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_ROOM_INFO, $m(this, "__missionInviteRoomInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAY_INFO_IN_GAME, $m(this, "__updatePlayInfoInGame"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_MISSION_TRY_AGAIN, $m(this, "__missionTryAgain"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOAD_RESOURCE, $m(this, "__loadResource"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUFF_OBTAIN, $m(this, "__buffObtain"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUFF_UPDATE, $m(this, "__buffUpdate"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ADD_MAP_THINGS, $m(this, "__addMapThing"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACTION_MAPPING, $m(this, "__livingActionMapping"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.UPDATE_BOARD_STATE, $m(this, "__updatePhysicObject"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_BLOOD, $m(this, "__playerBlood"));
  }

  ClearAllCrazyTankSocketEvent(): void {
    this._addLivingEvtVec.length = 0;
    this._setPropertyEvtVec.length = 0;
    this._livingFallingEvtVec.length = 0;
    this._livingShowBloodEvtVec.length = 0;
    this._addMapThingEvtVec.length = 0;
    this._livingActionMappingEvtVec.length = 0;
    this._updatePhysicObjectEvtVec.length = 0;
    this._playerBloodEvtVec.length = 0;
  }

  __addLiving(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._addLivingEvtVec.push(param1);
    }
    else {
      this._gameView.addliving(param1);
    }
  }

  __updatePhysicObject(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._updatePhysicObjectEvtVec.push(param1);
    }
    else {
      this._gameView.updatePhysicObject(param1);
    }
  }

  __livingActionMapping(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._livingActionMappingEvtVec.push(param1);
    }
    else {
      this._gameView.livingActionMapping(param1);
    }
  }

  __addMapThing(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._addMapThingEvtVec.push(param1);
    }
    else {
      this._gameView.addMapThing(param1);
    }
  }

  __playerBlood(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._playerBloodEvtVec.push(param1);
    }
    else {
      this._gameView.playerBlood(param1);
    }
  }

  __objectSetProperty(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._setPropertyEvtVec.push(param1);
    }
    else {
      this._gameView.objectSetProperty(param1);
    }
  }

  __livingFalling(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._livingFallingEvtVec.push(param1);
    }
    else {
      this._gameView.livingFalling(param1);
    }
  }

  __livingShowBlood(param1: CrazyTankSocketEvent): void {
    if (!this.viewCompleteFlag) {
      this._livingShowBloodEvtVec.push(param1);
    }
    else {
      this._gameView.livingShowBlood(param1);
    }
  }

  __missionTryAgain(param1: CrazyTankSocketEvent): void {
    this.TryAgain = param1.pkg.readInt();
    this.dispatchEvent(new GameEvent(GameEvent.MISSIONAGAIN, this.TryAgain));
  }

  __skillInfoInit(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    this.petSkillList = [];
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = _loc2_.readInt();
      _loc6_ = _loc2_.readInt();
      this.petSkillList.push({ "id": _loc5_, "cd": _loc6_ });
      _loc2_.readInt();
      _loc4_++;
    }
    this.dispatchEvent(new Event(GameManager.SKILL_INFO_INIT_GAME));
  }

  __updatePlayInfoInGame(param1: CrazyTankSocketEvent): void {
    var _loc11_: Player = null;
    var _loc2_: RoomInfo = RoomManager.Instance.current;
    if (_loc2_ == null) {
      return;
    }
    var _loc3_: PackageIn = param1.pkg;
    var _loc4_: number = _loc3_.readInt();
    var _loc5_: number = _loc3_.readInt();
    var _loc6_: number = _loc3_.readInt();
    var _loc7_: number = _loc3_.readInt();
    var _loc8_: number = _loc3_.readInt();
    var _loc9_: boolean = _loc3_.readBoolean();
    var _loc10_: RoomPlayer = RoomManager.Instance.current.findPlayerByID(_loc5_);
    if (_loc4_ != PlayerManager.Instance.Self.ZoneID || _loc10_ == null || this._current == null) {
      return;
    }
    if (_loc10_.isSelf) {
      _loc11_ = new LocalPlayer(PlayerManager.Instance.Self, _loc7_, _loc6_, _loc8_);
    }
    else {
      _loc11_ = new Player(_loc10_.playerInfo, _loc7_, _loc6_, _loc8_);
    }
    _loc11_.isReady = _loc9_;
    if (_loc11_.movie) {
      _loc11_.movie.setDefaultAction(_loc11_.movie.standAction);
    }
    this._current.addRoomPlayer(_loc10_);
    if (_loc10_.isViewer) {
      this._current.addGameViewer(_loc11_);
    }
    else {
      this._current.addGamePlayer(_loc11_);
    }
    if (_loc10_.isSelf) {
      StateManager.setState(StateType.MISSION_ROOM);
    }
  }

  __missionInviteRoomInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: GameInfo = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: MissionInfo = null;
    var _loc7_: number = 0;
    var _loc8_: PlayerInfo = null;
    var _loc9_: RoomPlayer = null;
    var _loc10_: boolean = false;
    var _loc11_: number = 0;
    var _loc12_: string = null;
    var _loc13_: string = null;
    var _loc14_: number = 0;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: number = 0;
    var _loc18_: boolean = false;
    var _loc19_: Player = null;
    if (RoomManager.Instance.current) {
      _loc2_ = param1.pkg;
      _loc3_ = new GameInfo();
      _loc3_.mapIndex = _loc2_.readInt();
      _loc3_.roomType = _loc2_.readInt();
      _loc3_.gameMode = _loc2_.readInt();
      _loc3_.timeType = _loc2_.readInt();
      RoomManager.Instance.current.timeType = _loc3_.timeType;
      _loc4_ = _loc2_.readInt();
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        _loc7_ = _loc2_.readInt();
        _loc8_ = PlayerManager.Instance.findPlayer(_loc7_);
        _loc8_.beginChanges();
        _loc9_ = RoomManager.Instance.current.findPlayerByID(_loc7_);
        if (_loc9_ == null) {
          _loc9_ = new RoomPlayer(_loc8_);
          _loc8_.ID = _loc7_;
        }
        _loc8_.ZoneID = PlayerManager.Instance.Self.ZoneID;
        _loc8_.NickName = _loc2_.readUTF();
        _loc10_ = _loc2_.readBoolean();
        _loc8_.typeVIP = _loc2_.readByte();
        _loc8_.VIPLevel = _loc2_.readInt();
        _loc8_.Sex = _loc2_.readBoolean();
        _loc8_.Hide = _loc2_.readInt();
        _loc8_.Style = _loc2_.readUTF();
        _loc8_.Colors = _loc2_.readUTF();
        _loc8_.Skin = _loc2_.readUTF();
        _loc8_.Grade = _loc2_.readInt();
        _loc8_.Repute = _loc2_.readInt();
        _loc8_.WeaponID = _loc2_.readInt();
        if (_loc8_.WeaponID > 0) {
          _loc11_ = _loc2_.readInt();
          _loc12_ = _loc2_.readUTF();
          _loc13_ = _loc2_.readDateString();
        }
        _loc8_.DeputyWeaponID = _loc2_.readInt();
        _loc8_.ConsortiaID = _loc2_.readInt();
        _loc8_.ConsortiaName = _loc2_.readUTF();
        _loc8_.badgeID = _loc2_.readInt();
        _loc14_ = _loc2_.readInt();
        _loc15_ = _loc2_.readInt();
        _loc8_.DailyLeagueFirst = _loc2_.readBoolean();
        _loc8_.DailyLeagueLastScore = _loc2_.readInt();
        _loc8_.commitChanges();
        _loc9_.team = _loc2_.readInt();
        _loc3_.addRoomPlayer(_loc9_);
        _loc16_ = _loc2_.readInt();
        _loc17_ = _loc2_.readInt();
        _loc18_ = _loc2_.readBoolean();
        if (_loc9_.isSelf) {
          _loc19_ = new LocalPlayer(PlayerManager.Instance.Self, _loc16_, _loc9_.team, _loc17_);
        }
        else {
          _loc19_ = new Player(_loc9_.playerInfo, _loc16_, _loc9_.team, _loc17_);
        }
        _loc19_.isReady = _loc18_;
        _loc19_.currentWeapInfo.refineryLevel = _loc11_;
        if (!_loc10_) {
          _loc3_.addGamePlayer(_loc19_);
        }
        else {
          if (_loc9_.isSelf) {
            _loc3_.setSelfGamePlayer(_loc19_);
          }
          _loc3_.addGameViewer(_loc19_);
        }
        _loc5_++;
      }
      this._current = _loc3_;
      _loc6_ = new MissionInfo();
      _loc6_.name = _loc2_.readUTF();
      _loc6_.pic = _loc2_.readUTF();
      _loc6_.success = _loc2_.readUTF();
      _loc6_.failure = _loc2_.readUTF();
      _loc6_.description = _loc2_.readUTF();
      _loc6_.totalMissiton = _loc2_.readInt();
      _loc6_.missionIndex = _loc2_.readInt();
      _loc6_.nextMissionIndex = _loc6_.missionIndex + 1;
      this._current.missionInfo = _loc6_;
      this._current.hasNextMission = true;
    }
  }

  __createGame(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: GameInfo = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: string = null;
    var _loc8_: number = 0;
    var _loc9_: PlayerInfo = null;
    var _loc10_: RoomPlayer = null;
    var _loc11_: string = null;
    var _loc12_: boolean = false;
    var _loc13_: number = 0;
    var _loc14_: number = 0;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: Player = null;
    var _loc18_: number = 0;
    var _loc19_: number = 0;
    var _loc20_: number = 0;
    var _loc21_: string = null;
    var _loc22_: string = null;
    var _loc23_: number = 0;
    var _loc24_: PetInfo = null;
    var _loc25_: number = 0;
    var _loc26_: number = 0;
    var _loc27_: number = 0;
    var _loc28_: number = 0;
    var _loc29_: number = 0;
    if (RoomManager.Instance.current) {
      _loc2_ = param1.pkg;
      _loc3_ = new GameInfo();
      _loc3_.roomType = _loc2_.readInt();
      _loc3_.gameMode = _loc2_.readInt();
      _loc3_.timeType = _loc2_.readInt();
      RoomManager.Instance.current.timeType = _loc3_.timeType;
      _loc4_ = _loc2_.readInt();
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        _loc6_ = _loc2_.readInt();
        _loc7_ = _loc2_.readUTF();
        _loc8_ = _loc2_.readInt();
        _loc9_ = PlayerManager.Instance.findPlayer(_loc8_, _loc6_);
        _loc9_.beginChanges();
        _loc10_ = RoomManager.Instance.current.findPlayerByID(_loc8_, _loc6_);
        if (_loc10_ == null) {
          _loc10_ = new RoomPlayer(_loc9_);
        }
        _loc9_.ID = _loc8_;
        _loc9_.ZoneID = _loc6_;
        _loc11_ = _loc2_.readUTF();
        _loc12_ = _loc2_.readBoolean();
        if (_loc12_ && _loc10_.place < 8) {
          _loc10_.place = 8;
        }
        if (!($is(_loc10_, SelfInfo))) {
          _loc9_.NickName = _loc11_;
        }
        _loc9_.typeVIP = _loc2_.readByte();
        _loc9_.VIPLevel = _loc2_.readInt();
        if (PlayerManager.Instance.isChangeStyleTemp(_loc9_.ID)) {
          _loc2_.readBoolean();
          _loc2_.readInt();
          _loc2_.readUTF();
          _loc2_.readUTF();
          _loc2_.readUTF();
        }
        else {
          _loc9_.Sex = _loc2_.readBoolean();
          _loc9_.Hide = _loc2_.readInt();
          _loc9_.Style = _loc2_.readUTF();
          _loc9_.Colors = _loc2_.readUTF();
          _loc9_.Skin = _loc2_.readUTF();
        }
        _loc9_.Grade = _loc2_.readInt();
        _loc9_.Repute = _loc2_.readInt();
        _loc9_.WeaponID = _loc2_.readInt();
        if (_loc9_.WeaponID != 0) {
          _loc20_ = _loc2_.readInt();
          _loc21_ = _loc2_.readUTF();
          _loc22_ = _loc2_.readDateString();
        }
        _loc9_.DeputyWeaponID = _loc2_.readInt();
        _loc9_.Nimbus = _loc2_.readInt();
        _loc9_.IsShowConsortia = _loc2_.readBoolean();
        _loc9_.ConsortiaID = _loc2_.readInt();
        _loc9_.ConsortiaName = _loc2_.readUTF();
        _loc9_.badgeID = _loc2_.readInt();
        _loc13_ = _loc2_.readInt();
        _loc14_ = _loc2_.readInt();
        _loc9_.WinCount = _loc2_.readInt();
        _loc9_.TotalCount = _loc2_.readInt();
        _loc9_.FightPower = _loc2_.readInt();
        _loc9_.apprenticeshipState = _loc2_.readInt();
        _loc9_.masterID = _loc2_.readInt();
        _loc9_.setMasterOrApprentices(_loc2_.readUTF());
        _loc9_.AchievementPoint = _loc2_.readInt();
        _loc9_.honor = _loc2_.readUTF();
        _loc9_.Offer = _loc2_.readInt();
        _loc9_.DailyLeagueFirst = _loc2_.readBoolean();
        _loc9_.DailyLeagueLastScore = _loc2_.readInt();
        _loc9_.commitChanges();
        _loc10_.playerInfo.IsMarried = _loc2_.readBoolean();
        if (_loc10_.playerInfo.IsMarried) {
          _loc10_.playerInfo.SpouseID = _loc2_.readInt();
          _loc10_.playerInfo.SpouseName = _loc2_.readUTF();
        }
        _loc10_.additionInfo.resetAddition();
        _loc10_.additionInfo.GMExperienceAdditionType = Number(_loc2_.readInt() / 100);
        _loc10_.additionInfo.AuncherExperienceAddition = Number(_loc2_.readInt() / 100);
        _loc10_.additionInfo.GMOfferAddition = Number(_loc2_.readInt() / 100);
        _loc10_.additionInfo.AuncherOfferAddition = Number(_loc2_.readInt() / 100);
        _loc10_.additionInfo.GMRichesAddition = Number(_loc2_.readInt() / 100);
        _loc10_.additionInfo.AuncherRichesAddition = Number(_loc2_.readInt() / 100);
        _loc10_.team = _loc2_.readInt();
        _loc3_.addRoomPlayer(_loc10_);
        _loc15_ = _loc2_.readInt();
        _loc16_ = _loc2_.readInt();
        if (_loc10_.isSelf) {
          _loc17_ = new LocalPlayer(PlayerManager.Instance.Self, _loc15_, _loc10_.team, _loc16_);
        }
        else {
          _loc17_ = new Player(_loc10_.playerInfo, _loc15_, _loc10_.team, _loc16_);
        }
        _loc18_ = _loc2_.readInt();
        _loc19_ = 0;
        while (_loc19_ < _loc18_) {
          _loc23_ = _loc2_.readInt();
          _loc24_ = _loc9_.pets.get(_loc23_);
          _loc25_ = _loc2_.readInt();
          if (_loc24_ == null) {
            _loc24_ = new PetInfo();
            _loc24_.TemplateID = _loc25_;
            PetInfoManager.fillPetInfo(_loc24_);
          }
          _loc24_.ID = _loc2_.readInt();
          _loc24_.Name = _loc2_.readUTF();
          _loc24_.UserID = _loc2_.readInt();
          _loc24_.Level = _loc2_.readInt();
          _loc24_.IsEquip = true;
          _loc24_.clearEquipedSkills();
          _loc26_ = _loc2_.readInt();
          _loc27_ = 0;
          while (_loc27_ < _loc26_) {
            _loc28_ = _loc2_.readInt();
            _loc29_ = _loc2_.readInt();
            _loc24_.equipdSkills.add(_loc28_, _loc29_);
            _loc27_++;
          }
          _loc24_.Place = _loc23_;
          _loc9_.pets.add(_loc24_.Place, _loc24_);
          _loc19_++;
        }
        _loc17_.zoneName = _loc7_;
        _loc17_.currentWeapInfo.refineryLevel = _loc20_;
        if (!_loc10_.isViewer) {
          _loc3_.addGamePlayer(_loc17_);
        }
        else {
          if (_loc10_.isSelf) {
            _loc3_.setSelfGamePlayer(_loc17_);
          }
          _loc3_.addGameViewer(_loc17_);
        }
        _loc5_++;
      }
      this._current = _loc3_;
      QueueManager.setLifeTime(0);
    }
  }

  __buffObtain(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: boolean = false;
    var _loc7_: Date = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: BuffInfo = null;
    if (this._current) {
      _loc2_ = param1.pkg;
      if (_loc2_.extend1 == this._current.selfGamePlayer.LivingID) {
        return;
      }
      if (this._current.findPlayer(_loc2_.extend1) != null) {
        _loc3_ = _loc2_.readInt();
        _loc4_ = 0;
        while (_loc4_ < _loc3_) {
          _loc5_ = _loc2_.readInt();
          _loc6_ = _loc2_.readBoolean();
          _loc7_ = _loc2_.readDate();
          _loc8_ = _loc2_.readInt();
          _loc9_ = _loc2_.readInt();
          _loc10_ = new BuffInfo(_loc5_, _loc6_, _loc7_, _loc8_, _loc9_);
          this._current.findPlayer(_loc2_.extend1).playerInfo.buffInfo.add(_loc10_.Type, _loc10_);
          _loc4_++;
        }
        param1.stopImmediatePropagation();
      }
    }
  }

  __buffUpdate(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: boolean = false;
    var _loc6_: Date = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: BuffInfo = null;
    if (this._current) {
      _loc2_ = param1.pkg;
      if (_loc2_.extend1 == this._current.selfGamePlayer.LivingID) {
        return;
      }
      if (this._current.findPlayer(_loc2_.extend1) != null) {
        _loc3_ = _loc2_.readInt();
        _loc4_ = _loc2_.readInt();
        _loc5_ = _loc2_.readBoolean();
        _loc6_ = _loc2_.readDate();
        _loc7_ = _loc2_.readInt();
        _loc8_ = _loc2_.readInt();
        _loc9_ = new BuffInfo(_loc4_, _loc5_, _loc6_, _loc7_, _loc8_);
        if (_loc5_) {
          this._current.findPlayer(_loc2_.extend1).playerInfo.buffInfo.add(_loc9_.Type, _loc9_);
        }
        else {
          this._current.findPlayer(_loc2_.extend1).playerInfo.buffInfo.remove(_loc9_.Type);
        }
        param1.stopImmediatePropagation();
      }
    }
  }

  __beginLoad(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: GameNeedMovieInfo = null;
    var _loc7_: GameNeedPetSkillInfo = null;
    StateManager.getInGame_Step_3 = true;
    this._recevieLoadSocket = true;
    if (this.Current) {
      StateManager.getInGame_Step_4 = true;
      this.Current.maxTime = param1.pkg.readInt();
      this.Current.mapIndex = param1.pkg.readInt();
      _loc2_ = param1.pkg.readInt();
      _loc3_ = 1;
      while (_loc3_ <= _loc2_) {
        _loc6_ = new GameNeedMovieInfo();
        _loc6_.type = param1.pkg.readInt();
        _loc6_.path = param1.pkg.readUTF();
        _loc6_.classPath = param1.pkg.readUTF();
        this.Current.neededMovies.push(_loc6_);
        _loc3_++;
      }
      _loc4_ = param1.pkg.readInt();
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        _loc7_ = new GameNeedPetSkillInfo();
        _loc7_.pic = param1.pkg.readUTF();
        _loc7_.effect = param1.pkg.readUTF();
        this.Current.neededPetSkillResource.push(_loc7_);
        _loc5_++;
      }
    }
    this.checkCanToLoader();
  }

  __gameMissionStart(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: any = new Object();
    _loc3_.id = _loc2_.clientId;
    var _loc4_: boolean = _loc2_.readBoolean();
  }

  dispatchAllGameReadyState(param1: any[]): void {
    var _loc2_: CrazyTankSocketEvent = null;
    var _loc3_: PackageIn = null;
    var _loc4_: any = null;
    var _loc5_: number = 0;
    var _loc6_: Player = null;
    var _loc7_: RoomPlayer = null;
    for (_loc2_ of $each(param1)) {
      _loc3_ = _loc2_.pkg;
      _loc4_ = new Object();
      _loc5_ = _loc3_.clientId;
      if (this._current) {
        _loc6_ = this._current.findPlayerByPlayerID(_loc5_);
        _loc6_.isReady = _loc3_.readBoolean();
        if (!_loc6_.isSelf && _loc6_.isReady) {
          _loc7_ = RoomManager.Instance.current.findPlayerByID(_loc5_);
          _loc7_.isReady = true;
        }
      }
      _loc3_.position = uint(SocketManager.PACKAGE_CONTENT_START_INDEX);
    }
  }

  __gameMissionPrepare(param1: CrazyTankSocketEvent): void {
    if (RoomManager.Instance.current) {
      RoomManager.Instance.current.setPlayerReadyState(param1.pkg.clientId, param1.pkg.readBoolean());
    }
  }

  __gameMissionInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: string = null;
    var _loc3_: MissionInfo = null;
    if (this.Current == null) {
      return;
    }
    if (!this.Current.missionInfo) {
      _loc3_ = this.Current.missionInfo = new MissionInfo();
    }
    else {
      _loc3_ = this.Current.missionInfo;
    }
    _loc3_.id = param1.pkg.readInt();
    _loc3_.name = param1.pkg.readUTF();
    _loc3_.success = param1.pkg.readUTF();
    _loc3_.failure = param1.pkg.readUTF();
    _loc3_.description = param1.pkg.readUTF();
    _loc2_ = param1.pkg.readUTF();
    _loc3_.totalMissiton = param1.pkg.readInt();
    _loc3_.missionIndex = param1.pkg.readInt();
    _loc3_.totalValue1 = param1.pkg.readInt();
    _loc3_.totalValue2 = param1.pkg.readInt();
    _loc3_.totalValue3 = param1.pkg.readInt();
    _loc3_.totalValue4 = param1.pkg.readInt();
    _loc3_.nextMissionIndex = _loc3_.missionIndex + 1;
    _loc3_.parseString(_loc2_);
    _loc3_.tryagain = param1.pkg.readInt();
    _loc3_.pic = param1.pkg.readUTF();
    this.checkCanToLoader();
  }

  checkCanToLoader(): void {
    if (this._recevieLoadSocket && this.Current && (this.Current.missionInfo || !this.getRoomTypeNeedMissionInfo(this.Current.roomType))) {
      this.dispatchEvent(new Event(GameManager.START_LOAD));
      StateManager.getInGame_Step_5 = true;
      this._recevieLoadSocket = false;
    }
  }

  getRoomTypeNeedMissionInfo(param1: number): boolean {
    param1 |= 0;
    return param1 == 2 || param1 == 3 || param1 == 4 || param1 == 5 || param1 == 8 || param1 == 10 || param1 == 11 || param1 == 14 || param1 == 17 || param1 == 20 || param1 == 21;
  }

  __loadprogress(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: RoomPlayer = null;
    if (this._current) {
      _loc2_ = param1.pkg.readInt();
      _loc3_ = param1.pkg.readInt();
      _loc4_ = param1.pkg.readInt();
      _loc5_ = this._current.findRoomPlayer(_loc4_, _loc3_);
      if (_loc5_ && !_loc5_.isSelf) {
        _loc5_.progress = _loc2_;
      }
    }
  }

  __gameStart(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: Player = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: FightBuffInfo[] = null;
    var _loc14_: number = 0;
    var _loc15_: boolean = false;
    var _loc16_: boolean = false;
    var _loc17_: boolean = false;
    var _loc18_: boolean = false;
    var _loc19_: number = 0;
    var _loc20_: Dictionary = null;
    var _loc21_: number = 0;
    var _loc22_: FightBuffInfo = null;
    var _loc23_: number = 0;
    var _loc24_: FightBuffInfo = null;
    var _loc25_: string = null;
    var _loc26_: string = null;
    this.TryAgain = -1;
    ExpTweenManager.Instance.deleteTweens();
    if (this._current) {
      param1.executed = false;
      _loc2_ = param1.pkg;
      _loc3_ = _loc2_.readInt();
      _loc4_ = 1;
      while (_loc4_ <= _loc3_) {
        _loc5_ = _loc2_.readInt();
        _loc6_ = this._current.findPlayer(_loc5_);
        if (_loc6_ != null) {
          _loc6_.reset();
          _loc6_.pos = new Point(_loc2_.readInt(), _loc2_.readInt());
          _loc6_.energy = 1;
          _loc6_.direction = _loc2_.readInt();
          _loc7_ = _loc2_.readInt();
          _loc8_ = _loc2_.readInt();
          _loc6_.team = _loc2_.readInt();
          _loc9_ = _loc2_.readInt();
          _loc6_.powerRatio = _loc2_.readInt();
          _loc6_.dander = _loc2_.readInt();
          _loc6_.maxBlood = _loc8_;
          _loc6_.updateBlood(_loc7_, 0, 0);
          _loc6_.currentWeapInfo.refineryLevel = _loc9_;
          _loc10_ = _loc2_.readInt();
          _loc11_ = 0;
          while (_loc11_ < _loc10_) {
            _loc22_ = BuffManager.creatBuff(_loc2_.readInt());
            _loc23_ = _loc2_.readInt();
            if (_loc22_) {
              _loc22_.data = _loc23_;
              _loc6_.addBuff(_loc22_);
            }
            _loc11_++;
          }
          _loc12_ = _loc2_.readInt();
          _loc13_ = [];
          _loc14_ = 0;
          while (_loc14_ < _loc12_) {
            _loc24_ = BuffManager.creatBuff(_loc2_.readInt());
            _loc6_.outTurnBuffs.push(_loc24_);
            _loc14_++;
          }
          _loc15_ = _loc2_.readBoolean();
          _loc16_ = _loc2_.readBoolean();
          _loc17_ = _loc2_.readBoolean();
          _loc18_ = _loc2_.readBoolean();
          _loc19_ = _loc2_.readInt();
          _loc20_ = new Dictionary();
          _loc21_ = 0;
          while (_loc21_ < _loc19_) {
            _loc25_ = _loc2_.readUTF();
            _loc26_ = _loc2_.readUTF();
            _loc20_.set(_loc25_, _loc26_);
            _loc21_++;
          }
          _loc6_.isFrozen = _loc15_;
          _loc6_.isHidden = _loc16_;
          _loc6_.isNoNole = _loc17_;
          _loc6_.outProperty = _loc20_;
          if (RoomManager.Instance.current.type != 5 && _loc6_.playerInfo.currentPet) {
            _loc6_.currentPet = new Pet(_loc6_.playerInfo.currentPet);
            this.petResLoad(_loc6_.playerInfo.currentPet);
          }
        }
        _loc4_++;
      }
      _loc2_.readDate();
      if (RoomManager.Instance.current.type == 5) {
        StateManager.setState(StateType.FIGHT_LIB_GAMEVIEW, this._current);
        if (PathManager.isStatistics) {
          WeakGuildManager.Instance.statistics(4, TimeManager.Instance.enterFightTime);
        }
      }
      else if (RoomManager.Instance.current.type == RoomInfo.FRESHMAN_ROOM) {
        StateManager.setState(StateType.TRAINER, this._current);
        if (PathManager.isStatistics) {
          WeakGuildManager.Instance.statistics(4, TimeManager.Instance.enterFightTime);
        }
      }
      else if (_loc3_ == 0) {
        if (RoomManager.Instance.current.type == RoomInfo.DUNGEON_ROOM) {
          StateManager.setState(StateType.DUNGEON_LIST);
        }
        else {
          StateManager.setState(StateType.ROOM_LIST);
        }
      }
      else {
        StateManager.setState(StateType.FIGHTING, this._current);
        this._current.IsOneOnOne = _loc3_ == 2;
        if (PathManager.isStatistics) {
          WeakGuildManager.Instance.statistics(4, TimeManager.Instance.enterFightTime);
        }
      }
      RoomManager.Instance.resetAllPlayerState();
    }
  }

  petResLoad(param1: PetInfo): void {
    var _loc2_: number = 0;
    var _loc3_: PetSkillTemplateInfo = null;
    var _loc4_: BallInfo = null;
    if (param1) {
      LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetGameAssetUrl(param1.GameAssetUrl), BaseLoader.MODULE_LOADER);
      for (_loc2_ of $each(param1.equipdSkills)) {
        if (_loc2_ > 0) {
          _loc3_ = PetSkillManager.getSkillByID(_loc2_);
          if (_loc3_.EffectPic) {
            LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetSkillEffect(_loc3_.EffectPic), BaseLoader.MODULE_LOADER);
          }
          if (_loc3_.NewBallID != -1) {
            _loc4_ = BallManager.findBall(_loc3_.NewBallID);
            _loc4_.loadBombAsset();
            _loc4_.loadCraterBitmap();
          }
        }
      }
    }
  }

  __missionAllOver(param1: CrazyTankSocketEvent): void {
    var _loc4_: number = 0;
    var _loc7_: any = null;
    var _loc8_: number = 0;
    var _loc9_: Player = null;
    var _loc10_: SelfInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    if (this._current == null) {
      return;
    }
    while (_loc4_ < _loc3_) {
      _loc8_ = _loc2_.readInt();
      _loc9_ = this._current.findPlayerByPlayerID(_loc8_);
      if (_loc9_.expObj) {
        _loc7_ = _loc9_.expObj;
      }
      else {
        _loc7_ = new Object();
      }
      if (_loc9_) {
        _loc7_.killGP = _loc2_.readInt();
        _loc7_.hertGP = _loc2_.readInt();
        _loc7_.fightGP = _loc2_.readInt();
        _loc7_.ghostGP = _loc2_.readInt();
        _loc7_.gpForVIP = _loc2_.readInt();
        _loc7_.gpForSpouse = _loc2_.readInt();
        _loc7_.gpForServer = _loc2_.readInt();
        _loc7_.gpForApprenticeOnline = _loc2_.readInt();
        _loc7_.gpForApprenticeTeam = _loc2_.readInt();
        _loc7_.gpForDoubleCard = _loc2_.readInt();
        _loc7_.consortiaSkill = _loc2_.readInt();
        _loc7_.luckyExp = _loc2_.readInt();
        _loc7_.gainGP = _loc2_.readInt();
        _loc9_.isWin = _loc2_.readBoolean();
        _loc9_.expObj = _loc7_;
      }
      _loc4_++;
    }
    if (PathManager.solveExternalInterfaceEnabel() && this._current.selfGamePlayer.isWin) {
      _loc10_ = PlayerManager.Instance.Self;
    }
    this._current.missionInfo.missionOverNPCMovies = [];
    var _loc5_: number = _loc2_.readInt();
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      this._current.missionInfo.missionOverNPCMovies.push(_loc2_.readUTF());
      _loc6_++;
    }
  }

  __takeOut(param1: CrazyTankSocketEvent): void {
    if (this._current) {
      this._current.resultCard.push(param1);
    }
  }

  __showAllCard(param1: CrazyTankSocketEvent): void {
    if (this._current) {
      this._current.showAllCard.push(param1);
    }
  }

  reset(): void {
    if (this._current) {
      this._current.dispose();
      this._current = null;
    }
  }

  startLoading(): void {
    StateManager.setState(StateType.GAME_LOADING);
  }

  dispatchEnterRoom(): void {
    this.dispatchEvent(new Event(GameManager.ENTER_ROOM));
  }

  dispatchLeaveMission(): void {
    this.dispatchEvent(new Event(GameManager.LEAVE_MISSION));
  }

  dispatchPaymentConfirm(): void {
    this.dispatchEvent(new Event(GameManager.PLAYER_CLICK_PAY));
  }

  selfGetItemShowAndSound(param1: Dictionary): boolean {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: ChatData = null;
    var _loc5_: string = null;
    var _loc6_: any[] = null;
    var _loc7_: string = null;
    var _loc2_: boolean = false;
    for (_loc3_ of $each(param1)) {
      _loc4_ = new ChatData();
      _loc4_.channel = ChatInputView.SYS_NOTICE;
      _loc5_ = LanguageMgr.GetTranslation("tank.data.player.FightingPlayerInfo.your");
      _loc6_ = ChatFormats.getTagsByChannel(_loc4_.channel);
      _loc7_ = ChatFormats.creatGoodTag("[" + _loc3_.Name + "]", ChatFormats.CLICK_GOODS, _loc3_.TemplateID, _loc3_.Quality, _loc3_.IsBinds, _loc4_);
      _loc4_.htmlMessage = _loc6_[0] + _loc5_ + _loc7_ + _loc6_[1] + "<BR>";
      ChatManager.Instance.chat(_loc4_, false);
      if (_loc3_.Quality >= 3) {
        _loc2_ = true;
      }
    }
    return _loc2_;
  }

  isIdenticalGame(param1: number = 0): boolean {
    param1 |= 0;
    var _loc4_: RoomPlayer = null;
    var _loc2_: DictionaryData = RoomManager.Instance.current.players;
    var _loc3_: SelfInfo = PlayerManager.Instance.Self;
    if (param1 == _loc3_.ID) {
      return false;
    }
    for (_loc4_ of $each(_loc2_)) {
      if (_loc4_.playerInfo.ID == param1 && _loc4_.playerInfo.ZoneID == _loc3_.ZoneID) {
        return true;
      }
    }
    return false;
  }

  __loadResource(param1: CrazyTankSocketEvent): void {
    var _loc4_: GameNeedMovieInfo = null;
    this.setLoaderStop();
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new GameNeedMovieInfo();
      _loc4_.type = param1.pkg.readInt();
      _loc4_.path = param1.pkg.readUTF();
      _loc4_.classPath = param1.pkg.readUTF();
      _loc4_.startLoad();
      _loc3_++;
    }
  }

  setLoaderStop(): void {
    var _loc1_: number = this._loaderArray.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      if (!($as(this._loaderArray[_loc2_], BaseLoader)).isComplete) {
        ($as(this._loaderArray[_loc2_], BaseLoader)).unload();
      }
      _loc2_++;
    }
    this._loaderArray.length = 0;
  }

  get numCreater(): BloodNumberCreater {
    if (this._numCreater) {
      return this._numCreater;
    }
    this._numCreater = new BloodNumberCreater();
    return this._numCreater;
  }

  disposeNumCreater(): void {
    if (this._numCreater) {
      this._numCreater.dispose();
    }
    this._numCreater = null;
  }

  get gameView(): GameView {
    return this._gameView;
  }

  set gameView(param1: GameView) {
    this._gameView = param1;
  }

  get addLivingEvtVec(): CrazyTankSocketEvent[] {
    return this._addLivingEvtVec;
  }

  get setPropertyEvtVec(): CrazyTankSocketEvent[] {
    return this._setPropertyEvtVec;
  }

  get livingFallingEvtVec(): CrazyTankSocketEvent[] {
    return this._livingFallingEvtVec;
  }

  get livingShowBloodEvtVec(): CrazyTankSocketEvent[] {
    return this._livingShowBloodEvtVec;
  }

  get addMapThingEvtVec(): CrazyTankSocketEvent[] {
    return this._addMapThingEvtVec;
  }

  get livingActionMappingEvtVec(): CrazyTankSocketEvent[] {
    return this._livingActionMappingEvtVec;
  }

  get updatePhysicObjectEvtVec(): CrazyTankSocketEvent[] {
    return this._updatePhysicObjectEvtVec;
  }

  get playerBloodEvtVec(): CrazyTankSocketEvent[] {
    return this._playerBloodEvtVec;
  }

}
$class(GameManager, "game.GameManager", {
  fields(this: GameManager) {
    this._current ??= null;
    this._numCreater ??= null;
    this.currentNum = 0;
    this.bossName = "";
    this._loaderArray ??= null;
    this._gameView ??= null;
    this._addLivingEvtVec ??= null;
    this._setPropertyEvtVec ??= null;
    this._livingFallingEvtVec ??= null;
    this._livingShowBloodEvtVec ??= null;
    this._addMapThingEvtVec ??= null;
    this._livingActionMappingEvtVec ??= null;
    this._updatePhysicObjectEvtVec ??= null;
    this._playerBloodEvtVec ??= null;
    this.viewCompleteFlag ??= false;
    this.TryAgain = 0;
    this.petSkillList ??= null;
    this._recevieLoadSocket ??= false;
  },
  describe: "v:currentNum:int;v:bossName:String;v:viewCompleteFlag:Boolean;v:TryAgain:int;v:petSkillList:Array;a:Current:game.model::GameInfo:readonly;a:trainerCurrent:game.model::GameInfo:writeonly;a:numCreater:game.view.effects::BloodNumberCreater:readonly;a:gameView:game.view::GameView:readwrite;a:addLivingEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:setPropertyEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:livingFallingEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:livingShowBloodEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:addMapThingEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:livingActionMappingEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:updatePhysicObjectEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly;a:playerBloodEvtVec:__AS3__.vec::Vector.<ddt.events::CrazyTankSocketEvent>:readonly",
});
