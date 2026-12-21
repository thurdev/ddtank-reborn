// Gerado de `cardSystem/view/cardEquip/CardEquipDragArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { CardInfo } from "../../data/CardInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { CardEquipView } from "./CardEquipView";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";

export class CardEquipDragArea extends Sprite {
  declare _view: CardEquipView;

  constructor(param1: CardEquipView) {
    super();
    $init(this);
    this._view = param1;
    this.init();
  }

  init(): void {
    this.graphics.beginFill(65280, 0);
    this.graphics.drawRect(-9, 6, 397, 257);
    this.graphics.endFill();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: DictionaryData = null;
    var _loc4_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    if (_loc2_) {
      if (_loc2_.templateInfo.Property8 == "1") {
        SocketManager.Instance.out.sendMoveCards(_loc2_.Place, 0);
        param1.action = DragEffect.NONE;
      }
      else {
        _loc3_ = PlayerManager.Instance.Self.cardEquipDic;
        _loc4_ = 1;
        while (_loc4_ < 5) {
          if ((_loc3_.get(_loc4_) == null || _loc3_.get(_loc4_).Count < 0) && this._view._equipCells[_loc4_].open) {
            SocketManager.Instance.out.sendMoveCards(_loc2_.Place, _loc4_);
            param1.action = DragEffect.NONE;
            break;
          }
          if (_loc4_ == 4) {
            SocketManager.Instance.out.sendMoveCards(_loc2_.Place, 1);
            param1.action = DragEffect.NONE;
          }
          _loc4_++;
        }
        DragManager.acceptDrag(this);
      }
    }
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardEquipDragArea, "cardSystem.view.cardEquip.CardEquipDragArea", {
  implements: [IAcceptDrag],
  fields(this: CardEquipDragArea) {
    this._view ??= null;
  },
});
