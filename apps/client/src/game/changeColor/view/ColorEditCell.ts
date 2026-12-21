// Gerado de `changeColor/view/ColorEditCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../bagAndInfo/cell/LinkedBagCell";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class ColorEditCell extends LinkedBagCell {
  constructor(param1: Sprite) {
    super(param1);
    this.DoubleClickEnabled = false;
  }

  onMouseClick(param1: MouseEvent): void {
    if (this.itemInfo != null) {
      SoundManager.instance.play("008");
      if (this._bagCell.itemInfo && this._bagCell.itemInfo.lock) {
        if (this._bagCell.itemInfo.BagType == 0) {
          PlayerManager.Instance.Self.Bag.unlockItem(this._bagCell.itemInfo);
        }
        else {
          PlayerManager.Instance.Self.PropBag.unlockItem(this._bagCell.itemInfo);
        }
      }
      this.bagCell.locked = false;
      this.bagCell = null;
    }
  }

  onMouseOver(param1: MouseEvent): void {
  }

  onMouseOut(param1: MouseEvent): void {
  }

}
$class(ColorEditCell, "changeColor.view.ColorEditCell");
