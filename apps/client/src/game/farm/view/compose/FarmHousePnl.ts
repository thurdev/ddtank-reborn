// Gerado de `farm/view/compose/FarmHousePnl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { FarmHouseItem } from "./item/FarmHouseItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";

export class FarmHousePnl extends Sprite {
  declare _firstPage: BaseButton;
  declare _prePageBtn: BaseButton;
  declare _nextPageBtn: BaseButton;
  declare _PageBg: DisplayObject;
  declare _currentPageTxt: FilterFrameText;
  declare _endPageBtn: BaseButton;
  declare _listView: SimpleTileList;
  declare _bagdata: BagInfo;
  declare _cells: FarmHouseItem[];
  declare _bgBottom: DisplayObject;
  declare _bgHouseItem: DisplayObject;
  declare _bgPageTxt: DisplayObject;
  declare _totalPage: number;
  declare _currentPage: number;

  static CURRENT_PAGE: number = 1;
  static readonly House_ITEM_NUM: number = 10;

  constructor() {
    super();
    $init(this);
    this._cells = [];
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc2_: FarmHouseItem = null;
    this._bgBottom = ComponentFactory.Instance.creat("assets.farmHouse.BottomBg");
    this.addChild(this._bgBottom);
    this._bgHouseItem = ComponentFactory.Instance.creat("asset.farmHouse.houseBg");
    this.addChild(this._bgHouseItem);
    this._firstPage = ComponentFactory.Instance.creat("farmHouse.btnFirstPage");
    this.addChild(this._firstPage);
    this._prePageBtn = ComponentFactory.Instance.creat("farmHouse.btnPrePage");
    this.addChild(this._prePageBtn);
    this._nextPageBtn = ComponentFactory.Instance.creat("farmHouse.btnNextPage");
    this.addChild(this._nextPageBtn);
    this._endPageBtn = ComponentFactory.Instance.creat("farmHouse.btnEndPage");
    this.addChild(this._endPageBtn);
    this._bgPageTxt = ComponentFactory.Instance.creat("farmHouse.farmHouse.pageBG");
    this.addChild(this._bgPageTxt);
    this._currentPageTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.HouseCurrent");
    this.addChild(this._currentPageTxt);
    this._listView = ComponentFactory.Instance.creat("farm.simpleTileList.farmHouse", [5]);
    this.addChild(this._listView);
    var _loc1_: number = 0;
    while (_loc1_ < FarmHousePnl.House_ITEM_NUM) {
      _loc2_ = new FarmHouseItem(_loc1_);
      this._listView.addChild(_loc2_);
      this._cells.push(_loc2_);
      _loc1_++;
    }
    this._bagdata = PlayerManager.Instance.Self.getBag(BagInfo.VEGETABLE);
    this._totalPage = this._bagdata.items.list.length % FarmHousePnl.House_ITEM_NUM == 0 ? (this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM == 0 ? int(int(1)) : int(int(this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM))) : int(int(this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM + 1));
    this._currentPage = 1;
    this.update();
  }

  initEvent(): void {
    this._firstPage.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
  }

  removeEvent(): void {
    this._firstPage.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
  }

  __updateGoods(param1: BagEvent): void {
    this._totalPage = this._bagdata.items.list.length % FarmHousePnl.House_ITEM_NUM == 0 ? (this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM == 0 ? int(int(1)) : int(int(this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM))) : int(int(this._bagdata.items.list.length / FarmHousePnl.House_ITEM_NUM + 1));
    this.update();
  }

  update(): void {
    this.clearitems();
    var _loc1_: number = (this._currentPage - 1) * FarmHousePnl.House_ITEM_NUM;
    var _loc2_: number = this._bagdata.items.list.length < this._currentPage * FarmHousePnl.House_ITEM_NUM ? int(int(this._bagdata.items.list.length)) : int(int(this._currentPage * FarmHousePnl.House_ITEM_NUM));
    var _loc3_: number = _loc1_;
    while (_loc3_ < _loc2_) {
      this._cells[_loc3_ - _loc1_].info = this._bagdata.items.list[_loc3_];
      _loc3_++;
    }
    this._currentPageTxt.text = this._currentPage + "/" + this._totalPage;
  }

  __pageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._totalPage == 1) {
      return;
    }
    switch (param1.currentTarget) {
      case this._firstPage:
        this._currentPage = 1;
        break;
      case this._prePageBtn:
        if (this._currentPage - 1 >= 1) {
          this._currentPage -= 1;
        }
        break;
      case this._nextPageBtn:
        if (this._currentPage + 1 <= this._totalPage) {
          this._currentPage += 1;
        }
        break;
      case this._endPageBtn:
        this._currentPage = this._totalPage;
    }
    this.update();
  }

  clearitems(): void {
    var _loc1_: number = 0;
    if (this._cells.length > 0) {
      _loc1_ = 0;
      while (_loc1_ < FarmHousePnl.House_ITEM_NUM) {
        this._cells[_loc1_].info = null;
        _loc1_++;
      }
    }
  }

  dispose(): void {
    var _loc1_: FarmHouseItem = null;
    this.removeEvent();
    this.clearitems();
    for (_loc1_ of $each(this._cells)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
      }
    }
    this._cells.splice(0, this._cells.length);
    this._bagdata = null;
    this._totalPage = 0;
    this._currentPage = 1;
    if (this._firstPage) {
      ObjectUtils.disposeObject(this._firstPage);
      this._firstPage = null;
    }
    if (this._prePageBtn) {
      ObjectUtils.disposeObject(this._prePageBtn);
      this._prePageBtn = null;
    }
    if (this._nextPageBtn) {
      ObjectUtils.disposeObject(this._nextPageBtn);
      this._nextPageBtn = null;
    }
    if (this._PageBg) {
      ObjectUtils.disposeObject(this._PageBg);
      this._PageBg = null;
    }
    if (this._currentPageTxt) {
      ObjectUtils.disposeObject(this._currentPageTxt);
      this._currentPageTxt = null;
    }
    if (this._endPageBtn) {
      ObjectUtils.disposeObject(this._endPageBtn);
      this._endPageBtn = null;
    }
    if (this._listView) {
      ObjectUtils.disposeObject(this._listView);
      this._listView = null;
    }
    if (this._bgBottom) {
      ObjectUtils.disposeObject(this._bgBottom);
      this._bgBottom = null;
    }
    if (this._bgHouseItem) {
      ObjectUtils.disposeObject(this._bgHouseItem);
      this._bgHouseItem = null;
    }
    if (this._bgPageTxt) {
      ObjectUtils.disposeObject(this._bgPageTxt);
      this._bgPageTxt = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmHousePnl, "farm.view.compose.FarmHousePnl", {
  implements: [Disposeable],
  fields(this: FarmHousePnl) {
    this._firstPage ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._PageBg ??= null;
    this._currentPageTxt ??= null;
    this._endPageBtn ??= null;
    this._listView ??= null;
    this._bagdata ??= null;
    this._cells ??= null;
    this._bgBottom ??= null;
    this._bgHouseItem ??= null;
    this._bgPageTxt ??= null;
    this._totalPage ??= 0;
    this._currentPage ??= 0;
  },
});
