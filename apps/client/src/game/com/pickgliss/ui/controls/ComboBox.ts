// Gerado de `com/pickgliss/ui/controls/ComboBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { Point } from "@ddt/flash/geom/Point";
import { Shape } from "@ddt/flash/display/Shape";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { StageReferance } from "../../toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { ListItemEvent } from "../../events/ListItemEvent";
import { TweenLite } from "../../../greensock/TweenLite";
import { ComponentSetting } from "../ComponentSetting";
import { ClassUtils } from "../../utils/ClassUtils";
import { InteractiveEvent } from "../../events/InteractiveEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { BaseButton } from "./BaseButton";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { ListPanel } from "./ListPanel";
import type { TextField } from "@ddt/flash/text/TextField";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ComboBox extends Component {
  declare _button: BaseButton;
  declare _buttonStyle: string;
  declare _comboboxZeroPos: Point;
  declare _currentSelectedCellValue: any;
  declare _currentSelectedIndex: number;
  declare _currentSelectedItem: any;
  declare _defaultShowState: number;
  declare _listInnerRect: InnerRectangle;
  declare _listInnerRectString: string;
  declare _listPanel: ListPanel;
  declare _listPanelStyle: string;
  declare _maskExtends: number;
  declare _maskShape: Shape;
  declare _selctedPropName: string;
  declare _state: number;
  declare _textField: TextField;
  declare _textInnerRect: InnerRectangle;
  declare _textRectString: string;
  declare _textStyle: string;
  declare mGrayLayer: Sprite;
  declare _snapItemHeight: boolean;

  static readonly P_button: string = "button";
  static readonly P_defaultShowState: string = "currentShowState";
  static readonly P_listInnerRect: string = "listInnerRect";
  static readonly P_listPanel: string = "listPanel";
  static readonly P_textField: string = "textField";
  static readonly P_textInnerRect: string = "textInnerRect";
  static readonly COMBOX_HIDE_STATE: number = 0;
  static readonly COMBOX_SHOW_STATE: number = 1;
  static HIDE: number = 0;
  static SHOW: number = 1;
  static readonly P_snapItemHeight: string = "snapItemHeight";

  constructor() {
    super();
  }

  set button(param1: BaseButton) {
    if (this._button == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._button);
    this._button = param1;
    this.onPropertiesChanged(ComboBox.P_button);
  }

  get button(): BaseButton {
    return this._button;
  }

  set buttonStyle(param1: string) {
    if (this._buttonStyle == param1) {
      return;
    }
    this._buttonStyle = param1;
    this.button = ComponentFactory.Instance.creat(this._buttonStyle);
  }

  get currentSelectedCellValue(): any {
    return this._currentSelectedCellValue;
  }

  get currentSelectedIndex(): number {
    return this._currentSelectedIndex;
  }

  set currentSelectedIndex(param1: number) {
    param1 |= 0;
    this._listPanel.list.currentSelectedIndex = param1;
  }

  get currentSelectedItem(): any {
    return this._currentSelectedItem;
  }

  set defaultShowState(param1: number) {
    param1 |= 0;
    if (this._defaultShowState == param1) {
      return;
    }
    this._defaultShowState = param1;
    this.onPropertiesChanged(ComboBox.P_defaultShowState);
  }

  dispose(): void {
    if (this._listPanel && this._listPanel.list) {
      this._listPanel.list.removeStateListener($m(this, "updateListSize"));
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__onStageClick"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onStageDown"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    if (this._listPanel && this._listPanel.list) {
      this._listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onItemChanged"));
    }
    ObjectUtils.disposeObject(this._listPanel);
    this._listPanel = null;
    ObjectUtils.disposeObject(this._button);
    this._button = null;
    ObjectUtils.disposeObject(this._textField);
    this._textField = null;
    ObjectUtils.disposeObject(this._maskShape);
    this._maskShape = null;
    this._listInnerRect = null;
    super.dispose();
  }

  doHide(): void {
    if (this._state == ComboBox.HIDE) {
      return;
    }
    if (this._listPanel.vectorListModel.getSize() == 0) {
      return;
    }
    this._defaultShowState = ComboBox.COMBOX_HIDE_STATE;
    TweenLite.killTweensOf(this._listPanel);
    TweenLite.to(this._listPanel, ComponentSetting.COMBOBOX_HIDE_TIME, { "y": this._comboboxZeroPos.y - this._listPanel.height, "ease": ComponentSetting.COMBOBOX_HIDE_EASE_FUNCTION, "onComplete": $m(this, "onHideComplete") });
    this._state = ComboBox.HIDE;
  }

  doShow(): void {
    if (this._state == ComboBox.SHOW) {
      return;
    }
    if (this._listPanel.vectorListModel.getSize() == 0) {
      return;
    }
    this.onPosChanged();
    this._defaultShowState = ComboBox.COMBOX_SHOW_STATE;
    if (this._listPanel) {
      ComponentSetting.COMBOX_LIST_LAYER.addChild(this._listPanel.asDisplayObject());
    }
    ComponentSetting.COMBOX_LIST_LAYER.addChild(this._maskShape);
    TweenLite.killTweensOf(this._listPanel);
    TweenLite.to(this._listPanel, ComponentSetting.COMBOBOX_SHOW_TIME, { "y": this._comboboxZeroPos.y + this._listInnerRect.para2, "ease": ComponentSetting.COMBOBOX_SHOW_EASE_FUNCTION });
    this._state = ComboBox.SHOW;
  }

  set listInnerRect(param1: InnerRectangle) {
    if (this._listInnerRect != null && this._listInnerRect.equals(param1)) {
      return;
    }
    this._listInnerRect = param1;
    this.onPropertiesChanged(ComboBox.P_listInnerRect);
  }

  set listInnerRectString(param1: string) {
    if (this._listInnerRectString == param1) {
      return;
    }
    this._listInnerRectString = param1;
    this.listInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._listInnerRectString));
  }

  get listPanel(): ListPanel {
    return this._listPanel;
  }

  set listPanel(param1: ListPanel) {
    if (this._listPanel == param1) {
      return;
    }
    if (this._listPanel) {
      this._listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onItemChanged"));
    }
    ObjectUtils.disposeObject(this._listPanel);
    this._listPanel = param1;
    this._listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onItemChanged"));
    this.onPropertiesChanged(ComboBox.P_listPanel);
  }

  set listPanelStyle(param1: string) {
    if (this._listPanelStyle == param1) {
      return;
    }
    this._listPanelStyle = param1;
    this.listPanel = ComponentFactory.Instance.creat(this._listPanelStyle);
  }

  set selctedPropName(param1: string) {
    if (this._selctedPropName == param1) {
      return;
    }
    this._selctedPropName = param1;
  }

  get textField(): TextField {
    return this._textField;
  }

  set textField(param1: TextField) {
    if (this._textField == param1) {
      return;
    }
    this._textField = param1;
    this.onPropertiesChanged(ComboBox.P_textField);
  }

  set textInnerRect(param1: InnerRectangle) {
    if (this._textInnerRect != null && this._textInnerRect.equals(param1)) {
      return;
    }
    this._textInnerRect = param1;
    this.onPropertiesChanged(ComboBox.P_textInnerRect);
  }

  set textInnerRectString(param1: string) {
    if (this._textRectString == param1) {
      return;
    }
    this._textRectString = param1;
    this.textInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._textRectString));
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    this.textField = ComponentFactory.Instance.creat(this._textStyle);
  }

  set enable(param1: boolean) {
    this._button.enable = param1;
    if (!param1) {
      this.mGrayLayer = new Sprite();
      this.mGrayLayer.width = 500;
      this.mGrayLayer.height = 500;
      this.mGrayLayer.alpha = 0.5;
      this.addChild(this.mGrayLayer);
    }
    else if (this.mGrayLayer) {
      this.removeChild(this.mGrayLayer);
    }
  }

  get enable(): boolean {
    return this._button.enable;
  }

  __onItemChanged(param1: ListItemEvent): void {
    this._currentSelectedItem = param1.cell;
    this._currentSelectedCellValue = param1.cellValue;
    this._currentSelectedIndex = param1.index;
    if (this._selctedPropName != null) {
      this._textField.text = param1.cell[this._selctedPropName];
    }
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  addChildren(): void {
    super.addChildren();
    if (this._button) {
      this.addChild(this._button);
    }
    if (this._textField) {
      this.addChild(this._textField);
    }
  }

  init(): void {
    this._maskShape = new Shape();
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__onStageClick"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onStageDown"));
    super.init();
  }

  __onStageClick(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.target, DisplayObject);
    if (!DisplayUtils.isTargetOrContain(_loc2_, this) && !DisplayUtils.isTargetOrContain(_loc2_, this._listPanel)) {
      return;
    }
    if (DisplayUtils.isTargetOrContain(_loc2_, this._button) || DisplayUtils.isTargetOrContain(_loc2_, this._listPanel.list)) {
      if (this._state == ComboBox.HIDE) {
        this.doShow();
      }
      else {
        this.doHide();
      }
    }
  }

  __onStageDown(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.target, DisplayObject);
    if (DisplayUtils.isTargetOrContain(_loc2_, this._listPanel) || DisplayUtils.isTargetOrContain(_loc2_, this)) {
      return;
    }
    this.doHide();
  }

  onHideComplete(): void {
    if (this._listPanel && this._listPanel.parent) {
      this._listPanel.parent.removeChild(this._listPanel.asDisplayObject());
    }
    if (this._maskShape && this._maskShape.parent) {
      this._maskShape.parent.removeChild(this._maskShape);
    }
  }

  onPosChanged(): void {
    this._comboboxZeroPos = DisplayUtils.getPointFromObject(new Point(0, 0), this, ComponentSetting.COMBOX_LIST_LAYER);
    this.updateListPos();
    this.updateMask();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(ComboBox.P_listInnerRect) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(ComboBox.P_defaultShowState) || this._changedPropeties.get(ComboBox.P_listPanel)) {
      this.onPosChanged();
      this.updateListSize();
      if (this._listPanel) {
        this._listPanel.list.addStateListener($m(this, "updateListSize"));
      }
    }
    if (this._changedPropeties.get(ComboBox.P_textInnerRect) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      DisplayUtils.layoutDisplayWithInnerRect(this._textField, this._textInnerRect, this._width, this._height);
    }
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      this._button.beginChanges();
      this._button.width = this._width;
      this._button.height = this._height;
      this._button.commitChanges();
    }
  }

  updateListPos(): void {
    if (this._listInnerRect == null || this._listPanel == null) {
      return;
    }
    var _loc1_: Rectangle = this._listInnerRect.getInnerRect(this._width, this._height);
    this._listPanel.x = this._comboboxZeroPos.x + _loc1_.x;
    this._listPanel.y = this._comboboxZeroPos.y + _loc1_.y;
    if (this._defaultShowState == ComboBox.COMBOX_HIDE_STATE) {
      this._listPanel.y = this._comboboxZeroPos.y - this._listPanel.height;
    }
    else if (this._defaultShowState == ComboBox.COMBOX_SHOW_STATE) {
      this._listPanel.y = this._comboboxZeroPos.y + this._listInnerRect.para2;
    }
  }

  updateListSize(param1: InteractiveEvent = null): void {
    if (this._listPanel == null) {
      return;
    }
    var _loc2_: Rectangle = this._listInnerRect.getInnerRect(this._width, this._height);
    if (this._snapItemHeight) {
      this._listPanel.height = this._listPanel.list.getViewSize().height + this._listPanel.getShowHScrollbarExtendHeight();
    }
    else {
      this._listPanel.height = _loc2_.height;
    }
    this._listPanel.width = _loc2_.width;
    this._maskShape = DisplayUtils.drawRectShape(this._listPanel.width + 2 * this._maskExtends, this._listPanel.height + this._maskExtends * 2, this._maskShape);
    this.updateMask();
  }

  updateMask(): void {
    if (!this._listPanel) {
      return;
    }
    this._listPanel.mask = this._maskShape;
    this._maskShape.x = this._comboboxZeroPos.x - this._maskExtends;
    this._maskShape.y = this._comboboxZeroPos.y + this._height;
  }

  set snapItemHeight(param1: boolean) {
    if (this._snapItemHeight == param1) {
      return;
    }
    this._snapItemHeight = param1;
    this.onPropertiesChanged(ComboBox.P_snapItemHeight);
  }

  __onAddToStage(param1: Event): void {
    this.onPosChanged();
  }

}
$class(ComboBox, "com.pickgliss.ui.controls.ComboBox", {
  fields(this: ComboBox) {
    this._button ??= null;
    this._buttonStyle ??= null;
    this._comboboxZeroPos ??= null;
    this._currentSelectedCellValue ??= undefined;
    this._currentSelectedIndex = -1;
    this._currentSelectedItem ??= undefined;
    this._defaultShowState = 0;
    this._listInnerRect ??= null;
    this._listInnerRectString ??= null;
    this._listPanel ??= null;
    this._listPanelStyle ??= null;
    this._maskExtends = 100;
    this._maskShape ??= null;
    this._selctedPropName ??= null;
    this._state ??= 0;
    this._textField ??= null;
    this._textInnerRect ??= null;
    this._textRectString = "textRectString";
    this._textStyle ??= null;
    this.mGrayLayer ??= null;
    this._snapItemHeight ??= false;
  },
  describe: "a:button:com.pickgliss.ui.controls::BaseButton:readwrite;a:buttonStyle:String:writeonly;a:currentSelectedCellValue:*:readonly;a:currentSelectedIndex:int:readwrite;a:currentSelectedItem:*:readonly;a:defaultShowState:int:writeonly;a:listInnerRect:com.pickgliss.geom::InnerRectangle:writeonly;a:listInnerRectString:String:writeonly;a:listPanel:com.pickgliss.ui.controls::ListPanel:readwrite;a:listPanelStyle:String:writeonly;a:selctedPropName:String:writeonly;a:textField:flash.text::TextField:readwrite;a:textInnerRect:com.pickgliss.geom::InnerRectangle:writeonly;a:textInnerRectString:String:writeonly;a:textStyle:String:writeonly;a:enable:Boolean:readwrite;a:snapItemHeight:Boolean:writeonly",
});
