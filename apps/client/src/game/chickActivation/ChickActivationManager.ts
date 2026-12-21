// Gerado de `chickActivation/ChickActivationManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ChickActivationModel } from "./model/ChickActivationModel";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ChickActivationType } from "./ChickActivationType";
import { ChickActivationEvent } from "./event/ChickActivationEvent";
import { ServerConfigManager } from "../ddt/manager/ServerConfigManager";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { ChickActivationViewFrame } from "./view/ChickActivationViewFrame";

export class ChickActivationManager extends EventDispatcher {
  declare _model: ChickActivationModel;

  static _instance: ChickActivationManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): ChickActivationManager {
    if (ChickActivationManager._instance == null) {
      ChickActivationManager._instance = new ChickActivationManager();
    }
    return ChickActivationManager._instance;
  }

  get model(): ChickActivationModel {
    return this._model;
  }

  setup(): void {
    this._model = new ChickActivationModel();
    this.initData();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CHICKACTIVATION_SYSTEM, $m(this, "__chickActivationHandler"));
  }

  initData(): void {
    var _loc1_: Dictionary = new Dictionary();
    _loc1_.set("0,0,1", 1);
    _loc1_.set("0,0,2", 1);
    _loc1_.set("0,0,3", 1);
    _loc1_.set("0,0,4", 1);
    _loc1_.set("0,0,5", 1);
    _loc1_.set("0,0,6", 1);
    _loc1_.set("0,0,0", 1);
    _loc1_.set("0,2,5", 2);
    _loc1_.set("0,2,6", 2);
    _loc1_.set("0,2,0", 2);
    _loc1_.set("0,1", 3);
    _loc1_.set("0,3", 12);
    _loc1_.set("1,0,1", 101);
    _loc1_.set("1,0,2", 101);
    _loc1_.set("1,0,3", 101);
    _loc1_.set("1,0,4", 101);
    _loc1_.set("1,0,5", 101);
    _loc1_.set("1,0,6", 101);
    _loc1_.set("1,0,0", 101);
    _loc1_.set("1,2,5", 102);
    _loc1_.set("1,2,6", 102);
    _loc1_.set("1,2,0", 102);
    _loc1_.set("1,1", 103);
    this._model.qualityDic = _loc1_;
  }

  __chickActivationHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    if (_loc3_ == ChickActivationType.CHICKACTIVATION_LOGIN) {
      this.loginDataUpdate(_loc2_);
    }
    else if (_loc3_ == ChickActivationType.CHICKACTIVATION_UPDATE) {
      this.dataUpdate(_loc2_);
    }
  }

  loginDataUpdate(param1: PackageIn): void {
    this.model.isKeyOpened = param1.readInt();
    this.model.keyIndex = param1.readInt();
    this.model.keyOpenedTime = param1.readDate();
    this.model.keyOpenedType = param1.readInt();
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < 12) {
      _loc2_.push(param1.readInt());
      _loc3_++;
    }
    this.model.gainArr = _loc2_;
    this.model.dataChange(ChickActivationEvent.UPDATE_DATA);
  }

  dataUpdate(param1: PackageIn): void {
    var _loc5_: number = 0;
    this.model.isKeyOpened = param1.readInt();
    this.model.keyIndex = param1.readInt();
    this.model.keyOpenedTime = param1.readDate();
    this.model.keyOpenedType = param1.readInt();
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < 12) {
      _loc2_.push(param1.readInt());
      _loc3_++;
    }
    var _loc4_: number = -1;
    if (this.model.gainArr.length == 12) {
      _loc5_ = 0;
      while (_loc5_ < this.model.gainArr.length - 1) {
        if (this.model.gainArr[_loc5_] != _loc2_[_loc5_] && _loc2_[_loc5_] > 0) {
          _loc4_ = _loc5_;
          break;
        }
        _loc5_++;
      }
      if (_loc4_ != -1) {
        this.model.dataChange(ChickActivationEvent.GET_REWARD, _loc4_);
      }
    }
    this.model.gainArr = _loc2_;
    this.model.dataChange(ChickActivationEvent.UPDATE_DATA);
  }

  templateDataSetup(param1: any[]): void {
    this.model.itemInfoList = param1;
  }

  checkShowIcon(): void {
    this.model.isOpen = ServerConfigManager.instance.chickActivationIsOpen;
    HallIconManager.instance.updateSwitchHandler(HallIconType.CHICKACTIVATION, this.model.isOpen);
  }

  showFrame(): void {
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CHICKACTIVATION);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CHICKACTIVATION) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    var _loc2_: ChickActivationViewFrame = null;
    if (param1.module == UIModuleTypes.CHICKACTIVATION) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("ChickActivationViewFrame");
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      SocketManager.Instance.out.sendChickActivationQuery();
    }
  }

}
$class(ChickActivationManager, "chickActivation.ChickActivationManager", {
  fields(this: ChickActivationManager) {
    this._model ??= null;
  },
  describe: "a:model:chickActivation.model::ChickActivationModel:readonly",
});
