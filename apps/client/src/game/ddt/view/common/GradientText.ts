// Gerado de `ddt/view/common/GradientText.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GradientType } from "@ddt/flash/display/GradientType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class GradientText extends Sprite {
  declare _field: FilterFrameText;
  declare _textFormat: TextFormat;
  declare graidenBox: Sprite;
  declare currentMatix: Matrix;
  declare currentColors: any[];
  declare randomColor: any[];

  static RandomColors: any[] = [65508, 16711782, 16763904, 14978897, 9895680, 14483225, 10400767, 16742025, 50943, 13390591];
  static randomFont: any[] = ["AdLib BT", "Arial Black", "VAG Rounded Std Thin", "Britannic Bold", "Berlin Sans FB Demi", "Benguiat Bk BT", "Kabel Ult BT", "Tw Cen MT Condensed Extra Bold", "Cooper Std Black", "Copperplate Gothic Bold", "CastleTUlt", "FrnkGothITC Hv BT"];
  static randomFontSize: any[] = [0, 2];

  constructor(param1: FilterFrameText, param2: any[] = null) {
    super();
    $init(this);
    this._field = param1;
    this._textFormat = ComponentFactory.Instance.model.getSet("game.vaneGradientTextTF");
    this.randomColor = !!Boolean(param2) ? param2 : GradientText.RandomColors;
    this.addChild(this._field);
    this.graidenBox = new Sprite();
    this.addChild(this.graidenBox);
  }

  setText(param1: string, param2: boolean = true, param3: boolean = false): void {
    this._field.text = param1;
    this.render(param2, param3);
  }

  get text(): string {
    return this._field.text;
  }

  set autoSize(param1: string) {
    this._field.autoSize = param1;
  }

  render(param1: boolean, param2: boolean): void {
    if (param2) {
      this.setTextStyle(this.getRandomFont());
    }
    if (param1) {
      this.drawBox();
    }
    else {
      this.drawBoxWithCurrent();
    }
    this.graidenBox.x = this._field.x;
    this.graidenBox.y = this._field.y;
    this._field.cacheAsBitmap = true;
    this.graidenBox.cacheAsBitmap = true;
    this.graidenBox.mask = this._field;
  }

  drawBox(): void {
    var _loc1_: any[] = [1, 1];
    var _loc2_: any[] = [0, 255];
    this.currentMatix = new Matrix();
    this.currentMatix.createGradientBox(this._field.width / 2, this._field.height, Math.PI / 4, 0, 0);
    this.currentColors = this.getRandomColors();
    this.graidenBox.graphics.clear();
    this.graidenBox.graphics.beginGradientFill(GradientType.LINEAR, this.currentColors, _loc1_, _loc2_, this.currentMatix);
    this.graidenBox.graphics.drawRect(0, 0, this._field.width / 2, this._field.height);
    this.graidenBox.graphics.endFill();
    this.currentMatix = new Matrix();
    this.currentMatix.createGradientBox(this._field.width / 2, this._field.height, Math.PI / 4, 0, 0);
    this.currentColors = this.getRandomColors();
    this.graidenBox.graphics.beginGradientFill(GradientType.LINEAR, this.currentColors, _loc1_, _loc2_, this.currentMatix);
    this.graidenBox.graphics.drawRect(this._field.width / 2, 0, this._field.width / 2, this._field.height);
    this.graidenBox.graphics.endFill();
  }

  drawBoxWithCurrent(): void {
    var _loc1_: any[] = [1, 1];
    var _loc2_: any[] = [0, 255];
    this.graidenBox.graphics.clear();
    this.graidenBox.graphics.beginGradientFill(GradientType.LINEAR, this.currentColors, _loc1_, _loc2_, this.currentMatix);
    this.graidenBox.graphics.drawRect(0, 0, this._field.width, this._field.height);
    this.graidenBox.graphics.endFill();
  }

  getRandomColors(): any[] {
    var _loc1_: any[] = [];
    _loc1_ = this.randomColor[int(Math.random() * 10000 % 16)];
    var _loc2_: number = int(_loc1_[0]);
    var _loc3_: number = int(_loc1_[1]);
    return [_loc2_, _loc3_];
  }

  getRandomFont(): string {
    return GradientText.randomFont[int(Math.random() * 10000 % GradientText.randomFont.length)];
  }

  getRandomFontSize(): number {
    return int(GradientText.randomFontSize[int(Math.random() * 10000 % GradientText.randomFontSize.length)]);
  }

  setTextStyle(param1: string): void {
    this._textFormat.font = param1;
    var _loc2_: number = this.getRandomFontSize();
    switch (param1) {
      case "AdLib BT":
        this._textFormat.size = 16 + _loc2_;
        this._field.x = 5.5;
        this._field.y = 3.5;
        break;
      case "Arial Black":
        this._textFormat.size = 18 + _loc2_;
        this._field.x = 5.2;
        this._field.y = 0.4;
        break;
      case "VAG Rounded Std Thin":
        this._textFormat.size = 18 + _loc2_;
        this._field.x = 7.4;
        this._field.y = 3;
        break;
      case "Britannic Bold":
        this._textFormat.size = 19 + _loc2_;
        this._field.x = 5.9;
        this._field.y = 2.7;
        break;
      case "Berlin Sans FB Demi":
        this._textFormat.size = 21 + _loc2_;
        this._field.x = 5.4;
        this._field.y = 0.3;
        break;
      case "Benguiat Bk BT":
        this._textFormat.size = 19 + _loc2_;
        this._field.x = 4.7;
        this._field.y = 1.6;
        break;
      case "Kabel Ult BT":
        this._textFormat.size = 18 + _loc2_;
        this._field.x = 7.3;
        this._field.y = 2.3;
        break;
      case "Tw Cen MT Condensed Extra Bold":
        this._textFormat.size = 20 + _loc2_;
        this._field.x = 7.7;
        this._field.y = 1.7;
        break;
      case "Cooper Std Black":
        this._textFormat.size = 18 + _loc2_;
        this._field.x = 6.1;
        this._field.y = 0.4;
        break;
      case "Copperplate Gothic Bold":
        this._textFormat.size = 19 + _loc2_;
        this._field.x = 3.8;
        this._field.y = 2.9;
        break;
      case "CastleTUlt":
        this._textFormat.size = 19 + _loc2_;
        this._field.x = 5.9;
        this._field.y = 2.1;
        break;
      case "FrnkGothITC Hv BT":
        this._textFormat.size = 18 + _loc2_;
        this._field.x = 6.2;
        this._field.y = 1.9;
    }
    this._field.setTextFormat(this._textFormat);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._field);
    this._field = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GradientText, "ddt.view.common.GradientText", {
  implements: [Disposeable],
  fields(this: GradientText) {
    this._field ??= null;
    this._textFormat ??= null;
    this.graidenBox ??= null;
    this.currentMatix ??= null;
    this.currentColors ??= null;
    this.randomColor ??= null;
  },
  describe: "a:text:String:readonly;a:autoSize:String:writeonly",
});
