// Gerado de `inviteFriends/view/InviteFriendItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class InviteFriendItemCell extends BagCell {
  declare count: number;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, ComponentFactory.Instance.creatBitmap("inviteFriends.view.rewardCellBgAsset"), false);
  }

  updateCount(): void {
    if (this._tbxCount) {
      if (this.info && this.count > 1) {
        this._tbxCount.text = String(this.count);
        this._tbxCount.visible = true;
        this.addChild(this._tbxCount);
      }
      else {
        this._tbxCount.visible = false;
      }
    }
  }

}
$class(InviteFriendItemCell, "inviteFriends.view.InviteFriendItemCell", {
  fields(this: InviteFriendItemCell) {
    this.count ??= 0;
  },
  describe: "v:count:int",
});
