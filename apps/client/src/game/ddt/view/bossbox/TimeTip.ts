// Gerado de `ddt/view/bossbox/TimeTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TransformableComponent } from "../../../com/pickgliss/ui/core/TransformableComponent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class TimeTip extends TransformableComponent {
  declare _closeBox: Sprite;
  declare _delayText: Sprite;

  constructor() {
    super();
  }

  setView(param1: Sprite, param2: Sprite): void {
    this._closeBox = param1;
    this._delayText = param2;
    this.addChild(this._closeBox);
    this.addChild(this._delayText);
  }

  get closeBox(): Sprite {
    return this._closeBox;
  }

  get delayText(): Sprite {
    return this._delayText;
  }

  dispose(): void {
    super.dispose();
    if (this._closeBox) {
      ObjectUtils.disposeObject(this._closeBox);
    }
    this._closeBox = null;
    if (this._delayText) {
      ObjectUtils.disposeObject(this._delayText);
    }
    this._delayText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimeTip, "ddt.view.bossbox.TimeTip", {
  fields(this: TimeTip) {
    this._closeBox ??= null;
    this._delayText ??= null;
  },
  describe: "a:closeBox:flash.display::Sprite:readonly;a:delayText:flash.display::Sprite:readonly",
});
