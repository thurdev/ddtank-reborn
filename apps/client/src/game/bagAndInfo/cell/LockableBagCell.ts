// Gerado de `bagAndInfo/cell/LockableBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BagCell } from "./BagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class LockableBagCell extends BagCell {
  declare _lockDisplayObject: DisplayObject;
  declare _cellLocked: boolean;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, param4, param5);
    this._cellLocked = false;
    this.mouseChildren = false;
    this._isShowIsUsedBitmap = true;
  }

  get lockDisplayObject(): DisplayObject {
    return this._lockDisplayObject;
  }

  set lockDisplayObject(param1: DisplayObject) {
    this._lockDisplayObject = param1;
  }

  get cellLocked(): boolean {
    return this._cellLocked;
  }

  set cellLocked(param1: boolean) {
    this._cellLocked = param1;
    if (this._lockDisplayObject == null) {
      return;
    }
    if (param1 == true) {
      this.addChild(this._lockDisplayObject);
    }
    else {
      this._lockDisplayObject.parent && this.removeChild(this._lockDisplayObject);
    }
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (param1 == null) {
      this.cellLocked = false;
    }
    else {
      this.cellLocked = ($as(param1, InventoryItemInfo)).cellLocked;
    }
  }

}
$class(LockableBagCell, "bagAndInfo.cell.LockableBagCell", {
  fields(this: LockableBagCell) {
    this._lockDisplayObject ??= null;
    this._cellLocked = false;
  },
  describe: "a:lockDisplayObject:flash.display::DisplayObject:readwrite;a:cellLocked:Boolean:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
