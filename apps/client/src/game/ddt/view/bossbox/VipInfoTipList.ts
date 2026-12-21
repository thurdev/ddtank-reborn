// Gerado de `ddt/view/bossbox/VipInfoTipList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { BoxVipTipsInfoCell } from "./BoxVipTipsInfoCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { ItemManager } from "../../manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { CellEvent } from "../../events/CellEvent";

export class VipInfoTipList extends Sprite {
  declare _goodsList: any[];
  declare _list: SimpleTileList;
  declare _cells: BoxVipTipsInfoCell[];
  declare _currentCell: BoxVipTipsInfoCell;

  constructor() {
    super();
    $init(this);
    this.initList();
  }

  get currentCell(): BoxVipTipsInfoCell {
    return this._currentCell;
  }

  initList(): void {
    this._list = new SimpleTileList(2);
  }

  showForVipAward(param1: any[]): void {
    var _loc2_: number = 0;
    var _loc3_: BoxVipTipsInfoCell = null;
    if (!param1 || param1.length < 1) {
      return;
    }
    this._goodsList = param1;
    this._cells = [];
    this._list.dispose();
    this._list = new SimpleTileList(this._goodsList.length);
    this._list.vSpace = 12;
    this._list.hSpace = 120;
    this._list.beginChanges();
    _loc2_ = 0;
    while (_loc2_ < this._goodsList.length) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("bossbox.BoxVipTipsInfoCell");
      _loc3_.info = $as(this._goodsList[_loc2_], ItemTemplateInfo);
      _loc3_.itemName = ($as(this._goodsList[_loc2_], ItemTemplateInfo)).Name;
      _loc3_.isSelect = this.isCanSelect(_loc2_);
      if (this.isCanSelect(_loc2_)) {
        this._currentCell = _loc3_;
      }
      this._list.addChild(_loc3_);
      this._cells.push(_loc3_);
      _loc2_++;
    }
    this._list.commitChanges();
    this.addChild(this._list);
  }

  isCanSelect(param1: number): boolean {
    param1 |= 0;
    var _loc2_: boolean = false;
    switch (param1) {
      case 0:
        _loc2_ = true;
        break;
      case 1:
        _loc2_ = false;
    }
    return _loc2_;
  }

  __cellClick(param1: CellEvent): void {
    this._currentCell = $as(param1.data, BoxVipTipsInfoCell);
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  dispose(): void {
    var _loc1_: BoxVipTipsInfoCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.dispose();
    }
    this._cells.splice(0, this._cells.length);
    this._cells = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VipInfoTipList, "ddt.view.bossbox.VipInfoTipList", {
  implements: [Disposeable],
  fields(this: VipInfoTipList) {
    this._goodsList ??= null;
    this._list ??= null;
    this._cells ??= null;
    this._currentCell ??= null;
  },
  describe: "a:currentCell:ddt.view.bossbox::BoxVipTipsInfoCell:readonly",
});
