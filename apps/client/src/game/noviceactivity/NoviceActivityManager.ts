// Gerado de `noviceactivity/NoviceActivityManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FirstRechargeManager } from "../firstRecharge/FirstRechargeManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PackageIn } from "../road7th/comm/PackageIn";
import { NoviceActivityInfo } from "./NoviceActivityInfo";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { TimeManager } from "../ddt/manager/TimeManager";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { NoviceActivityFrame } from "./NoviceActivityFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { NoviceActivityAnalyzer } from "./NoviceActivityAnalyzer";

export class NoviceActivityManager extends EventDispatcher {
  declare isOpen: boolean;
  declare _func: Function;
  declare _funcParams: any[];
  declare list: any[];
  declare recordList: any[];
  declare _icon: MovieClip;
  declare _frame: NoviceActivityFrame;
  declare _currentRightType: number;
  declare startDate: Date;
  declare endDate: Date;

  static readonly UPDATE_MESSAGE: string = "update_message";
  static _instance: NoviceActivityManager = null;
  static _instanceClass: NoviceActivityManagerInstanceClass = null;
  static loadComplete: boolean = false;
  static useFirst: boolean = true;

  constructor(param1: NoviceActivityManagerInstanceClass, param2: IEventDispatcher = null) {
    super(param2);
    $init(this);
    this.initEvent();
  }

  static get instance(): NoviceActivityManager {
    if (NoviceActivityManager._instance == null) {
      NoviceActivityManager._instanceClass = new NoviceActivityManagerInstanceClass();
      NoviceActivityManager._instance = new NoviceActivityManager(NoviceActivityManager._instanceClass);
    }
    return NoviceActivityManager._instance;
  }

  get currentRightType(): number {
    return this._currentRightType;
  }

  set currentRightType(param1: number) {
    param1 |= 0;
    this._currentRightType = param1;
  }

  setList(param1: NoviceActivityAnalyzer): void {
    this.list = param1.activityInfos;
    FirstRechargeManager.instance.setAwardList(param1.firstrechargeawards);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NOVICEACTIVITY_MESSAGE, $m(this, "__updateNovice"));
  }

  __updateNovice(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: number = 0;
    var _loc4_: NoviceActivityInfo = null;
    var _loc5_: number = 0;
    if (this.recordList == null) {
      this.recordList = [];
      _loc3_ = 0;
      while (_loc3_ < 10) {
        _loc4_ = new NoviceActivityInfo();
        this.recordList.push(_loc4_);
        _loc3_++;
      }
    }
    _loc2_ = $as(param1.pkg, PackageIn);
    switch (_loc2_.readInt()) {
      case 0:
        try {
          _loc5_ = _loc2_.readInt();
          this.recordList[_loc5_ - 1].conditions = _loc2_.readInt();
          this.recordList[_loc5_ - 1].awardGot = _loc2_.readInt();
          this.startDate = _loc2_.readDate();
          this.endDate = _loc2_.readDate();
          this.endDate.date -= 1;
          this.changeRightView(this._currentRightType);
        } catch (e: any) {
          SocketManager.Instance.out.sendErrorMsg("err:" + e);
        }
        break;
      case 1:
        this.isOpen = _loc2_.readBoolean();
        this.removeIcon();
    }
  }

  addIcon(): void {
    this.loadNoviceActivityModule($m(this, "showNoviceActivityIcon"));
  }

  addIconNoviceActivity(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LIMITACTIVITY, true);
  }

  removeIcon(): void {
    if (this._icon) {
      if (this._icon.parent) {
        this._icon.parent.removeChild(this._icon);
        this._icon = null;
      }
    }
  }

  show(): void {
    if (NoviceActivityManager.loadComplete) {
      this.showNoviceActivityFrame();
    }
    else if (NoviceActivityManager.useFirst) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.NOVICEACTIVITY);
    }
  }

  __complainShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NOVICEACTIVITY) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleSmallLoading.Instance.hide();
      NoviceActivityManager.loadComplete = true;
      NoviceActivityManager.useFirst = false;
      this.show();
    }
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NOVICEACTIVITY) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  checkTime(): boolean {
    var _loc1_: Date = null;
    var _loc2_: Date = null;
    if (this.startDate && this.endDate) {
      _loc1_ = TimeManager.Instance.Now();
      _loc2_ = this.endDate;
      if (_loc1_.getTime() >= this.startDate.getTime() && _loc1_.getTime() < _loc2_.getTime() + 24 * 60 * 60 * 1000) {
        return true;
      }
    }
    return false;
  }

  canGetAward(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return (param1 >> param2 & 1) == 0;
  }

  changeRightView(param1: number): void {
    param1 |= 0;
    var _loc2_: NoviceActivityInfo = null;
    var _loc3_: NoviceActivityInfo = null;
    if (this._frame) {
      this._currentRightType = param1;
      _loc2_ = this.recordList[param1 - 1];
      _loc3_ = this.list[param1 - 1];
      this._frame.setRightView(_loc2_, _loc3_);
    }
  }

  showNoviceActivityIcon(): void {
    this._icon = ClassUtils.CreatInstance("asset.novice.hall.icon");
    LayerManager.Instance.addToLayer(this._icon, LayerManager.GAME_DYNAMIC_LAYER);
    PositionUtils.setPos(this._icon, "noviceactivity.hall.icon.pos");
    this._icon.buttonMode = true;
  }

  showNoviceActivityFrame(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("novicecitivity.NoviceActivity.mainframe");
    this._frame.show();
  }

  loadNoviceActivityModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.NOVICEACTIVITY);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NOVICEACTIVITY) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NOVICEACTIVITY) {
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
$class(NoviceActivityManager, "noviceactivity.NoviceActivityManager", {
  fields(this: NoviceActivityManager) {
    this.isOpen ??= false;
    this._func ??= null;
    this._funcParams ??= null;
    this.list ??= null;
    this.recordList ??= null;
    this._icon ??= null;
    this._frame ??= null;
    this._currentRightType = 1;
    this.startDate ??= null;
    this.endDate ??= null;
  },
  describe: "v:isOpen:Boolean;v:list:Array;v:recordList:Array;v:startDate:Date;v:endDate:Date;a:currentRightType:int:readwrite",
});

class NoviceActivityManagerInstanceClass {
  constructor() {
    $init(this);
  }

}
$class(NoviceActivityManagerInstanceClass, "noviceactivity.NoviceActivityManagerInstanceClass");
