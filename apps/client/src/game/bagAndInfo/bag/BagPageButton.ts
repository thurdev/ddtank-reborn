// Gerado de `bagAndInfo/bag/BagPageButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { IPageChange } from "../../ddt/interfaces/IPageChange";
import { BagAndInfoManager } from "../BagAndInfoManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import type { DragEffect } from "../cell/DragEffect";

export class BagPageButton extends BaseButton {
  constructor() {
    super();
  }

  drawStop(param1: DragEffect): void {
    BagAndInfoManager.Instance.dispatchEvent(new CellEvent("bagpage", param1));
  }

}
$class(BagPageButton, "bagAndInfo.bag.BagPageButton", {
  implements: [IPageChange],
});
