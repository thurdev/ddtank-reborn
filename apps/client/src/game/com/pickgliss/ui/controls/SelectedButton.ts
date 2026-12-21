// Gerado de `com/pickgliss/ui/controls/SelectedButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "./BaseButton";
import { ISelectable } from "./ISelectable";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { PNGHitAreaFactory } from "../../utils/PNGHitAreaFactory";
import { ComponentFactory } from "../ComponentFactory";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class SelectedButton extends BaseButton {
  declare _selected: boolean;
  declare _selectedButton: DisplayObject;
  declare _selectedStyle: string;
  declare _unSelectedButton: DisplayObject;
  declare _unSelectedStyle: string;
  declare _autoSelect: boolean;
  declare _selectHitArea: Sprite;
  declare _unSelectHitArea: Sprite;

  static readonly P_selectedStyle: string = "selectedStyle";
  static readonly P_unSelectedStyle: string = "unSelectedStyle";

  constructor() {
    super();
  }

  set autoSelect(param1: boolean) {
    if (this._autoSelect == param1) {
      return;
    }
    this._autoSelect = param1;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._selectedButton);
    this._selectedButton = null;
    ObjectUtils.disposeObject(this._unSelectedButton);
    this._unSelectedButton = null;
    ObjectUtils.disposeObject(this._selectHitArea);
    ObjectUtils.disposeObject(this._unSelectHitArea);
    this._selectHitArea = null;
    this._unSelectHitArea = null;
    super.dispose();
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    this._selected = param1;
    if (this._selectedButton) {
      this._selectedButton.visible = this._selected;
    }
    if (this._unSelectedButton) {
      this._unSelectedButton.visible = !this._selected;
    }
    this.dispatchEvent(new Event(Event.SELECT));
    this.drawHitArea();
  }

  get selectedStyle(): string {
    return this._selectedStyle;
  }

  set selectedStyle(param1: string) {
    if (this._selectedStyle == param1) {
      return;
    }
    this._selectedStyle = param1;
    this.onPropertiesChanged(SelectedButton.P_selectedStyle);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    if (this._selectedButton) {
      DisplayUtils.setFrame(this._selectedButton, this._currentFrameIndex);
    }
    if (this._unSelectedButton) {
      DisplayUtils.setFrame(this._unSelectedButton, this._currentFrameIndex);
    }
  }

  setSelectedButton(param1: DisplayObject): void {
    ObjectUtils.disposeObject(this._selectedButton);
    this._selectedButton = param1;
    DisplayUtils.setDisplayObjectNotEnable(this._selectedButton);
    this.setFrame(1);
  }

  setUnselectedButton(param1: DisplayObject): void {
    ObjectUtils.disposeObject(this._unSelectedButton);
    this._unSelectedButton = param1;
    DisplayUtils.setDisplayObjectNotEnable(this._unSelectedButton);
    this.setFrame(1);
  }

  get unSelectedStyle(): string {
    return this._unSelectedStyle;
  }

  set unSelectedStyle(param1: string) {
    if (this._unSelectedStyle == param1) {
      return;
    }
    this._unSelectedStyle = param1;
    this.onPropertiesChanged(SelectedButton.P_unSelectedStyle);
  }

  __onMouseClick(param1: MouseEvent): void {
    super.__onMouseClick(param1);
    if (this._autoSelect) {
      this.selected = !this._selected;
    }
  }

  adaptHitArea(): void {
    this._PNGHitArea.alpha = 0;
    this._PNGHitArea.x = !!this._selected ? Number(Number(this._selectedButton.x)) : Number(Number(this._unSelectedButton.x));
    this._PNGHitArea.y = !!this._selected ? Number(Number(this._selectedButton.y)) : Number(Number(this._unSelectedButton.y));
  }

  addChildren(): void {
    super.addChildren();
    if (this._selectedButton) {
      this.addChild(this._selectedButton);
    }
    if (this._unSelectedButton) {
      this.addChild(this._unSelectedButton);
    }
  }

  drawHitArea(): void {
    if (this._PNGHitArea && this.contains(this._PNGHitArea)) {
      this.removeChild(this._PNGHitArea);
    }
    if (this._transparentEnable) {
      if (this._selectHitArea == null) {
        this._selectHitArea = PNGHitAreaFactory.drawHitArea(DisplayUtils.getDisplayBitmapData(this._selectedButton));
      }
      if (this._unSelectHitArea == null) {
        this._unSelectHitArea = PNGHitAreaFactory.drawHitArea(DisplayUtils.getDisplayBitmapData(this._unSelectedButton));
      }
      this._PNGHitArea = !!this._selected ? this._selectHitArea : this._unSelectHitArea;
      this.adaptHitArea();
      this._PNGHitArea.alpha = 0;
      this.hitArea = this._PNGHitArea;
      this.addChild(this._PNGHitArea);
    }
    else if (this._PNGHitArea && this.contains(this._PNGHitArea)) {
      this.removeChild(this._PNGHitArea);
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(SelectedButton.P_unSelectedStyle)) {
      this.setUnselectedButton(ComponentFactory.Instance.creat(this._unSelectedStyle));
      this.selected = this._selected;
      if (this._selectedButton) {
        this._width = this._selectedButton.width;
        this._height = this._selectedButton.height;
      }
    }
    if (this._changedPropeties.get(SelectedButton.P_selectedStyle)) {
      this.setSelectedButton(ComponentFactory.Instance.creat(this._selectedStyle));
      this.selected = this._selected;
      if (this._unSelectedButton) {
        this._width = this._unSelectedButton.width;
        this._height = this._unSelectedButton.height;
      }
    }
  }

}
$class(SelectedButton, "com.pickgliss.ui.controls.SelectedButton", {
  implements: [ISelectable],
  fields(this: SelectedButton) {
    this._selected ??= false;
    this._selectedButton ??= null;
    this._selectedStyle ??= null;
    this._unSelectedButton ??= null;
    this._unSelectedStyle ??= null;
    this._autoSelect = true;
    this._selectHitArea ??= null;
    this._unSelectHitArea ??= null;
  },
  describe: "a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite;a:selectedStyle:String:readwrite;a:unSelectedStyle:String:readwrite",
});
