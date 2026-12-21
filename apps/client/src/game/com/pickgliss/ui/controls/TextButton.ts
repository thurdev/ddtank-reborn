// Gerado de `com/pickgliss/ui/controls/TextButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "./BaseButton";
import { InnerRectangle } from "../../geom/InnerRectangle";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { TextField } from "@ddt/flash/text/TextField";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class TextButton extends BaseButton {
  declare _backgoundInnerRect: InnerRectangle;
  declare _backgoundInnerRectString: string;
  declare _text: string;
  declare _textField: TextField;
  declare _textStyle: string;

  static readonly P_backOuterRect: string = "backOuterRect";
  static readonly P_text: string = "text";
  static readonly P_textField: string = "textField";

  constructor() {
    super();
  }

  set backgoundInnerRectString(param1: string) {
    if (this._backgoundInnerRectString == param1) {
      return;
    }
    this._backgoundInnerRectString = param1;
    this._backgoundInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._backgoundInnerRectString));
    this.onPropertiesChanged(TextButton.P_backOuterRect);
  }

  dispose(): void {
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = null;
    super.dispose();
  }

  get text(): string {
    return this._text;
  }

  set text(param1: string) {
    if (this._text == param1) {
      return;
    }
    this._text = param1;
    this.onPropertiesChanged(TextButton.P_text);
  }

  set textField(param1: TextField) {
    if (this._textField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._textField);
    this._textField = param1;
    this.onPropertiesChanged(TextButton.P_textField);
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textStyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._textField) {
      this.addChild(this._textField);
    }
  }

  onProppertiesUpdate(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    super.onProppertiesUpdate();
    if (this._textField == null) {
      return;
    }
    this._textField.text = this._text;
    if (this._autoSizeAble) {
      _loc1_ = this._backgoundInnerRect.getInnerRect(this._textField.width, this._textField.height);
      this._width = this._back.width = _loc1_.width;
      this._height = this._back.height = _loc1_.height;
      this._textField.x = this._backgoundInnerRect.para1;
      this._textField.y = this._backgoundInnerRect.para3;
    }
    else {
      this._back.width = this._width;
      this._back.height = this._height;
      this._textField.x = this._backgoundInnerRect.para1;
      this._textField.y = this._backgoundInnerRect.para3;
    }
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    DisplayUtils.setFrame(this._textField, param1);
  }

}
$class(TextButton, "com.pickgliss.ui.controls.TextButton", {
  fields(this: TextButton) {
    this._backgoundInnerRect ??= null;
    this._backgoundInnerRectString ??= null;
    this._text = "";
    this._textField ??= null;
    this._textStyle ??= null;
    this._backgoundInnerRect = new InnerRectangle(0, 0, 0, 0, -1);
  },
  describe: "a:backgoundInnerRectString:String:writeonly;a:text:String:readwrite;a:textField:flash.text::TextField:writeonly;a:textStyle:String:writeonly",
});
