// Gerado de `auctionHouse/view/AuctionSellView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AuctionState } from "../AuctionState";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { AuctionRightView } from "./AuctionRightView";
import type { AuctionSellLeftView } from "./AuctionSellLeftView";
import type { AuctionHouseController } from "../controller/AuctionHouseController";
import type { AuctionHouseModel } from "../model/AuctionHouseModel";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";

export class AuctionSellView extends Sprite {
  declare _right: AuctionRightView;
  declare _left: AuctionSellLeftView;
  declare _controller: AuctionHouseController;
  declare _model: AuctionHouseModel;
  declare _cancelBid_btn: BaseButton;
  declare _btClickLock: boolean;

  constructor(param1: AuctionHouseController, param2: AuctionHouseModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._right = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.AuctionRightView");
    this._right.setup(AuctionState.SELL);
    this.addChild(this._right);
    this._left = ComponentFactory.Instance.creatCustomObject("auctionHouse.view.AuctionSellLeftView");
    this.addChildAt(this._left, 0);
    this._cancelBid_btn = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.CancelBid_btn");
    this.addChild(this._cancelBid_btn);
  }

  addEvent(): void {
    this._cancelBid_btn.addEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeStage"));
    this._right.prePage_btn.addEventListener(MouseEvent.CLICK, $m(this, "__pre"));
    this._right.nextPage_btn.addEventListener(MouseEvent.CLICK, $m(this, "__next"));
    this._right.addEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "sortChange"));
    this._right.addEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectStrip"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  removeEvent(): void {
    this._right.removeEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "sortChange"));
    this._cancelBid_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeStage"));
    this._right.prePage_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__pre"));
    this._right.nextPage_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__next"));
    this._right.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectStrip"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  __addToStage(param1: Event): void {
    this._cancelBid_btn.enable = false;
    this._left.addStage();
  }

  clearLeft(): void {
    this._left.clear();
  }

  clearList(): void {
    this._right.clearList();
  }

  hideReady(): void {
    this._left.hideReady();
    this._right.hideReady();
  }

  addAuction(param1: AuctionGoodsInfo): void {
    this._right.addAuction(param1);
  }

  setPage(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._right.setPage(param1, param2);
  }

  updateList(param1: AuctionGoodsInfo): void {
    this._right.updateAuction(param1);
  }

  __cancel(param1: MouseEvent): void {
    SoundManager.instance.play("043");
    this._btClickLock = true;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._cancelBid_btn.enable = false;
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionSellView.cancel"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.__cancelOk();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.__cannelNo();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  __cancelOk(): void {
    if (this._btClickLock) {
      this._btClickLock = false;
      if (this._right.getSelectInfo()) {
        if (this._right.getSelectInfo().BuyerName != "") {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionSellView.Price"));
          return;
        }
        SocketManager.Instance.out.auctionCancelSell(this._right.getSelectInfo().AuctionID);
        this._controller.model.sellTotal -= 1;
        this._right.clearSelectStrip();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionSellView.Choose"));
      }
      SoundManager.instance.play("008");
      this._cancelBid_btn.enable = false;
      return;
    }
  }

  __cannelNo(): void {
    SoundManager.instance.play("008");
    this._cancelBid_btn.enable = true;
  }

  __removeStage(param1: Event): void {
    this._left.clear();
  }

  __next(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this._cancelBid_btn.enable = false;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.NEXT_PAGE));
  }

  __pre(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this._cancelBid_btn.enable = false;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.PRE_PAGE));
  }

  sortChange(param1: AuctionHouseEvent): void {
    this._cancelBid_btn.enable = false;
    this._model.sellCurrent = 1;
    this._controller.searchAuctionList(1, "", -1, -1, PlayerManager.Instance.Self.ID, -1, this._right.sortCondition, this._right.sortBy.toString());
  }

  searchByCurCondition(param1: number, param2: number = -1): void {
    param1 |= 0; param2 |= 0;
    this._controller.searchAuctionList(param1, "", -1, -1, param2, -1, this._right.sortCondition, this._right.sortBy.toString());
  }

  __selectStrip(param1: AuctionHouseEvent): void {
    if (this._right.getSelectInfo()) {
      if (this._right.getSelectInfo().BuyerName != "") {
        this._cancelBid_btn.enable = false;
      }
      else {
        this._cancelBid_btn.enable = true;
      }
    }
  }

  get this_left(): AuctionSellLeftView {
    return this._left;
  }

  dispose(): void {
    this.removeEvent();
    if (this._right) {
      ObjectUtils.disposeObject(this._right);
    }
    this._right = null;
    if (this._left) {
      ObjectUtils.disposeObject(this._left);
    }
    this._left = null;
    if (this._cancelBid_btn) {
      ObjectUtils.disposeObject(this._cancelBid_btn);
    }
    this._cancelBid_btn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionSellView, "auctionHouse.view.AuctionSellView", {
  implements: [Disposeable],
  fields(this: AuctionSellView) {
    this._right ??= null;
    this._left ??= null;
    this._controller ??= null;
    this._model ??= null;
    this._cancelBid_btn ??= null;
    this._btClickLock ??= false;
  },
  describe: "a:this_left:auctionHouse.view::AuctionSellLeftView:readonly",
});
