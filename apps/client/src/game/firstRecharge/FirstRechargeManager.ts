// Gerado de `firstRecharge/FirstRechargeManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PackageIn } from "../road7th/comm/PackageIn";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FirstRechargeFrame } from "./FirstRechargeFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class FirstRechargeManager extends EventDispatcher {
  declare FIRSTRECHARGE_TYPE: number;
  declare _func: Function;
  declare _funcParams: any[];
  declare _icon: MovieClip;
  declare _frame: FirstRechargeFrame;
  declare awardList: any[];
  declare isRecharged: boolean;
  declare isGetAward: boolean;

  static readonly update_event: string = "update_event";
  static _instance: FirstRechargeManager = null;
  static _instanceClass: firstRechargeInstanceClass = null;

  constructor(param1: firstRechargeInstanceClass, param2: IEventDispatcher = null) {
    super(param2);
    $init(this);
    this.initEvent();
  }

  static get instance(): FirstRechargeManager {
    if (FirstRechargeManager._instance == null) {
      FirstRechargeManager._instanceClass = new firstRechargeInstanceClass();
      FirstRechargeManager._instance = new FirstRechargeManager(FirstRechargeManager._instanceClass);
    }
    return FirstRechargeManager._instance;
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FIRSTRECHARGE_MESSAGE, $m(this, "__updateFirstrecharge"));
  }

  __updateFirstrecharge(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    this.isRecharged = _loc2_.readBoolean();
    this.isGetAward = _loc2_.readBoolean();
    this.dispatchEvent(new Event(FirstRechargeManager.update_event));
  }

  setAwardList(param1: any[]): void {
    this.awardList = param1;
  }

  addIcon(): void {
    if (this.isGetAward == false) {
      this.loadFirstRechargeModule($m(this, "doShowLeagueShopFrame"));
    }
  }

  removeIcon(): void {
    if (this._icon && this._icon.parent) {
      this._icon.parent.removeChild(this._icon);
      this._icon.removeEventListener(MouseEvent.CLICK, $m(this, "__showFirstRechargeFrame"));
      this._icon = null;
    }
  }

  doShowLeagueShopFrame(): void {
    this._icon = ClassUtils.CreatInstance("asset.firstrecharge.hall.icon");
    LayerManager.Instance.addToLayer(this._icon, LayerManager.GAME_DYNAMIC_LAYER);
    PositionUtils.setPos(this._icon, "firstrecharge.hall.icon.pos");
    this._icon.buttonMode = true;
    this._icon.addEventListener(MouseEvent.CLICK, $m(this, "__showFirstRechargeFrame"));
  }

  __showFirstRechargeFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._frame = ComponentFactory.Instance.creatComponentByStylename("firstRecharge.FirstRechargeMainFrame");
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  loadFirstRechargeModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.FIRSTRECHARGE);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FIRSTRECHARGE) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FIRSTRECHARGE) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      if (null != this._func) {
        this._func.apply(null, this._funcParams);
      }
      this._func = null;
      this._funcParams = null;
    }
  }

}
$class(FirstRechargeManager, "firstRecharge.FirstRechargeManager", {
  fields(this: FirstRechargeManager) {
    this.FIRSTRECHARGE_TYPE = 1;
    this._func ??= null;
    this._funcParams ??= null;
    this._icon ??= null;
    this._frame ??= null;
    this.awardList ??= null;
    this.isRecharged = false;
    this.isGetAward = false;
  },
  describe: "c:FIRSTRECHARGE_TYPE:int;v:awardList:Array;v:isRecharged:Boolean;v:isGetAward:Boolean",
});

class firstRechargeInstanceClass {
  constructor() {
    $init(this);
  }

}
$class(firstRechargeInstanceClass, "firstRecharge.firstRechargeInstanceClass");
