// Gerado de `fightLib/view/AwardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BoxAwardsCell } from "../../ddt/view/bossbox/BoxAwardsCell";

export class AwardCell extends BoxAwardsCell {
  constructor() {
    super();
  }

  set count(param1: number) {
    param1 |= 0;
    this.count_txt.parent.removeChild(this.count_txt);
    this.addChild(this.count_txt);
    if (param1 <= 1) {
      this.count_txt.text = "";
      return;
    }
    this.count_txt.text = String(param1);
  }

}
$class(AwardCell, "fightLib.view.AwardCell", {
  describe: "a:count:int:writeonly",
});
