// Gerado de `game/view/smallMap/SmallPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $statics, $vectorOf } from "@ddt/flash/as3";
import { SmallLiving } from "./SmallLiving";
import { SmallObject } from "../../../phy/object/SmallObject";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallPlayer extends SmallLiving {
  static readonly AttackMaxOffset: number = 4;
  declare static triangleCoords: any[];

  constructor() {
    super();
  }

  draw(): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc1_: Graphics = this.graphics;
    if (this.onMap) {
      _loc1_.clear();
      _loc1_.beginFill(this._color);
      _loc1_.drawCircle(0, 0, this._radius);
      if (this._elapsed >= SmallObject.MovieTime * 1000 >> 1) {
        _loc2_ = (SmallObject.MovieTime * 1000 - this._elapsed) / (SmallObject.MovieTime * 1000 >> 1);
      }
      else {
        _loc2_ = this._elapsed / (SmallObject.MovieTime * 1000 >> 1);
      }
      if (this._isAttacking) {
        _loc3_ = SmallPlayer.AttackMaxOffset * _loc2_;
        _loc1_.moveTo(SmallPlayer.triangleCoords[0].x, SmallPlayer.triangleCoords[0].y - _loc3_);
        _loc1_.lineTo(SmallPlayer.triangleCoords[1].x, SmallPlayer.triangleCoords[1].y - _loc3_);
        _loc1_.lineTo(SmallPlayer.triangleCoords[2].x, SmallPlayer.triangleCoords[2].y - _loc3_);
      }
      _loc1_.endFill();
      if (this.isSelf) {
        _loc1_.lineStyle(2, this._color, _loc2_);
        _loc1_.beginFill(0, 0);
        _loc1_.drawCircle(0, 0, this._radius + 2 + 2 * _loc2_);
        _loc1_.endFill();
      }
    }
    else {
      _loc1_.beginFill(this._color);
      _loc1_.drawCircle(0, 0, this._radius);
      _loc1_.endFill();
    }
  }

  onFrame(param1: number): void {
    param1 |= 0;
    this._elapsed += param1;
    if (this._elapsed >= SmallObject.MovieTime * 1000) {
      this._elapsed = 0;
    }
    this.draw();
  }

  set isAttacking(param1: boolean) {
    super.isAttacking = param1;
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
$class(SmallPlayer, "game.view.smallMap.SmallPlayer", {
  describe: "a:isAttacking:Boolean:writeonly;a:isSelf:Boolean:readonly",
});
$statics(SmallPlayer, ["triangleCoords"], () => {
  SmallPlayer.triangleCoords = $vectorOf([{ "x": 0, "y": -8 }, { "x": 4, "y": -12 }, { "x": -4, "y": -12 }]);
});
