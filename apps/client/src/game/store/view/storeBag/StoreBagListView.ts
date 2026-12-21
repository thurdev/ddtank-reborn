// Gerado de `store/view/storeBag/StoreBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { StoreBagEvent } from "../../events/StoreBagEvent";
import { UpdateItemEvent } from "../../events/UpdateItemEvent";
import { StoreBagCell } from "./StoreBagCell";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { StoreBagController } from "./StoreBagController";

export class StoreBagListView extends Sprite {
  declare _list: SimpleTileList;
  declare panel: ScrollPanel;
  declare _cells: DictionaryData;
  declare _bagdata: DictionaryData;
  declare _controller: StoreBagController;
  declare _bagType: number;
  declare beginGridNumber: number;

  static cellNum: number = 70;
  static readonly SMALLGRID: number = 21;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: number, param2: StoreBagController, param3: number): void {
    param1 |= 0; param3 |= 0;
    this._bagType = param1;
    this._controller = param2;
    this.beginGridNumber = param3;
    this.init();
  }

  init(): void {
    this.createPanel();
    this._list = new SimpleTileList(7);
    this._list.vSpace = 0;
    this._list.hSpace = 0;
    this.panel.setView(this._list);
    this.panel.invalidateViewport();
    this.createCells();
  }

  createPanel(): void {
    this.panel = ComponentFactory.Instance.creat("store.bagEquipScrollPanel");
    this.addChild(this.panel);
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.vScrollProxy = ScrollPanel.ON;
  }

  createCells(): void {
    this._cells = new DictionaryData();
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    param1.stopImmediatePropagation();
    if (($as(param1.currentTarget, BagCell)).info != null) {
      if (($as(param1.currentTarget, BagCell)).info != null) {
        this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, param1.currentTarget, true));
        SoundManager.instance.play("008");
      }
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (param1.currentTarget) {
      this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, param1.currentTarget));
    }
  }

  __cellChanged(param1: Event): void {
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  __cellClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
  }

  getCellByPlace(param1: number): BagCell {
    param1 |= 0;
    return this._cells.get(param1);
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    if (param2 == null) {
      if (this._cells && this._cells.get(String(param1))) {
        this._cells.get(String(param1)).info = null;
      }
      return;
    }
    if (param2.Count == 0) {
      if (this._cells && this._cells.get(String(param1))) {
        this._cells.get(String(param1)).info = null;
      }
    }
    else if (this._cells.get(String(param1))) {
      this._cells.get(String(param1)).info = param2;
    }
    else {
      this._appendCell(param1);
      this._cells.get(String(param1)).info = param2;
    }
  }

  setData(param1: DictionaryData): void {
    var _loc2_: any = null;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(DictionaryEvent.ADD, $m(this, "__addGoods"));
      this._bagdata.removeEventListener(StoreBagEvent.REMOVE, $m(this, "__removeGoods"));
      this._bagdata.removeEventListener(UpdateItemEvent.UPDATEITEMEVENT, $m(this, "__updateGoods"));
    }
    this._bagdata = param1;
    this.addGrid(param1);
    if (param1) {
      for (_loc2_ of $keys(param1)) {
        if (this._cells.get(_loc2_) != null) {
          this._cells.get(_loc2_).info = param1.get(_loc2_);
        }
      }
    }
    this._bagdata.addEventListener(DictionaryEvent.ADD, $m(this, "__addGoods"));
    this._bagdata.addEventListener(StoreBagEvent.REMOVE, $m(this, "__removeGoods"));
    this._bagdata.addEventListener(UpdateItemEvent.UPDATEITEMEVENT, $m(this, "__updateGoods"));
    this.updateScrollBar();
  }

  addGrid(param1: DictionaryData): void {
    var _loc3_: any = null;
    var _loc4_: number = 0;
    this._cells.clear();
    this._list.disposeAllChildren();
    var _loc2_: number = 0;
    for (_loc3_ of $keys(param1)) {
      _loc2_++;
    }
    _loc4_ = (int((_loc2_ - 1) / 7) + 1) * 7;
    _loc4_ = _loc4_ < this.beginGridNumber ? int(int(this.beginGridNumber)) : int(int(_loc4_));
    this._list.beginChanges();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      this.createCell(_loc5_);
      _loc5_++;
    }
    this._list.commitChanges();
    this.invalidatePanel();
  }

  createCell(param1: number): void {
    param1 |= 0;
    var _loc2_: StoreBagCell = new StoreBagCell(param1);
    _loc2_.bagType = this._bagType;
    _loc2_.tipDirctions = "7,5,2,6,4,1";
    _loc2_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    _loc2_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(_loc2_);
    _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
    _loc2_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
    this._cells.add(_loc2_.place, _loc2_);
    this._list.addChild(_loc2_);
  }

  _appendCell(param1: number): void {
    param1 |= 0;
    var _loc2_: number = param1;
    while (_loc2_ < param1 + 7) {
      this.createCell(_loc2_);
      _loc2_++;
    }
  }

  updateScrollBar(param1: boolean = true): void {
  }

  __addGoods(param1: DictionaryEvent): void {
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    var _loc3_: number = 0;
    while (_loc3_ < 70) {
      if (this._bagdata.get(_loc3_) == _loc2_) {
        this.setCellInfo(_loc3_, _loc2_);
        break;
      }
      _loc3_++;
    }
    this.updateScrollBar();
  }

  checkShouldAutoLink(param1: InventoryItemInfo): boolean {
    if (this._controller.model.NeedAutoLink <= 0) {
      return false;
    }
    if (param1.TemplateID == EquipType.LUCKY || param1.TemplateID == EquipType.SYMBLE || param1.TemplateID == EquipType.STRENGTH_STONE4 || param1.StrengthenLevel >= 10) {
      return true;
    }
    return false;
  }

  __removeGoods(param1: StoreBagEvent): void {
    this._cells.get(param1.pos).info = null;
    this.updateScrollBar(false);
  }

  __updateGoods(param1: UpdateItemEvent): void {
    this._cells.get(param1.pos).info = $as(param1.item, InventoryItemInfo);
    this.updateScrollBar(false);
  }

  getCellByPos(param1: number): BagCell {
    param1 |= 0;
    return this._cells.get(param1);
  }

  invalidatePanel(): void {
    this.panel.invalidateViewport();
  }

  dispose(): void {
    var _loc1_: BagCell = null;
    this._controller = null;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(DictionaryEvent.ADD, $m(this, "__addGoods"));
      this._bagdata.removeEventListener(StoreBagEvent.REMOVE, $m(this, "__removeGoods"));
      this._bagdata.removeEventListener(UpdateItemEvent.UPDATEITEMEVENT, $m(this, "__updateGoods"));
      this._bagdata = null;
    }
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc1_.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.disableDoubleClick(_loc1_);
      _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      _loc1_.removeEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      ObjectUtils.disposeObject(_loc1_);
    }
    this._cells.clear();
    DoubleClickManager.Instance.clearTarget();
    this._list.disposeAllChildren();
    this._list = null;
    this._cells = null;
    if (this.panel) {
      ObjectUtils.disposeObject(this.panel);
    }
    this.panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreBagListView, "store.view.storeBag.StoreBagListView", {
  implements: [Disposeable],
  fields(this: StoreBagListView) {
    this._list ??= null;
    this.panel ??= null;
    this._cells ??= null;
    this._bagdata ??= null;
    this._controller ??= null;
    this._bagType ??= 0;
    this.beginGridNumber ??= 0;
  },
});
