// Gerado de `com/pickgliss/ui/text/TextArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ScrollPanel } from "../controls/ScrollPanel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Mouse } from "@ddt/flash/ui/Mouse";
import { MouseCursor } from "@ddt/flash/ui/MouseCursor";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { DisplayObjectViewport } from "../controls/DisplayObjectViewport";
import { ComponentFactory } from "../ComponentFactory";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { IntPoint } from "../../geom/IntPoint";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { FilterFrameText } from "./FilterFrameText";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class TextArea extends ScrollPanel {
  declare _currentTextHeight: number;
  declare _enable: boolean;
  declare _textField: FilterFrameText;
  declare _textStyle: string;

  static readonly P_textField: string = "textField";

  constructor() {
    super();
    this._viewSource.addEventListener(MouseEvent.CLICK, $m(this, "__onTextAreaClick"));
    this._viewSource.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
    this._viewSource.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
  }

  dispose(): void {
    Mouse.cursor = MouseCursor.AUTO;
    this._viewSource.removeEventListener(MouseEvent.CLICK, $m(this, "__onTextAreaClick"));
    this._viewSource.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
    this._viewSource.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
    this._textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextKeyDown"));
    this._textField.removeEventListener(Event.CHANGE, $m(this, "__onTextChanged"));
    ObjectUtils.disposeObject(this._textField);
    this._textField = null;
    super.dispose();
  }

  get editable(): boolean {
    return this._textField.type == TextFieldType.INPUT;
  }

  set editable(param1: boolean) {
    if (param1) {
      this._textField.type = TextFieldType.INPUT;
      this._viewSource.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
      this._viewSource.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
    }
    else {
      this._textField.type = TextFieldType.DYNAMIC;
      this._viewSource.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
      this._viewSource.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
    }
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    this._textField.mouseEnabled = this._enable;
    if (this._enable) {
      this._viewSource.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
      this._viewSource.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
    }
    else {
      this._viewSource.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onTextAreaOver"));
      this._viewSource.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTextAreaOut"));
    }
  }

  get maxChars(): number {
    return this._textField.maxChars;
  }

  set maxChars(param1: number) {
    param1 |= 0;
    this._textField.maxChars = param1;
  }

  get text(): string {
    return this._textField.text;
  }

  set text(param1: string) {
    this._textField.text = param1;
    (this._viewSource as DisplayObjectViewport).invalidateView();
  }

  set htmlText(param1: string) {
    this._textField.htmlText = param1;
    (this._viewSource as DisplayObjectViewport).invalidateView();
  }

  get htmlText(): string {
    return this._textField.htmlText;
  }

  get textField(): FilterFrameText {
    return this._textField;
  }

  set textField(param1: FilterFrameText) {
    if (this._textField == param1) {
      return;
    }
    if (this._textField) {
      this._textField.removeEventListener(Event.CHANGE, $m(this, "__onTextChanged"));
      this._textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextKeyDown"));
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = param1;
    this._textField.multiline = true;
    this._textField.mouseWheelEnabled = false;
    this._textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextKeyDown"));
    this._textField.addEventListener(Event.CHANGE, $m(this, "__onTextChanged"));
    this.onPropertiesChanged(TextArea.P_textField);
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textStyle);
  }

  layoutComponent(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    super.layoutComponent();
    _loc1_ = this._viewportInnerRect.getInnerRect(this._width, this._height);
    this._textField.x = _loc1_.x;
    this._textField.y = _loc1_.y;
    this._textField.width = this._viewSource.width;
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(TextArea.P_textField)) {
      (this._viewSource as DisplayObjectViewport).setView(this._textField);
    }
  }

  __onTextAreaClick(param1: MouseEvent): void {
    this._textField.setFocus();
  }

  __onTextAreaOut(param1: MouseEvent): void {
    Mouse.cursor = MouseCursor.AUTO;
  }

  __onTextAreaOver(param1: MouseEvent): void {
    Mouse.cursor = MouseCursor.IBEAM;
  }

  __onTextChanged(param1: Event): void {
    this.upScrollArea();
  }

  __onTextKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      param1.stopPropagation();
    }
    else if (param1.keyCode == Keyboard.UP) {
      this.upScrollArea();
    }
    else if (param1.keyCode == Keyboard.DOWN) {
      this.upScrollArea();
    }
    else if (param1.keyCode == Keyboard.DELETE) {
      this.upScrollArea();
    }
  }

  upScrollArea(): void {
    var _loc1_: number = NaN;
    var _loc2_: IntPoint = null;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    (this._viewSource as DisplayObjectViewport).invalidateView();
    if (this._textField.caretIndex <= 0) {
      this.viewPort.viewPosition = new IntPoint(0, 0);
    }
    else {
      _loc1_ = DisplayUtils.getTextFieldLineHeight(this._textField);
      _loc2_ = this.viewPort.viewPosition;
      _loc3_ = DisplayUtils.getTextFieldCareLinePosX(this._textField);
      _loc4_ = DisplayUtils.getTextFieldCareLinePosY(this._textField);
      _loc5_ = _loc3_ - _loc2_.x;
      _loc6_ = _loc4_ + _loc1_ - _loc2_.y;
      (this._viewSource as DisplayObjectViewport).invalidateView();
      _loc7_ = _loc2_.x;
      _loc8_ = _loc2_.y;
      if (_loc5_ < 0) {
        _loc7_ = _loc3_;
      }
      else if (_loc5_ > this.viewPort.getExtentSize().width) {
        _loc7_ = _loc3_ + this.viewPort.getExtentSize().width;
      }
      if (_loc6_ < _loc1_) {
        _loc8_ = _loc4_;
      }
      else if (_loc6_ > this.viewPort.getExtentSize().height) {
        _loc8_ = _loc4_ + this.viewPort.getExtentSize().height;
      }
      if (_loc7_ > 0 || _loc8_ > 0) {
        this.viewPort.viewPosition = new IntPoint(_loc7_, _loc8_);
      }
    }
  }

}
$class(TextArea, "com.pickgliss.ui.text.TextArea", {
  fields(this: TextArea) {
    this._currentTextHeight = 0;
    this._enable = true;
    this._textField ??= null;
    this._textStyle ??= null;
  },
  describe: "a:editable:Boolean:readwrite;a:enable:Boolean:readwrite;a:maxChars:int:readwrite;a:text:String:readwrite;a:htmlText:String:readwrite;a:textField:com.pickgliss.ui.text::FilterFrameText:readwrite;a:textStyle:String:writeonly",
});
