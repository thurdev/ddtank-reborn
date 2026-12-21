// Gerado de `lightRoad/manager/LightRoadManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { LightRoadModel } from "../model/LightRoadModel";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { LightRoadPackageType } from "../data/LightRoadPackageType";
import { HallIconManager } from "../../hallIcon/HallIconManager";
import { HallIconType } from "../../hallIcon/HallIconType";
import { LightGiftInfo } from "../info/LightGiftInfo";
import { LightRoadDataAnalyzer } from "../dataAnalyzer/LightRoadDataAnalyzer";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { LoaderLightRoadUIModule } from "../loader/LoaderLightRoadUIModule";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { MainFrame } from "../view/MainFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { LightRoadHelpFrame } from "../view/LightRoadHelpFrame";

export class LightRoadManager extends EventDispatcher {
  declare _model: LightRoadModel;
  declare _MainFrame: MainFrame;
  declare _ShowMainFrame: boolean;

  static _instance: LightRoadManager = null;

  constructor(param1: PrivateClass) {
    super();
    $init(this);
    if (param1 == null) {
      throw new Error("错误：LightRoadManager类属于单例，请使用本类的istance获取实例");
    }
  }

  static get instance(): LightRoadManager {
    if (LightRoadManager._instance == null) {
      LightRoadManager._instance = new LightRoadManager(new PrivateClass());
    }
    return LightRoadManager._instance;
  }

  get ShowMainFrame(): boolean {
    return this._ShowMainFrame;
  }

  set ShowMainFrame(param1: boolean) {
    this._ShowMainFrame = param1;
  }

  get model(): LightRoadModel {
    return this._model;
  }

  setup(): void {
    if (this._model == null) {
      this._model = new LightRoadModel();
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, $m(this, "pkgHandler"));
  }

  openOrclose(param1: PackageIn): void {
    if (param1 != null) {
      this._model.isOpen = param1.readBoolean();
    }
    if (this._model.isOpen) {
      this.showEnterIcon();
    }
    else {
      this.hideEnterIcon();
      this.dispose();
    }
  }

  upActivationDate(param1: PackageIn): void {
    if (param1 != null) {
      this.model.thingsIntType = param1.readInt();
      this.model.ActivityStartTime = param1.readUTF();
      this.model.ActivityEndTime = param1.readUTF();
      this.upDataThingsType();
      this.upDataPointType();
      this.dispatchEvent(new CrazyTankSocketEvent(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, null, LightRoadPackageType.UPMAINFRAMEDATA));
    }
  }

  upThingsDate(param1: PackageIn): void {
    if (param1 != null) {
      this.model.thingsIntType = param1.readInt();
      this.upDataThingsType();
      this.upDataPointType();
      this.dispatchEvent(new CrazyTankSocketEvent(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, null, LightRoadPackageType.UPMAINFRAMEDATA));
    }
  }

  returnPointType(param1: number): boolean {
    param1 |= 0;
    return (this.model.thingsIntType >> param1 & 1) == 0;
  }

  hideEnterIcon(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LIGHTROAD, false);
  }

  showEnterIcon(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LIGHTROAD, true);
  }

  templateDataSetup(param1: DataAnalyzer): void {
    var _loc2_: number = 0;
    var _loc3_: string = null;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: LightGiftInfo = null;
    if ($is(param1, LightRoadDataAnalyzer)) {
      this.model.initThingsArray();
      _loc2_ = this.model.thingsXYArray.length;
      _loc3_ = "";
      _loc4_ = (param1 as LightRoadDataAnalyzer).dataList;
      _loc5_ = 0;
      _loc6_ = _loc4_.length;
      _loc7_ = 0;
      _loc8_ = 0;
      _loc5_ = 0;
      while (_loc5_ < _loc6_) {
        _loc9_ = $as(_loc4_[_loc5_], LightGiftInfo);
        _loc9_.Space = _loc5_ + 1;
        this.model.thingsArray.push(_loc9_);
        _loc5_++;
      }
      this.upDataThingsType();
      this.upDataPointType();
    }
  }

  upDataThingsType(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    _loc2_ = this.model.thingsType.length;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      if (this.returnPointType(_loc1_)) {
        this.model.thingsType[_loc1_] = 0;
      }
      else {
        this.model.thingsType[_loc1_] = 1;
      }
      _loc1_++;
    }
    _loc2_ = this.model.thingsType.length;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      this.model.thingsArray[_loc1_].GetType = int(this.model.thingsType[_loc1_]);
      _loc1_++;
    }
  }

  upDataPointType(): void {
    var _loc1_: number = 0;
    var _loc2_: number = this.model.pointGroup.length;
    var _loc3_: number = 0;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      _loc3_ = int(this.model.pointGroup[_loc1_][0] - 1);
      this.model.thingsArray[_loc3_].Type = 1;
      _loc1_++;
    }
  }

  pkgHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = param1._cmd;
    switch (_loc3_) {
      case LightRoadPackageType.ACTIVATIONTYPE:
        this.openOrclose(_loc2_);
        break;
      case LightRoadPackageType.INACVATION:
        this.upActivationDate(_loc2_);
        break;
      case LightRoadPackageType.UPTHINGSMESSAGE:
        this.upThingsDate(_loc2_);
    }
  }

  onClicklightRoadIcon(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Grade < ServerConfigManager.instance.lightRoadLevel) {
      ServerConfigManager.instance.AuctionRate;
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("lightRoad.MainFrame.PlayerGradeText", ServerConfigManager.instance.lightRoadLevel));
      return;
    }
    if (StateManager.currentStateType == StateType.MAIN) {
      LoaderLightRoadUIModule.Instance.loadUIModule($m(this, "doOpenLightRoadFrame"));
    }
  }

  dealWhithLightRoadEvent(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = param1._cmd;
    switch (_loc3_) {
      case LightRoadPackageType.CLOSEMAINFRAME:
        this.closeMainFrame();
        break;
      case LightRoadPackageType.OPENHELPRAME:
        this.openHelpHandler();
    }
  }

  doOpenLightRoadFrame(): void {
    if (StateManager.currentStateType != StateType.MAIN) {
      StateManager.setState(StateType.LIGHTROAD_WINDOW);
    }
    else {
      this._ShowMainFrame = true;
      this.createMainFrame();
    }
  }

  createMainFrame(): void {
    if (!this._ShowMainFrame) {
      return;
    }
    SocketManager.Instance.out.sendLightRoadStarEnter();
    this._ShowMainFrame = false;
    this.closeMainFrame();
    this._MainFrame = ComponentFactory.Instance.creatComponentByStylename("lightRoad.MainFrame");
    LayerManager.Instance.addToLayer(this._MainFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._MainFrame.addEventListener(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, $m(this, "dealWhithLightRoadEvent"));
  }

  closeMainFrame(): void {
    if (this._MainFrame) {
      this._MainFrame.addEventListener(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, $m(this, "dealWhithLightRoadEvent"));
      this._MainFrame.dispose();
      this._MainFrame = null;
    }
  }

  DrawThings(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.lightRoadPointWork(param1);
  }

  openHelpHandler(): void {
    SoundManager.instance.play("008");
    var _loc1_: DisplayObject = ComponentFactory.Instance.creat("lightRoad.HelpPrompt");
    var _loc2_: LightRoadHelpFrame = ComponentFactory.Instance.creat("LightRoad.HelpFrame");
    _loc2_.setView(_loc1_);
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    if (this._MainFrame) {
      this.closeMainFrame();
    }
  }

}
$class(LightRoadManager, "lightRoad.manager.LightRoadManager", {
  fields(this: LightRoadManager) {
    this._model ??= null;
    this._MainFrame ??= null;
    this._ShowMainFrame = false;
  },
  describe: "a:ShowMainFrame:Boolean:readwrite;a:model:lightRoad.model::LightRoadModel:readonly",
});

class PrivateClass {
  constructor() {
    $init(this);
  }

}
$class(PrivateClass, "lightRoad.manager.PrivateClass");
