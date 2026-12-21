// Gerado de `game/view/playerThumbnail/BloodItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Shape } from "@ddt/flash/display/Shape";
import type { Living } from "../../model/Living";

export class BloodItem extends Sprite {
  declare _width: number;
  declare _totalBlood: number;
  declare _bloodNum: number;
  declare _bg: Bitmap;
  declare _HPStrip: Bitmap;
  declare _healthShape: Shape;
  declare _visibleRect: Rectangle;
  declare _living: Living;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.BloodBack");
    this.addChild(this._bg);
    this._HPStrip = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.BloodFore");
    this.addChild(this._HPStrip);
    this._width = int(this._HPStrip.width);
    this._totalBlood = param1;
    this._bloodNum = param1;
    this._visibleRect = new Rectangle(0, 0, this._HPStrip.width, this._HPStrip.height);
    this._HPStrip.scrollRect = this._visibleRect;
  }

  setProgress(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._visibleRect.width = this._width * param1 / param2;
    this._HPStrip.scrollRect = this._visibleRect;
  }

  set bloodNum(param1: number) {
    param1 |= 0;
    if (param1 < 0) {
      param1 = 0;
    }
    else if (param1 > this._totalBlood) {
      param1 = this._totalBlood;
    }
    this._bloodNum = param1;
    this.updateView();
  }

  updateView(): void {
    this._visibleRect.width = Math.floor(this._HPStrip.width * this._bloodNum / this._totalBlood);
    this._HPStrip.scrollRect = this._visibleRect;
  }

  dispose(): void {
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this.removeChild(this._HPStrip);
    this._HPStrip.bitmapData.dispose();
    this._HPStrip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BloodItem, "game.view.playerThumbnail.BloodItem", {
  implements: [Disposeable],
  fields(this: BloodItem) {
    this._width ??= 0;
    this._totalBlood ??= 0;
    this._bloodNum ??= 0;
    this._bg ??= null;
    this._HPStrip ??= null;
    this._healthShape ??= null;
    this._visibleRect ??= null;
    this._living ??= null;
  },
  describe: "a:bloodNum:int:writeonly",
});
