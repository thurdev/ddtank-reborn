// Gerado de `com/pickgliss/ui/controls/SelectedButtonGroup.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../core/Disposeable";
import { ISelectable } from "./ISelectable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";

export class SelectedButtonGroup extends EventDispatcher {
  declare _canUnSelect: boolean;
  declare _currentSelecetdIndex: number;
  declare _items: ISelectable[];
  declare _lastSelectedButton: ISelectable;
  declare _mutiSelectCount: number;

  constructor(param1: boolean = false, param2: number = 1) {
    param2 |= 0;
    super();
    $init(this);
    this._mutiSelectCount = param2;
    this._canUnSelect = param1;
    this._items = [];
  }

  length(): number {
    return this._items.length;
  }

  getItemByIndex(param1: number): ISelectable {
    param1 |= 0;
    return this._items[param1];
  }

  addSelectItem(param1: ISelectable): void {
    param1.addEventListener(MouseEvent.CLICK, $m(this, "__onItemClicked"));
    param1.autoSelect = false;
    this._items.push(param1);
  }

  dispose(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this.removeItemByIndex(0);
    }
    this._lastSelectedButton = null;
    this._items = null;
  }

  getSelectIndexByItem(param1: ISelectable): number {
    return this._items.indexOf(param1);
  }

  removeItemByIndex(param1: number): void {
    param1 |= 0;
    if (param1 != -1) {
      this._items[param1].removeEventListener(MouseEvent.CLICK, $m(this, "__onItemClicked"));
      ObjectUtils.disposeObject(this._items[param1]);
      this._items.splice(param1, 1);
    }
  }

  removeSelectItem(param1: ISelectable): void {
    var _loc2_: number = this._items.indexOf(param1);
    this.removeItemByIndex(_loc2_);
  }

  get selectIndex(): number {
    return this._items.indexOf(this._lastSelectedButton);
  }

  set selectIndex(param1: number) {
    param1 |= 0;
    var _loc2_: ISelectable = null;
    if (param1 == -1) {
      this._currentSelecetdIndex = param1;
      for (_loc2_ of $each(this._items)) {
        _loc2_.selected = false;
      }
      return;
    }
    var _loc3_: boolean = this._currentSelecetdIndex != param1;
    var _loc4_: ISelectable = this._items[param1];
    if (!_loc4_.selected) {
      if (this._lastSelectedButton && this.selectedCount == this._mutiSelectCount) {
        this._lastSelectedButton.selected = false;
      }
      _loc4_.selected = true;
      this._currentSelecetdIndex = param1;
      this._lastSelectedButton = _loc4_;
    }
    else if (this._canUnSelect) {
      _loc4_.selected = false;
    }
    if (_loc3_) {
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  get selectedCount(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (this._items[_loc2_].selected) {
        _loc1_++;
      }
      _loc2_++;
    }
    return _loc1_;
  }

  set selectedCount(param1: number) {
    param1 |= 0;
    this._mutiSelectCount = param1;
  }

  __onItemClicked(param1: MouseEvent): void {
    var _loc2_: ISelectable = $as(param1.currentTarget, ISelectable);
    this.selectIndex = this._items.indexOf(_loc2_);
  }

}
$class(SelectedButtonGroup, "com.pickgliss.ui.controls.SelectedButtonGroup", {
  implements: [Disposeable],
  fields(this: SelectedButtonGroup) {
    this._canUnSelect ??= false;
    this._currentSelecetdIndex ??= 0;
    this._items ??= null;
    this._lastSelectedButton ??= null;
    this._mutiSelectCount ??= 0;
  },
  describe: "a:selectIndex:int:readwrite;a:selectedCount:int:readwrite",
});
