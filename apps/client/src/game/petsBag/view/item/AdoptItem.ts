// Gerado de `petsBag/view/item/AdoptItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../../ddt/manager/PathManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaseLayer } from "../../../ddt/view/character/BaseLayer";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PetItemEvent } from "../../event/PetItemEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { PetBigItem } from "./PetBigItem";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { StarBar } from "./StarBar";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class AdoptItem extends Component {
  declare _bg: DisplayObject;
  declare _info: PetInfo;
  declare _petMovieItem: PetBigItem;
  declare _icon: Bitmap;
  declare _isSelect: boolean;
  declare _shiner: DisplayObject;
  declare _star: StarBar;
  declare _goodBitmap: DisplayObject;
  declare _goodTemplateId: number;
  declare _isGoodItem: boolean;
  declare _goodItem: ItemTemplateInfo;
  declare _itemPlace: number;
  declare _itemAmount: number;
  declare _amountTxt: FilterFrameText;

  static readonly ADOPT_PET_ITEM_WIDTH: number = 64;

  constructor(param1: PetInfo) {
    super();
    this._info = param1;
    this.initView();
    this.initEvent();
    if (this._info) {
      this.tipData = this._info;
    }
    this.tipDirctions = "6,7,4,5";
  }

  get info(): PetInfo {
    return this._info;
  }

  set info(param1: PetInfo) {
    this._info = param1;
    if (this._info) {
      this.tipData = this._info;
    }
  }

  set place(param1: number) {
    param1 |= 0;
    this._itemPlace = param1;
  }

  get place(): number {
    return this._itemPlace;
  }

  set itemAmount(param1: number) {
    param1 |= 0;
    this._itemAmount = param1;
  }

  set itemTemplateId(param1: number) {
    param1 |= 0;
    if (param1 == this._goodTemplateId) {
      return;
    }
    this._goodTemplateId = param1;
    this._goodItem = ItemManager.Instance.getTemplateById(this._goodTemplateId);
    this._isGoodItem = true;
    this.refreshView();
  }

  get isGoodItem(): boolean {
    return this._isGoodItem;
  }

  get itemInfo(): ItemTemplateInfo {
    return this._goodItem;
  }

  refreshView(): void {
    ObjectUtils.disposeObject(this._bg);
    ObjectUtils.disposeObject(this._shiner);
    ObjectUtils.disposeObject(this._petMovieItem);
    ObjectUtils.disposeObject(this._star);
    this._bg = ComponentFactory.Instance.creatBitmap("assets.farm.petPnlBg");
    this.addChild(this._bg);
    this._shiner = ComponentFactory.Instance.creat("assets.farm.petPnlBg2");
    this.addChild(this._shiner);
    this._shiner.visible = this._isSelect;
    var _loc1_: string = PathManager.solveGoodsPath(this._goodItem.CategoryID, this._goodItem.Pic, PlayerManager.Instance.Self.Sex, BaseLayer.ICON);
    var _loc2_: Rectangle = ComponentFactory.Instance.creatCustomObject("farm.adoptItem.goodBitmapSize");
    this._goodBitmap = new BitmapLoaderProxy(_loc1_, _loc2_);
    PositionUtils.setPos(this._goodBitmap, "assets.farm.itemPos");
    this.addChild(this._goodBitmap);
    this._amountTxt = ComponentFactory.Instance.creatComponentByStylename("farm.adoptItemTxt");
    this._amountTxt.text = this._itemAmount.toString();
    this.addChild(this._amountTxt);
    var _loc3_: GoodTipInfo = new GoodTipInfo();
    _loc3_.itemInfo = this._goodItem;
    this.tipData = _loc3_;
  }

  initView(): void {
    this.buttonMode = true;
    if (this._info && this._info.StarLevel == 4) {
      this._bg = ComponentFactory.Instance.creatBitmap("assets.farm.unSelectpetPnlBgFourStar");
      this.addChild(this._bg);
      this._shiner = ComponentFactory.Instance.creat("assets.farm.SelectpetPnlBgFourStar");
      this.addChild(this._shiner);
    }
    else {
      this._bg = ComponentFactory.Instance.creatBitmap("assets.farm.petPnlBg");
      this.addChild(this._bg);
      this._shiner = ComponentFactory.Instance.creat("assets.farm.petPnlBg2");
      this.addChild(this._shiner);
    }
    this._shiner.visible = this._isSelect;
    if (this._info) {
      this._petMovieItem = ComponentFactory.Instance.creat("petsBag.petMovieItem");
      this._petMovieItem.info = this._info;
      this.addChild(this._petMovieItem);
      this._star = ComponentFactory.Instance.creat("farm.starBar.petStar");
      this.addChild(this._star);
      this._star.starNum(this._info.StarLevel, "assets.farm.star");
    }
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__selectPet"));
  }

  __selectPet(param1: MouseEvent): void {
    this.dispatchEvent(new PetItemEvent(PetItemEvent.ITEM_CLICK, this, true));
    this.isSelect = true;
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__selectPet"));
  }

  get tipStyle(): string {
    if (this._isGoodItem) {
      return "ddt.view.tips.GoodTip";
    }
    return "petsBag.view.item.PetTip";
  }

  set isSelect(param1: boolean) {
    this._isSelect = param1;
    this._shiner.visible = this._isSelect;
  }

  dispose(): void {
    this.removeEvent();
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    if (this._star) {
      ObjectUtils.disposeObject(this._star);
      this._star = null;
    }
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
      this._icon = null;
    }
    if (this._petMovieItem) {
      ObjectUtils.disposeObject(this._petMovieItem);
      this._petMovieItem = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    this._info = null;
    if (this._goodBitmap && this._goodBitmap.parent) {
      this._goodBitmap.parent.removeChild(this._goodBitmap);
    }
    this._goodBitmap = null;
    ObjectUtils.disposeObject(this._amountTxt);
    this._amountTxt = null;
    super.dispose();
  }

  set tipStyle(value: any) { super.tipStyle = value; }
}
$class(AdoptItem, "petsBag.view.item.AdoptItem", {
  fields(this: AdoptItem) {
    this._bg ??= null;
    this._info ??= null;
    this._petMovieItem ??= null;
    this._icon ??= null;
    this._isSelect = false;
    this._shiner ??= null;
    this._star ??= null;
    this._goodBitmap ??= null;
    this._goodTemplateId ??= 0;
    this._isGoodItem = false;
    this._goodItem ??= null;
    this._itemPlace = -1;
    this._itemAmount = 0;
    this._amountTxt ??= null;
  },
  describe: "a:info:pet.date::PetInfo:readwrite;a:place:int:readwrite;a:itemAmount:int:writeonly;a:itemTemplateId:int:writeonly;a:isGoodItem:Boolean:readonly;a:itemInfo:ddt.data.goods::ItemTemplateInfo:readonly;a:tipStyle:String:readonly;a:isSelect:Boolean:writeonly",
});
