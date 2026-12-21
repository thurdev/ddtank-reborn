// Gerado de `auctionHouse/view/AuctionBrowseView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AuctionHouseModel } from "../model/AuctionHouseModel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AuctionState } from "../AuctionState";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Point } from "@ddt/flash/geom/Point";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { IMController } from "../../im/IMController";
import { SharedManager } from "../../ddt/manager/SharedManager";
import type { AuctionHouseController } from "../controller/AuctionHouseController";
import type { BrowseLeftMenuView } from "./BrowseLeftMenuView";
import type { BidMoneyView } from "./BidMoneyView";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { AuctionRightView } from "./AuctionRightView";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import type { CateCoryInfo } from "../../ddt/data/goods/CateCoryInfo";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import type { AuctionInputFrame } from "./AuctionInputFrame";

export class AuctionBrowseView extends Sprite {
  declare _controller: AuctionHouseController;
  declare _model: AuctionHouseModel;
  declare _list: BrowseLeftMenuView;
  declare _bidMoney: BidMoneyView;
  declare _bid_btn: BaseButton;
  declare _mouthful_btn: BaseButton;
  declare _bid_btnR: BaseButton;
  declare _mouthfulAndbid: ScaleBitmapImage;
  declare _mouthful_btnR: BaseButton;
  declare _btClickLock: boolean;
  declare _isSearch: boolean;
  declare _right: AuctionRightView;
  declare _isUpdating: boolean;

  constructor(param1: AuctionHouseController, param2: AuctionHouseModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bid_btn = ComponentFactory.Instance.creat("auctionHouse.Bid_btn");
    this.addChild(this._bid_btn);
    this._mouthful_btn = ComponentFactory.Instance.creat("auctionHouse.Mouthful_btn");
    this.addChild(this._mouthful_btn);
    this._bid_btnR = ComponentFactory.Instance.creat("auctionHouse.Bid_btnR");
    this._mouthful_btnR = ComponentFactory.Instance.creat("auctionHouse.Mouthful_btnR");
    this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
    this._list = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BrowseLeftMenuView");
    this.addChild(this._list);
    this._right = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.AuctionRightView");
    this._right.setup(AuctionState.BROWSE);
    this.addChild(this._right);
    this.initialiseBtn();
    this._mouthfulAndbid = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.core.commonTipBg");
    this._mouthfulAndbid.addChild(this._bid_btnR);
    this._mouthfulAndbid.addChild(this._mouthful_btnR);
    this.addChild(this._mouthfulAndbid);
    this._bid_btnR.enable = false;
    this._mouthful_btnR.enable = false;
    this._mouthfulAndbid.visible = false;
  }

  initialiseBtn(): void {
    this._mouthful_btn.enable = false;
    this._bid_btn.enable = false;
    this._bidMoney.cannotBid();
  }

  addEvent(): void {
    this._right.prePage_btn.addEventListener(MouseEvent.CLICK, $m(this, "__pre"));
    this._right.nextPage_btn.addEventListener(MouseEvent.CLICK, $m(this, "__next"));
    this._right.addEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectRightStrip"));
    this._right.addEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "sortChange"));
    this._list.addEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectLeftStrip"));
    this._bid_btn.addEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btn.addEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._bid_btnR.addEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btnR.addEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._mouthfulAndbid.addEventListener(MouseEvent.ROLL_OUT, $m(this, "_mouthfulAndbidOver"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.AUCTION_UPDATE, $m(this, "__updateAuction"));
  }

  removeEvent(): void {
    this._right.prePage_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__pre"));
    this._right.nextPage_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__next"));
    this._right.removeEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "sortChange"));
    this._right.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectRightStrip"));
    this._list.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectLeftStrip"));
    this._bid_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._bid_btnR.removeEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btnR.removeEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._mouthfulAndbid.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "_mouthfulAndbidOver"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.AUCTION_UPDATE, $m(this, "__updateAuction"));
  }

  _response(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    ObjectUtils.disposeObject(param1.target);
  }

  addAuction(param1: AuctionGoodsInfo): void {
    if (AuctionHouseModel._dimBooble != true) {
      this._right.addAuction(param1);
    }
  }

  updateAuction(param1: AuctionGoodsInfo): void {
    this._right.updateAuction(param1);
    this.__selectRightStrip(null);
  }

  removeAuction(): void {
    this.__searchCondition(null);
  }

  hideReady(): void {
    this._right.hideReady();
  }

  clearList(): void {
    if (AuctionHouseModel._dimBooble == true) {
      this._list.setFocusName();
      return;
    }
    this._right.clearList();
    this.__selectRightStrip(null);
  }

  setCategory(param1: CateCoryInfo[]): void {
    this._list.setCategory(param1);
  }

  setPage(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._right.setPage(param1, param2);
  }

  setSelectType(param1: CateCoryInfo): void {
    this.initialiseBtn();
    this._list.setSelectType(param1);
  }

  getLeftInfo(): CateCoryInfo {
    return this._list.getInfo();
  }

  setTextEmpty(): void {
    this._list.searchText = "";
  }

  getPayType(): number {
    return -1;
  }

  searchByCurCondition(param1: number, param2: number = -1): void {
    param1 |= 0; param2 |= 0;
    if (param2 != -1) {
      this._controller.searchAuctionList(param1, "", this._list.getType(), -1, param2, -1, this._right.sortCondition, this._right.sortBy.toString());
      return;
    }
    if (this._isSearch) {
      this._controller.searchAuctionList(param1, this._list.searchText, this._list.getType(), this.getPayType(), param2, -1, this._right.sortCondition, this._right.sortBy.toString());
    }
    else {
      this._controller.searchAuctionList(param1, this._list.searchText, this._list.getType(), -1, param2, -1, this._right.sortCondition, this._right.sortBy.toString());
    }
    this._bidMoney.cannotBid();
  }

  getBidPrice(): number {
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc1_) {
      return _loc1_.BuyerName == "" ? int(int(_loc1_.Price)) : int(int(_loc1_.Price + _loc1_.Rise));
    }
    return 0;
  }

  getPrice(): number {
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    return !!Boolean(_loc1_) ? int(int(_loc1_.Price)) : int(int(0));
  }

  getMouthful(): number {
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    return !!Boolean(_loc1_) ? int(int(_loc1_.Mouthful)) : int(int(0));
  }

  __searchCondition(param1: MouseEvent): void {
    this._isSearch = true;
    if (this._list.getInfo() == null) {
      this._controller.browseTypeChangeNull();
    }
    else {
      this._controller.browseTypeChange(this._list.getInfo());
    }
  }

  keyEnterHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.__searchCondition(null);
    }
  }

  __next(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.NEXT_PAGE));
    this._bid_btn.enable = false;
    this._mouthful_btn.enable = false;
  }

  __pre(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.PRE_PAGE));
    this._bid_btn.enable = false;
    this._mouthful_btn.enable = false;
  }

  __selectLeftStrip(param1: AuctionHouseEvent): void {
    this._isSearch = false;
    this._controller.browseTypeChange(this._list.getInfo());
  }

  __selectRightStrip(param1: AuctionHouseEvent): void {
    var _loc2_: AuctionGoodsInfo = null;
    SoundManager.instance.play("047");
    this._mouthfulAndbid.x = this.globalToLocal(new Point(this.mouseX, this.mouseY)).x - 10;
    this._mouthfulAndbid.y = this.globalToLocal(new Point(this.mouseX, this.mouseY)).y - 10;
    if (this._mouthfulAndbid.x > this.stage.stageWidth - this._mouthfulAndbid.width) {
      this._mouthfulAndbid.x = this._mouthfulAndbid.x - this._mouthfulAndbid.width + 20;
    }
    this._bid_btnR.enable = false;
    this._mouthful_btnR.enable = false;
    this.setChildIndex(this._mouthfulAndbid, this.numChildren - 1);
    if (this._isUpdating) {
      return;
    }
    _loc2_ = this._right.getSelectInfo();
    if (_loc2_ == null || _loc2_.AuctioneerID == PlayerManager.Instance.Self.ID) {
      this.initialiseBtn();
      return;
    }
    if (_loc2_.BuyerID == PlayerManager.Instance.Self.ID) {
      this.initialiseBtn();
      this._mouthfulAndbid.visible = true;
      this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc2_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      return;
    }
    if (param1 && param1.currentTarget == this._right) {
      this._mouthfulAndbid.visible = true;
    }
    this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc2_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    if (_loc2_.PayType == 0) {
      this._bidMoney.canGoldBid(this.getBidPrice());
    }
    else {
      this._bidMoney.canMoneyBid(this.getBidPrice());
    }
    if (param1) {
      this._bid_btnR.enable = this._bid_btn.enable = true;
    }
  }

  init_FUL_BID_btnStatue(): void {
    this._bid_btnR.enable = false;
    this._mouthful_btnR.enable = false;
    if (this._isUpdating) {
      return;
    }
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc1_ == null || _loc1_.AuctioneerID == PlayerManager.Instance.Self.ID) {
      this.initialiseBtn();
      return;
    }
    if (_loc1_.BuyerID == PlayerManager.Instance.Self.ID) {
      this.initialiseBtn();
      this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc1_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      return;
    }
    this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc1_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    this._bid_btn.enable = true;
    if (_loc1_.PayType == 0) {
      this._bidMoney.canGoldBid(this.getBidPrice());
    }
    else {
      this._bidMoney.canMoneyBid(this.getBidPrice());
    }
  }

  __bid(param1: MouseEvent): void {
    var alert1: AuctionInputFrame = null;
    var _bidKeyUp: Function = null;
    var _responseII: Function = null;
    alert1 = null;
    _bidKeyUp = null;
    _responseII = null;
    var event: MouseEvent = param1;
    SoundManager.instance.play("047");
    this._btClickLock = true;
    if (this._right.getSelectInfo().PayType == 0) {
      this._bidMoney.canGoldBid(this.getBidPrice());
    }
    else {
      this._bidMoney.canMoneyBid(this.getBidPrice());
    }
    if (this._bidMoney.getData() > PlayerManager.Instance.Self.Money) {
      LeavePageManager.showFillFrame();
    }
    else {
      _bidKeyUp = (param1: Event): void => {
        SoundManager.instance.play("008");
        this.__bidOk();
        alert1.removeEventListener(FrameEvent.RESPONSE, _responseII);
        this._bidMoney.removeEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
        ObjectUtils.disposeObject(alert1);
        this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
        this._isUpdating = false;
      };
      _responseII = (param1: FrameEvent): void => {
        SoundManager.instance.play("008");
        this._checkResponse(param1.responseCode, $m(this, "__bidOk"), $m(this, "__cancel"));
        var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
        _loc2_.removeEventListener(FrameEvent.RESPONSE, _responseII);
        this._bidMoney.removeEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
        ObjectUtils.disposeObject(param1.target);
        this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
        this._isUpdating = false;
      };
      this.checkPlayerMoney();
      this._bid_btn.enable = false;
      this._mouthfulAndbid.visible = false;
      if (PlayerManager.Instance.Self.bagLocked) {
        this._mouthful_btnR.enable = false;
        this._bid_btn.enable = true;
        BaglockedManager.Instance.show();
        return;
      }
      alert1 = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.AuctionInputFrame");
      LayerManager.Instance.addToLayer(alert1, 1, alert1.info.frameCenter, LayerManager.BLCAK_BLOCKGOUND);
      alert1.addToContent(this._bidMoney);
      this._bidMoney.money.setFocus();
      alert1.moveEnable = false;
      alert1.addEventListener(FrameEvent.RESPONSE, _responseII);
      this._bidMoney.addEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
    }
  }

  _checkResponse(param1: number, param2: Function = null, param3: Function = null, param4: Function = null): void {
    param1 |= 0;
    SoundManager.instance.play("008");
    switch (param1) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        param2();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        param3();
    }
  }

  _cancelFun(): void {
  }

  __mouthFull(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("047");
    this._btClickLock = true;
    this._mouthfulAndbid.visible = false;
    if (this.getMouthful() > PlayerManager.Instance.Self.Money) {
      LeavePageManager.showFillFrame();
    }
    else {
      if (PlayerManager.Instance.Self.bagLocked) {
        this._mouthful_btnR.enable = false;
        BaglockedManager.Instance.show();
        return;
      }
      this._mouthful_btn.enable = false;
      this._bid_btn.enable = false;
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.buy"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseIV"));
    }
  }

  _mouthfulAndbidOver(param1: MouseEvent): void {
    this._mouthfulAndbid.visible = false;
    this._bid_btnR.enable = false;
    this._mouthful_btnR.enable = false;
  }

  _responseIV(param1: FrameEvent): void {
    this._checkResponse(param1.responseCode, $m(this, "__mouthFullOk"), $m(this, "__cancel"));
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseIV"));
    ObjectUtils.disposeObject(param1.target);
    this._isUpdating = false;
  }

  __bidOk(): void {
    var _loc1_: AuctionGoodsInfo = null;
    this._isUpdating = true;
    if (this._btClickLock) {
      this._btClickLock = false;
      if (this.getBidPrice() > this._bidMoney.getData()) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.Auction") + String(this.getBidPrice()) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple"));
        this._bid_btn.enable = true;
        return;
      }
      if (this._bidMoney.getData() > PlayerManager.Instance.Self.Money) {
        this._bid_btn.enable = true;
        LeavePageManager.showFillFrame();
        return;
      }
      if (this.getMouthful() != 0 && this._bidMoney.getData() >= this.getMouthful()) {
        this._btClickLock = true;
        this._mouthful_btn.enable = false;
        this._bid_btn.enable = false;
        this.__mouthFullOk();
        return;
      }
      _loc1_ = this._right.getSelectInfo();
      if (_loc1_) {
        SocketManager.Instance.out.auctionBid(_loc1_.AuctionID, this._bidMoney.getData());
        IMController.Instance.saveRecentContactsID(_loc1_.AuctioneerID);
        _loc1_ = null;
      }
      return;
    }
  }

  __cancel(): void {
    this.init_FUL_BID_btnStatue();
  }

  checkPlayerMoney(): void {
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    this._bid_btn.enable = false;
    this._mouthful_btn.enable = false;
    if (_loc1_ == null) {
      return;
    }
    if (_loc1_.Mouthful != 0 && this.getMouthful() <= PlayerManager.Instance.Self.Money) {
      this._mouthful_btn.enable = true;
    }
  }

  __mouthFullOk(): void {
    var _loc1_: AuctionGoodsInfo = null;
    if (this._btClickLock) {
      this._btClickLock = false;
      if (this.getMouthful() > PlayerManager.Instance.Self.Money) {
        this._bid_btn.enable = true;
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.Your") + String(this.getMouthful()) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple"));
        return;
      }
      _loc1_ = this._right.getSelectInfo();
      if (_loc1_ && _loc1_.AuctionID && _loc1_.Mouthful) {
        SocketManager.Instance.out.auctionBid(_loc1_.AuctionID, _loc1_.Mouthful);
        IMController.Instance.saveRecentContactsID(_loc1_.AuctioneerID);
        this._right.clearSelectStrip();
        this._right.setSelectEmpty();
        this._bidMoney.cannotBid();
        this.searchByCurCondition(this._model.browseCurrent);
      }
      return;
    }
  }

  __updateAuction(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      _loc3_ = param1.pkg.readInt();
      if (SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID] == null) {
        $dset(SharedManager.Instance.AuctionIDs, PlayerManager.Instance.Self.ID, []);
      }
      SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID].push(_loc3_);
      SharedManager.Instance.save();
    }
    this._isUpdating = false;
  }

  __addToStage(param1: Event): void {
    this.initialiseBtn();
    this._bidMoney.cannotBid();
    this._right.addStageInit();
  }

  sortChange(param1: AuctionHouseEvent): void {
    this.__searchCondition(null);
  }

  get Right(): AuctionRightView {
    return this._right;
  }

  dispose(): void {
    this.removeEvent();
    this._controller = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._bidMoney) {
      ObjectUtils.disposeObject(this._bidMoney);
    }
    this._bidMoney = null;
    if (this._bid_btn) {
      ObjectUtils.disposeObject(this._bid_btn);
    }
    this._bid_btn = null;
    if (this._mouthful_btn) {
      ObjectUtils.disposeObject(this._mouthful_btn);
    }
    this._mouthful_btn = null;
    if (this._bid_btnR) {
      ObjectUtils.disposeObject(this._bid_btnR);
    }
    this._bid_btnR = null;
    if (this._mouthful_btnR) {
      ObjectUtils.disposeObject(this._mouthful_btnR);
    }
    this._mouthful_btnR = null;
    if (this._mouthfulAndbid) {
      ObjectUtils.disposeObject(this._mouthfulAndbid);
    }
    this._mouthfulAndbid = null;
    if (this._right) {
      ObjectUtils.disposeObject(this._right);
    }
    this._right = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionBrowseView, "auctionHouse.view.AuctionBrowseView", {
  implements: [Disposeable],
  fields(this: AuctionBrowseView) {
    this._controller ??= null;
    this._model ??= null;
    this._list ??= null;
    this._bidMoney ??= null;
    this._bid_btn ??= null;
    this._mouthful_btn ??= null;
    this._bid_btnR ??= null;
    this._mouthfulAndbid ??= null;
    this._mouthful_btnR ??= null;
    this._btClickLock ??= false;
    this._isSearch ??= false;
    this._right ??= null;
    this._isUpdating ??= false;
  },
  describe: "a:Right:auctionHouse.view::AuctionRightView:readonly",
});
