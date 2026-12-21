// Gerado de `store/view/StoneCellFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class StoneCellFrame extends Sprite {
  declare _textField: FilterFrameText;
  declare _textFieldX: number;
  declare _textFieldY: number;
  declare _bg: Bitmap;
  declare _text: string;
  declare _textStyle: string;
  declare _backStyle: string;

  constructor() {
    super();
    $init(this);
  }

  set label(param1: string) {
    if (this._textField == null) {
      return;
    }
    this._text = param1;
    this._textField.text = this._text;
    this._textField.x = this.textFieldX;
    this._textField.y = this.textFieldY;
  }

  init(): void {
    this.addChild(this._bg);
    this.addChild(this._textField);
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = null;
  }

  get textStyle(): string {
    return this._textStyle;
  }

  set textStyle(param1: string) {
    if (param1 == null || param1.length == 0) {
      return;
    }
    this._textStyle = param1;
    this._textField = ComponentFactory.Instance.creatComponentByStylename(this._textStyle);
    this.addChild(this._textField);
  }

  get backStyle(): string {
    return this._backStyle;
  }

  set backStyle(param1: string) {
    if (param1 == null || param1.length == 0) {
      return;
    }
    this._backStyle = param1;
    this._bg = ComponentFactory.Instance.creatBitmap(this._backStyle);
    this.addChild(this._bg);
  }

  get textFieldX(): number {
    return this._textFieldX;
  }

  set textFieldX(param1: number) {
    param1 = +param1;
    this._textFieldX = param1;
  }

  get textFieldY(): number {
    return this._textFieldY;
  }

  set textFieldY(param1: number) {
    param1 = +param1;
    this._textFieldY = param1;
  }

}
$class(StoneCellFrame, "store.view.StoneCellFrame", {
  fields(this: StoneCellFrame) {
    this._textField ??= null;
    this._textFieldX ??= NaN;
    this._textFieldY ??= NaN;
    this._bg ??= null;
    this._text ??= null;
    this._textStyle ??= null;
    this._backStyle ??= null;
  },
  describe: "a:label:String:writeonly;a:textStyle:String:readwrite;a:backStyle:String:readwrite;a:textFieldX:Number:readwrite;a:textFieldY:Number:readwrite",
});
