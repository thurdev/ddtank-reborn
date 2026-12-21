// Gerado de `worldboss/view/WorldBossCutHpMC.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { setTimeout } from "@ddt/flash/utils/functions";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class WorldBossCutHpMC extends Sprite {
  declare _num: number;
  declare _type: number;
  declare _numBitmapArr: any[];

  static readonly _space: number = 19;

  constructor(param1: number) {
    param1 = +param1;
    super();
    $init(this);
    this._num = Math.abs(param1);
    this.init();
  }

  init(): void {
    var _loc4_: Bitmap = null;
    this._numBitmapArr = new Array();
    var _loc1_: string = this._num.toString();
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("worldboss.cutHP.valuNum10");
    this._numBitmapArr.push(_loc2_);
    _loc2_.alpha = 0;
    _loc2_.scaleX = 0.5;
    this.addChild(_loc2_);
    var _loc3_: number = 0;
    while (_loc3_ < _loc1_.length) {
      _loc4_ = ComponentFactory.Instance.creatBitmap("worldboss.cutHP.valuNum" + _loc1_.charAt(_loc3_));
      _loc4_.x = WorldBossCutHpMC._space * (_loc3_ + 1);
      _loc4_.alpha = 0;
      _loc4_.scaleX = 0.5;
      this._numBitmapArr.push(_loc4_);
      this.addChild(_loc4_);
      _loc3_++;
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "actionOne"));
  }

  actionOne(param1: Event): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._numBitmapArr.length) {
      if (this._numBitmapArr[_loc2_].alpha >= 1) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "actionOne"));
        setTimeout($m(this, "actionTwo"), 500);
        return;
      }
      this._numBitmapArr[_loc2_].alpha += 0.2;
      this._numBitmapArr[_loc2_].scaleX += 0.1;
      this._numBitmapArr[_loc2_].x += 2;
      this._numBitmapArr[_loc2_].y -= 7;
      _loc2_++;
    }
  }

  actionTwo(): void {
    this.addEventListener(Event.ENTER_FRAME, $m(this, "actionTwoStart"));
  }

  actionTwoStart(param1: Event): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._numBitmapArr.length) {
      if (this._numBitmapArr[_loc2_].alpha <= 0) {
        this.dispose();
        return;
      }
      this._numBitmapArr[_loc2_].alpha -= 0.2;
      this._numBitmapArr[_loc2_].y -= 7;
      _loc2_++;
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "actionTwoStart"));
    if (this._numBitmapArr) {
      _loc1_ = 0;
      while (_loc1_ < this._numBitmapArr.length) {
        this.removeChild(this._numBitmapArr[_loc1_]);
        this._numBitmapArr[_loc1_] = null;
        this._numBitmapArr.shift();
      }
      this._numBitmapArr = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossCutHpMC, "worldboss.view.WorldBossCutHpMC", {
  fields(this: WorldBossCutHpMC) {
    this._num ??= NaN;
    this._type ??= 0;
    this._numBitmapArr ??= null;
  },
});
