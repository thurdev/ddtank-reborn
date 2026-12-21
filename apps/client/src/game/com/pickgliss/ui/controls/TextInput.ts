// Gerado de `com/pickgliss/ui/controls/TextInput.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { ClassUtils } from "../../utils/ClassUtils";
import { StageReferance } from "../../toplevel/StageReferance";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { TextField } from "@ddt/flash/text/TextField";
import type { Event } from "@ddt/flash/events/Event";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class TextInput extends Component {
  declare _back: DisplayObject;
  declare _backStyle: string;
  declare _focusBack: DisplayObject;
  declare _focusBackgoundInnerRect: InnerRectangle;
  declare _focusBackgoundInnerRectString: string;
  declare _focusBackStyle: string;
  declare _textField: TextField;
  declare _textInnerRect: InnerRectangle;
  declare _textInnerRectString: string;
  declare _textStyle: string;
  declare _backgroundColor: number;
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _enable: boolean;
  declare _currentFrameIndex: number;

  static readonly P_back: string = "back";
  static readonly P_focusBack: string = "focusBack";
  static readonly P_focusBackgoundInnerRect: string = "focusBackOuterRect";
  static readonly P_textField: string = "textField";
  static readonly P_textInnerRect: string = "textInnerRect";
  static readonly P_backgroundColor: string = "backgroundColor";
  static readonly P_enable: string = "enable";

  constructor() {
    super();
  }

  set back(param1: DisplayObject) {
    if (this._back == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._back);
    this._back = param1;
    this.onPropertiesChanged(TextInput.P_back);
  }

  set backStyle(param1: string) {
    if (this._backStyle == param1) {
      return;
    }
    this._backStyle = param1;
    this.back = ComponentFactory.Instance.creat(this._backStyle);
  }

  set backgroundColor(param1: number) {
    param1 >>>= 0;
    if (this._back || !param1) {
      return;
    }
    this._backgroundColor = param1;
    this.onPropertiesChanged(TextInput.P_backgroundColor);
  }

  get backgroundColor(): number {
    return this._backgroundColor;
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this._frameFilter = ComponentFactory.Instance.creatFrameFilters(this._filterString);
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    if (this._enable == param1) {
      return;
    }
    this._enable = param1;
    this.onPropertiesChanged(TextInput.P_enable);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    this._currentFrameIndex = param1;
    DisplayUtils.setFrame(this._back, this._currentFrameIndex);
    if (this._frameFilter == null || param1 <= 0 || param1 > this._frameFilter.length) {
      return;
    }
    this.filters = this._frameFilter[param1 - 1];
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._focusBack);
    this._focusBack = null;
    if (this._textField) {
      this._textField.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__onFocusText"));
      this._textField.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__onFocusText"));
    }
    ObjectUtils.disposeObject(this._textField);
    this._textField = null;
    this.graphics.clear();
    super.dispose();
  }

  set focusBack(param1: DisplayObject) {
    if (this._focusBack == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._focusBack);
    this._focusBack = param1;
    this._focusBack.visible = false;
    this.onPropertiesChanged();
  }

  set focusBackgoundInnerRectString(param1: string) {
    if (this._focusBackgoundInnerRectString == param1) {
      return;
    }
    this._focusBackgoundInnerRectString = param1;
    this._focusBackgoundInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._focusBackgoundInnerRectString));
    this.onPropertiesChanged(TextInput.P_focusBackgoundInnerRect);
  }

  set focusBackStyle(param1: string) {
    if (this._focusBackStyle == param1) {
      return;
    }
    this._focusBackStyle = param1;
    this.focusBack = ComponentFactory.Instance.creat(this._focusBackStyle);
  }

  get textField(): TextField {
    return this._textField;
  }

  set textField(param1: TextField) {
    if (this._textField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._textField);
    this._textField = param1;
    this.onPropertiesChanged(TextInput.P_textField);
  }

  set textInnerRectString(param1: string) {
    if (this._textInnerRectString == param1) {
      return;
    }
    this._textInnerRectString = param1;
    this._textInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._textInnerRectString));
    this.onPropertiesChanged(TextInput.P_textInnerRect);
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textStyle);
  }

  __onFocusText(param1: Event): void {
    if (this._focusBack) {
      this._focusBack.visible = param1.type == FocusEvent.FOCUS_IN;
    }
  }

  addChildren(): void {
    super.addChildren();
    if (this._back) {
      this.addChild(this._back);
    }
    if (this._focusBack) {
      this.addChild(this._focusBack);
    }
    if (this._textField) {
      this.addChild(this._textField);
    }
  }

  set displayAsPassword(param1: boolean) {
    this._textField.displayAsPassword = param1;
  }

  get displayAsPassword(): boolean {
    return this._textField.displayAsPassword;
  }

  set multiline(param1: boolean) {
    this._textField.multiline = param1;
  }

  get multiline(): boolean {
    return this._textField.multiline;
  }

  set maxChars(param1: number) {
    param1 |= 0;
    this._textField.maxChars = param1;
  }

  get maxChars(): number {
    return this._textField.maxChars;
  }

  set autoSize(param1: string) {
    this._textField.autoSize = param1;
  }

  get autoSize(): string {
    return this._textField.autoSize;
  }

  set text(param1: string) {
    this._textField.text = param1;
  }

  get text(): string {
    return this._textField.text;
  }

  setFocus(): void {
    StageReferance.stage.focus = this._textField;
  }

  onProppertiesUpdate(): void {
    var _loc1_: Rectangle = null;
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(TextInput.P_textField)) {
      this._textField.type = TextFieldType.INPUT;
      this._textField.wordWrap = true;
      this._textField.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__onFocusText"));
      this._textField.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__onFocusText"));
    }
    if (this._back) {
      this._back.width = this._width;
      this._back.height = this._height;
      _loc1_ = this._textInnerRect.getInnerRect(this._width, this._height);
      this._textField.width = _loc1_.width;
      this._textField.height = _loc1_.height;
      this._textField.x = _loc1_.x;
      this._textField.y = _loc1_.y;
      if (this._focusBack) {
        DisplayUtils.layoutDisplayWithInnerRect(this._focusBack, this._focusBackgoundInnerRect, this._width, this._height);
      }
    }
    else {
      this._textField.width = this._width;
      this._textField.height = this._height;
    }
    if (this._changedPropeties.get(TextInput.P_backgroundColor)) {
      this.graphics.beginFill(this._backgroundColor);
      this.graphics.drawRect(0, 0, this._width, this._height);
      this.graphics.endFill();
    }
    if (this._changedPropeties.get(TextInput.P_enable)) {
      this.mouseChildren = this.mouseEnabled = this._enable;
      if (this._enable) {
        this.setFrame(1);
      }
      else {
        this.setFrame(2);
      }
    }
  }

}
$class(TextInput, "com.pickgliss.ui.controls.TextInput", {
  fields(this: TextInput) {
    this._back ??= null;
    this._backStyle ??= null;
    this._focusBack ??= null;
    this._focusBackgoundInnerRect ??= null;
    this._focusBackgoundInnerRectString ??= null;
    this._focusBackStyle ??= null;
    this._textField ??= null;
    this._textInnerRect ??= null;
    this._textInnerRectString ??= null;
    this._textStyle ??= null;
    this._backgroundColor ??= 0;
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._enable = true;
    this._currentFrameIndex = 1;
  },
  describe: "a:back:flash.display::DisplayObject:writeonly;a:backStyle:String:writeonly;a:backgroundColor:uint:readwrite;a:filterString:String:writeonly;a:enable:Boolean:readwrite;a:focusBack:flash.display::DisplayObject:writeonly;a:focusBackgoundInnerRectString:String:writeonly;a:focusBackStyle:String:writeonly;a:textField:flash.text::TextField:readwrite;a:textInnerRectString:String:writeonly;a:textStyle:String:writeonly;a:displayAsPassword:Boolean:readwrite;a:multiline:Boolean:readwrite;a:maxChars:int:readwrite;a:autoSize:String:readwrite;a:text:String:readwrite",
});
