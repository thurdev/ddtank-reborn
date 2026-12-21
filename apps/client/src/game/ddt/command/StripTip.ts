// Gerado de `ddt/command/StripTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TransformableComponent } from "../../com/pickgliss/ui/core/TransformableComponent";
import { Shape } from "@ddt/flash/display/Shape";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StripTip extends TransformableComponent {
  declare _view: DisplayObject;
  declare _mouseActiveObjectShape: Shape;

  constructor() {
    super();
  }

  init(): void {
    this._mouseActiveObjectShape = new Shape();
    this._mouseActiveObjectShape.graphics.beginFill(65280, 0);
    this._mouseActiveObjectShape.graphics.drawRect(0, 0, 100, 100);
    this._mouseActiveObjectShape.graphics.endFill();
    super.init();
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._mouseActiveObjectShape);
  }

  setView(param1: DisplayObject): void {
    this._view = param1;
    this.addChild(this._view);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width)) {
      this._mouseActiveObjectShape.width = this._width;
      this._mouseActiveObjectShape.height = this._height;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._mouseActiveObjectShape) {
      ObjectUtils.disposeObject(this._mouseActiveObjectShape);
    }
    this._mouseActiveObjectShape = null;
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StripTip, "ddt.command.StripTip", {
  fields(this: StripTip) {
    this._view ??= null;
    this._mouseActiveObjectShape ??= null;
  },
});
