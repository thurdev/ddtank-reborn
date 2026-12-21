// Gerado de `com/pickgliss/ui/text/FilterFrameText.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { TextField } from "@ddt/flash/text/TextField";
import { Disposeable } from "../core/Disposeable";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ComponentFactory } from "../ComponentFactory";
import { StageReferance } from "../../toplevel/StageReferance";

export class FilterFrameText extends TextField {
  declare _currentFrameIndex: number;
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _frameTextFormat: TextFormat[];
  declare _id: number;
  declare _width: number;
  declare _height: number;
  declare _isAutoFitLength: boolean;
  declare stylename: string;
  declare _textFormatStyle: string;

  static readonly P_frameFilters: string = "frameFilters";
  static isInputChangeWmode: boolean = true;

  constructor() {
    super();
    $init(this);
    this.autoSize = "left";
    this.mouseEnabled = false;
    this._currentFrameIndex = 1;
    this._frameTextFormat = [];
  }

  static getStringWidthByTextField(param1: string, param2: number = 14, param3: string = "Arial", param4: string = "left", param5: boolean = true): number {
    param2 |= 0;
    var _loc6_: FilterFrameText = null;
    (_loc6_ = new FilterFrameText()).defaultTextFormat = new TextFormat(param3, param2, 0, param5);
    _loc6_.autoSize = param4;
    _loc6_.text = param1;
    return _loc6_.width;
  }

  dispose(): void {
    this._frameFilter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ComponentFactory.Instance.removeComponent(this._id);
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this.frameFilters = ComponentFactory.Instance.creatFrameFilters(this._filterString);
    this.setFrame(1);
  }

  set frameFilters(param1: any[]) {
    if (this._frameFilter == param1) {
      return;
    }
    this._frameFilter = param1;
  }

  get id(): number {
    return this._id;
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

  setFocus(): void {
    StageReferance.stage.focus = this;
  }

  setFrame(param1: number): void {
    param1 |= 0;
    this._currentFrameIndex = param1;
    if (this._frameFilter != null && this._frameFilter.length >= param1) {
      this.filters = this._frameFilter[param1 - 1];
    }
    if (this._frameTextFormat != null && this._frameTextFormat.length >= param1) {
      this.textFormat = this._frameTextFormat[param1 - 1];
    }
  }

  set textFormat(param1: TextFormat) {
    if (param1 == null) {
      return;
    }
    this.setTextFormat(param1);
    this.defaultTextFormat = param1;
  }

  set textFormatStyle(param1: string) {
    var _loc4_: number = 0;
    var _loc3_: any = null;
    if (this._textFormatStyle == param1) {
      return;
    }
    this._textFormatStyle = param1;
    var _loc2_: any[] = ComponentFactory.parasArgs(this._textFormatStyle);
    this._frameTextFormat = [];
    _loc4_ = 0;
    while (_loc4_ < _loc2_.length) {
      _loc3_ = ComponentFactory.Instance.model.getSet(_loc2_[_loc4_]);
      this._frameTextFormat.push(_loc3_);
      _loc4_++;
    }
    this.setFrame(1);
  }

  get textFormatStyle(): string {
    return this._textFormatStyle;
  }

  set isAutoFitLength(param1: boolean) {
    this._isAutoFitLength = param1;
  }

  set visible(param1: boolean) {
    super.visible = param1;
  }

  set text(param1: string) {
    var _loc2_: number = 0;
    super.text = param1;
    if (this._isAutoFitLength && this.textWidth > this.width) {
      _loc2_ = this.getCharIndexAtPoint(this.width - 22, 5);
      super.text = this.text.substring(0, _loc2_) + "...";
    }
    if (this._width > 0 || this._height > 0) {
      if (this.wordWrap == true) {
        this.width = this._width;
      }
    }
    this.setFrame(this._currentFrameIndex);
  }

  set htmlText(param1: string) {
    if (this._width > 0 || this._height > 0) {
      if (this.wordWrap == true) {
        this.width = this._width;
      }
    }
    this.setFrame(this._currentFrameIndex);
    super.htmlText = param1;
  }

  set width(param1: number) {
    param1 = +param1;
    this._width = param1;
    super.width = param1;
  }

  set height(param1: number) {
    param1 = +param1;
    this._height = param1;
    super.height = param1;
  }

  set type(param1: string) {
    if (param1 == "input") {
      this.mouseEnabled = true;
    }
    super.type = param1;
  }

  get visible(): any { return super.visible; }
  get text(): any { return super.text; }
  get htmlText(): any { return super.htmlText; }
  get width(): any { return super.width; }
  get height(): any { return super.height; }
  get type(): any { return super.type; }
}
$class(FilterFrameText, "com.pickgliss.ui.text.FilterFrameText", {
  implements: [Disposeable],
  fields(this: FilterFrameText) {
    this._currentFrameIndex ??= 0;
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._frameTextFormat ??= null;
    this._id ??= 0;
    this._width ??= NaN;
    this._height ??= NaN;
    this._isAutoFitLength = false;
    this.stylename ??= null;
    this._textFormatStyle ??= null;
  },
  describe: "v:stylename:String;a:filterString:String:writeonly;a:frameFilters:Array:writeonly;a:id:int:readwrite;a:textFormatStyle:String:readwrite;a:isAutoFitLength:Boolean:writeonly;a:visible:Boolean:writeonly;a:text:String:writeonly;a:htmlText:String:writeonly;a:width:Number:writeonly;a:height:Number:writeonly;a:type:String:writeonly",
});
