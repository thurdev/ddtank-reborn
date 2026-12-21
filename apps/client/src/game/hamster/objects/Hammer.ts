// Gerado de `hamster/objects/Hammer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $cls, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class Hammer extends Sprite {
  declare _asset: MovieClip;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._asset = (new ($cls("asset.hamster.HammerAsset"))().getChildAt(0) as MovieClip);
    this._asset.stop();
    this.addChild(this._asset);
    this.x = this.mouseX;
    this.y = this.mouseY;
  }

  attack(): void {
    if (Boolean(this._asset)) {
      this._asset.gotoAndPlay("attack");
    }
  }

  dispose(): void {
    if (Boolean(this._asset)) {
      ObjectUtils.disposeObject(this._asset);
    }
    this._asset = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(Hammer, "hamster.objects.Hammer", {
  implements: [Disposeable],
  fields(this: Hammer) {
    this._asset ??= null;
  },
});
