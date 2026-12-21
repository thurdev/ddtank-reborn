// Gerado de `email/view/EmaillBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../bagAndInfo/cell/LinkedBagCell";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { DragManager } from "../../ddt/manager/DragManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class EmaillBagCell extends LinkedBagCell {
  constructor() {
    super(null);
    this._bg.alpha = 0;
  }

  dragDrop(effect: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var info: InventoryItemInfo = $as(effect.data, InventoryItemInfo);
    if (info && effect.action == DragEffect.MOVE) {
      effect.action = DragEffect.NONE;
      if (info.IsBinds) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.EmaillIIBagCell.isBinds"));
      }
      else if (info.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.EmaillIIBagCell.RemainDate"));
      }
      else {
        this.bagCell = $as(effect.source, BagCell);
        effect.action = DragEffect.LINK;
      }
      DragManager.acceptDrag(this);
    }
  }

  onMouseOver(evt: MouseEvent): void {
    this.buttonMode = true;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(EmaillBagCell, "email.view.EmaillBagCell");
