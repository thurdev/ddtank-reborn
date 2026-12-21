// Gerado de `farm/viewx/shop/FarmShopView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { FarmShopItem } from "./FarmShopItem";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ServerConfigManager } from "../../../ddt/manager/ServerConfigManager";
import { ItemEvent } from "../../../ddt/events/ItemEvent";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class FarmShopView extends Frame {
  declare _goodItems: FarmShopItem[];
  declare _currentType: number;
  declare _seedBtn: SelectedButton;
  declare _petEggBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _firstPage: BaseButton;
  declare _prePageBtn: BaseButton;
  declare _nextPageBtn: BaseButton;
  declare _endPageBtn: BaseButton;
  declare _currentPageTxt: FilterFrameText;
  declare _goodItemContainerAll: SimpleTileList;
  declare _titleShop: DisplayObject;
  declare _pageInputBg: DisplayObject;

  static readonly SEEDTYPE: number = 0;
  static readonly PETEGGTYPE: number = 1;
  static CURRENT_PAGE: number = 1;
  static readonly SHOP_ITEM_NUM: number = 10;

  constructor() {
    super();
    this._goodItems = [];
    this.initView();
    this.initEvent();
    this.escEnable = true;
  }

  initView(): void {
    this._titleShop = ComponentFactory.Instance.creat("assets.farmShop.title");
    this.addToContent(this._titleShop);
    this._pageInputBg = ComponentFactory.Instance.creat("farm.farmShopView.fontBG");
    this.addToContent(this._pageInputBg);
    this._seedBtn = ComponentFactory.Instance.creatComponentByStylename("farmShop.button.seed");
    this.addToContent(this._seedBtn);
    this._firstPage = ComponentFactory.Instance.creat("farmshop.btnFirstPage");
    this.addToContent(this._firstPage);
    this._prePageBtn = ComponentFactory.Instance.creat("farmshop.btnPrePage");
    this.addToContent(this._prePageBtn);
    this._nextPageBtn = ComponentFactory.Instance.creat("farmshop.btnNextPage");
    this.addToContent(this._nextPageBtn);
    this._endPageBtn = ComponentFactory.Instance.creat("farmshop.btnEndPage");
    this.addToContent(this._endPageBtn);
    this._currentPageTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.shopCurrent");
    this.addToContent(this._currentPageTxt);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._seedBtn);
    if (ServerConfigManager.instance.petScoreEnable) {
      this._petEggBtn = ComponentFactory.Instance.creatComponentByStylename("farmShop.button.petEgg");
      this.addToContent(this._petEggBtn);
      this._btnGroup.addSelectItem(this._petEggBtn);
    }
    this._btnGroup.selectIndex = 0;
    this._goodItemContainerAll = ComponentFactory.Instance.creat("farm.simpleTileList.farmShop", [5]);
    this.addToContent(this._goodItemContainerAll);
    var _loc1_: number = 0;
    while (_loc1_ < FarmShopView.SHOP_ITEM_NUM) {
      this._goodItems[_loc1_] = ComponentFactory.Instance.creatCustomObject("farmShop.farmShopItem");
      this._goodItemContainerAll.addChild(this._goodItems[_loc1_]);
      this._goodItems[_loc1_].addEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
      _loc1_++;
    }
    if (PetBagController.instance().petModel.IsFinishTask5) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_FARM_SHOP);
      PetBagController.instance().petModel.IsFinishTask5 = false;
    }
  }

  initEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._firstPage.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
  }

  removeEvent(): void {
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._firstPage.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
  }

  __itemClick(param1: ItemEvent): void {
    var _loc2_: FarmShopItem = $as(param1.currentTarget, FarmShopItem);
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    switch (this._btnGroup.selectIndex) {
      case FarmShopView.SEEDTYPE:
        this._currentType = ShopType.FARM_SEED_TYPE;
        break;
      case FarmShopView.PETEGGTYPE:
        this._currentType = ShopType.FARM_PETEGG_TYPE;
    }
    FarmShopView.CURRENT_PAGE = 1;
    this.loadList();
  }

  __pageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._firstPage:
        if (FarmShopView.CURRENT_PAGE != 1) {
          FarmShopView.CURRENT_PAGE = 1;
        }
        break;
      case this._prePageBtn:
        if (FarmShopView.CURRENT_PAGE == 1) {
          FarmShopView.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType(), 10) + 1;
        }
        --FarmShopView.CURRENT_PAGE;
        break;
      case this._nextPageBtn:
        if (FarmShopView.CURRENT_PAGE == ShopManager.Instance.getResultPages(this.getType(), 10)) {
          FarmShopView.CURRENT_PAGE = 0;
        }
        ++FarmShopView.CURRENT_PAGE;
        break;
      case this._endPageBtn:
        if (FarmShopView.CURRENT_PAGE != ShopManager.Instance.getResultPages(this.getType(), 10)) {
          FarmShopView.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType(), 10);
        }
    }
    this.loadList();
  }

  loadList(): void {
    this.setList(ShopManager.Instance.getValidSortedGoodsByType(this.getType(), FarmShopView.CURRENT_PAGE, 10));
  }

  setList(param1: ShopItemInfo[]): void {
    var _loc2_: number = 0;
    while (_loc2_ < FarmShopView.SHOP_ITEM_NUM) {
      if (_loc2_ < param1.length && param1[_loc2_]) {
        this._goodItems[_loc2_].shopItemInfo = param1[_loc2_];
      }
      else {
        this._goodItems[_loc2_].shopItemInfo = null;
      }
      this._goodItems[_loc2_].shopType = this.getType();
      _loc2_++;
    }
    this._currentPageTxt.text = FarmShopView.CURRENT_PAGE + "/" + ShopManager.Instance.getResultPages(this.getType(), 10);
  }

  getType(): number {
    return int(this._currentType);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.loadList();
  }

  dispose(): void {
    var _loc1_: number = 0;
    while (_loc1_ < FarmShopView.SHOP_ITEM_NUM) {
      this._goodItems[_loc1_].removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
      this._goodItems[_loc1_].dispose();
      this._goodItems[_loc1_] = null;
      _loc1_++;
    }
    this._goodItems.splice(0, this._goodItems.length);
    if (this._goodItemContainerAll) {
      ObjectUtils.disposeObject(this._goodItemContainerAll);
      this._goodItemContainerAll = null;
    }
    if (this._endPageBtn) {
      ObjectUtils.disposeObject(this._endPageBtn);
      this._endPageBtn = null;
    }
    if (this._currentPageTxt) {
      ObjectUtils.disposeObject(this._currentPageTxt);
      this._currentPageTxt = null;
    }
    if (this._nextPageBtn) {
      ObjectUtils.disposeObject(this._nextPageBtn);
      this._nextPageBtn = null;
    }
    if (this._prePageBtn) {
      ObjectUtils.disposeObject(this._prePageBtn);
      this._prePageBtn = null;
    }
    if (this._firstPage) {
      ObjectUtils.disposeObject(this._firstPage);
      this._firstPage = null;
    }
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
      this._btnGroup = null;
    }
    if (this._seedBtn) {
      ObjectUtils.disposeObject(this._seedBtn);
      this._seedBtn = null;
    }
    if (this._petEggBtn) {
      ObjectUtils.disposeObject(this._petEggBtn);
      this._petEggBtn = null;
    }
    if (this._titleShop) {
      ObjectUtils.disposeObject(this._titleShop);
      this._titleShop = null;
    }
    if (this._pageInputBg) {
      ObjectUtils.disposeObject(this._pageInputBg);
      this._pageInputBg = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmShopView, "farm.viewx.shop.FarmShopView", {
  fields(this: FarmShopView) {
    this._goodItems ??= null;
    this._currentType = 88;
    this._seedBtn ??= null;
    this._petEggBtn ??= null;
    this._btnGroup ??= null;
    this._firstPage ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._endPageBtn ??= null;
    this._currentPageTxt ??= null;
    this._goodItemContainerAll ??= null;
    this._titleShop ??= null;
    this._pageInputBg ??= null;
  },
});
