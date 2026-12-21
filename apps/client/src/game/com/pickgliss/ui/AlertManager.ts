// Gerado de `com/pickgliss/ui/AlertManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { AlertInfo } from "./vo/AlertInfo";
import { BaseAlerFrame } from "./controls/alert/BaseAlerFrame";
import { ComponentFactory } from "./ComponentFactory";
import { ComponentEvent } from "../events/ComponentEvent";
import { Event } from "@ddt/flash/events/Event";
import { CacheSysManager } from "../manager/CacheSysManager";
import { AlertAction } from "../action/AlertAction";
import { LayerManager } from "./LayerManager";
import { StageReferance } from "../toplevel/StageReferance";
import { StringUtils } from "../utils/StringUtils";
import { ObjectUtils } from "../utils/ObjectUtils";

export class AlertManager {
  declare _layerType: number;
  declare _simpleAlertInfo: AlertInfo;

  static _instance: AlertManager = null;
  static DEFAULT_CONFIRM_LABEL: string = "Ok";
  static readonly SELECTBTN: number = 1;

  constructor() {
    $init(this);
  }

  static get Instance(): AlertManager {
    if (AlertManager._instance == null) {
      AlertManager._instance = new AlertManager();
    }
    return AlertManager._instance;
  }

  alert(param1: string, param2: AlertInfo, param3: number = 0, param4: string = null): BaseAlerFrame {
    param3 |= 0;
    var _loc5_: BaseAlerFrame = ComponentFactory.Instance.creat(param1);
    _loc5_.addEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onAlertSizeChanged"));
    _loc5_.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onAlertRemoved"));
    _loc5_.info = param2;
    if (param4 && CacheSysManager.isLock(param4)) {
      CacheSysManager.getInstance().cache(param4, new AlertAction(_loc5_, this._layerType, param3));
    }
    else {
      LayerManager.Instance.addToLayer(_loc5_, this._layerType, _loc5_.info.frameCenter, param3);
      StageReferance.stage.focus = _loc5_;
    }
    return _loc5_;
  }

  __onAlertRemoved(param1: Event): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onAlertSizeChanged"));
    _loc2_.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onAlertRemoved"));
  }

  __onAlertSizeChanged(param1: ComponentEvent): void {
    var _loc2_: BaseAlerFrame = null;
    _loc2_ = $as(param1.currentTarget, BaseAlerFrame);
    if (_loc2_.info.frameCenter) {
      _loc2_.x = (StageReferance.stageWidth - _loc2_.width) / 2;
      _loc2_.y = (StageReferance.stageHeight - _loc2_.height) / 2;
    }
  }

  setup(param1: number, param2: AlertInfo): void {
    param1 |= 0;
    this._simpleAlertInfo = param2;
    this._layerType = param1;
  }

  /*public function simpleAlert(param1:String, param2:String, param3:String = "", param4:String = "", param5:Boolean = false, param6:Boolean = false, param7:Boolean = false, param8:int = 0, param9:String = null, param10:String = "SimpleAlert", param11:int = 30, param12:Boolean = true, param13:int = 0) : BaseAlerFrame
  {
  return simpleAlert(param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, 0)
  }*/
  simpleAlert(param1: string, param2: string, param3: string = "", param4: string = "", param5: boolean = false, param6: boolean = false, param7: boolean = false, param8: number = 0, param9: string = null, param10: string = "SimpleAlert", param11: number = 30, param12: boolean = true, param13: number = 0, param14: number = 0): BaseAlerFrame {
    param8 |= 0; param11 |= 0; param13 |= 0; param14 |= 0;
    var _loc14_: AlertInfo = null;
    if (StringUtils.isEmpty(param3)) {
      param3 = AlertManager.DEFAULT_CONFIRM_LABEL;
    }
    _loc14_ = new AlertInfo();
    ObjectUtils.copyProperties(_loc14_, this._simpleAlertInfo);
    _loc14_.sound = this._simpleAlertInfo.sound;
    _loc14_.data = param2;
    _loc14_.autoDispose = param5;
    _loc14_.title = param1;
    _loc14_.submitLabel = param3;
    _loc14_.cancelLabel = param4;
    _loc14_.enableHtml = param6;
    _loc14_.mutiline = param7;
    _loc14_.buttonGape = param11;
    _loc14_.autoButtonGape = param12;
    _loc14_.type = param13;
    _loc14_.selectBtnY = param14;
    if (StringUtils.isEmpty(param4)) {
      _loc14_.showCancel = false;
    }
    return this.alert(param10, _loc14_, param8, param9);
  }

}
$class(AlertManager, "com.pickgliss.ui.AlertManager", {
  fields(this: AlertManager) {
    this._layerType ??= 0;
    this._simpleAlertInfo ??= null;
  },
});
