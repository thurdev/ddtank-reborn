// Gerado de `com/pickgliss/ui/controls/list/BaseListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ListDataListener } from "./ListDataListener";
import { ArrayUtils } from "../../../utils/ArrayUtils";
import { ListDataEvent } from "./ListDataEvent";

export class BaseListModel {
  declare listeners: any[];

  constructor() {
    $init(this);
    this.listeners = new Array();
  }

  addListDataListener(param1: ListDataListener): void {
    this.listeners.push(param1);
  }

  removeListDataListener(param1: ListDataListener): void {
    ArrayUtils.removeFromArray(this.listeners, param1);
  }

  fireContentsChanged(param1: any, param2: number, param3: number, param4: any[]): void {
    param2 |= 0; param3 |= 0;
    var _loc7_: ListDataListener = null;
    var _loc5_: ListDataEvent = new ListDataEvent(param1, param2, param3, param4);
    var _loc6_: number = this.listeners.length - 1;
    while (_loc6_ >= 0) {
      _loc7_ = (this.listeners[_loc6_] as ListDataListener);
      _loc7_.contentsChanged(_loc5_);
      _loc6_--;
    }
  }

  fireIntervalAdded(param1: any, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc6_: ListDataListener = null;
    var _loc4_: ListDataEvent = new ListDataEvent(param1, param2, param3, []);
    var _loc5_: number = this.listeners.length - 1;
    while (_loc5_ >= 0) {
      _loc6_ = (this.listeners[_loc5_] as ListDataListener);
      _loc6_.intervalAdded(_loc4_);
      _loc5_--;
    }
  }

  fireIntervalRemoved(param1: any, param2: number, param3: number, param4: any[]): void {
    param2 |= 0; param3 |= 0;
    var _loc7_: ListDataListener = null;
    var _loc5_: ListDataEvent = new ListDataEvent(param1, param2, param3, param4);
    var _loc6_: number = this.listeners.length - 1;
    while (_loc6_ >= 0) {
      _loc7_ = (this.listeners[_loc6_] as ListDataListener);
      _loc7_.intervalRemoved(_loc5_);
      _loc6_--;
    }
  }

}
$class(BaseListModel, "com.pickgliss.ui.controls.list.BaseListModel", {
  fields(this: BaseListModel) {
    this.listeners ??= null;
  },
});
