// Gerado de `cardSystem/view/ResetCardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { CardCell } from "../elements/CardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class ResetCardCell extends CardCell {
  constructor() {
    super(ComponentFactory.Instance.creatBitmap("asset.cardSystem.reset.CardBack"));
    this.setContentSize(98, 140);
  }

}
$class(ResetCardCell, "cardSystem.view.ResetCardCell");
