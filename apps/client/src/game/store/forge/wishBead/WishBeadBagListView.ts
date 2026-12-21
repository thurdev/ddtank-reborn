// Gerado de `store/forge/wishBead/WishBeadBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $sort, $class, $each, $keys, $m } from "@ddt/flash/as3";
import { BagListView } from "../../../bagAndInfo/bag/BagListView";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { WishBeadManager } from "./WishBeadManager";
import { WishBeadEquipListCell } from "./WishBeadEquipListCell";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { BagEvent } from "../../../ddt/events/BagEvent";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { ICell } from "../../../ddt/interfaces/ICell";
import type { WishBeadEvent } from "./WishBeadEvent";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";

export class WishBeadBagListView extends BagListView {
  constructor(param1: number, param2: number = 7, param3: number = 49) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
    if (param1 == BagInfo.EQUIPBAG) {
      WishBeadManager.instance.addEventListener(WishBeadManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
      WishBeadManager.instance.addEventListener(WishBeadManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    }
    else {
      WishBeadManager.instance.addEventListener(WishBeadManager.ITEM_MOVE, $m(this, "equipMoveHandler"));
      WishBeadManager.instance.addEventListener(WishBeadManager.ITEM_MOVE2, $m(this, "equipMoveHandler2"));
    }
  }

  createCells(): void {
    var _loc2_: WishBeadEquipListCell = null;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    var _loc1_: number = 0;
    while (_loc1_ < this._cellNum) {
      _loc2_ = this.createBagCell(_loc1_);
      _loc2_.mouseOverEffBoolean = false;
      this.addChild(_loc2_);
      _loc2_.bagType = this._bagType;
      _loc2_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_cellOverEff"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_cellOutEff"));
      _loc2_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.enableDoubleClick(_loc2_);
      _loc2_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      this._cells.set(_loc2_.place, _loc2_);
      this._cellVec.push(_loc2_);
      _loc1_++;
    }
  }

  createBagCell(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true): WishBeadEquipListCell {
    param1 |= 0;
    var _loc4_: WishBeadEquipListCell = new WishBeadEquipListCell(param1, param2, param3);
    this.fillTipProp(_loc4_);
    return _loc4_;
  }

  fillTipProp(param1: ICell): void {
    param1.tipDirctions = "7,6,2,1,5,4,0,3,6";
    param1.tipGapV = 10;
    param1.tipGapH = 10;
    param1.tipStyle = "core.GoodsTip";
  }

  equipMoveHandler(param1: WishBeadEvent): void {
    var _loc2_: InventoryItemInfo = param1.info;
    var _loc3_: number = 0;
    while (_loc3_ < this._cellNum) {
      if (this._cells.get(_loc3_).info == _loc2_) {
        this._cells.get(_loc3_).info = null;
        break;
      }
      _loc3_++;
    }
  }

  equipMoveHandler2(param1: WishBeadEvent): void {
    var _loc4_: BagCell = null;
    var _loc2_: InventoryItemInfo = param1.info;
    if (param1.moveType == 2) {
      for (_loc4_ of $each(this._cells)) {
        if (_loc4_.info == _loc2_) {
          return;
        }
      }
    }
    var _loc3_: number = 0;
    while (_loc3_ < this._cellNum) {
      if (!this._cells.get(_loc3_).info) {
        this._cells.get(_loc3_).info = _loc2_;
        break;
      }
      _loc3_++;
    }
  }

  setData(param1: BagInfo): void {
    var _loc4_: any = null;
    var _loc5_: string = null;
    if (this._bagdata == param1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
    }
    this.clearDataCells();
    this._bagdata = param1;
    var _loc2_: number = 0;
    var _loc3_: any[] = new Array();
    for (_loc4_ of $keys(this._bagdata.items)) {
      _loc3_.push(_loc4_);
    }
    $sort(_loc3_, Array.NUMERIC);
    for (_loc5_ of $each(_loc3_)) {
      if (this._cells.get(_loc2_) != null) {
        if (this._bagdata.items.get(_loc5_).BagType == 0 && this._bagdata.items.get(_loc5_).Place < 17) {
          this._cells.get(_loc2_).isUsed = true;
        }
        else {
          this._cells.get(_loc2_).isUsed = false;
        }
        this._bagdata.items.get(_loc5_).isMoveSpace = true;
        this._cells.get(_loc2_).info = this._bagdata.items.get(_loc5_);
      }
      _loc2_++;
    }
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
  }

  dispose(): void {
    WishBeadManager.instance.removeEventListener(WishBeadManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    WishBeadManager.instance.removeEventListener(WishBeadManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    WishBeadManager.instance.removeEventListener(WishBeadManager.ITEM_MOVE, $m(this, "equipMoveHandler"));
    WishBeadManager.instance.removeEventListener(WishBeadManager.ITEM_MOVE2, $m(this, "equipMoveHandler2"));
    super.dispose();
  }

}
$class(WishBeadBagListView, "store.forge.wishBead.WishBeadBagListView");
