// Gerado de `store/view/fusion/AccessoryFrameII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { Shape } from "@ddt/flash/display/Shape";
import { AccessoryDragInArea } from "./AccessoryDragInArea";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { AccessoryItemCell } from "./AccessoryItemCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { StoreIIEvent } from "../../events/StoreIIEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class AccessoryFrameII extends Frame {
  declare _list: SimpleTileList;
  declare _bg: Shape;
  declare _items: any[];
  declare _area: AccessoryDragInArea;

  constructor() {
    super();
    this.initII();
  }

  initII(): void {
    this.titleText = LanguageMgr.GetTranslation("store.view.fusion.AccessoryFrame.add");
    this._bg = new Shape();
    this._bg.graphics.lineStyle(1, 16777215);
    this._bg.graphics.beginFill(7760227, 1);
    this._bg.graphics.drawRect(0, 0, 224, 172);
    this._bg.graphics.endFill();
    this.addToContent(this._bg);
    this._list = new SimpleTileList(3);
    this.addToContent(this._list);
    this._items = new Array();
    this.initList();
  }

  initList(): void {
    var _loc2_: Bitmap = null;
    var _loc3_: AccessoryItemCell = null;
    this.clearList();
    var _loc1_: number = 5;
    while (_loc1_ < 11) {
      _loc2_ = ComponentFactory.Instance.creatBitmap("asset.store.FusionGoodsiBG");
      _loc3_ = new AccessoryItemCell(_loc1_);
      _loc3_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items.push(_loc3_);
      this._list.addChild(_loc2_);
      _loc1_++;
    }
    this._area = new AccessoryDragInArea(this._items);
    this._list.parent.addChildAt(this._area, 0);
  }

  __itemInfoChange(param1: Event): void {
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.ITEM_CLICK));
  }

  clearList(): void {
    var _loc2_: AccessoryItemCell = null;
    this._list.disposeAllChildren();
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      _loc2_ = $as(this._items[_loc1_], AccessoryItemCell);
      _loc2_.removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      _loc2_.dispose();
      _loc1_++;
    }
    this._items = new Array();
  }

  get isBinds(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      if (this._items[_loc1_] && this._items[_loc1_].info && this._items[_loc1_].info.IsBinds) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  setItemInfo(param1: number, param2: ItemTemplateInfo): void {
    param1 |= 0;
    this._items[param1 - 5].info = param2;
  }

  listEmpty(): void {
    var _loc2_: AccessoryItemCell = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      _loc2_ = $as(this._items[_loc1_], AccessoryItemCell);
      _loc1_++;
    }
  }

  show(): void {
  }

  hide(): void {
  }

  getCount(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (this._items[_loc2_] != null && this._items[_loc2_].info != null) {
        _loc1_++;
      }
      _loc2_++;
    }
    return _loc1_;
  }

  containsItem(param1: InventoryItemInfo): boolean {
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (this._items[_loc2_] != null && this._items[_loc2_].itemInfo == param1) {
        return true;
      }
      _loc2_++;
    }
    return false;
  }

  getAllAccessory(): any[] {
    var _loc3_: any[] = null;
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (this._items[_loc2_] != null && this._items[_loc2_].info != null) {
        _loc3_ = new Array();
        _loc3_.push(this._items[_loc2_].info.BagType);
        _loc3_.push(this._items[_loc2_].place);
        _loc1_.push(_loc3_);
      }
      _loc2_++;
    }
    return _loc1_;
  }

  dispose(): void {
    this.clearList();
    if (this._area) {
      ObjectUtils.disposeObject(this._area);
    }
    this._area = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AccessoryFrameII, "store.view.fusion.AccessoryFrameII", {
  fields(this: AccessoryFrameII) {
    this._list ??= null;
    this._bg ??= null;
    this._items ??= null;
    this._area ??= null;
  },
  describe: "a:isBinds:Boolean:readonly",
});
