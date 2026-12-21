// Gerado de `com/pickgliss/ui/controls/DisplayObjectViewport.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { IViewprot } from "../core/IViewprot";
import { Shape } from "@ddt/flash/display/Shape";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IntPoint } from "../../geom/IntPoint";
import { InteractiveEvent } from "../../events/InteractiveEvent";
import { ComponentEvent } from "../../events/ComponentEvent";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { IntDimension } from "../../geom/IntDimension";
import { ComponentSetting } from "../ComponentSetting";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { IntRectangle } from "../../geom/IntRectangle";

export class DisplayObjectViewport extends Component {
  declare _horizontalBlockIncrement: number;
  declare _horizontalUnitIncrement: number;
  declare _maskShape: Shape;
  declare _mouseActiveObjectShape: Shape;
  declare _verticalBlockIncrement: number;
  declare _verticalUnitIncrement: number;
  declare _viewContainer: Sprite;
  declare _viewHeight: number;
  declare _viewPosition: IntPoint;
  declare _viewWidth: number;
  declare _view: DisplayObject;

  static readonly P_horizontalBlockIncrement: string = "horizontalBlockIncrement";
  static readonly P_horizontalUnitIncrement: string = "horizontalUnitIncrement";
  static readonly P_verticalBlockIncrement: string = "verticalBlockIncrement";
  static readonly P_verticalUnitIncrement: string = "verticalUnitIncrement";
  static readonly P_view: string = "view";
  static readonly P_viewPosition: string = "viewPosition";

  constructor() {
    super();
  }

  addStateListener(param1: Function, param2: number = 0, param3: boolean = false): void {
    param2 |= 0;
    this.addEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  dispose(): void {
    if ($is(this._view, Component)) {
      (this._view as Component).removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
    }
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    if (this._mouseActiveObjectShape) {
      ObjectUtils.disposeObject(this._mouseActiveObjectShape);
    }
    this._mouseActiveObjectShape = null;
    if (this._maskShape) {
      ObjectUtils.disposeObject(this._maskShape);
    }
    this._maskShape = null;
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
    this.onPropertiesChanged(DisplayObjectViewport.P_horizontalBlockIncrement);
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
    this.onPropertiesChanged(DisplayObjectViewport.P_horizontalUnitIncrement);
  }

  removeStateListener(param1: Function): void {
    this.removeEventListener(InteractiveEvent.STATE_CHANGED, param1);
  }

  scrollRectToVisible(param1: IntRectangle): void {
    this.viewPosition = new IntPoint(param1.x, param1.y);
  }

  setView(param1: DisplayObject): void {
    if (this._view == param1) {
      return;
    }
    if ($is(this._view, Component)) {
      (this._view as Component).removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
    }
    if (this._view) {
      ObjectUtils.disposeObject(param1);
    }
    this._view = param1;
    if ($is(this._view, Component)) {
      (this._view as Component).addEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
    }
    this.onPropertiesChanged(DisplayObjectViewport.P_view);
  }

  setViewportTestSize(param1: IntDimension): void {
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
    this.onPropertiesChanged(DisplayObjectViewport.P_verticalBlockIncrement);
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
    this.onPropertiesChanged(DisplayObjectViewport.P_verticalUnitIncrement);
  }

  get viewPosition(): IntPoint {
    return this._viewPosition;
  }

  set viewPosition(param1: IntPoint) {
    if (this._viewPosition.equals(param1)) {
      return;
    }
    this._viewPosition.setLocation(param1);
    this.onPropertiesChanged(DisplayObjectViewport.P_viewPosition);
  }

  invalidateView(): void {
    this.onPropertiesChanged(DisplayObjectViewport.P_view);
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._mouseActiveObjectShape);
    this.addChild(this._maskShape);
    this.addChild(this._viewContainer);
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

  fireStateChanged(param1: boolean = true): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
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
    this._viewContainer = new Sprite();
    this._viewPosition = new IntPoint(0, 0);
    super.init();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      this.updateShowMask();
    }
    if (this._changedPropeties.get(DisplayObjectViewport.P_view) || this._changedPropeties.get(DisplayObjectViewport.P_viewPosition)) {
      this._viewWidth = int(this._view.width);
      this._viewHeight = int(this._view.height);
      this._viewContainer.addChild(this._view);
      this._view.mask = this._maskShape;
      this.updatePos();
      this.fireStateChanged();
    }
  }

  restrictionViewPos(param1: IntPoint): IntPoint {
    var _loc2_: IntPoint = this.getViewMaxPos();
    param1.x = int(Math.max(0, Math.min(_loc2_.x, param1.x)));
    param1.y = int(Math.max(0, Math.min(_loc2_.y, param1.y)));
    return param1;
  }

  updatePos(): void {
    this.restrictionViewPos(this._viewPosition);
    this._view.x = -this._viewPosition.x;
    this._view.y = -this._viewPosition.y;
  }

  updateShowMask(): void {
    this._mouseActiveObjectShape.width = this._maskShape.width = this._width;
    this._mouseActiveObjectShape.height = this._maskShape.height = this._height;
  }

  __onResize(param1: ComponentEvent): void {
    if (param1.changedProperties.get(Component.P_height) || param1.changedProperties.get(Component.P_width)) {
      this.onPropertiesChanged(DisplayObjectViewport.P_view);
    }
  }

}
$class(DisplayObjectViewport, "com.pickgliss.ui.controls.DisplayObjectViewport", {
  implements: [IViewprot],
  fields(this: DisplayObjectViewport) {
    this._horizontalBlockIncrement ??= 0;
    this._horizontalUnitIncrement ??= 0;
    this._maskShape ??= null;
    this._mouseActiveObjectShape ??= null;
    this._verticalBlockIncrement ??= 0;
    this._verticalUnitIncrement ??= 0;
    this._viewContainer ??= null;
    this._viewHeight ??= 0;
    this._viewPosition ??= null;
    this._viewWidth ??= 0;
    this._view ??= null;
    this._horizontalBlockIncrement = ComponentSetting.SCROLL_BLOCK_INCREMENT;
    this._horizontalUnitIncrement = ComponentSetting.SCROLL_UINT_INCREMENT;
    this._verticalBlockIncrement = ComponentSetting.SCROLL_BLOCK_INCREMENT;
    this._verticalUnitIncrement = ComponentSetting.SCROLL_UINT_INCREMENT;
  },
  describe: "a:horizontalBlockIncrement:int:readwrite;a:horizontalUnitIncrement:int:readwrite;a:verticalBlockIncrement:int:readwrite;a:verticalUnitIncrement:int:readwrite;a:viewPosition:com.pickgliss.geom::IntPoint:readwrite",
});
