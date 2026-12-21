// Gerado de `game/view/CheckCodeMixedBack.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";

export class CheckCodeMixedBack extends Sprite {
  declare _width: number;
  declare _height: number;
  declare _color: number;
  declare _renderBox: Sprite;
  declare masker: Sprite;

  static readonly CUVER_MAX: number = 10;
  static readonly PointNum: number = 20;
  static readonly CuverNum: number = 20;

  constructor(param1: number, param2: number, param3: number) {
    param1 = +param1; param2 = +param2; param3 = +param3;
    super();
    $init(this);
    this._color = uint(param3);
    this._height = param2;
    this._width = param1;
    this._renderBox = new Sprite();
    this.addChild(this._renderBox);
    this.createPoint();
    this.creatCurver();
    this.render();
  }

  createPoint(): void {
    this._renderBox.graphics.beginFill(this._color, 0.5);
    var _loc1_: number = 0;
    while (_loc1_ < CheckCodeMixedBack.PointNum) {
      this._renderBox.graphics.drawCircle(Math.random() * this._width, Math.random() * this._height, Math.random() * 1.5);
      _loc1_++;
    }
    this._renderBox.graphics.endFill();
  }

  creatCurver(): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    this._renderBox.graphics.lineStyle(1, this._color, 0.5);
    var _loc1_: number = 0;
    while (_loc1_ < CheckCodeMixedBack.CuverNum) {
      _loc2_ = Math.random() * this._width;
      _loc3_ = Math.random() * this._height;
      this._renderBox.graphics.moveTo(_loc2_ + (Math.random() * CheckCodeMixedBack.CUVER_MAX - CheckCodeMixedBack.CUVER_MAX), _loc3_ + (Math.random() * CheckCodeMixedBack.CUVER_MAX - CheckCodeMixedBack.CUVER_MAX));
      this._renderBox.graphics.curveTo(_loc2_ + (Math.random() * CheckCodeMixedBack.CUVER_MAX - CheckCodeMixedBack.CUVER_MAX), _loc3_ + (Math.random() * CheckCodeMixedBack.CUVER_MAX - CheckCodeMixedBack.CUVER_MAX), _loc2_, _loc3_);
      _loc1_++;
    }
    this._renderBox.graphics.endFill();
  }

  render(): void {
    this.addChild(this._renderBox);
  }

}
$class(CheckCodeMixedBack, "game.view.CheckCodeMixedBack", {
  fields(this: CheckCodeMixedBack) {
    this._width ??= NaN;
    this._height ??= NaN;
    this._color ??= 0;
    this._renderBox ??= null;
    this.masker ??= null;
  },
});
