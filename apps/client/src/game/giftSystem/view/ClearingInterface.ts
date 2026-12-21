// Gerado de `giftSystem/view/ClearingInterface.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ChatFriendListPanel } from "../../ddt/view/chat/ChatFriendListPanel";
import { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChooseNum } from "../element/ChooseNum";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { GiftController } from "../GiftController";
import { GiftEvent } from "../GiftEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { NameInputDropListTarget } from "../../ddt/view/NameInputDropListTarget";
import type { DropList } from "../../com/pickgliss/ui/controls/list/DropList";
import type { GiftCartItem } from "../element/GiftCartItem";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class ClearingInterface extends Frame {
  declare _BG: Scale9CornerImage;
  declare _BG2: Scale9CornerImage;
  declare _BG3: Bitmap;
  declare _giftTitle: Bitmap;
  declare _chooseFriendBtn: BaseButton;
  declare _nameInput: NameInputDropListTarget;
  declare _dropList: DropList;
  declare _friendList: ChatFriendListPanel;
  declare _statistics: Bitmap;
  declare _buyMoneyBtn: BaseButton;
  declare _presentBtn: BaseButton;
  declare _totalMoney: FilterFrameText;
  declare _poorMoney: FilterFrameText;
  declare _giftNum: FilterFrameText;
  declare _giftCartItem: GiftCartItem;
  declare _moneyIsEnough: ScaleFrameImage;
  declare _info: ShopItemInfo;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.giftSystem.ClearingInterface.title");
    this._BG = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.background");
    this._BG2 = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.background2");
    this._BG3 = ComponentFactory.Instance.creatBitmap("asset.clearingInterface.btnBG");
    this._giftTitle = ComponentFactory.Instance.creatBitmap("asset.clearingInterface.giftTitle");
    this._chooseFriendBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.chooseFriend");
    this._nameInput = ComponentFactory.Instance.creatCustomObject("ClearingInterface.nameInput");
    this._dropList = ComponentFactory.Instance.creatComponentByStylename("droplist.SimpleDropList");
    this._dropList.targetDisplay = this._nameInput;
    this._dropList.x = this._nameInput.x;
    this._dropList.y = this._nameInput.y + this._nameInput.height;
    this._statistics = ComponentFactory.Instance.creatBitmap("asset.clearingInterface.clearing");
    this._moneyIsEnough = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.isEnoughImage");
    this._buyMoneyBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.buyMoney");
    this._presentBtn = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.present");
    this._totalMoney = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.totalMoney");
    this._poorMoney = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.poorMoney");
    this._giftNum = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface.giftNum");
    this._giftCartItem = ComponentFactory.Instance.creatCustomObject("giftCartItem");
    this._poorMoney.text = String(PlayerManager.Instance.Self.Money);
    this._friendList = new ChatFriendListPanel();
    this._friendList.setup($m(this, "selectName"));
    this.addToContent(this._BG);
    this.addToContent(this._BG2);
    this.addToContent(this._BG3);
    this.addToContent(this._giftTitle);
    this.addToContent(this._chooseFriendBtn);
    this.addToContent(this._nameInput);
    this.addToContent(this._statistics);
    this.addToContent(this._moneyIsEnough);
    this.addToContent(this._buyMoneyBtn);
    this.addToContent(this._presentBtn);
    this.addToContent(this._totalMoney);
    this.addToContent(this._poorMoney);
    this.addToContent(this._giftNum);
    this.addToContent(this._giftCartItem);
    this._moneyIsEnough.setFrame(1);
  }

  selectName(param1: string, param2: number = 0): void {
    param2 |= 0;
    this.setName(param1);
    this._friendList.setVisible = false;
  }

  setName(param1: string): void {
    this._nameInput.text = param1;
  }

  set info(param1: ShopItemInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this._giftCartItem.info = this._info;
    this.__numberChange(null);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._chooseFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showFramePanel"));
    this._buyMoneyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buyMoney"));
    this._presentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__present"));
    this._giftCartItem.addEventListener(ChooseNum.NUMBER_IS_CHANGE, $m(this, "__numberChange"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__hideDropList"));
    this._nameInput.addEventListener(Event.CHANGE, $m(this, "__onReceiverChange"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__moneyChange"));
    GiftController.Instance.addEventListener(GiftEvent.SEND_GIFT_RETURN, $m(this, "__sendRetrunHandler"));
  }

  __sendRetrunHandler(param1: GiftEvent): void {
    if (param1.str == "true") {
      this.dispose();
    }
    else {
      this._presentBtn.enable = true;
    }
  }

  __numberChange(param1: Event): void {
    var _loc2_: number = this._info.getItemPrice(1).moneyValue * this._giftCartItem.number;
    var _loc3_: number = int(PlayerManager.Instance.Self.Money - _loc2_);
    this._totalMoney.text = _loc2_.toString();
    if (_loc3_ < 0) {
      this._moneyIsEnough.setFrame(2);
    }
    else {
      this._moneyIsEnough.setFrame(1);
    }
    this._giftNum.text = this._giftCartItem.number.toString();
  }

  __present(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (parseInt(this._poorMoney.text) < 0) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
      return;
    }
    if (this._nameInput.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.ClearingInterface.inputName"));
      return;
    }
    if (this._giftCartItem.number <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.ClearingInterface.noEnoughMoney"));
      return;
    }
    if (this._nameInput.text == PlayerManager.Instance.Self.NickName) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.ClearingInterface.canNotYourSelf"));
      return;
    }
    if (this._info.Label == 6 && this._giftCartItem.number != 1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.ClearingInterface.limit"));
      return;
    }
    SocketManager.Instance.out.sendBuyGift(this._nameInput.text, this._info.GoodsID, this._giftCartItem.number, 1);
  }

  __buyMoney(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    LeavePageManager.leaveToFillPath();
  }

  __showFramePanel(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: Point = this._chooseFriendBtn.localToGlobal(new Point(0, 0));
    this._friendList.x = _loc2_.x - 95;
    this._friendList.y = _loc2_.y + this._chooseFriendBtn.height;
    this._friendList.setVisible = true;
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._chooseFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showFramePanel"));
    this._buyMoneyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__buyMoney"));
    this._presentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__present"));
    this._giftCartItem.removeEventListener(ChooseNum.NUMBER_IS_CHANGE, $m(this, "__numberChange"));
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__hideDropList"));
    this._nameInput.removeEventListener(Event.CHANGE, $m(this, "__onReceiverChange"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__moneyChange"));
    GiftController.Instance.removeEventListener(GiftEvent.SEND_GIFT_RETURN, $m(this, "__sendRetrunHandler"));
  }

  dispose(): void {
    if (this._dropList) {
      ObjectUtils.disposeObject(this._dropList);
    }
    this._dropList = null;
    if (this._friendList) {
      ObjectUtils.disposeObject(this._friendList);
    }
    this._friendList = null;
    super.dispose();
    this.removeEvent();
    GiftController.Instance.rebackName = "";
    this._BG = null;
    this._BG2 = null;
    this._BG3 = null;
    this._giftTitle = null;
    this._chooseFriendBtn = null;
    this._nameInput = null;
    this._dropList = null;
    this._statistics = null;
    this._buyMoneyBtn = null;
    this._presentBtn = null;
    this._totalMoney = null;
    this._poorMoney = null;
    this._giftNum = null;
    this._giftCartItem = null;
    this._moneyIsEnough = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __hideDropList(param1: Event): void {
    if ($is(param1.target, FilterFrameText)) {
      return;
    }
    if (this._dropList && this._dropList.parent) {
      this._dropList.parent.removeChild(this._dropList);
    }
  }

  __onReceiverChange(param1: Event): void {
    if (this._nameInput.text == "") {
      this._dropList.dataList = null;
      return;
    }
    var _loc2_: any[] = PlayerManager.Instance.onlineFriendList.concat(PlayerManager.Instance.offlineFriendList).concat(ConsortionModelControl.Instance.model.onlineConsortiaMemberList).concat(ConsortionModelControl.Instance.model.offlineConsortiaMemberList);
    this._dropList.dataList = this.filterSearch(this.filterRepeatInArray(_loc2_), this._nameInput.text);
  }

  filterRepeatInArray(param1: any[]): any[] {
    var _loc4_: number = 0;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (_loc3_ == 0) {
        _loc2_.push(param1[_loc3_]);
      }
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        if (_loc2_[_loc4_].NickName == param1[_loc3_].NickName) {
          break;
        }
        if (_loc4_ == _loc2_.length - 1) {
          _loc2_.push(param1[_loc3_]);
        }
        _loc4_++;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  filterSearch(param1: any[], param2: string): any[] {
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (param1[_loc4_].NickName.indexOf(param2) != -1) {
        _loc3_.push(param1[_loc4_]);
      }
      _loc4_++;
    }
    return _loc3_;
  }

  __moneyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Money")) {
      this.__numberChange(null);
    }
  }

  __confirmResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    ObjectUtils.disposeObject(_loc2_);
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

}
$class(ClearingInterface, "giftSystem.view.ClearingInterface", {
  fields(this: ClearingInterface) {
    this._BG ??= null;
    this._BG2 ??= null;
    this._BG3 ??= null;
    this._giftTitle ??= null;
    this._chooseFriendBtn ??= null;
    this._nameInput ??= null;
    this._dropList ??= null;
    this._friendList ??= null;
    this._statistics ??= null;
    this._buyMoneyBtn ??= null;
    this._presentBtn ??= null;
    this._totalMoney ??= null;
    this._poorMoney ??= null;
    this._giftNum ??= null;
    this._giftCartItem ??= null;
    this._moneyIsEnough ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.goods::ShopItemInfo:writeonly",
});
