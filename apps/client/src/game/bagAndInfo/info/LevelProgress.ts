// Gerado de `bagAndInfo/info/LevelProgress.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class LevelProgress extends Component {
  declare _background: Bitmap;
  declare _thuck: Component;
  declare _graphics_thuck: BitmapData;
  declare _value: number;
  declare _max: number;
  declare _progressLabel: FilterFrameText;

  static readonly Progress: string = "progress";

  constructor() {
    super();
    this._width = this._height = 10;
    this.initView();
    this.drawProgress();
  }

  initView(): void {
    this._background = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.Background_Progress");
    this.addChild(this._background);
    this._thuck = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.thunck");
    this.addChild(this._thuck);
    this._graphics_thuck = ComponentFactory.Instance.creatBitmapData("bagAndInfo.info.Bitmap_thuck");
    this._progressLabel = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.LevelProgressText");
    this.addChild(this._progressLabel);
  }

  setProgress(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    if (this._value != param1 || this._max != param2) {
      this._value = param1;
      this._max = param2;
      this.drawProgress();
    }
  }

  drawProgress(): void {
    var _loc1_: number = this._value / this._max > 1 ? Number(Number(1)) : Number(Number(this._value / this._max));
    var _loc2_: Graphics = this._thuck.graphics;
    _loc2_.clear();
    if (_loc1_ >= 0) {
      this._progressLabel.text = Math.floor(_loc1_ * 10000) / 100 + "%";
      _loc2_.beginBitmapFill(this._graphics_thuck);
      _loc2_.drawRect(0, 0, (this._width - 4) * _loc1_, this._height - 4);
      _loc2_.endFill();
    }
  }

  set labelText(param1: string) {
    this._progressLabel.text = param1;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._graphics_thuck);
    this._graphics_thuck = null;
    ObjectUtils.disposeObject(this._background);
    this._background = null;
    ObjectUtils.disposeObject(this._thuck);
    this._thuck = null;
    ObjectUtils.disposeObject(this._progressLabel);
    this._progressLabel = null;
    super.dispose();
  }

}
$class(LevelProgress, "bagAndInfo.info.LevelProgress", {
  fields(this: LevelProgress) {
    this._background ??= null;
    this._thuck ??= null;
    this._graphics_thuck ??= null;
    this._value = 0;
    this._max = 100;
    this._progressLabel ??= null;
  },
  describe: "a:labelText:String:writeonly",
});
