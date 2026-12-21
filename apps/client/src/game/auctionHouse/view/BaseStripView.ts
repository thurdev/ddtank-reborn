// Gerado de `auctionHouse/view/BaseStripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AuctionCellViewII } from "./AuctionCellViewII";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BaseStripView extends Sprite {
  declare _info: AuctionGoodsInfo;
  declare _state: number;
  declare _isSelect: boolean;
  declare _cell: AuctionCellViewII;
  declare _name: FilterFrameText;
  declare _count: FilterFrameText;
  declare _leftTime: FilterFrameText;
  declare _cleared: boolean;
  declare _rightBG: Bitmap;
  declare stripSelect_bit: Bitmap;
  declare back_mc: Bitmap;
  declare leftBG: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent$BaseStripView();
  }

  initView(): void {
    this._cleared = false;
    this.back_mc = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.CellBG");
    this.addChild(this.back_mc);
    this._rightBG = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.StripGoodsLeftBG");
    this.addChild(this._rightBG);
    this.leftBG = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.StripGoodsRightBG");
    this.addChild(this.leftBG);
    this._name = ComponentFactory.Instance.creat("auctionHouse.BaseStripName");
    this.addChild(this._name);
    this._count = ComponentFactory.Instance.creat("auctionHouse.BaseStripCount");
    this.addChild(this._count);
    this._leftTime = ComponentFactory.Instance.creat("auctionHouse.BaseStripLeftTime");
    this.addChild(this._leftTime);
    this._name.mouseEnabled = this._count.mouseEnabled = this._leftTime.mouseEnabled = false;
    this._cell = new AuctionCellViewII();
    this._cell.x = this._rightBG.x;
    this._cell.y = this._rightBG.y;
    this.addChild(this._cell);
    this.stripSelect_bit = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.StripGoodsSelected");
    this.stripSelect_bit.visible = false;
    this.addChild(this.stripSelect_bit);
  }

  addEvent$BaseStripView(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  get info(): AuctionGoodsInfo {
    return this._info;
  }

  set info(param1: AuctionGoodsInfo) {
    this._info = param1;
    this.update();
    this.updateInfo();
  }

  get isSelect(): boolean {
    return this._isSelect;
  }

  set isSelect(param1: boolean) {
    this._isSelect = param1;
    if (this._state != 1) {
      this.update();
    }
  }

  clearSelectStrip(): void {
    this._cleared = true;
    this.removeEvent();
    this._name.text = "";
    this._count.text = "";
    this._leftTime.text = "";
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this.mouseEnabled = false;
    this.buttonMode = false;
    this.mouseChildren = false;
    this.stripSelect_bit.visible = false;
    this._isSelect = false;
    this._state = 1;
  }

  update(): void {
    if (this._cleared) {
      this.initView();
      this.addEvent$BaseStripView();
    }
    this.stripSelect_bit.visible = !!this._isSelect ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  updateInfo(): void {
    this.removeEvent();
    this._cell.info = $as(this._info.BagItemInfo, ItemTemplateInfo);
    this._name.text = this._cell.info.Name;
    this._cell.allowDrag = false;
    this._count.text = this._info.BagItemInfo.Count.toString();
    this._leftTime.text = this._info.getTimeDescription();
    this.mouseEnabled = true;
    this.buttonMode = true;
    this.addEvent$BaseStripView();
  }

  set height(param1: number) {
    param1 = +param1;
  }

  __over(param1: MouseEvent): void {
    if (this._isSelect) {
      return;
    }
    this.stripSelect_bit.visible = true;
  }

  __out(param1: MouseEvent): void {
    if (this._isSelect) {
      return;
    }
    this.stripSelect_bit.visible = false;
  }

  __click(param1: MouseEvent): void {
    if (!this._isSelect) {
      SoundManager.instance.play("047");
    }
    this.isSelect = true;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SELECT_STRIP));
  }

  get height(): number {
    return this.stripSelect_bit.height;
  }

  dispose(): void {
    this.removeEvent();
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    if (this._info) {
      this._info = null;
    }
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this.back_mc) {
      ObjectUtils.disposeObject(this.back_mc);
    }
    this.back_mc = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._count) {
      ObjectUtils.disposeObject(this._count);
    }
    this._count = null;
    if (this._leftTime) {
      ObjectUtils.disposeObject(this._leftTime);
    }
    this._leftTime = null;
    if (this._rightBG) {
      ObjectUtils.disposeObject(this._rightBG);
    }
    this._rightBG = null;
    if (this.stripSelect_bit) {
      ObjectUtils.disposeObject(this.stripSelect_bit);
    }
    this.stripSelect_bit = null;
    if (this.leftBG) {
      ObjectUtils.disposeObject(this.leftBG);
    }
    this.leftBG = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BaseStripView, "auctionHouse.view.BaseStripView", {
  implements: [Disposeable],
  fields(this: BaseStripView) {
    this._info ??= null;
    this._state ??= 0;
    this._isSelect ??= false;
    this._cell ??= null;
    this._name ??= null;
    this._count ??= null;
    this._leftTime ??= null;
    this._cleared ??= false;
    this._rightBG ??= null;
    this.stripSelect_bit ??= null;
    this.back_mc ??= null;
    this.leftBG ??= null;
  },
  describe: "a:height:Number:readwrite",
});
