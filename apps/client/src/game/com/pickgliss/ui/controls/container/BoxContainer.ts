// Gerado de `com/pickgliss/ui/controls/container/BoxContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../core/Component";
import { ComponentEvent } from "../../../events/ComponentEvent";
import { ObjectUtils } from "../../../utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BoxContainer extends Component {
  declare _childrenList: DisplayObject[];
  declare _isReverAdd: boolean;
  declare _spacing: number;
  declare _strictSize: number;
  declare _autoSize: number;

  static readonly P_childRefresh: string = "childRefresh";
  static readonly P_childResize: string = "childResize";
  static readonly P_isReverAdd: string = "isReverAdd";
  static readonly P_spacing: string = "spacing";
  static readonly P_strictSize: string = "strictSize";
  static readonly P_autoSize: string = "autoSize";
  static readonly LEFT_OR_TOP: number = 0;
  static readonly RIGHT_OR_BOTTOM: number = 1;
  static readonly CENTER: number = 2;

  constructor() {
    super();
  }

  addChild<T extends DisplayObject>(param1: T): T {
    if (this._childrenList.indexOf(param1) > -1) {
      return param1;
    }
    if (!this._isReverAdd) {
      this._childrenList.push(super.addChild(param1));
    }
    else {
      this._childrenList.push(super.addChildAt(param1, 0));
    }
    param1.addEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
    this.onPropertiesChanged(BoxContainer.P_childRefresh);
    return param1;
  }

  dispose(): void {
    this.disposeAllChildren();
    this._childrenList = null;
    super.dispose();
  }

  disposeAllChildren(): void {
    var _loc2_: DisplayObject = null;
    var _loc1_: number = 0;
    while (_loc1_ < this.numChildren) {
      _loc2_ = this.getChildAt(_loc1_);
      _loc2_.removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
      _loc1_++;
    }
    ObjectUtils.disposeAllChildren(this);
  }

  set isReverAdd(param1: boolean) {
    if (this._isReverAdd == param1) {
      return;
    }
    this._isReverAdd = param1;
    this.onPropertiesChanged(BoxContainer.P_isReverAdd);
  }

  refreshChildPos(): void {
    this.onPropertiesChanged(BoxContainer.P_childResize);
  }

  removeAllChild(): void {
    while (this.numChildren > 0) {
      this.removeChildAt(0);
    }
    this._childrenList.length = 0;
  }

  removeChild<T extends DisplayObject>(param1: T): T {
    param1.removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onResize"));
    this._childrenList.splice(this._childrenList.indexOf(param1), 1);
    super.removeChild(param1);
    this.onPropertiesChanged(BoxContainer.P_childRefresh);
    return param1;
  }

  reverChildren(): void {
    var _loc1_: DisplayObject[] = [];
    while (this.numChildren > 0) {
      _loc1_.push(this.removeChildAt(0));
    }
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      this.addChild(_loc1_[_loc2_]);
      _loc2_++;
    }
  }

  set autoSize(param1: number) {
    param1 |= 0;
    if (this._autoSize == param1) {
      return;
    }
    this._autoSize = param1;
    this.onPropertiesChanged(BoxContainer.P_autoSize);
  }

  get spacing(): number {
    return this._spacing;
  }

  set spacing(param1: number) {
    param1 = +param1;
    if (this._spacing == param1) {
      return;
    }
    this._spacing = param1;
    this.onPropertiesChanged(BoxContainer.P_spacing);
  }

  set strictSize(param1: number) {
    param1 = +param1;
    if (this._strictSize == param1) {
      return;
    }
    this._strictSize = param1;
    this.onPropertiesChanged(BoxContainer.P_strictSize);
  }

  arrange(): void {
  }

  get isStrictSize(): boolean {
    return this._strictSize > 0;
  }

  onProppertiesUpdate(): void {
    this.arrange();
  }

  __onResize(param1: ComponentEvent): void {
    if (param1.changedProperties.get(Component.P_height) || param1.changedProperties.get(Component.P_width)) {
      this.onPropertiesChanged(BoxContainer.P_childRefresh);
    }
  }

}
$class(BoxContainer, "com.pickgliss.ui.controls.container.BoxContainer", {
  fields(this: BoxContainer) {
    this._childrenList ??= null;
    this._isReverAdd ??= false;
    this._spacing = 0;
    this._strictSize = -1;
    this._autoSize = 0;
    this._childrenList = [];
  },
  describe: "a:isReverAdd:Boolean:writeonly;a:autoSize:int:writeonly;a:spacing:Number:readwrite;a:strictSize:Number:writeonly",
});
