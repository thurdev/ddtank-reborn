// Gerado de `com/pickgliss/ui/controls/OutMainListPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { ListDataListener } from "./list/ListDataListener";
import { Sprite } from "@ddt/flash/display/Sprite";
import { VectorListModel } from "./list/VectorListModel";
import { IListCell } from "./cell/IListCell";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../../events/ListItemEvent";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { Scrollbar } from "./Scrollbar";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { IListCellFactory } from "./cell/IListCellFactory";
import type { ListDataEvent } from "./list/ListDataEvent";
import type { InteractiveEvent } from "../../events/InteractiveEvent";

export class OutMainListPanel extends Component {
  declare P_vScrollbar: string;
  declare P_vScrollbarInnerRect: string;
  declare P_cellFactory: string;
  declare _cellsContainer: Sprite;
  declare _vScrollbarStyle: string;
  declare _vScrollbar: Scrollbar;
  declare _vScrollbarInnerRectString: string;
  declare _vScrollbarInnerRect: InnerRectangle;
  declare _factoryStyle: string;
  declare _factory: IListCellFactory;
  declare _model: VectorListModel;
  declare _cells: IListCell[];
  declare _presentPos: number;
  declare _needNum: number;

  constructor() {
    super();
  }

  init(): void {
    this.initEvent();
    this._presentPos = 0;
    this._cells = [];
    this._model = new VectorListModel();
    this._model.addListDataListener(this);
    super.init();
  }

  addChildren(): void {
    super.addChildren();
    if (this._vScrollbar) {
      this._cellsContainer.addChild(this._vScrollbar);
    }
    this._cellsContainer = new Sprite();
    this.addChild(this._cellsContainer);
  }

  get vectorListModel(): VectorListModel {
    return this._model;
  }

  contentsChanged(param1: ListDataEvent): void {
    this.changeDate();
  }

  intervalAdded(param1: ListDataEvent): void {
    this.syncScrollBar();
  }

  intervalRemoved(param1: ListDataEvent): void {
    this.syncScrollBar();
  }

  syncScrollBar(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc1_: number = this._factory.getCellHeight();
    this._needNum = int(Math.floor(this._height / _loc1_));
    if (this._vScrollbar != null) {
      _loc2_ = this._needNum * this._factory.getCellHeight();
      _loc3_ = this._presentPos * this._factory.getCellHeight();
      _loc4_ = this._factory.getCellHeight() * this._model.elements.length;
      this._vScrollbar.unitIncrement = this._factory.getCellHeight();
      this._vScrollbar.blockIncrement = this._factory.getCellHeight();
      this._vScrollbar.getModel().setRangeProperties(_loc3_, _loc2_, 0, _loc4_, false);
    }
    this.changeDate();
  }

  changeDate(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._needNum) {
      this._cells[_loc1_].setCellValue(this._model.elements[this._presentPos + _loc1_]);
      _loc1_++;
    }
  }

  createCells(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: IListCell = null;
    var _loc5_: number = 0;
    var _loc6_: IListCell[] = null;
    var _loc7_: number = 0;
    var _loc1_: number = this._factory.getCellHeight();
    this._needNum = int(Math.floor(this._height / _loc1_));
    if (this._cells.length == this._needNum) {
      return;
    }
    if (this._cells.length < this._needNum) {
      _loc2_ = this._needNum - this._cells.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc4_ = this.createNewCell();
        _loc4_.y = this._factory.getCellHeight() * _loc3_;
        this.addCellToContainer(_loc4_);
        _loc3_++;
      }
    }
    else {
      _loc5_ = this._needNum;
      _loc6_ = this._cells.splice(_loc5_, this._cells.length - _loc5_);
      _loc7_ = 0;
      while (_loc3_ < _loc6_.length) {
        this.removeCellFromContainer(_loc6_[_loc7_]);
        _loc7_++;
      }
    }
  }

  createNewCell(): IListCell {
    if (this._factory == null) {
      return null;
    }
    return this._factory.createNewCell();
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

  __onItemInteractive(param1: MouseEvent): void {
    var _loc4_: string = null;
    var _loc2_: IListCell = $as(param1.currentTarget, IListCell);
    var _loc3_: number = this._model.indexOf(_loc2_.getCellValue());
    switch (param1.type) {
      case MouseEvent.CLICK:
        _loc4_ = ListItemEvent.LIST_ITEM_CLICK;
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

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "onMouseWheel"));
  }

  onMouseWheel(param1: MouseEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._needNum > 0) {
      _loc2_ = int(Math.floor(param1.delta / this._needNum));
      _loc3_ = this._presentPos - _loc2_;
      if (_loc3_ > this._model.elements.length - this._needNum) {
        _loc3_ = this._model.elements.length - this._needNum;
      }
      else if (_loc3_ < 0) {
        _loc3_ = 0;
      }
      if (this._presentPos == _loc3_) {
        return;
      }
      this._presentPos = _loc3_;
      this.syncScrollBar();
    }
  }

  set vScrollbarInnerRectString(param1: string) {
    if (this._vScrollbarInnerRectString == param1) {
      return;
    }
    this._vScrollbarInnerRectString = param1;
    this._vScrollbarInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._vScrollbarInnerRectString));
    this.onPropertiesChanged(this.P_vScrollbarInnerRect);
  }

  set vScrollbarStyle(param1: string) {
    if (this._vScrollbarStyle == param1) {
      return;
    }
    this._vScrollbarStyle = param1;
    this.vScrollbar = ComponentFactory.Instance.creat(this._vScrollbarStyle);
  }

  get vScrollbar(): Scrollbar {
    return this._vScrollbar;
  }

  set vScrollbar(param1: Scrollbar) {
    if (this._vScrollbar == param1) {
      return;
    }
    if (this._vScrollbar) {
      this._vScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._vScrollbar);
    }
    this._vScrollbar = param1;
    this._vScrollbar.addStateListener($m(this, "__onScrollValueChange"));
    this.onPropertiesChanged(this.P_vScrollbar);
  }

  __onScrollValueChange(param1: InteractiveEvent): void {
    var _loc2_: number = int(Math.floor(this._vScrollbar.getModel().getValue() / this._factory.getCellHeight()));
    if (_loc2_ == this._presentPos) {
      return;
    }
    this._presentPos = _loc2_;
    this.syncScrollBar();
  }

  set factoryStyle(param1: string) {
    if (this._factoryStyle == param1) {
      return;
    }
    this._factoryStyle = param1;
    var _loc2_: any[] = param1.split("|");
    var _loc3_: string = _loc2_[0];
    var _loc4_: any[] = ComponentFactory.parasArgs(_loc2_[1]);
    this._factory = ClassUtils.CreatInstance(_loc3_, _loc4_);
    this.onPropertiesChanged(this.P_cellFactory);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(this.P_cellFactory)) {
      this.createCells();
    }
    if (this._changedPropeties.get(this.P_vScrollbar) || this._changedPropeties.get(this.P_vScrollbarInnerRect)) {
      this.layoutComponent();
    }
  }

  layoutComponent(): void {
    if (this._vScrollbar) {
      DisplayUtils.layoutDisplayWithInnerRect(this._vScrollbar, this._vScrollbarInnerRect, this._width, this._height);
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "onMouseWheel"));
    this.removeAllCell();
    if (this._vScrollbar) {
      this._vScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._vScrollbar);
    }
    this._vScrollbar = null;
    if (this._cellsContainer) {
      ObjectUtils.disposeObject(this._cellsContainer);
    }
    this._cellsContainer = null;
    if (this._model) {
      this._model.removeListDataListener(this);
    }
    this._model = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(OutMainListPanel, "com.pickgliss.ui.controls.OutMainListPanel", {
  implements: [ListDataListener],
  fields(this: OutMainListPanel) {
    this.P_vScrollbar = "vScrollBar";
    this.P_vScrollbarInnerRect = "vScrollBarInnerRect";
    this.P_cellFactory = "cellFactory";
    this._cellsContainer ??= null;
    this._vScrollbarStyle ??= null;
    this._vScrollbar ??= null;
    this._vScrollbarInnerRectString ??= null;
    this._vScrollbarInnerRect ??= null;
    this._factoryStyle ??= null;
    this._factory ??= null;
    this._model ??= null;
    this._cells ??= null;
    this._presentPos ??= 0;
    this._needNum ??= 0;
  },
  describe: "a:vectorListModel:com.pickgliss.ui.controls.list::VectorListModel:readonly;a:vScrollbarInnerRectString:String:writeonly;a:vScrollbarStyle:String:writeonly;a:vScrollbar:com.pickgliss.ui.controls::Scrollbar:readwrite;a:factoryStyle:String:writeonly",
});
