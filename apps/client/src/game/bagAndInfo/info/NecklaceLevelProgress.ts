// Gerado de `bagAndInfo/info/NecklaceLevelProgress.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { VipLevelProgress } from "../../vip/view/VipLevelProgress";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleLeftRightImage } from "../../com/pickgliss/ui/image/ScaleLeftRightImage";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class NecklaceLevelProgress extends VipLevelProgress {
  declare _backBG$NecklaceLevelProgress: ScaleLeftRightImage;

  constructor() {
    super();
  }

  initView(): void {
    this._thuck = ComponentFactory.Instance.creatComponentByStylename("NecklacePtetrochemicalView.thunck");
    this.addChildAt(this._thuck, 0);
    this._backBG$NecklaceLevelProgress = ComponentFactory.Instance.creatComponentByStylename("NecklacePtetrochemicalView.LeveLBG");
    this.addChildAt(this._backBG$NecklaceLevelProgress, 0);
    this._graphics_thuck = ComponentFactory.Instance.creatComponentByStylename("NecklacePtetrochemicalView.thuckBitData").getBitmapdata();
    this._progressLabel = ComponentFactory.Instance.creatComponentByStylename("NecklaceProgressTxt");
    this.addChild(this._progressLabel);
  }

  drawProgress(): void {
    var _loc1_: number = this._value / this._max > 1 ? Number(1) : Number(this._value / this._max);
    var _loc2_: Graphics = this._thuck.graphics;
    _loc2_.clear();
    if (_loc1_ >= 0) {
      this._progressLabel.text = this._value.toString() + "/" + this._max.toString();
      _loc2_.beginBitmapFill(this._graphics_thuck);
      _loc2_.drawRect(0, 0, this._width * _loc1_, this._height - 8);
      _loc2_.endFill();
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._backBG$NecklaceLevelProgress);
    this._backBG$NecklaceLevelProgress = null;
    super.dispose();
  }

}
$class(NecklaceLevelProgress, "bagAndInfo.info.NecklaceLevelProgress", {
  fields(this: NecklaceLevelProgress) {
    this._backBG$NecklaceLevelProgress ??= null;
  },
});
