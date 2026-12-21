// Gerado de `room/model/RoomInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { RoomEvent } from "../../ddt/events/RoomEvent";
import { RoomPlayer } from "./RoomPlayer";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { MapManager } from "../../ddt/manager/MapManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";

export class RoomInfo extends EventDispatcher {
  declare ID: number;
  declare Name: string;
  declare maxViewerCnt: number;
  declare isWithinLeageTime: boolean;
  declare _type: number;
  declare _players: DictionaryData;
  declare _gameMode: number;
  declare _mapId: number;
  declare _timeType: number;
  declare _hardLevel: number;
  declare _levelLimits: number;
  declare _totalPlayer: number;
  declare _viewerCnt: number;
  declare _placeCount: number;
  declare isLocked: boolean;
  declare _started: boolean;
  declare _isCrossZone: boolean;
  declare _isPlaying: boolean;
  declare _isLocked: boolean;
  declare _changedCount: number;
  declare _isOpenBoss: boolean;
  declare _pic: string;
  declare _roomPass: string;
  declare _dungeonType: number;
  declare _placesState: any[];
  declare _defyInfo: any[];

  static readonly MATCH_ROOM: number = 0;
  static readonly CHALLENGE_ROOM: number = 1;
  static readonly DUNGEON_ROOM: number = 4;
  static readonly RING_STATION: number = 24;
  static readonly FIGHT_LIB_ROOM: number = 5;
  static readonly FRESHMAN_ROOM: number = 10;
  static readonly ACADEMY_DUNGEON_ROOM: number = 11;
  static readonly ACTIVITY_DUNGEON_ROOM: number = 21;
  static readonly SPECIAL_ACTIVITY_DUNGEON: number = 23;
  static readonly LEAGE_ROOM: number = 12;
  static readonly GUILD_LEAGE_MODE: number = 13;
  static readonly SCORE_ROOM: number = 12;
  static readonly RANK_ROOM: number = 13;
  static readonly WORLD_BOSS_FIGHT: number = 14;
  static readonly LANBYRINTH_ROOM: number = 15;
  static readonly FREE_MODE: number = 0;
  static readonly GUILD_MODE: number = 1;
  static readonly BOTH_MODE: number = 4;
  static readonly MATCH_NPC: number = 9;
  static readonly EASY: number = 0;
  static readonly NORMAL: number = 1;
  static readonly HARD: number = 2;
  static readonly HERO: number = 3;
  static readonly DUNGEONTYPE_NO: number = 1;
  static readonly DUNGEONTYPE_SP: number = 2;
  static readonly NULL_ROOM: number = -100;

  constructor() {
    super();
    $init(this);
    this._players = new DictionaryData();
  }

  get pic(): string {
    return this._pic;
  }

  set pic(param1: string) {
    this._pic = param1;
  }

  get isOpenBoss(): boolean {
    return this._isOpenBoss;
  }

  set isOpenBoss(param1: boolean) {
    if (this._isOpenBoss == param1) {
      return;
    }
    this._isOpenBoss = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.OPEN_BOSS_CHANGED, this._isOpenBoss));
  }

  get roomPass(): string {
    return this._roomPass;
  }

  set roomPass(param1: string) {
    if (this._roomPass == param1) {
      return;
    }
    this._roomPass = param1;
  }

  get roomName(): string {
    return this.Name;
  }

  set roomName(param1: string) {
    if (this.Name == param1) {
      return;
    }
    this.Name = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.ROOM_NAME_CHANGED));
  }

  get defyInfo(): any[] {
    return this._defyInfo;
  }

  set defyInfo(param1: any[]) {
    this._defyInfo = param1;
  }

  get placesState(): any[] {
    return this._placesState;
  }

  updatePlaceState(param1: any[]): void {
    var _loc2_: boolean = false;
    var _loc10_: RoomPlayer = null;
    var _loc3_: number = 0;
    var _loc4_: number = this.type == RoomInfo.CHALLENGE_ROOM ? int(int(8)) : int(int(4));
    var _loc5_: number = -100;
    var _loc6_: number = 0;
    while (_loc6_ < 10) {
      if (this._placesState[_loc6_] != param1[_loc6_]) {
        if (_loc6_ >= 8) {
          if (param1[_loc6_] != -1) {
            _loc10_ = this.findPlayerByID(param1[_loc6_]);
            if (_loc10_ != null) {
              _loc10_.place = _loc6_;
            }
          }
          else if (this._placesState[_loc6_] != -1) {
            _loc10_ = this.findPlayerByID(this._placesState[_loc6_]);
            if (_loc10_ != null) {
              if (_loc5_ != -100) {
                _loc10_.place = _loc5_;
              }
            }
          }
        }
        _loc5_ = _loc6_;
        _loc2_ = true;
      }
      _loc6_++;
    }
    var _loc7_: number = 0;
    while (_loc7_ < _loc4_) {
      if (param1[_loc7_] == -1) {
        _loc3_++;
      }
      _loc7_++;
    }
    var _loc8_: number = 0;
    switch (this._type) {
      case RoomInfo.MATCH_ROOM:
        _loc8_ = 9;
        break;
      case RoomInfo.CHALLENGE_ROOM:
      case RoomInfo.DUNGEON_ROOM:
      case RoomInfo.ACADEMY_DUNGEON_ROOM:
      case RoomInfo.ACTIVITY_DUNGEON_ROOM:
      case RoomInfo.SPECIAL_ACTIVITY_DUNGEON:
      case 47:
      case 48:
        _loc8_ = 10;
    }
    var _loc9_: number = 8;
    while (_loc9_ < _loc8_) {
      if (param1[_loc9_] == -1) {
        _loc3_++;
      }
      _loc9_++;
    }
    this.placeCount = _loc3_;
    if (_loc2_) {
      this._placesState = param1;
      this.dispatchEvent(new RoomEvent(RoomEvent.ROOMPLACE_CHANGED));
    }
  }

  updatePlayerState(param1: any[]): void {
    var _loc2_: RoomPlayer = null;
    for (_loc2_ of $each(this.players)) {
      _loc2_.isReady = param1[_loc2_.place] == 1;
      _loc2_.isHost = param1[_loc2_.place] == 2;
    }
    this.dispatchEvent(new RoomEvent(RoomEvent.PLAYER_STATE_CHANGED));
  }

  setPlayerReadyState(param1: number, param2: boolean): void {
    param1 |= 0;
    this.findPlayerByID(param1).isReady = param2;
    this.dispatchEvent(new RoomEvent(RoomEvent.PLAYER_STATE_CHANGED));
  }

  updatePlayerTeam(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: RoomPlayer = this._players.get(param1);
    if (_loc4_) {
      _loc4_.team = param2;
      _loc4_.place = param3;
    }
    this.dispatchEvent(new RoomEvent(RoomEvent.ROOMPLACE_CHANGED));
  }

  addPlayer(param1: RoomPlayer): void {
    this._players.add(param1.playerInfo.ID, param1);
    this.dispatchEvent(new RoomEvent(RoomEvent.ADD_PLAYER, param1));
  }

  removePlayer(param1: number, param2: number): RoomPlayer {
    param1 |= 0; param2 |= 0;
    if (param1 != PlayerManager.Instance.Self.ZoneID) {
      return null;
    }
    var _loc3_: RoomPlayer = this.players.get(param2);
    if (_loc3_) {
      this._players.remove(param2);
      this.dispatchEvent(new RoomEvent(RoomEvent.REMOVE_PLAYER, _loc3_));
    }
    return _loc3_;
  }

  findPlayerByID(param1: number, param2: number = -1): RoomPlayer {
    param1 |= 0; param2 |= 0;
    return $as(this._players.get(param1), RoomPlayer);
  }

  findPlayerByPlace(param1: number): RoomPlayer {
    param1 |= 0;
    var _loc2_: RoomPlayer = null;
    var _loc3_: RoomPlayer = null;
    for (_loc3_ of $each(this.players)) {
      if (_loc3_.place == param1) {
        _loc2_ = _loc3_;
        break;
      }
    }
    return _loc2_;
  }

  dispose(): void {
    var _loc1_: RoomPlayer = null;
    for (_loc1_ of $each(this._players)) {
      _loc1_.dispose();
    }
    this._players.clear();
    this._players = null;
    this._type = RoomInfo.NULL_ROOM;
  }

  get players(): DictionaryData {
    return this._players;
  }

  startPickup(): void {
    this.started = true;
  }

  cancelPickup(): void {
    this.started = false;
  }

  pickupFailed(): void {
    this.started = false;
  }

  get selfRoomPlayer(): RoomPlayer {
    return this.findPlayerByID(PlayerManager.Instance.Self.ID);
  }

  get type(): number {
    return this._type;
  }

  set type(param1: number) {
    param1 |= 0;
    if (this._type == param1) {
      return;
    }
    this._type = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  isYellowBg(): boolean {
    return this._type == RoomInfo.DUNGEON_ROOM || this._type == RoomInfo.MATCH_ROOM || this._type == RoomInfo.ACADEMY_DUNGEON_ROOM || this._type == RoomInfo.ACTIVITY_DUNGEON_ROOM || this._type == RoomInfo.SCORE_ROOM || this._type == RoomInfo.RANK_ROOM || this._type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON;
  }

  canShowTitle(): boolean {
    return this._type >= 2 && this._type != 12 && this._type != 13;
  }

  get gameMode(): number {
    return this._gameMode;
  }

  set gameMode(param1: number) {
    param1 |= 0;
    if (this._gameMode == param1) {
      return;
    }
    this._gameMode = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.GAME_MODE_CHANGE));
  }

  canPlayGuidMode(): boolean {
    var _loc1_: number = 0;
    var _loc3_: RoomPlayer = null;
    var _loc4_: RoomPlayer = null;
    if (this._players.length - this.currentViewerCnt <= 1) {
      return false;
    }
    if (this.selfRoomPlayer.isViewer) {
      for (_loc4_ of $each(this.players)) {
        if (_loc4_ != this.selfRoomPlayer) {
          _loc1_ = _loc4_.playerInfo.ConsortiaID;
          break;
        }
      }
    }
    else {
      _loc1_ = this.selfRoomPlayer.playerInfo.ConsortiaID;
    }
    if (_loc1_ <= 0) {
      return false;
    }
    var _loc2_: boolean = true;
    for (_loc3_ of $each(this.players)) {
      if (!_loc3_.isViewer) {
        if (_loc3_.playerInfo.ConsortiaID != _loc1_) {
          _loc2_ = false;
          break;
        }
      }
    }
    return _loc2_;
  }

  isAllReady(): boolean {
    var _loc2_: RoomPlayer = null;
    var _loc1_: boolean = true;
    if (this.type == RoomInfo.CHALLENGE_ROOM) {
      if (this._players.length == 1) {
        return false;
      }
    }
    for (_loc2_ of $each(this._players)) {
      if (!_loc2_.isReady && !_loc2_.isHost && !_loc2_.isViewer) {
        _loc1_ = false;
        break;
      }
    }
    return _loc1_;
  }

  getDifficulty(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 0:
        if (this._type == MapManager.FIGHT_LIB) {
          return LanguageMgr.GetTranslation("tank.fightLib.GameOver.Title.Easy");
        }
        return LanguageMgr.GetTranslation("tank.room.difficulty.simple");
        break;
      case 1:
        if (this._type == MapManager.FIGHT_LIB) {
          return LanguageMgr.GetTranslation("tank.fightLib.GameOver.Title.Nomal");
        }
        return LanguageMgr.GetTranslation("tank.room.difficulty.normal");
        break;
      case 2:
        if (this._type == MapManager.FIGHT_LIB) {
          return LanguageMgr.GetTranslation("tank.fightLib.GameOver.Title.Difficult");
        }
        return LanguageMgr.GetTranslation("tank.room.difficulty.hard");
        break;
      case 3:
        return LanguageMgr.GetTranslation("tank.room.difficulty.hero");
      default:
        return "";
    }
  }

  get mapId(): number {
    return this._mapId;
  }

  set mapId(param1: number) {
    param1 |= 0;
    if (this._mapId == param1) {
      return;
    }
    this._mapId = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.MAP_CHANGED));
  }

  get timeType(): number {
    return this._timeType;
  }

  set timeType(param1: number) {
    param1 |= 0;
    if (this._timeType == param1) {
      return;
    }
    this._timeType = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.MAP_TIME_CHANGED));
  }

  get hardLevel(): number {
    return this._hardLevel;
  }

  set hardLevel(param1: number) {
    param1 |= 0;
    if (this._hardLevel == param1) {
      return;
    }
    this._hardLevel = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.HARD_LEVEL_CHANGED));
  }

  get levelLimits(): number {
    return this._levelLimits;
  }

  set levelLimits(param1: number) {
    param1 |= 0;
    this._levelLimits = param1;
  }

  get totalPlayer(): number {
    return this._totalPlayer;
  }

  set totalPlayer(param1: number) {
    param1 |= 0;
    if (this._totalPlayer == param1) {
      return;
    }
    this._totalPlayer = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get currentViewerCnt(): number {
    var _loc2_: RoomPlayer = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(this._players)) {
      if (_loc2_.isViewer) {
        _loc1_++;
      }
    }
    return _loc1_;
  }

  get viewerCnt(): number {
    return this._viewerCnt;
  }

  set viewerCnt(param1: number) {
    param1 |= 0;
    if (this._viewerCnt == param1) {
      return;
    }
    this._viewerCnt = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get placeCount(): number {
    return this._placeCount;
  }

  set placeCount(param1: number) {
    param1 |= 0;
    if (this._placeCount == param1) {
      return;
    }
    this._placeCount = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.PLACE_COUNT_CHANGED));
  }

  get started(): boolean {
    return this._started;
  }

  set started(param1: boolean) {
    if (this._started == param1) {
      return;
    }
    this._started = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.STARTED_CHANGED));
  }

  get isCrossZone(): boolean {
    return this._isCrossZone;
  }

  set isCrossZone(param1: boolean) {
    if (this._isCrossZone == param1) {
      return;
    }
    this._isCrossZone = param1;
    this.dispatchEvent(new RoomEvent(RoomEvent.ALLOW_CROSS_CHANGE));
  }

  resetStates(): void {
    var _loc1_: RoomPlayer = null;
    for (_loc1_ of $each(this._players)) {
      _loc1_.isReady = false;
    }
    this._started = false;
  }

  get isPlaying(): boolean {
    return this._isPlaying;
  }

  set isPlaying(param1: boolean) {
    this._isPlaying = param1;
  }

  get IsLocked(): boolean {
    return this._isLocked;
  }

  set IsLocked(param1: boolean) {
    this._isLocked = param1;
  }

  get dungeonType(): number {
    return this._dungeonType;
  }

  set dungeonType(param1: number) {
    param1 |= 0;
    if (this._dungeonType == param1) {
      return;
    }
    this._dungeonType = param1;
  }

  get isDungeonType(): boolean {
    return RoomInfo.DUNGEON_ROOM == this._type || RoomInfo.ACADEMY_DUNGEON_ROOM == this._type || RoomInfo.LANBYRINTH_ROOM == this._type;
  }

  get isLeagueRoom(): boolean {
    return RoomInfo.GUILD_LEAGE_MODE == this._gameMode || RoomInfo.LEAGE_ROOM == this._gameMode;
  }

}
$class(RoomInfo, "room.model.RoomInfo", {
  fields(this: RoomInfo) {
    this.ID ??= 0;
    this.Name ??= null;
    this.maxViewerCnt = 2;
    this.isWithinLeageTime ??= false;
    this._type ??= 0;
    this._players ??= null;
    this._gameMode ??= 0;
    this._mapId ??= 0;
    this._timeType = -1;
    this._hardLevel ??= 0;
    this._levelLimits ??= 0;
    this._totalPlayer ??= 0;
    this._viewerCnt ??= 0;
    this._placeCount ??= 0;
    this.isLocked ??= false;
    this._started ??= false;
    this._isCrossZone ??= false;
    this._isPlaying ??= false;
    this._isLocked ??= false;
    this._changedCount ??= 0;
    this._isOpenBoss ??= false;
    this._pic ??= null;
    this._roomPass = "";
    this._dungeonType ??= 0;
    this._placesState ??= null;
    this._defyInfo ??= null;
    this._placesState = [-1, -1, -1, -1, -1, -1, -1, -1];
  },
  describe: "v:ID:int;v:Name:String;v:maxViewerCnt:int;v:isWithinLeageTime:Boolean;v:isLocked:Boolean;a:pic:String:readwrite;a:isOpenBoss:Boolean:readwrite;a:roomPass:String:readwrite;a:roomName:String:readwrite;a:defyInfo:Array:readwrite;a:placesState:Array:readonly;a:players:road7th.data::DictionaryData:readonly;a:selfRoomPlayer:room.model::RoomPlayer:readonly;a:type:int:readwrite;a:gameMode:int:readwrite;a:mapId:int:readwrite;a:timeType:int:readwrite;a:hardLevel:int:readwrite;a:levelLimits:int:readwrite;a:totalPlayer:int:readwrite;a:currentViewerCnt:int:readonly;a:viewerCnt:int:readwrite;a:placeCount:int:readwrite;a:started:Boolean:readwrite;a:isCrossZone:Boolean:readwrite;a:isPlaying:Boolean:readwrite;a:IsLocked:Boolean:readwrite;a:dungeonType:int:readwrite;a:isDungeonType:Boolean:readonly;a:isLeagueRoom:Boolean:readonly",
});
