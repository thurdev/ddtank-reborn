// Gerado de `store/view/embed/HoleExpBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { TransformableComponent } from "../../../com/pickgliss/ui/core/TransformableComponent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class HoleExpBar extends TransformableComponent {
  declare thickness: number;
  declare _rate: number;
  declare _back: BitmapData;
  declare _thumb: BitmapData;
  declare _rateField: FilterFrameText;

  static readonly P_Rate: string = "p_rate";

  constructor() {
    super();
    this.configUI();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatBitmapData("asset.store.embed.HoleExpBack");
    this._thumb = ComponentFactory.Instance.creatBitmapData("asset.store.embed.HoleExpThumb");
    this._rateField = ComponentFactory.Instance.creatComponentByStylename("store.embed.ExpRateField");
    this.addChild(this._rateField);
    this._width = this._back.width;
    this._height = this._back.height;
    this.draw();
  }

  set visible(param1: boolean) {
    super.visible = param1;
  }

  draw(): void {
    var _loc2_: number = 0;
    var _loc3_: Matrix = null;
    super.draw();
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginBitmapFill(this._back);
    _loc1_.drawRect(0, 0, this._width, this._height);
    _loc1_.endFill();
    if (this._width > this.thickness * 3 && this._height > this.thickness * 3 && this._rate > 0) {
      _loc2_ = int(this._width - this.thickness * 2);
      _loc3_ = new Matrix();
      _loc3_.translate(this.thickness, this.thickness);
      _loc1_.beginBitmapFill(this._thumb, _loc3_);
      _loc1_.drawRect(this.thickness, this.thickness, _loc2_ * this._rate, this._height - this.thickness * 2);
      _loc1_.endFill();
    }
    this._rateField.text = int(this._rate * 100) + "%";
  }

  setProgress(param1: number, param2: number = 100): void {
    param1 |= 0; param2 |= 0;
    this._rate = param1 / param2;
    this._rate = this._rate > 1 ? Number(Number(1)) : Number(Number(this._rate));
    this.onPropertiesChanged(HoleExpBar.P_Rate);
  }

  dispose(): void {
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
      this._back = null;
    }
    if (this._thumb) {
      ObjectUtils.disposeObject(this._thumb);
      this._thumb = null;
    }
    if (this._rateField) {
      ObjectUtils.disposeObject(this._rateField);
    }
    this._rateField = null;
    super.dispose();
  }

  get visible(): any { return super.visible; }
}
$class(HoleExpBar, "store.view.embed.HoleExpBar", {
  fields(this: HoleExpBar) {
    this.thickness = 3;
    this._rate = 0;
    this._back ??= null;
    this._thumb ??= null;
    this._rateField ??= null;
  },
  describe: "a:visible:Boolean:writeonly",
});
