// Gerado de `com/pickgliss/ui/controls/SelectedCheckButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, int } from "@ddt/flash/as3";
import { SelectedButton } from "./SelectedButton";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { TextField } from "@ddt/flash/text/TextField";
import { Component } from "../core/Component";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SelectedCheckButton extends SelectedButton {
  declare _field: DisplayObject;
  declare _fieldX: number;
  declare _fieldY: number;
  declare _text: string;
  declare _textStyle: string;

  static readonly P_fieldX: string = "fieldX";
  static readonly P_fieldY: string = "fieldY";
  static readonly P_text: string = "text";
  static readonly P_textField: string = "textField";

  constructor() {
    super();
  }

  dispose(): void {
    if (this._field) {
      ObjectUtils.disposeObject(this._field);
    }
    this._field = null;
    this.graphics.clear();
    super.dispose();
  }

  set fieldX(param1: number) {
    param1 = +param1;
    if (this._fieldX == param1) {
      return;
    }
    this._fieldX = param1;
    this.onPropertiesChanged(SelectedCheckButton.P_fieldX);
  }

  set fieldY(param1: number) {
    param1 = +param1;
    if (this._fieldY == param1) {
      return;
    }
    this._fieldY = param1;
    this.onPropertiesChanged(SelectedCheckButton.P_fieldY);
  }

  set text(param1: string) {
    if (this._text == param1) {
      return;
    }
    this._text = param1;
    this.onPropertiesChanged(SelectedCheckButton.P_text);
  }

  set textField(param1: DisplayObject) {
    if (this._field == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._field);
    this._field = param1;
    this.onPropertiesChanged(SelectedCheckButton.P_textField);
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textStyle);
  }

  get textWidth(): number {
    return int((this._field as TextField).textWidth);
  }

  addChildren(): void {
    super.addChildren();
    if (this._field) {
      this.addChild(this._field);
    }
  }

  drawClickArea(): void {
    this.graphics.beginFill(16711935, 0);
    this.graphics.drawRect(0, 0, this._width, this._height);
    this.graphics.endFill();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(SelectedCheckButton.P_fieldX) || this._changedPropeties.get(SelectedCheckButton.P_fieldY)) {
      if (this._field) {
        this._field.x = this._fieldX;
        this._field.y = this._fieldY;
      }
    }
    if (this._changedPropeties.get(SelectedCheckButton.P_text)) {
      if (this._field) {
        if ($is(this._field, TextField)) {
          (this._field as TextField).text = this._text;
        }
        this._width = this._field.x + this._field.width;
        this._height = Math.max(this._field.height, this._selectedButton.height);
        this.drawClickArea();
      }
    }
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      this.drawClickArea();
    }
  }

}
$class(SelectedCheckButton, "com.pickgliss.ui.controls.SelectedCheckButton", {
  fields(this: SelectedCheckButton) {
    this._field ??= null;
    this._fieldX ??= NaN;
    this._fieldY ??= NaN;
    this._text ??= null;
    this._textStyle ??= null;
  },
  describe: "a:fieldX:Number:writeonly;a:fieldY:Number:writeonly;a:text:String:writeonly;a:textField:flash.display::DisplayObject:writeonly;a:textStyle:String:writeonly;a:textWidth:int:readonly",
});
