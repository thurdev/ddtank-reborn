// Gerado de `vip/view/VipLevelProgress.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LevelProgress } from "../../bagAndInfo/info/LevelProgress";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleLeftRightImage } from "../../com/pickgliss/ui/image/ScaleLeftRightImage";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class VipLevelProgress extends LevelProgress {
  declare _backBG$VipLevelProgress: ScaleLeftRightImage;

  constructor() {
    super();
  }

  set progressLabelTextFormatStyle(param1: string) {
    this._progressLabel.textFormatStyle = param1;
  }

  set progressLabelFilterString(param1: string) {
    this._progressLabel.filterString = param1;
  }

  initView(): void {
    this._thuck = ComponentFactory.Instance.creatComponentByStylename("VIP.thunck");
    this.addChildAt(this._thuck, 0);
    this._backBG$VipLevelProgress = ComponentFactory.Instance.creatComponentByStylename("VIP.LeveLBG");
    this.addChildAt(this._backBG$VipLevelProgress, 0);
    this._graphics_thuck = ComponentFactory.Instance.creatComponentByStylename("VIP.thuckBitData").getBitmapdata();
    this._progressLabel = ComponentFactory.Instance.creatComponentByStylename("vipLevelProgressTxt");
    this.addChild(this._progressLabel);
  }

  drawProgress(): void {
    var _loc1_: number = this._value / this._max > 1 ? Number(Number(1)) : Number(Number(this._value / this._max));
    var _loc2_: Graphics = this._thuck.graphics;
    _loc2_.clear();
    if (_loc1_ >= 0) {
      this._progressLabel.text = Math.floor(_loc1_ * 10000) / 100 + "%";
      _loc2_.beginBitmapFill(this._graphics_thuck);
      _loc2_.drawRect(0, 0, this._width * _loc1_, this._height - 8);
      _loc2_.endFill();
    }
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._backBG$VipLevelProgress);
    this._backBG$VipLevelProgress = null;
  }

}
$class(VipLevelProgress, "vip.view.VipLevelProgress", {
  fields(this: VipLevelProgress) {
    this._backBG$VipLevelProgress ??= null;
  },
  describe: "a:progressLabelTextFormatStyle:String:writeonly;a:progressLabelFilterString:String:writeonly",
});
