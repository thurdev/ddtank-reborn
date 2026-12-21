// Gerado de `com/pickgliss/ui/controls/list/DropList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, int } from "@ddt/flash/as3";
import { Component } from "../../core/Component";
import { Disposeable } from "../../core/Disposeable";
import { ObjectUtils } from "../../../utils/ObjectUtils";
import { ComponentFactory } from "../../ComponentFactory";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentSetting } from "../../ComponentSetting";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { StageReferance } from "../../../toplevel/StageReferance";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BoxContainer } from "../container/BoxContainer";
import type { IDropListTarget } from "./IDropListTarget";
import type { IDropListCell } from "../cell/IDropListCell";

export class DropList extends Component {
  declare _backStyle: string;
  declare _backGround: DisplayObject;
  declare _cellStyle: string;
  declare _containerStyle: string;
  declare _container: BoxContainer;
  declare _targetDisplay: IDropListTarget;
  declare _showLength: number;
  declare _dataList: any[];
  declare _items: IDropListCell[];
  declare _currentSelectedIndex: number;
  declare _preItemIdx: number;
  declare _cellHeight: number;
  declare _cellWidth: number;
  declare _isListening: boolean;
  declare _canUseEnter: boolean;

  static readonly SELECTED: string = "selected";
  static readonly P_backgound: string = "backgound";
  static readonly P_container: string = "container";

  constructor() {
    super();
  }

  init(): void {
    this._items = [];
  }

  set container(param1: BoxContainer) {
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
      this._container = null;
    }
    this._container = param1;
    this.onPropertiesChanged(DropList.P_container);
  }

  set containerStyle(param1: string) {
    if (this._containerStyle == param1) {
      return;
    }
    this._containerStyle = param1;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
      this._container = null;
    }
    this.container = ComponentFactory.Instance.creat(this._containerStyle);
  }

  set cellStyle(param1: string) {
    if (this._cellStyle == param1) {
      return;
    }
    this._cellStyle = param1;
  }

  set dataList(param1: any[]) {
    if (!param1) {
      if (this.parent) {
        this.parent.removeChild(this);
      }
      return;
    }
    if (this._targetDisplay.parent) {
      this._targetDisplay.parent.addChild(this);
    }
    this._dataList = param1;
    var _loc2_: number = int(Math.min(this._dataList.length, this._showLength));
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this._items[_loc3_].setCellValue(this._dataList[_loc3_]);
      if (!this._container.contains(this._items[_loc3_].asDisplayObject())) {
        this._container.addChild(this._items[_loc3_].asDisplayObject());
      }
      _loc3_++;
    }
    if (_loc2_ == 0) {
      this._items[0].setCellValue(null);
      if (!this._container.contains(this._items[_loc3_].asDisplayObject())) {
        this._container.addChild(this._items[_loc3_].asDisplayObject());
      }
      _loc2_ = 1;
    }
    _loc3_ = _loc2_;
    while (_loc3_ < this._showLength) {
      if (this._container.contains(this._items[_loc3_].asDisplayObject())) {
        this._container.removeChild(this._items[_loc3_].asDisplayObject());
      }
      _loc3_++;
    }
    this.updateBg();
    this.unSelectedAllItems();
    this._currentSelectedIndex = 0;
    this._items[this._currentSelectedIndex].selected = true;
  }

  updateBg(): void {
    if (this._container.numChildren == 0) {
      if (this.contains(this._backGround)) {
        this.removeChild(this._backGround);
      }
    }
    else {
      this._backGround.width = this._cellWidth + 2 * this._container.x;
      this._backGround.height = this._container.numChildren * (this._cellHeight + this._container.spacing) - this._container.spacing + 2 * this._container.y;
      this.addChildAt(this._backGround, 0);
    }
  }

  getHightLightItemIdx(): number {
    var _loc1_: number = 0;
    while (_loc1_ < this._showLength) {
      if (this._items[_loc1_].selected) {
        return _loc1_;
      }
      _loc1_++;
    }
    return 0;
  }

  unSelectedAllItems(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._showLength) {
      if (this._items[_loc2_].selected) {
        _loc1_ = _loc2_;
      }
      this._items[_loc2_].selected = false;
      _loc2_++;
    }
    return _loc1_;
  }

  updateItemValue(param1: boolean = false): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._showLength) {
      this._items[_loc2_].setCellValue(this._dataList[this._currentSelectedIndex - this.getHightLightItemIdx() + _loc2_]);
      _loc2_++;
    }
  }

  setHightLightItem(param1: boolean = false): void {
    var _loc2_: number = 0;
    if (this._dataList.length > 0) {
      _loc2_ = this.getHightLightItemIdx();
      if (!param1) {
        if (_loc2_ < this._showLength - 1) {
          this.unSelectedAllItems();
          _loc2_++;
        }
        else if (_loc2_ >= this._showLength - 1) {
          this.updateItemValue();
        }
      }
      if (param1) {
        if (_loc2_ > 0) {
          this.unSelectedAllItems();
          _loc2_--;
        }
        else if (_loc2_ == 0) {
          this.updateItemValue(true);
        }
      }
      this._items[_loc2_].selected = true;
    }
    else {
      this._currentSelectedIndex = 0;
    }
    this.setTargetValue();
  }

  addChildren(): void {
    super.addChildren();
    if (this._backGround) {
      this.addChild(this._backGround);
    }
    if (this._container) {
      this.addChild(this._container);
    }
  }

  set targetDisplay(param1: IDropListTarget) {
    if (param1 == this._targetDisplay) {
      return;
    }
    this._targetDisplay = param1;
    this._targetDisplay.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    this._targetDisplay.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onRemoveFromStage"));
  }

  __onRemoveFromStage(param1: Event): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set showLength(param1: number) {
    param1 |= 0;
    var _loc2_: any = undefined;
    if (this._showLength == param1) {
      return;
    }
    this._showLength = param1;
    while (this._container.numChildren > this._showLength) {
      this._container.removeChild(this._items.pop().asDisplayObject());
    }
    while (this._container.numChildren < this._showLength) {
      if (this._items.length > this._container.numChildren) {
        this._container.addChild(this._items[this._container.numChildren].asDisplayObject());
      }
      else {
        _loc2_ = ComponentFactory.Instance.creat(this._cellStyle);
        _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onCellMouseOver"));
        _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__onCellMouseClick"));
        this._items.push(_loc2_);
        this._container.addChild(_loc2_);
      }
    }
    this._cellHeight = int(_loc2_.height);
    this._cellWidth = int(_loc2_.width);
    this.updateBg();
  }

  __onCellMouseClick(param1: MouseEvent): void {
    ComponentSetting.PLAY_SOUND_FUNC("008");
    this.setTargetValue();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(DropList.SELECTED));
  }

  __onCellMouseOver(param1: MouseEvent): void {
    var _loc2_: number = this.unSelectedAllItems();
    var _loc3_: number = this._items.indexOf(param1.currentTarget);
    this._currentSelectedIndex += _loc3_ - _loc2_;
    param1.currentTarget.selected = true;
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(DropList.P_backgound) || this._changedPropeties.get(DropList.P_container)) {
      this.addChildren();
    }
  }

  __onKeyDown(param1: KeyboardEvent): void {
    if (this._dataList == null) {
      return;
    }
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (!this._isListening && param1.keyCode == Keyboard.ENTER) {
      this._isListening = true;
      StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__setSelection"));
    }
    switch (param1.keyCode) {
      case Keyboard.UP:
        ComponentSetting.PLAY_SOUND_FUNC("008");
        if (this._currentSelectedIndex == 0) {
          return;
        }
        --this._currentSelectedIndex;
        this.setHightLightItem(true);
        break;
      case Keyboard.DOWN:
        ComponentSetting.PLAY_SOUND_FUNC("008");
        if (this._currentSelectedIndex == this._dataList.length - 1) {
          return;
        }
        ++this._currentSelectedIndex;
        this.setHightLightItem();
        break;
      case Keyboard.ENTER:
        if (this._canUseEnter == false) {
          return;
        }
        ComponentSetting.PLAY_SOUND_FUNC("008");
        if (this.parent) {
          this.parent.removeChild(this);
        }
        this._targetDisplay.setValue(this._dataList[this._currentSelectedIndex]);
        this.dispatchEvent(new Event(DropList.SELECTED));
        break;
    }
  }

  set canUseEnter(param1: boolean) {
    this._canUseEnter = param1;
  }

  get canUseEnter(): boolean {
    return this._canUseEnter;
  }

  set currentSelectedIndex(param1: number) {
    param1 |= 0;
    if (this._dataList == null) {
      return;
    }
    ComponentSetting.PLAY_SOUND_FUNC("008");
    if (this._currentSelectedIndex == this._dataList.length - 1 || this._currentSelectedIndex == 0) {
      return;
    }
    this._currentSelectedIndex += param1;
    this.setHightLightItem();
  }

  setTargetValue(): void {
    if (!this._targetDisplay.parent) {
      this._targetDisplay.parent.addChild(this);
    }
    if (this._dataList) {
      this._targetDisplay.setValue(this._dataList[this._currentSelectedIndex]);
    }
  }

  __setSelection(param1: Event): void {
    if (this._targetDisplay.caretIndex == this._targetDisplay.getValueLength()) {
      this._isListening = false;
      StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__setSelection"));
    }
    else {
      this._targetDisplay.setCursor(this._targetDisplay.getValueLength());
    }
  }

  set backStyle(param1: string) {
    if (this._backStyle == param1) {
      return;
    }
    this._backStyle = param1;
    this.backgound = ComponentFactory.Instance.creat(this._backStyle);
  }

  set backgound(param1: DisplayObject) {
    if (this._backGround == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._backGround);
    this._backGround = param1;
    if ($is(this._backGround, InteractiveObject)) {
      (this._backGround as InteractiveObject).mouseEnabled = true;
    }
    this.onPropertiesChanged(DropList.P_backgound);
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__setSelection"));
    this._targetDisplay.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    if (this._backGround) {
      ObjectUtils.disposeObject(this._backGround);
    }
    this._backGround = null;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this._targetDisplay) {
      ObjectUtils.disposeObject(this._targetDisplay);
    }
    this._targetDisplay = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      if (this._items[_loc1_]) {
        ObjectUtils.disposeObject(this._items[_loc1_]);
      }
      this._items[_loc1_] = null;
      _loc1_++;
    }
    this._dataList = null;
    super.dispose();
  }

}
$class(DropList, "com.pickgliss.ui.controls.list.DropList", {
  implements: [Disposeable],
  fields(this: DropList) {
    this._backStyle ??= null;
    this._backGround ??= null;
    this._cellStyle ??= null;
    this._containerStyle ??= null;
    this._container ??= null;
    this._targetDisplay ??= null;
    this._showLength ??= 0;
    this._dataList ??= null;
    this._items ??= null;
    this._currentSelectedIndex ??= 0;
    this._preItemIdx ??= 0;
    this._cellHeight ??= 0;
    this._cellWidth ??= 0;
    this._isListening ??= false;
    this._canUseEnter = true;
  },
  describe: "a:container:com.pickgliss.ui.controls.container::BoxContainer:writeonly;a:containerStyle:String:writeonly;a:cellStyle:String:writeonly;a:dataList:Array:writeonly;a:targetDisplay:com.pickgliss.ui.controls.list::IDropListTarget:writeonly;a:showLength:int:writeonly;a:canUseEnter:Boolean:readwrite;a:currentSelectedIndex:int:writeonly;a:backStyle:String:writeonly;a:backgound:flash.display::DisplayObject:writeonly",
});
