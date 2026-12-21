// Gerado de `effortView/EffortController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { EffortManager } from "../ddt/manager/EffortManager";
import { Event } from "@ddt/flash/events/Event";

export class EffortController extends EventDispatcher {
  declare _currentRightViewType: number;
  declare _currentViewType: number;
  declare _isSelf: boolean;

  constructor() {
    super();
    $init(this);
    this._currentRightViewType = 0;
    this._currentViewType = 0;
    this._isSelf = true;
  }

  set isSelf(param1: boolean) {
    this._isSelf = param1;
  }

  set currentRightViewType(param1: number) {
    param1 |= 0;
    this._currentRightViewType = param1;
    if (this._isSelf) {
      this.updateRightView(this._currentRightViewType);
    }
    else {
      this.updateTempRightView(this._currentRightViewType);
    }
  }

  get currentRightViewType(): number {
    return this._currentRightViewType;
  }

  set currentViewType(param1: number) {
    param1 |= 0;
    this._currentViewType = param1;
    if (this._isSelf) {
      this.updateView(this._currentViewType);
    }
    else {
      this.updateTempView(this._currentViewType);
    }
  }

  get currentViewType(): number {
    return this._currentViewType;
  }

  updateRightView(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case 0:
        break;
      case 1:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getRoleEffort();
        break;
      case 2:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTaskEffort();
        break;
      case 3:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getDuplicateEffort();
        break;
      case 4:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getCombatEffort();
        break;
      case 5:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getIntegrationEffort();
        break;
      case 6:
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateView(param1: number): void {
    param1 |= 0;
    EffortManager.Instance.setEffortType(param1);
  }

  updateTempRightView(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case 0:
        break;
      case 1:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTempRoleEffort();
        break;
      case 2:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTempTaskEffort();
        break;
      case 3:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTempDuplicateEffort();
        break;
      case 4:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTempCombatEffort();
        break;
      case 5:
        EffortManager.Instance.currentEffortList = EffortManager.Instance.getTempIntegrationEffort();
        break;
      case 6:
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateTempView(param1: number): void {
    param1 |= 0;
    EffortManager.Instance.setTempEffortType(param1);
  }

}
$class(EffortController, "effortView.EffortController", {
  fields(this: EffortController) {
    this._currentRightViewType ??= 0;
    this._currentViewType ??= 0;
    this._isSelf ??= false;
  },
  describe: "a:isSelf:Boolean:writeonly;a:currentRightViewType:int:readwrite;a:currentViewType:int:readwrite",
});
