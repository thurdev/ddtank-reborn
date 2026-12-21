// Gerado de `littleGame/view/InhaleNoteShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LittleGameManager } from "../LittleGameManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class InhaleNoteShape extends Bitmap {
  constructor(count: number, max: number) {
    count |= 0; max |= 0;
    super(null, "auto", true);
    $init(this);
    this.setNote(count, max);
  }

  dispose(): void {
    if (this.bitmapData) {
      this.bitmapData.dispose();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setNote(count: number, max: number): void {
    count |= 0; max |= 0;
    var bitmap: BitmapData = LittleGameManager.Instance.Current.inhaleNeed.clone();
    var src: BitmapData = LittleGameManager.Instance.Current.bigNum;
    var w: number = int(src.width / 11);
    var drawRect: Rectangle = new Rectangle(0, 0, w, src.height);
    drawRect.x = max * w;
    bitmap.copyPixels(src, drawRect, new Point(240, 0));
    if (this.bitmapData) {
      this.bitmapData.dispose();
    }
    this.bitmapData = bitmap;
  }

}
$class(InhaleNoteShape, "littleGame.view.InhaleNoteShape", {
  implements: [Disposeable],
});
