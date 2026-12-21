// Gerado de `com/pickgliss/ui/controls/Frame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../toplevel/StageReferance";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../events/FrameEvent";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { Point } from "@ddt/flash/geom/Point";
import type { BaseButton } from "./BaseButton";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { OuterRectPos } from "../../geom/OuterRectPos";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class Frame extends Component {
  declare _backStyle: string;
  declare _backgound: DisplayObject;
  declare _closeButton: BaseButton;
  declare _closeInnerRect: InnerRectangle;
  declare _closeInnerRectString: string;
  declare _closestyle: string;
  declare _container: Sprite;
  declare _containerPosString: string;
  declare _containerX: number;
  declare _containerY: number;
  declare _moveEnable: boolean;
  declare _moveInnerRect: InnerRectangle;
  declare _moveInnerRectString: string;
  declare _moveRect: Sprite;
  declare _title: TextField;
  declare _titleStyle: string;
  declare _titleText: string;
  declare _disposeChildren: boolean;
  declare _titleOuterRectPosString: string;
  declare _titleOuterRectPos: OuterRectPos;
  declare _escEnable: boolean;
  declare _enterEnable: boolean;

  static readonly P_backgound: string = "backgound";
  static readonly P_closeButton: string = "closeButton";
  static readonly P_closeInnerRect: string = "closeInnerRect";
  static readonly P_containerX: string = "containerX";
  static readonly P_containerY: string = "containerY";
  static readonly P_disposeChildren: string = "disposeChildren";
  static readonly P_moveEnable: string = "moveEnable";
  static readonly P_moveInnerRect: string = "moveInnerRect";
  static readonly P_title: string = "title";
  static readonly P_titleText: string = "titleText";
  static readonly P_titleOuterRectPos: string = "titleOuterRectPos";
  static readonly P_escEnable: string = "escEnable";
  static readonly P_enterEnable: string = "enterEnable";

  constructor() {
    super();
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    this.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMouseClickSetFocus"));
  }

  __onMouseClickSetFocus(param1: MouseEvent): void {
    StageReferance.stage.focus = $as(param1.target, InteractiveObject);
  }

  addToContent(param1: DisplayObject): void {
    this._container.addChild(param1);
  }

  set backStyle(param1: string) {
    if (this._backStyle == param1) {
      return;
    }
    this._backStyle = param1;
    this.backgound = ComponentFactory.Instance.creat(this._backStyle);
  }

  set backgound(param1: DisplayObject) {
    if (this._backgound == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._backgound);
    this._backgound = param1;
    if ($is(this._backgound, InteractiveObject)) {
      (this._backgound as InteractiveObject).mouseEnabled = true;
    }
    this.onPropertiesChanged(Frame.P_backgound);
  }

  get closeButton(): BaseButton {
    return this._closeButton;
  }

  set closeButton(param1: BaseButton) {
    if (this._closeButton == param1) {
      return;
    }
    if (this._closeButton) {
      this._closeButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
      ObjectUtils.disposeObject(this._closeButton);
    }
    this._closeButton = param1;
    this.onPropertiesChanged(Frame.P_closeButton);
  }

  set closeInnerRectString(param1: string) {
    if (this._closeInnerRectString == param1) {
      return;
    }
    this._closeInnerRectString = param1;
    this._closeInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._closeInnerRectString));
    this.onPropertiesChanged(Frame.P_closeInnerRect);
  }

  set closestyle(param1: string) {
    if (this._closestyle == param1) {
      return;
    }
    this._closestyle = param1;
    this.closeButton = ComponentFactory.Instance.creat(this._closestyle);
  }

  set containerX(param1: number) {
    param1 = +param1;
    if (this._containerX == param1) {
      return;
    }
    this._containerX = param1;
    this.onPropertiesChanged(Frame.P_containerX);
  }

  set containerY(param1: number) {
    param1 = +param1;
    if (this._containerY == param1) {
      return;
    }
    this._containerY = param1;
    this.onPropertiesChanged(Frame.P_containerY);
  }

  set titleOuterRectPosString(param1: string) {
    if (this._titleOuterRectPosString == param1) {
      return;
    }
    this._titleOuterRectPosString = param1;
    this._titleOuterRectPos = ClassUtils.CreatInstance(ClassUtils.OUTTERRECPOS, ComponentFactory.parasArgs(this._titleOuterRectPosString));
    this.onPropertiesChanged(Frame.P_titleOuterRectPos);
  }

  dispose(): void {
    var _loc1_: DisplayObject = $as(StageReferance.stage.focus, DisplayObject);
    if (_loc1_ && this.contains(_loc1_)) {
      StageReferance.stage.focus = null;
    }
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onFrameMoveStop"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMoveWindow"));
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    this.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMouseClickSetFocus"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    if (this._backgound) {
      ObjectUtils.disposeObject(this._backgound);
    }
    this._backgound = null;
    if (this._closeButton) {
      this._closeButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
      ObjectUtils.disposeObject(this._closeButton);
    }
    this._closeButton = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._disposeChildren) {
      ObjectUtils.disposeAllChildren(this._container);
    }
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this._moveRect) {
      this._moveRect.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onFrameMoveStart"));
    }
    ObjectUtils.disposeObject(this._moveRect);
    this._moveRect = null;
    super.dispose();
  }

  get disposeChildren(): boolean {
    return this._disposeChildren;
  }

  set disposeChildren(param1: boolean) {
    if (this._disposeChildren == param1) {
      return;
    }
    this._disposeChildren = param1;
    this.onPropertiesChanged(Frame.P_disposeChildren);
  }

  set moveEnable(param1: boolean) {
    if (this._moveEnable == param1) {
      return;
    }
    this._moveEnable = param1;
    this.onPropertiesChanged(Frame.P_moveEnable);
  }

  set moveInnerRectString(param1: string) {
    if (this._moveInnerRectString == param1) {
      return;
    }
    this._moveInnerRectString = param1;
    this._moveInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._moveInnerRectString));
    this.onPropertiesChanged(Frame.P_moveInnerRect);
  }

  set title(param1: TextField) {
    if (this._title == param1) {
      return;
    }
    this._title = param1;
    this.onPropertiesChanged(Frame.P_title);
  }

  set titleStyle(param1: string) {
    if (this._titleStyle == param1) {
      return;
    }
    this._titleStyle = param1;
    this.title = ComponentFactory.Instance.creat(this._titleStyle);
  }

  set titleText(param1: string) {
    if (this._titleText == param1) {
      return;
    }
    this._titleText = param1;
    this.onPropertiesChanged(Frame.P_titleText);
  }

  __onAddToStage(param1: Event): void {
    this.stage.focus = this;
  }

  __onCloseClick(param1: MouseEvent): void {
    this.onResponse(FrameEvent.CLOSE_CLICK);
  }

  __onKeyDown(param1: KeyboardEvent): void {
    var _loc2_: DisplayObject = $as(StageReferance.stage.focus, DisplayObject);
    if (DisplayUtils.isTargetOrContain(_loc2_, this)) {
      if (param1.keyCode == Keyboard.ENTER && this.enterEnable) {
        if ($is(_loc2_, TextField) && (_loc2_ as TextField).type == TextFieldType.INPUT) {
          return;
        }
        this.onResponse(FrameEvent.ENTER_CLICK);
        param1.stopImmediatePropagation();
      }
      else if (param1.keyCode == Keyboard.ESCAPE && this.escEnable) {
        this.onResponse(FrameEvent.ESC_CLICK);
        param1.stopImmediatePropagation();
      }
    }
  }

  set escEnable(param1: boolean) {
    if (this._escEnable == param1) {
      return;
    }
    this._escEnable = param1;
    this.onPropertiesChanged(Frame.P_escEnable);
  }

  get escEnable(): boolean {
    return this._escEnable;
  }

  set enterEnable(param1: boolean) {
    if (this._enterEnable == param1) {
      return;
    }
    this._enterEnable = param1;
    this.onPropertiesChanged(Frame.P_enterEnable);
  }

  get enterEnable(): boolean {
    return this._enterEnable;
  }

  onResponse(param1: number): void {
    param1 |= 0;
    this.dispatchEvent(new FrameEvent(param1));
  }

  __onFrameMoveStart(param1: MouseEvent): void {
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMoveWindow"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onFrameMoveStop"));
    this.startDrag();
  }

  __onFrameMoveStop(param1: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onFrameMoveStop"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMoveWindow"));
    this.stopDrag();
  }

  addChildren(): void {
    if (this._backgound) {
      this.addChild(this._backgound);
    }
    if (this._title) {
      this.addChild(this._title);
    }
    this.addChild(this._moveRect);
    this.addChild(this._container);
    if (this._closeButton) {
      this.addChild(this._closeButton);
    }
  }

  init(): void {
    this._container = new Sprite();
    this._moveRect = new Sprite();
    super.init();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if ((this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) && this._backgound != null) {
      this._backgound.width = this._width;
      this._backgound.height = this._height;
      this.updateClosePos();
    }
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Frame.P_moveInnerRect)) {
      this.updateMoveRect();
    }
    if (this._changedPropeties.get(Frame.P_closeButton)) {
      this._closeButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    }
    if (this._changedPropeties.get(Frame.P_closeButton) || this._changedPropeties.get(Frame.P_closeInnerRect)) {
      this.updateClosePos();
    }
    if (this._changedPropeties.get(Frame.P_containerX) || this._changedPropeties.get(Frame.P_containerY)) {
      this.updateContainerPos();
    }
    if (this._changedPropeties.get(Frame.P_titleOuterRectPos) || this._changedPropeties.get(Frame.P_titleText) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      if (this._title != null) {
        this._title.text = this._titleText;
      }
      this.updateTitlePos();
    }
    if (this._changedPropeties.get(Frame.P_moveEnable)) {
      if (this._moveEnable) {
        this._moveRect.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onFrameMoveStart"));
      }
      else {
        this._moveRect.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onFrameMoveStart"));
      }
    }
    if (this._escEnable || this._enterEnable) {
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    }
    else {
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    }
  }

  updateClosePos(): void {
    if (this._closeButton && this._closeInnerRect) {
      DisplayUtils.layoutDisplayWithInnerRect(this._closeButton, this._closeInnerRect, this._width, this._height);
    }
  }

  updateContainerPos(): void {
    this._container.x = this._containerX;
    this._container.y = this._containerY;
  }

  updateMoveRect(): void {
    if (this._moveInnerRect == null) {
      return;
    }
    var _loc1_: Rectangle = this._moveInnerRect.getInnerRect(this._width, this._height);
    this._moveRect.graphics.clear();
    this._moveRect.graphics.beginFill(0, 0);
    this._moveRect.graphics.drawRect(_loc1_.x, _loc1_.y, _loc1_.width, _loc1_.height);
    this._moveRect.graphics.endFill();
  }

  updateTitlePos(): void {
    var _loc1_: Point = null;
    if (this._title == null) {
      return;
    }
    if (this._titleOuterRectPos == null) {
      return;
    }
    _loc1_ = this._titleOuterRectPos.getPos(this._title.width, this._title.height, this._width, this._height);
    this._title.x = _loc1_.x;
    this._title.y = _loc1_.y;
  }

  __onMoveWindow(param1: MouseEvent): void {
    if (DisplayUtils.isInTheStage(new Point(param1.localX, param1.localY), this)) {
      param1.updateAfterEvent();
    }
    else {
      this.__onFrameMoveStop(null);
    }
  }

}
$class(Frame, "com.pickgliss.ui.controls.Frame", {
  fields(this: Frame) {
    this._backStyle ??= null;
    this._backgound ??= null;
    this._closeButton ??= null;
    this._closeInnerRect ??= null;
    this._closeInnerRectString ??= null;
    this._closestyle ??= null;
    this._container ??= null;
    this._containerPosString ??= null;
    this._containerX ??= NaN;
    this._containerY ??= NaN;
    this._moveEnable ??= false;
    this._moveInnerRect ??= null;
    this._moveInnerRectString = "";
    this._moveRect ??= null;
    this._title ??= null;
    this._titleStyle ??= null;
    this._titleText = "";
    this._disposeChildren = true;
    this._titleOuterRectPosString ??= null;
    this._titleOuterRectPos ??= null;
    this._escEnable ??= false;
    this._enterEnable ??= false;
  },
  describe: "a:backStyle:String:writeonly;a:backgound:flash.display::DisplayObject:writeonly;a:closeButton:com.pickgliss.ui.controls::BaseButton:readwrite;a:closeInnerRectString:String:writeonly;a:closestyle:String:writeonly;a:containerX:Number:writeonly;a:containerY:Number:writeonly;a:titleOuterRectPosString:String:writeonly;a:disposeChildren:Boolean:readwrite;a:moveEnable:Boolean:writeonly;a:moveInnerRectString:String:writeonly;a:title:flash.text::TextField:writeonly;a:titleStyle:String:writeonly;a:titleText:String:writeonly;a:escEnable:Boolean:readwrite;a:enterEnable:Boolean:readwrite",
});
