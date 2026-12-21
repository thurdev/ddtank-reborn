// Gerado de `worldboss/WorldBossManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { WorldBossInfo } from "./model/WorldBossInfo";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { RankingPersonInfo } from "./player/RankingPersonInfo";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { WorldBossBuffInfo } from "./model/WorldBossBuffInfo";
import { Point } from "@ddt/flash/geom/Point";
import { Helpers } from "../ddt/utils/Helpers";
import { WorldBossRoomEvent } from "./event/WorldBossRoomEvent";
import { PlayerVO } from "./player/PlayerVO";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { Event } from "@ddt/flash/events/Event";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { WorldBossRoomController } from "./WorldBossRoomController";
import { WorldBossRankingFram } from "./view/WorldBossRankingFram";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PathManager } from "../ddt/manager/PathManager";
import type { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import type { WorldBossIcon } from "./view/WorldBossIcon";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class WorldBossManager extends EventDispatcher {
  declare _ishallComplete: boolean;
  declare _isOpen: boolean;
  declare _mapload: BaseLoader;
  declare _bossInfo: WorldBossInfo;
  declare _entranceBtn: WorldBossIcon;
  declare _currentPVE_ID: number;
  declare _sky: MovieClip;
  declare iconEnterPath: string;
  declare mapPath: string;
  declare _iconContainer: VBox;
  declare _autoBuyBuffs: DictionaryData;
  declare _appearPos: any[];
  declare _isShowBlood: boolean;
  declare _isBuyBuffAlert: boolean;
  declare _bossResourceId: string;
  declare _rankingInfos: RankingPersonInfo[];
  declare _autoBlood: boolean;

  static _instance: WorldBossManager = null;
  static IsSuccessStartGame: boolean = false;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): WorldBossManager {
    if (!WorldBossManager._instance) {
      WorldBossManager._instance = new WorldBossManager();
    }
    return WorldBossManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_INIT, $m(this, "__initWorldBoss"));
  }

  get BossResourceId(): string {
    return this._bossResourceId;
  }

  set BossResourceId(param1: string) {
    this._bossResourceId = param1;
  }

  set CurrentPVE_ID(param1: number) {
    param1 |= 0;
    this._currentPVE_ID = param1;
  }

  get isBuyBuffAlert(): boolean {
    return this._isBuyBuffAlert;
  }

  set IconEnterPath(param1: string) {
    this.iconEnterPath = param1;
  }

  set isBuyBuffAlert(param1: boolean) {
    this._isBuyBuffAlert = param1;
  }

  get autoBuyBuffs(): DictionaryData {
    return this._autoBuyBuffs;
  }

  get isShowBlood(): boolean {
    return this._isShowBlood;
  }

  get isAutoBlood(): boolean {
    return this._autoBlood;
  }

  get rankingInfos(): RankingPersonInfo[] {
    return this._rankingInfos;
  }

  __initWorldBoss(param1: CrazyTankSocketEvent): void {
    var _loc8_: WorldBossBuffInfo = null;
    this._bossResourceId = param1.pkg.readUTF();
    this._currentPVE_ID = param1.pkg.readInt();
    param1.pkg.readUTF();
    this.iconEnterPath = this.getWorldbossResource() + "/icon/worldbossIcon.swf";
    this.creatEnterIcon();
    this.addSocketEvent();
    this._bossInfo.name = param1.pkg.readUTF();
    this._bossInfo.total_Blood = param1.pkg.readInt();
    this._bossInfo.current_Blood = this._bossInfo.total_Blood;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = param1.pkg.readInt();
    this.mapPath = this.getWorldbossResource() + "/map/worldbossMap.swf";
    this._appearPos.length = 0;
    var _loc4_: number = param1.pkg.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      this._appearPos.push(new Point(param1.pkg.readInt(), param1.pkg.readInt()));
      _loc5_++;
    }
    this._bossInfo.playerDefaultPos = Helpers.randomPick(this._appearPos);
    this._bossInfo.begin_time = param1.pkg.readDate();
    this._bossInfo.end_time = param1.pkg.readDate();
    //		 ExternalInterface.call("console.log", "this._bossInfo.begin_time", this._bossInfo.begin_time);
    //		 ExternalInterface.call("console.log", "this._bossInfo.end_time", this._bossInfo.end_time);
    this._bossInfo.fight_time = param1.pkg.readInt();
    this._bossInfo.fightOver = param1.pkg.readBoolean();
    this._bossInfo.roomClose = param1.pkg.readBoolean();
    this._bossInfo.ticketID = param1.pkg.readInt();
    this._bossInfo.need_ticket_count = param1.pkg.readInt();
    this._bossInfo.timeCD = param1.pkg.readInt();
    this._bossInfo.reviveMoney = param1.pkg.readInt();
    this._bossInfo.buffArray.length = 0;
    var _loc6_: number = param1.pkg.readInt();
    var _loc7_: number = 0;
    while (_loc7_ < _loc6_) {
      _loc8_ = new WorldBossBuffInfo();
      _loc8_.ID = param1.pkg.readInt();
      _loc8_.name = param1.pkg.readUTF();
      _loc8_.price = param1.pkg.readInt();
      _loc8_.decription = param1.pkg.readUTF();
      _loc8_.costID = param1.pkg.readInt();
      //			ExternalInterface.call("console.log", "_loc8_", _loc8_);
      this._bossInfo.buffArray.push(_loc8_);
      _loc7_++;
    }
    this._isShowBlood = param1.pkg.readBoolean();
    this._autoBlood = param1.pkg.readBoolean();
    this.isOpen = true;
    this.addshowHallEntranceBtn();
    this.creatEnterIcon(!this._bossInfo.roomClose);
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.GAME_INIT));
  }

  addSocketEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_ENTER, $m(this, "__enter"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_BLOOD_UPDATE, $m(this, "__update"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_FIGHTOVER, $m(this, "__fightOver"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_ROOMCLOSE, $m(this, "__leaveRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_RANKING, $m(this, "__showRanking"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_OVER, $m(this, "__allOver"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_ROOM_FULL, $m(this, "__gameRoomFull"));
  }

  removeSocketEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_ENTER, $m(this, "__enter"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_BLOOD_UPDATE, $m(this, "__update"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_FIGHTOVER, $m(this, "__fightOver"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_ROOMCLOSE, $m(this, "__leaveRoom"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_RANKING, $m(this, "__showRanking"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_OVER, $m(this, "__allOver"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_ROOM_FULL, $m(this, "__gameRoomFull"));
  }

  __gameRoomFull(param1: CrazyTankSocketEvent): void {
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.WORLDBOSS_ROOM_FULL));
  }

  creatEnterIcon(isEndedEvent: boolean = true): void {
    //if(this.isOpen)
    //{
    //   return;
    //}
    //if(!this._entranceBtn)
    //{
    //   this._entranceBtn = new WorldBossIcon();
    //}
    //this._entranceBtn = new WorldBossIcon();
    if (this._bossInfo == null) {
      this._bossInfo = new WorldBossInfo();
    }
    this._bossInfo.myPlayerVO = new PlayerVO();
    if (this._bossResourceId == "1") {
      HallIconManager.instance.updateSwitchHandler(HallIconType.WORLDBOSSENTRANCE1, isEndedEvent, null);
    }
    else if (this._bossResourceId == "2") {
      HallIconManager.instance.updateSwitchHandler(HallIconType.WANTSTRONG, isEndedEvent, null);
    }
    else if (this._bossResourceId == "4") {
      HallIconManager.instance.updateSwitchHandler(HallIconType.WORLDBOSSENTRANCE4, isEndedEvent, null);
    }
  }

  __enter(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (param1.pkg.bytesAvailable > 0 && param1.pkg.readBoolean()) {
      this._bossInfo.isLiving = !param1.pkg.readBoolean();
      this._bossInfo.myPlayerVO.reviveCD = param1.pkg.readInt();
      _loc2_ = param1.pkg.readInt();
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        this._bossInfo.myPlayerVO.buffID = param1.pkg.readInt();
        _loc3_++;
      }
      if (this._bossInfo.myPlayerVO.reviveCD > 0) {
        this._bossInfo.myPlayerVO.playerStauts = 3;
        this._bossInfo.myPlayerVO.playerPos = new Point(int(Math.random() * 300 + 300), int(Math.random() * 850) + 250);
      }
      else {
        this._bossInfo.myPlayerVO.playerPos = this._bossInfo.playerDefaultPos;
        this._bossInfo.myPlayerVO.playerStauts = 1;
      }
      this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.ALLOW_ENTER));
    }
  }

  __update(param1: CrazyTankSocketEvent): void {
    this._autoBlood = param1.pkg.readBoolean();
    this._bossInfo.total_Blood = param1.pkg.readInt();
    this._bossInfo.current_Blood = param1.pkg.readInt();
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.BOSS_HP_UPDATA));
  }

  __fightOver(param1: CrazyTankSocketEvent): void {
    this._bossInfo.fightOver = true;
    this._bossInfo.isLiving = !param1.pkg.readBoolean();
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.FIGHT_OVER));
  }

  __leaveRoom(param1: Event): void {
    this._bossInfo.roomClose = true;
    if (StateManager.currentStateType == StateType.WORLDBOSS_ROOM) {
      StateManager.setState(StateType.WORLDBOSS_AWARD);
      WorldBossRoomController.Instance.dispose();
    }
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.ROOM_CLOSE));
  }

  __showRanking(param1: CrazyTankSocketEvent): void {
    if (param1.pkg.readBoolean()) {
      this.showRankingFrame(param1.pkg);
    }
    else {
      this.showRankingInRoom(param1.pkg);
    }
  }

  showRankingFrame(param1: PackageIn): void {
    var _loc5_: RankingPersonInfo = null;
    this._rankingInfos.length = 0;
    WorldBossRankingFram._rankingPersons = new Array();
    var _loc2_: WorldBossRankingFram = ComponentFactory.Instance.creat("worldboss.ranking.frame");
    var _loc3_: number = param1.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new RankingPersonInfo();
      _loc5_.id = param1.readInt();
      _loc5_.name = param1.readUTF();
      _loc5_.damage = param1.readInt();
      _loc2_.addPersonRanking(_loc5_);
      this._rankingInfos.push(_loc5_);
      _loc4_++;
    }
    if (!(CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT) && StateManager.currentStateType != StateType.WORLDBOSS_ROOM)) {
      _loc2_.show();
    }
  }

  showRankingInRoom(param1: PackageIn): void {
    this.dispatchEvent(new CrazyTankSocketEvent(CrazyTankSocketEvent.WORLDBOSS_RANKING_INROOM, param1));
  }

  __allOver(param1: CrazyTankSocketEvent): void {
    this._bossInfo.fightOver = true;
    this._bossInfo.roomClose = true;
    this.isOpen = false;
    if (StateManager.currentStateType == StateType.WORLDBOSS_AWARD || StateManager.currentStateType == StateType.WORLDBOSS_FIGHT_ROOM || StateManager.currentStateType == StateType.WORLDBOSS_ROOM) {
      StateManager.setState(StateType.MAIN);
    }
    ///*
    if (this._entranceBtn.parent) {
      this._entranceBtn.parent.removeChild(this._entranceBtn);
    }
    this._entranceBtn = null;
    //*/
    this.removeSocketEvent();
  }

  enterGame(): void {
    SocketManager.Instance.out.enterUserGuide(WorldBossManager.Instance.currentPVE_ID, 14);
    if (!WorldBossManager.Instance.bossInfo.fightOver) {
      WorldBossManager.IsSuccessStartGame = true;
      GameInSocketOut.sendGameStart();
      SocketManager.Instance.out.sendWorldBossRoomStauts(2);
      this.dispatchEvent(new Event(WorldBossRoomEvent.ENTERING_GAME));
    }
    else {
      StateManager.setState(StateType.WORLDBOSS_ROOM);
    }
  }

  exitGame(): void {
    WorldBossManager.IsSuccessStartGame = false;
    GameInSocketOut.sendGamePlayerExit();
  }

  showEntranceBtn(): void {
    this._ishallComplete = true;
    if (this._iconContainer == null || !this.isOpen) {
      return;
    }
    //this._iconContainer.addChild(this._entranceBtn);
    //this._iconContainer.arrange();
    //this._entranceBtn.setFrame(!!this._bossInfo.fightOver ? int(2) : int(1));
  }

  addshowHallEntranceBtn(): void {
    if (this._ishallComplete && StateManager.currentStateType == StateType.MAIN) {
      this.showEntranceBtn();
    }
  }

  showHallSkyEffort(param1: MovieClip): void {
    if (param1 == this._sky) {
      return;
    }
    ObjectUtils.disposeObject(this._sky);
    this._sky = param1;
  }

  set isOpen(param1: boolean) {
    this._isOpen = param1;
    //this._entranceBtn.visible = this.isOpen;
    //this._entranceBtn.setFrame(!!this._bossInfo.fightOver ? int(2) : int(1));
    if (StateManager.currentStateType == StateType.MAIN) {
      if (this._sky) {
        this._sky.visible = !this._bossInfo.fightOver;
      }
    }
    if ((StateManager.currentStateType == StateType.WORLDBOSS_AWARD || StateManager.currentStateType == StateType.WORLDBOSS_ROOM) && !this.isOpen) {
      StateManager.setState(StateType.MAIN);
    }
  }

  buyBuff(): boolean {
    var _loc5_: WorldBossBuffInfo = null;
    var _loc6_: WorldBossBuffInfo = null;
    var _loc7_: WorldBossBuffInfo = null;
    var _loc1_: number = 0;
    var _loc2_: boolean = false;
    var _loc3_: number = PlayerManager.Instance.Self.Money;
    var _loc4_: any[] = new Array();
    for (_loc5_ of $each(this._autoBuyBuffs.list)) {
      _loc1_ += _loc5_.price;
    }
    _loc2_ = PlayerManager.Instance.Self.Money >= _loc1_;
    if (!_loc2_) {
      for (_loc6_ of $each(this._bossInfo.buffArray)) {
        if (!this._autoBuyBuffs.get(_loc6_.ID) && _loc3_ >= _loc6_.price) {
          _loc4_.push(_loc6_.ID);
          _loc3_ -= _loc6_.price;
          if (_loc3_ == 0) {
            break;
          }
        }
      }
    }
    else {
      for (_loc7_ of $each(this._autoBuyBuffs.list)) {
        _loc4_.push(_loc7_.ID);
      }
    }
    SocketManager.Instance.out.sendBuyWorldBossBuff(_loc4_);
    return _loc2_;
  }

  get isOpen(): boolean {
    return this._isOpen;
  }

  get currentPVE_ID(): number {
    return this._currentPVE_ID;
  }

  get bossInfo(): WorldBossInfo {
    return this._bossInfo;
  }

  getWorldbossResource(): string {
    return PathManager.SITE_MAIN + "image/worldboss/" + this._bossResourceId;
  }

  set iconContainer(param1: VBox) {
    this._iconContainer = param1;
  }

  showRankingText(): void {
    var _loc3_: RankingPersonInfo = null;
    WorldBossRankingFram._rankingPersons = new Array();
    var _loc1_: WorldBossRankingFram = ComponentFactory.Instance.creat("worldboss.ranking.frame");
    var _loc2_: number = 0;
    while (_loc2_ < 10) {
      _loc3_ = new RankingPersonInfo();
      _loc3_.id = 1;
      _loc3_.name = "hawang" + _loc2_;
      _loc3_.damage = 2 * _loc2_ + _loc2_ * _loc2_ + 50;
      _loc1_.addPersonRanking(_loc3_);
      _loc2_++;
    }
    _loc1_.show();
  }

}
$class(WorldBossManager, "worldboss.WorldBossManager", {
  fields(this: WorldBossManager) {
    this._ishallComplete = false;
    this._isOpen = false;
    this._mapload ??= null;
    this._bossInfo ??= null;
    this._entranceBtn ??= null;
    this._currentPVE_ID ??= 0;
    this._sky ??= null;
    this.iconEnterPath ??= null;
    this.mapPath ??= null;
    this._iconContainer ??= null;
    this._autoBuyBuffs ??= null;
    this._appearPos ??= null;
    this._isShowBlood = false;
    this._isBuyBuffAlert = false;
    this._bossResourceId ??= null;
    this._rankingInfos ??= null;
    this._autoBlood = false;
    this._autoBuyBuffs = new DictionaryData();
    this._appearPos = new Array();
    this._rankingInfos = [];
  },
  describe: "v:iconEnterPath:String;v:mapPath:String;a:BossResourceId:String:readwrite;a:CurrentPVE_ID:int:writeonly;a:isBuyBuffAlert:Boolean:readwrite;a:IconEnterPath:String:writeonly;a:autoBuyBuffs:road7th.data::DictionaryData:readonly;a:isShowBlood:Boolean:readonly;a:isAutoBlood:Boolean:readonly;a:rankingInfos:__AS3__.vec::Vector.<worldboss.player::RankingPersonInfo>:readonly;a:isOpen:Boolean:readwrite;a:currentPVE_ID:int:readonly;a:bossInfo:worldboss.model::WorldBossInfo:readonly;a:iconContainer:com.pickgliss.ui.controls.container::VBox:writeonly",
});
