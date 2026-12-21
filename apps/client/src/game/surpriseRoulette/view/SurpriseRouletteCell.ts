// Gerado de `surpriseRoulette/view/SurpriseRouletteCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class SurpriseRouletteCell extends BaseCell {
  declare _bmpBg: Bitmap;
  declare _txtCount: FilterFrameText;
  declare _text_x: number;
  declare _text_y: number;
  declare _count: number;
  declare _mc: MovieClip;

  constructor(param1: DisplayObject, param2: number, param3: number) {
    param2 |= 0; param3 |= 0;
    super(param1);
    this._text_x = param2;
    this._text_y = param3;
    this.initView();
  }

  createChildren(): void {
    super.createChildren();
    this.PicPos = new Point(-21, -21);
    this.surpriseRouletteCellGQ = true;
  }

  set count(param1: number) {
    param1 |= 0;
    this._count = param1;
    this.addChild(this._txtCount);
    if (this._count <= 1) {
      this._txtCount.text = "";
      return;
    }
    this._txtCount.text = String(this._count);
  }

  get count(): number {
    return this._count;
  }

  initView(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("surpriseRoulette.rectGlow");
    this._mc = ComponentFactory.Instance.creat("asset.awardSystem.roulette.SelectGlintAsset");
    this._mc.visible = false;
    this._mc.width = this._mc.height = _loc1_.width;
    this._mc.x = _loc1_.x;
    this._mc.y = _loc1_.y;
    this.addChild(this._mc);
    this._txtCount = ComponentFactory.Instance.creat("roulette.RouletteCellCount");
    this._txtCount.x = this._text_x;
    this._txtCount.y = this._text_y;
    this.addChild(this._txtCount);
    this.tipDirctions = "1,2,7,0";
  }

  setEffect(param1: number): void {
    param1 = +param1;
    this.scaleX = this.scaleY = param1;
    if (param1 == 1) {
      this._mc.visible = false;
    }
    else {
      this._mc.gotoAndStop(1);
      this._mc.visible = true;
    }
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    this._bmpBg = null;
    this._txtCount = null;
  }

}
$class(SurpriseRouletteCell, "surpriseRoulette.view.SurpriseRouletteCell", {
  fields(this: SurpriseRouletteCell) {
    this._bmpBg ??= null;
    this._txtCount ??= null;
    this._text_x ??= 0;
    this._text_y ??= 0;
    this._count ??= 0;
    this._mc ??= null;
  },
  describe: "a:count:int:readwrite",
});
