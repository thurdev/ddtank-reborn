// Gerado de `ddt/view/caddyII/bead/QuickBuyItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { NumberSelecter } from "../../../command/NumberSelecter";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { Event } from "@ddt/flash/events/Event";
import { ItemManager } from "../../../manager/ItemManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";

export class QuickBuyItem extends Sprite {
  declare _bg: Bitmap;
  declare _cell: BaseCell;
  declare _selectNumber: NumberSelecter;
  declare _count: number;
  declare _countField: FilterFrameText;
  declare _countPos: Point;
  declare _selsected: boolean;
  declare _selectedBitmap: Bitmap;

  static readonly HammerJumpStep: number = 5;
  static readonly PotJumpStep: number = 1;
  static readonly HammerTemplateID: number = 11456;
  static readonly PotTemplateID: number = 112047;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._countPos = ComponentFactory.Instance.creatCustomObject("caddyII.bead.QuickBuyItem.CountPos");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.bead.quickCellBG");
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("bead.quickCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    _loc2_.graphics.endFill();
    this._cell = ComponentFactory.Instance.creatCustomObject("bead.quickCell", [_loc2_]);
    this._selectNumber = ComponentFactory.Instance.creatCustomObject("bead.numberSelecter", [0]);
    this._selectNumber.number = 0;
    this._countField = ComponentFactory.Instance.creatComponentByStylename("caddy.QuickBuy.ItemCountField");
    this._selectedBitmap = ComponentFactory.Instance.creatBitmap("asset.caddy.QuickBuy.Selected");
    this.addChild(this._selectedBitmap);
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._selectNumber);
    this.addChild(this._countField);
  }

  initEvents(): void {
    this._selectNumber.addEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._selectNumber.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
  }

  removeEvents(): void {
    this._selectNumber.removeEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._selectNumber.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
  }

  _numberChange(param1: Event): void {
    if (this._cell.info.TemplateID == QuickBuyItem.HammerTemplateID) {
      this._countField.text = String(QuickBuyItem.HammerJumpStep * this._selectNumber.number);
      this._countField.x = this._countPos.x - this._countField.width;
      this._countField.y = this._countPos.y - this._countField.height;
    }
    else if (this._cell.info.TemplateID == QuickBuyItem.PotTemplateID) {
      this._countField.text = String(QuickBuyItem.PotJumpStep * this._selectNumber.number);
      this._countField.x = this._countPos.x - this._countField.width;
      this._countField.y = this._countPos.y - this._countField.height;
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  _numberClose(param1: Event): void {
    this.dispatchEvent(new Event(NumberSelecter.NUMBER_CLOSE));
  }

  setFocus(): void {
    this._selectNumber.setFocus();
  }

  set itemID(param1: number) {
    param1 |= 0;
    this._cell.info = ItemManager.Instance.getTemplateById(param1);
    if (this._cell.info.TemplateID == QuickBuyItem.HammerTemplateID) {
      this._countField.text = String(QuickBuyItem.HammerJumpStep * this._selectNumber.number);
      this._countField.x = this._countPos.x - this._countField.width;
      this._countField.y = this._countPos.y - this._countField.height;
    }
    else if (this._cell.info.TemplateID == QuickBuyItem.PotTemplateID) {
      this._countField.text = String(QuickBuyItem.PotJumpStep * this._selectNumber.number);
      this._countField.x = this._countPos.x - this._countField.width;
      this._countField.y = this._countPos.y - this._countField.height;
    }
  }

  get info(): ItemTemplateInfo {
    return this._cell.info;
  }

  set count(param1: number) {
    param1 |= 0;
    this._selectNumber.number = param1;
  }

  get count(): number {
    return this._selectNumber.number;
  }

  get selected(): boolean {
    return this._selsected;
  }

  set selected(param1: boolean) {
    if (this._selsected != param1) {
      this._selsected = param1;
      this._selectedBitmap.visible = this._selsected;
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this._selectNumber) {
      ObjectUtils.disposeObject(this._selectNumber);
    }
    this._selectNumber = null;
    if (this._selectedBitmap) {
      ObjectUtils.disposeObject(this._selectedBitmap);
    }
    this._selectedBitmap = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuickBuyItem, "ddt.view.caddyII.bead.QuickBuyItem", {
  implements: [Disposeable],
  fields(this: QuickBuyItem) {
    this._bg ??= null;
    this._cell ??= null;
    this._selectNumber ??= null;
    this._count ??= 0;
    this._countField ??= null;
    this._countPos ??= null;
    this._selsected = false;
    this._selectedBitmap ??= null;
  },
  describe: "a:itemID:int:writeonly;a:info:ddt.data.goods::ItemTemplateInfo:readonly;a:count:int:readwrite;a:selected:Boolean:readwrite",
});
