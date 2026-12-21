// Gerado de `trainer/controller/LevelRewardManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LevelRewardAnalyzer } from "../../ddt/data/analyze/LevelRewardAnalyzer";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { WeakGuildManager } from "./WeakGuildManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../data/Step";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../ddt/constants/CacheConsts";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertAction } from "../../com/pickgliss/action/AlertAction";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { LevelRewardFrame } from "../view/LevelRewardFrame";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { LevelRewardInfo } from "../data/LevelRewardInfo";
import type { SecondOnlineView } from "../view/SecondOnlineView";

export class LevelRewardManager {
  declare _isShow: boolean;
  declare _reward: Dictionary;
  declare _fr: LevelRewardFrame;

  static _instance: LevelRewardManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): LevelRewardManager {
    if (LevelRewardManager._instance == null) {
      LevelRewardManager._instance = new LevelRewardManager();
    }
    return LevelRewardManager._instance;
  }

  get isShow(): boolean {
    return this._isShow;
  }

  set isShow(param1: boolean) {
    this._isShow = param1;
  }

  setup(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getLevelRewardPath(), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = "load levelRewards Failed";
    _loc1_.analyzer = new LevelRewardAnalyzer($m(this, "onDataComplete"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  onDataComplete(param1: LevelRewardAnalyzer): void {
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    this._reward = param1.list;
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onChange"));
  }

  /*      private function __onChange(param1:PlayerPropertyEvent) : void
  {
  if(param1.changedProperties["Grade"] && PlayerManager.Instance.Self.IsUpGrade)
  {
  if(PlayerManager.Instance.Self.Grade == 6)
  {
  this.showSecFrame();
  }
  switch(PlayerManager.Instance.Self.Grade)
  {
  case 2:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_2);
  break;
  case 3:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_3);
  break;
  case 4:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_4);
  break;
  case 5:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_5);
  break;
  case 6:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_6);
  break;
  case 7:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_7);
  break;
  case 8:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_8);
  break;
  case 9:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_9);
  break;
  case 10:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_10);
  break;
  case 15:
  TrainStep.send(TrainStep.Step.PLAYER_GRAD_15);
  }
  this.showFrame(PlayerManager.Instance.Self.Grade);
  }
  }
  */
  __onChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade") && PlayerManager.Instance.Self.IsUpGrade) {
      if (PlayerManager.Instance.Self.Grade == 6) {
        this.showSecFrame();
      }
      this.showFrame(PlayerManager.Instance.Self.Grade);
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.hide();
  }

  getRewardInfo(param1: number, param2: number): LevelRewardInfo {
    param1 |= 0; param2 |= 0;
    return this._reward.get(param1)[param2];
  }

  showSecFrame(): void {
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    var _loc1_: SecondOnlineView = ComponentFactory.Instance.creat("trainer.second.mainFrame");
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new AlertAction(_loc1_, LayerManager.GAME_UI_LAYER, LayerManager.ALPHA_BLOCKGOUND));
    }
    else {
      _loc1_.show();
    }
  }

  showFrame(param1: number): void {
    param1 |= 0;
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.Grade == 1 || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    this._fr = ComponentFactory.Instance.creatCustomObject("trainer.welcome.levelRewardFrame");
    this._fr.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      this._fr.level = param1;
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new AlertAction(this._fr, LayerManager.GAME_UI_LAYER, LayerManager.ALPHA_BLOCKGOUND));
    }
    else {
      this._fr.level = param1;
      this._fr.show(param1);
      this.isShow = true;
    }
  }

  hide(): void {
    if (this._fr) {
      this._fr.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
      this._fr.hide();
      this._fr = null;
      this.isShow = false;
    }
  }

}
$class(LevelRewardManager, "trainer.controller.LevelRewardManager", {
  fields(this: LevelRewardManager) {
    this._isShow ??= false;
    this._reward ??= null;
    this._fr ??= null;
  },
  describe: "v:_isShow:Boolean;a:isShow:Boolean:readwrite",
});
