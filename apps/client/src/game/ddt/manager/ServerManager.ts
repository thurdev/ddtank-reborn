// Gerado de `ddt/manager/ServerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ServerInfo } from "../data/ServerInfo";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "./PlayerManager";
import { DDT } from "../DDT";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "./LanguageMgr";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { TimeManager } from "./TimeManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { TaskManager } from "./TaskManager";
import { BossBoxManager } from "./BossBoxManager";
import { MapManager } from "./MapManager";
import { ExternalInterfaceManager } from "./ExternalInterfaceManager";
import { StartupResourceLoader } from "../loader/StartupResourceLoader";
import { CalendarManager } from "../../calendar/CalendarManager";
import { DesktopManager } from "./DesktopManager";
import { PetSpriteController } from "../../pet/sprite/PetSpriteController";
import { CheckSpeedManager } from "./CheckSpeedManager";
import { BagLockedController } from "../../baglocked/BagLockedController";
import type { Timer } from "@ddt/flash/utils/Timer";
import type { ServerListAnalyzer } from "../data/analyze/ServerListAnalyzer";
import type { PlayerInfo } from "../data/player/PlayerInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { SelfInfo } from "../data/player/SelfInfo";

export class ServerManager extends EventDispatcher {
  declare _list: ServerInfo[];
  declare _current: ServerInfo;
  declare _zoneName: string;
  declare _agentid: number;
  declare _connentTimer: Timer;

  static readonly CHANGE_SERVER: string = "changeServer";
  static AUTO_UNLOCK: boolean = false;
  static readonly CONNENT_TIME_OUT: number = 30000;
  static _instance: ServerManager = null;

  constructor() {
    super();
    $init(this);
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOGIN, $m(this, "__onLoginComplete"));
  }

  static get Instance(): ServerManager {
    if (ServerManager._instance == null) {
      ServerManager._instance = new ServerManager();
    }
    return ServerManager._instance;
  }

  get zoneName(): string {
    return this._zoneName;
  }

  set zoneName(param1: string) {
    this._zoneName = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get AgentID(): number {
    return this._agentid;
  }

  set AgentID(param1: number) {
    param1 |= 0;
    this._agentid = param1;
  }

  set current(param1: ServerInfo) {
    this._current = param1;
  }

  get current(): ServerInfo {
    return this._current;
  }

  get list(): ServerInfo[] {
    return this._list;
  }

  set list(param1: ServerInfo[]) {
    this._list = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  setup(param1: ServerListAnalyzer): void {
    this._list = param1.list;
    this._agentid = param1.agentId;
    this._zoneName = param1.zoneName;
  }

  canAutoLogin(): boolean {
    this.searchAvailableServer();
    return this._current != null;
  }

  connentCurrentServer(): void {
    SocketManager.Instance.isLogin = false;
    SocketManager.Instance.connect(this._current.IP, this._current.Port);
  }

  searchAvailableServer(): void {
    var _loc1_: PlayerInfo = PlayerManager.Instance.Self;
    if (DDT.SERVER_ID != -1) {
      this._current = this._list[DDT.SERVER_ID];
      return;
    }
    this._current = this.searchServerByState(ServerInfo.UNIMPEDED);
    if (this._current == null) {
      this._current = this.searchServerByState(ServerInfo.HALF);
    }
    if (this._current == null) {
      this._current = this._list[0];
    }
  }

  searchServerByState(param1: number): ServerInfo {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._list.length) {
      if (this._list[_loc2_].State == param1) {
        return this._list[_loc2_];
      }
      _loc2_++;
    }
    return null;
  }

  connentServer(param1: ServerInfo): boolean {
    var _loc2_: BaseAlerFrame = null;
    if (param1 == null) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.serverlist.ServerListPosView.choose"));
      this.alertControl(_loc2_);
      return false;
    }
    if (param1.MustLevel < PlayerManager.Instance.Self.Grade) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.serverlist.ServerListPosView.your"));
      this.alertControl(_loc2_);
      return false;
    }
    if (param1.LowestLevel > PlayerManager.Instance.Self.Grade) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.serverlist.ServerListPosView.low"));
      this.alertControl(_loc2_);
      return false;
    }
    if (SocketManager.Instance.socket.connected && SocketManager.Instance.socket.isSame(param1.IP, param1.Port) && SocketManager.Instance.isLogin) {
      StateManager.setState(StateType.MAIN);
      return false;
    }
    if (param1.State == ServerInfo.ALL_FULL) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.serverlist.ServerListPosView.full"));
      this.alertControl(_loc2_);
      return false;
    }
    if (param1.State == ServerInfo.MAINTAIN) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.serverlist.ServerListPosView.maintenance"));
      this.alertControl(_loc2_);
      return false;
    }
    this._current = param1;
    this.connentCurrentServer();
    this.dispatchEvent(new Event(ServerManager.CHANGE_SERVER));
    return true;
  }

  alertControl(param1: BaseAlerFrame): void {
    param1.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
  }

  __alertResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    _loc2_.dispose();
  }

  __onLoginComplete(param1: CrazyTankSocketEvent): void {
    var _loc4_: string = null;
    var _loc5_: any[] = null;
    var _loc6_: boolean = false;
    var _loc7_: boolean = false;
    var _loc8_: BaseAlerFrame = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: SelfInfo = PlayerManager.Instance.Self;
    if (_loc2_.readByte() == 0) {
      _loc3_.beginChanges();
      SocketManager.Instance.isLogin = true;
      _loc3_.ZoneID = _loc2_.readInt();
      _loc3_.Attack = _loc2_.readInt();
      _loc3_.Defence = _loc2_.readInt();
      _loc3_.Agility = _loc2_.readInt();
      _loc3_.Luck = _loc2_.readInt();
      _loc3_.GP = _loc2_.readInt();
      _loc3_.Repute = _loc2_.readInt();
      _loc3_.Gold = _loc2_.readInt();
      _loc3_.Money = _loc2_.readInt();
      _loc3_.medal = _loc2_.readInt();
      _loc3_.Score = _loc2_.readInt();
      _loc3_.Hide = _loc2_.readInt();
      _loc3_.FightPower = _loc2_.readInt();
      _loc3_.apprenticeshipState = _loc2_.readInt();
      _loc3_.masterID = _loc2_.readInt();
      _loc3_.setMasterOrApprentices(_loc2_.readUTF());
      _loc3_.graduatesCount = _loc2_.readInt();
      _loc3_.honourOfMaster = _loc2_.readUTF();
      _loc3_.freezesDate = _loc2_.readDate();
      _loc3_.typeVIP = _loc2_.readByte();
      _loc3_.VIPLevel = _loc2_.readInt();
      _loc3_.VIPExp = _loc2_.readInt();
      _loc3_.VIPExpireDay = _loc2_.readDate();
      _loc3_.LastDate = _loc2_.readDate();
      _loc3_.VIPNextLevelDaysNeeded = _loc2_.readInt();
      _loc3_.systemDate = _loc2_.readDate();
      _loc3_.canTakeVipReward = _loc2_.readBoolean();
      _loc3_.OptionOnOff = _loc2_.readInt();
      _loc3_.AchievementPoint = _loc2_.readInt();
      _loc3_.honor = _loc2_.readUTF();
      _loc3_.honorId = _loc2_.readInt();
      TimeManager.Instance.totalGameTime = _loc2_.readInt();
      _loc3_.Sex = _loc2_.readBoolean();
      _loc4_ = _loc2_.readUTF();
      _loc5_ = _loc4_.split("&");
      _loc3_.Style = _loc5_[0];
      _loc3_.Colors = _loc5_[1];
      _loc3_.Skin = _loc2_.readUTF();
      _loc3_.ConsortiaID = _loc2_.readInt();
      _loc3_.ConsortiaName = _loc2_.readUTF();
      _loc3_.badgeID = _loc2_.readInt();
      _loc3_.DutyLevel = _loc2_.readInt();
      _loc3_.DutyName = _loc2_.readUTF();
      _loc3_.Right = _loc2_.readInt();
      _loc3_.consortiaInfo.ChairmanName = _loc2_.readUTF();
      _loc3_.consortiaInfo.Honor = _loc2_.readInt();
      _loc3_.consortiaInfo.Riches = _loc2_.readInt();
      _loc6_ = _loc2_.readBoolean();
      _loc7_ = _loc3_.bagPwdState && !_loc3_.bagLocked;
      _loc3_.bagPwdState = _loc6_;
      if (_loc7_) {
        setTimeout($m(this, "releaseLock"), 1000);
      }
      _loc3_.bagLocked = _loc6_;
      _loc3_.questionOne = _loc2_.readUTF();
      _loc3_.questionTwo = _loc2_.readUTF();
      _loc3_.leftTimes = _loc2_.readInt();
      _loc3_.LoginName = _loc2_.readUTF();
      _loc3_.Nimbus = _loc2_.readInt();
      TaskManager.requestCanAcceptTask();
      _loc3_.PvePermission = _loc2_.readUTF();
      _loc3_.fightLibMission = _loc2_.readUTF();
      _loc3_.userGuildProgress = _loc2_.readInt();
      BossBoxManager.instance.receiebox = _loc2_.readInt();
      BossBoxManager.instance.receieGrade = _loc2_.readInt();
      BossBoxManager.instance.needGetBoxTime = _loc2_.readInt();
      BossBoxManager.instance.currentGrade = PlayerManager.Instance.Self.Grade;
      BossBoxManager.instance.startGradeChangeEvent();
      BossBoxManager.instance.startDelayTime();
      _loc3_.LastSpaDate = _loc2_.readDate();
      _loc3_.shopFinallyGottenTime = _loc2_.readDate();
      _loc3_.UseOffer = _loc2_.readInt();
      _loc3_.matchInfo.dailyScore = _loc2_.readInt();
      _loc3_.matchInfo.dailyWinCount = _loc2_.readInt();
      _loc3_.matchInfo.dailyGameCount = _loc2_.readInt();
      _loc3_.DailyLeagueFirst = _loc2_.readBoolean();
      _loc3_.DailyLeagueLastScore = _loc2_.readInt();
      _loc3_.matchInfo.weeklyScore = _loc2_.readInt();
      _loc3_.matchInfo.weeklyGameCount = _loc2_.readInt();
      _loc3_.matchInfo.weeklyRanking = _loc2_.readInt();
      _loc3_.spdTexpExp = _loc2_.readInt();
      _loc3_.attTexpExp = _loc2_.readInt();
      _loc3_.defTexpExp = _loc2_.readInt();
      _loc3_.hpTexpExp = _loc2_.readInt();
      _loc3_.lukTexpExp = _loc2_.readInt();
      _loc3_.texpTaskCount = _loc2_.readInt();
      _loc3_.texpCount = _loc2_.readInt();
      _loc3_.texpTaskDate = _loc2_.readDate();
      _loc3_.isOldPlayerHasValidEquitAtLogin = _loc2_.readBoolean();
      _loc3_.badLuckNumber = _loc2_.readInt();
      _loc3_.luckyNum = _loc2_.readInt();
      _loc3_.lastLuckyNumDate = _loc2_.readDate();
      _loc3_.lastLuckNum = _loc2_.readInt();
      _loc3_.accumulativeLoginDays = _loc2_.readInt();
      _loc3_.accumulativeAwardDays = _loc2_.readInt();
      _loc3_.totemId = _loc2_.readInt();
      _loc3_.necklaceExp = _loc2_.readInt();
      _loc3_.fineSuitExp = _loc2_.readInt();
      _loc3_.commitChanges();
      MapManager.buildMap();
      PlayerManager.Instance.Self.loadRelatedPlayersInfo();
      StateManager.setState(StateType.MAIN);
      ExternalInterfaceManager.sendTo360Agent(4);
      StartupResourceLoader.Instance.startLoadRelatedInfo();
      SocketManager.Instance.out.sendPlayerGift(_loc3_.ID);
      CalendarManager.getInstance().requestLuckyNum();
      if (DesktopManager.Instance.isDesktop) {
        setTimeout($m(TaskManager, "onDesktopApp"), 500);
      }
      PetSpriteController.Instance.setup();
      CheckSpeedManager.instance.startDelayTime1();
    }
    else {
      _loc8_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), LanguageMgr.GetTranslation("ServerLinkError"));
      this.alertControl(_loc8_);
    }
  }

  releaseLock(): void {
    ServerManager.AUTO_UNLOCK = true;
    SocketManager.Instance.out.sendBagLocked(BagLockedController.PWD, 2);
  }

}
$class(ServerManager, "ddt.manager.ServerManager", {
  fields(this: ServerManager) {
    this._list ??= null;
    this._current ??= null;
    this._zoneName ??= null;
    this._agentid ??= 0;
    this._connentTimer ??= null;
  },
  describe: "a:zoneName:String:readwrite;a:AgentID:int:readwrite;a:current:ddt.data::ServerInfo:readwrite;a:list:__AS3__.vec::Vector.<ddt.data::ServerInfo>:readwrite",
});
