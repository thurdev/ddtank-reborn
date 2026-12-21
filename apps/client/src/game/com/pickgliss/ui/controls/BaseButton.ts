// Gerado de `com/pickgliss/ui/controls/BaseButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentSetting } from "../ComponentSetting";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PNGHitAreaFactory } from "../../utils/PNGHitAreaFactory";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { StageReferance } from "../../toplevel/StageReferance";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class BaseButton extends Component {
  declare _offsetCount: number;
  declare _PNGHitArea: Sprite;
  declare _back: DisplayObject;
  declare _backStyle: string;
  declare _backgoundRotation: number;
  declare _currentFrameIndex: number;
  declare _enable: boolean;
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _pressEnable: boolean;
  declare _stopMovieAtLastFrame: boolean;
  declare _displacementEnable: boolean;
  declare _pressStartTimer: Timer;
  declare _pressStepTimer: Timer;
  declare _transparentEnable: boolean;
  declare _autoSizeAble: boolean;
  declare _useLogID: number;

  static readonly P_backStyle: string = "backStyle";
  static readonly P_backgoundRotation: string = "backgoundRotation";
  static readonly P_pressEnable: string = "pressEnable";
  static readonly P_transparentEnable: string = "transparentEnable";
  static readonly P_autoSizeAble: string = "autoSizeAble";
  static readonly P_stopMovieAtLastFrame: string = "stopMovieAtLastFrame";

  constructor() {
    super();
    this.init();
    this.addEvent();
  }

  set useLogID(param1: number) {
    param1 |= 0;
    this._useLogID = param1;
  }

  get useLogID(): number {
    return this._useLogID;
  }

  get frameFilter(): any[] {
    return this._frameFilter;
  }

  set frameFilter(param1: any[]) {
    this._frameFilter = param1;
  }

  set autoSizeAble(param1: boolean) {
    if (this._autoSizeAble == param1) {
      return;
    }
    this._autoSizeAble = param1;
    this.onPropertiesChanged(BaseButton.P_autoSizeAble);
  }

  get backStyle(): string {
    return this._backStyle;
  }

  set backStyle(param1: string) {
    if (param1 == this._backStyle) {
      return;
    }
    this._backStyle = param1;
    this.backgound = ComponentFactory.Instance.creat(this._backStyle);
    this.onPropertiesChanged(BaseButton.P_backStyle);
  }

  set backgound(param1: DisplayObject) {
    if (this._back == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._back);
    this._back = param1;
    this.onPropertiesChanged(BaseButton.P_backStyle);
  }

  get backgound(): DisplayObject {
    return this._back;
  }

  set backgoundRotation(param1: number) {
    param1 |= 0;
    if (this._backgoundRotation == param1) {
      return;
    }
    this._backgoundRotation = param1;
    this.onPropertiesChanged(BaseButton.P_backgoundRotation);
  }

  get displacement(): boolean {
    return this._displacementEnable;
  }

  set displacement(param1: boolean) {
    this._displacementEnable = param1;
  }

  dispose(): void {
    this.removeEvent();
    if (this._back) {
      this._back.filters = null;
    }
    ObjectUtils.disposeObject(this._back);
    ObjectUtils.disposeObject(this._PNGHitArea);
    this._PNGHitArea = null;
    this._back = null;
    this._frameFilter = null;
    this._pressStepTimer = null;
    this._pressStartTimer = null;
    super.dispose();
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    if (this._enable == param1) {
      return;
    }
    this._enable = param1;
    this.mouseEnabled = this._enable;
    if (this._enable) {
      this.setFrame(1);
    }
    else {
      this.setFrame(4);
    }
    this.updatePosition();
  }

  updatePosition(): void {
    this.x += ComponentSetting.DISPLACEMENT_OFFSET * -this._offsetCount;
    this.y += ComponentSetting.DISPLACEMENT_OFFSET * -this._offsetCount;
    this._offsetCount = 0;
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this._frameFilter = ComponentFactory.Instance.creatFrameFilters(this._filterString);
  }

  set pressEnable(param1: boolean) {
    if (this._pressEnable == param1) {
      return;
    }
    this._pressEnable = param1;
    this.onPropertiesChanged(BaseButton.P_pressEnable);
  }

  get transparentEnable(): boolean {
    return this._transparentEnable;
  }

  set transparentEnable(param1: boolean) {
    if (this._transparentEnable == param1) {
      return;
    }
    this._transparentEnable = param1;
    this.onPropertiesChanged(BaseButton.P_transparentEnable);
  }

  __onMouseClick(param1: MouseEvent): void {
    if (!this._enable) {
      param1.stopImmediatePropagation();
    }
    else if (this._useLogID != 0 && ComponentSetting.SEND_USELOG_ID != null) {
      ComponentSetting.SEND_USELOG_ID(this._useLogID);
    }
  }

  adaptHitArea(): void {
    this._PNGHitArea.x = this._back.x;
    this._PNGHitArea.y = this._back.y;
  }

  addChildren(): void {
    if (this._back) {
      this.addChild(this._back);
    }
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
    this.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMousedown"));
  }

  set stopMovieAtLastFrame(param1: boolean) {
    if (this._stopMovieAtLastFrame == param1) {
      return;
    }
    this._stopMovieAtLastFrame = param1;
    this.onPropertiesChanged(BaseButton.P_stopMovieAtLastFrame);
  }

  get stopMovieAtLastFrame(): boolean {
    return this._stopMovieAtLastFrame;
  }

  drawHitArea(): void {
    if (this._PNGHitArea && this.contains(this._PNGHitArea)) {
      this.removeChild(this._PNGHitArea);
    }
    if (this._back == null) {
      return;
    }
    if (this._transparentEnable) {
      this._PNGHitArea = PNGHitAreaFactory.drawHitArea(DisplayUtils.getDisplayBitmapData(this._back));
      this.hitArea = this._PNGHitArea;
      this._PNGHitArea.alpha = 0;
      this.adaptHitArea();
      this.addChild(this._PNGHitArea);
    }
    else if (this._PNGHitArea && this.contains(this._PNGHitArea)) {
      this.removeChild(this._PNGHitArea);
    }
  }

  init(): void {
    super.init();
    this.mouseChildren = false;
    this.buttonMode = true;
  }

  onProppertiesUpdate(): void {
    var _loc1_: Rectangle = null;
    var _loc2_: MovieClip = null;
    var _loc3_: number = 0;
    var _loc4_: MovieClip = null;
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(BaseButton.P_pressEnable)) {
      if (this._pressEnable == true) {
        this._pressStartTimer = new Timer(ComponentSetting.BUTTON_PRESS_START_TIME, 1);
        this._pressStepTimer = new Timer(ComponentSetting.BUTTON_PRESS_STEP_TIME);
      }
    }
    if (this._changedPropeties.get(BaseButton.P_backStyle) && this._autoSizeAble) {
      if (this._back && (this._back.width > 0 || this._back.height > 0)) {
        this._width = this._back.width;
        this._height = this._back.height;
      }
    }
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      if (this._back) {
        this._back.width = this._width;
        this._back.height = this._height;
      }
    }
    if (this._changedPropeties.get(BaseButton.P_backgoundRotation)) {
      if (this._back) {
        this._back.rotation = this._backgoundRotation;
        _loc1_ = this._back.getRect(this);
        this._back.x = -_loc1_.x;
        this._back.y = -_loc1_.y;
      }
    }
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(BaseButton.P_backStyle) || this._changedPropeties.get(BaseButton.P_backgoundRotation) || this._changedPropeties.get(BaseButton.P_transparentEnable)) {
      this.drawHitArea();
    }
    this.setFrame(this._currentFrameIndex);
    if (this._changedPropeties.get(BaseButton.P_stopMovieAtLastFrame) && this._stopMovieAtLastFrame) {
      _loc2_ = $as(this._back, MovieClip);
      if (_loc2_ != null) {
        _loc3_ = 0;
        while (_loc3_ < _loc2_.numChildren) {
          _loc4_ = $as(_loc2_.getChildAt(_loc3_), MovieClip);
          if (_loc4_) {
            _loc4_.gotoAndStop(_loc4_.totalFrames);
          }
          _loc3_++;
        }
      }
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onMouseup"));
    this.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMousedown"));
    if (this._pressStartTimer) {
      this._pressStartTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onPressedStart"));
    }
    if (this._pressStepTimer) {
      this._pressStepTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onPressStepTimer"));
    }
  }

  setFrame(param1: number): void {
    param1 |= 0;
    this._currentFrameIndex = param1;
    DisplayUtils.setFrame(this._back, this._currentFrameIndex);
    if (this._frameFilter == null || param1 <= 0 || param1 > this._frameFilter.length) {
      return;
    }
    this.filters = this._frameFilter[param1 - 1];
  }

  __onMouseRollout(param1: MouseEvent): void {
    if (this._enable && !param1.buttonDown) {
      this.setFrame(1);
    }
  }

  __onMouseRollover(param1: MouseEvent): void {
    if (this._enable && !param1.buttonDown) {
      this.setFrame(2);
    }
  }

  __onMousedown(param1: MouseEvent): void {
    if (this._enable) {
      this.setFrame(3);
    }
    if (this._displacementEnable && this._offsetCount < 1) {
      this.x += ComponentSetting.DISPLACEMENT_OFFSET;
      this.y += ComponentSetting.DISPLACEMENT_OFFSET;
      ++this._offsetCount;
    }
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onMouseup"));
    if (this._pressEnable) {
      this.__onPressStepTimer(null);
      this._pressStartTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onPressedStart"));
      this._pressStartTimer.start();
    }
  }

  __onMouseup(param1: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onMouseup"));
    if (!this._enable) {
      return;
    }
    if (this._displacementEnable && this._offsetCount > -1) {
      this.x -= ComponentSetting.DISPLACEMENT_OFFSET;
      this.y -= ComponentSetting.DISPLACEMENT_OFFSET;
      --this._offsetCount;
    }
    if (!($is(param1.target, DisplayObject))) {
      this.setFrame(1);
    }
    if (param1.target == this) {
      this.setFrame(2);
    }
    else {
      this.setFrame(1);
    }
    if (this._pressEnable) {
      this._pressStartTimer.stop();
      this._pressStepTimer.stop();
      this._pressStepTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onPressStepTimer"));
    }
  }

  __onPressStepTimer(param1: TimerEvent): void {
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  __onPressedStart(param1: TimerEvent): void {
    this._pressStartTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onPressedStart"));
    this._pressStartTimer.reset();
    this._pressStartTimer.stop();
    this._pressStepTimer.start();
    this._pressStepTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onPressStepTimer"));
  }

}
$class(BaseButton, "com.pickgliss.ui.controls.BaseButton", {
  fields(this: BaseButton) {
    this._offsetCount ??= 0;
    this._PNGHitArea ??= null;
    this._back ??= null;
    this._backStyle ??= null;
    this._backgoundRotation ??= 0;
    this._currentFrameIndex = 1;
    this._enable = true;
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._pressEnable ??= false;
    this._stopMovieAtLastFrame ??= false;
    this._displacementEnable = true;
    this._pressStartTimer ??= null;
    this._pressStepTimer ??= null;
    this._transparentEnable ??= false;
    this._autoSizeAble = true;
    this._useLogID = 0;
  },
  describe: "a:useLogID:int:readwrite;a:frameFilter:Array:readwrite;a:autoSizeAble:Boolean:writeonly;a:backStyle:String:readwrite;a:backgound:flash.display::DisplayObject:readwrite;a:backgoundRotation:int:writeonly;a:displacement:Boolean:readwrite;a:enable:Boolean:readwrite;a:filterString:String:writeonly;a:pressEnable:Boolean:writeonly;a:transparentEnable:Boolean:readwrite;a:stopMovieAtLastFrame:Boolean:readwrite",
});
