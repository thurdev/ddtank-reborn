// Gerado de `ddt/view/caddyII/bead/BeadItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../../../com/pickgliss/ui/controls/ISelectable";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";

export class BeadItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _numberTxt: FilterFrameText;
  declare _beadCell: BaseCell;
  declare _count: number;
  declare _isSelected: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("bead.beatItemBG");
    this._numberTxt = ComponentFactory.Instance.creatComponentByStylename("bead.numberTxt");
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("bead.cellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    _loc2_.graphics.endFill();
    this._beadCell = ComponentFactory.Instance.creatCustomObject("bead.selectCell", [_loc2_]);
    this.addChild(this._bg);
    this.addChild(this._numberTxt);
    this.addChild(this._beadCell);
    this._bg.setFrame(1);
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_out"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "_over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "_out"));
  }

  _over(param1: MouseEvent): void {
    this._bg.setFrame(2);
  }

  _out(param1: MouseEvent): void {
    if (!this._isSelected) {
      this._bg.setFrame(1);
    }
  }

  set info(param1: ItemTemplateInfo) {
    this._beadCell.info = param1;
  }

  set autoSelect(param1: boolean) {
  }

  set selected(param1: boolean) {
    this._bg.setFrame(!!param1 ? int(int(2)) : int(int(1)));
    this._isSelected = param1;
  }

  get selected(): boolean {
    return this._isSelected;
  }

  asDisplayObject(): DisplayObject {
    return $as(this, DisplayObject);
  }

  set count(param1: number) {
    param1 |= 0;
    this._count = param1;
    this._numberTxt.text = String(this._count);
  }

  get count(): number {
    return this._count;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._numberTxt) {
      ObjectUtils.disposeObject(this._numberTxt);
    }
    this._numberTxt = null;
    if (this._beadCell) {
      ObjectUtils.disposeObject(this._beadCell);
    }
    this._beadCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BeadItem, "ddt.view.caddyII.bead.BeadItem", {
  implements: [ISelectable, Disposeable],
  fields(this: BeadItem) {
    this._bg ??= null;
    this._numberTxt ??= null;
    this._beadCell ??= null;
    this._count ??= 0;
    this._isSelected = false;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite;a:count:int:readwrite",
});
