// Gerado de `auctionHouse/view/AuctionBuyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Point } from "@ddt/flash/geom/Point";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { IMController } from "../../im/IMController";
import { SharedManager } from "../../ddt/manager/SharedManager";
import type { BidMoneyView } from "./BidMoneyView";
import type { AuctionBuyRightView } from "./AuctionBuyRightView";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import type { AuctionInputFrame } from "./AuctionInputFrame";

export class AuctionBuyView extends Sprite {
  declare _bidMoney: BidMoneyView;
  declare _right: AuctionBuyRightView;
  declare _bid_btn: BaseButton;
  declare _mouthful_btn: BaseButton;
  declare _bid_btnR: BaseButton;
  declare _mouthfulAndbid: ScaleBitmapImage;
  declare _mouthful_btnR: BaseButton;
  declare _btClickLock: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bid_btn = ComponentFactory.Instance.creat("auctionHouse.Bid_btn");
    this.addChild(this._bid_btn);
    this._mouthful_btn = ComponentFactory.Instance.creat("auctionHouse.Mouthful_btn");
    this.addChild(this._mouthful_btn);
    this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
    this._bidMoney.cannotBid();
    this._bid_btnR = ComponentFactory.Instance.creat("auctionHouse.Bid_btnR");
    this._mouthful_btnR = ComponentFactory.Instance.creat("auctionHouse.Mouthful_btnR");
    this._right = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.AuctionBuyRightView");
    this.addChild(this._right);
    this.initialiseBtn();
    this._mouthfulAndbid = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.core.commonTipBg");
    this._mouthfulAndbid.addChild(this._bid_btnR);
    this._mouthfulAndbid.addChild(this._mouthful_btnR);
    this.addChild(this._mouthfulAndbid);
    this._mouthfulAndbid.visible = false;
    this._bid_btn.enable = false;
    this._bid_btnR.enable = false;
  }

  addEvent(): void {
    this._right.addEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectRightStrip"));
    this._bid_btn.addEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btn.addEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this._bid_btnR.addEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btnR.addEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._mouthfulAndbid.addEventListener(MouseEvent.ROLL_OUT, $m(this, "_mouthfulAndbidOver"));
  }

  __nextPage(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.NEXT_PAGE));
  }

  __prePage(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.PRE_PAGE));
  }

  removeEvent(): void {
    this._right.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectRightStrip"));
    this._bid_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this._bid_btnR.removeEventListener(MouseEvent.CLICK, $m(this, "__bid"));
    this._mouthful_btnR.removeEventListener(MouseEvent.CLICK, $m(this, "__mouthFull"));
    this._mouthfulAndbid.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "_mouthfulAndbidOver"));
  }

  getBidPrice(): number {
    var _loc2_: number = 0;
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc1_.BuyerName == "") {
      _loc2_ = _loc1_.Price;
    }
    else {
      _loc2_ = _loc1_.Price + _loc1_.Rise;
    }
    return _loc2_;
  }

  hide(): void {
  }

  initialiseBtn(): void {
    this._mouthful_btn.enable = false;
    this._bid_btn.enable = false;
    this._mouthful_btnR.enable = false;
    this._bid_btnR.enable = false;
    this._bidMoney.cannotBid();
  }

  addAuction(param1: AuctionGoodsInfo): void {
    this._right.addAuction(param1);
  }

  removeAuction(): void {
    this._bidMoney.cannotBid();
  }

  updateAuction(param1: AuctionGoodsInfo): void {
    this._right.updateAuction(param1);
    this.__selectRightStrip(null);
  }

  clearList(): void {
    this._right.clearList();
  }

  _mouthfulAndbidOver(param1: MouseEvent): void {
    this._mouthfulAndbid.visible = false;
  }

  __selectRightStrip(param1: AuctionHouseEvent): void {
    this._mouthfulAndbid.x = this.globalToLocal(new Point(this.mouseX, this.mouseY)).x - 10;
    this._mouthfulAndbid.y = this.globalToLocal(new Point(this.mouseX, this.mouseY)).y - 10;
    if (this._mouthfulAndbid.x > this.stage.stageWidth - this._mouthfulAndbid.width) {
      this._mouthfulAndbid.x = this._mouthfulAndbid.x - this._mouthfulAndbid.width + 20;
    }
    this.setChildIndex(this._mouthfulAndbid, this.numChildren - 1);
    if (param1) {
      this._mouthfulAndbid.visible = true;
    }
    var _loc2_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc2_) {
      if (_loc2_.AuctioneerID == PlayerManager.Instance.Self.ID) {
        this.initialiseBtn();
        return;
      }
      this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc2_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      this._bid_btnR.enable = this._bid_btn.enable = _loc2_.BuyerID == PlayerManager.Instance.Self.ID ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      if (_loc2_.BuyerID != PlayerManager.Instance.Self.ID) {
        this._bidMoney.canMoneyBid(_loc2_.Price + _loc2_.Rise);
      }
      else {
        this._bidMoney.cannotBid();
      }
    }
  }

  __bid(param1: MouseEvent): void {
    var alert1: AuctionInputFrame = null;
    var _bidKeyUp: Function = null;
    var _responseII: Function = null;
    alert1 = null;
    _bidKeyUp = null;
    _responseII = null;
    var alert: BaseAlerFrame = null;
    var event: MouseEvent = param1;
    _bidKeyUp = (param1: Event): void => {
      SoundManager.instance.play("008");
      this.__bidII();
      alert1.removeEventListener(FrameEvent.RESPONSE, _responseII);
      this._bidMoney.removeEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
      ObjectUtils.disposeObject(alert1);
      this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
    };
    _responseII = (param1: FrameEvent): void => {
      SoundManager.instance.play("008");
      this._checkResponse(param1.responseCode, $m(this, "__bidII"), $m(this, "__cannel"));
      var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
      _loc2_.removeEventListener(FrameEvent.RESPONSE, _responseII);
      this._bidMoney.removeEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
      ObjectUtils.disposeObject(param1.target);
      this._bidMoney = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.BidMoneyView");
    };
    SoundManager.instance.play("047");
    this._btClickLock = true;
    this._mouthfulAndbid.visible = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      this.__selectRightStrip(null);
      return;
    }
    if (this._bidMoney.getData() > PlayerManager.Instance.Self.Money) {
      alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      alert.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      return;
    }
    this._bid_btn.enable = false;
    this._bid_btnR.enable = false;
    alert1 = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.AuctionInputFrame");
    LayerManager.Instance.addToLayer(alert1, 1, alert1.info.frameCenter, LayerManager.BLCAK_BLOCKGOUND);
    alert1.addToContent(this._bidMoney);
    this._bidMoney.money.setFocus();
    alert1.moveEnable = false;
    alert1.addEventListener(FrameEvent.RESPONSE, _responseII);
    this._bidMoney.addEventListener(this._bidMoney.MONEY_KEY_UP, _bidKeyUp);
  }

  __bidII(): void {
    var _loc1_: AuctionGoodsInfo = null;
    if (this._btClickLock) {
      this._btClickLock = false;
      if (this.getBidPrice() > this._bidMoney.getData()) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBuyView.price") + String(this._bidMoney.getData()) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBuyView.less") + String(this.getBidPrice()));
        return;
      }
      _loc1_ = this._right.getSelectInfo();
      if (_loc1_) {
        SocketManager.Instance.out.auctionBid(_loc1_.AuctionID, this._bidMoney.getData());
      }
      return;
    }
  }

  __mouthFull(param1: MouseEvent): void {
    var _loc4_: BaseAlerFrame = null;
    SoundManager.instance.play("047");
    this._mouthfulAndbid.visible = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._mouthful_btn.enable = this._mouthful_btnR.enable = false;
    this._bid_btn.enable = this._bid_btnR.enable = false;
    this._btClickLock = true;
    var _loc2_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc2_.Mouthful > PlayerManager.Instance.Self.Money) {
      _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      return;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.buy"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc3_.moveEnable = false;
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._checkResponse(param1.responseCode, $m(LeavePageManager, "leaveToFillPath"), $m(this, "_cancelFun"));
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    ObjectUtils.disposeObject(param1.target);
  }

  _responseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._checkResponse(param1.responseCode, $m(this, "__callMouthFull"), $m(this, "__cannel"));
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    ObjectUtils.disposeObject(param1.target);
  }

  __callMouthFull(): void {
    var _loc1_: AuctionGoodsInfo = null;
    var _loc2_: number = 0;
    if (this._btClickLock) {
      this._btClickLock = false;
      _loc1_ = this._right.getSelectInfo();
      if (_loc1_) {
        SocketManager.Instance.out.auctionBid(_loc1_.AuctionID, _loc1_.Mouthful);
        IMController.Instance.saveRecentContactsID(_loc1_.AuctioneerID);
        if (SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID] == null) {
          $dset(SharedManager.Instance.AuctionIDs, PlayerManager.Instance.Self.ID, []);
        }
        _loc2_ = 0;
        while (_loc2_ < SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID].length) {
          if (SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID][_loc2_] == _loc1_.AuctionID) {
            SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID].splice(_loc2_, 1);
          }
          _loc2_++;
        }
        SharedManager.Instance.save();
        this._bidMoney.cannotBid();
        this._right.clearSelectStrip();
      }
      return;
    }
  }

  __cannel(): void {
    var _loc1_: AuctionGoodsInfo = this._right.getSelectInfo();
    if (_loc1_) {
      this._mouthful_btnR.enable = this._mouthful_btn.enable = _loc1_.Mouthful == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      this._bid_btnR.enable = this._bid_btn.enable = _loc1_.BuyerID == PlayerManager.Instance.Self.ID ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    }
    else {
      this._mouthful_btnR.enable = this._mouthful_btn.enable = false;
      this._bid_btnR.enable = this._bid_btn.enable = false;
    }
  }

  _cancelFun(): void {
  }

  __addToStage(param1: Event): void {
    this.initialiseBtn();
    this._bidMoney.cannotBid();
  }

  _checkResponse(param1: number, param2: Function = null, param3: Function = null, param4: Function = null): void {
    param1 |= 0;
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

  dispose(): void {
    this.removeEvent();
    if (this._right) {
      ObjectUtils.disposeObject(this._right);
    }
    this._right = null;
    if (this._mouthful_btn) {
      ObjectUtils.disposeObject(this._mouthful_btn);
    }
    this._mouthful_btn = null;
    if (this._bid_btn) {
      ObjectUtils.disposeObject(this._bid_btn);
    }
    this._bid_btn = null;
    if (this._bidMoney) {
      ObjectUtils.disposeObject(this._bidMoney);
    }
    this._bidMoney = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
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
  }

}
$class(AuctionBuyView, "auctionHouse.view.AuctionBuyView", {
  implements: [Disposeable],
  fields(this: AuctionBuyView) {
    this._bidMoney ??= null;
    this._right ??= null;
    this._bid_btn ??= null;
    this._mouthful_btn ??= null;
    this._bid_btnR ??= null;
    this._mouthfulAndbid ??= null;
    this._mouthful_btnR ??= null;
    this._btClickLock ??= false;
  },
});
