// Gerado de `store/view/strength/StrengthStone.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { StoneCell } from "../../StoneCell";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { StrengthSelectNumAlertFrame } from "./StrengthSelectNumAlertFrame";

export class StrengthStone extends StoneCell {
  declare _stoneType: string;
  declare _itemType: number;
  declare _aler: StrengthSelectNumAlertFrame;

  constructor(param1: any[], param2: number) {
    param2 |= 0;
    super(param1, param2);
  }

  set itemType(param1: number) {
    param1 |= 0;
    this._itemType = param1;
  }

  get itemType(): number {
    return this._itemType;
  }

  get stoneType(): string {
    return this._stoneType;
  }

  set stoneType(param1: string) {
    this._stoneType = param1;
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.STOREBAG && this.info != null) {
      return;
    }
    if (this._types.indexOf(_loc2_.Property1) == -1) {
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (this._stoneType == "" || this._stoneType == _loc2_.Property1) {
        this._stoneType = _loc2_.Property1;
        if (_loc2_.Count == 1) {
          SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        }
        else {
          this.showNumAlert(_loc2_, this.index);
        }
        DragManager.acceptDrag(this, DragEffect.NONE);
        this.reset();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
      }
    }
  }

  showNumAlert(param1: InventoryItemInfo, param2: number): void {
    param2 |= 0;
    if (this._stoneType == "35" || this._stoneType == "2") {
      this._aler = ComponentFactory.Instance.creat("ddtstore.StrengthSelectNumAlertFrame");
      this._aler.addExeFunction($m(this, "sellFunction"), $m(this, "notSellFunction"));
      this._aler.goodsinfo = param1;
      this._aler.index = param2;
      this._aler.show(param1.Count);
    }
    else if (this._stoneType == "45") {
      this._aler = ComponentFactory.Instance.creat("store.view.exalt.exaltSelectNumAlertFrame");
      this._aler.addExeFunction($m(this, "sellFunction"), $m(this, "notSellFunction"));
      this._aler.goodsinfo = param1;
      this._aler.index = param2;
      this._aler.show(param1.Count);
    }
  }

  sellFunction(param1: number, param2: InventoryItemInfo, param3: number): void {
    param1 |= 0; param3 |= 0;
    SocketManager.Instance.out.sendMoveGoods(param2.BagType, param2.Place, BagInfo.STOREBAG, param3, param1, true);
    if (this._aler) {
      this._aler.dispose();
    }
    if (this._aler && this._aler.parent) {
      this.removeChild(this._aler);
    }
    this._aler = null;
  }

  notSellFunction(): void {
    if (this._aler) {
      this._aler.dispose();
    }
    if (this._aler && this._aler.parent) {
      this.removeChild(this._aler);
    }
    this._aler = null;
  }

  reset(): void {
    this._stoneType = "";
    this._itemType = -1;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(StrengthStone, "store.view.strength.StrengthStone", {
  fields(this: StrengthStone) {
    this._stoneType = "";
    this._itemType = -1;
    this._aler ??= null;
  },
  describe: "a:itemType:int:readwrite;a:stoneType:String:readwrite",
});
