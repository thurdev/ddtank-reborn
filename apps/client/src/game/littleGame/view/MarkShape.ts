// Gerado de `littleGame/view/MarkShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LittleGameManager } from "../LittleGameManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class MarkShape extends Bitmap {
  constructor(time: number) {
    time |= 0;
    super(null, "auto", true);
    $init(this);
    this.setTime(time);
  }

  setTime(time: number): void {
    time |= 0;
    if (time < 0) {
      return;
    }
    var bitmap: BitmapData = LittleGameManager.Instance.Current.markBack.clone();
    var timeStr: string = time.toString();
    var src: BitmapData = LittleGameManager.Instance.Current.bigNum;
    var w: number = int(src.width / 11);
    var h: number = src.height;
    var left: number = time < 10 ? int(int(145)) : int(int(96));
    var rect: Rectangle = new Rectangle(src.width - w, 0, w, h);
    var len: number = timeStr.length;
    for (var i: number = 0; i < len; i++) {
      rect.x = int(timeStr.substr(i, 1)) * w;
      bitmap.copyPixels(src, rect, new Point(left + w * i, 0));
    }
    if (this.bitmapData) {
      this.bitmapData.dispose();
    }
    this.bitmapData = bitmap;
  }

  dispose(): void {
    if (this.bitmapData) {
      this.bitmapData.dispose();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MarkShape, "littleGame.view.MarkShape", {
  implements: [Disposeable],
});
