// Gerado de `game/view/playerThumbnail/BossBloodItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BossBloodItem extends Sprite {
  declare _totalBlood: number;
  declare _bloodNum: number;
  declare _maskShape: Shape;
  declare _HPTxt: FilterFrameText;
  declare _bg: Bitmap;
  declare _rateTxt: FilterFrameText;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._totalBlood = param1;
    this._bloodNum = param1;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.bossHpStripAsset");
    this.addChild(this._bg);
    this._maskShape = new Shape();
    this._maskShape.x = 13;
    this._maskShape.y = 7;
    this._maskShape.graphics.beginFill(0, 1);
    this._maskShape.graphics.drawRect(0, 0, 120, 25);
    this._maskShape.graphics.endFill();
    this._bg.mask = this._maskShape;
    this.addChild(this._maskShape);
    this._rateTxt = ComponentFactory.Instance.creatComponentByStylename("asset.bossHPStripRateTxt");
    this.addChild(this._rateTxt);
    this._rateTxt.text = "100%";
  }

  set bloodNum(param1: number) {
    param1 |= 0;
    if (param1 < 0) {
      param1 = 0;
    }
    else if (param1 > this._totalBlood) {
      param1 = this._totalBlood;
    }
    this._bloodNum = param1;
    this.updateView();
  }

  updateBlood(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this._bloodNum = int(param1);
    if (this._bloodNum < 0) {
      this._bloodNum = 0;
    }
    this._totalBlood = int(param2);
    if (this._totalBlood < this._bloodNum) {
      this._totalBlood = this._bloodNum;
    }
    this.updateView();
  }

  updateView(): void {
    var _loc1_: number = this.getRate(this._bloodNum, this._totalBlood);
    this._rateTxt.text = _loc1_.toString() + "%" + " ~ " + this._bloodNum;
    this._maskShape.width = 120 * (_loc1_ / 100);
    this._bg.mask = this._maskShape;
  }

  getRate(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 / param2 * 100;
    if (_loc3_ > 0 && _loc3_ < 1) {
      _loc3_ = 1;
    }
    return int(_loc3_);
  }

  dispose(): void {
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this.removeChild(this._maskShape);
    this._maskShape = null;
    if (this._HPTxt) {
      this._HPTxt.dispose();
      this._HPTxt = null;
    }
    ObjectUtils.disposeObject(this._rateTxt);
    this._rateTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BossBloodItem, "game.view.playerThumbnail.BossBloodItem", {
  implements: [Disposeable],
  fields(this: BossBloodItem) {
    this._totalBlood ??= 0;
    this._bloodNum ??= 0;
    this._maskShape ??= null;
    this._HPTxt ??= null;
    this._bg ??= null;
    this._rateTxt ??= null;
  },
  describe: "a:bloodNum:int:writeonly",
});
