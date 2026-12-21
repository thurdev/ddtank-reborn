// Gerado de `worldboss/view/WorldBossAwardListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopType } from "../../ddt/data/ShopType";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopGoodItem } from "../../shop/view/ShopGoodItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { AwardGoodItem } from "./AwardGoodItem";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";

export class WorldBossAwardListView extends Sprite {
  declare _bg: MutipleImage;
  declare _goodItemContainerAll: Sprite;
  declare _goodItems: AwardGoodItem[];
  declare _firstPage: BaseButton;
  declare _prePageBtn: BaseButton;
  declare _nextPageBtn: BaseButton;
  declare _endPageBtn: BaseButton;
  declare _currentPage: number;
  declare _currentPageTxt: FilterFrameText;
  declare _paginationBg: Bitmap;
  declare _noteDesc: Bitmap;
  declare _list: ShopItemInfo[];

  static readonly AWARD_ITEM_NUM: number = 8;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("littleGame.AwardListBg");
    this.addChild(this._bg);
    this._noteDesc = ComponentFactory.Instance.creat("asset.littleGame.ScoreNote");
    this.addChild(this._noteDesc);
    this._paginationBg = ComponentFactory.Instance.creat("asset.shop.RightViewBg1");
    PositionUtils.setPos(this._paginationBg, "littleGame.paginationBg.pos");
    this.addChild(this._paginationBg);
    this._firstPage = ComponentFactory.Instance.creat("littleGame.BtnFirstPage");
    this._prePageBtn = ComponentFactory.Instance.creat("littleGame.BtnPrePage");
    this._nextPageBtn = ComponentFactory.Instance.creat("littleGame.BtnNextPage");
    this._endPageBtn = ComponentFactory.Instance.creat("littleGame.BtnEndPage");
    this._currentPageTxt = ComponentFactory.Instance.creatComponentByStylename("littleGame.CurrentPage");
    this._goodItems = [];
    this._goodItemContainerAll = new Sprite();
    PositionUtils.setPos(this._goodItemContainerAll, "littleGame.goodItemContainer.pos");
    for (var i: number = 0; i < WorldBossAwardListView.AWARD_ITEM_NUM; i++) {
      this._goodItems[i] = ComponentFactory.Instance.creatCustomObject("worldbossAwardRoom.GoodItem");
      this._goodItemContainerAll.addChild(this._goodItems[i]);
      this._goodItems[i].addEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
      this._goodItems[i].addEventListener(ItemEvent.ITEM_SELECT, $m(this, "__itemSelect"));
    }
    DisplayUtils.horizontalArrange(this._goodItemContainerAll, 2, 14);
    this.addChild(this._firstPage);
    this.addChild(this._prePageBtn);
    this.addChild(this._nextPageBtn);
    this.addChild(this._endPageBtn);
    this.addChild(this._currentPageTxt);
    this.addChild(this._goodItemContainerAll);
    this._currentPage = 1;
    this.loadList();
  }

  addEvent(): void {
    this._firstPage.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
  }

  removeEvent(): void {
    this._firstPage.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    for (var i: number = 0; i < WorldBossAwardListView.AWARD_ITEM_NUM; i++) {
      this._goodItems[i].removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
    }
  }

  loadList(): void {
    this.setList(ShopManager.Instance.getValidSortedGoodsByType(ShopType.WORLDBOSS_AWARD_TYPE, this._currentPage));
  }

  setList(list: ShopItemInfo[]): void {
    this._list = list;
    this.clearitems();
    for (var i: number = 0; i < WorldBossAwardListView.AWARD_ITEM_NUM; i++) {
      this._goodItems[i].selected = false;
      if (i < list.length && list[i]) {
        this._goodItems[i].shopItemInfo = list[i];
      }
    }
    this._currentPageTxt.text = this._currentPage + "/" + ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE);
  }

  clearitems(): void {
    for (var i: number = 0; i < WorldBossAwardListView.AWARD_ITEM_NUM; i++) {
      this._goodItems[i].shopItemInfo = null;
    }
  }

  __pageBtnClick(evt: MouseEvent): void {
    SoundManager.instance.play("008");
    if (ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE) == 0) {
      return;
    }
    switch (evt.currentTarget) {
      case this._firstPage:
        if (this._currentPage != 1) {
          this._currentPage = 1;
        }
        break;
      case this._prePageBtn:
        if (this._currentPage == 1) {
          this._currentPage = ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE) + 1;
        }
        --this._currentPage;
        break;
      case this._nextPageBtn:
        if (this._currentPage == ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE)) {
          this._currentPage = 0;
        }
        ++this._currentPage;
        break;
      case this._endPageBtn:
        if (this._currentPage != ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE)) {
          this._currentPage = ShopManager.Instance.getResultPages(ShopType.WORLDBOSS_AWARD_TYPE);
        }
    }
    this.loadList();
  }

  __itemClick(evt: ItemEvent): void {
  }

  __itemSelect(evt: ItemEvent): void {
    var j: ISelectable = null;
    evt.stopImmediatePropagation();
    var item: ShopGoodItem = $as(evt.currentTarget, ShopGoodItem);
    for (j of $each(this._goodItems)) {
      j.selected = false;
    }
    item.selected = true;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.disposeObject(this._goodItemContainerAll);
    this._goodItemContainerAll = null;
    this._currentPageTxt.dispose();
    this._currentPageTxt = null;
    ObjectUtils.disposeObject(this._paginationBg);
    this._paginationBg = null;
    ObjectUtils.disposeObject(this._nextPageBtn);
    this._nextPageBtn = null;
    ObjectUtils.disposeObject(this._prePageBtn);
    this._prePageBtn = null;
    ObjectUtils.disposeObject(this._firstPage);
    this._firstPage = null;
    ObjectUtils.disposeObject(this._endPageBtn);
    this._endPageBtn = null;
    for (var i: number = 0; i < WorldBossAwardListView.AWARD_ITEM_NUM; i++) {
      ObjectUtils.disposeObject(this._goodItems[i]);
      this._goodItems[i] = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossAwardListView, "worldboss.view.WorldBossAwardListView", {
  implements: [Disposeable],
  fields(this: WorldBossAwardListView) {
    this._bg ??= null;
    this._goodItemContainerAll ??= null;
    this._goodItems ??= null;
    this._firstPage ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._endPageBtn ??= null;
    this._currentPage ??= 0;
    this._currentPageTxt ??= null;
    this._paginationBg ??= null;
    this._noteDesc ??= null;
    this._list ??= null;
  },
});
