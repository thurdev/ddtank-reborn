// Gerado de `road7th/game/view/smallMap/SmallPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $statics, $vectorOf } from "@ddt/flash/as3";
import { SmallLiving } from "./SmallLiving";
import { SmallObject } from "../../../../phy/object/SmallObject";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallPlayer extends SmallLiving {
  static readonly AttackMaxOffset: number = 4;
  declare static triangleCoords: any[];

  constructor() {
    super();
  }

  draw(): void {
    var rate: number = NaN;
    var offset: number = NaN;
    var alpha: number = NaN;
    var pen: Graphics = this.graphics;
    if (this.onMap) {
      pen.clear();
      pen.beginFill(this._color);
      pen.drawCircle(0, 0, this._radius);
      if (this._elapsed >= SmallObject.MovieTime * 1000 >> 1) {
        rate = (SmallObject.MovieTime * 1000 - this._elapsed) / (SmallObject.MovieTime * 1000 >> 1);
      }
      else {
        rate = this._elapsed / (SmallObject.MovieTime * 1000 >> 1);
      }
      if (this._isAttacking) {
        offset = SmallPlayer.AttackMaxOffset * rate;
        pen.moveTo(SmallPlayer.triangleCoords[0].x, SmallPlayer.triangleCoords[0].y - offset);
        pen.lineTo(SmallPlayer.triangleCoords[1].x, SmallPlayer.triangleCoords[1].y - offset);
        pen.lineTo(SmallPlayer.triangleCoords[2].x, SmallPlayer.triangleCoords[2].y - offset);
      }
      pen.endFill();
      if (this.isSelf) {
        pen.lineStyle(2, this._color, rate);
        pen.beginFill(0, 0);
        pen.drawCircle(0, 0, this._radius + 2 + 2 * rate);
        pen.endFill();
      }
    }
    else {
      pen.beginFill(this._color);
      pen.drawCircle(0, 0, this._radius);
      pen.endFill();
    }
  }

  onFrame(frameRate: number): void {
    frameRate |= 0;
    this._elapsed += frameRate;
    if (this._elapsed >= SmallObject.MovieTime * 1000) {
      this._elapsed = 0;
    }
    this.draw();
  }

  set isAttacking(val: boolean) {
    super.isAttacking = val;
    this.draw();
  }

  get isSelf(): boolean {
    if (!this._info) {
      return false;
    }
    return this._info.isSelf;
  }

  get isAttacking(): any { return super.isAttacking; }
}
$class(SmallPlayer, "road7th.game.view.smallMap.SmallPlayer", {
  describe: "a:isAttacking:Boolean:writeonly;a:isSelf:Boolean:readonly",
});
$statics(SmallPlayer, ["triangleCoords"], () => {
  SmallPlayer.triangleCoords = $vectorOf([{ "x": 0, "y": -8 }, { "x": 4, "y": -12 }, { "x": -4, "y": -12 }]);
});
