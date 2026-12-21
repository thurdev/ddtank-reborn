// Gerado de `com/pickgliss/ui/controls/alert/SimpleAlert.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "./BaseAlerFrame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../../utils/ObjectUtils";
import { ClassUtils } from "../../../utils/ClassUtils";
import { ComponentFactory } from "../../ComponentFactory";
import { Component } from "../../core/Component";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { DisplayUtils } from "../../../utils/DisplayUtils";
import type { TextField } from "@ddt/flash/text/TextField";
import type { InnerRectangle } from "../../../geom/InnerRectangle";
import type { AlertInfo } from "../../vo/AlertInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class SimpleAlert extends BaseAlerFrame {
  declare _frameMiniH: number;
  declare _frameMiniW: number;
  declare _textField: TextField;
  declare _textFieldStyle: string;
  declare _frameInnerRect: InnerRectangle;
  declare _frameInnerRectString: string;
  //private var _selectedBandBtn:SelectedCheckButton;
  //private var _selectedBtn:SelectedCheckButton;
  //private var _back:MovieClip;
  declare _seleContent: Sprite;

  static readonly P_frameInnerRect: string = "frameInnerRect";
  static readonly P_frameMiniH: string = "frameMiniH";
  static readonly P_frameMiniW: string = "frameMiniW";
  static readonly P_textField: string = "textFieldStyle";

  constructor() {
    super();
  }

  dispose(): void {
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = null;
    this._frameInnerRect = null;
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    super.dispose();
  }

  set info(param1: AlertInfo) {
    super.info = param1;
    this.onPropertiesChanged(BaseAlerFrame.P_info);
    this._seleContent = new Sprite();
    this.addToContent(this._seleContent);
    this._isBand = false;
    this._seleContent.x = this.width / 2 - this._seleContent.width / 2 - this._seleContent.parent.x;
    if (this._info.selectBtnY != 0) {
      this._seleContent.y = this._info.selectBtnY;
    }
    else {
      this._seleContent.y = this._textField.height + this._textField.y - 95;
    }
  }

  set frameInnerRectString(param1: string) {
    if (this._frameInnerRectString == param1) {
      return;
    }
    this._frameInnerRectString = param1;
    this._frameInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._frameInnerRectString));
    this.onPropertiesChanged(SimpleAlert.P_frameInnerRect);
  }

  set frameMiniH(param1: number) {
    param1 |= 0;
    if (this._frameMiniH == param1) {
      return;
    }
    this._frameMiniH = param1;
    this.onPropertiesChanged(SimpleAlert.P_frameMiniH);
  }

  set frameMiniW(param1: number) {
    param1 |= 0;
    if (this._frameMiniW == param1) {
      return;
    }
    this._frameMiniW = param1;
    this.onPropertiesChanged(SimpleAlert.P_frameMiniW);
  }

  set textStyle(param1: string) {
    if (this._textFieldStyle == param1) {
      return;
    }
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textFieldStyle = param1;
    this._textField = ComponentFactory.Instance.creat(this._textFieldStyle);
    this.onPropertiesChanged(SimpleAlert.P_textField);
  }

  addChildren(): void {
    super.addChildren();
    if (this._textField) {
      this.addChild(this._textField);
    }
  }

  layoutFrameRect(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = this._frameInnerRect.getInnerRect(this._textField.width, this._textField.height);
    if (_loc1_.width > this._frameMiniW) {
      this._textField.x = this._frameInnerRect.para1;
      this._width = _loc1_.width;
    }
    else {
      this._textField.x = this._frameInnerRect.para1 + (this._frameMiniW - _loc1_.width) / 2;
      this._width = this._frameMiniW;
    }
    if (_loc1_.height > this._frameMiniH) {
      this._textField.y = this._frameInnerRect.para3;
      this._height = _loc1_.height;
    }
    else {
      this._textField.y = this._frameInnerRect.para3 + (this._frameMiniH - _loc1_.height) / 2;
      this._height = this._frameMiniH;
    }
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(BaseAlerFrame.P_info)) {
      this.updateMsg();
      if (this._frameInnerRect) {
        this.layoutFrameRect();
        this._changedPropeties.set(Component.P_width, true);
        this._changedPropeties.set(Component.P_height, true);
      }
    }
    super.onProppertiesUpdate();
  }

  updateMsg(): void {
    this._textField.autoSize = TextFieldAutoSize.LEFT;
    if (this._info.mutiline) {
      this._textField.multiline = true;
      if (!this.info.enableHtml) {
        this._textField.wordWrap = true;
      }
      if (this._info.textShowWidth > 0) {
        this._textField.width = this._info.textShowWidth;
      }
      else {
        this._textField.width = DisplayUtils.getTextFieldMaxLineWidth(String(this._info.data), this._textField.defaultTextFormat, this.info.enableHtml);
      }
    }
    if (this._info.enableHtml) {
      this._textField.htmlText = String(this._info.data);
    }
    else {
      this._textField.text = String(this._info.data);
    }
  }

  get info(): any { return super.info; }
}
$class(SimpleAlert, "com.pickgliss.ui.controls.alert.SimpleAlert", {
  fields(this: SimpleAlert) {
    this._frameMiniH = int(-2.147483648E9);
    this._frameMiniW = int(-2.147483648E9);
    this._textField ??= null;
    this._textFieldStyle ??= null;
    this._frameInnerRect ??= null;
    this._frameInnerRectString ??= null;
    this._seleContent ??= null;
  },
  describe: "a:info:com.pickgliss.ui.vo::AlertInfo:writeonly;a:frameInnerRectString:String:writeonly;a:frameMiniH:int:writeonly;a:frameMiniW:int:writeonly;a:textStyle:String:writeonly",
});
