// Gerado de `auctionHouse/view/AuctionRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $vector, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { StripView } from "./StripView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AuctionState } from "../AuctionState";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AuctionHouseModel } from "../model/AuctionHouseModel";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";

export class AuctionRightView extends Sprite {
  declare _prePage_btn: BaseButton;
  declare _nextPage_btn: BaseButton;
  declare page_txt: FilterFrameText;
  declare _sortBtItems: BaseButton[];
  declare _sortArrowItems: ScaleFrameImage[];
  declare _stripList: ListPanel;
  declare _state: string;
  declare _currentButtonIndex: number;
  declare _currentIsdown: boolean;
  declare _selectStrip: StripView;
  declare _selectInfo: AuctionGoodsInfo;
  declare help_mc: Bitmap;
  declare _startNum: number;
  declare _endNum: number;
  declare _totalCount: number;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: string = ""): void {
    this._state = param1;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc13_: ScaleFrameImage = null;
    this._sortBtItems = $vector(6, null);
    this._sortArrowItems = $vector(4, null);
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.RightBG1");
    this.addChild(_loc1_);
    var _loc2_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.RightBG2");
    this.addChild(_loc2_);
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLeft");
    this.addChild(_loc3_);
    _loc3_.x = 10;
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topRight");
    this.addChild(_loc4_);
    _loc4_.x = 677;
    var _loc5_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.Browse.PageCountBg");
    this.addChild(_loc5_);
    this.help_mc = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.Help");
    this.addChild(this.help_mc);
    this._prePage_btn = ComponentFactory.Instance.creat("auctionHouse.Prev_btn");
    this.addChild(this._prePage_btn);
    this._nextPage_btn = ComponentFactory.Instance.creat("auctionHouse.Next_btn");
    this.addChild(this._nextPage_btn);
    this.page_txt = ComponentFactory.Instance.creat("auctionHouse.RightPageText");
    this.addChild(this.page_txt);
    var _loc6_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.BidNumber");
    this.addChild(_loc6_);
    var _loc7_: BaseButton = ComponentFactory.Instance.creat("auctionHouse.GoodsName_btn");
    var _loc8_: BaseButton = ComponentFactory.Instance.creat("auctionHouse.RemainingTime_btn");
    var _loc9_: BaseButton = ComponentFactory.Instance.creat("auctionHouse.BidPerson_btn");
    var _loc10_: BaseButton = ComponentFactory.Instance.creat("auctionHouse.SellPerson_btn");
    var _loc11_: BaseButton = ComponentFactory.Instance.creat("auctionHouse.BidPrice_btn");
    this._sortBtItems[0] = _loc7_;
    this._sortBtItems[2] = _loc8_;
    this._sortBtItems[3] = _loc10_;
    this._sortBtItems[4] = _loc11_;
    this._sortBtItems[5] = _loc9_;
    var _loc12_: number = 0;
    while (_loc12_ < this._sortBtItems.length) {
      if (_loc12_ != 1) {
        if (_loc12_ == 3) {
          if (this._state == AuctionState.BROWSE) {
            this.addChild(this._sortBtItems[_loc12_]);
          }
        }
        else if (_loc12_ == 5) {
          if (this._state == AuctionState.SELL) {
            this.addChild(this._sortBtItems[_loc12_]);
          }
        }
        else {
          this.addChild(this._sortBtItems[_loc12_]);
        }
      }
      _loc12_++;
    }
    this._sortArrowItems[0] = ComponentFactory.Instance.creat("auctionHouse.ArrowI");
    this._sortArrowItems[1] = ComponentFactory.Instance.creat("auctionHouse.ArrowII");
    this._sortArrowItems[2] = ComponentFactory.Instance.creat("auctionHouse.ArrowIII");
    this._sortArrowItems[3] = ComponentFactory.Instance.creat("auctionHouse.ArrowV");
    for (_loc13_ of $each(this._sortArrowItems)) {
      this.addChild(_loc13_);
      _loc13_.visible = false;
    }
    this._stripList = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.rightListII");
    this.addChild(this._stripList);
    this._stripList.list.updateListView();
    this._stripList.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    if (this._state == AuctionState.SELL) {
      this.help_mc.visible = false;
    }
    this.addStageInit();
    this._nextPage_btn.enable = false;
    this._prePage_btn.enable = false;
  }

  addEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._sortBtItems.length) {
      if (_loc1_ != 1) {
        this._sortBtItems[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "sortHandler"));
      }
      _loc1_++;
    }
  }

  addStageInit(): void {
  }

  hideReady(): void {
    this._hideArrow();
  }

  addAuction(param1: AuctionGoodsInfo): void {
    this._stripList.vectorListModel.append(param1);
    this._stripList.list.updateListView();
    this.help_mc.visible = false;
  }

  updateAuction(param1: AuctionGoodsInfo): void {
    var _loc2_: AuctionGoodsInfo = null;
    var _loc3_: AuctionGoodsInfo = null;
    for (_loc3_ of $each(this._stripList.vectorListModel.elements)) {
      if (_loc3_.AuctionID == param1.AuctionID) {
        _loc2_ = _loc3_;
        break;
      }
    }
    if (_loc2_ != null) {
      param1.BagItemInfo = _loc2_.BagItemInfo;
    }
    if (this._stripList.vectorListModel.indexOf(_loc2_) != -1) {
      this._stripList.vectorListModel.replaceAt(this._stripList.vectorListModel.indexOf(_loc2_), param1);
    }
    else {
      this._stripList.vectorListModel.append(param1);
    }
    this._stripList.list.updateListView();
  }

  getStripCount(): number {
    return this._stripList.vectorListModel.size();
  }

  setPage(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    param1 = 1 + AuctionHouseModel.SINGLE_PAGE_NUM * (param1 - 1);
    if (param1 + AuctionHouseModel.SINGLE_PAGE_NUM - 1 < param2) {
      _loc3_ = param1 + AuctionHouseModel.SINGLE_PAGE_NUM - 1;
    }
    else {
      _loc3_ = param2;
    }
    this._startNum = param1;
    this._endNum = _loc3_;
    this._totalCount = param2;
    if (param2 == 0) {
      if (this._stripList.vectorListModel.elements.length == 0) {
        this.page_txt.text = "";
      }
    }
    else {
      this.page_txt.text = (int(this._startNum / AuctionHouseModel.SINGLE_PAGE_NUM) + 1).toString() + "/" + (int((this._totalCount - 1) / AuctionHouseModel.SINGLE_PAGE_NUM) + 1).toString();
    }
    this.buttonStatus(param1, _loc3_, param2);
  }

  upPageTxt(): void {
    if (this._endNum < this._startNum) {
      this.page_txt.text = "";
    }
    else {
      this.page_txt.text = (int(this._startNum / AuctionHouseModel.SINGLE_PAGE_NUM) + 1).toString() + "/" + (int((this._totalCount - 1) / AuctionHouseModel.SINGLE_PAGE_NUM) + 1).toString();
    }
    if (this._stripList.vectorListModel.elements.length == 0) {
      this.page_txt.text = "";
    }
    if (this._endNum < this._totalCount) {
      this._nextPage_btn.enable = true;
    }
    else {
      this._nextPage_btn.enable = false;
    }
  }

  buttonStatus(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    if (param1 <= 1) {
      this._prePage_btn.enable = false;
    }
    else {
      this._prePage_btn.enable = true;
    }
    if (param2 < param3) {
      this._nextPage_btn.enable = true;
    }
    else {
      this._nextPage_btn.enable = false;
    }
    this._nextPage_btn.alpha = 1;
    this._prePage_btn.alpha = 1;
  }

  clearList(): void {
    this._clearItems();
    this._selectInfo = null;
    this.page_txt.text = "";
    if (this._state == AuctionState.BROWSE) {
      this.help_mc.visible = true;
    }
    if (this._stripList.vectorListModel.elements.length == 0) {
      this.help_mc.visible = true;
    }
    else {
      this.help_mc.visible = false;
    }
    if (this._state == AuctionState.SELL) {
      this.help_mc.visible = false;
    }
  }

  _clearItems(): void {
    this._stripList.vectorListModel.clear();
    this._stripList.list.updateListView();
  }

  invalidatePanel(): void {
  }

  getSelectInfo(): AuctionGoodsInfo {
    if (this._selectInfo) {
      return this._selectInfo;
    }
    return null;
  }

  deleteItem(): void {
    var _loc1_: AuctionGoodsInfo = null;
    for (_loc1_ of $each(this._stripList.vectorListModel.elements)) {
      if (_loc1_.AuctioneerID == this._selectInfo.AuctioneerID) {
        this._stripList.vectorListModel.remove(_loc1_);
        this._selectInfo = null;
        this.upPageTxt();
        break;
      }
    }
    this._stripList.list.updateListView();
  }

  clearSelectStrip(): void {
    this._stripList.vectorListModel.remove(this._selectInfo);
    this._selectInfo = null;
    this.upPageTxt();
    this._stripList.list.unSelectedAll();
    this._stripList.list.updateListView();
  }

  setSelectEmpty(): void {
    this._selectStrip.isSelect = false;
    this._selectStrip = null;
    this._selectInfo = null;
  }

  get sortCondition(): number {
    return this._currentButtonIndex;
  }

  get sortBy(): boolean {
    return this._currentIsdown;
  }

  __itemClick(param1: ListItemEvent): void {
    var _loc2_: StripView = $as(param1.cell, StripView);
    this._selectStrip = _loc2_;
    this._selectInfo = _loc2_.info;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SELECT_STRIP));
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._sortBtItems.length) {
      if (_loc1_ != 1) {
        this._sortBtItems[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "sortHandler"));
        ObjectUtils.disposeObject(this._sortBtItems[_loc1_]);
      }
      _loc1_++;
    }
    this._sortBtItems = null;
  }

  sortHandler(param1: MouseEvent): void {
    AuctionHouseModel._dimBooble = false;
    SoundManager.instance.play("047");
    var _loc2_: number = uint(this._sortBtItems.indexOf($as(param1.target, BaseButton)));
    if (this._currentButtonIndex == _loc2_) {
      this.changeArrow(_loc2_, !this._currentIsdown);
    }
    else {
      this.changeArrow(_loc2_, true);
    }
  }

  _showOneArrow(param1: number): void {
    param1 >>>= 0;
    this._hideArrow();
    this._sortArrowItems[param1].visible = true;
  }

  _hideArrow(): void {
    var _loc1_: ScaleFrameImage = null;
    for (_loc1_ of $each(this._sortArrowItems)) {
      _loc1_.visible = false;
    }
  }

  changeArrow(param1: number, param2: boolean): void {
    param1 >>>= 0;
    var _loc3_: number = param1;
    if (param1 == 5) {
      param1 = 3;
    }
    param1 = param1 == 0 ? uint(uint(0)) : uint(uint(param1 - 1));
    this._showOneArrow(param1);
    if (param2) {
      this._sortArrowItems[param1].setFrame(2);
    }
    else {
      this._sortArrowItems[param1].setFrame(1);
    }
    this._currentIsdown = param2;
    this._currentButtonIndex = _loc3_;
    AuctionHouseModel.searchType = 3;
    if (this._stripList.vectorListModel.elements.length < 1) {
      return;
    }
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SORT_CHANGE));
  }

  get prePage_btn(): BaseButton {
    return this._prePage_btn;
  }

  get nextPage_btn(): BaseButton {
    return this._nextPage_btn;
  }

  dispose(): void {
    var _loc1_: ScaleFrameImage = null;
    this.removeEvent();
    this._selectInfo = null;
    if (this._prePage_btn) {
      ObjectUtils.disposeObject(this._prePage_btn);
    }
    this._prePage_btn = null;
    if (this._nextPage_btn) {
      ObjectUtils.disposeObject(this._nextPage_btn);
    }
    this._nextPage_btn = null;
    if (this.page_txt) {
      ObjectUtils.disposeObject(this.page_txt);
    }
    this.page_txt = null;
    for (_loc1_ of $each(this._sortArrowItems)) {
      ObjectUtils.disposeObject(_loc1_);
    }
    this._sortArrowItems = null;
    if (this._selectStrip) {
      ObjectUtils.disposeObject(this._selectStrip);
    }
    this._selectStrip = null;
    this._stripList.vectorListModel.clear();
    if (this._stripList) {
      this._stripList.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
      ObjectUtils.disposeObject(this._stripList);
    }
    this._stripList = null;
    if (this.help_mc) {
      ObjectUtils.disposeObject(this.help_mc);
    }
    this.help_mc = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionRightView, "auctionHouse.view.AuctionRightView", {
  implements: [Disposeable],
  fields(this: AuctionRightView) {
    this._prePage_btn ??= null;
    this._nextPage_btn ??= null;
    this.page_txt ??= null;
    this._sortBtItems ??= null;
    this._sortArrowItems ??= null;
    this._stripList ??= null;
    this._state ??= null;
    this._currentButtonIndex = 0;
    this._currentIsdown = true;
    this._selectStrip ??= null;
    this._selectInfo ??= null;
    this.help_mc ??= null;
    this._startNum = 0;
    this._endNum = 0;
    this._totalCount = 0;
  },
  describe: "v:page_txt:com.pickgliss.ui.text::FilterFrameText;a:prePage_btn:com.pickgliss.ui.controls::BaseButton:readonly;a:nextPage_btn:com.pickgliss.ui.controls::BaseButton:readonly",
});
