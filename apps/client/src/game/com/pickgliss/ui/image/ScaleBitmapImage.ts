// Gerado de `com/pickgliss/ui/image/ScaleBitmapImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ScaleBitmap } from "../../../../org/bytearray/display/ScaleBitmap";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class ScaleBitmapImage extends Image {
  declare _resource: BitmapData;

  constructor() {
    super();
  }

  set resource(param1: BitmapData) {
    if (param1 == this._resource) {
      return;
    }
    this._resource = param1;
    this.onPropertiesChanged(Image.P_reourceLink);
  }

  get resource(): BitmapData {
    return this._resource;
  }

  resetDisplay(): void {
    ObjectUtils.disposeObject(this._display);
    var _loc1_: BitmapData = this._resource == null ? ClassUtils.CreatInstance(this._resourceLink, [this._width, this._height]) : this._resource;
    this._display = new ScaleBitmap(_loc1_);
  }

}
$class(ScaleBitmapImage, "com.pickgliss.ui.image.ScaleBitmapImage", {
  fields(this: ScaleBitmapImage) {
    this._resource ??= null;
  },
  describe: "a:resource:flash.display::BitmapData:readwrite",
});
