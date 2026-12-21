// Gerado de `ddt/view/caddyII/offerPack/OfferItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../../../../com/pickgliss/ui/controls/cell/IListCell";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { List } from "../../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class OfferItem extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _cell: BaseCell;
  declare _nameTxt: FilterFrameText;
  declare _showBG: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
    this.mouseChildren = false;
  }

  initView(): void {
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("offer.itemCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    _loc2_.graphics.endFill();
    this._cell = ComponentFactory.Instance.creatCustomObject("offer.itemCell", [_loc2_, null, false]);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("offer.itemNameTxt");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("offer.comboxItembgB");
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._nameTxt);
    this.buttonMode = true;
    this._bg.visible = false;
  }

  set width(param1: number) {
    param1 = +param1;
    super.width = param1;
    if (this._bg) {
      this._bg.width = param1;
    }
  }

  set height(param1: number) {
    param1 = +param1;
    super.height = param1;
    if (this._bg) {
      this._bg.height = param1;
    }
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
    if (this._showBG) {
      this._bg.visible = true;
    }
  }

  _out(param1: MouseEvent): void {
    if (this._showBG) {
      this._bg.visible = false;
    }
  }

  set showBG(param1: boolean) {
    this._showBG = param1;
  }

  get showBG(): boolean {
    return this._showBG;
  }

  set info(param1: ItemTemplateInfo) {
    this._cell.info = param1;
    this._nameTxt.text = this._cell.info.Name;
  }

  get info(): ItemTemplateInfo {
    return this._cell.info;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._cell.info;
  }

  setCellValue(param1: any): void {
    this.info = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvents();
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this._nameTxt) {
      ObjectUtils.disposeObject(this._nameTxt);
    }
    this._nameTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get width(): any { return super.width; }
  get height(): any { return super.height; }
}
$class(OfferItem, "ddt.view.caddyII.offerPack.OfferItem", {
  implements: [IListCell],
  fields(this: OfferItem) {
    this._bg ??= null;
    this._cell ??= null;
    this._nameTxt ??= null;
    this._showBG = true;
  },
  describe: "a:width:Number:writeonly;a:height:Number:writeonly;a:showBG:Boolean:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:readwrite",
});
