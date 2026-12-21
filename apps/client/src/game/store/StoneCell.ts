// Gerado de `store/StoneCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreCell } from "./StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { DragEffect } from "../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BaglockedManager } from "../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../ddt/data/BagInfo";
import { SocketManager } from "../ddt/manager/SocketManager";
import { DragManager } from "../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class StoneCell extends StoreCell {
  declare _types: any[];

  static readonly CONTENTSIZE: number = 62;
  static readonly PICPOS: number = 17;

  constructor(param1: any[], param2: number) {
    param2 |= 0;
    var _loc3_: Sprite = new Sprite();
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.BlankCellBG");
    _loc3_.addChild(_loc4_);
    super(_loc3_, param2);
    this._types = param1;
    this.setContentSize(StoneCell.CONTENTSIZE, StoneCell.CONTENTSIZE);
    this.PicPos = new Point(StoneCell.PICPOS, StoneCell.PICPOS);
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
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.CategoryID == 11 && this._types.indexOf(_loc2_.Property1) > -1 && _loc2_.getRemainDate() > 0) {
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1, false);
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
      }
    }
  }

  get types(): any[] {
    return this._types;
  }

  dispose(): void {
    this._types = null;
    super.dispose();
  }

}
$class(StoneCell, "store.StoneCell", {
  fields(this: StoneCell) {
    this._types ??= null;
  },
  describe: "a:types:Array:readonly",
});
