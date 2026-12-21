// Gerado de `game/view/experience/ExpTotalNums.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class ExpTotalNums extends Sprite {
  declare maxValue: number;
  declare _value: number;
  declare _type: number;
  declare _bg: MovieClip;
  declare _operator: Bitmap;
  declare _bitmaps: Bitmap[];
  declare _bitmapDatas: BitmapData[];

  static readonly EXPERIENCE: number = 0;
  static readonly EXPLOIT: number = 1;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.init();
  }

  init(): void {
    var _loc1_: string = null;
    this._operator = new Bitmap();
    this._bitmaps = $vector(5, null);
    this._bitmapDatas = [];
    if (this._type == ExpTotalNums.EXPERIENCE) {
      _loc1_ = "asset.experience.TotalExpNum_";
      this._bg = ComponentFactory.Instance.creat("asset.experience.TotalExpTxtLight");
    }
    else {
      _loc1_ = "asset.experience.TotalExploitNum_";
      this._bg = ComponentFactory.Instance.creat("asset.experience.TotalExploitTxtLight");
    }
    PositionUtils.setPos(this._bg, "experience.TotalTextLightPos");
    this.addChildAt(this._bg, 0);
    var _loc2_: number = 0;
    while (_loc2_ < 10) {
      this._bitmapDatas.push(ComponentFactory.Instance.creatBitmapData(_loc1_ + String(_loc2_)));
      _loc2_++;
    }
    this._bitmapDatas.push(ComponentFactory.Instance.creatBitmapData(_loc1_ + "+"));
    this._bitmapDatas.push(ComponentFactory.Instance.creatBitmapData(_loc1_ + "-"));
  }

  playLight(): void {
    this._bg.gotoAndPlay(2);
  }

  setValue(param1: number): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: number = 0;
    _loc3_ = 0;
    var _loc4_: any[] = null;
    _loc5_ = 0;
    if (param1 > this.maxValue) {
      this._value = this.maxValue;
    }
    else {
      this._value = param1;
    }
    _loc2_ = 0;
    _loc3_ = 20;
    if (this._value >= 0) {
      this._operator.bitmapData = this._bitmapDatas[10];
    }
    else {
      this._operator.bitmapData = this._bitmapDatas[11];
    }
    this.addChild(this._operator);
    _loc2_ += _loc3_;
    this._value = int(Math.abs(this._value));
    _loc4_ = this._value.toString().split("");
    _loc5_ = 0;
    while (_loc5_ < _loc4_.length) {
      if (this._bitmaps[_loc5_] == null) {
        this._bitmaps[_loc5_] = new Bitmap();
      }
      this._bitmaps[_loc5_].bitmapData = this._bitmapDatas[int(_loc4_[_loc5_])];
      this._bitmaps[_loc5_].x = _loc2_;
      _loc2_ += _loc3_;
      this.addChild(this._bitmaps[_loc5_]);
      _loc5_++;
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg = null;
    }
    if (this._operator) {
      if (this._operator.parent) {
        this._operator.parent.removeChild(this._operator);
      }
      this._operator.bitmapData.dispose();
      this._operator = null;
    }
    this._bitmapDatas = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpTotalNums, "game.view.experience.ExpTotalNums", {
  implements: [Disposeable],
  fields(this: ExpTotalNums) {
    this.maxValue ??= 0;
    this._value ??= 0;
    this._type ??= 0;
    this._bg ??= null;
    this._operator ??= null;
    this._bitmaps ??= null;
    this._bitmapDatas ??= null;
  },
  describe: "v:maxValue:int",
});
