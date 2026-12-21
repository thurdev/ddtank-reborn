// Gerado de `bagAndInfo/info/GlowPropButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { PropButton } from "./PropButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class GlowPropButton extends PropButton {
  declare _overGraphics: DisplayObject;

  constructor() {
    super();
    this.addEvent();
  }

  addChildren(): void {
    if (!this._back) {
      this._back = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.prop_up");
      this.addChild(this._back);
    }
    if (!this._overGraphics) {
      this._overGraphics = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.prop_over");
      this._overGraphics.visible = false;
      this.addChild(this._overGraphics);
    }
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
  }

  __onMouseRollover(param1: MouseEvent): void {
    this._overGraphics.visible = true;
  }

  __onMouseRollout(param1: MouseEvent): void {
    this._overGraphics.visible = false;
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._overGraphics) {
      ObjectUtils.disposeObject(this._overGraphics);
      this._overGraphics = null;
    }
    super.dispose();
  }

}
$class(GlowPropButton, "bagAndInfo.info.GlowPropButton", {
  fields(this: GlowPropButton) {
    this._overGraphics ??= null;
  },
});
