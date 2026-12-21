// Gerado de `game/view/playerThumbnail/ThumbnailTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Point } from "@ddt/flash/geom/Point";

export class ThumbnailTip extends Sprite {
  constructor() {
    super();
    $init(this);
  }

  show(): void {
    var _loc1_: Point = null;
    this.mouseChildren = false;
    this.mouseEnabled = false;
    if (this.stage && this.parent) {
      _loc1_ = this.parent.globalToLocal(new Point(this.stage.mouseX, this.stage.mouseY));
      this.x = _loc1_.x + 15;
      this.y = _loc1_.y + 15;
      if (this.x + 182 > 1000) {
        this.x = this.x - 182;
      }
      if (this.y + 234 > 600) {
        this.y = 600 - 234;
      }
    }
  }

}
$class(ThumbnailTip, "game.view.playerThumbnail.ThumbnailTip");
