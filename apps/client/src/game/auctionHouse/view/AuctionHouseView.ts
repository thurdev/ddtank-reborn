// Gerado de `auctionHouse/view/AuctionHouseView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAuctionHouse } from "../IAuctionHouse";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AuctionBrowseView } from "./AuctionBrowseView";
import { AuctionBuyView } from "./AuctionBuyView";
import { AuctionSellView } from "./AuctionSellView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AuctionState } from "../AuctionState";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AuctionHouseModel } from "../model/AuctionHouseModel";
import type { AuctionHouseController } from "../controller/AuctionHouseController";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { AuctionDescriptionFrame } from "./AuctionDescriptionFrame";

export class AuctionHouseView extends Sprite {
  declare _model: AuctionHouseModel;
  declare _controller: AuctionHouseController;
  declare _isInit: boolean;
  declare _browse: AuctionBrowseView;
  declare _buy: AuctionBuyView;
  declare _sell: AuctionSellView;
  declare _notesButton: BaseButton;
  declare _titleMc: ScaleFrameImage;
  declare _browse_btn: BaseButton;
  declare _buy_btn: BaseButton;
  declare _sell_btn: BaseButton;
  declare _money: FilterFrameText;
  declare _PromptTxt: FilterFrameText;

  constructor(param1: AuctionHouseController, param2: AuctionHouseModel) {
    super();
    $init(this);
    this._isInit = true;
    this._model = param2;
    this._controller = param1;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc1_: MutipleImage = ComponentFactory.Instance.creat("auctionHouse.bigBG");
    this.addChild(_loc1_);
    this._titleMc = ComponentFactory.Instance.creat("auctionHouse.TitleAsset");
    this.addChild(this._titleMc);
    this._browse_btn = ComponentFactory.Instance.creat("auctionHouse.Browse_btn");
    this.addChild(this._browse_btn);
    this._notesButton = ComponentFactory.Instance.creat("auctionHouse.NotesButton");
    this.addChild(this._notesButton);
    this._buy_btn = ComponentFactory.Instance.creat("auctionHouse.Buy_btn");
    this.addChild(this._buy_btn);
    this._sell_btn = ComponentFactory.Instance.creat("auctionHouse.Sell_btn");
    this.addChild(this._sell_btn);
    this._money = ComponentFactory.Instance.creat("auctionHouse.money");
    this.addChild(this._money);
    this._browse = new AuctionBrowseView(this._controller, this._model);
    this._buy = new AuctionBuyView();
    this._sell = new AuctionSellView(this._controller, this._model);
    this.update();
    this.updateAccount();
  }

  addEvent(): void {
    this._browse_btn.addEventListener(MouseEvent.CLICK, $m(this, "__browse"));
    this._buy_btn.addEventListener(MouseEvent.CLICK, $m(this, "__buy"));
    this._sell_btn.addEventListener(MouseEvent.CLICK, $m(this, "__sell"));
    this._notesButton.addEventListener(MouseEvent.CLICK, $m(this, "__showDescription"));
    this._model.addEventListener(AuctionHouseEvent.CHANGE_STATE, $m(this, "__changeState"));
    this._model.addEventListener(AuctionHouseEvent.GET_GOOD_CATEGORY, $m(this, "__getCategory"));
    this._model.myAuctionData.addEventListener(DictionaryEvent.ADD, $m(this, "__addMyAuction"));
    this._model.myAuctionData.addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearMyAuction"));
    this._model.myAuctionData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__updateMyAuction"));
    this._model.browseAuctionData.addEventListener(DictionaryEvent.ADD, $m(this, "__addBrowse"));
    this._model.browseAuctionData.addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearBrowse"));
    this._model.browseAuctionData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__updateBrowse"));
    this._model.buyAuctionData.addEventListener(DictionaryEvent.ADD, $m(this, "__addBuyAuction"));
    this._model.buyAuctionData.addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearBuyAuction"));
    this._model.buyAuctionData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__updateBuyAuction"));
    this._model.addEventListener(AuctionHouseEvent.UPDATE_PAGE, $m(this, "__updatePage"));
    this._model.addEventListener(AuctionHouseEvent.BROWSE_TYPE_CHANGE, $m(this, "__browserTypeChange"));
    this._sell.addEventListener(AuctionHouseEvent.PRE_PAGE, $m(this, "__prePage"));
    this._sell.addEventListener(AuctionHouseEvent.NEXT_PAGE, $m(this, "__nextPage"));
    this._sell.addEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "__sellSortChange"));
    this._browse.addEventListener(AuctionHouseEvent.PRE_PAGE, $m(this, "__prePage"));
    this._browse.addEventListener(AuctionHouseEvent.NEXT_PAGE, $m(this, "__nextPage"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeMoney"));
  }

  removeEvent(): void {
    this._browse_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__browse"));
    this._buy_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__buy"));
    this._sell_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__sell"));
    this._notesButton.removeEventListener(MouseEvent.CLICK, $m(this, "__showDescription"));
    this._model.removeEventListener(AuctionHouseEvent.CHANGE_STATE, $m(this, "__changeState"));
    this._model.removeEventListener(AuctionHouseEvent.GET_GOOD_CATEGORY, $m(this, "__getCategory"));
    this._model.myAuctionData.removeEventListener(DictionaryEvent.ADD, $m(this, "__addMyAuction"));
    this._model.myAuctionData.removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearMyAuction"));
    this._model.myAuctionData.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__updateMyAuction"));
    this._model.browseAuctionData.removeEventListener(DictionaryEvent.ADD, $m(this, "__addBrowse"));
    this._model.browseAuctionData.removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearBrowse"));
    this._model.browseAuctionData.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__updateBrowse"));
    this._model.buyAuctionData.removeEventListener(DictionaryEvent.ADD, $m(this, "__addBuyAuction"));
    this._model.buyAuctionData.removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearBuyAuction"));
    this._model.buyAuctionData.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__updateBuyAuction"));
    this._sell.removeEventListener(AuctionHouseEvent.PRE_PAGE, $m(this, "__prePage"));
    this._sell.removeEventListener(AuctionHouseEvent.NEXT_PAGE, $m(this, "__nextPage"));
    this._sell.removeEventListener(AuctionHouseEvent.SORT_CHANGE, $m(this, "__sellSortChange"));
    this._model.removeEventListener(AuctionHouseEvent.UPDATE_PAGE, $m(this, "__updatePage"));
    this._model.removeEventListener(AuctionHouseEvent.BROWSE_TYPE_CHANGE, $m(this, "__browserTypeChange"));
    this._browse.removeEventListener(AuctionHouseEvent.PRE_PAGE, $m(this, "__prePage"));
    this._browse.removeEventListener(AuctionHouseEvent.NEXT_PAGE, $m(this, "__nextPage"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeMoney"));
  }

  forbidChangeState(): void {
    this._browse_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__browse"));
    this._buy_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__buy"));
    this._sell_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__sell"));
  }

  allowChangeState(): void {
    this._browse_btn.addEventListener(MouseEvent.CLICK, $m(this, "__browse"));
    this._buy_btn.addEventListener(MouseEvent.CLICK, $m(this, "__buy"));
    this._sell_btn.addEventListener(MouseEvent.CLICK, $m(this, "__sell"));
  }

  __browse(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this._controller.setState(AuctionState.BROWSE);
  }

  __buy(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this._controller.setState(AuctionState.BUY);
  }

  __sell(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    this._controller.setState(AuctionState.SELL);
  }

  __changeState(param1: AuctionHouseEvent): void {
    this.update();
  }

  update(): void {
    var _loc1_: any[] = null;
    var _loc2_: string = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (this._model.state == AuctionState.BROWSE) {
      this._titleMc.setFrame(1);
      this._browse_btn.mouseEnabled = false;
      this._buy_btn.mouseEnabled = true;
      this._sell_btn.mouseEnabled = true;
      this.addChild(this._browse);
      if (this._buy.parent) {
        this.removeChild(this._buy);
      }
      if (this._sell.parent) {
        this._sell.hideReady();
      }
      if (this._sell.parent) {
        this.removeChild(this._sell);
      }
      if (this._isInit) {
        this._isInit = false;
      }
    }
    else if (this._model.state == AuctionState.BUY) {
      this._titleMc.setFrame(2);
      this._browse_btn.mouseEnabled = true;
      this._buy_btn.mouseEnabled = false;
      this._sell_btn.mouseEnabled = true;
      this.addChild(this._buy);
      if (this._browse.parent) {
        this._browse.hideReady();
      }
      if (this._browse.parent) {
        this.removeChild(this._browse);
      }
      if (this._sell.parent) {
        this._sell.hideReady();
      }
      if (this._sell.parent) {
        this.removeChild(this._sell);
      }
      _loc1_ = SharedManager.Instance.AuctionIDs[PlayerManager.Instance.Self.ID];
      _loc2_ = "";
      if (_loc1_ && _loc1_.length > 0) {
        _loc3_ = _loc1_.length;
        _loc2_ = _loc1_[0].toString();
        if (_loc3_ > 1) {
          _loc4_ = 1;
          while (_loc4_ < _loc3_) {
            _loc2_ += "," + _loc1_[_loc4_].toString();
            _loc4_++;
          }
        }
      }
      if (this._model.buyAuctionData.length < 50) {
        this._controller.searchAuctionList(1, "", -1, -1, -1, PlayerManager.Instance.Self.ID, 0, "false", _loc2_);
      }
    }
    else if (this._model.state == AuctionState.SELL) {
      this._titleMc.setFrame(3);
      this._browse_btn.mouseEnabled = true;
      this._buy_btn.mouseEnabled = true;
      this._sell_btn.mouseEnabled = false;
      this._sell.this_left.openBagFrame();
      this.addChild(this._sell);
      if (this._browse.parent) {
        this._browse.hideReady();
      }
      if (this._browse.parent) {
        this.removeChild(this._browse);
      }
      if (this._buy.parent) {
        this.removeChild(this._buy);
      }
      if (this._model.myAuctionData.length < 50) {
        this._model.sellCurrent = 1;
        this._controller.searchAuctionList(1, "", -1, -1, PlayerManager.Instance.Self.ID, -1, 0, "true");
      }
    }
  }

  show(): void {
    this._controller.addChild(this);
  }

  hide(): void {
    this.dispose();
    if (this.parent) {
      this._controller.removeChild(this);
    }
  }

  __updatePage(param1: AuctionHouseEvent): void {
    if (this._model.state == AuctionState.SELL) {
      this._sell.setPage(this._model.sellCurrent, this._model.sellTotal);
    }
    else if (this._model.state == AuctionState.BROWSE) {
      this._browse.setPage(this._model.browseCurrent, this._model.browseTotal);
    }
  }

  __prePage(param1: AuctionHouseEvent): void {
    if (this._model.state == AuctionState.SELL) {
      if (this._model.sellCurrent > 1) {
        this._model.sellCurrent -= 1;
        this._sell.searchByCurCondition(this._model.sellCurrent, PlayerManager.Instance.Self.ID);
      }
    }
    else if (this._model.state == AuctionState.BROWSE) {
      if (this._model.browseCurrent > 1) {
        this._model.browseCurrent -= 1;
        this._browse.searchByCurCondition(this._model.browseCurrent);
      }
    }
  }

  __nextPage(param1: AuctionHouseEvent): void {
    if (this._model.state == AuctionState.SELL) {
      if (this._model.sellCurrent < this._model.sellTotalPage) {
        this._model.sellCurrent += 1;
        this._sell.searchByCurCondition(this._model.sellCurrent, PlayerManager.Instance.Self.ID);
      }
    }
    else if (this._model.state == AuctionState.BROWSE) {
      if (this._model.browseCurrent < this._model.browseTotalPage) {
        this._model.browseCurrent += 1;
        this._browse.searchByCurCondition(this._model.browseCurrent);
      }
    }
  }

  __addMyAuction(param1: DictionaryEvent): void {
    this._sell.addAuction($as(param1.data, AuctionGoodsInfo));
    this._sell.clearLeft();
  }

  __clearMyAuction(param1: DictionaryEvent): void {
    this._sell.clearList();
  }

  __removeMyAuction(param1: DictionaryEvent): void {
    this._controller.searchAuctionList(this._model.sellCurrent, "", -1, -1, PlayerManager.Instance.Self.ID, -1);
  }

  __updateMyAuction(param1: DictionaryEvent): void {
    this._sell.updateList($as(param1.data, AuctionGoodsInfo));
  }

  __addBrowse(param1: DictionaryEvent): void {
    this._browse.addAuction($as(param1.data, AuctionGoodsInfo));
  }

  __removeBrowse(param1: DictionaryEvent): void {
    this._browse.searchByCurCondition(this._model.browseCurrent);
  }

  __updateBrowse(param1: DictionaryEvent): void {
    this._browse.updateAuction($as(param1.data, AuctionGoodsInfo));
  }

  __clearBrowse(param1: DictionaryEvent): void {
    this._browse.clearList();
  }

  __browserTypeChange(param1: AuctionHouseEvent): void {
    this._browse.setSelectType(this._model.currentBrowseGoodInfo);
    this._model.browseCurrent = 1;
    this._browse.searchByCurCondition(1);
  }

  __addBuyAuction(param1: DictionaryEvent): void {
    this._buy.addAuction($as(param1.data, AuctionGoodsInfo));
  }

  __removeBuyAuction(param1: DictionaryEvent): void {
    this._buy.removeAuction();
    this._controller.searchAuctionList(this._model.browseCurrent, "", -1, -1, -1, PlayerManager.Instance.Self.ID);
  }

  __clearBuyAuction(param1: DictionaryEvent): void {
    this._buy.clearList();
  }

  __updateBuyAuction(param1: DictionaryEvent): void {
    this._buy.updateAuction($as(param1.data, AuctionGoodsInfo));
  }

  __changeMoney(param1: PlayerPropertyEvent): void {
    this.updateAccount();
  }

  __sellSortChange(param1: AuctionHouseEvent): void {
    this._browse.searchByCurCondition(this._model.sellCurrent, PlayerManager.Instance.Self.ID);
  }

  updateAccount(): void {
    this._money.text = String(PlayerManager.Instance.Self.Money);
  }

  __showDescription(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: AuctionDescriptionFrame = ComponentFactory.Instance.creat("auctionHouse.NotesFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.STAGE_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __getCategory(param1: AuctionHouseEvent): void {
    this._model.browseCurrent = 1;
    this._browse.setCategory(this._model.category);
  }

  dispose(): void {
    this.removeEvent();
    this._model = null;
    this._controller = null;
    if (this._browse) {
      ObjectUtils.disposeObject(this._browse);
    }
    this._browse = null;
    if (this._buy) {
      ObjectUtils.disposeObject(this._buy);
    }
    this._buy = null;
    if (this._sell) {
      ObjectUtils.disposeObject(this._sell);
    }
    this._sell = null;
    if (this._notesButton) {
      ObjectUtils.disposeObject(this._notesButton);
    }
    this._notesButton = null;
    if (this._titleMc) {
      ObjectUtils.disposeObject(this._titleMc);
    }
    this._titleMc = null;
    if (this._browse_btn) {
      ObjectUtils.disposeObject(this._browse_btn);
    }
    this._browse_btn = null;
    if (this._buy_btn) {
      ObjectUtils.disposeObject(this._buy_btn);
    }
    this._buy_btn = null;
    if (this._sell_btn) {
      ObjectUtils.disposeObject(this._sell_btn);
    }
    this._sell_btn = null;
    if (this._money) {
      ObjectUtils.disposeObject(this._money);
    }
    this._money = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionHouseView, "auctionHouse.view.AuctionHouseView", {
  implements: [IAuctionHouse, Disposeable],
  fields(this: AuctionHouseView) {
    this._model ??= null;
    this._controller ??= null;
    this._isInit ??= false;
    this._browse ??= null;
    this._buy ??= null;
    this._sell ??= null;
    this._notesButton ??= null;
    this._titleMc ??= null;
    this._browse_btn ??= null;
    this._buy_btn ??= null;
    this._sell_btn ??= null;
    this._money ??= null;
    this._PromptTxt ??= null;
  },
});
