// Gerado de `guildMemberWeek/manager/GuildMemberWeekManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GuildMemberWeekModel } from "../model/GuildMemberWeekModel";
import { GuildMemberWeekController } from "../controller/GuildMemberWeekController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { GuildMemberWeekPackageType } from "../data/GuildMemberWeekPackageType";
import { HallIconManager } from "../../hallIcon/HallIconManager";
import { HallIconType } from "../../hallIcon/HallIconType";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { LoaderGuildMemberWeekUIModule } from "../loader/LoaderGuildMemberWeekUIModule";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertAction } from "../../com/pickgliss/action/AlertAction";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../ddt/constants/CacheConsts";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { GuildMemberWeekAddRankingFrame } from "../view/addRankingFrame/GuildMemberWeekAddRankingFrame";
import type { GuildMemberWeekShowRankingFrame } from "../view/ShowRankingFrame/GuildMemberWeekShowRankingFrame";
import type { GuildMemberWeekFrame } from "../view/GuildMemberWeekFrame";
import type { GuildMemberWeekPromptFrame } from "../view/mainFrame/GuildMemberWeekPromptFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class GuildMemberWeekManager extends EventDispatcher {
  declare _model: GuildMemberWeekModel;
  declare _Controller: GuildMemberWeekController;
  declare _isShowIcon: boolean;
  declare _AddRankingFrame: GuildMemberWeekAddRankingFrame;
  declare _FinishActivityFrame: GuildMemberWeekShowRankingFrame;
  declare _WorkFrame: GuildMemberWeekFrame;
  declare _Top10PromptFrame: GuildMemberWeekPromptFrame;

  static _instance: GuildMemberWeekManager = null;

  constructor(param1: PrivateClass) {
    super();
    $init(this);
    if (param1 == null) {
      throw new Error("错误:GuildMemberWeekManager为单例，请使用instance获取实例!");
    }
  }

  static get instance(): GuildMemberWeekManager {
    if (GuildMemberWeekManager._instance == null) {
      GuildMemberWeekManager._instance = new GuildMemberWeekManager(new PrivateClass());
    }
    return GuildMemberWeekManager._instance;
  }

  get MainFrame(): GuildMemberWeekFrame {
    return this._WorkFrame;
  }

  get Controller(): GuildMemberWeekController {
    return this._Controller;
  }

  setup(): void {
    if (this._model == null) {
      this._model = new GuildMemberWeekModel();
    }
    this._Controller = GuildMemberWeekController.instance;
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GUILDMEMBERWEEK_SYSTEM, $m(this, "pkgHandler"));
  }

  pkgHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = param1._cmd;
    var _loc4_: CrazyTankSocketEvent = null;
    switch (_loc3_) {
      case GuildMemberWeekPackageType.OPEN:
        this.openOrclose(_loc2_);
        break;
      case GuildMemberWeekPackageType.PLAYERTOP10:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_PLAYERTOP10, _loc2_);
        break;
      case GuildMemberWeekPackageType.ADDPOINTBOOK10:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_GET_POINTBOOK, _loc2_);
        break;
      case GuildMemberWeekPackageType.ADDPOINTBOOKRECORD:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_ADDPOINTBOOKRECORD, _loc2_);
        break;
      case GuildMemberWeekPackageType.GET_MYRUNKING:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_GET_MYRUNKING, _loc2_);
        break;
      case GuildMemberWeekPackageType.UPADDPOINTBOOK:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_GET_UPADDPOINTBOOK, _loc2_);
        break;
      case GuildMemberWeekPackageType.SHOWACTIVITYEND:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_GET_SHOWACTIVITYEND, _loc2_);
    }
    if (_loc4_) {
      this.dispatchEvent(_loc4_);
    }
  }

  openOrclose(param1: PackageIn): void {
    if (param1 != null) {
      this._model.isOpen = param1.readBoolean();
      this._isShowIcon = this._model.isOpen;
      if (this._model.isOpen) {
        this._model.ActivityStartTime = param1.readUTF();
        this._model.ActivityEndTime = param1.readUTF();
      }
    }
    if (this._model.isOpen) {
      this.showEnterIcon();
    }
    else {
      this.hideEnterIcon();
    }
  }

  showEnterIcon(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.GUILDMEMBERWEEK, true);
  }

  hideEnterIcon(): void {
    this._isShowIcon = false;
    HallIconManager.instance.updateSwitchHandler(HallIconType.GUILDMEMBERWEEK, false);
    this.disposeEnterIcon();
  }

  disposeEnterIcon(): void {
    if (this._WorkFrame) {
      this._WorkFrame.dispose();
      this._WorkFrame = null;
    }
    if (this._AddRankingFrame) {
      this._AddRankingFrame.dispose();
      this._AddRankingFrame = null;
    }
    if (this._FinishActivityFrame) {
      this._FinishActivityFrame.dispose();
      this._FinishActivityFrame = null;
    }
  }

  onClickguildMemberWeekIcon(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      if (PlayerManager.Instance.Self.Grade < 7) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("guildMemberWeek.player.Level.CannotInActivity"));
        return;
      }
      StateManager.setState(StateType.CONSORTIA);
      return;
    }
    if (StateManager.currentStateType == StateType.MAIN) {
      LoaderGuildMemberWeekUIModule.Instance.loadUIModule($m(this, "doOpenGuildMemberWeekFrame"));
    }
  }

  doOpenGuildMemberWeekFrame(): void {
    if (PlayerManager.Instance.Self.DutyLevel <= 3) {
      this._model.CanAddPointBook = true;
    }
    else {
      this._model.CanAddPointBook = false;
    }
    if (this._isShowIcon) {
      if (this._AddRankingFrame) {
        this._AddRankingFrame.dispose();
        this._AddRankingFrame = null;
      }
      this._WorkFrame = ComponentFactory.Instance.creatComponentByStylename("Window.guildmemberweek.GuildMemberWeekFrame");
      LayerManager.Instance.addToLayer(this._WorkFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      SocketManager.Instance.out.sendGuildMemberWeekStarEnter();
    }
  }

  LoadAndOpenGuildMemberWeekFinishActivity(): void {
    LoaderGuildMemberWeekUIModule.Instance.loadUIModule($m(this, "doOpenGuildMemberWeekFinishActivity"));
  }

  get FinishActivityFrame(): GuildMemberWeekShowRankingFrame {
    return this._FinishActivityFrame;
  }

  doOpenGuildMemberWeekFinishActivity(): void {
    var _loc1_: AlertAction = null;
    if (this._WorkFrame) {
      this._WorkFrame.dispose();
      this._WorkFrame = null;
    }
    this._FinishActivityFrame = ComponentFactory.Instance.creatComponentByStylename("Window.guildmemberweek.GuildMemberWeekShowRankingFrame");
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      _loc1_ = new AlertAction(this._FinishActivityFrame, LayerManager.GAME_UI_LAYER, LayerManager.BLCAK_BLOCKGOUND);
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, _loc1_);
      return;
    }
    LayerManager.Instance.addToLayer(this._FinishActivityFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  get AddRankingFrame(): GuildMemberWeekAddRankingFrame {
    return this._AddRankingFrame;
  }

  doOpenaddRankingFrame(): void {
    if (PlayerManager.Instance.Self.DutyLevel > 3 || !this._model.CanAddPointBook) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.CantNotAddPointBook"));
      return;
    }
    this._AddRankingFrame = ComponentFactory.Instance.creatComponentByStylename("Window.guildmemberweek.GuildMemberWeekAddRankingFrame");
    LayerManager.Instance.addToLayer(this._AddRankingFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  CloseAddRankingFrame(): void {
    if (this._AddRankingFrame == null) {
      return;
    }
    this._AddRankingFrame.dispose();
    this._AddRankingFrame = null;
  }

  get model(): GuildMemberWeekModel {
    if (this._model == null) {
      this._model = new GuildMemberWeekModel();
    }
    return this._model;
  }

  returnComponentBnt(param1: Sprite, param2: boolean = true): BaseButton {
    var _loc3_: BaseButton = new BaseButton();
    if (param2) {
      _loc3_.tipDirctions = "0,5";
      _loc3_.tipStyle = "ddt.view.tips.OneLineTip";
    }
    _loc3_.filterString = "null,lightFilter,lightFilter,grayFilter";
    _loc3_.backgound = param1;
    _loc3_.tipGapV = 20;
    _loc3_.addChild(param1);
    return _loc3_;
  }

  LoadAndOpenShowTop10PromptFrame(): void {
    LoaderGuildMemberWeekUIModule.Instance.loadUIModule($m(this, "doOpenGuildMemberWeekTop10PromptFrame"));
  }

  doOpenGuildMemberWeekTop10PromptFrame(): void {
    var _loc2_: AlertAction = null;
    var _loc1_: string = "";
    this._Top10PromptFrame = ComponentFactory.Instance.creatComponentByStylename("guildMemberWeek.view.GuildMemberWeekPromptFrame");
    _loc1_ = LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.PromptFrameF");
    this._Top10PromptFrame.setPromptFrameTxt(_loc1_);
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      _loc2_ = new AlertAction(this._Top10PromptFrame, LayerManager.GAME_UI_LAYER, LayerManager.BLCAK_BLOCKGOUND);
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, _loc2_);
      return;
    }
    LayerManager.Instance.addToLayer(this._Top10PromptFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  CloseShowTop10PromptFrame(): void {
    this._Top10PromptFrame.dispose();
    this._Top10PromptFrame = null;
    var _loc1_: CrazyTankSocketEvent = new CrazyTankSocketEvent(CrazyTankSocketEvent.GUILDMEMBERWEEK_SHOWRUNKING);
    this.dispatchEvent(_loc1_);
  }

  get getGiftType(): number {
    return 15;
  }

  templateDataSetup(param1: any[]): void {
    this.model.TopTenGiftData = [];
    var _loc2_: string = "";
    var _loc3_: any[] = param1;
    var _loc4_: number = 0;
    var _loc5_: number = _loc3_.length;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    _loc4_ = 0;
    while (_loc4_ < _loc5_) {
      _loc7_ = int(_loc3_[_loc4_].length);
      _loc2_ = "";
      _loc6_ = 0;
      while (_loc6_ < _loc7_) {
        if (_loc6_ < 3) {
          _loc2_ += _loc3_[_loc4_][_loc6_].TemplateID + "," + _loc3_[_loc4_][_loc6_].Count + ",";
        }
        else if (_loc6_ == 3) {
          _loc2_ += _loc3_[_loc4_][_loc6_].TemplateID + "," + _loc3_[_loc4_][_loc6_].Count;
          break;
        }
        _loc6_++;
      }
      this.model.TopTenGiftData.push(_loc2_);
      _loc4_++;
    }
    while (this.model.TopTenGiftData.length < 10) {
      this.model.TopTenGiftData.push("");
    }
    this.model.items = param1;
  }

  CheckShowEndFrame(param1: boolean): void {
    if (param1) {
      this.LoadAndOpenShowTop10PromptFrame();
    }
    else {
      this.LoadAndOpenGuildMemberWeekFinishActivity();
    }
  }

  disposeAllFrame(param1: boolean = false): void {
    if (this._WorkFrame) {
      this._WorkFrame.dispose();
      this._WorkFrame = null;
    }
    if (this._AddRankingFrame) {
      this._AddRankingFrame.dispose();
      this._AddRankingFrame = null;
    }
    if (this._FinishActivityFrame) {
      this._FinishActivityFrame.dispose();
      this._FinishActivityFrame = null;
    }
    this._model.AddRanking.splice(0);
    this._model.TopTenMemberData.splice(0);
    this._model.TopTenAddPointBook = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    this._model.PlayerAddPointBook = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    this._model.PlayerAddPointBookBefor = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    SocketManager.Instance.out.sendGuildMemberWeekStarClose();
    if (param1) {
      if (this._Controller) {
        this._Controller.dispose();
      }
    }
  }

}
$class(GuildMemberWeekManager, "guildMemberWeek.manager.GuildMemberWeekManager", {
  fields(this: GuildMemberWeekManager) {
    this._model ??= null;
    this._Controller ??= null;
    this._isShowIcon = false;
    this._AddRankingFrame ??= null;
    this._FinishActivityFrame ??= null;
    this._WorkFrame ??= null;
    this._Top10PromptFrame ??= null;
  },
  describe: "a:MainFrame:guildMemberWeek.view::GuildMemberWeekFrame:readonly;a:Controller:guildMemberWeek.controller::GuildMemberWeekController:readonly;a:FinishActivityFrame:guildMemberWeek.view.ShowRankingFrame::GuildMemberWeekShowRankingFrame:readonly;a:AddRankingFrame:guildMemberWeek.view.addRankingFrame::GuildMemberWeekAddRankingFrame:readonly;a:model:guildMemberWeek.model::GuildMemberWeekModel:readonly;a:getGiftType:int:readonly",
});

class PrivateClass {
  constructor() {
    $init(this);
  }

}
$class(PrivateClass, "guildMemberWeek.manager.PrivateClass");
