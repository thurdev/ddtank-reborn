// Gerado de `game/view/AchievNumShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BitmapManager } from "../../ddt/manager/BitmapManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BitmapShape } from "../../ddt/display/BitmapShape";

export class AchievNumShape extends Sprite {
  declare _bitmapMgr: BitmapManager;
  declare _numShapes: BitmapShape[];

  constructor() {
    super();
    $init(this);
    this.visible = this.mouseChildren = this.mouseEnabled = false;
    this._bitmapMgr = BitmapManager.getBitmapMgr("GameView");
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bitmapMgr);
    this._bitmapMgr = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  drawNum(param1: number): void {
    param1 |= 0;
    var _loc2_: BitmapShape = this._numShapes.shift();
    while (_loc2_ != null) {
      ObjectUtils.disposeObject(_loc2_);
      _loc2_ = this._numShapes.shift();
    }
    var _loc3_: string = param1.toString();
    var _loc4_: number = _loc3_.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc2_ = this._bitmapMgr.creatBitmapShape("asset.game.achiev.num" + _loc3_.substr(_loc5_, 1));
      if (_loc5_ > 0) {
        _loc2_.x = this._numShapes[_loc5_ - 1].x + this._numShapes[_loc5_ - 1].width;
      }
      this.addChild(_loc2_);
      this._numShapes.push(_loc2_);
      _loc5_++;
    }
    this.visible = true;
  }

}
$class(AchievNumShape, "game.view.AchievNumShape", {
  implements: [Disposeable],
  fields(this: AchievNumShape) {
    this._bitmapMgr ??= null;
    this._numShapes ??= null;
    this._numShapes = [];
  },
});
