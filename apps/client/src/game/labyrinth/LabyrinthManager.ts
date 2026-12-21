// Gerado de `labyrinth/LabyrinthManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { LabyrinthModel } from "./data/LabyrinthModel";
import { LabyrinthTryAgain } from "./view/LabyrinthTryAgain";
import { GameManager } from "../game/GameManager";
import { RoomManager } from "../room/RoomManager";
import { RoomEvent } from "../ddt/events/RoomEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { LabyrinthPackageType } from "./data/LabyrinthPackageType";
import { MissionAgainInfo } from "../game/model/MissionAgainInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { GameEvent } from "../ddt/events/GameEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { CleanOutInfo } from "./data/CleanOutInfo";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { RoomInfo } from "../room/model/RoomInfo";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { RankingAnalyzer } from "./data/RankingAnalyzer";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import type { LabyrinthFrame } from "./view/LabyrinthFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class LabyrinthManager extends EventDispatcher {
  declare _UILoadComplete: boolean;
  declare _loadProgress: number;
  declare labyrinthFrame: LabyrinthFrame;
  declare _model: LabyrinthModel;
  declare buyFrameEnable: boolean;
  declare tryagain: LabyrinthTryAgain;
  declare _callback: Function;

  static readonly UPDATE_INFO: string = "updateInfo";
  static readonly UPDATE_REMAIN_TIME: string = "updateRemainTime";
  static readonly RANKING_LOAD_COMPLETE: string = "rankingLoadComplete";
  static readonly LABYRINTH_CHAT: string = "LabyrinthChat";
  static _instance: LabyrinthManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this._model = new LabyrinthModel();
    this.initEvent();
  }

  static get Instance(): LabyrinthManager {
    if (LabyrinthManager._instance == null) {
      LabyrinthManager._instance = new LabyrinthManager();
    }
    return LabyrinthManager._instance;
  }

  initEvent(): void {
    GameManager.Instance.addEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    RoomManager.Instance.addEventListener(RoomEvent.START_LABYRINTH, $m(this, "__sendStart"));
    SocketManager.Instance.addEventListener(LabyrinthPackageType.REQUEST_UPDATE_EVENT, $m(this, "__onUpdataInfo"));
    SocketManager.Instance.addEventListener(LabyrinthPackageType.PUSH_CLEAN_OUT_INFO_EVENT, $m(this, "__onUpdataCleanOutInfo"));
    SocketManager.Instance.addEventListener(LabyrinthPackageType.CLEAN_OUT_EVENT, $m(this, "__onRemainCleanOutTime"));
    SocketManager.Instance.addEventListener(LabyrinthPackageType.TRY_AGAIN_EVENT, $m(this, "__onTryAgain"));
  }

  __onTryAgain(param1: CrazyTankSocketEvent): void {
    var _loc2_: MissionAgainInfo = new MissionAgainInfo();
    _loc2_.value = param1.pkg.readInt();
    _loc2_.host = PlayerManager.Instance.Self.NickName;
    this.tryagain = new LabyrinthTryAgain(_loc2_, false);
    PositionUtils.setPos(this.tryagain, "dt.labyrinth.LabyrinthFrame.TryAgainPos");
    this.tryagain.addEventListener(GameEvent.TRYAGAIN, $m(this, "__tryAgain"));
    this.tryagain.addEventListener(GameEvent.GIVEUP, $m(this, "__giveup"));
    LayerManager.Instance.addToLayer(this.tryagain, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
    this.hideLabyrinthFrame();
  }

  __giveup(param1: GameEvent): void {
    SocketManager.Instance.out.labyrinthTryAgain(false, param1.data);
    this.disposeTryAgain();
    this._model.tryAgainComplete = false;
  }

  __tryAgain(param1: GameEvent): void {
    SocketManager.Instance.out.labyrinthTryAgain(true, param1.data);
    this.disposeTryAgain();
    this._model.tryAgainComplete = true;
  }

  disposeTryAgain(): void {
    this.tryagain.removeEventListener(GameEvent.TRYAGAIN, $m(this, "__tryAgain"));
    this.tryagain.removeEventListener(GameEvent.GIVEUP, $m(this, "__giveup"));
    ObjectUtils.disposeObject(this.tryagain);
    this.tryagain = null;
  }

  __onRemainCleanOutTime(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._model.remainTime = _loc2_.readInt();
    this._model.currentRemainTime = _loc2_.readInt();
    this.dispatchEvent(new Event(LabyrinthManager.UPDATE_REMAIN_TIME));
  }

  __onUpdataCleanOutInfo(param1: CrazyTankSocketEvent): void {
    var _loc6_: any = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: CleanOutInfo = new CleanOutInfo();
    _loc3_.FamRaidLevel = _loc2_.readInt();
    _loc3_.exp = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new Object();
      $dset(_loc6_, "TemplateID", _loc2_.readInt());
      $dset(_loc6_, "num", _loc2_.readInt());
      _loc3_.TemplateIDs.push(_loc6_);
      _loc5_++;
    }
    _loc3_.HardCurrency = _loc2_.readInt();
    if (this._model.cleanOutInfos.get(_loc3_.FamRaidLevel)) {
      this._model.cleanOutInfos.remove(_loc3_.FamRaidLevel);
      this._model.cleanOutInfos.delete(_loc3_.FamRaidLevel);
    }
    this._model.cleanOutInfos.add(_loc3_.FamRaidLevel, _loc3_);
  }

  __onUpdataInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._model.myProgress = _loc2_.readInt();
    this._model.currentFloor = _loc2_.readInt();
    this._model.completeChallenge = _loc2_.readBoolean();
    this._model.remainTime = _loc2_.readInt();
    this._model.accumulateExp = _loc2_.readInt();
    this._model.cleanOutAllTime = _loc2_.readInt();
    this._model.cleanOutGold = _loc2_.readInt();
    this._model.myRanking = _loc2_.readInt();
    this._model.isDoubleAward = _loc2_.readBoolean();
    this._model.isInGame = _loc2_.readBoolean();
    this._model.isCleanOut = _loc2_.readBoolean();
    this._model.serverMultiplyingPower = _loc2_.readBoolean();
    this.dispatchEvent(new Event(LabyrinthManager.UPDATE_INFO));
  }

  __sendStart(param1: Event): void {
    GameInSocketOut.sendGameStart();
  }

  __startLoading(param1: Event): void {
    if (RoomManager.Instance.current && RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
      StateManager.getInGame_Step_6 = true;
      if (GameManager.Instance.Current == null) {
        return;
      }
      LayerManager.Instance.clearnGameDynamic();
      StateManager.setState(StateType.ROOM_LOADING, GameManager.Instance.Current);
      StateManager.getInGame_Step_7 = true;
    }
  }

  enterGame(): void {
    SocketManager.Instance.out.enterUserGuide(0, RoomInfo.LANBYRINTH_ROOM);
  }

  show(): void {
    this._callback = $m(this, "show");
    if (this._UILoadComplete) {
      this.labyrinthFrame = ComponentFactory.Instance.creatCustomObject("labyrinth.labyrinthFrame");
      this.labyrinthFrame.show();
      this.labyrinthFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__labyrinthFrameEvent"));
    }
    else {
      this.loadUIModule();
    }
  }

  get model(): LabyrinthModel {
    return this._model;
  }

  set model(param1: LabyrinthModel) {
    this._model = param1;
  }

  __labyrinthFrameEvent(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.CANCEL_CLICK) {
      this.hideLabyrinthFrame();
    }
  }

  hideLabyrinthFrame(): void {
    if (this.labyrinthFrame) {
      this.labyrinthFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__labyrinthFrameEvent"));
      this.labyrinthFrame.dispose();
      this.labyrinthFrame = null;
    }
  }

  loadRankingList(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "id", PlayerManager.Instance.Self.ID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatAndStartLoad(PathManager.solveRequestPath("WarriorFamRankList.xml"), BaseLoader.TEXT_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingWarriorFamRankListFailure");
    _loc2_.analyzer = new RankingAnalyzer($m(this, "openRankingFrame"));
  }

  openRankingFrame(param1: RankingAnalyzer): void {
    this._model.rankingList = param1.list;
    this.dispatchEvent(new Event(LabyrinthManager.RANKING_LOAD_COMPLETE));
  }

  loadUIModule(): void {
    if (!this._UILoadComplete) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LABYRINTH);
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.SHOP);
    }
  }

  __onProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LABYRINTH || param1.module == UIModuleTypes.SHOP) {
      ++this._loadProgress;
      if (this._loadProgress >= 2) {
        this._UILoadComplete = true;
      }
    }
    if (this._UILoadComplete) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleSmallLoading.Instance.hide();
      if (this._callback != null) {
        this._callback();
      }
    }
  }

  get UILoadComplete(): boolean {
    return this._UILoadComplete;
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
  }

  chat(): void {
    this.dispatchEvent(new Event(LabyrinthManager.LABYRINTH_CHAT));
  }

}
$class(LabyrinthManager, "labyrinth.LabyrinthManager", {
  fields(this: LabyrinthManager) {
    this._UILoadComplete = false;
    this._loadProgress = 0;
    this.labyrinthFrame ??= null;
    this._model ??= null;
    this.buyFrameEnable = true;
    this.tryagain ??= null;
    this._callback ??= null;
  },
  describe: "v:buyFrameEnable:Boolean;a:model:labyrinth.data::LabyrinthModel:readwrite;a:UILoadComplete:Boolean:readonly",
});
