// Gerado de `com/pickgliss/ui/controls/SimpleDropListTarget.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { FilterFrameText } from "../text/FilterFrameText";
import { IDropListTarget } from "./list/IDropListTarget";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SimpleDropListTarget extends FilterFrameText {
  constructor() {
    super();
  }

  setValue(param1: any): void {
    this.text = String(param1);
  }

  setCursor(param1: number): void {
    param1 |= 0;
    this.setSelection(param1, param1);
  }

  getValueLength(): number {
    return this.text.length;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(SimpleDropListTarget, "com.pickgliss.ui.controls.SimpleDropListTarget", {
  implements: [IDropListTarget],
});
