// Gerado de `ddt/view/ColorItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ColorItem extends SelectedButton {
  declare _color: number;
  declare _over: Bitmap;

  constructor() {
    super();
  }

  setup(param1: number): void {
    param1 >>>= 0;
    this._color = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    super.init();
    this.graphics.beginFill(this._color, 0);
    this.graphics.drawRect(0, 0, 16, 16);
    this.graphics.endFill();
    this._over = ComponentFactory.Instance.creatBitmap("asset.shop.ColorItemOver");
    this._over.visible = false;
    this.addChild(this._over);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOver(param1: MouseEvent): void {
    this._over.visible = true;
  }

  __mouseOut(param1: MouseEvent): void {
    this._over.visible = false;
  }

  getColor(): number {
    return this._color;
  }

  dispose(): void {
    super.dispose();
    this.removeEvents();
    if (this._over.parent) {
      this._over.parent.removeChild(this._over);
    }
  }

}
$class(ColorItem, "ddt.view.ColorItem", {
  fields(this: ColorItem) {
    this._color ??= 0;
    this._over ??= null;
  },
});
