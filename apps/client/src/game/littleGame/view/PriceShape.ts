// Gerado de `littleGame/view/PriceShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { LittleGameManager } from "../LittleGameManager";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";

export class PriceShape extends Bitmap {
  constructor(price: number) {
    price |= 0;
    super(null, "auto", true);
    $init(this);
    this.drawPrice(price);
  }

  drawPrice(price: number): void {
    price |= 0;
    var back: BitmapData = LittleGameManager.Instance.Current.priceBack;
    var left: number = back.width;
    var src: BitmapData = LittleGameManager.Instance.Current.priceNum;
    var priceStr: string = price.toString();
    var w: number = int(src.width / 10);
    var h: number = src.height;
    var bitmap: BitmapData = new BitmapData(left + priceStr.length * w, back.height, true, 0);
    bitmap.copyPixels(back, back.rect, new Point(0, 0));
    var rect: Rectangle = new Rectangle(0, 0, w, h);
    var len: number = priceStr.length;
    for (var i: number = 0; i < len; i++) {
      rect.x = int(priceStr.substr(i, 1)) * w;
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
$class(PriceShape, "littleGame.view.PriceShape", {
  implements: [Disposeable],
});
