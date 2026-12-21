// Gerado de `petsBag/view/item/StarBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class StarBar extends Sprite {
  declare _starImgVec: Bitmap[];

  static SPACE: number = int(0.2);
  static TOTAL_STAR: number = 5;

  constructor() {
    super();
    $init(this);
    this._starImgVec = [];
  }

  starNum(param1: number, param2: string = "assets.petsBag.star"): void {
    param1 |= 0;
    var _loc3_: Bitmap = null;
    if (param1 > 0) {
      if (param1 > StarBar.TOTAL_STAR) {
        param1 = StarBar.TOTAL_STAR;
      }
      this.remove();
      while (param1--) {
        _loc3_ = ComponentFactory.Instance.creatBitmap(param2);
        this._starImgVec.push(_loc3_);
      }
      this.update();
    }
    else {
      this.remove();
    }
  }

  update(): void {
    var _loc1_: number = this._starImgVec.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this.addChild(this._starImgVec[_loc2_]);
      this._starImgVec[_loc2_].x = _loc2_ * (this._starImgVec[_loc2_].width - 3) + StarBar.SPACE;
      _loc2_++;
    }
  }

  remove(): void {
    var _loc1_: number = this._starImgVec.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      ObjectUtils.disposeObject(this._starImgVec[_loc2_]);
      _loc2_++;
    }
    this._starImgVec.splice(0, this._starImgVec.length);
  }

  dispose(): void {
    this.remove();
    this._starImgVec = null;
  }

}
$class(StarBar, "petsBag.view.item.StarBar", {
  implements: [Disposeable],
  fields(this: StarBar) {
    this._starImgVec ??= null;
  },
});
