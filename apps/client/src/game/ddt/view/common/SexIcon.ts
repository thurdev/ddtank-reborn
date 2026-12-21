// Gerado de `ddt/view/common/SexIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class SexIcon extends Sprite {
  declare _sexIcon: ScaleFrameImage;
  declare _sex: boolean;

  constructor(param1: boolean = true) {
    super();
    $init(this);
    this._sexIcon = ComponentFactory.Instance.creat("sex_icon");
    this._sexIcon.setFrame(!!param1 ? int(int(1)) : int(int(2)));
    this.addChild(this._sexIcon);
  }

  setSex(param1: boolean): void {
    this._sexIcon.setFrame(!!param1 ? int(int(2)) : int(int(1)));
  }

  set size(param1: number) {
    param1 = +param1;
    this._sexIcon.scaleX = this._sexIcon.scaleY = param1;
  }

  dispose(): void {
    if (this._sexIcon) {
      this._sexIcon.dispose();
      this._sexIcon = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SexIcon, "ddt.view.common.SexIcon", {
  implements: [Disposeable],
  fields(this: SexIcon) {
    this._sexIcon ??= null;
    this._sex ??= false;
  },
  describe: "a:size:Number:writeonly",
});
