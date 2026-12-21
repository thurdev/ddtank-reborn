// Gerado de `latentEnergy/LatentEnergyBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $keys, $m, $pre } from "@ddt/flash/as3";
import { BagListView } from "../bagAndInfo/bag/BagListView";
import { BagInfo } from "../ddt/data/BagInfo";
import { LatentEnergyManager } from "./LatentEnergyManager";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LatentEnergyEquipListCell } from "./LatentEnergyEquipListCell";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { CellEvent } from "../ddt/events/CellEvent";
import { BagEvent } from "../ddt/events/BagEvent";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { ICell } from "../ddt/interfaces/ICell";
import type { LatentEnergyEvent } from "./LatentEnergyEvent";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { BagCell } from "../bagAndInfo/cell/BagCell";

export class LatentEnergyBagListView extends BagListView {
  declare _autoExpandV: boolean;

  constructor(param1: number, param2: number = 7, param3: number = 49, param4: boolean = false) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var $pre__autoExpandV: boolean = false;
    $pre__autoExpandV = param4;
    super(...$pre(new.target, { "_autoExpandV": $pre__autoExpandV }, [param1, param2, param3]) as [any, any, any]);
    if (param1 == BagInfo.EQUIPBAG) {
      LatentEnergyManager.instance.addEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
      LatentEnergyManager.instance.addEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    }
    else {
      LatentEnergyManager.instance.addEventListener(LatentEnergyManager.ITEM_MOVE, $m(this, "equipMoveHandler"));
      LatentEnergyManager.instance.addEventListener(LatentEnergyManager.ITEM_MOVE2, $m(this, "equipMoveHandler2"));
    }
  }

  createCells(): void {
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    var _loc1_: number = 0;
    while (_loc1_ < this._cellNum) {
      this.addCell(_loc1_);
      _loc1_++;
    }
  }

  addCell(param1: number): void {
    param1 |= 0;
    var _loc2_: LatentEnergyEquipListCell = this.createBagCell(param1);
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
  }

  createBagCell(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true): LatentEnergyEquipListCell {
    param1 |= 0;
    var _loc4_: LatentEnergyEquipListCell = new LatentEnergyEquipListCell(param1, param2, param3);
    this.fillTipProp(_loc4_);
    return _loc4_;
  }

  fillTipProp(param1: ICell): void {
    param1.tipDirctions = "7,6,2,1,5,4,0,3,6";
    param1.tipGapV = 10;
    param1.tipGapH = 10;
    param1.tipStyle = "core.GoodsTip";
  }

  equipMoveHandler(param1: LatentEnergyEvent): void {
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

  equipMoveHandler2(param1: LatentEnergyEvent): void {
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
    var _loc3_: any = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    if (this._bagdata == param1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
    }
    this.clearDataCells();
    this._bagdata = param1;
    if (this.autoExpandV && this._cellVec.length < this._bagdata.items.length) {
      _loc4_ = this._bagdata.items.length - this._cellVec.length;
      _loc5_ = this._cellVec.length;
      _loc6_ = 0;
      if (this._bagdata.items.length % 7 > 0) {
        _loc6_ = 7 - this._bagdata.items.length % 7;
      }
      _loc7_ = _loc5_;
      while (_loc7_ < _loc5_ + _loc4_ + _loc6_) {
        this.addCell(_loc7_);
        _loc7_++;
      }
      this._cellNum = this._cellVec.length;
    }
    var _loc2_: number = 0;
    for (_loc3_ of $keys(this._bagdata.items)) {
      if (this._cells.get(_loc2_) != null) {
        this._bagdata.items.get(_loc3_).isMoveSpace = true;
        this._cells.get(_loc2_).info = this._bagdata.items.get(_loc3_);
      }
      _loc2_++;
    }
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
  }

  get autoExpandV(): boolean {
    return this._autoExpandV;
  }

  set autoExpandV(param1: boolean) {
    this._autoExpandV = param1;
  }

  dispose(): void {
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.ITEM_MOVE, $m(this, "equipMoveHandler"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.ITEM_MOVE2, $m(this, "equipMoveHandler2"));
    super.dispose();
  }

}
$class(LatentEnergyBagListView, "latentEnergy.LatentEnergyBagListView", {
  fields(this: LatentEnergyBagListView) {
    this._autoExpandV ??= false;
  },
  describe: "a:autoExpandV:Boolean:readwrite",
});
