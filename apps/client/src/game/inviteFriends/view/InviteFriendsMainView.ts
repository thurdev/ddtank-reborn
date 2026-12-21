// Gerado de `inviteFriends/view/InviteFriendsMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { InviteFriendItem } from "./InviteFriendItem";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { InviteFriendsManager } from "../InviteFriendsManager";
import { DDT } from "../../ddt/DDT";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { DailyManager } from "../../daily/DailyManager";
import { FriendInviteFriendItemCell } from "./FriendInviteFriendItemCell";
import { DaylyGiveInfo } from "../../ddt/data/DaylyGiveInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { OverSeasCommunController } from "../../overSeasCommunity/OverSeasCommunController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { Clipboard } from "@ddt/flash/desktop/Clipboard";
import { ClipboardFormats } from "@ddt/flash/desktop/ClipboardFormats";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class InviteFriendsMainView extends Frame {
  declare _mainBg: Bitmap;
  declare _clipBnt: BaseButton;
  declare _fbBnt: BaseButton;
  declare _myInviteText: FilterFrameText;
  declare _inviteFriendsNowTxt: FilterFrameText;
  declare _rewardItem1: InviteFriendItem;
  declare _rewardItem2: InviteFriendItem;
  declare _rewardItem3: InviteFriendItem;
  declare _rewardItem4: InviteFriendItem;
  declare _okBnt: BaseButton;
  declare _okBnt2: BaseButton;
  declare _friendRewardTitle: FilterFrameText;
  declare _friendRewardList: HBox;
  declare _name: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("inviteFriends.inviteFriendsMainTitle");
    this._mainBg = ComponentFactory.Instance.creat("inviteFriends.inviteFriendsMainBg");
    this.addToContent(this._mainBg);
    this._clipBnt = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.clipBnt");
    this._fbBnt = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.fbBnt");
    this._myInviteText = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.myInviteTxt");
    this._myInviteText.text = InviteFriendsManager.Instance.myInviteNum;
    this._inviteFriendsNowTxt = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainFrame.nowInvite");
    this._inviteFriendsNowTxt.text = LanguageMgr.GetTranslation("inviteFriends.inviteFriendsMainFrame.nowInviteTxt", InviteFriendsManager.Instance.nowInviteNum);
    this.initReward();
    this.initFriendReward();
    this._okBnt = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.MainView.okBnt");
    this._okBnt2 = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.MainView.okBnt2");
    if (InviteFriendsManager.Instance.successNum == 0) {
      this.addToContent(this._okBnt);
    }
    else {
      this.addToContent(this._okBnt2);
      this._okBnt2.enable = false;
    }
    this._friendRewardTitle = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainFrame.friendRewardTitle");
    this._friendRewardTitle.text = LanguageMgr.GetTranslation("inviteFriends.inviteFriendsMainFrame.friendRewardTitle");
    this.addToContent(this._friendRewardTitle);
    this._name = ComponentFactory.Instance.creat("inviteFriends.inviteFriendHereText");
    this._name.maxChars = 20;
    this._name.text = LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardHere");
    this.addToContent(this._name);
    this.addToContent(this._clipBnt);
    this.addToContent(this._fbBnt);
    this.addToContent(this._myInviteText);
    this.addToContent(this._inviteFriendsNowTxt);
    this.changeFbStateByTime(InviteFriendsManager.Instance.lastFB_Time);
    if (!DDT.IsFBLoader) {
      this._fbBnt.enable = false;
    }
    else {
      this._fbBnt.enable = true;
    }
  }

  showRewardBnt(): void {
    if (InviteFriendsManager.Instance.successNum != 0) {
      if (this._okBnt) {
        this._okBnt.visible = false;
      }
      this.addToContent(this._okBnt2);
      this._okBnt2.enable = false;
    }
  }

  changeFbStateByTime(param1: Date): void {
    var _loc2_: Date = TimeManager.Instance.Now();
    var _loc3_: string = _loc2_.toDateString();
    var _loc4_: string = _loc2_.toLocaleTimeString();
    var _loc5_: string = param1.toDateString();
    var _loc6_: string = param1.toLocaleTimeString();
    if (_loc5_ == _loc3_) {
      this._fbBnt.enable = false;
    }
    else if (!DDT.IsFBLoader) {
      this._fbBnt.enable = false;
    }
    else {
      this._fbBnt.enable = true;
    }
  }

  initFriendReward(): void {
    this._friendRewardList = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.friendRewardHBox");
    this.addToContent(this._friendRewardList);
    this.setFriendRewardList(DailyManager.list200);
  }

  setFriendRewardList(param1: any[]): void {
    var _loc2_: number = 0;
    var _loc3_: ItemTemplateInfo = null;
    var _loc4_: FriendInviteFriendItemCell = null;
    var _loc5_: DaylyGiveInfo = null;
    if (param1.length == 0) {
      return;
    }
    var _loc6_: number = 0;
    while (_loc6_ < param1.length) {
      _loc5_ = $as(param1[_loc6_], DaylyGiveInfo);
      _loc2_ = _loc5_.TemplateID;
      _loc3_ = ItemManager.Instance.getTemplateById(_loc2_);
      _loc4_ = new FriendInviteFriendItemCell(0, _loc3_);
      _loc4_.count = _loc5_.Count;
      _loc4_.updateCount();
      _loc4_.mouseOverEffBoolean = false;
      this._friendRewardList.addChild(_loc4_);
      _loc6_++;
    }
  }

  initReward(): void {
    this._rewardItem1 = new InviteFriendItem();
    this._rewardItem1.id = 1;
    this._rewardItem1.setTitle(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardTitle1"));
    this._rewardItem1.setRewardList(DailyManager.list201);
    PositionUtils.setPos(this._rewardItem1, "inviteFriends.rewardItemPos1");
    this.addToContent(this._rewardItem1);
    this._rewardItem2 = new InviteFriendItem();
    this._rewardItem2.id = 3;
    this._rewardItem2.setTitle(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardTitle2"));
    this._rewardItem2.setRewardList(DailyManager.list203);
    PositionUtils.setPos(this._rewardItem2, "inviteFriends.rewardItemPos2");
    this.addToContent(this._rewardItem2);
    this._rewardItem3 = new InviteFriendItem();
    this._rewardItem3.id = 5;
    this._rewardItem3.setTitle(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardTitle3"));
    this._rewardItem3.setRewardList(DailyManager.list205);
    PositionUtils.setPos(this._rewardItem3, "inviteFriends.rewardItemPos3");
    this.addToContent(this._rewardItem3);
    this._rewardItem4 = new InviteFriendItem();
    this._rewardItem4.id = 10;
    this._rewardItem4.setTitle(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardTitle4"));
    this._rewardItem4.setRewardList(DailyManager.list210);
    PositionUtils.setPos(this._rewardItem4, "inviteFriends.rewardItemPos4");
    this.addToContent(this._rewardItem4);
    this.changeRewardItemState(InviteFriendsManager.Instance.nowInviteNum);
    this.changeItemState(InviteFriendsManager.Instance.successRewardNum1, InviteFriendsManager.Instance.successRewardNum2, InviteFriendsManager.Instance.successRewardNum3, InviteFriendsManager.Instance.successRewardNum4);
  }

  changeItemState(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    if (param1 == 0) {
      this._rewardItem1.changeRewardBnt(false);
    }
    else {
      this._rewardItem1.changeRewardBnt(true);
    }
    if (param2 == 0) {
      this._rewardItem2.changeRewardBnt(false);
    }
    else {
      this._rewardItem2.changeRewardBnt(true);
    }
    if (param3 == 0) {
      this._rewardItem3.changeRewardBnt(false);
    }
    else {
      this._rewardItem3.changeRewardBnt(true);
    }
    if (param4 == 0) {
      this._rewardItem4.changeRewardBnt(false);
    }
    else {
      this._rewardItem4.changeRewardBnt(true);
    }
  }

  changeRewardItemState(param1: number): void {
    param1 |= 0;
    if (param1 <= 0) {
      this._rewardItem1.visibleRewardBnt(false);
      this._rewardItem2.visibleRewardBnt(false);
      this._rewardItem3.visibleRewardBnt(false);
      this._rewardItem4.visibleRewardBnt(false);
    }
    else if (param1 >= 1 && param1 < 3) {
      this._rewardItem1.visibleRewardBnt(true);
      this._rewardItem2.visibleRewardBnt(false);
      this._rewardItem3.visibleRewardBnt(false);
      this._rewardItem4.visibleRewardBnt(false);
    }
    else if (param1 >= 3 && param1 < 5) {
      this._rewardItem1.visibleRewardBnt(true);
      this._rewardItem2.visibleRewardBnt(true);
      this._rewardItem3.visibleRewardBnt(false);
      this._rewardItem4.visibleRewardBnt(false);
    }
    else if (param1 >= 5 && param1 < 10) {
      this._rewardItem1.visibleRewardBnt(true);
      this._rewardItem2.visibleRewardBnt(true);
      this._rewardItem3.visibleRewardBnt(true);
      this._rewardItem4.visibleRewardBnt(false);
    }
    else if (param1 >= 10) {
      this._rewardItem1.visibleRewardBnt(true);
      this._rewardItem2.visibleRewardBnt(true);
      this._rewardItem3.visibleRewardBnt(true);
      this._rewardItem4.visibleRewardBnt(true);
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._clipBnt.addEventListener(MouseEvent.CLICK, $m(this, "_clipBntclick"));
    this._okBnt.addEventListener(MouseEvent.CLICK, $m(this, "__friendInviteOk"));
    this._name.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_clickName"));
    this._name.addEventListener(Event.CHANGE, $m(this, "_nameChange"));
    this._fbBnt.addEventListener(MouseEvent.CLICK, $m(this, "__fbClick"));
  }

  __fbClick(param1: MouseEvent): void {
    OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("InviteFriendsMainView.FbClick.sendMsg", this._myInviteText.text));
    SocketManager.Instance.out.inviteFriendFBBntClick();
  }

  __friendInviteOk(param1: MouseEvent): void {
    var _loc2_: string = null;
    if (InviteFriendsManager.Instance.successNum == 0) {
      _loc2_ = this._name.text;
      SocketManager.Instance.out.inviteFriendOkClick(_loc2_);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardAlready"));
    }
  }

  _clipBntclick(param1: MouseEvent): void {
    var _loc2_: string = InviteFriendsManager.Instance.myInviteNum;
    Clipboard.generalClipboard.clear();
    Clipboard.generalClipboard.setData(ClipboardFormats.TEXT_FORMAT, _loc2_);
  }

  _nameChange(param1: Event): void {
    if (this._name.text.indexOf(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardHere")) > -1) {
      this._name.text = this._name.text.replace(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardHere"), "");
    }
  }

  _clickName(param1: MouseEvent): void {
    if (this._name.text == LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardHere")) {
      this._name.text = "";
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._name.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_clickName"));
    this._name.removeEventListener(Event.CHANGE, $m(this, "_nameChange"));
    this._clipBnt.removeEventListener(MouseEvent.CLICK, $m(this, "_clipBntclick"));
    this._okBnt.removeEventListener(MouseEvent.CLICK, $m(this, "__friendInviteOk"));
  }

  __responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
  }

}
$class(InviteFriendsMainView, "inviteFriends.view.InviteFriendsMainView", {
  fields(this: InviteFriendsMainView) {
    this._mainBg ??= null;
    this._clipBnt ??= null;
    this._fbBnt ??= null;
    this._myInviteText ??= null;
    this._inviteFriendsNowTxt ??= null;
    this._rewardItem1 ??= null;
    this._rewardItem2 ??= null;
    this._rewardItem3 ??= null;
    this._rewardItem4 ??= null;
    this._okBnt ??= null;
    this._okBnt2 ??= null;
    this._friendRewardTitle ??= null;
    this._friendRewardList ??= null;
    this._name ??= null;
  },
});
