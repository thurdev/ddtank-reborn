// Gerado de `littleGame/view/ScoreShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre, int } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { LittleGameManager } from "../LittleGameManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";

export class ScoreShape extends Bitmap {
  declare _style: number;

  static readonly size: number = 22;

  constructor(style: number = 0) {
    style |= 0;
    var $pre__style: number = 0;
    $pre__style = style;
    super(...$pre(new.target, { "_style": $pre__style }, [null, "auto", true]) as [any, any, any]);
    $init(this);
  }

  setScore(score: number): void {
    score |= 0;
    var src: BitmapData = null;
    var w: number = 0;
    var h: number = 0;
    var scoreStr: string = score.toString();
    if (this._style == 1) {
      src = LittleGameManager.Instance.Current.bigNum;
    }
    else {
      src = LittleGameManager.Instance.Current.normalNum;
    }
    w = int(src.width / 11);
    h = src.height;
    var bitmap: BitmapData = new BitmapData((scoreStr.length + 1) * w, h, true, 0);
    var rect: Rectangle = new Rectangle(src.width - w, 0, w, h);
    bitmap.copyPixels(src, rect, new Point(0, 0));
    var len: number = scoreStr.length;
    for (var i: number = 0; i < len; i++) {
      rect.x = int(scoreStr.substr(i, 1)) * w;
      bitmap.copyPixels(src, rect, new Point(w * (i + 1), 0));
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
$class(ScoreShape, "littleGame.view.ScoreShape", {
  implements: [Disposeable],
  fields(this: ScoreShape) {
    this._style ??= 0;
  },
});
