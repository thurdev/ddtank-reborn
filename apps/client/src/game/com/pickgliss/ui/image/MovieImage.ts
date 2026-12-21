// Gerado de `com/pickgliss/ui/image/MovieImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Component } from "../core/Component";
import { ClassUtils } from "../../utils/ClassUtils";

export class MovieImage extends Image {
  constructor() {
    super();
  }

  get movie(): MovieClip {
    return $as(this._display, MovieClip);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    this.movie.gotoAndStop(param1);
    if (this._width != Math.round(this.movie.width)) {
      this._width = Math.round(this.movie.width);
      this._changedPropeties.set(Component.P_width, true);
    }
  }

  resetDisplay(): void {
    if (this._display) {
      this.removeChild(this._display);
    }
    this._display = ClassUtils.CreatInstance(this._resourceLink);
  }

}
$class(MovieImage, "com.pickgliss.ui.image.MovieImage", {
  describe: "a:movie:flash.display::MovieClip:readonly",
});
