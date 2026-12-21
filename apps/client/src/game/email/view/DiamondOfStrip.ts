// Gerado de `email/view/DiamondOfStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { DiamondBase } from "./DiamondBase";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class DiamondOfStrip extends DiamondBase {
  constructor() {
    super();
    this.countTxt.visible = false;
    this.diamondBg.visible = false;
  }

  update(): void {
    var annex: any = undefined;
    annex = undefined;
    annex = undefined;
    annex = this._info.getAnnexByIndex(this.index);
    if (annex && $is(annex, "String")) {
      this._cell.visible = false;
      this.centerMC.visible = true;
      this.mouseEnabled = true;
      if (annex == "gold") {
        this.centerMC.setFrame(3);
        this.countTxt.text = String(this._info.Gold);
      }
      else if (annex == "money") {
        this.centerMC.setFrame(2);
        this.countTxt.text = String(this._info.Money);
      }
      else if (annex == "gift") {
        this.centerMC.setFrame(6);
        this.countTxt.text = String(this._info.GiftToken);
      }
    }
    else if (annex) {
      this._cell.visible = true;
      this.centerMC.visible = false;
      this._cell.info = $as(annex, InventoryItemInfo);
      this.mouseEnabled = true;
    }
    else {
      this.centerMC.visible = true;
      this._cell.visible = false;
      if (this._info.IsRead) {
        this.centerMC.setFrame(5);
      }
      else {
        this.centerMC.setFrame(4);
      }
      this.mouseEnabled = false;
    }
  }

  dispose(): void {
    super.dispose();
  }

}
$class(DiamondOfStrip, "email.view.DiamondOfStrip");
