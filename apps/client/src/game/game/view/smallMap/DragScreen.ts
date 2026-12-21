// Gerado de `game/view/smallMap/DragScreen.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class DragScreen extends Sprite {
  declare _w: number;
  declare _h: number;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._w = param1 < 1 ? int(int(1)) : int(int(param1));
    this._h = param2 < 1 ? int(int(1)) : int(int(param2));
    this.buttonMode = true;
    this.drawBackground();
  }

  drawBackground(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.lineStyle(1, 10066329);
    _loc1_.beginFill(16777215, 0.4);
    _loc1_.drawRect(0, 0, this._w, this._h);
    _loc1_.endFill();
  }

  set width(param1: number) {
    param1 = +param1;
    if (this._w != param1) {
      this._w = param1 < 1 ? int(int(1)) : int(int(param1));
      this.drawBackground();
    }
  }

  set height(param1: number) {
    param1 = +param1;
    if (this._h != param1) {
      this._h = param1 < 1 ? int(int(1)) : int(int(param1));
      this.drawBackground();
    }
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get width(): any { return super.width; }
  get height(): any { return super.height; }
}
$class(DragScreen, "game.view.smallMap.DragScreen", {
  fields(this: DragScreen) {
    this._w = 60;
    this._h = 60;
  },
  describe: "a:width:Number:writeonly;a:height:Number:writeonly",
});
