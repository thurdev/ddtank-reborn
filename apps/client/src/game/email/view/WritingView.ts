// Gerado de `email/view/WritingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $is, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { ChatFriendListPanel } from "../../ddt/view/chat/ChatFriendListPanel";
import { FriendDropListTarget } from "../../ddt/view/FriendDropListTarget";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { DiamondOfWriting } from "./DiamondOfWriting";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BagView } from "../../bagAndInfo/bag/BagView";
import { Event } from "@ddt/flash/events/Event";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { EmailEvent } from "./EmailEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MailManager } from "../manager/MailManager";
import { EmailState } from "../data/EmailState";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { EquipType } from "../../ddt/data/EquipType";
import { Point } from "@ddt/flash/geom/Point";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { EmailInfo } from "../data/EmailInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DropList } from "../../com/pickgliss/ui/controls/list/DropList";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { BagFrame } from "../../bagAndInfo/bag/BagFrame";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class WritingView extends Frame {
  declare _bag: Frame;
  declare _selectInfo: EmailInfo;
  declare isChargeMail: boolean;
  declare _hours: number;
  declare _titleIsManMade: boolean;
  declare _friendList: ChatFriendListPanel;
  declare _writingViewBG: MovieClip;
  declare _receiver: FriendDropListTarget;
  declare _dropList: DropList;
  declare _topic: TextInput;
  declare _content: TextArea;
  declare _friendsBtn: BaseButton;
  declare _payForEmailBG: Bitmap;
  declare _houerBtnGroup: SelectedButtonGroup;
  declare _oneHouerBtn: SelectedCheckButton;
  declare _sixHouerBtn: SelectedCheckButton;
  declare _payForBtn: SelectedCheckButton;
  declare _moneyInput: TextInput;
  declare _sendBtn: TextButton;
  declare _cancelBtn: TextButton;
  declare bagContent: BagFrame;
  declare _type: number;
  declare _diamonds: DiamondOfWriting;
  declare _payExplain: Bitmap;
  declare contextTopTip: Bitmap;
  declare _titleImg: Bitmap;
  declare _helpTxt: FilterFrameText;
  declare _confirmFrame: BaseAlerFrame;
  declare _currentHourBtn: SelectedButton;

  constructor() {
    super();
    this.initView();
    this.addEvent();
    BagAndInfoManager.Instance.hideBagAndInfo();
  }

  initView(): void {
    this.disposeChildren = true;
    this._writingViewBG = ClassUtils.CreatInstance("asset.email.writeViewBg");
    PositionUtils.setPos(this._writingViewBG, "writingView.BGPos");
    this.addToContent(this._writingViewBG);
    this._titleImg = ComponentFactory.Instance.creatBitmap("asset.email.writingViewTitle");
    this.addToContent(this._titleImg);
    this.contextTopTip = ComponentFactory.Instance.creatBitmap("asset.email.writingTopTip");
    this.addToContent(this.contextTopTip);
    PositionUtils.setPos(this.contextTopTip, "writingTopTip.pos");
    this._receiver = ComponentFactory.Instance.creat("email.receiverInput");
    this.addToContent(this._receiver);
    this._dropList = ComponentFactory.Instance.creatComponentByStylename("droplist.SimpleDropList");
    this._dropList.targetDisplay = this._receiver;
    this._dropList.x = this._receiver.x;
    this._dropList.y = this._receiver.y + this._receiver.height;
    this._topic = ComponentFactory.Instance.creat("email.writeTopicInput");
    this._topic.textField.maxChars = 16;
    this.addToContent(this._topic);
    this._content = ComponentFactory.Instance.creatComponentByStylename("email.writeContent");
    this._content.textField.maxChars = 200;
    this.addToContent(this._content);
    this._friendsBtn = ComponentFactory.Instance.creat("email.friendsBtn");
    this.addToContent(this._friendsBtn);
    this._payForEmailBG = ComponentFactory.Instance.creatBitmap("asset.email.payBG");
    this.addToContent(this._payForEmailBG);
    this._houerBtnGroup = new SelectedButtonGroup();
    this._oneHouerBtn = ComponentFactory.Instance.creatComponentByStylename("email.oneHouerBtn");
    this.setTip(this._oneHouerBtn, LanguageMgr.GetTranslation("tank.view.emailII.WritingView.backTime"));
    this.addToContent(this._oneHouerBtn);
    this._houerBtnGroup.addSelectItem(this._oneHouerBtn);
    this._oneHouerBtn.enable = false;
    this._sixHouerBtn = ComponentFactory.Instance.creatComponentByStylename("email.sixHouerBtn");
    this.setTip(this._sixHouerBtn, LanguageMgr.GetTranslation("tank.view.emailII.WritingView.backTime2"));
    this.addToContent(this._sixHouerBtn);
    this._houerBtnGroup.addSelectItem(this._sixHouerBtn);
    this._sixHouerBtn.enable = false;
    this._payForBtn = ComponentFactory.Instance.creatComponentByStylename("email.payForBtn");
    this.addToContent(this._payForBtn);
    this._payForBtn.enable = false;
    this._payExplain = ComponentFactory.Instance.creatBitmap("asset.email.factorage");
    this.addToContent(this._payExplain);
    this._moneyInput = ComponentFactory.Instance.creat("email.moneyInput");
    this._moneyInput.beginChanges();
    this._moneyInput.text = "";
    this._moneyInput.textField.restrict = "0-9";
    this._moneyInput.textField.maxChars = 9;
    this._moneyInput.visible = true;
    this._moneyInput.commitChanges();
    this.addToContent(this._moneyInput);
    this._sendBtn = ComponentFactory.Instance.creat("email.sendBtn");
    this._sendBtn.text = LanguageMgr.GetTranslation("send");
    this.addToContent(this._sendBtn);
    this._cancelBtn = ComponentFactory.Instance.creat("email.cancelBtn");
    this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._cancelBtn);
    var diamondTipImg: Bitmap = ComponentFactory.Instance.creatBitmap("asset.email.diamondTipImg");
    this.addToContent(diamondTipImg);
    this._friendList = new ChatFriendListPanel();
    this._friendList.setup($m(this, "selectName"));
    this._helpTxt = ComponentFactory.Instance.creat("email.writingView.helpText");
    this._helpTxt.text = LanguageMgr.GetTranslation("email.writingView.helpTextLG");
    this.addToContent(this._helpTxt);
    this._diamonds = new DiamondOfWriting();
    this.addToContent(this._diamonds);
    PositionUtils.setPos(this._diamonds, "writingView.diaPos");
    this._bag = ComponentFactory.Instance.creat("email.emialBagFrame");
    this._bag.titleText = LanguageMgr.GetTranslation("tank.view.emailII.BagFrame.selectBag");
    this.addToContent(this._bag);
    this.bagContent = ComponentFactory.Instance.creat("email.bagContent");
    this.bagContent.emailBagView.setBagType(BagView.PROP);
    this.bagContent.bagView.isNeedCard(false);
    this.bagContent.emailBagView.cellDoubleClickEnable = false;
    this._bag.addToContent(this.bagContent);
    this.bagContent.graySortBtn();
    this.bagContent.emailBagView.trieveBtnEnable = false;
  }

  setTip(btn: SelectedCheckButton, data: string): void {
    btn.tipStyle = "ddt.view.tips.OneLineTip";
    btn.tipDirctions = "0";
    btn.tipData = data;
    btn.tipGapV = 5;
  }

  addEvent(): void {
    this._receiver.addEventListener(Event.CHANGE, $m(this, "__onReceiverChange"));
    this._receiver.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__onReceiverChange"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__hideDropList"));
    this._content.textField.addEventListener(Event.CHANGE, $m(this, "__sound"));
    this._content.textField.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__taInput"));
    this._friendsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__friendListView"));
    this._oneHouerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectHourListener"));
    this._sixHouerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectHourListener"));
    this._payForBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectMoneyType"));
    this._moneyInput.textField.addEventListener(Event.CHANGE, $m(this, "__moneyChange"));
    this._sendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__send"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__close"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SEND_EMAIL, $m(this, "__sendEmailBack"));
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__StopEnter"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "addToStageListener"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
    this._diamonds.addEventListener(EmailEvent.SHOW_BAGFRAME, $m(this, "__showBag"));
    this._diamonds.addEventListener(EmailEvent.HIDE_BAGFRAME, $m(this, "__hideBag"));
    this._diamonds.addEventListener(EmailEvent.DRAGIN_ANNIEX, $m(this, "__doDragIn"));
    this._diamonds.addEventListener(EmailEvent.DRAGOUT_ANNIEX, $m(this, "__doDragOut"));
  }

  __hideDropList(event: MouseEvent): void {
    if ($is(event.target, FriendDropListTarget)) {
      return;
    }
    if (this._dropList && this._dropList.parent) {
      this._dropList.parent.removeChild(this._dropList);
    }
  }

  __onReceiverChange(event: Event): void {
    if (this._receiver.text == "") {
      this._dropList.dataList = null;
      return;
    }
    var list: any[] = PlayerManager.Instance.onlineFriendList.concat(PlayerManager.Instance.offlineFriendList).concat(ConsortionModelControl.Instance.model.onlineConsortiaMemberList).concat(ConsortionModelControl.Instance.model.offlineConsortiaMemberList);
    this._dropList.dataList = this.filterRepeatInArray(this.filterSearch(list, this._receiver.text));
  }

  filterRepeatInArray(filterArr: any[]): any[] {
    var j: number = 0;
    var arr: any[] = new Array();
    for (var i: number = 0; i < filterArr.length; i++) {
      if (i == 0) {
        arr.push(filterArr[i]);
      }
      for (j = 0; j < arr.length; j++) {
        if (arr[j].NickName == filterArr[i].NickName) {
          break;
        }
        if (j == arr.length - 1) {
          arr.push(filterArr[i]);
        }
      }
    }
    return arr;
  }

  filterSearch(list: any[], targetStr: string): any[] {
    var result: any[] = [];
    for (var i: number = 0; i < list.length; i++) {
      if (list[i].NickName.indexOf(targetStr) != -1) {
        result.push(list[i]);
      }
    }
    return result;
  }

  removeEvent(): void {
    this._friendsBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__friendListView"));
    this._oneHouerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectHourListener"));
    this._sixHouerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectHourListener"));
    this._payForBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectMoneyType"));
    this._moneyInput.textField.removeEventListener(Event.CHANGE, $m(this, "__moneyChange"));
    this._sendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__send"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__close"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SEND_EMAIL, $m(this, "__sendEmailBack"));
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__StopEnter"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "addToStageListener"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
    this._diamonds.removeEventListener(EmailEvent.SHOW_BAGFRAME, $m(this, "__showBag"));
    this._diamonds.removeEventListener(EmailEvent.HIDE_BAGFRAME, $m(this, "__hideBag"));
    this._diamonds.removeEventListener(EmailEvent.DRAGIN_ANNIEX, $m(this, "__doDragIn"));
    this._diamonds.removeEventListener(EmailEvent.DRAGOUT_ANNIEX, $m(this, "__doDragOut"));
  }

  set selectInfo(value: EmailInfo) {
    this._selectInfo = value;
  }

  isHasWrite(): boolean {
    if (!StringHelper.isNullOrEmpty(FilterWordManager.filterWrod(this._receiver.text))) {
      return true;
    }
    if (!StringHelper.isNullOrEmpty(FilterWordManager.filterWrod(this._topic.text))) {
      return true;
    }
    if (!StringHelper.isNullOrEmpty(FilterWordManager.filterWrod(this._content.text))) {
      return true;
    }
    if (this._diamonds.annex) {
      return true;
    }
    return false;
  }

  selectName(nick: string, id: number = 0): void {
    id |= 0;
    this._receiver.text = nick;
    this._friendList.setVisible = false;
  }

  dragDrop(effect: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    effect.action = DragEffect.MOVE;
    var info: InventoryItemInfo = $as(effect.data, InventoryItemInfo);
    if (info && effect.action != DragEffect.SPLIT) {
      this._diamonds.dragDrop(effect);
      if (effect.target) {
        return;
      }
      effect.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.EmaillIIBagCell.full"));
    }
  }

  reset(): void {
    this._receiver.text = "";
    this._topic.text = "";
    this._content.text = "";
    this._moneyInput.text = "";
    this._diamonds.annex = null;
    this._payForBtn.enable = false;
    this._oneHouerBtn.enable = false;
    this._sixHouerBtn.enable = false;
    this._currentHourBtn = null;
    this._hours = 1;
    this.setDiamondMoneyType();
  }

  btnSound(): void {
    SoundManager.instance.play("043");
  }

  getFirstDiamond(): DiamondOfWriting {
    if (this._diamonds.annex) {
      return this._diamonds;
    }
    return null;
  }

  closeWin(): void {
    if (this.isHasWrite()) {
      if (this._confirmFrame == null) {
        this._confirmFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.tip"), LanguageMgr.GetTranslation("tank.view.emailII.WritingView.isEdit"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        this._confirmFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
      }
    }
    else if (this._type == 0) {
      this.okCancel();
      this.dispatchEvent(new EmailEvent(EmailEvent.CLOSE_WRITING_FRAME));
    }
  }

  okCancel(): void {
    this.btnSound();
    this.reset();
    this._diamonds.setBagUnlock();
    if (this._friendList && this._friendList.parent) {
      this._friendList.setVisible = false;
    }
    this._bag.visible = false;
    MailManager.Instance.changeState(EmailState.READ);
  }

  payEnable(b: boolean): void {
    this._topic.enable = !b;
    this._payForBtn.mouseChildren = this._payForBtn.mouseEnabled = this._payForBtn.buttonMode = this._payForBtn.enable = this._payForBtn.selected = b;
    this._moneyInput.enable = b;
    this._moneyInput.text = "";
    this.isChargeMail = this._payForBtn.selected;
  }

  atLeastOneDiamond(): boolean {
    if (this._diamonds.annex) {
      return true;
    }
    return false;
  }

  setDiamondMoneyType(): void {
    this._diamonds.chargedImg.visible = false;
    this._diamonds.centerMC.visible = true;
    if (this._diamonds.annex && this.isChargeMail) {
      this._diamonds.centerMC.visible = false;
      this._diamonds.chargedImg.visible = true;
    }
    else if (this._diamonds.annex && !this.isChargeMail) {
      this._diamonds.centerMC.visible = false;
    }
    else {
      this._diamonds.centerMC.setFrame(1);
    }
    this.switchHourBtnState(this.isChargeMail);
  }

  switchHourBtnState(isChargeMail: boolean): void {
    this._oneHouerBtn.selected = false;
    this._sixHouerBtn.selected = false;
    this._oneHouerBtn.enable = isChargeMail;
    this._sixHouerBtn.enable = isChargeMail;
    if (isChargeMail) {
      this._currentHourBtn = this._oneHouerBtn;
      this._currentHourBtn.selected = true;
    }
  }

  dispose(): void {
    this._diamonds.setBagUnlock();
    this.removeEvent();
    if (this._bag) {
      ObjectUtils.disposeObject(this._bag);
    }
    this._bag = null;
    if (this.bagContent) {
      this.bagContent.dispose();
    }
    this.bagContent = null;
    ObjectUtils.disposeObject(this._titleImg);
    this._titleImg = null;
    ObjectUtils.disposeObject(this.contextTopTip);
    this.contextTopTip = null;
    ObjectUtils.disposeObject(this._payExplain);
    this._payExplain = null;
    ObjectUtils.disposeObject(this._friendList);
    this._friendList = null;
    ObjectUtils.disposeObject(this._writingViewBG);
    this._writingViewBG = null;
    ObjectUtils.disposeObject(this._receiver);
    this._receiver = null;
    ObjectUtils.disposeObject(this._dropList);
    this._dropList = null;
    ObjectUtils.disposeObject(this._topic);
    this._topic = null;
    ObjectUtils.disposeObject(this._friendsBtn);
    this._friendsBtn = null;
    ObjectUtils.disposeObject(this._payForEmailBG);
    this._payForEmailBG = null;
    ObjectUtils.disposeObject(this._houerBtnGroup);
    this._houerBtnGroup = null;
    ObjectUtils.disposeObject(this._oneHouerBtn);
    this._oneHouerBtn = null;
    ObjectUtils.disposeObject(this._sixHouerBtn);
    this._sixHouerBtn = null;
    ObjectUtils.disposeObject(this._payForBtn);
    this._payForBtn = null;
    ObjectUtils.disposeObject(this._moneyInput);
    this._moneyInput = null;
    ObjectUtils.disposeObject(this._sendBtn);
    this._sendBtn = null;
    ObjectUtils.disposeObject(this._cancelBtn);
    this._cancelBtn = null;
    ObjectUtils.disposeObject(this._confirmFrame);
    this._confirmFrame = null;
    ObjectUtils.disposeObject(this._diamonds);
    this._diamonds = null;
    ObjectUtils.disposeObject(this._selectInfo);
    this._selectInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
    this.dispatchEvent(new EmailEvent(EmailEvent.DISPOSED));
  }

  __selectHourListener(e: MouseEvent): void {
    this.btnSound();
    if (this._currentHourBtn) {
      this._currentHourBtn.selected = false;
    }
    this._currentHourBtn = $as(e.currentTarget, SelectedButton);
    this._currentHourBtn.selected = true;
    if (this._currentHourBtn == this._oneHouerBtn) {
      this._hours = 1;
    }
    else {
      this._hours = 6;
    }
  }

  __selectMoneyType(e: MouseEvent): void {
    this.isChargeMail = this._payForBtn.selected;
    if (this.isChargeMail) {
      this._moneyInput.enable = true;
    }
    else {
      this._moneyInput.enable = false;
    }
    this.btnSound();
    this._topic.enable = !this._payForBtn.selected;
    this._moneyInput.text = "";
    if (this._payForBtn.selected) {
      this._moneyInput.setFocus();
      this._payForBtn.mouseChildren = this._payForBtn.mouseEnabled = this._payForBtn.buttonMode = true;
    }
    this.setDiamondMoneyType();
  }

  __moneyChange(e: Event): void {
    if (this._moneyInput.text.charAt(0) == "0") {
      this._moneyInput.text = "";
    }
    e.preventDefault();
  }

  __send(event: MouseEvent): void {
    var alert: BaseAlerFrame = null;
    var param: any = null;
    var annexArr: any[] = null;
    var diamond: DiamondOfWriting = null;
    var tempDiamond: InventoryItemInfo = null;
    this.btnSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (FilterWordManager.IsNullorEmpty(this._receiver.text)) {
      this._receiver.text = "";
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.sender"));
    }
    else if (this._receiver.text == PlayerManager.Instance.Self.NickName) {
      this._receiver.text = "";
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.NickName"));
    }
    else if (FilterWordManager.IsNullorEmpty(this._topic.text) && !this.getFirstDiamond()) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.topic"));
    }
    else if (PlayerManager.Instance.Self.Gold < 100) {
      alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      alert.moveEnable = false;
      alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
    }
    else if (this._content.text.length > 200) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.contentLength"));
    }
    else {
      if (this.isChargeMail && !Number(this._moneyInput.text)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.money_txt"));
        return;
      }
      if (this.isChargeMail && !this.atLeastOneDiamond()) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.annex"));
        return;
      }
      if (!this.isChargeMail && int(this._moneyInput.text) > PlayerManager.Instance.Self.Money) {
        LeavePageManager.showFillFrame();
        return;
      }
      param = new Object();
      param.NickName = this._receiver.text;
      if (FilterWordManager.IsNullorEmpty(this._topic.text)) {
        this._topic.text = this.getFirstDiamond().annex.Name;
      }
      param.Title = FilterWordManager.filterWrod(this._topic.text);
      param.Content = FilterWordManager.filterWrod(this._content.text);
      param.SendedMoney = Number(this._moneyInput.text);
      param.isPay = this.isChargeMail;
      if (this.isChargeMail) {
        param.hours = this._hours;
        diamond = this.getFirstDiamond();
        param.Title = diamond.annex.Name;
      }
      else {
        param.SendedMoney = 0;
      }
      annexArr = [];
      if (this._diamonds.annex) {
        tempDiamond = $as(this._diamonds.annex, InventoryItemInfo);
        annexArr.push(tempDiamond);
        $dset(param, "Annex0", tempDiamond.BagType.toString() + "," + tempDiamond.Place.toString());
      }
      MailManager.Instance.sendEmail(param);
      MailManager.Instance.onSendAnnex(annexArr);
      this._sendBtn.enable = false;
    }
  }

  __quickBuyResponse(evt: FrameEvent): void {
    var quickBuy: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    var frame: BaseAlerFrame = $as(evt.currentTarget, BaseAlerFrame);
    frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
    frame.dispose();
    if (frame.parent) {
      frame.parent.removeChild(frame);
    }
    frame = null;
    if (evt.responseCode == FrameEvent.SUBMIT_CLICK) {
      quickBuy = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      quickBuy.itemID = EquipType.GOLD_BOX;
      quickBuy.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      LayerManager.Instance.addToLayer(quickBuy, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __friendListView(event: MouseEvent): void {
    this.btnSound();
    var pos: Point = this._friendsBtn.localToGlobal(new Point(0, 0));
    this._friendList.x = pos.x + this._friendsBtn.width;
    this._friendList.y = pos.y;
    this._friendList.setVisible = true;
  }

  __taInput(event: TextEvent): void {
    if (this._content.text.length > 300) {
      event.preventDefault();
    }
  }

  __sendEmailBack(e: CrazyTankSocketEvent): void {
    this._sendBtn.enable = true;
  }

  __StopEnter(e: KeyboardEvent): void {
    if (e.keyCode == Keyboard.ENTER) {
      e.stopImmediatePropagation();
    }
    else if (e.keyCode == Keyboard.ESCAPE) {
      e.stopImmediatePropagation();
      SoundManager.instance.play("008");
      this.closeWin();
    }
  }

  addToStageListener(event: Event): void {
    this.reset();
    this._receiver.text = !!Boolean(this._selectInfo) ? this._selectInfo.Sender : "";
    this._topic.text = "";
    this._content.text = "";
    this._moneyInput.text = "";
    this._moneyInput.enable = false;
    this._bag.visible = true;
    if (this.stage) {
      this.stage.focus = this;
    }
    this._diamonds.annex = null;
  }

  __showBag(event: EmailEvent): void {
    var diamond: DiamondOfWriting = $as(event.target, DiamondOfWriting);
    if (diamond.annex == null || this._bag.parent == null) {
      this._bag.visible = true;
    }
  }

  __hideBag(event: EmailEvent): void {
    this._bag.visible = false;
  }

  __doDragIn(e: EmailEvent): void {
    var diamond: DiamondOfWriting = null;
    this._payForBtn.mouseChildren = this._payForBtn.mouseEnabled = this._payForBtn.buttonMode = this._payForBtn.enable = true;
    if (this._topic.text == "" || !this._titleIsManMade) {
      diamond = this.getFirstDiamond();
      if (diamond) {
        this._topic.text = diamond.annex.Name;
        this._titleIsManMade = false;
      }
      else {
        this._topic.text = "";
        this._titleIsManMade = false;
      }
    }
    this.setDiamondMoneyType();
  }

  __doDragOut(e: EmailEvent): void {
    if (this.atLeastOneDiamond()) {
      this._payForBtn.enable = true;
    }
    else {
      this.payEnable(false);
      this._topic.text = "";
    }
    this.setDiamondMoneyType();
  }

  __sound(event: Event): void {
    this._titleIsManMade = true;
  }

  __frameClose(event: FrameEvent): void {
    this.btnSound();
    this.closeWin();
  }

  __close(event: MouseEvent): void {
    this.btnSound();
    this.closeWin();
  }

  __confirmResponse(event: FrameEvent): void {
    SoundManager.instance.play("008");
    this._confirmFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    this._confirmFrame.dispose();
    this._confirmFrame = null;
    if (event.responseCode == FrameEvent.SUBMIT_CLICK || event.responseCode == FrameEvent.ENTER_CLICK) {
      if (this._type == 0) {
        this.okCancel();
      }
      this.dispatchEvent(new EmailEvent(EmailEvent.CLOSE_WRITING_FRAME));
    }
  }

  set type(value: number) {
    value |= 0;
    this._type = value;
  }

  get type(): number {
    return this._type;
  }

  setName(value: string): void {
    this._receiver.text = value;
  }

}
$class(WritingView, "email.view.WritingView", {
  implements: [IAcceptDrag],
  fields(this: WritingView) {
    this._bag ??= null;
    this._selectInfo ??= null;
    this.isChargeMail = false;
    this._hours ??= 0;
    this._titleIsManMade = false;
    this._friendList ??= null;
    this._writingViewBG ??= null;
    this._receiver ??= null;
    this._dropList ??= null;
    this._topic ??= null;
    this._content ??= null;
    this._friendsBtn ??= null;
    this._payForEmailBG ??= null;
    this._houerBtnGroup ??= null;
    this._oneHouerBtn ??= null;
    this._sixHouerBtn ??= null;
    this._payForBtn ??= null;
    this._moneyInput ??= null;
    this._sendBtn ??= null;
    this._cancelBtn ??= null;
    this.bagContent ??= null;
    this._type ??= 0;
    this._diamonds ??= null;
    this._payExplain ??= null;
    this.contextTopTip ??= null;
    this._titleImg ??= null;
    this._helpTxt ??= null;
    this._confirmFrame ??= null;
    this._currentHourBtn ??= null;
  },
  describe: "a:selectInfo:email.data::EmailInfo:writeonly;a:type:int:readwrite",
});
