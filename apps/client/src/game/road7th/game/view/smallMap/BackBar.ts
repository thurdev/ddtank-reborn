// Gerado de `road7th/game/view/smallMap/BackBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre, int } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { ClassUtils } from "../../../utils/ClassUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class BackBar extends Shape {
  declare _back1: BitmapData;
  declare _back2: BitmapData;
  declare _back3: BitmapData;
  declare _thisWidth: number;

  constructor(w: number) {
    w |= 0;
    var $pre__thisWidth: number = 0;
    $pre__thisWidth = w;
    super(...$pre(new.target, { "_thisWidth": $pre__thisWidth }, []) as []);
    $init(this);
    this._init();
    this.draw();
  }

  _init(): void {
    this._back1 = ClassUtils.CreatInstance("asset.game.smallmap.TitleBack1");
    this._back2 = ClassUtils.CreatInstance("asset.game.smallmap.TitleBack2");
    this._back3 = ClassUtils.CreatInstance("asset.game.smallmap.TitleBack3");
  }

  draw(): void {
    var pen: Graphics = this.graphics;
    pen.clear();
    pen.beginBitmapFill(this._back1, null, true, true);
    pen.drawRect(0, 0, this._back1.width, this._back1.height);
    pen.endFill();
    pen.beginBitmapFill(this._back2, null, true, true);
    pen.drawRect(this._back1.width, 0, this._thisWidth - this._back1.width - this._back3.width, this._back1.height);
    pen.endFill();
    var drawmatrix: Matrix = new Matrix();
    drawmatrix.tx = this._thisWidth - this._back3.width;
    pen.beginBitmapFill(this._back3, drawmatrix, true, true);
    pen.drawRect(this._thisWidth - this._back3.width, 0, this._back3.width, this._back1.height);
    pen.endFill();
  }

  set width(value: number) {
    value = +value;
    this._thisWidth = int(value);
    this.draw();
  }

  get width(): any { return super.width; }
}
$class(BackBar, "road7th.game.view.smallMap.BackBar", {
  fields(this: BackBar) {
    this._back1 ??= null;
    this._back2 ??= null;
    this._back3 ??= null;
    this._thisWidth ??= 0;
  },
  describe: "a:width:Number:writeonly",
});
