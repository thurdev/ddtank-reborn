// Gerado de `ddt/view/bossbox/VipBoxAwardsCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BoxAwardsCell } from "./BoxAwardsCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";

export class VipBoxAwardsCell extends BoxAwardsCell {
  constructor() {
    super();
  }

  initII(): void {
    var _loc1_: any = ComponentFactory.Instance.creat("asset.vip.cellBG");
    this.addChild(_loc1_);
    this._itemName = ComponentFactory.Instance.creat("roulette.GoodsCellName");
    this._itemName.mouseEnabled = false;
    this._itemName.multiline = true;
    this._itemName.wordWrap = true;
    this.addChild(this._itemName);
    this.count_txt = ComponentFactory.Instance.creat("bossbox.boxCellCount");
    this.addChild(this.count_txt);
  }

}
$class(VipBoxAwardsCell, "ddt.view.bossbox.VipBoxAwardsCell");
