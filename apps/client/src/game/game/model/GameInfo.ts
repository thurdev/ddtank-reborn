// Gerado de `game/model/GameInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { LocalPlayer } from "./LocalPlayer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { Player } from "./Player";
import { RoomPlayer } from "../../room/model/RoomPlayer";
import { GameEvent } from "../../ddt/events/GameEvent";
import { RoomManager } from "../../room/RoomManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { MapLoader } from "../../ddt/loader/MapLoader";
import type { Living } from "./Living";
import type { MissionInfo } from "../../ddt/data/map/MissionInfo";

export class GameInfo extends EventDispatcher {
  declare mapIndex: number;
  declare roomType: number;
  declare showAllCard: any[];
  declare startEvent: CrazyTankSocketEvent;
  declare GainRiches: number;
  declare PlayerCount: number;
  declare startPlayer: number;
  declare hasNextSession: boolean;
  declare neededMovies: any[];
  declare neededPetSkillResource: any[];
  declare _selfGamePlayer: LocalPlayer;
  declare roomPlayers: any[];
  declare timeType: number;
  declare maxTime: number;
  declare loaderMap: MapLoader;
  declare livings: DictionaryData;
  declare teams: DictionaryData;
  declare viewers: DictionaryData;
  declare currentLiving: Living;
  declare IsOneOnOne: boolean;
  declare _gameMode: number;
  declare _resultCard: any[];
  declare _missionInfo: MissionInfo;
  declare missionCount: number;
  declare gameOverNpcMovies: any[];
  declare _wind: number;
  declare _hasNextMission: boolean;

  static readonly ADD_ROOM_PLAYER: string = "addRoomPlayer";
  static readonly REMOVE_ROOM_PLAYER: string = "removeRoomPlayer";

  constructor() {
    super();
    $init(this);
  }

  set gameMode(param1: number) {
    param1 |= 0;
    this._gameMode = param1;
  }

  get gameMode(): number {
    return this._gameMode;
  }

  get resultCard(): any[] {
    return this._resultCard;
  }

  set resultCard(param1: any[]) {
    this._resultCard = param1;
  }

  get missionInfo(): MissionInfo {
    return this._missionInfo;
  }

  set missionInfo(param1: MissionInfo) {
    this._missionInfo = param1;
  }

  resetBossCardCnt(): void {
    var _loc1_: Living = null;
    var _loc2_: Player = null;
    for (_loc1_ of $each(this.livings)) {
      _loc2_ = $as(_loc1_, Player);
      if (_loc2_) {
        _loc2_.BossCardCount = 0;
        _loc2_.GetCardCount = 0;
      }
    }
  }

  addGamePlayer(param1: Living): void {
    var _loc2_: Living = this.livings.get(param1.LivingID);
    if (_loc2_) {
      _loc2_.dispose();
    }
    if ($is(param1, LocalPlayer)) {
      this._selfGamePlayer = $as(param1, LocalPlayer);
    }
    this.livings.add(param1.LivingID, param1);
    this.addTeamPlayer(param1);
  }

  addGameViewer(param1: Living): void {
    var _loc2_: Living = this.viewers.get(param1.playerInfo.ID);
    if (_loc2_) {
      _loc2_.dispose();
    }
    if ($is(param1, LocalPlayer)) {
      this._selfGamePlayer = $as(param1, LocalPlayer);
    }
    this.viewers.add(param1.playerInfo.ID, param1);
  }

  viewerToLiving(param1: number): void {
    param1 |= 0;
    var _loc2_: Living = this.viewers.get(param1);
    if (_loc2_) {
      this.viewers.remove(param1);
      if ($is(_loc2_, LocalPlayer)) {
        this._selfGamePlayer = $as(_loc2_, LocalPlayer);
      }
      this.livings.add(_loc2_.LivingID, _loc2_);
      this.addTeamPlayer(_loc2_);
    }
  }

  livingToViewer(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: Living = this.findLivingByPlayerID(param1, param2);
    if (_loc3_) {
      this.livings.remove(_loc3_.LivingID);
      this.removeTeamPlayer(_loc3_);
      if ($is(_loc3_, LocalPlayer)) {
        this._selfGamePlayer = $as(_loc3_, LocalPlayer);
      }
      this.viewers.add(param1, _loc3_);
    }
  }

  addTeamPlayer(param1: Living): void {
    var _loc2_: DictionaryData = new DictionaryData();
    if (this.teams.get(param1.team) == null) {
      _loc2_ = new DictionaryData();
      this.teams.set(param1.team, _loc2_);
    }
    else {
      _loc2_ = this.teams.get(param1.team);
    }
    if (_loc2_.get(param1.LivingID) == null) {
      _loc2_.add(param1.LivingID, param1);
    }
  }

  removeTeamPlayer(param1: Living): void {
    var _loc2_: DictionaryData = this.teams.get(param1.team);
    if (_loc2_ && _loc2_.get(param1.LivingID)) {
      _loc2_.remove(param1.LivingID);
    }
  }

  setSelfGamePlayer(param1: Living): void {
    this._selfGamePlayer = $as(param1, LocalPlayer);
  }

  removeGamePlayer(param1: number): Living {
    param1 |= 0;
    var _loc2_: Living = this.livings.get(param1);
    if (_loc2_) {
      this.removeTeamPlayer(_loc2_);
      this.livings.remove(param1);
      _loc2_.dispose();
    }
    return _loc2_;
  }

  removeGamePlayerByPlayerID(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: Living = null;
    var _loc4_: Living = null;
    for (_loc3_ of $each(this.livings)) {
      if ($is(_loc3_, Player) && _loc3_.playerInfo) {
        if (_loc3_.playerInfo.ZoneID == param1 && _loc3_.playerInfo.ID == param2) {
          this.livings.remove(_loc3_.LivingID);
          _loc3_.dispose();
        }
      }
    }
    for (_loc4_ of $each(this.viewers)) {
      if (_loc4_.playerInfo.ZoneID == param1 && _loc4_.playerInfo.ID == param2) {
        this.viewers.remove(_loc4_.playerInfo.ID);
        _loc4_.dispose();
      }
    }
  }

  isAllReady(): boolean {
    var _loc2_: Player = null;
    var _loc1_: boolean = true;
    for (_loc2_ of $each(this.livings)) {
      if (_loc2_.isReady == false) {
        _loc1_ = false;
        break;
      }
    }
    return _loc1_;
  }

  findPlayer(param1: number): Player {
    param1 |= 0;
    return $as(this.livings.get(param1), Player);
  }

  findPlayerByPlayerID(param1: number): Player {
    param1 |= 0;
    var _loc2_: Living = null;
    for (_loc2_ of $each(this.livings)) {
      if (_loc2_.isPlayer() && _loc2_.playerInfo.ID == param1) {
        return $as(_loc2_, Player);
      }
    }
    return null;
  }

  findGamerbyPlayerId(param1: number): Player {
    param1 |= 0;
    var _loc2_: Living = null;
    var _loc3_: Living = null;
    for (_loc2_ of $each(this.livings)) {
      if (_loc2_.isPlayer() && _loc2_.playerInfo.ID == param1) {
        return $as(_loc2_, Player);
      }
    }
    for (_loc3_ of $each(this.viewers)) {
      if (_loc3_.playerInfo.ID == param1) {
        return $as(_loc3_, Player);
      }
    }
    return null;
  }

  get haveAllias(): boolean {
    var _loc1_: Living = null;
    for (_loc1_ of $each(this.livings)) {
      if (_loc1_.isLiving && _loc1_.team == this.selfGamePlayer.team) {
        return true;
      }
    }
    return false;
  }

  get allias(): Player[] {
    var _loc3_: RoomPlayer = null;
    var _loc4_: Player = null;
    var _loc1_: Player[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < this.roomPlayers.length) {
      _loc3_ = $as(this.roomPlayers[_loc2_], RoomPlayer);
      if (_loc3_) {
        _loc4_ = this.findPlayerByPlayerID(_loc3_.playerInfo.ID);
        if (_loc4_ && _loc4_.team == this.selfGamePlayer.team && _loc4_ != this.selfGamePlayer && _loc4_.expObj) {
          _loc1_.push(_loc4_);
        }
      }
      _loc2_++;
    }
    return _loc1_;
  }

  findLiving(param1: number): Living {
    param1 |= 0;
    return this.livings.get(param1);
  }

  findTeam(param1: number): DictionaryData {
    param1 |= 0;
    return this.teams.get(param1);
  }

  findLivingByPlayerID(param1: number, param2: number): Player {
    param1 |= 0; param2 |= 0;
    var _loc3_: Living = null;
    for (_loc3_ of $each(this.livings)) {
      if ($is(_loc3_, Player) && _loc3_.playerInfo) {
        if (_loc3_.playerInfo.ID == param1 && _loc3_.playerInfo.ZoneID == param2) {
          return $as(_loc3_, Player);
        }
      }
    }
    return null;
  }

  removeAllMonsters(): void {
    var _loc1_: Living = null;
    for (_loc1_ of $each(this.livings)) {
      if (!($is(_loc1_, Player))) {
        this.livings.remove(_loc1_.LivingID);
        _loc1_.dispose();
      }
    }
  }

  removeAllTeam(): void {
  }

  get selfGamePlayer(): LocalPlayer {
    return this._selfGamePlayer;
  }

  addRoomPlayer(param1: RoomPlayer): void {
    var _loc2_: number = this.roomPlayers.indexOf(param1);
    if (_loc2_ > -1) {
      this.removeRoomPlayer(param1.playerInfo.ZoneID, param1.playerInfo.ID);
    }
    this.roomPlayers.push(param1);
  }

  removeRoomPlayer(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: RoomPlayer = this.findRoomPlayer(param2, param1);
    if (_loc3_) {
      this.roomPlayers.splice(this.roomPlayers.indexOf(_loc3_), 1);
    }
  }

  findRoomPlayer(param1: number, param2: number): RoomPlayer {
    param1 |= 0; param2 |= 0;
    var _loc3_: RoomPlayer = null;
    for (_loc3_ of $each(this.roomPlayers)) {
      if (_loc3_.playerInfo != null) {
        if (_loc3_.playerInfo.ID == param1 && _loc3_.playerInfo.ZoneID == param2) {
          return _loc3_;
        }
      }
    }
    return null;
  }

  setWind(param1: number, param2: boolean = false, param3: any[] = null): void {
    param1 = +param1;
    this._wind = param1;
    this.dispatchEvent(new GameEvent(GameEvent.WIND_CHANGED, { "wind": this._wind, "isSelfTurn": param2, "windNumArr": param3 }));
  }

  get wind(): number {
    return this._wind;
  }

  get hasNextMission(): boolean {
    return this._hasNextMission;
  }

  set hasNextMission(param1: boolean) {
    if (this._hasNextMission == param1) {
      return;
    }
    this._hasNextMission = param1;
  }

  resetResultCard(): void {
    this._resultCard = [];
  }

  getRoomPlayerByID(param1: number, param2: number): RoomPlayer {
    param1 |= 0; param2 |= 0;
    var _loc3_: RoomPlayer = null;
    for (_loc3_ of $each(this.roomPlayers)) {
      if (_loc3_.playerInfo.ID == param1 && _loc3_.playerInfo.ZoneID == param2) {
        return _loc3_;
      }
    }
    return null;
  }

  dispose(): void {
    var _loc1_: RoomPlayer = null;
    var _loc2_: Living = null;
    for (_loc1_ of $each(this.roomPlayers)) {
      if (RoomManager.Instance.current.players.list.indexOf(_loc1_) == -1) {
        _loc1_.dispose();
      }
    }
    if (this.roomPlayers) {
      this.roomPlayers = null;
    }
    if (this.livings) {
      for (_loc2_ of $each(this.livings)) {
        _loc2_.dispose();
        _loc2_ = null;
      }
      this.livings.clear();
    }
    if (this._resultCard) {
      this._resultCard = [];
    }
    this.missionInfo = null;
    if (this.loaderMap) {
      this.loaderMap.dispose();
    }
    if (PlayerManager.Instance.hasTempStyle) {
      PlayerManager.Instance.readAllTempStyleEvent();
    }
  }

}
$class(GameInfo, "game.model.GameInfo", {
  fields(this: GameInfo) {
    this.mapIndex ??= 0;
    this.roomType ??= 0;
    this.showAllCard ??= null;
    this.startEvent ??= null;
    this.GainRiches ??= 0;
    this.PlayerCount ??= 0;
    this.startPlayer ??= 0;
    this.hasNextSession ??= false;
    this.neededMovies ??= null;
    this.neededPetSkillResource ??= null;
    this._selfGamePlayer ??= null;
    this.roomPlayers ??= null;
    this.timeType ??= 0;
    this.maxTime ??= 0;
    this.loaderMap ??= null;
    this.livings ??= null;
    this.teams ??= null;
    this.viewers ??= null;
    this.currentLiving ??= null;
    this.IsOneOnOne ??= false;
    this._gameMode ??= 0;
    this._resultCard ??= null;
    this._missionInfo ??= null;
    this.missionCount ??= 0;
    this.gameOverNpcMovies ??= null;
    this._wind = 0;
    this._hasNextMission ??= false;
    this.showAllCard = new Array();
    this.neededMovies = new Array();
    this.neededPetSkillResource = new Array();
    this.roomPlayers = [];
    this.livings = new DictionaryData();
    this.teams = new DictionaryData();
    this.viewers = new DictionaryData();
    this._resultCard = [];
    this.gameOverNpcMovies = [];
  },
  describe: "v:mapIndex:int;v:roomType:int;v:showAllCard:Array;v:startEvent:ddt.events::CrazyTankSocketEvent;v:GainRiches:int;v:PlayerCount:int;v:startPlayer:int;v:hasNextSession:Boolean;v:neededMovies:Array;v:neededPetSkillResource:Array;v:roomPlayers:Array;v:timeType:int;v:maxTime:int;v:loaderMap:ddt.loader::MapLoader;v:livings:road7th.data::DictionaryData;v:teams:road7th.data::DictionaryData;v:viewers:road7th.data::DictionaryData;v:currentLiving:game.model::Living;v:IsOneOnOne:Boolean;v:missionCount:int;v:gameOverNpcMovies:Array;a:gameMode:int:readwrite;a:resultCard:Array:readwrite;a:missionInfo:ddt.data.map::MissionInfo:readwrite;a:haveAllias:Boolean:readonly;a:allias:__AS3__.vec::Vector.<game.model::Player>:readonly;a:selfGamePlayer:game.model::LocalPlayer:readonly;a:wind:Number:readonly;a:hasNextMission:Boolean:readwrite",
});
