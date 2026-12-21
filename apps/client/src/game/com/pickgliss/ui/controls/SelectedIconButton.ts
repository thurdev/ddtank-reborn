// Gerado de `com/pickgliss/ui/controls/SelectedIconButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SelectedButton } from "./SelectedButton";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { Component } from "../core/Component";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";

export class SelectedIconButton extends SelectedButton {
  declare _selectedIcon: DisplayObject;
  declare _selectedIconInnerRect: InnerRectangle;
  declare _selectedIconInnerRectString: string;
  declare _selectedIconStyle: string;
  declare _unselectedIcon: DisplayObject;
  declare _unselectedIconInnerRect: InnerRectangle;
  declare _unselectedIconInnerRectString: string;
  declare _unselectedIconStyle: string;

  static readonly P_icon: string = "icon";
  static readonly P_iconInnerRect: string = "iconInnerRect";

  constructor() {
    super();
  }

  dispose(): void {
    super.dispose();
  }

  set selected(param1: boolean) {
    this._selected = param1;
    if (this._selectedButton) {
      this._selectedButton.visible = this._selected;
    }
    if (this._unSelectedButton) {
      this._unSelectedButton.visible = !this._selected;
    }
    if (this._selectedIcon) {
      this._selectedIcon.visible = this._selected;
    }
    if (this._unselectedIcon) {
      this._unselectedIcon.visible = !this._selected;
    }
    this.dispatchEvent(new Event(Event.SELECT));
    this.drawHitArea();
  }

  set selectedIcon(param1: DisplayObject) {
    if (this._selectedIcon == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._selectedIcon);
    this._selectedIcon = param1;
    this.onPropertiesChanged(SelectedIconButton.P_icon);
  }

  set selectedIconInnerRectString(param1: string) {
    if (this._selectedIconInnerRectString == param1) {
      return;
    }
    this._selectedIconInnerRectString = param1;
    this._selectedIconInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._selectedIconInnerRectString));
    this.onPropertiesChanged(SelectedIconButton.P_iconInnerRect);
  }

  set selectedIconStyle(param1: string) {
    if (this._selectedIconStyle == param1) {
      return;
    }
    this._selectedIconStyle = param1;
    this._selectedIcon = ComponentFactory.Instance.creat(this._selectedIconStyle);
  }

  set unselectedIcon(param1: DisplayObject) {
    if (this._unselectedIcon == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._unselectedIcon);
    this._unselectedIcon = param1;
    this.onPropertiesChanged(SelectedIconButton.P_icon);
  }

  set unselectedIconInnerRectString(param1: string) {
    if (this._unselectedIconInnerRectString == param1) {
      return;
    }
    this._unselectedIconInnerRectString = param1;
    this._unselectedIconInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._unselectedIconInnerRectString));
    this.onPropertiesChanged(SelectedIconButton.P_iconInnerRect);
  }

  set unselectedIconStyle(param1: string) {
    if (this._unselectedIconStyle == param1) {
      return;
    }
    this._unselectedIconStyle = param1;
    this._unselectedIcon = ComponentFactory.Instance.creat(this._unselectedIconStyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._selectedIcon) {
      this.addChild(this._selectedIcon);
    }
    if (this._unselectedIcon) {
      this.addChild(this._unselectedIcon);
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(SelectedIconButton.P_iconInnerRect) || this._changedPropeties.get(SelectedIconButton.P_icon)) {
      this.updateIconPos();
    }
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    DisplayUtils.setFrame(this._selectedIcon, param1);
    DisplayUtils.setFrame(this._unselectedIcon, param1);
  }

  updateIconPos(): void {
    if (this._unselectedIcon && this._unselectedIconInnerRect) {
      DisplayUtils.layoutDisplayWithInnerRect(this._unselectedIcon, this._unselectedIconInnerRect, this._width, this._height);
    }
    if (this._selectedIcon && this._selectedIconInnerRect) {
      DisplayUtils.layoutDisplayWithInnerRect(this._selectedIcon, this._selectedIconInnerRect, this._width, this._height);
    }
  }

  get selected(): any { return super.selected; }
}
$class(SelectedIconButton, "com.pickgliss.ui.controls.SelectedIconButton", {
  fields(this: SelectedIconButton) {
    this._selectedIcon ??= null;
    this._selectedIconInnerRect ??= null;
    this._selectedIconInnerRectString ??= null;
    this._selectedIconStyle ??= null;
    this._unselectedIcon ??= null;
    this._unselectedIconInnerRect ??= null;
    this._unselectedIconInnerRectString ??= null;
    this._unselectedIconStyle ??= null;
  },
  describe: "a:selected:Boolean:writeonly;a:selectedIcon:flash.display::DisplayObject:writeonly;a:selectedIconInnerRectString:String:writeonly;a:selectedIconStyle:String:writeonly;a:unselectedIcon:flash.display::DisplayObject:writeonly;a:unselectedIconInnerRectString:String:writeonly;a:unselectedIconStyle:String:writeonly",
});
