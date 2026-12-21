// Gerado de `roulette/LeftRouletteGlintView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class LeftRouletteGlintView extends Sprite {
  declare _pointArray: any[];
  declare _glintSp: MovieClip;

  constructor(param1: any[]) {
    super();
    $init(this);
    this.init();
    this._pointArray = param1;
  }

  init(): void {
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  showThreeCell(param1: number): void {
    param1 |= 0;
    var _loc2_: any[] = new Array(0, 60, 120, 180, 240, 300);
    if (param1 >= 0 && param1 <= 5) {
      if (this._glintSp == null) {
        this._glintSp = ComponentFactory.Instance.creat("asset.roulette.GlintAsset");
        this.addChild(this._glintSp);
      }
      this._glintSp.gotoAndPlay(1);
      this._glintSp.x = Number(this._pointArray[param1].x);
      this._glintSp.y = Number(this._pointArray[param1].y);
      this._glintSp.rotation = Number(_loc2_[param1]);
      this._glintSp.visible = true;
    }
  }

  stopGlint(): void {
    if (this._glintSp) {
      this._glintSp.gotoAndStop(1);
      this._glintSp.visible = false;
    }
  }

  dispose(): void {
    if (this._glintSp) {
      this.removeChild(this._glintSp);
    }
    this._glintSp = null;
  }

}
$class(LeftRouletteGlintView, "roulette.LeftRouletteGlintView", {
  implements: [Disposeable],
  fields(this: LeftRouletteGlintView) {
    this._pointArray ??= null;
    this._glintSp ??= null;
  },
});
