// Gerado de `ddt/view/roulette/RouletteGoodsCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RouletteGoodsCell extends BaseCell {
  declare _selected: boolean;
  declare _count: number;
  declare _boolCreep: boolean;
  declare _selectMovie: MovieClip;
  declare count_txt: FilterFrameText;
  declare _text_x: number;
  declare _text_y: number;
  declare _selectBG: Bitmap;

  constructor(param1: DisplayObject, param2: number, param3: number) {
    param2 |= 0; param3 |= 0;
    super(param1);
    this._text_x = param2;
    this._text_y = param3;
    this.initII();
  }

  createChildren(): void {
    super.createChildren();
    this._picPos = new Point(0, 0);
  }

  initII(): void {
    this._selectBG = ComponentFactory.Instance.creatBitmap("asset.awardSystem.roulette.SelectCellAsset");
    this.addChild(this._selectBG);
    this._selectMovie = ComponentFactory.Instance.creat("asset.awardSystem.roulette.SelectGlintAsset");
    this.addChild(this._selectMovie);
    this.count_txt = ComponentFactory.Instance.creat("roulette.RouletteCellCount");
    this.count_txt.x = this._text_x;
    this.count_txt.y = this._text_y;
    this.addChild(this.count_txt);
    this.count = 0;
    this.tipDirctions = "1,2,7,0";
  }

  setSparkle(): void {
    this.selected = true;
    this._selectMovie.gotoAndStop(1);
  }

  set count(param1: number) {
    param1 |= 0;
    this._count = param1;
    this.count_txt.parent.removeChild(this.count_txt);
    this.addChild(this.count_txt);
    if (param1 <= 1) {
      this.count_txt.text = "";
      return;
    }
    this.count_txt.text = String(param1);
  }

  get count(): number {
    return this._count;
  }

  setGreep(): void {
    if (!this._boolCreep && this._selected) {
      this._selectMovie.gotoAndPlay(2);
      this._boolCreep = true;
    }
  }

  set selected(param1: boolean) {
    this._selected = param1;
    this._selectMovie.visible = this._selected;
    if (this._selected == false) {
      this._boolCreep = false;
    }
  }

  set cellBG(param1: boolean) {
    this._selectBG.visible = param1;
  }

  get selected(): boolean {
    return this._selected;
  }

  dispose(): void {
    super.dispose();
    if (this._selectBG) {
      ObjectUtils.disposeObject(this._selectBG);
    }
    this._selectBG = null;
    if (this._selectMovie) {
      ObjectUtils.disposeObject(this._selectMovie);
    }
    this._selectMovie = null;
    if (this.count_txt) {
      ObjectUtils.disposeObject(this.count_txt);
    }
    this.count_txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RouletteGoodsCell, "ddt.view.roulette.RouletteGoodsCell", {
  fields(this: RouletteGoodsCell) {
    this._selected ??= false;
    this._count ??= 0;
    this._boolCreep ??= false;
    this._selectMovie ??= null;
    this.count_txt ??= null;
    this._text_x ??= 0;
    this._text_y ??= 0;
    this._selectBG ??= null;
  },
  describe: "a:count:int:readwrite;a:selected:Boolean:readwrite;a:cellBG:Boolean:writeonly",
});
