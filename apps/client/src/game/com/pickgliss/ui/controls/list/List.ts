// Gerado de `com/pickgliss/ui/controls/list/List.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $statics, int } from "@ddt/flash/as3";
import { Component } from "../../core/Component";
import { IViewprot } from "../../core/IViewprot";
import { ListDataListener } from "./ListDataListener";
import { IListCell } from "../cell/IListCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Shape } from "@ddt/flash/display/Shape";
import { IntPoint } from "../../../geom/IntPoint";
import { InteractiveEvent } from "../../../events/InteractiveEvent";
import { IntDimension } from "../../../geom/IntDimension";
import { VectorListModel } from "./VectorListModel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../../../events/ListItemEvent";
import { ObjectUtils } from "../../../utils/ObjectUtils";
import { ComponentSetting } from "../../ComponentSetting";
import type { IListCellFactory } from "../cell/IListCellFactory";
import type { IListModel } from "./IListModel";
import type { ListDataEvent } from "./ListDataEvent";
import type { IntRectangle } from "../../../geom/IntRectangle";

export class List extends Component {
  declare _cells: IListCell[];
  declare _cellsContainer: Sprite;
  declare _factory: IListCellFactory;
  declare _firstVisibleIndex: number;
  declare _firstVisibleIndexOffset: number;
  declare _horizontalBlockIncrement: number;
  declare _horizontalUnitIncrement: number;
  declare _lastVisibleIndex: number;
  declare _lastVisibleIndexOffset: number;
  declare _maskShape: Shape;
  declare _model: IListModel;
  declare _mouseActiveObjectShape: Shape;
  declare _verticalBlockIncrement: number;
  declare _verticalUnitIncrement: number;
  declare _viewHeight: number;
  declare _viewPosition: IntPoint;
  declare _viewWidth: number;
  declare _viewWidthNoCount: number;
  declare _visibleCellWidth: number;
  declare _visibleRowCount: number;
  declare _currentSelectedIndex: number;

  declare static AUTO_INCREMENT: number;
  static readonly P_cellFactory: string = "cellFactory";
  static readonly P_horizontalBlockIncrement: string = "horizontalBlockIncrement";
  static readonly P_horizontalUnitIncrement: string = "horizontalUnitIncrement";
  static readonly P_model: string = "model";
  static readonly P_verticalBlockIncrement: string = "verticalBlockIncrement";
  static readonly P_verticalUnitIncrement: string = "verticalUnitIncrement";
  static readonly P_viewPosition: string = "viewPosition";
  static readonly P_viewSize: string = "viewSize";

  constructor() {
    super();
  }

  addStateListener(param1: Function, param2: number = 0, param3: boolean = false): void {
    param2 |= 0;
    this.addEventListener(InteractiveEvent.STATE_CHANGED, param1, false, param2);
  }

  get cellFactory(): IListCellFactory {
    return this._factory;
  }

  set cellFactory(param1: IListCellFactory) {
    if (this._factory == param1) {
      return;
    }
    this._factory = param1;
    this.onPropertiesChanged(List.P_cellFactory);
  }

  contentsChanged(param1: ListDataEvent): void {
    if (param1.getIndex0() >= this._firstVisibleIndex && param1.getIndex0() <= this._lastVisibleIndex || param1.getIndex1() >= this._firstVisibleIndex && param1.getIndex1() <= this._lastVisibleIndex || this._lastVisibleIndex == -1) {
      this.updateListView();
    }
  }

  dispose(): void {
    this._mouseActiveObjectShape.graphics.clear();
    this._mouseActiveObjectShape = null;
    this._maskShape.graphics.clear();
    this._maskShape = null;
    this.removeAllCell();
    this._cells = null;
    if (this._model) {
      this._model.removeListDataListener(this);
    }
    this._model = null;
    super.dispose();
  }

  getExtentSize(): IntDimension {
    return new IntDimension(this._width, this._height);
  }

  getViewSize(): IntDimension {
    return new IntDimension(this._viewWidth, this._viewHeight);
  }

  getViewportPane(): Component {
    return this;
  }

  get horizontalBlockIncrement(): number {
    return this._horizontalBlockIncrement;
  }

  set horizontalBlockIncrement(param1: number) {
    param1 |= 0;
    if (this._horizontalBlockIncrement == param1) {
      return;
    }
    this._horizontalBlockIncrement = param1;
    this.onPropertiesChanged(List.P_horizontalBlockIncrement);
  }

  get horizontalUnitIncrement(): number {
    return this._horizontalUnitIncrement;
  }

  set horizontalUnitIncrement(param1: number) {
    param1 |= 0;
    if (this._horizontalUnitIncrement == param1) {
      return;
    }
    this._horizontalUnitIncrement = param1;
    this.onPropertiesChanged(List.P_horizontalUnitIncrement);
  }

  intervalAdded(param1: ListDataEvent): void {
    this.refreshViewSize();
    this.onPropertiesChanged(List.P_viewSize);
    var _loc2_: number = this._factory.getCellHeight();
    var _loc3_: number = int(Math.floor(this._height / _loc2_));
    if (param1.getIndex1() <= this._lastVisibleIndex || this._lastVisibleIndex == -1 || this.viewHeight < this._height || this._lastVisibleIndex <= _loc3_) {
      this.updateListView();
    }
  }

  intervalRemoved(param1: ListDataEvent): void {
    this.refreshViewSize();
    this.onPropertiesChanged(List.P_viewSize);
    var _loc2_: number = this._factory.getCellHeight();
    var _loc3_: number = int(Math.floor(this._height / _loc2_));
    if (param1.getIndex1() <= this._lastVisibleIndex || this._lastVisibleIndex == -1 || this.viewHeight < this._height || this._lastVisibleIndex <= _loc3_) {
      this.updateListView();
    }
  }

  isSelectedIndex(param1: number): boolean {
    param1 |= 0;
    return this._currentSelectedIndex == param1;
  }

  get model(): IListModel {
    return this._model;
  }

  set model(param1: IListModel) {
    if (param1 != this.model) {
      if (this._model) {
        this._model.removeListDataListener(this);
      }
      this._model = param1;
      this._model.addListDataListener(this);
      this.onPropertiesChanged(List.P_model);
    }
  }

  removeStateListener(param1: Function): void {
    this.removeEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  scrollRectToVisible(param1: IntRectangle): void {
    this.viewPosition = new IntPoint(param1.x, param1.y);
  }

  setListData(param1: any[]): void {
    var _loc2_: IListModel = new VectorListModel(param1);
    this.model = _loc2_;
  }

  setViewportTestSize(param1: IntDimension): void {
  }

  updateListView(): void {
    if (this._factory == null) {
      return;
    }
    this.createCells();
    this.updateShowMask();
    this.updatePos();
  }

  get verticalBlockIncrement(): number {
    return this._verticalBlockIncrement;
  }

  set verticalBlockIncrement(param1: number) {
    param1 |= 0;
    if (this._verticalBlockIncrement == param1) {
      return;
    }
    this._verticalBlockIncrement = param1;
    this.onPropertiesChanged(List.P_verticalBlockIncrement);
  }

  get verticalUnitIncrement(): number {
    return this._verticalUnitIncrement;
  }

  set verticalUnitIncrement(param1: number) {
    param1 |= 0;
    if (this._verticalUnitIncrement == param1) {
      return;
    }
    this._verticalUnitIncrement = param1;
    this.onPropertiesChanged(List.P_verticalUnitIncrement);
  }

  get viewPosition(): IntPoint {
    return this._viewPosition;
  }

  set viewPosition(param1: IntPoint) {
    if (this._viewPosition.equals(this.restrictionViewPos(param1))) {
      return;
    }
    this._viewPosition.setLocation(param1);
    this.onPropertiesChanged(List.P_viewPosition);
  }

  __onItemInteractive(param1: MouseEvent): void {
    var _loc4_: string = null;
    var _loc2_: IListCell = $as(param1.currentTarget, IListCell);
    var _loc3_: number = this._model.indexOf(_loc2_.getCellValue());
    switch (param1.type) {
      case MouseEvent.CLICK:
        _loc4_ = ListItemEvent.LIST_ITEM_CLICK;
        this._currentSelectedIndex = _loc3_;
        this.updateListView();
        break;
      case MouseEvent.DOUBLE_CLICK:
        _loc4_ = ListItemEvent.LIST_ITEM_DOUBLE_CLICK;
        break;
      case MouseEvent.MOUSE_DOWN:
        _loc4_ = ListItemEvent.LIST_ITEM_MOUSE_DOWN;
        break;
      case MouseEvent.MOUSE_UP:
        _loc4_ = ListItemEvent.LIST_ITEM_MOUSE_UP;
        break;
      case MouseEvent.ROLL_OVER:
        _loc4_ = ListItemEvent.LIST_ITEM_ROLL_OVER;
        break;
      case MouseEvent.ROLL_OUT:
        _loc4_ = ListItemEvent.LIST_ITEM_ROLL_OUT;
    }
    this.dispatchEvent(new ListItemEvent(_loc2_, _loc2_.getCellValue(), _loc4_, _loc3_));
  }

  getCellAt(param1: number): IListCell {
    param1 |= 0;
    return this._cells[param1];
  }

  getAllCells(): IListCell[] {
    return this._cells;
  }

  get currentSelectedIndex(): number {
    return this._currentSelectedIndex;
  }

  set currentSelectedIndex(param1: number) {
    param1 |= 0;
    var _loc2_: IListCell = this._cells[param1];
    if (_loc2_ != null) {
      this._currentSelectedIndex = param1;
      this.updateListView();
      this.dispatchEvent(new ListItemEvent(_loc2_, _loc2_.getCellValue(), ListItemEvent.LIST_ITEM_CLICK, this._currentSelectedIndex));
    }
  }

  addCellToContainer(param1: IListCell): void {
    param1.addEventListener(MouseEvent.CLICK, $m(this, "__onItemInteractive"));
    param1.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onItemInteractive"));
    param1.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onItemInteractive"));
    param1.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onItemInteractive"));
    param1.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onItemInteractive"));
    param1.addEventListener(MouseEvent.DOUBLE_CLICK, $m(this, "__onItemInteractive"));
    this._cellsContainer.addChild(param1.asDisplayObject());
    this._cells.push(param1);
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._mouseActiveObjectShape);
    this.addChild(this._maskShape);
    this.addChild(this._cellsContainer);
  }

  creatMaskShape(): void {
    this._maskShape = new Shape();
    this._maskShape.graphics.beginFill(16711680, 1);
    this._maskShape.graphics.drawRect(0, 0, 100, 100);
    this._maskShape.graphics.endFill();
    this._mouseActiveObjectShape = new Shape();
    this._mouseActiveObjectShape.graphics.beginFill(16711680, 0);
    this._mouseActiveObjectShape.graphics.drawRect(0, 0, 100, 100);
    this._mouseActiveObjectShape.graphics.endFill();
  }

  createCells(): void {
    if (this._factory.isShareCells()) {
      this.createCellsWhenShareCells();
    }
    else {
      this.createCellsWhenNotShareCells();
    }
  }

  createCellsWhenNotShareCells(): void {
  }

  createCellsWhenShareCells(): void {
    var _loc3_: number = 0;
    var _loc4_: IListCell = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: IListCell[] = null;
    var _loc1_: number = this._factory.getCellHeight();
    var _loc2_: number = int(Math.floor(this._height / _loc1_) + 2);
    this._viewWidth = this._factory.getViewWidthNoCount();
    if (this._cells.length == _loc2_) {
      return;
    }
    if (this._cells.length < _loc2_) {
      _loc6_ = _loc2_ - this._cells.length;
      _loc3_ = 0;
      while (_loc3_ < _loc6_) {
        _loc4_ = this.createNewCell();
        _loc5_ = int(Math.max(_loc4_.width, _loc5_));
        this.addCellToContainer(_loc4_);
        _loc3_++;
      }
    }
    else if (this._cells.length > _loc2_) {
      _loc7_ = _loc2_;
      _loc8_ = this._cells.splice(_loc7_, this._cells.length - _loc7_);
      _loc3_ = 0;
      while (_loc3_ < _loc8_.length) {
        this.removeCellFromContainer(_loc8_[_loc3_]);
        _loc3_++;
      }
    }
  }

  createNewCell(): IListCell {
    if (this._factory == null) {
      return null;
    }
    return this._factory.createNewCell();
  }

  fireStateChanged(param1: boolean = true): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  getListCellModelHeight(param1: number): number {
    param1 |= 0;
    return 0;
  }

  getViewMaxPos(): IntPoint {
    var _loc1_: IntDimension = this.getExtentSize();
    var _loc2_: IntDimension = this.getViewSize();
    var _loc3_: IntPoint = new IntPoint(_loc2_.width - _loc1_.width, _loc2_.height - _loc1_.height);
    if (_loc3_.x < 0) {
      _loc3_.x = 0;
    }
    if (_loc3_.y < 0) {
      _loc3_.y = 0;
    }
    return _loc3_;
  }

  init(): void {
    this.creatMaskShape();
    this._cellsContainer = new Sprite();
    this.addChild(this._cellsContainer);
    this._viewPosition = new IntPoint(0, 0);
    this._firstVisibleIndex = 0;
    this._lastVisibleIndex = -1;
    this._firstVisibleIndexOffset = 0;
    this._lastVisibleIndexOffset = 0;
    this._visibleRowCount = -1;
    this._visibleCellWidth = -1;
    this._cells = [];
    super.init();
    this._model = new VectorListModel();
    this._model.addListDataListener(this);
  }

  layoutWhenShareCellsHasNotSameHeight(): void {
    var _loc8_: IListCell = null;
    var _loc9_: number = 0;
    this.createCellsWhenShareCells();
    this.restrictionViewPos(this._viewPosition);
    var _loc1_: number = this._viewPosition.x;
    var _loc2_: number = this._viewPosition.y;
    var _loc3_: number = this._model.getStartIndexByPosY(_loc2_);
    var _loc4_: number = this._model.getSize();
    var _loc5_: number = -_loc1_;
    var _loc6_: number = int(this._height);
    if (_loc4_ < 0) {
      this._lastVisibleIndex = -1;
    }
    var _loc7_: number = 0;
    while (_loc7_ < this._cells.length) {
      _loc8_ = this._cells[_loc7_];
      _loc9_ = _loc3_ + _loc7_;
      if (_loc9_ < _loc4_) {
        _loc8_.setCellValue(this._model.getElementAt(_loc9_));
        _loc8_.setListCellStatus(this, this.isSelectedIndex(_loc9_), _loc9_);
        _loc8_.visible = true;
        _loc8_.x = _loc5_;
        _loc8_.y = this._model.getCellPosFromIndex(_loc9_) - _loc2_;
        if (_loc8_.y < _loc6_) {
          this._lastVisibleIndex = _loc9_;
        }
      }
      else {
        _loc8_.visible = false;
      }
      _loc7_++;
    }
    this.refreshViewSize();
    this._firstVisibleIndex = _loc3_;
  }

  layoutWhenShareCellsHasSameHeight(): void {
    var _loc11_: IListCell = null;
    var _loc12_: number = 0;
    this.createCellsWhenShareCells();
    this.restrictionViewPos(this._viewPosition);
    var _loc1_: number = this._viewPosition.x;
    var _loc2_: number = this._viewPosition.y;
    var _loc3_: number = this._factory.getCellHeight();
    var _loc4_: number = int(Math.floor(_loc2_ / _loc3_));
    var _loc5_: number = _loc4_ * _loc3_ - _loc2_;
    var _loc6_: number = this._model.getSize();
    var _loc7_: number = -_loc1_;
    var _loc8_: number = _loc5_;
    var _loc9_: number = int(this._height);
    if (_loc6_ < 0) {
      this._lastVisibleIndex = -1;
    }
    var _loc10_: number = 0;
    while (_loc10_ < this._cells.length) {
      _loc11_ = this._cells[_loc10_];
      _loc12_ = _loc4_ + _loc10_;
      if (_loc12_ < _loc6_) {
        _loc11_.setCellValue(this._model.getElementAt(_loc12_));
        _loc11_.setListCellStatus(this, this.isSelectedIndex(_loc12_), _loc12_);
        _loc11_.visible = true;
        _loc11_.x = _loc7_;
        _loc11_.y = _loc8_;
        if (_loc8_ < _loc9_) {
          this._lastVisibleIndex = _loc12_;
        }
        _loc8_ += _loc3_;
      }
      else {
        _loc11_.visible = false;
      }
      _loc10_++;
    }
    this.refreshViewSize();
    this._firstVisibleIndex = _loc4_;
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    var _loc1_: boolean = false;
    this._cellsContainer.mask = this._maskShape;
    if (this._changedPropeties.get(List.P_model) || this._changedPropeties.get(List.P_cellFactory) || this._changedPropeties.get(List.P_viewPosition) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      if (this._changedPropeties.get(List.P_cellFactory)) {
        this.removeAllCell();
      }
      _loc1_ = true;
    }
    if (_loc1_) {
      this.updateListView();
    }
    if (this._changedPropeties.get(List.P_verticalBlockIncrement) || this._changedPropeties.get(List.P_verticalUnitIncrement) || this._changedPropeties.get(List.P_horizontalBlockIncrement) || this._changedPropeties.get(List.P_horizontalUnitIncrement) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(List.P_viewPosition) || this._changedPropeties.get(List.P_viewSize)) {
      this.fireStateChanged();
    }
  }

  refreshViewSize(): void {
    if (this._factory.isShareCells()) {
      this._viewWidth = this._factory.getViewWidthNoCount();
      if (this._factory.isAllCellHasSameHeight()) {
        this.viewHeight = this._model.getSize() * this._factory.getCellHeight();
      }
      else {
        this.viewHeight = this._model.getAllCellHeight();
      }
    }
  }

  get viewHeight(): number {
    return this._viewHeight;
  }

  set viewHeight(param1: number) {
    param1 = +param1;
    if (this._viewHeight == param1) {
      return;
    }
    this._viewHeight = int(param1);
    this.onPropertiesChanged(List.P_viewSize);
  }

  get viewWidth(): number {
    return this._viewWidth;
  }

  set viewWidth(param1: number) {
    param1 = +param1;
    if (this._viewWidth == param1) {
      return;
    }
    this._viewWidth = int(param1);
    this.onPropertiesChanged(List.P_viewSize);
  }

  unSelectedAll(): void {
    this._currentSelectedIndex = -1;
    this.updateListView();
  }

  removeAllCell(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._cells.length) {
      this.removeCellFromContainer(this._cells[_loc1_]);
      _loc1_++;
    }
    this._cells = [];
  }

  removeCellFromContainer(param1: IListCell): void {
    param1.removeEventListener(MouseEvent.CLICK, $m(this, "__onItemInteractive"));
    param1.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onItemInteractive"));
    param1.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onItemInteractive"));
    param1.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onItemInteractive"));
    param1.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onItemInteractive"));
    param1.removeEventListener(MouseEvent.DOUBLE_CLICK, $m(this, "__onItemInteractive"));
    ObjectUtils.disposeObject(param1);
  }

  restrictionViewPos(param1: IntPoint): IntPoint {
    var _loc2_: IntPoint = this.getViewMaxPos();
    param1.x = int(Math.max(0, Math.min(_loc2_.x, param1.x)));
    param1.y = int(Math.max(0, Math.min(_loc2_.y, param1.y)));
    return param1;
  }

  updatePos(): void {
    if (this._factory.isShareCells()) {
      if (this._factory.isAllCellHasSameHeight()) {
        this.layoutWhenShareCellsHasSameHeight();
      }
      else {
        this.layoutWhenShareCellsHasNotSameHeight();
      }
    }
  }

  updateShowMask(): void {
    this._mouseActiveObjectShape.width = this._maskShape.width = this._width;
    this._mouseActiveObjectShape.height = this._maskShape.height = this._height;
  }

  get cell(): IListCell[] {
    return this._cells;
  }

}
$class(List, "com.pickgliss.ui.controls.list.List", {
  implements: [IViewprot, ListDataListener],
  fields(this: List) {
    this._cells ??= null;
    this._cellsContainer ??= null;
    this._factory ??= null;
    this._firstVisibleIndex ??= 0;
    this._firstVisibleIndexOffset ??= 0;
    this._horizontalBlockIncrement ??= 0;
    this._horizontalUnitIncrement ??= 0;
    this._lastVisibleIndex ??= 0;
    this._lastVisibleIndexOffset ??= 0;
    this._maskShape ??= null;
    this._model ??= null;
    this._mouseActiveObjectShape ??= null;
    this._verticalBlockIncrement ??= 0;
    this._verticalUnitIncrement ??= 0;
    this._viewHeight ??= 0;
    this._viewPosition ??= null;
    this._viewWidth ??= 0;
    this._viewWidthNoCount ??= 0;
    this._visibleCellWidth ??= 0;
    this._visibleRowCount ??= 0;
    this._currentSelectedIndex = -1;
    this._horizontalBlockIncrement = ComponentSetting.SCROLL_BLOCK_INCREMENT;
    this._horizontalUnitIncrement = ComponentSetting.SCROLL_UINT_INCREMENT;
    this._verticalBlockIncrement = ComponentSetting.SCROLL_BLOCK_INCREMENT;
    this._verticalUnitIncrement = ComponentSetting.SCROLL_UINT_INCREMENT;
  },
  describe: "a:cellFactory:com.pickgliss.ui.controls.cell::IListCellFactory:readwrite;a:horizontalBlockIncrement:int:readwrite;a:horizontalUnitIncrement:int:readwrite;a:model:com.pickgliss.ui.controls.list::IListModel:readwrite;a:verticalBlockIncrement:int:readwrite;a:verticalUnitIncrement:int:readwrite;a:viewPosition:com.pickgliss.geom::IntPoint:readwrite;a:currentSelectedIndex:int:readwrite;a:viewHeight:Number:readwrite;a:viewWidth:Number:readwrite;a:cell:__AS3__.vec::Vector.<com.pickgliss.ui.controls.cell::IListCell>:readonly",
});
$statics(List, ["AUTO_INCREMENT"], () => {
  List.AUTO_INCREMENT = int(int.MIN_VALUE);
});
