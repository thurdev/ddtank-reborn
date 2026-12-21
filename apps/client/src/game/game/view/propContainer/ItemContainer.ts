// Gerado de `game/view/propContainer/ItemContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { ItemCellView } from "../../../bagAndInfo/bag/ItemCellView";
import { ItemEvent } from "../../../ddt/events/ItemEvent";
import { PropItemView } from "../../../ddt/view/PropItemView";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PropInfo } from "../../../ddt/data/PropInfo";

export class ItemContainer extends SimpleTileList {
  declare list: any[];
  declare _ordinal: boolean;
  declare _clickAble: boolean;

  static USE_THREE: string = "use_threeSkill";
  static PLANE: number = 1;
  static THREE_SKILL: number = 2;
  static BOTH: number = 3;

  constructor(param1: number, param2: number = 1, param3: boolean = true, param4: boolean = false, param5: boolean = false, param6: string = "") {
    param1 = +param1; param2 = +param2;
    var _loc8_: ItemCellView = null;
    super(param2);
    this.vSpace = 4;
    this.hSpace = 6;
    this.list = new Array();
    var _loc7_: number = 0;
    while (_loc7_ < param1) {
      _loc8_ = new ItemCellView(_loc7_, null, false, param6);
      _loc8_.addEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick$ItemContainer"));
      _loc8_.addEventListener(ItemEvent.ITEM_OVER, $m(this, "__itemOver"));
      _loc8_.addEventListener(ItemEvent.ITEM_OUT, $m(this, "__itemOut"));
      _loc8_.addEventListener(ItemEvent.ITEM_MOVE, $m(this, "__itemMove"));
      this.addChild(_loc8_);
      this.list.push(_loc8_);
      _loc7_++;
    }
    this._clickAble = param5;
    this._ordinal = param4;
  }

  setState(param1: boolean, param2: boolean): void {
    this._clickAble = param1;
    this.setItemState(param1, param2);
  }

  get clickAble(): boolean {
    return this._clickAble;
  }

  appendItem(param1: DisplayObject): void {
    var _loc2_: ItemCellView = null;
    for (_loc2_ of $each(this.list)) {
      if (_loc2_.item == null) {
        _loc2_.setItem(param1, false);
        return;
      }
    }
  }

  get blankItems(): any[] {
    var _loc3_: ItemCellView = null;
    var _loc1_: any[] = [];
    var _loc2_: number = 0;
    for (_loc3_ of $each(this.list)) {
      if (_loc3_.item == null) {
        _loc1_.push(_loc2_);
      }
      _loc2_++;
    }
    return _loc1_;
  }

  mouseClickAt(param1: number): void {
    param1 |= 0;
    this.list[param1].mouseClick();
  }

  __itemClick$ItemContainer(param1: ItemEvent): void {
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_CLICK, param1.item, param1.index));
  }

  __itemOver(param1: ItemEvent): void {
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_OVER, param1.item, param1.index));
  }

  __itemOut(param1: ItemEvent): void {
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_OUT, param1.item, param1.index));
  }

  __itemMove(param1: ItemEvent): void {
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_MOVE, param1.item, param1.index));
  }

  appendItemAt(param1: DisplayObject, param2: number): void {
    param2 |= 0;
    var _loc3_: ItemCellView = null;
    var _loc4_: number = 0;
    if (this._ordinal) {
      _loc3_ = $as(this.list[this.list.length - 1], ItemCellView);
      _loc4_ = param2;
      while (_loc4_ < this.list.length - 1) {
        this.list[_loc4_ + 1] = this.list[_loc4_];
        _loc4_++;
      }
      this.list[param2] = _loc3_;
      _loc3_.setItem(param1, false);
    }
    else {
      _loc3_ = this.list[param2];
      _loc3_.setItem(param1, false);
    }
  }

  removeItem(param1: DisplayObject): void {
    var _loc3_: ItemCellView = null;
    var _loc2_: number = 0;
    while (_loc2_ < this.list.length) {
      _loc3_ = this.list[_loc2_];
      if (_loc3_.item == param1) {
        this.removeChild(_loc3_);
      }
      _loc2_++;
    }
  }

  removeItemAt(param1: number): void {
    param1 |= 0;
    var _loc2_: ItemCellView = this.list[param1];
    _loc2_.setItem(null, false);
    if (this._ordinal) {
      this.list.splice(param1, 1);
      this.removeChild(_loc2_);
      this.list.push(_loc2_);
    }
  }

  clear(): void {
    var _loc1_: ItemCellView = null;
    for (_loc1_ of $each(this.list)) {
      _loc1_.setItem(null, false);
    }
  }

  setItemClickAt(param1: number, param2: boolean, param3: boolean): void {
    param1 |= 0;
    this.list[param1].setClick(param2, param3, false);
  }

  disableCellIndex(param1: number): void {
    param1 |= 0;
    this.list[param1].disable();
  }

  disableSelfProp(param1: number): void {
    param1 |= 0;
    var _loc2_: ItemCellView = null;
    var _loc3_: PropInfo = null;
    for (_loc2_ of $each(this.list)) {
      if (_loc2_.item) {
        _loc3_ = (_loc2_.item as PropItemView).info;
        if (_loc3_.Template.TemplateID == 10016 && (param1 == 1 || param1 == 3)) {
          _loc2_.disable();
        }
        else if (_loc3_.Template.TemplateID == 10003 && (param1 == 2 || param1 == 3)) {
          _loc2_.disable();
        }
      }
    }
  }

  disableCellArr(): void {
    var _loc1_: ItemCellView = null;
    for (_loc1_ of $each(this.list)) {
      _loc1_.disable();
    }
  }

  setNoClickAt(param1: number): void {
    param1 |= 0;
    this.list[param1].setNoEnergyAsset();
  }

  setItemState(param1: boolean, param2: boolean): void {
    var _loc3_: ItemCellView = null;
    var _loc4_: boolean = false;
    for (_loc3_ of $each(this.list)) {
      _loc4_ = false;
      if ((_loc3_.item as PropItemView) != null) {
        _loc4_ = (_loc3_.item as PropItemView).isExist;
      }
      _loc3_.setClick(param1, param2, _loc4_);
    }
  }

  setClickByEnergy(param1: number): void {
    param1 |= 0;
    var _loc2_: ItemCellView = null;
    var _loc3_: PropInfo = null;
    for (_loc2_ of $each(this.list)) {
      if (_loc2_.item) {
        _loc3_ = (_loc2_.item as PropItemView).info;
        if (_loc3_) {
          if (param1 < _loc3_.needEnergy) {
            _loc2_.setClick(true, true, (_loc2_.item as PropItemView).isExist);
          }
        }
      }
    }
  }

  setVisible(param1: number, param2: boolean): void {
    param1 |= 0;
    this.list[param1].visible = param2;
  }

  dispose(): void {
    var _loc1_: ItemCellView = null;
    super.dispose();
    while (this.list.length > 0) {
      _loc1_ = $as(this.list.shift(), ItemCellView);
      _loc1_.dispose();
    }
    this.list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ItemContainer, "game.view.propContainer.ItemContainer", {
  fields(this: ItemContainer) {
    this.list ??= null;
    this._ordinal ??= false;
    this._clickAble ??= false;
  },
  describe: "a:clickAble:Boolean:readonly;a:blankItems:Array:readonly",
});
