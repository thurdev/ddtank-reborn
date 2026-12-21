// Gerado de `com/pickgliss/ui/controls/NumberSelecter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { TextInput } from "./TextInput";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { BaseButton } from "./BaseButton";
import { StageReferance } from "../../toplevel/StageReferance";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TextField } from "@ddt/flash/text/TextField";

export class NumberSelecter extends Component {
  declare _back: DisplayObject;
  declare _backStyle: string;
  declare _upDisplay: DisplayObject;
  declare _upStyle: string;
  declare _downDisplay: DisplayObject;
  declare _downStyle: string;
  declare _targetField: TextField;
  declare _targetFieldStyle: string;
  declare _currentValue: number;
  declare _increment: number;
  declare _valueLimit: Point;

  static readonly P_back: string = "P_back";
  static readonly P_upStyle: string = "P_upStyle";
  static readonly P_downStyle: string = "P_downStyle";
  static readonly P_targetFieldStyle: string = "P_targetFieldStyle";

  constructor() {
    super();
  }

  set valueLimit(param1: string) {
    var _loc2_: any[] = param1.split(",");
    this._valueLimit = new Point(_loc2_[0], _loc2_[1]);
    this.currentValue = this._valueLimit.x;
  }

  get currentValue(): number {
    return this._currentValue;
  }

  get increment(): number {
    return this._increment;
  }

  set increment(param1: number) {
    param1 = +param1;
    this._increment = param1;
  }

  get targetFieldStyle(): string {
    return this._targetFieldStyle;
  }

  set targetFieldStyle(param1: string) {
    if (param1 == this._upStyle) {
      return;
    }
    this._targetFieldStyle = param1;
    this.targetField = ComponentFactory.Instance.creat(this._targetFieldStyle);
  }

  set targetField(param1: TextField) {
    if (this._targetField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._targetField);
    this._targetField = param1;
    this.onPropertiesChanged(NumberSelecter.P_targetFieldStyle);
  }

  get upStyle(): string {
    return this._upStyle;
  }

  set upStyle(param1: string) {
    if (param1 == this._upStyle) {
      return;
    }
    this._upStyle = param1;
    this.upDisplay = ComponentFactory.Instance.creat(this._upStyle);
  }

  set upDisplay(param1: DisplayObject) {
    if (this._upDisplay == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._upDisplay);
    this._upDisplay = param1;
    this.onPropertiesChanged(NumberSelecter.P_upStyle);
  }

  get downStyle(): string {
    return this._downStyle;
  }

  set downStyle(param1: string) {
    if (param1 == this._downStyle) {
      return;
    }
    this._downStyle = param1;
    this.downDisplay = ComponentFactory.Instance.creat(this._downStyle);
  }

  set downDisplay(param1: DisplayObject) {
    if (this._downDisplay == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._downDisplay);
    this._downDisplay = param1;
    this.onPropertiesChanged(NumberSelecter.P_downStyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._back) {
      this.addChild(this._back);
    }
    if (this._targetField && !($is(this._targetField.parent, TextInput))) {
      this.addChild(this._targetField);
    }
    if (this._upDisplay) {
      this.addChild(this._upDisplay);
    }
    if (this._downDisplay) {
      this.addChild(this._downDisplay);
    }
    this.setReduceBtnState();
  }

  __fieldChange(param1: Event): void {
    if (!this._targetField) {
      return;
    }
    switch (param1.currentTarget) {
      case this._upDisplay:
        this.currentValue -= this._increment;
        break;
      case this._downDisplay:
        this.currentValue += this._increment;
    }
    this.setText(this._currentValue);
    this.validate();
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(NumberSelecter.P_upStyle) || this._changedPropeties.get(NumberSelecter.P_downStyle)) {
      if (this._upDisplay) {
        this._width = Math.max(this._upDisplay.x + this._upDisplay.width, this._width);
        this._height = Math.max(this._upDisplay.y + this._upDisplay.height, this._height);
        this._upDisplay.addEventListener(MouseEvent.CLICK, $m(this, "__fieldChange"));
      }
      if (this._downDisplay) {
        this._width = Math.max(this._downDisplay.x + this._downDisplay.width, this._width);
        this._height = Math.max(this._downDisplay.y + this._downDisplay.height, this._height);
        this._downDisplay.addEventListener(MouseEvent.CLICK, $m(this, "__fieldChange"));
      }
    }
    if (this._changedPropeties.get(NumberSelecter.P_targetFieldStyle)) {
      this._targetField.restrict = "0-9";
      this.setText(this._valueLimit.x);
      this._targetField.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "validate"));
      this._targetField.addEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "__onMouseWheel"));
      this._targetField.addEventListener(Event.CHANGE, $m(this, "__targetFieldChange"));
    }
    super.onProppertiesUpdate();
  }

  setReduceBtnState(): void {
    if (this._upDisplay) {
      if (this.currentValue <= this._valueLimit.x) {
        ($as(this._upDisplay, BaseButton)).enable = false;
        this._upDisplay.filters = ComponentFactory.Instance.creatFilters("grayFilter");
      }
      else {
        ($as(this._upDisplay, BaseButton)).enable = true;
        this._upDisplay.filters = null;
      }
    }
    if (this._downDisplay) {
      if (this.currentValue >= this._valueLimit.y) {
        ($as(this._downDisplay, BaseButton)).enable = false;
        this._downDisplay.filters = ComponentFactory.Instance.creatFilters("grayFilter");
      }
      else {
        ($as(this._downDisplay, BaseButton)).enable = true;
        this._downDisplay.filters = null;
      }
    }
  }

  __targetFieldChange(param1: Event): void {
    if (this._targetField.text.length <= 0) {
      this.currentValue = this._valueLimit.x;
      this.setText(this._currentValue);
    }
    this.validate();
  }

  __onMouseWheel(param1: MouseEvent): void {
    if (param1.delta < 0) {
      this.currentValue += this._increment;
    }
    else {
      this.currentValue -= this._increment;
    }
    this.setText(this._currentValue);
    this.validate();
  }

  set back(param1: DisplayObject) {
    if (this._back == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._back);
    this._back = param1;
    this.onPropertiesChanged(NumberSelecter.P_back);
  }

  set backStyle(param1: string) {
    if (this._backStyle == param1) {
      return;
    }
    this._backStyle = param1;
    this.back = ComponentFactory.Instance.creat(this._backStyle);
  }

  validate(param1: FocusEvent = null): void {
    if (this._targetField.text !== "") {
      this.currentValue = Number(this._targetField.text);
    }
    if (this._currentValue > this._valueLimit.y) {
      this.currentValue = this._valueLimit.y;
    }
    if (this._currentValue < this._valueLimit.x) {
      this.currentValue = this._valueLimit.x;
    }
    this.setText(this._currentValue);
    if (!param1) {
      StageReferance.stage.focus = this._targetField;
    }
    this.setReduceBtnState();
  }

  set currentValue(param1: number) {
    param1 = +param1;
    if (this._currentValue == param1) {
      return;
    }
    this._currentValue = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  setText(param1: number): void {
    param1 |= 0;
    this._targetField.text = String(param1);
    this._targetField.setSelection(this._targetField.length, this._targetField.length);
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._targetField);
    this._targetField = null;
    ObjectUtils.disposeObject(this._upDisplay);
    this._upDisplay = null;
    ObjectUtils.disposeObject(this._downDisplay);
    this._downDisplay = null;
  }

}
$class(NumberSelecter, "com.pickgliss.ui.controls.NumberSelecter", {
  fields(this: NumberSelecter) {
    this._back ??= null;
    this._backStyle ??= null;
    this._upDisplay ??= null;
    this._upStyle ??= null;
    this._downDisplay ??= null;
    this._downStyle ??= null;
    this._targetField ??= null;
    this._targetFieldStyle ??= null;
    this._currentValue ??= NaN;
    this._increment = 1;
    this._valueLimit ??= null;
  },
  describe: "a:valueLimit:String:writeonly;a:currentValue:Number:readwrite;a:increment:Number:readwrite;a:targetFieldStyle:String:readwrite;a:targetField:flash.text::TextField:writeonly;a:upStyle:String:readwrite;a:upDisplay:flash.display::DisplayObject:writeonly;a:downStyle:String:readwrite;a:downDisplay:flash.display::DisplayObject:writeonly;a:back:flash.display::DisplayObject:writeonly;a:backStyle:String:writeonly",
});
