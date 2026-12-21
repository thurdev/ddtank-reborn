// Gerado de `eliteGame/EliteGameController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { EliteGameModel } from "./EliteGameModel";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { EliteGameTopSixteenInfo } from "./info/EliteGameTopSixteenInfo";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { EliteGameEvent } from "./EliteGameEvent";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { EliteGameScoreRankAnalyer } from "./analyze/EliteGameScoreRankAnalyer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import type { EliteGameReadyFrame } from "./view/EliteGameReadyFrame";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { EliteGamePreview } from "./view/EliteGamePreview";
import type { EliteGamePaarungFrame } from "./view/EliteGamePaarungFrame";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class EliteGameController extends EventDispatcher {
  declare _score_30_40: number;
  declare _champion_30_40: number;
  declare _score_41_50: number;
  declare _champion_41_50: number;
  declare _eliteGameState: number;
  declare _model: EliteGameModel;
  declare _timer: Timer;
  declare leftTime: number;
  declare _isFirstPreview: boolean;
  declare _readyFrame: EliteGameReadyFrame;
  declare _isalertReady: boolean;
  declare _sroceRankType: number;

  static readonly ELITEGAME_CLOSE: number = 0;
  static readonly SCORE_PHASE_30_40: number = 1;
  static readonly CHAMPION_PHASE_30_40: number = 2;
  static readonly SCORE_PHASE_41_50: number = 3;
  static readonly CHAMPION_PHASE_41_50: number = 4;
  static _instance: EliteGameController = null;

  constructor() {
    super();
    $init(this);
    this._model = new EliteGameModel();
  }

  static get Instance(): EliteGameController {
    if (EliteGameController._instance == null) {
      EliteGameController._instance = new EliteGameController();
    }
    return EliteGameController._instance;
  }

  get Model(): EliteGameModel {
    return this._model;
  }

  setup(): void {
    this._timer = new Timer(1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ELITE_MATCH_TYPE, $m(this, "__matchTypeHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ELITE_MATCH_PLAYER_RANK, $m(this, "__selfRankHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ELITE_MATCH_RANK_START, $m(this, "__gameStartHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ELITE_MATCH_RANK_DETAIL, $m(this, "__detailHandler"));
  }

  __detailHandler(param1: CrazyTankSocketEvent): void {
    var _loc8_: EliteGameTopSixteenInfo = null;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: EliteGameTopSixteenInfo[] = [];
    var _loc6_: DictionaryData = new DictionaryData();
    var _loc7_: number = 0;
    while (_loc7_ < _loc4_) {
      _loc8_ = new EliteGameTopSixteenInfo();
      _loc8_.id = _loc2_.readInt();
      _loc8_.name = _loc2_.readUTF();
      _loc8_.rank = _loc2_.readInt();
      _loc5_.push(_loc8_);
      _loc9_ = _loc2_.readInt();
      _loc10_ = _loc2_.readInt();
      _loc11_ = _loc10_ == 0 ? int(int(_loc9_ - 1)) : int(int(_loc9_));
      _loc12_ = 1;
      while (_loc12_ <= _loc11_) {
        if (_loc6_.get(_loc12_) == null) {
          _loc6_.set(_loc12_, []);
        }
        ($as(_loc6_.get(_loc12_), "Vector")).push(_loc8_.id);
        _loc12_++;
      }
      _loc7_++;
    }
    if (_loc3_ == 1) {
      this._model.topSixteen30_40 = _loc5_;
      this._model.paarungRound30_40 = _loc6_;
    }
    else if (_loc3_ == 2) {
      this._model.topSixteen41_50 = _loc5_;
      this._model.paarungRound41_50 = _loc6_;
    }
    this.dispatchEvent(new EliteGameEvent(EliteGameEvent.TOP_SIXTEEN_READY));
  }

  __timerHandler(param1: TimerEvent): void {
    --this.leftTime;
    if (this._timer.currentCount == 30) {
      this._timer.stop();
      if (StateManager.currentStateType == StateType.MATCH_ROOM) {
        this.dispatchEvent(new EliteGameEvent(EliteGameEvent.READY_TIME_OVER));
      }
      else {
        if (this._readyFrame) {
          this._readyFrame.dispose();
        }
        this._readyFrame = null;
      }
    }
  }

  __gameStartHandler(param1: CrazyTankSocketEvent): void {
    this.alertReadyFrame();
  }

  __selfRankHandler(param1: CrazyTankSocketEvent): void {
    this._model.selfRank = param1.pkg.readInt();
    this._model.selfScore = param1.pkg.readInt();
    if (this._model.selfScore == 0) {
      this._model.selfScore = 1000;
    }
    this.dispatchEvent(new EliteGameEvent(EliteGameEvent.SELF_RANK_SCORE_READY));
  }

  __matchTypeHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    this.eliteGameState = _loc2_;
  }

  get eliteGameState(): number {
    return this._eliteGameState;
  }

  set eliteGameState(param1: number) {
    param1 |= 0;
    if (this._eliteGameState == param1) {
      return;
    }
    this._eliteGameState = param1;
    this.dispatchEvent(new EliteGameEvent(EliteGameEvent.ELITEGAME_STATE_CHANGE));
  }

  getState(): any[] {
    var _loc1_: any[] = new Array();
    if (this._eliteGameState & this._score_30_40) {
      _loc1_.push(EliteGameController.SCORE_PHASE_30_40);
    }
    if (this._eliteGameState & this._champion_30_40) {
      _loc1_.push(EliteGameController.CHAMPION_PHASE_30_40);
    }
    if (this._eliteGameState & this._score_41_50) {
      _loc1_.push(EliteGameController.SCORE_PHASE_41_50);
    }
    if (this._eliteGameState & this._champion_41_50) {
      _loc1_.push(EliteGameController.CHAMPION_PHASE_41_50);
    }
    return _loc1_;
  }

  alertPreview(): void {
    var _loc1_: EliteGamePreview = null;
    if (this._isFirstPreview) {
      this._isalertReady = false;
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.ELITEGAME);
    }
    else {
      SocketManager.Instance.out.sendGetSelfRankSroce();
      SocketManager.Instance.out.sendGetEliteGameState();
      this.getScoreRankData();
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("eliteGamePreview");
      LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND, true);
    }
  }

  alertReadyFrame(): void {
    if (!StateManager.isExitGame(StateManager.currentStateType) || !StateManager.isExitRoom(StateManager.currentStateType) || StateManager.currentStateType == StateType.CHURCH_ROOM || StateManager.currentStateType == StateType.FIGHTING) {
      return;
    }
    this.leftTime = 30;
    if (this._isFirstPreview) {
      this._isalertReady = true;
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.ELITEGAME);
    }
    else {
      this._timer.reset();
      this._timer.start();
      this._readyFrame = ComponentFactory.Instance.creatComponentByStylename("eliteGameReadyFrame");
      SoundManager.instance.play("018");
      LayerManager.Instance.addToLayer(this._readyFrame, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
    }
  }

  setReadyFrame(): void {
    this._readyFrame = null;
  }

  alertPaarungFrame(): void {
    var _loc1_: EliteGamePaarungFrame = ComponentFactory.Instance.creatComponentByStylename("eliteGamePaarungFrame");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onSmallLoadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
  }

  __onUIComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.ELITEGAME) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleSmallLoading.Instance.hide();
      this._isFirstPreview = false;
      if (this._isalertReady) {
        this.alertReadyFrame();
      }
      else {
        this.alertPreview();
      }
    }
  }

  __onUIProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.ELITEGAME) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  joinEliteGame(): void {
    if (!StateManager.isExitRoom(StateManager.currentStateType)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("room.scoreRoom.isInRoom"));
    }
    else {
      GameInSocketOut.sendCreateRoom("", 12, 3);
    }
  }

  joinChampionEliteGame(): void {
    SocketManager.Instance.out.sendEliteGameStart();
    GameInSocketOut.sendCreateRoom("", 13, 3);
  }

  getScoreRankData(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "new", Math.random());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("EliteMatchPlayerList.xml"), BaseLoader.COMPRESS_TEXT_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("EliteGame.loadScoreRank.fail");
    _loc2_.analyzer = new EliteGameScoreRankAnalyer($m(this, "scroeRankLoadComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  scroeRankLoadComplete(param1: EliteGameScoreRankAnalyer): void {
    this._model.scoreRankInfo = param1.scoreRankInfo;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

}
$class(EliteGameController, "eliteGame.EliteGameController", {
  fields(this: EliteGameController) {
    this._score_30_40 = 1;
    this._champion_30_40 = 2;
    this._score_41_50 = 4;
    this._champion_41_50 = 8;
    this._eliteGameState = 0;
    this._model ??= null;
    this._timer ??= null;
    this.leftTime = 30;
    this._isFirstPreview = true;
    this._readyFrame ??= null;
    this._isalertReady = false;
    this._sroceRankType ??= 0;
  },
  describe: "v:leftTime:int;a:Model:eliteGame::EliteGameModel:readonly;a:eliteGameState:int:readwrite",
});
