// Gerado de `worldboss/WorldBossRoomController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { WorldBossRoomModel } from "./model/WorldBossRoomModel";
import { WorldBossRoomView } from "./view/WorldBossRoomView";
import { WaitingWorldBossView } from "./view/WaitingWorldBossView";
import { InviteManager } from "../ddt/manager/InviteManager";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { KeyboardShortcutsManager } from "../ddt/manager/KeyboardShortcutsManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { WorldBossManager } from "./WorldBossManager";
import { WorldBossRoomEvent } from "./event/WorldBossRoomEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { StateType } from "../ddt/states/StateType";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { PlayerVO } from "./player/PlayerVO";
import { Point } from "@ddt/flash/geom/Point";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { StateManager } from "../ddt/manager/StateManager";
import { RankingPersonInfo } from "./player/RankingPersonInfo";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class WorldBossRoomController extends BaseStateView {
  declare _sceneModel: WorldBossRoomModel;
  declare _view: WorldBossRoomView;
  declare _waitingView: WaitingWorldBossView;

  static _instance: WorldBossRoomController = null;
  static _isFirstCome: boolean = true;

  constructor() {
    super();
  }

  static get Instance(): WorldBossRoomController {
    if (!WorldBossRoomController._instance) {
      WorldBossRoomController._instance = new WorldBossRoomController();
    }
    return WorldBossRoomController._instance;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    InviteManager.Instance.enabled = false;
    CacheSysManager.lock(CacheConsts.WORLDBOSS_IN_ROOM);
    KeyboardShortcutsManager.Instance.forbiddenFull();
    super.enter(param1, param2);
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    MainToolBar.Instance.hide();
    this.addEvent();
    if (WorldBossRoomController._isFirstCome) {
      this.init();
      WorldBossRoomController._isFirstCome = false;
    }
    else if (this._view) {
      if (WorldBossManager.IsSuccessStartGame) {
        WorldBossManager.Instance.bossInfo.myPlayerVO.buffs = new Array();
        this._view.clearBuff();
      }
      this.checkSelfStatus();
      this._view.setViewAgain();
    }
  }

  init(): void {
    this._sceneModel = new WorldBossRoomModel();
    this._view = new WorldBossRoomView(this, this._sceneModel);
    this._view.show();
    this._view.showBuff();
    this._waitingView = new WaitingWorldBossView();
    this.addChild(this._waitingView);
    this._waitingView.visible = false;
    this._waitingView.addEventListener(WorldBossRoomEvent.ENTER_GAME_TIME_OUT, $m(this, "__onTimeOut"));
  }

  __onTimeOut(param1: Event): void {
    this._waitingView.stop();
    this._waitingView.visible = false;
    WorldBossManager.Instance.exitGame();
    this.checkSelfStatus();
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_ROOM, $m(this, "__addPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_MOVE, $m(this, "__movePlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_EXIT, $m(this, "__removePlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_PLAYERSTAUTSUPDATE, $m(this, "__updatePlayerStauts"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_PLAYERREVIVE, $m(this, "__playerRevive"));
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.FIGHT_OVER, $m(this, "__updata"));
    WorldBossManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_RANKING_INROOM, $m(this, "__updataRanking"));
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.ENTERING_GAME, $m(this, "__onEnteringGame"));
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.GAME_INIT, $m(this, "__onGameInit"));
  }

  __onUpdateBlood(param1: Event): void {
    if (this._view) {
      this._view.refreshHpScript();
    }
  }

  __onGameInit(param1: Event): void {
    if (this._view) {
      this._view.refreshHpScript();
    }
  }

  __onEnteringGame(param1: Event): void {
    this._waitingView.visible = true;
    this._waitingView.start();
  }

  checkSelfStatus(): void {
    this._view.checkSelfStatus();
  }

  setSelfStatus(param1: number): void {
    param1 |= 0;
    this._view.updateSelfStatus(param1);
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_ROOM, $m(this, "__addPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_MOVE, $m(this, "__movePlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_EXIT, $m(this, "__removePlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_PLAYERSTAUTSUPDATE, $m(this, "__updatePlayerStauts"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_PLAYERREVIVE, $m(this, "__playerRevive"));
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.FIGHT_OVER, $m(this, "__updata"));
    WorldBossManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_RANKING_INROOM, $m(this, "__updataRanking"));
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.ENTERING_GAME, $m(this, "__onEnteringGame"));
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.GAME_INIT, $m(this, "__onGameInit"));
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.BOSS_HP_UPDATA, $m(this, "__onUpdateBlood"));
    if (this._waitingView) {
      this._waitingView.removeEventListener(WorldBossRoomEvent.ENTER_GAME_TIME_OUT, $m(this, "__onTimeOut"));
    }
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  __addPlayer(param1: CrazyTankSocketEvent): void {
    var _loc3_: PlayerInfo = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: PlayerVO = null;
    var _loc2_: PackageIn = param1.pkg;
    if (param1.pkg.bytesAvailable > 10) {
      _loc3_ = new PlayerInfo();
      _loc3_.beginChanges();
      _loc3_.Grade = _loc2_.readInt();
      _loc3_.Hide = _loc2_.readInt();
      _loc3_.Repute = _loc2_.readInt();
      _loc3_.ID = _loc2_.readInt();
      _loc3_.NickName = _loc2_.readUTF();
      _loc3_.typeVIP = _loc2_.readByte();
      _loc3_.VIPLevel = _loc2_.readInt();
      _loc3_.Sex = _loc2_.readBoolean();
      _loc3_.Style = _loc2_.readUTF();
      _loc3_.Colors = _loc2_.readUTF();
      _loc3_.Skin = _loc2_.readUTF();
      _loc4_ = _loc2_.readInt();
      _loc5_ = _loc2_.readInt();
      _loc3_.FightPower = _loc2_.readInt();
      _loc3_.WinCount = _loc2_.readInt();
      _loc3_.TotalCount = _loc2_.readInt();
      _loc3_.Offer = _loc2_.readInt();
      _loc3_.commitChanges();
      _loc6_ = new PlayerVO();
      _loc6_.playerInfo = _loc3_;
      _loc6_.playerPos = new Point(_loc4_, _loc5_);
      _loc6_.playerStauts = _loc2_.readByte();
      if (_loc3_.ID == PlayerManager.Instance.Self.ID) {
        return;
      }
      this._sceneModel.addPlayer(_loc6_);
    }
  }

  __removePlayer(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    this._sceneModel.removePlayer(_loc2_);
    //StateManager.setState(StateType.MAIN);
  }

  __movePlayer(param1: CrazyTankSocketEvent): void {
    var _loc9_: Point = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = param1.pkg.readInt();
    var _loc5_: string = param1.pkg.readUTF();
    if (_loc2_ == PlayerManager.Instance.Self.ID) {
      return;
    }
    var _loc6_: any[] = _loc5_.split(",");
    var _loc7_: any[] = [];
    var _loc8_: number = 0;
    while (_loc8_ < _loc6_.length) {
      _loc9_ = new Point(_loc6_[_loc8_], _loc6_[_loc8_ + 1]);
      _loc7_.push(_loc9_);
      _loc8_ += 2;
    }
    this._view.movePlayer(_loc2_, _loc7_);
  }

  __updatePlayerStauts(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readByte();
    var _loc5_: Point = new Point(_loc2_.readInt(), _loc2_.readInt());
    this._view.updatePlayerStauts(_loc3_, _loc4_, _loc5_);
    this._sceneModel.updatePlayerStauts(_loc3_, _loc4_, _loc5_);
  }

  __playerRevive(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    this._view.playerRevive(_loc3_);
  }

  __updata(param1: Event): void {
    if (StateManager.currentStateType == StateType.WORLDBOSS_ROOM) {
      this._view.gameOver();
    }
    this._view.timeComplete();
  }

  __updataRanking(param1: CrazyTankSocketEvent): void {
    var _loc6_: RankingPersonInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: any[] = new Array();
    var _loc4_: number = param1.pkg.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new RankingPersonInfo();
      _loc6_.id = param1.pkg.readInt();
      _loc6_.name = param1.pkg.readUTF();
      _loc6_.damage = param1.pkg.readInt();
      _loc3_.push(_loc6_);
      _loc5_++;
    }
    this._view.updataRanking(_loc3_);
  }

  getType(): string {
    return StateType.WORLDBOSS_ROOM;
  }

  leaving(param1: BaseStateView): void {
    InviteManager.Instance.enabled = true;
    CacheSysManager.unlock(CacheConsts.WORLDBOSS_IN_ROOM);
    CacheSysManager.getInstance().release(CacheConsts.WORLDBOSS_IN_ROOM);
    KeyboardShortcutsManager.Instance.cancelForbidden();
    super.leaving(param1);
  }

  dispose(): void {
    this.removeEvent();
    if (this._sceneModel) {
      this._sceneModel.dispose();
    }
    ObjectUtils.disposeAllChildren(this);
    this._view = null;
    this._sceneModel = null;
    CacheSysManager.unlock(CacheConsts.WORLDBOSS_IN_ROOM);
    CacheSysManager.getInstance().release(CacheConsts.WORLDBOSS_IN_ROOM);
    WorldBossRoomController._isFirstCome = true;
  }

}
$class(WorldBossRoomController, "worldboss.WorldBossRoomController", {
  fields(this: WorldBossRoomController) {
    this._sceneModel ??= null;
    this._view ??= null;
    this._waitingView ??= null;
  },
});
