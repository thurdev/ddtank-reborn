// Gerado de `ddt/view/caddyII/offerPack/OfferPackItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import { BagCell } from "../../../../bagAndInfo/cell/BagCell";
import { CellFactory } from "../../../../bagAndInfo/cell/CellFactory";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../manager/PlayerManager";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class OfferPackItem extends BaseButton {
  declare _count: number;
  declare _countField: FilterFrameText;
  declare _info: ItemTemplateInfo;
  declare _countStyle: string;
  declare _seleceted: boolean;
  declare _selecetedBitmap: Bitmap;
  declare _iconCell: BagCell;
  declare _selectedStyle: string;

  static readonly HSpace: number = 10;

  constructor() {
    super();
  }

  init(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    super.init();
    this._iconCell = $as(CellFactory.instance.createPersonalInfoCell(-1, null, true), BagCell);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("ddt.view.caddyII.offerPack.OfferPackItem.cellBounds");
    this._iconCell.x = _loc1_.x;
    this._iconCell.y = _loc1_.y;
    this._iconCell.width = _loc1_.width;
    this._iconCell.height = _loc1_.height;
    this.addChild(this._iconCell);
    this._selecetedBitmap = ComponentFactory.Instance.creatBitmap("ddt.view.caddy.OfferPack.PackItem.Selected");
    this.addChild(this._selecetedBitmap);
    this.mouseChildren = true;
  }

  set selectedStyle(param1: string) {
    if (this._selectedStyle == param1) {
      return;
    }
    this._selectedStyle = param1;
    var _loc2_: Bitmap = this._selecetedBitmap;
    this._selecetedBitmap = ComponentFactory.Instance.creat(this._selectedStyle);
    this.addChild(this._selecetedBitmap);
    if (_loc2_ && this._selecetedBitmap != _loc2_) {
      this.removeChild(_loc2_);
    }
  }

  get selectedStyle(): string {
    return this._selectedStyle;
  }

  set countStyle(param1: string) {
    if (this._countStyle == param1) {
      return;
    }
    this._countStyle = param1;
    var _loc2_: FilterFrameText = this._countField;
    this._countField = ComponentFactory.Instance.creat(this._countStyle);
    this.addChild(this._countField);
    if (_loc2_ && this._countField != _loc2_) {
      this.removeChild(_loc2_);
    }
  }

  get countStyle(): string {
    return this._countStyle;
  }

  get count(): number {
    return this._count;
  }

  set count(param1: number) {
    param1 |= 0;
    this._count = param1;
    if (this._countField) {
      this._countField.text = String(this._count);
    }
  }

  get info(): ItemTemplateInfo {
    return this._info;
  }

  set info(param1: ItemTemplateInfo) {
    if (this._info != param1) {
      this._info = param1;
      this._iconCell.info = this._info;
      this.setChildIndex(this._iconCell, this.numChildren - 1);
      this.count = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._info.TemplateID);
    }
  }

  get selected(): boolean {
    return this._seleceted;
  }

  set selected(param1: boolean) {
    if (this._seleceted != param1) {
      this._seleceted = param1;
      if (this._selecetedBitmap) {
        this._selecetedBitmap.visible = this._seleceted;
      }
    }
  }

}
$class(OfferPackItem, "ddt.view.caddyII.offerPack.OfferPackItem", {
  fields(this: OfferPackItem) {
    this._count = 0;
    this._countField ??= null;
    this._info ??= null;
    this._countStyle ??= null;
    this._seleceted = false;
    this._selecetedBitmap ??= null;
    this._iconCell ??= null;
    this._selectedStyle ??= null;
  },
  describe: "a:selectedStyle:String:readwrite;a:countStyle:String:readwrite;a:count:int:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:readwrite;a:selected:Boolean:readwrite",
});
