// Gerado de `com/pickgliss/ui/controls/Scrollbar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { IOrientable } from "../core/IOrientable";
import { BoundedRangeModel } from "./BoundedRangeModel";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Timer } from "@ddt/flash/utils/Timer";
import { InteractiveEvent } from "../../events/InteractiveEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../toplevel/StageReferance";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ComponentSetting } from "../ComponentSetting";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { BaseButton } from "./BaseButton";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class Scrollbar extends Component {
  declare _blockIncrement: number;
  declare _currentTrackClickDirction: number;
  declare _decreaseButton: BaseButton;
  declare _decreaseButtonInnerRect: InnerRectangle;
  declare _decreaseButtonInnerRectString: string;
  declare _decreaseButtonStyle: string;
  declare _increaseButton: BaseButton;
  declare _increaseButtonInnerRect: InnerRectangle;
  declare _increaseButtonInnerRectString: string;
  declare _increaseButtonStyle: string;
  declare _isDragging: boolean;
  declare _model: BoundedRangeModel;
  declare _orientation: number;
  declare _thumb: BaseButton;
  declare _thumbAreaInnerRect: InnerRectangle;
  declare _thumbAreaInnerRectString: string;
  declare _thumbDownOffset: number;
  declare _thumbMinSize: number;
  declare _thumbRect: Rectangle;
  declare _thumbStyle: string;
  declare _track: DisplayObject;
  declare _trackClickTimer: Timer;
  declare _trackInnerRect: InnerRectangle;
  declare _trackInnerRectString: string;
  declare _trackStyle: string;
  declare _unitIncrement: number;

  static readonly HORIZONTAL: number = 1;
  static readonly P_decreaseButton: string = "decreaseButton";
  static readonly P_decreaseButtonInnerRect: string = "decreaseButtonInnerRect";
  static readonly P_increaseButton: string = "increaseButton";
  static readonly P_increaseButtonInnerRect: string = "increaseButtonInnerRect";
  static readonly P_maximum: string = "maximum";
  static readonly P_minimum: string = "minimum";
  static readonly P_orientation: string = "orientation";
  static readonly P_scrollValue: string = "scrollValue";
  static readonly P_thumb: string = "thumb";
  static readonly P_thumbAreaInnerRect: string = "thumbAreaInnerRect";
  static readonly P_thumbMinSize: string = "thumbMinSize";
  static readonly P_track: string = "track";
  static readonly P_trackInnerRect: string = "trackInnerRect";
  static readonly P_valueIsAdjusting: string = "valueIsAdjusting";
  static readonly P_visibleAmount: string = "visibleAmount";
  static readonly VERTICAL: number = 0;

  constructor() {
    super();
  }

  addStateListener(param1: Function, param2: number = 0, param3: boolean = false): void {
    param2 |= 0;
    this.addEventListener(InteractiveEvent.STATE_CHANGED, param1, false, param2);
  }

  get blockIncrement(): number {
    return this._blockIncrement;
  }

  set blockIncrement(param1: number) {
    param1 |= 0;
    this._blockIncrement = param1;
  }

  set decreaseButton(param1: BaseButton) {
    if (this._decreaseButton == param1) {
      return;
    }
    if (this._decreaseButton) {
      this._decreaseButton.removeEventListener(Event.CHANGE, $m(this, "__increaseButtonClicked"));
    }
    ObjectUtils.disposeObject(this._decreaseButton);
    this._decreaseButton = param1;
    if (this._decreaseButton) {
      this._decreaseButton.pressEnable = true;
    }
    if (this._decreaseButton) {
      this._decreaseButton.addEventListener(Event.CHANGE, $m(this, "__increaseButtonClicked"));
    }
    this.onPropertiesChanged(Scrollbar.P_decreaseButton);
  }

  set decreaseButtonInnerRectString(param1: string) {
    if (this._decreaseButtonInnerRectString == param1) {
      return;
    }
    this._decreaseButtonInnerRectString = param1;
    this._decreaseButtonInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._decreaseButtonInnerRectString));
    this.onPropertiesChanged(Scrollbar.P_decreaseButtonInnerRect);
  }

  set decreaseButtonStyle(param1: string) {
    if (this._decreaseButtonStyle == param1) {
      return;
    }
    this._decreaseButtonStyle = param1;
    this.decreaseButton = ComponentFactory.Instance.creat(this._decreaseButtonStyle);
  }

  dispose(): void {
    if (this._thumb) {
      this._thumb.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbDown"));
    }
    ObjectUtils.disposeObject(this._thumb);
    this._thumb = null;
    if (this._decreaseButton) {
      this._decreaseButton.removeEventListener(Event.CHANGE, $m(this, "__decreaseButtonClicked"));
    }
    ObjectUtils.disposeObject(this._decreaseButton);
    this._decreaseButton = null;
    if (this._increaseButton) {
      this._increaseButton.removeEventListener(Event.CHANGE, $m(this, "__increaseButtonClicked"));
    }
    ObjectUtils.disposeObject(this._increaseButton);
    this._increaseButton = null;
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMoved"));
    if (this._track && $is(this._track, InteractiveObject)) {
      this._track.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onTrackClickStart"));
      this._track.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onTrackClickStop"));
      this._track.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTrackClickStop"));
      this._trackClickTimer.stop();
      this._trackClickTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTrackPressed"));
    }
    ObjectUtils.disposeObject(this._track);
    this._track = null;
    this._trackClickTimer = null;
    super.dispose();
  }

  set downButtonStyle(param1: string) {
    if (this._decreaseButtonStyle == param1) {
      return;
    }
    this._decreaseButtonStyle = param1;
    this.increaseButton = ComponentFactory.Instance.creat(this._decreaseButtonStyle);
  }

  getModel(): BoundedRangeModel {
    return this._model;
  }

  getThumbVisible(): boolean {
    return this._thumb.visible;
  }

  set increaseButton(param1: BaseButton) {
    if (this._increaseButton == param1) {
      return;
    }
    if (this._increaseButton) {
      this._increaseButton.removeEventListener(Event.CHANGE, $m(this, "__decreaseButtonClicked"));
    }
    ObjectUtils.disposeObject(this._increaseButton);
    this._increaseButton = param1;
    if (this._increaseButton) {
      this._increaseButton.pressEnable = true;
    }
    if (this._increaseButton) {
      this._increaseButton.addEventListener(Event.CHANGE, $m(this, "__decreaseButtonClicked"));
    }
    this.onPropertiesChanged(Scrollbar.P_increaseButton);
  }

  set increaseButtonInnerRectString(param1: string) {
    if (this._increaseButtonInnerRectString == param1) {
      return;
    }
    this._increaseButtonInnerRectString = param1;
    this._increaseButtonInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._increaseButtonInnerRectString));
    this.onPropertiesChanged(Scrollbar.P_increaseButtonInnerRect);
  }

  set increaseButtonStyle(param1: string) {
    if (this._increaseButtonStyle == param1) {
      return;
    }
    this._increaseButtonStyle = param1;
    this.increaseButton = ComponentFactory.Instance.creat(this._increaseButtonStyle);
  }

  isVertical(): boolean {
    return this._orientation == 0;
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
    this.onPropertiesChanged(Scrollbar.P_maximum);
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
    this.onPropertiesChanged(Scrollbar.P_minimum);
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
    this.onPropertiesChanged(Scrollbar.P_orientation);
  }

  removeStateListener(param1: Function): void {
    this.removeEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  get scrollValue(): number {
    return this.getModel().getValue();
  }

  set scrollValue(param1: number) {
    param1 |= 0;
    this.getModel().setValue(param1);
    this.onPropertiesChanged(Scrollbar.P_scrollValue);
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
      this._thumb.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbDown"));
    }
    ObjectUtils.disposeObject(this._thumb);
    this._thumb = param1;
    if (this._thumb) {
      this._thumb.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onThumbDown"));
    }
    this.onPropertiesChanged(Scrollbar.P_thumb);
  }

  set thumbAreaInnerRectString(param1: string) {
    if (this._thumbAreaInnerRectString == param1) {
      return;
    }
    this._thumbAreaInnerRectString = param1;
    this._thumbAreaInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._thumbAreaInnerRectString));
    this.onPropertiesChanged(Scrollbar.P_thumbAreaInnerRect);
  }

  get thumbMinSize(): number {
    return this._thumbMinSize;
  }

  set thumbMinSize(param1: number) {
    param1 |= 0;
    if (this._thumbMinSize == param1) {
      return;
    }
    this._thumbMinSize = param1;
    this.onPropertiesChanged(Scrollbar.P_thumbMinSize);
  }

  set thumbStyle(param1: string) {
    if (this._thumbStyle == param1) {
      return;
    }
    this._thumbStyle = param1;
    this.thumb = ComponentFactory.Instance.creat(this._thumbStyle);
  }

  set track(param1: DisplayObject) {
    if (this._track == param1) {
      return;
    }
    if (this._track && $is(this._track, InteractiveObject)) {
      this._track.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onTrackClickStart"));
      this._track.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onTrackClickStop"));
      this._track.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTrackClickStop"));
    }
    ObjectUtils.disposeObject(this._track);
    this._track = param1;
    if ($is(this._track, InteractiveObject)) {
      (this._track as InteractiveObject).mouseEnabled = true;
    }
    this._track.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onTrackClickStart"));
    this._track.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onTrackClickStop"));
    this._track.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTrackClickStop"));
    this.onPropertiesChanged(Scrollbar.P_track);
  }

  set trackInnerRectString(param1: string) {
    if (this._trackInnerRectString == param1) {
      return;
    }
    this._trackInnerRectString = param1;
    this._trackInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._trackInnerRectString));
    this.onPropertiesChanged(Scrollbar.P_trackInnerRect);
  }

  set trackStyle(param1: string) {
    if (this._trackStyle == param1) {
      return;
    }
    this._trackStyle = param1;
    this.track = ComponentFactory.Instance.creat(this._trackStyle);
  }

  get unitIncrement(): number {
    return this._unitIncrement;
  }

  set unitIncrement(param1: number) {
    param1 |= 0;
    this._unitIncrement = param1;
  }

  get valueIsAdjusting(): boolean {
    return this.getModel().getValueIsAdjusting();
  }

  set valueIsAdjusting(param1: boolean) {
    if (this.getModel().getValueIsAdjusting() == param1) {
      return;
    }
    this.getModel().setValueIsAdjusting(param1);
    this.onPropertiesChanged(Scrollbar.P_valueIsAdjusting);
  }

  get visibleAmount(): number {
    return this.getModel().getExtent();
  }

  set visibleAmount(param1: number) {
    param1 |= 0;
    if (this.getModel().getExtent() == param1) {
      return;
    }
    this.getModel().setExtent(param1);
    this.onPropertiesChanged(Scrollbar.P_visibleAmount);
  }

  __decreaseButtonClicked(param1: Event): void {
    this.scrollByIncrement(this._unitIncrement);
  }

  __increaseButtonClicked(param1: Event): void {
    this.scrollByIncrement(-this._unitIncrement);
  }

  __onModelChange(param1: InteractiveEvent): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  __onScrollValueChange(param1: InteractiveEvent): void {
    if (!this._isDragging) {
      this.updatePosByScrollvalue();
    }
  }

  __onThumbDown(param1: MouseEvent): void {
    this.valueIsAdjusting = true;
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
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbUp"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMoved"));
  }

  __onThumbMoved(param1: MouseEvent): void {
    this.scrollThumbToCurrentMousePosition();
    param1.updateAfterEvent();
  }

  __onThumbUp(param1: MouseEvent): void {
    this._isDragging = false;
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onThumbUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onThumbMoved"));
  }

  __onTrackClickStart(param1: MouseEvent): void {
    this._currentTrackClickDirction = this.getValueWithPosition(this.getMousePosition()) > this.scrollValue ? int(int(1)) : int(int(-1));
    this.scrollToAimPoint(this.getMousePosition());
    this._trackClickTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTrackPressed"));
    this._track.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onTrackClickStop"));
    this._track.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTrackClickStop"));
    this._trackClickTimer.start();
  }

  __onTrackClickStop(param1: MouseEvent): void {
    this._trackClickTimer.stop();
    this._trackClickTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTrackPressed"));
    this._track.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onTrackClickStop"));
    this._track.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onTrackClickStop"));
  }

  __onTrackPressed(param1: TimerEvent): void {
    this.scrollToAimPoint(this.getMousePosition());
  }

  addChildren(): void {
    super.addChildren();
    if (this._track) {
      this.addChild(this._track);
    }
    if (this._increaseButton) {
      this.addChild(this._increaseButton);
    }
    if (this._decreaseButton) {
      this.addChild(this._decreaseButton);
    }
    if (this._thumb) {
      this.addChild(this._thumb);
    }
  }

  getValueWithPosition(param1: Point): number {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc2_: number = int(param1.x);
    var _loc3_: number = int(param1.y);
    var _loc4_: Rectangle = this._thumbAreaInnerRect.getInnerRect(this._width, this._height);
    if (this.isVertical()) {
      _loc5_ = int(_loc4_.y);
      _loc6_ = int(_loc4_.y + _loc4_.height - this._thumbRect.height);
      _loc7_ = _loc3_;
    }
    else {
      _loc5_ = int(_loc4_.x);
      _loc6_ = int(_loc4_.x + _loc4_.width - this._thumbRect.width);
      _loc7_ = _loc2_;
    }
    return this.getValueWithThumbMaxMinPos(_loc5_, _loc6_, _loc7_);
  }

  init(): void {
    this.setupModel(new BoundedRangeModel());
    this._thumbRect = new Rectangle();
    this._trackClickTimer = new Timer(ComponentSetting.BUTTON_PRESS_STEP_TIME);
    this.addStateListener($m(this, "__onScrollValueChange"));
    super.init();
  }

  layoutComponent(): void {
    DisplayUtils.layoutDisplayWithInnerRect(this._increaseButton, this._increaseButtonInnerRect, this._width, this._height);
    DisplayUtils.layoutDisplayWithInnerRect(this._decreaseButton, this._decreaseButtonInnerRect, this._width, this._height);
    DisplayUtils.layoutDisplayWithInnerRect(this._track, this._trackInnerRect, this._width, this._height);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Scrollbar.P_decreaseButtonInnerRect) || this._changedPropeties.get(Scrollbar.P_increaseButtonInnerRect) || this._changedPropeties.get(Scrollbar.P_trackInnerRect) || this._changedPropeties.get(Scrollbar.P_thumbAreaInnerRect)) {
      this.layoutComponent();
    }
    if (this._changedPropeties.get(Scrollbar.P_maximum) || this._changedPropeties.get(Scrollbar.P_minimum) || this._changedPropeties.get(Scrollbar.P_scrollValue) || this._changedPropeties.get(Scrollbar.P_valueIsAdjusting) || this._changedPropeties.get(Scrollbar.P_visibleAmount) || this._changedPropeties.get(Scrollbar.P_thumbAreaInnerRect) || this._changedPropeties.get(Scrollbar.P_thumbMinSize) || this._changedPropeties.get(Scrollbar.P_thumb)) {
      this.updatePosByScrollvalue();
    }
  }

  scrollByIncrement(param1: number): void {
    param1 |= 0;
    this.scrollValue += param1;
  }

  scrollThumbToCurrentMousePosition(): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc1_: Point = this.getMousePosition();
    var _loc2_: number = int(_loc1_.x);
    var _loc3_: number = int(_loc1_.y);
    var _loc4_: Rectangle = this._thumbAreaInnerRect.getInnerRect(this._width, this._height);
    if (this.isVertical()) {
      _loc5_ = int(_loc4_.y);
      _loc6_ = int(_loc4_.y + _loc4_.height - this._thumbRect.height);
      _loc7_ = int(Math.min(_loc6_, Math.max(_loc5_, _loc3_ - this._thumbDownOffset)));
      this.setThumbPosAndSize(this._thumbRect.x, _loc7_, this._thumbRect.width, this._thumbRect.height);
    }
    else {
      _loc5_ = int(_loc4_.x);
      _loc6_ = int(_loc4_.x + _loc4_.width - this._thumbRect.width);
      _loc7_ = int(Math.min(_loc6_, Math.max(_loc5_, _loc2_ - this._thumbDownOffset)));
      this.setThumbPosAndSize(_loc7_, this._thumbRect.y, this._thumbRect.width, this._thumbRect.height);
    }
    var _loc8_: number = this.getValueWithThumbMaxMinPos(_loc5_, _loc6_, _loc7_);
    this.scrollValue = _loc8_;
  }

  scrollToAimPoint(param1: Point): void {
    var _loc3_: number = 0;
    var _loc2_: number = this.getValueWithPosition(param1);
    if (_loc2_ > this.scrollValue && this._currentTrackClickDirction > 0) {
      _loc3_ = this.blockIncrement;
    }
    else {
      if (!(_loc2_ < this.scrollValue && this._currentTrackClickDirction < 0)) {
        return;
      }
      _loc3_ = -this.blockIncrement;
    }
    this.scrollByIncrement(_loc3_);
  }

  setThumbPosAndSize(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    this._thumbRect.x = this._thumb.x = param1;
    this._thumbRect.y = this._thumb.y = param2;
    this._thumbRect.width = this._thumb.width = param3;
    this._thumbRect.height = this._thumb.height = param4;
  }

  updatePosByScrollvalue(): void {
    var _loc8_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc9_: number = 0;
    var _loc1_: number = this.minimum;
    var _loc2_: number = this.visibleAmount;
    var _loc3_: number = this.maximum - _loc1_;
    var _loc4_: number = this.scrollValue;
    var _loc5_: Rectangle = this._thumbAreaInnerRect.getInnerRect(this._width, this._height);
    if (_loc3_ <= 0) {
      this._thumb.visible = false;
      return;
    }
    if (this.isVertical()) {
      _loc6_ = int(_loc5_.height);
      _loc7_ = int(Math.floor(_loc6_ * (_loc2_ / _loc3_)));
      this._thumb.visible = _loc7_ > 0 && _loc7_ < _loc5_.height;
    }
    else {
      _loc6_ = int(_loc5_.width);
      _loc7_ = int(Math.floor(_loc6_ * (_loc2_ / _loc3_)));
      this._thumb.visible = _loc7_ < _loc5_.width;
    }
    this._increaseButton.mouseEnabled = this._decreaseButton.mouseEnabled = this._thumb.visible;
    if (_loc6_ > this.thumbMinSize) {
      _loc7_ = int(Math.max(_loc7_, this.thumbMinSize));
      this._increaseButton.mouseEnabled = this._decreaseButton.mouseEnabled = this._thumb.visible;
      _loc8_ = _loc6_ - _loc7_;
      if (_loc3_ - _loc2_ == 0) {
        _loc9_ = 0;
      }
      else {
        _loc9_ = int(Math.round(_loc8_ * ((_loc4_ - _loc1_) / (_loc3_ - _loc2_))));
      }
      if (this.isVertical()) {
        this.setThumbPosAndSize(_loc5_.x, _loc9_ + _loc5_.y, _loc5_.width, _loc7_);
      }
      else {
        this.setThumbPosAndSize(_loc5_.x + _loc9_, _loc5_.y, _loc7_, _loc5_.height);
      }
      return;
    }
    this._thumb.visible = false;
  }

  getValueWithThumbMaxMinPos(param1: number, param2: number, param3: number): number {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    if (param3 >= param2) {
      _loc4_ = this._model.getMaximum() - this._model.getExtent();
    }
    else {
      _loc5_ = this._model.getMaximum() - this._model.getExtent();
      _loc6_ = _loc5_ - this._model.getMinimum();
      _loc7_ = param3 - param1;
      _loc8_ = param2 - param1;
      _loc9_ = int(Math.round(_loc7_ / _loc8_ * _loc6_));
      _loc4_ = _loc9_ + this._model.getMinimum();
    }
    return _loc4_;
  }

}
$class(Scrollbar, "com.pickgliss.ui.controls.Scrollbar", {
  implements: [IOrientable],
  fields(this: Scrollbar) {
    this._blockIncrement = 20;
    this._currentTrackClickDirction = 0;
    this._decreaseButton ??= null;
    this._decreaseButtonInnerRect ??= null;
    this._decreaseButtonInnerRectString ??= null;
    this._decreaseButtonStyle ??= null;
    this._increaseButton ??= null;
    this._increaseButtonInnerRect ??= null;
    this._increaseButtonInnerRectString ??= null;
    this._increaseButtonStyle ??= null;
    this._isDragging ??= false;
    this._model ??= null;
    this._orientation ??= 0;
    this._thumb ??= null;
    this._thumbAreaInnerRect ??= null;
    this._thumbAreaInnerRectString ??= null;
    this._thumbDownOffset ??= 0;
    this._thumbMinSize ??= 0;
    this._thumbRect ??= null;
    this._thumbStyle ??= null;
    this._track ??= null;
    this._trackClickTimer ??= null;
    this._trackInnerRect ??= null;
    this._trackInnerRectString ??= null;
    this._trackStyle ??= null;
    this._unitIncrement = 2;
  },
  describe: "a:blockIncrement:int:readwrite;a:decreaseButton:com.pickgliss.ui.controls::BaseButton:writeonly;a:decreaseButtonInnerRectString:String:writeonly;a:decreaseButtonStyle:String:writeonly;a:downButtonStyle:String:writeonly;a:increaseButton:com.pickgliss.ui.controls::BaseButton:writeonly;a:increaseButtonInnerRectString:String:writeonly;a:increaseButtonStyle:String:writeonly;a:maximum:int:readwrite;a:minimum:int:readwrite;a:orientation:int:readwrite;a:scrollValue:int:readwrite;a:thumb:com.pickgliss.ui.controls::BaseButton:writeonly;a:thumbAreaInnerRectString:String:writeonly;a:thumbMinSize:int:readwrite;a:thumbStyle:String:writeonly;a:track:flash.display::DisplayObject:writeonly;a:trackInnerRectString:String:writeonly;a:trackStyle:String:writeonly;a:unitIncrement:int:readwrite;a:valueIsAdjusting:Boolean:readwrite;a:visibleAmount:int:readwrite",
});
