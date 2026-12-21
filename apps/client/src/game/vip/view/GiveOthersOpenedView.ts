// Gerado de `vip/view/GiveOthersOpenedView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { GiveYourselfOpenView } from "./GiveYourselfOpenView";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { FriendDropListTarget } from "../../ddt/view/FriendDropListTarget";
import { DropList } from "../../com/pickgliss/ui/controls/list/DropList";
import { ChatFriendListPanel } from "../../ddt/view/chat/ChatFriendListPanel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { VipController } from "../VipController";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class GiveOthersOpenedView extends GiveYourselfOpenView {
  declare _repeatNameImg: Bitmap;
  declare _friendName: FriendDropListTarget;
  declare _dropList: DropList;
  declare _repeatName: TextInput;
  declare _friendListBtn: BaseButton;
  declare _friendList: ChatFriendListPanel;
  declare _list: VBox;
  declare _itemArray: any[];
  declare _listBG: Scale9CornerImage;
  declare _inputBG: Scale9CornerImage;
  declare _confirmFrame$GiveOthersOpenedView: BaseAlerFrame;
  declare _moneyConfirm$GiveOthersOpenedView: BaseAlerFrame;

  constructor() {
    super();
    this.init();
  }

  init(): void {
    this._nameImg.visible = true;
    this._repeatNameImg = ComponentFactory.Instance.creatBitmap("asset.vip.repeatName");
    this.addChild(this._repeatNameImg);
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("asset.vip.friendNameBG");
    this.addChild(this._inputBG);
    this._friendName = ComponentFactory.Instance.creat("GiveOthersOpenedView.friendName");
    this.addChild(this._friendName);
    this._dropList = ComponentFactory.Instance.creatComponentByStylename("droplist.SimpleDropList");
    this._dropList.targetDisplay = this._friendName;
    this._dropList.x = this._inputBG.x;
    this._dropList.y = this._inputBG.y + this._inputBG.height;
    this._repeatName = ComponentFactory.Instance.creatComponentByStylename("GiveOthersOpenedView.repeatName");
    this.addChild(this._repeatName);
    this._friendListBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.friendList");
    this.addChild(this._friendListBtn);
    this._friendList = new ChatFriendListPanel();
    this._friendList.setup($m(this, "selectName"));
    this._listBG = ComponentFactory.Instance.creatComponentByStylename("GiveOthersOpenedView.searchListBG");
    this.addChild(this._listBG);
    this._listBG.visible = false;
    this._list = ComponentFactory.Instance.creatComponentByStylename("GiveOthersOpenedView.searchList");
    this.addChild(this._list);
    this._itemArray = new Array();
    this.fixPos();
    this._isSelf = false;
    this.showOpenOrRenewal();
    this.addEvent();
  }

  fixPos(): void {
    this._nameImg.y = 48;
    this._VIPDaysImg.y = 107;
    this._oneBtn.y = 100;
    this._twoBtn.y = 100;
    this._threeBtn.y = 100;
    this._forthBtn.y = 100;
    this._otherBtn.y = 132;
    this._otherInput.y = 137;
    this._monthNum.y = 143;
    this._showPayMoneyBG.y = 167;
    this._ownedMoneyImg.y = 206;
    this._moneyIconImg.y = 208;
    this._money.y = 207;
    this._offerImage.y = 88;
    this._rewardBtn.visible = false;
  }

  addEvent(): void {
    this._friendName.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__textInputHandler"));
    this._friendName.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._repeatName.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__repeattextInputHandler"));
    this._friendListBtn.addEventListener(MouseEvent.CLICK, $m(this, "__friendListView"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__listAction"));
    this._friendName.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__textChange"));
    this._dropList.addEventListener(DropList.SELECTED, $m(this, "__seletected"));
  }

  removeEvent$GiveOthersOpenedView(): void {
    this._friendName.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__textInputHandler"));
    this._friendName.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._repeatName.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__repeattextInputHandler"));
    this._friendListBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__friendListView"));
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__listAction"));
    this._friendName.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__textChange"));
    this._dropList.removeEventListener(DropList.SELECTED, $m(this, "__seletected"));
  }

  __seletected(param1: Event): void {
    this._repeatName.text = this._friendName.text;
  }

  __listAction(param1: MouseEvent): void {
    if ($is(param1.target, FriendDropListTarget)) {
      return;
    }
    if (this._dropList && this._dropList.parent) {
      this._dropList.parent.removeChild(this._dropList);
    }
  }

  __textChange(param1: Event): void {
    if (this._friendName.text == "") {
      this._dropList.dataList = null;
      return;
    }
    var _loc2_: any[] = PlayerManager.Instance.onlineFriendList.concat(PlayerManager.Instance.offlineFriendList).concat(ConsortionModelControl.Instance.model.onlineConsortiaMemberList).concat(ConsortionModelControl.Instance.model.offlineConsortiaMemberList);
    this._dropList.dataList = this.filterSearch(this.filterRepeatInArray(_loc2_), this._friendName.text);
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

  __textInputHandler(param1: TextEvent): void {
    StringHelper.checkTextFieldLength(this._friendName, 14);
  }

  __repeattextInputHandler(param1: TextEvent): void {
    StringHelper.checkTextFieldLength(this._repeatName.textField, 14);
  }

  __openVip(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < this.payNum) {
      this._moneyConfirm$GiveOthersOpenedView = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this._moneyConfirm$GiveOthersOpenedView.moveEnable = false;
      this._moneyConfirm$GiveOthersOpenedView.addEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler$GiveOthersOpenedView"));
      return;
    }
    if (this._friendName.text == "" || this._repeatName.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.finish"));
      return;
    }
    if (this._friendName.text != this._repeatName.text) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.checkName"));
      return;
    }
    if (FilterWordManager.isGotForbiddenWords(this._friendName.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.loginstate.inputInvalidate"));
      return;
    }
    if (this._otherBtn.selected && this._otherInput.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.checkOtherInput"));
      return;
    }
    var _loc2_: string = LanguageMgr.GetTranslation("ddt.vip.vipView.confirmforOther", this._friendName.text, this.time, this.payNum);
    this._confirmFrame$GiveOthersOpenedView = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("ddt.vip.vipFrame.ConfirmTitle"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.BLCAK_BLOCKGOUND);
    this._confirmFrame$GiveOthersOpenedView.moveEnable = false;
    this._confirmFrame$GiveOthersOpenedView.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirm$GiveOthersOpenedView"));
  }

  __moneyConfirmHandler$GiveOthersOpenedView(param1: FrameEvent): void {
    this._moneyConfirm$GiveOthersOpenedView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler$GiveOthersOpenedView"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        LeavePageManager.leaveToFillPath();
    }
    this._moneyConfirm$GiveOthersOpenedView.dispose();
    if (this._moneyConfirm$GiveOthersOpenedView.parent) {
      this._moneyConfirm$GiveOthersOpenedView.parent.removeChild(this._moneyConfirm$GiveOthersOpenedView);
    }
    this._moneyConfirm$GiveOthersOpenedView = null;
  }

  __confirm$GiveOthersOpenedView(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._confirmFrame$GiveOthersOpenedView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirm$GiveOthersOpenedView"));
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.sendVip();
        this._friendName.text = "";
        this._repeatName.text = "";
        this._otherInput.text = "";
        this.upPayMoneyText();
    }
    this._confirmFrame$GiveOthersOpenedView.dispose();
    if (this._confirmFrame$GiveOthersOpenedView.parent) {
      this._confirmFrame$GiveOthersOpenedView.parent.removeChild(this._confirmFrame$GiveOthersOpenedView);
    }
  }

  send(): void {
    VipController.instance.sendOpenVip(this._friendName.text, this.days);
  }

  selectName(param1: string, param2: number = 0): void {
    param2 |= 0;
    this._friendName.text = param1;
    this._repeatName.text = param1;
    this._friendList.setVisible = false;
  }

  __friendListView(param1: MouseEvent): void {
    var _loc2_: Point = null;
    SoundManager.instance.play("008");
    _loc2_ = this._friendListBtn.localToGlobal(new Point(0, 0));
    this._friendList.x = _loc2_.x + this._friendListBtn.width;
    this._friendList.y = _loc2_.y;
    this._friendList.setVisible = true;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent$GiveOthersOpenedView();
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._dropList) {
      ObjectUtils.disposeObject(this._dropList);
    }
    this._dropList = null;
    if (this._repeatNameImg) {
      ObjectUtils.disposeObject(this._repeatNameImg);
    }
    this._repeatNameImg = null;
    if (this._friendName) {
      ObjectUtils.disposeObject(this._friendName);
    }
    this._friendName = null;
    if (this._repeatName) {
      ObjectUtils.disposeObject(this._repeatName);
    }
    this._repeatName = null;
    if (this._friendListBtn) {
      ObjectUtils.disposeObject(this._friendListBtn);
    }
    this._friendListBtn = null;
    if (this._friendList) {
      ObjectUtils.disposeObject(this._friendList);
    }
    this._friendList = null;
    if (this._confirmFrame$GiveOthersOpenedView) {
      this._confirmFrame$GiveOthersOpenedView.dispose();
    }
    this._confirmFrame$GiveOthersOpenedView = null;
    if (this._moneyConfirm$GiveOthersOpenedView) {
      this._moneyConfirm$GiveOthersOpenedView.dispose();
    }
    this._moneyConfirm$GiveOthersOpenedView = null;
    if (this._inputBG) {
      ObjectUtils.disposeObject(this._inputBG);
    }
    this._inputBG = null;
    if (this._listBG) {
      ObjectUtils.disposeObject(this._listBG);
    }
    this._listBG = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiveOthersOpenedView, "vip.view.GiveOthersOpenedView", {
  implements: [Disposeable],
  fields(this: GiveOthersOpenedView) {
    this._repeatNameImg ??= null;
    this._friendName ??= null;
    this._dropList ??= null;
    this._repeatName ??= null;
    this._friendListBtn ??= null;
    this._friendList ??= null;
    this._list ??= null;
    this._itemArray ??= null;
    this._listBG ??= null;
    this._inputBG ??= null;
    this._confirmFrame$GiveOthersOpenedView ??= null;
    this._moneyConfirm$GiveOthersOpenedView ??= null;
  },
});
