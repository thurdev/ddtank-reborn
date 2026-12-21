// Gerado de `church/view/weddingRoomList/frame/WeddingRoomCreateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, uint } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { SelectedButtonGroup } from "../../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { Sprite } from "@ddt/flash/display/Sprite";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ServerConfigManager } from "../../../../ddt/manager/ServerConfigManager";
import { LeavePageManager } from "../../../../ddt/manager/LeavePageManager";
import { ChurchRoomInfo } from "../../../../ddt/data/ChurchRoomInfo";
import { FilterWordManager } from "../../../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { ChurchRoomListController } from "../../../controller/ChurchRoomListController";
import type { ChurchRoomListModel } from "../../../model/ChurchRoomListModel";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedIconButton } from "../../../../com/pickgliss/ui/controls/SelectedIconButton";
import type { TextInput } from "../../../../com/pickgliss/ui/controls/TextInput";
import type { SelectedButton } from "../../../../com/pickgliss/ui/controls/SelectedButton";
import type { TextArea } from "../../../../com/pickgliss/ui/text/TextArea";

export class WeddingRoomCreateView extends BaseAlerFrame {
  declare _controller: ChurchRoomListController;
  declare _model: ChurchRoomListModel;
  declare _bgLeftTop: Scale9CornerImage;
  declare _bgLeftBottom: Scale9CornerImage;
  declare _bgRight: Scale9CornerImage;
  declare _alertInfo: AlertInfo;
  declare _roomCreateRoomNameTitle: Bitmap;
  declare _roomCreateIntro: Bitmap;
  declare _roomCreateTimeTitle: Bitmap;
  declare _roomCreateIntroMaxChBg: Bitmap;
  declare _txtCreateRoomName: FilterFrameText;
  declare _chkCreateRoomPassword: SelectedIconButton;
  declare _chkCreateRoomIsGuest: SelectedIconButton;
  declare _txtCreateRoomPassword: TextInput;
  declare _roomCreateTime1SelectedBtn: SelectedButton;
  declare _roomCreateTime2SelectedBtn: SelectedButton;
  declare _roomCreateTime3SelectedBtn: SelectedButton;
  declare _roomCreateTimeGroup: SelectedButtonGroup;
  declare _roomCreateIntroMaxChLabel: FilterFrameText;
  declare _txtRoomCreateIntro: TextArea;
  declare _createRoomMoney: any[];

  constructor() {
    super();
    this.initialize();
  }

  setController(param1: ChurchRoomListController, param2: ChurchRoomListModel): void {
    this._controller = param1;
    this._model = param2;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("church.weddingRoom.frame.CreateRoomFrame.titleText");
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bgLeftTop = ComponentFactory.Instance.creat("church.main.createRoomFrameLeftTopBg");
    this.addToContent(this._bgLeftTop);
    this._bgLeftBottom = ComponentFactory.Instance.creat("church.main.createRoomFrameLeftBottomBg");
    this.addToContent(this._bgLeftBottom);
    this._roomCreateRoomNameTitle = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateRoomNameTitleAsset");
    this.addToContent(this._roomCreateRoomNameTitle);
    this._roomCreateTimeTitle = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateTimeTitleAsset");
    this.addToContent(this._roomCreateTimeTitle);
    this._txtCreateRoomName = ComponentFactory.Instance.creat("church.main.txtCreateRoomName");
    this._txtCreateRoomName.text = LanguageMgr.GetTranslation("hurch.weddingRoom.frame.CreateRoomFrame.name_txt", PlayerManager.Instance.Self.NickName, PlayerManager.Instance.Self.SpouseName);
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215);
    _loc1_.graphics.drawRect(this._txtCreateRoomName.x, this._txtCreateRoomName.y, 226, 24);
    _loc1_.graphics.endFill();
    this.addToContent(_loc1_);
    this.addToContent(this._txtCreateRoomName);
    this._chkCreateRoomPassword = ComponentFactory.Instance.creat("church.main.chkCreateRoomPassword");
    this.addToContent(this._chkCreateRoomPassword);
    this._txtCreateRoomPassword = ComponentFactory.Instance.creat("church.main.txtCreateRoomPassword");
    this._txtCreateRoomPassword.displayAsPassword = true;
    this._txtCreateRoomPassword.enable = false;
    this._txtCreateRoomPassword.maxChars = 6;
    this.addToContent(this._txtCreateRoomPassword);
    this._chkCreateRoomIsGuest = ComponentFactory.Instance.creat("church.main.chkCreateRoomIsGuest");
    this.addToContent(this._chkCreateRoomIsGuest);
    this._roomCreateTime1SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomCreateTime1SelectedBtn");
    this.addToContent(this._roomCreateTime1SelectedBtn);
    this._roomCreateTime2SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomCreateTime2SelectedBtn");
    this.addToContent(this._roomCreateTime2SelectedBtn);
    this._roomCreateTime3SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomCreateTime3SelectedBtn");
    this.addToContent(this._roomCreateTime3SelectedBtn);
    this._roomCreateTimeGroup = new SelectedButtonGroup(false);
    this._roomCreateTimeGroup.addSelectItem(this._roomCreateTime1SelectedBtn);
    this._roomCreateTimeGroup.addSelectItem(this._roomCreateTime2SelectedBtn);
    this._roomCreateTimeGroup.addSelectItem(this._roomCreateTime3SelectedBtn);
    this._roomCreateTimeGroup.selectIndex = 0;
    this._roomCreateIntro = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateIntroAsset");
    this.addToContent(this._roomCreateIntro);
    this._roomCreateIntroMaxChBg = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateIntroMaxChBgAsset");
    this.addToContent(this._roomCreateIntroMaxChBg);
    this._roomCreateIntroMaxChLabel = ComponentFactory.Instance.creat("asset.church.main.roomCreateIntroMaxChLabelAsset");
    this.addToContent(this._roomCreateIntroMaxChLabel);
    this._bgRight = ComponentFactory.Instance.creat("church.main.createRoomFrameRightBg");
    this.addToContent(this._bgRight);
    var _loc2_: string = "";
    var _loc3_: string = "";
    if (PlayerManager.Instance.Self.Sex) {
      _loc2_ = PlayerManager.Instance.Self.NickName;
      _loc3_ = PlayerManager.Instance.Self.SpouseName;
    }
    else {
      _loc2_ = PlayerManager.Instance.Self.SpouseName;
      _loc3_ = PlayerManager.Instance.Self.NickName;
    }
    this._txtRoomCreateIntro = ComponentFactory.Instance.creat("church.view.weddingRoomList.frame.WeddingRoomCreateViewField");
    this._txtRoomCreateIntro.text = LanguageMgr.GetTranslation("church.weddingRoom.frame.CreateRoomFrame._remark_txt", _loc2_, _loc3_);
    this._txtRoomCreateIntro.maxChars = 300;
    this.addToContent(this._txtRoomCreateIntro);
    this._roomCreateIntroMaxChLabel.text = LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.spare") + String(this._txtRoomCreateIntro.maxChars - this._txtRoomCreateIntro.text.length) + LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.word");
  }

  removeView(): void {
    this._alertInfo = null;
    if (this._bgLeftTop) {
      if (this._bgLeftTop.parent) {
        this._bgLeftTop.parent.removeChild(this._bgLeftTop);
      }
      this._bgLeftTop.dispose();
    }
    this._bgLeftTop = null;
    if (this._bgLeftBottom) {
      if (this._bgLeftBottom.parent) {
        this._bgLeftBottom.parent.removeChild(this._bgLeftBottom);
      }
      this._bgLeftBottom.dispose();
    }
    this._bgLeftBottom = null;
    if (this._roomCreateRoomNameTitle) {
      if (this._roomCreateRoomNameTitle.parent) {
        this._roomCreateRoomNameTitle.parent.removeChild(this._roomCreateRoomNameTitle);
      }
      this._roomCreateRoomNameTitle.bitmapData.dispose();
      this._roomCreateRoomNameTitle.bitmapData = null;
    }
    this._roomCreateRoomNameTitle = null;
    if (this._roomCreateIntro) {
      if (this._roomCreateIntro.parent) {
        this._roomCreateIntro.parent.removeChild(this._roomCreateIntro);
      }
      this._roomCreateIntro.bitmapData.dispose();
      this._roomCreateIntro.bitmapData = null;
    }
    this._roomCreateIntro = null;
    if (this._roomCreateIntroMaxChBg) {
      if (this._roomCreateIntroMaxChBg.parent) {
        this._roomCreateIntroMaxChBg.parent.removeChild(this._roomCreateIntroMaxChBg);
      }
      this._roomCreateIntroMaxChBg.bitmapData.dispose();
      this._roomCreateIntroMaxChBg.bitmapData = null;
    }
    this._roomCreateIntroMaxChBg = null;
    if (this._roomCreateTimeTitle) {
      if (this._roomCreateTimeTitle.parent) {
        this._roomCreateTimeTitle.parent.removeChild(this._roomCreateTimeTitle);
      }
      this._roomCreateTimeTitle.bitmapData.dispose();
      this._roomCreateTimeTitle.bitmapData = null;
    }
    this._roomCreateTimeTitle = null;
    if (this._txtCreateRoomName) {
      if (this._txtCreateRoomName.parent) {
        this._txtCreateRoomName.parent.removeChild(this._txtCreateRoomName);
      }
      this._txtCreateRoomName.dispose();
    }
    this._txtCreateRoomName = null;
    if (this._chkCreateRoomPassword) {
      if (this._chkCreateRoomPassword.parent) {
        this._chkCreateRoomPassword.parent.removeChild(this._chkCreateRoomPassword);
      }
      this._chkCreateRoomPassword.dispose();
    }
    this._chkCreateRoomPassword = null;
    if (this._txtCreateRoomPassword) {
      if (this._txtCreateRoomPassword.parent) {
        this._txtCreateRoomPassword.parent.removeChild(this._txtCreateRoomPassword);
      }
      this._txtCreateRoomPassword.dispose();
    }
    this._txtCreateRoomPassword = null;
    if (this._roomCreateTime1SelectedBtn) {
      if (this._roomCreateTime1SelectedBtn.parent) {
        this._roomCreateTime1SelectedBtn.parent.removeChild(this._roomCreateTime1SelectedBtn);
      }
      this._roomCreateTime1SelectedBtn.dispose();
    }
    this._roomCreateTime1SelectedBtn = null;
    if (this._roomCreateTime2SelectedBtn) {
      if (this._roomCreateTime2SelectedBtn.parent) {
        this._roomCreateTime2SelectedBtn.parent.removeChild(this._roomCreateTime2SelectedBtn);
      }
      this._roomCreateTime2SelectedBtn.dispose();
    }
    this._roomCreateTime2SelectedBtn = null;
    if (this._roomCreateTime3SelectedBtn) {
      if (this._roomCreateTime3SelectedBtn.parent) {
        this._roomCreateTime3SelectedBtn.parent.removeChild(this._roomCreateTime3SelectedBtn);
      }
      this._roomCreateTime3SelectedBtn.dispose();
    }
    this._roomCreateTime3SelectedBtn = null;
    if (this._roomCreateIntroMaxChLabel) {
      if (this._roomCreateIntroMaxChLabel.parent) {
        this._roomCreateIntroMaxChLabel.parent.removeChild(this._roomCreateIntroMaxChLabel);
      }
      this._roomCreateIntroMaxChLabel.dispose();
    }
    this._roomCreateIntroMaxChLabel = null;
    if (this._bgRight) {
      if (this._bgRight.parent) {
        this._bgRight.parent.removeChild(this._bgRight);
      }
      this._bgRight.dispose();
    }
    this._bgRight = null;
    this._txtRoomCreateIntro = null;
    if (this._roomCreateTimeGroup) {
      this._roomCreateTimeGroup.dispose();
    }
    this._roomCreateTimeGroup = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._chkCreateRoomPassword.addEventListener(MouseEvent.CLICK, $m(this, "onRoomPasswordCheck"));
    this._txtRoomCreateIntro.addEventListener(Event.CHANGE, $m(this, "onIntroChange"));
    this._chkCreateRoomIsGuest.addEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    this._roomCreateTime1SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    this._roomCreateTime2SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    this._roomCreateTime3SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._chkCreateRoomPassword) {
      this._chkCreateRoomPassword.removeEventListener(MouseEvent.CLICK, $m(this, "onRoomPasswordCheck"));
    }
    if (this._txtRoomCreateIntro) {
      this._txtRoomCreateIntro.removeEventListener(Event.CHANGE, $m(this, "onIntroChange"));
    }
    if (this._chkCreateRoomIsGuest) {
      this._chkCreateRoomIsGuest.removeEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    }
    if (this._roomCreateTime1SelectedBtn) {
      this._roomCreateTime1SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    }
    if (this._roomCreateTime2SelectedBtn) {
      this._roomCreateTime2SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    }
    if (this._roomCreateTime3SelectedBtn) {
      this._roomCreateTime3SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onIsGuest"));
    }
  }

  onIsGuest(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  onRoomPasswordCheck(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._txtCreateRoomPassword.enable = this._chkCreateRoomPassword.selected;
    if (this._txtCreateRoomPassword.enable) {
      this._txtCreateRoomPassword.setFocus();
    }
    else {
      this._txtCreateRoomPassword.text = "";
    }
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.createRoomConfirm();
    }
  }

  createRoomConfirm(): void {
    if (PlayerManager.Instance.Self.Money < ServerConfigManager.instance.weddingMoney[this._roomCreateTimeGroup.selectIndex]) {
      LeavePageManager.showFillFrame();
      return;
    }
    if (!this.checkRoom()) {
      return;
    }
    var _loc1_: ChurchRoomInfo = new ChurchRoomInfo();
    _loc1_.roomName = this._txtCreateRoomName.text;
    _loc1_.password = this._txtCreateRoomPassword.text;
    _loc1_.valideTimes = uint(this._roomCreateTimeGroup.selectIndex + 2);
    _loc1_.canInvite = this._chkCreateRoomIsGuest.selected;
    _loc1_.discription = FilterWordManager.filterWrod(this._txtRoomCreateIntro.text);
    this._controller.createRoom(_loc1_);
    this.dispose();
  }

  checkRoom(): boolean {
    if (FilterWordManager.IsNullorEmpty(this._txtCreateRoomName.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.name"));
      return false;
    }
    if (FilterWordManager.isGotForbiddenWords(this._txtCreateRoomName.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.string"));
      return false;
    }
    if (this._chkCreateRoomPassword.selected && FilterWordManager.IsNullorEmpty(this._txtCreateRoomPassword.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.set"));
      return false;
    }
    return true;
  }

  onIntroChange(param1: Event): void {
    this._roomCreateIntroMaxChLabel.text = LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.spare") + String(this._txtRoomCreateIntro.maxChars - this._txtRoomCreateIntro.text.length) + LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.word");
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomCreateView, "church.view.weddingRoomList.frame.WeddingRoomCreateView", {
  fields(this: WeddingRoomCreateView) {
    this._controller ??= null;
    this._model ??= null;
    this._bgLeftTop ??= null;
    this._bgLeftBottom ??= null;
    this._bgRight ??= null;
    this._alertInfo ??= null;
    this._roomCreateRoomNameTitle ??= null;
    this._roomCreateIntro ??= null;
    this._roomCreateTimeTitle ??= null;
    this._roomCreateIntroMaxChBg ??= null;
    this._txtCreateRoomName ??= null;
    this._chkCreateRoomPassword ??= null;
    this._chkCreateRoomIsGuest ??= null;
    this._txtCreateRoomPassword ??= null;
    this._roomCreateTime1SelectedBtn ??= null;
    this._roomCreateTime2SelectedBtn ??= null;
    this._roomCreateTime3SelectedBtn ??= null;
    this._roomCreateTimeGroup ??= null;
    this._roomCreateIntroMaxChLabel ??= null;
    this._txtRoomCreateIntro ??= null;
    this._createRoomMoney ??= null;
    this._createRoomMoney = [2000, 2700, 3400];
  },
});
