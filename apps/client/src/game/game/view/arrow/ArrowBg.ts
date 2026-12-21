// Gerado de `game/view/arrow/ArrowBg.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ArrowSub } from "./ArrowSub";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ArrowBg extends Sprite {
  declare _bg: Bitmap;
  declare arrowSub: ArrowSub;
  declare _ruling: Bitmap;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.angle.back");
    this.addChild(this._bg);
    this.arrowSub = $as(ComponentFactory.Instance.creatCustomObject("asset.game.arrowSub"), ArrowSub);
    this.addChild(this.arrowSub);
    this._ruling = ComponentFactory.Instance.creatBitmap("asset.game.angle.dail");
    this.addChild(this._ruling);
  }

  dispose(): void {
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this.arrowSub.dispose();
    this.arrowSub = null;
    this.removeChild(this._ruling);
    this._ruling.bitmapData.dispose();
    this._ruling = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ArrowBg, "game.view.arrow.ArrowBg", {
  implements: [Disposeable],
  fields(this: ArrowBg) {
    this._bg ??= null;
    this.arrowSub ??= null;
    this._ruling ??= null;
  },
  describe: "v:arrowSub:game.view.arrow::ArrowSub",
});
