// Gerado de `petsBag/view/PetNumberSelecter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { NumberSelecter } from "../../com/pickgliss/ui/controls/NumberSelecter";
import { Point } from "@ddt/flash/geom/Point";

export class PetNumberSelecter extends NumberSelecter {
  constructor() {
    super();
  }

  set valueLimit(param1: string) {
    var _loc2_: any[] = param1.split(",");
    this._valueLimit = new Point(_loc2_[0], _loc2_[1]);
    this.currentValue = this._valueLimit.y;
  }

}
$class(PetNumberSelecter, "petsBag.view.PetNumberSelecter", {
  describe: "a:valueLimit:String:writeonly",
});
