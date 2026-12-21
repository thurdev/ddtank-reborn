// Gerado de `com/pickgliss/ui/controls/FTextButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../ComponentFactory";
import type { SimpleBitmapButton } from "./SimpleBitmapButton";
import type { FilterFrameText } from "../text/FilterFrameText";

export class FTextButton extends Sprite {
  declare _btn: SimpleBitmapButton;
  declare _txt: FilterFrameText;
  declare id: number;

  constructor(param1: string, param2: string) {
    super();
    $init(this);
    this._btn = ComponentFactory.Instance.creatComponentByStylename(param1);
    this.addChild(this._btn);
    this._txt = ComponentFactory.Instance.creatComponentByStylename(param2);
    this._txt.text = "Recarregar";
    this._txt.selectable = false;
    this.addChild(this._txt);
  }

  setTxt(param1: string): void {
    this._txt.text = param1;
  }

}
$class(FTextButton, "com.pickgliss.ui.controls.FTextButton", {
  fields(this: FTextButton) {
    this._btn ??= null;
    this._txt ??= null;
    this.id ??= 0;
  },
  describe: "v:id:int",
});
