// Gerado de `com/pickgliss/ui/controls/Silder.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { IOrientable } from "../core/IOrientable";
import { Shape } from "@ddt/flash/display/Shape";
import { BoundedRangeModel } from "./BoundedRangeModel";
import { ComponentFactory } from "../ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../toplevel/StageReferance";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { InteractiveEvent } from "../../events/InteractiveEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { BaseButton } from "./BaseButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class Silder extends Component {
  declare _bar: DisplayObject;
  declare _barStyle: string;
  declare _isDragging: boolean;
  declare _maskShape: Shape;
  declare _maskShowAreaInnerRect: InnerRectangle;
  declare _maskShowAreaInnerRectString: string;
  declare _model: BoundedRangeModel;
  declare _orientation: number;
  declare _progressBar: DisplayObject;
  declare _progressBarStyle: string;
  declare _thumb: BaseButton;
  declare _thumbDownOffset: number;
  declare _thumbShowInnerRect: InnerRectangle;
  declare _thumbShowInnerRectString: string;
  declare _thumbStyle: string;
  declare _value: number;

  static readonly P_bar: string = "bar";
  static readonly P_maskShowAreaInnerRect: string = "maskShowAreaInnerRect";
  static readonly P_maximum: string = "maximum";
  static readonly P_minimum: string = "minimum";
  static readonly P_orientation: string = "orientation";
  static readonly P_progressBar: string = "progressBar";
  static readonly P_thumb: string = "thumb";
  static readonly P_thumbShowInnerRect: string = "thumbShowInnerRect";
  static readonly P_value: string = "value";

  constructor() {
    super();
  }

  set bar(param1: DisplayObject) {
    if (this._bar == param1) {
      return;
    }
    this._bar = param1;
    this.onPropertiesChanged(Silder.P_bar);
  }

  set barStyle(param1: string) {
    if (this._barStyle == param1) {
      return;
    }
    this._barStyle = param1;
    this.bar = ComponentFactory.Instance.creat(this._barStyle);
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onSilderClick"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbMouseUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMouseMoved"));
    if (this._thumb) {
      this._thumb.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbMouseDown"));
    }
    ObjectUtils.disposeObject(this._thumb);
    ObjectUtils.disposeObject(this._bar);
    ObjectUtils.disposeObject(this._progressBar);
    ObjectUtils.disposeObject(this._maskShape);
    super.dispose();
  }

  getModel(): BoundedRangeModel {
    return this._model;
  }

  isVertical(): boolean {
    return this._orientation == 0;
  }

  set maskShowAreaInnerRectString(param1: string) {
    if (this._maskShowAreaInnerRectString == param1) {
      return;
    }
    this._maskShowAreaInnerRectString = param1;
    this._maskShowAreaInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._maskShowAreaInnerRectString));
    this.onPropertiesChanged(Silder.P_maskShowAreaInnerRect);
  }

  get maximum(): number {
    return this.getModel().getMaximum();
  }

  set maximum(param1: number) {
    param1 |= 0;
    if (this.getModel().getMaximum() == param1) {
      return;
    }
    this.getModel().setMaximum(param1);
    this.onPropertiesChanged(Silder.P_maximum);
  }

  get minimum(): number {
    return this.getModel().getMinimum();
  }

  set minimum(param1: number) {
    param1 |= 0;
    if (this.getModel().getMinimum() == param1) {
      return;
    }
    this.getModel().setMinimum(param1);
    this.onPropertiesChanged(Silder.P_minimum);
  }

  get orientation(): number {
    return this._orientation;
  }

  set orientation(param1: number) {
    param1 |= 0;
    if (this._orientation == param1) {
      return;
    }
    this._orientation = param1;
    this.onPropertiesChanged(Silder.P_orientation);
  }

  set progressBar(param1: DisplayObject) {
    if (this._progressBar == param1) {
      return;
    }
    this._progressBar = param1;
    this.onPropertiesChanged(Silder.P_progressBar);
  }

  set progressBarStyle(param1: string) {
    if (this._progressBarStyle == param1) {
      return;
    }
    this._progressBarStyle = param1;
    this.progressBar = ComponentFactory.Instance.creat(this._progressBarStyle);
  }

  removeStateListener(param1: Function): void {
    this.removeEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  setupModel(param1: BoundedRangeModel): void {
    if (this._model) {
      this._model.removeStateListener($m(this, "__onModelChange"));
    }
    else {
      this._model = param1;
    }
    this._model.addStateListener($m(this, "__onModelChange"));
  }

  set thumb(param1: BaseButton) {
    if (this._thumb == param1) {
      return;
    }
    if (this._thumb) {
      ObjectUtils.disposeObject(this._thumb);
      this._thumb.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbMouseDown"));
    }
    this._thumb = param1;
    this._thumb.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbMouseDown"));
    this.onPropertiesChanged(Silder.P_thumb);
  }

  set thumbShowInnerRectString(param1: string) {
    if (this._thumbShowInnerRectString == param1) {
      return;
    }
    this._thumbShowInnerRectString = param1;
    this._thumbShowInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._thumbShowInnerRectString));
    this.onPropertiesChanged(Silder.P_thumbShowInnerRect);
  }

  set thumbStyle(param1: string) {
    if (this._thumbStyle == param1) {
      return;
    }
    this._thumbStyle = param1;
    this.thumb = ComponentFactory.Instance.creat(this._thumbStyle);
  }

  get value(): number {
    return this.getModel().getValue();
  }

  set value(param1: number) {
    param1 = +param1;
    if (this._value == param1) {
      return;
    }
    this._value = param1;
    this.getModel().setValue(this._value);
    this.onPropertiesChanged(Silder.P_value);
  }

  __onModelChange(param1: InteractiveEvent): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  __onSilderClick(param1: MouseEvent): void {
    this.scrollThumbToCurrentMousePosition();
    param1.updateAfterEvent();
  }

  __onThumbMouseDown(param1: MouseEvent): void {
    var _loc2_: Point = this.getMousePosition();
    var _loc3_: number = int(_loc2_.x);
    var _loc4_: number = int(_loc2_.y);
    if (this.isVertical()) {
      this._thumbDownOffset = int(_loc4_ - this._thumb.y);
    }
    else {
      this._thumbDownOffset = int(_loc3_ - this._thumb.x);
    }
    this._isDragging = true;
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbMouseUp"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMouseMoved"));
  }

  __onThumbMouseMoved(param1: MouseEvent): void {
    this.scrollThumbToCurrentMousePosition();
    param1.updateAfterEvent();
  }

  __onThumbMouseUp(param1: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbMouseUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMouseMoved"));
  }

  addChildren(): void {
    super.addChildren();
    if (this._bar) {
      this.addChild(this._bar);
    }
    if (this._progressBar) {
      this.addChild(this._progressBar);
      this.addChild(this._maskShape);
    }
    if (this._thumb) {
      this.addChild(this._thumb);
    }
  }

  init(): void {
    this.setupModel(new BoundedRangeModel());
    this.setupMask();
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onSilderClick"));
    super.init();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      this.updateSize();
    }
    if (this._changedPropeties.get(Silder.P_value) || this._changedPropeties.get(Silder.P_thumbShowInnerRect) || this._changedPropeties.get(Silder.P_maskShowAreaInnerRect) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Silder.P_maximum) || this._changedPropeties.get(Silder.P_minimum)) {
      this.updateThumbPos();
      this.updateMask();
      if (this._bar) {
        this._bar.width = this._width;
        this._bar.height = this._height;
      }
    }
  }

  scrollThumbToCurrentMousePosition(): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc1_: Point = this.getMousePosition();
    var _loc2_: number = int(_loc1_.x);
    var _loc3_: number = int(_loc1_.y);
    var _loc4_: Rectangle = this._thumbShowInnerRect.getInnerRect(this._width, this._height);
    if (this.isVertical()) {
      _loc5_ = int(_loc4_.y);
      _loc6_ = int(_loc4_.y + _loc4_.height);
      _loc7_ = int(Math.min(_loc6_, Math.max(_loc5_, _loc3_ - this._thumbDownOffset)));
    }
    else {
      _loc5_ = int(_loc4_.x);
      _loc6_ = int(_loc4_.x + _loc4_.width);
      _loc7_ = int(Math.min(_loc6_, Math.max(_loc5_, _loc2_ - this._thumbDownOffset)));
    }
    this.value = this.getValueWithThumbMaxMinPos(_loc5_, _loc6_, _loc7_);
  }

  setupMask(): void {
    this._maskShape = new Shape();
    this._maskShape.graphics.beginFill(16711680, 1);
    this._maskShape.graphics.drawRect(0, 0, 100, 100);
    this._maskShape.graphics.endFill();
  }

  updateMask(): void {
    if (this._maskShowAreaInnerRect == null) {
      return;
    }
    var _loc1_: Rectangle = this._maskShowAreaInnerRect.getInnerRect(this._width, this._height);
    this._maskShape.x = _loc1_.x;
    this._maskShape.y = _loc1_.y;
    var _loc2_: number = this.calculateValuePercent();
    if (this.isVertical()) {
      this._maskShape.height = _loc1_.height * _loc2_;
      this._maskShape.width = _loc1_.width;
    }
    else {
      this._maskShape.width = _loc1_.width * _loc2_;
      this._maskShape.height = _loc1_.height;
    }
    if (this._maskShape) {
      this._progressBar.mask = this._maskShape;
    }
  }

  updateSize(): void {
    this._bar.width = this._width;
    this._bar.height = this._height;
    if (this._progressBar) {
      this._progressBar.width = this._width;
      this._progressBar.height = this._height;
    }
  }

  updateThumbPos(): void {
    var _loc1_: Rectangle = null;
    var _loc4_: number = NaN;
    _loc1_ = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    _loc4_ = NaN;
    if (this._thumbShowInnerRect == null) {
      return;
    }
    _loc1_ = this._thumbShowInnerRect.getInnerRect(this._width, this._height);
    _loc4_ = this.calculateValuePercent();
    if (this.isVertical()) {
      this._thumb.x = _loc1_.x;
      _loc2_ = int(_loc1_.height);
      _loc3_ = int(_loc1_.y);
      this._thumb.y = Math.round(_loc4_ * _loc2_) + _loc3_;
    }
    else {
      this._thumb.y = _loc1_.y;
      _loc2_ = int(_loc1_.width);
      _loc3_ = int(_loc1_.x);
      this._thumb.x = Math.round(_loc4_ * _loc2_) + _loc3_;
    }
    this._thumb.tipData = this._value;
  }

  calculateValuePercent(): number {
    var _loc1_: number = NaN;
    if (this._value < this.minimum || isNaN(this._value)) {
      this._value = this.minimum;
    }
    if (this._value > this.maximum) {
      this._value = this.maximum;
    }
    if (this.maximum > this.minimum) {
      _loc1_ = (this._value - this.minimum) / (this.maximum - this.minimum);
    }
    else {
      _loc1_ = 1;
    }
    return _loc1_;
  }

  getValueWithThumbMaxMinPos(param1: number, param2: number, param3: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3;
    var _loc4_: number = param2 - param1;
    var _loc5_: number = (param3 - param1) / _loc4_;
    var _loc6_: number = this.maximum - this.minimum;
    return _loc5_ * _loc6_ + this.minimum;
  }

}
$class(Silder, "com.pickgliss.ui.controls.Silder", {
  implements: [IOrientable],
  fields(this: Silder) {
    this._bar ??= null;
    this._barStyle ??= null;
    this._isDragging ??= false;
    this._maskShape ??= null;
    this._maskShowAreaInnerRect ??= null;
    this._maskShowAreaInnerRectString ??= null;
    this._model ??= null;
    this._orientation = -1;
    this._progressBar ??= null;
    this._progressBarStyle ??= null;
    this._thumb ??= null;
    this._thumbDownOffset ??= 0;
    this._thumbShowInnerRect ??= null;
    this._thumbShowInnerRectString ??= null;
    this._thumbStyle ??= null;
    this._value ??= NaN;
  },
  describe: "a:bar:flash.display::DisplayObject:writeonly;a:barStyle:String:writeonly;a:maskShowAreaInnerRectString:String:writeonly;a:maximum:int:readwrite;a:minimum:int:readwrite;a:orientation:int:readwrite;a:progressBar:flash.display::DisplayObject:writeonly;a:progressBarStyle:String:writeonly;a:thumb:com.pickgliss.ui.controls::BaseButton:writeonly;a:thumbShowInnerRectString:String:writeonly;a:thumbStyle:String:writeonly;a:value:Number:readwrite",
});
