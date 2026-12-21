// Gerado de `chickActivation/view/ChickActivationCoinsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class ChickActivationCoinsView extends Sprite {
  declare _num: ScaleFrameImage[];
  declare len: number;
  declare coinsNum: number;

  static readonly MAX_NUM_WIDTH: number = 8;
  static readonly WIDTH: number = 15;

  constructor() {
    super();
    $init(this);
    this._num = [];
    this.setupCount();
  }

  set count(param1: number) {
    param1 |= 0;
    if (this.coinsNum == param1) {
      return;
    }
    this.initCoinsStyle();
    this.coinsNum = param1;
    this.updateCount();
  }

  setupCount(): void {
    while (this.len > this._num.length) {
      this._num.unshift(this.createCoinsNum(10));
    }
    while (this.len < this._num.length) {
      ObjectUtils.disposeObject(this._num.shift());
    }
    var _loc1_: number = ChickActivationCoinsView.MAX_NUM_WIDTH - this.len;
    var _loc2_: number = int(_loc1_ / 2 * ChickActivationCoinsView.WIDTH);
    var _loc3_: number = 0;
    while (_loc3_ < this.len) {
      this._num[_loc3_].x = _loc2_;
      _loc2_ += ChickActivationCoinsView.WIDTH;
      _loc3_++;
    }
  }

  updateCount(): void {
    var _loc1_: number = this.coinsNum.toString().length;
    if (_loc1_ != this.len) {
      this.len = _loc1_;
      this.setupCount();
    }
    this.initCoinsStyle();
  }

  initCoinsStyle(): void {
    var _loc1_: any[] = this.coinsNum.toString().split("");
    this.updateCoinsView(_loc1_);
  }

  updateCoinsView(param1: any[]): void {
    var _loc2_: number = 0;
    while (_loc2_ < this.len) {
      if (param1[_loc2_] == 0) {
        param1[_loc2_] = 10;
      }
      this._num[_loc2_].setFrame(param1[_loc2_]);
      _loc2_++;
    }
  }

  play(): void {
  }

  createCoinsNum(param1: number = 0): ScaleFrameImage {
    param1 |= 0;
    var _loc2_: ScaleFrameImage = ComponentFactory.Instance.creatComponentByStylename("chickActivation.CoinsNum");
    _loc2_.setFrame(param1);
    this.addChild(_loc2_);
    return _loc2_;
  }

  dispose(): void {
    if (this._num) {
      while (this._num.length) {
        ObjectUtils.disposeObject(this._num.shift());
      }
      this._num = null;
    }
  }

}
$class(ChickActivationCoinsView, "chickActivation.view.ChickActivationCoinsView", {
  implements: [Disposeable],
  fields(this: ChickActivationCoinsView) {
    this._num ??= null;
    this.len = 1;
    this.coinsNum ??= 0;
  },
  describe: "a:count:int:writeonly",
});
