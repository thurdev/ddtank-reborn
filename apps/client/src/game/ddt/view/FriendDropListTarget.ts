// Gerado de `ddt/view/FriendDropListTarget.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SimpleDropListTarget } from "../../com/pickgliss/ui/controls/SimpleDropListTarget";

export class FriendDropListTarget extends SimpleDropListTarget {
  constructor() {
    super();
  }

  setValue(param1: any): void {
    if (param1) {
      this.text = param1.NickName;
    }
  }

}
$class(FriendDropListTarget, "ddt.view.FriendDropListTarget");
