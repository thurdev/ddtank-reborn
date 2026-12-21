// Gerado de `ddt/view/ExpMovie.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ExpMovie extends Sprite {
  declare _expText: FilterFrameText;
  declare _expUpAsset: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._expText = ComponentFactory.Instance.creatComponentByStylename("ExpMovie.expText");
    this._expUpAsset = ComponentFactory.Instance.creatBitmap("asset.expMovie.ExpUPAsset");
    this.addChild(this._expText);
    this.addChild(this._expUpAsset);
    this._expText.alpha = 0;
    this._expUpAsset.alpha = 0;
  }

  set exp(param1: number) {
    param1 |= 0;
    this._expText.text = param1.toString();
  }

  play(): void {
    this._expText.y = 0;
    this._expText.alpha = 0;
    TweenLite.to(this._expText, 0.4, { "y": -22, "alpha": 1, "onComplete": $m(this, "onOut") });
    this._expUpAsset.y = 28;
    this._expUpAsset.alpha = 0;
    TweenLite.to(this._expUpAsset, 0.4, { "y": 4, "alpha": 1, "delay": 0.2, "onComplete": $m(this, "onOut1") });
  }

  onOut(): void {
    TweenLite.to(this._expText, 0.4, { "y": -20, "alpha": 0, "delay": 1 });
  }

  onOut1(): void {
    TweenLite.to(this._expUpAsset, 0.4, { "y": 0, "alpha": 0, "delay": 0.9 });
  }

  dispose(): void {
    TweenLite.killTweensOf(this._expText);
    TweenLite.killTweensOf(this._expUpAsset);
    if (this._expText) {
      ObjectUtils.disposeObject(this._expText);
    }
    this._expText = null;
    if (this._expUpAsset) {
      ObjectUtils.disposeObject(this._expUpAsset);
    }
    this._expUpAsset = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpMovie, "ddt.view.ExpMovie", {
  implements: [Disposeable],
  fields(this: ExpMovie) {
    this._expText ??= null;
    this._expUpAsset ??= null;
  },
  describe: "a:exp:int:writeonly",
});
