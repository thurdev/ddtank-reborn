// Gerado de `com/pickgliss/ui/image/DrawImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { Shape } from "@ddt/flash/display/Shape";

export class DrawImage extends Image {
  declare CIRCLE: string;
  declare RECT: string;
  declare TRIANGLES: string;
  declare imageStyle: string;
  declare color: number;
  declare imageAlpha: number;
  declare _ellipseWidth: number;
  declare _ellipseHeight: number;

  static readonly P_ellipseWidth: string = "ellipseWidth";
  static readonly P_ellipseHeight: string = "ellipseHeight";

  constructor() {
    super();
    this._display = new Shape();
  }

  get ellipseWidth(): number {
    return this._ellipseWidth;
  }

  set ellipseWidth(param1: number) {
    param1 |= 0;
    if (param1 == this._ellipseWidth) {
      return;
    }
    this._ellipseWidth = param1;
    this.onPropertiesChanged(DrawImage.P_ellipseWidth);
  }

  get ellipseHeight(): number {
    return this._ellipseHeight;
  }

  set ellipseHeight(param1: number) {
    param1 |= 0;
    if (param1 == this._ellipseHeight) {
      return;
    }
    this._ellipseHeight = param1;
    this.onPropertiesChanged(DrawImage.P_ellipseHeight);
  }

  onProppertiesUpdate(): void {
    this._drawImage();
    super.onProppertiesUpdate();
  }

  _drawImage(): void {
    ($as(this._display, Shape)).graphics.clear();
    ($as(this._display, Shape)).graphics.beginFill(this.color, this.imageAlpha);
    switch (this.imageStyle) {
      case this.CIRCLE:
        this._buildCircle();
        break;
      case this.RECT:
        this._buildRect();
    }
  }

  _buildCircle(): void {
    ($as(this._display, Shape)).graphics.drawEllipse(0, 0, this.width, this.height);
    ($as(this._display, Shape)).graphics.endFill();
  }

  _buildRect(): void {
    ($as(this._display, Shape)).graphics.drawRoundRect(0, 0, this.width, this.height, this.ellipseWidth, this.ellipseHeight);
    ($as(this._display, Shape)).graphics.endFill();
  }

}
$class(DrawImage, "com.pickgliss.ui.image.DrawImage", {
  fields(this: DrawImage) {
    this.CIRCLE = "circle";
    this.RECT = "rectangle";
    this.TRIANGLES = "triangles";
    this.imageStyle ??= null;
    this.color ??= 0;
    this.imageAlpha ??= NaN;
    this._ellipseWidth ??= 0;
    this._ellipseHeight ??= 0;
    this.imageAlpha = 1;
  },
  describe: "v:imageStyle:String;v:color:uint;v:imageAlpha:Number;a:ellipseWidth:int:readwrite;a:ellipseHeight:int:readwrite",
});
