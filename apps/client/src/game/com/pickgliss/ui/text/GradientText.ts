// Gerado de `com/pickgliss/ui/text/GradientText.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { GradientType } from "@ddt/flash/display/GradientType";
import type { TextField } from "@ddt/flash/text/TextField";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class GradientText extends Component {
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _colorStyle: string;
  declare _alphaStyle: string;
  declare _ratioStyle: string;
  declare _colors: any[];
  declare _alphas: any[];
  declare _ratios: any[];
  declare _gradientRotation: number;
  declare _currentFrame: number;
  declare _currentMatrix: Matrix;
  declare _gradientBox: Shape;
  declare _textField: TextField;
  declare _textFieldStyle: string;
  declare _textSize: number;

  static readonly P_alpha: string = "alpha";
  static readonly P_color: string = "color";
  static readonly P_frameFilters: string = "frameFilters";
  static readonly P_ratio: string = "ratio";
  static readonly P_textField: string = "textField";
  static readonly P_size: string = "textSize";

  constructor() {
    super();
  }

  set gradientRotation(param1: number) {
    param1 = +param1;
    this._gradientRotation = param1;
  }

  set colors(param1: string) {
    if (param1 == this._colorStyle) {
      return;
    }
    this._colorStyle = param1;
    this._colors = [];
    var _loc2_: any[] = this._colorStyle.split("|");
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      this._colors.push(_loc2_[_loc3_].split(","));
      _loc3_++;
    }
    this.onPropertiesChanged(GradientText.P_color);
  }

  set alphas(param1: string) {
    if (param1 == this._alphaStyle) {
      return;
    }
    this._alphaStyle = param1;
    if (this._alphas) {
      this._alphas = [];
    }
    this._alphas = this._alphaStyle.split(",");
    this.onPropertiesChanged(GradientText.P_alpha);
  }

  set ratios(param1: string) {
    if (param1 == this._ratioStyle) {
      return;
    }
    this._ratioStyle = param1;
    if (this._ratios) {
      this._ratios = [];
    }
    this._ratios = this._ratioStyle.split(",");
    this.onPropertiesChanged(GradientText.P_ratio);
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this.frameFilters = ComponentFactory.Instance.creatFrameFilters(this._filterString);
  }

  set frameFilters(param1: any[]) {
    if (this._frameFilter == param1) {
      return;
    }
    this._frameFilter = param1;
    this.onPropertiesChanged(GradientText.P_frameFilters);
  }

  set text(param1: string) {
    this._textField.text = param1;
    this.refreshBox();
  }

  get text(): string {
    return this._textField.text;
  }

  set textSize(param1: number) {
    param1 |= 0;
    if (this._textSize == param1) {
      return;
    }
    this._textSize = param1;
    this.onPropertiesChanged(GradientText.P_size);
  }

  get textSize(): number {
    return this._textSize;
  }

  get textField(): TextField {
    return this._textField;
  }

  set textField(param1: TextField) {
    if (this._textField == param1) {
      return;
    }
    this._textField = param1;
    this._textSize = int(this._textField.defaultTextFormat.size);
    this.onPropertiesChanged(GradientText.P_textField);
  }

  set textFieldStyle(param1: string) {
    if (param1 == this._textFieldStyle) {
      return;
    }
    this._textFieldStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textFieldStyle);
  }

  addChildren(): void {
    if (this._textField) {
      this.addChild(this._textField);
      this._textField.cacheAsBitmap = true;
    }
    if (this._gradientBox) {
      this._gradientBox.x = this._textField.x;
      this._gradientBox.y = this._textField.y;
      this.addChild(this._gradientBox);
      this._gradientBox.cacheAsBitmap = true;
      this._gradientBox.mask = this._textField;
    }
  }

  get width(): number {
    return this._textField.width;
  }

  get textWidth(): number {
    return this._textField.textWidth;
  }

  getCharIndexAtPoint(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return this._textField.getCharIndexAtPoint(param1, param2);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    if (this._currentFrame == param1) {
      return;
    }
    this._currentFrame = param1;
    this.refreshBox();
    this.filters = this._frameFilter[param1 - 1];
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(GradientText.P_textField) || this._changedPropeties.get(GradientText.P_color) || this._changedPropeties.get(GradientText.P_alpha) || this._changedPropeties.get(GradientText.P_ratio) || this._changedPropeties.get(GradientText.P_size)) {
      this.refreshBox();
    }
    if (this._changedPropeties.get(GradientText.P_frameFilters)) {
      this.filters = this._frameFilter[0];
    }
  }

  dispose(): void {
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = null;
    if (this._gradientBox) {
      this._gradientBox.graphics.clear();
    }
    this._gradientBox = null;
    super.dispose();
  }

  refreshBox(): void {
    var _loc1_: TextFormat = this._textField.getTextFormat();
    _loc1_.size = this._textSize;
    this._textField.setTextFormat(_loc1_);
    if (this._textField.textWidth > this._textField.width) {
      this._width = this._textField.width = this._textField.textWidth + 8;
    }
    this._currentMatrix = new Matrix();
    this._currentMatrix.createGradientBox(this._textField.width, this._textField.height, Math.PI / 2, 0, 0);
    if (this._gradientBox == null) {
      this._gradientBox = new Shape();
    }
    this._gradientBox.graphics.clear();
    this._gradientBox.graphics.beginGradientFill(GradientType.LINEAR, this._colors[this._currentFrame - 1], this._alphas, this._ratios, this._currentMatrix);
    this._gradientBox.graphics.drawRect(0, 0, this._textField.width, this._textField.height);
    this._gradientBox.graphics.endFill();
  }

  set width(value: any) { super.width = value; }
}
$class(GradientText, "com.pickgliss.ui.text.GradientText", {
  fields(this: GradientText) {
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._colorStyle = "";
    this._alphaStyle = "";
    this._ratioStyle = "";
    this._colors ??= null;
    this._alphas ??= null;
    this._ratios ??= null;
    this._gradientRotation = 90;
    this._currentFrame = 1;
    this._currentMatrix ??= null;
    this._gradientBox ??= null;
    this._textField ??= null;
    this._textFieldStyle = "";
    this._textSize ??= 0;
  },
  describe: "a:gradientRotation:Number:writeonly;a:colors:String:writeonly;a:alphas:String:writeonly;a:ratios:String:writeonly;a:filterString:String:writeonly;a:frameFilters:Array:writeonly;a:text:String:readwrite;a:textSize:int:readwrite;a:textField:flash.text::TextField:readwrite;a:textFieldStyle:String:writeonly;a:width:Number:readonly;a:textWidth:Number:readonly",
});
