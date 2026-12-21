// Gerado de `com/pickgliss/ui/controls/IconButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TextButton } from "./TextButton";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { Component } from "../core/Component";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";

export class IconButton extends TextButton {
  declare _icon: DisplayObject;
  declare _iconInnerRect: InnerRectangle;
  declare _iconInnerRectString: string;
  declare _iconStyle: string;

  static readonly P_icon: string = "icon";
  static readonly P_iconInnerRect: string = "iconInnerRect";

  constructor() {
    super();
  }

  dispose(): void {
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
    }
    this._icon = null;
    super.dispose();
  }

  set icon(param1: DisplayObject) {
    if (this._icon == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._icon);
    this._icon = param1;
    this.onPropertiesChanged(IconButton.P_icon);
  }

  set iconInnerRectString(param1: string) {
    if (this._iconInnerRectString == param1) {
      return;
    }
    this._iconInnerRectString = param1;
    this._iconInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._iconInnerRectString));
    this.onPropertiesChanged(IconButton.P_iconInnerRect);
  }

  set iconStyle(param1: string) {
    if (this._iconStyle == param1) {
      return;
    }
    this._iconStyle = param1;
    this.icon = ComponentFactory.Instance.creat(this._iconStyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._icon) {
      this.addChild(this._icon);
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(IconButton.P_iconInnerRect) || this._changedPropeties.get(IconButton.P_icon)) {
      this.updateIconPos();
    }
  }

  updateIconPos(): void {
    if (this._icon && this._iconInnerRect) {
      DisplayUtils.layoutDisplayWithInnerRect(this._icon, this._iconInnerRect, this._width, this._height);
    }
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    DisplayUtils.setFrame(this._icon, param1);
  }

}
$class(IconButton, "com.pickgliss.ui.controls.IconButton", {
  fields(this: IconButton) {
    this._icon ??= null;
    this._iconInnerRect ??= null;
    this._iconInnerRectString ??= null;
    this._iconStyle ??= null;
  },
  describe: "a:icon:flash.display::DisplayObject:writeonly;a:iconInnerRectString:String:writeonly;a:iconStyle:String:writeonly",
});
