// Gerado de `com/pickgliss/ui/controls/SimpleBitmapButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "./BaseButton";
import { ComponentFactory } from "../ComponentFactory";
import { ComponentSetting } from "../ComponentSetting";

export class SimpleBitmapButton extends BaseButton {
  constructor() {
    super();
    this._frameFilter = ComponentFactory.Instance.creatFrameFilters(ComponentSetting.SIMPLE_BITMAP_BUTTON_FILTER);
  }

  set backStyle(param1: string) {
    if (param1 == this._backStyle) {
      return;
    }
    this._backStyle = param1;
    this.backgound = ComponentFactory.Instance.creat(param1);
    this._width = this._back.width;
    this._height = this._back.height;
    this.onPropertiesChanged(BaseButton.P_backStyle);
  }

  get backStyle(): any { return super.backStyle; }
}
$class(SimpleBitmapButton, "com.pickgliss.ui.controls.SimpleBitmapButton", {
  describe: "a:backStyle:String:writeonly",
});
