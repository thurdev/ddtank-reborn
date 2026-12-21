// Gerado de `ddt/view/tips/WinRate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class WinRate extends Sprite {
  declare _win: number;
  declare _total: number;
  declare _bg: Bitmap;
  declare rate_txt: FilterFrameText;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._win = param1;
    this._total = param2;
    this.init();
    this.setRate(this._win, this._total);
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("asset.core.leveltip.WinRateBg");
    this.rate_txt = ComponentFactory.Instance.creat("core.WinRateTxt");
    this.addChild(this._bg);
    this.addChild(this.rate_txt);
  }

  setRate(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._win = param1;
    this._total = param2;
    var _loc3_: number = this._total > 0 ? Number(Number(this._win / this._total * 100)) : Number(Number(0));
    this.rate_txt.text = _loc3_.toFixed(2) + "%";
  }

  dispose(): void {
    if (this.rate_txt) {
      ObjectUtils.disposeObject(this.rate_txt);
    }
    this.rate_txt = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WinRate, "ddt.view.tips.WinRate", {
  implements: [Disposeable],
  fields(this: WinRate) {
    this._win ??= 0;
    this._total ??= 0;
    this._bg ??= null;
    this.rate_txt ??= null;
  },
});
