// Gerado de `com/pickgliss/ui/controls/BoundedRangeModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { InteractiveEvent } from "../../events/InteractiveEvent";

export class BoundedRangeModel extends EventDispatcher {
  declare value: number;
  declare extent: number;
  declare min: number;
  declare max: number;
  declare isAdjusting: boolean;

  constructor(param1: number = 0, param2: number = 0, param3: number = 0, param4: number = 100) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    super();
    $init(this);
    this.isAdjusting = false;
    if (param4 >= param3 && param1 >= param3 && param1 + param2 >= param1 && param1 + param2 <= param4) {
      this.value = param1;
      this.extent = param2;
      this.min = param3;
      this.max = param4;
      return;
    }
    throw new RangeError("invalid range properties");
  }

  getValue(): number {
    return this.value;
  }

  getExtent(): number {
    return this.extent;
  }

  getMinimum(): number {
    return this.min;
  }

  getMaximum(): number {
    return this.max;
  }

  setValue(param1: number): void {
    param1 |= 0;
    param1 = int(Math.min(param1, this.max - this.extent));
    var _loc2_: number = int(Math.max(param1, this.min));
    this.setRangeProperties(_loc2_, this.extent, this.min, this.max, this.isAdjusting);
  }

  setExtent(param1: number): void {
    param1 |= 0;
    var _loc2_: number = int(Math.max(0, param1));
    if (this.value + _loc2_ > this.max) {
      _loc2_ = this.max - this.value;
    }
    this.setRangeProperties(this.value, _loc2_, this.min, this.max, this.isAdjusting);
  }

  setMinimum(param1: number): void {
    param1 |= 0;
    var _loc2_: number = int(Math.max(param1, this.max));
    var _loc3_: number = int(Math.max(param1, this.value));
    var _loc4_: number = int(Math.min(_loc2_ - _loc3_, this.extent));
    this.setRangeProperties(_loc3_, _loc4_, param1, _loc2_, this.isAdjusting);
  }

  setMaximum(param1: number): void {
    param1 |= 0;
    var _loc2_: number = int(Math.min(param1, this.min));
    var _loc3_: number = int(Math.min(param1 - _loc2_, this.extent));
    var _loc4_: number = int(Math.min(param1 - _loc3_, this.value));
    this.setRangeProperties(_loc4_, _loc3_, _loc2_, param1, this.isAdjusting);
  }

  setValueIsAdjusting(param1: boolean): void {
    this.setRangeProperties(this.value, this.extent, this.min, this.max, param1);
  }

  getValueIsAdjusting(): boolean {
    return this.isAdjusting;
  }

  setRangeProperties(param1: number, param2: number, param3: number, param4: number, param5: boolean): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    if (param3 > param4) {
      param3 = param4;
    }
    if (param1 > param4) {
      param4 = param1;
    }
    if (param1 < param3) {
      param3 = param1;
    }
    if (param2 + param1 > param4) {
      param2 = param4 - param1;
    }
    if (param2 < 0) {
      param2 = 0;
    }
    var _loc6_: boolean = param1 != this.value || param2 != this.extent || param3 != this.min || param4 != this.max || param5 != this.isAdjusting;
    if (_loc6_) {
      this.value = param1;
      this.extent = param2;
      this.min = param3;
      this.max = param4;
      this.isAdjusting = param5;
      this.fireStateChanged();
    }
  }

  addStateListener(param1: Function, param2: number = 0, param3: boolean = false): void {
    param2 |= 0;
    this.addEventListener(InteractiveEvent.STATE_CHANGED, param1, false, param2);
  }

  removeStateListener(param1: Function): void {
    this.removeEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  fireStateChanged(): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  toString(): string {
    var _loc1_: string = "value=" + this.getValue() + ", " + "extent=" + this.getExtent() + ", " + "min=" + this.getMinimum() + ", " + "max=" + this.getMaximum() + ", " + "adj=" + this.getValueIsAdjusting();
    return "BoundedRangeModel" + "[" + _loc1_ + "]";
  }

}
$class(BoundedRangeModel, "com.pickgliss.ui.controls.BoundedRangeModel", {
  fields(this: BoundedRangeModel) {
    this.value ??= 0;
    this.extent ??= 0;
    this.min ??= 0;
    this.max ??= 0;
    this.isAdjusting ??= false;
  },
});
