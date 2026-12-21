// Gerado de `church/view/weddingRoom/frame/WeddingRoomConfigView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Sprite } from "@ddt/flash/display/Sprite";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { ChurchManager } from "../../../../ddt/manager/ChurchManager";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { FilterWordManager } from "../../../../ddt/utils/FilterWordManager";
import { StringUtils } from "../../../../com/pickgliss/utils/StringUtils";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ChurchRoomController } from "../../../controller/ChurchRoomController";
import type { ChurchRoomModel } from "../../../model/ChurchRoomModel";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedIconButton } from "../../../../com/pickgliss/ui/controls/SelectedIconButton";
import type { TextInput } from "../../../../com/pickgliss/ui/controls/TextInput";
import type { TextArea } from "../../../../com/pickgliss/ui/text/TextArea";
import type { Point } from "@ddt/flash/geom/Point";

export class WeddingRoomConfigView extends BaseAlerFrame {
  declare _controller: ChurchRoomController;
  declare _model: ChurchRoomModel;
  declare _alertInfo: AlertInfo;
  declare _configRoomFrameTopBg: Scale9CornerImage;
  declare _configRoomFrameBottomBg: Scale9CornerImage;
  declare _roomNameTitle: Bitmap;
  declare _roomIntroTitle: Bitmap;
  declare _txtConfigRoomName: FilterFrameText;
  declare _chkConfigRoomPassword: SelectedIconButton;
  declare _txtConfigRoomPassword: TextInput;
  declare _txtConfigRoomIntro: TextArea;
  declare _configIntroMaxChBg: Bitmap;
  declare _roomConfigIntroMaxChLabel: FilterFrameText;

  constructor() {
    super();
    this.initialize();
  }

  get controller(): ChurchRoomController {
    return this._controller;
  }

  set controller(param1: ChurchRoomController) {
    this._controller = param1;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    var _loc4_: Point = null;
    _loc2_ = null;
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("church.churchScene.frame.ModifyRoomInfoFrame.titleText");
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._configRoomFrameTopBg = ComponentFactory.Instance.creat("church.weddingRoom.configRoomFrameTopBg");
    this.addToContent(this._configRoomFrameTopBg);
    this._configRoomFrameBottomBg = ComponentFactory.Instance.creat("church.weddingRoom.configRoomFrameBottomBg");
    this.addToContent(this._configRoomFrameBottomBg);
    this._roomNameTitle = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateRoomNameTitleAsset");
    _loc1_ = ComponentFactory.Instance.creat("church.room.RoomNameTitlePos");
    this._roomNameTitle.x = _loc1_.x;
    this._roomNameTitle.y = _loc1_.y;
    this.addToContent(this._roomNameTitle);
    this._roomIntroTitle = ComponentFactory.Instance.creatBitmap("asset.church.roomCreateIntroAsset");
    _loc2_ = ComponentFactory.Instance.creatCustomObject("church.room.CreateIntroPos");
    this._roomIntroTitle.x = _loc2_.x;
    this._roomIntroTitle.y = _loc2_.y;
    this.addToContent(this._roomIntroTitle);
    this._txtConfigRoomName = ComponentFactory.Instance.creat("church.weddingRoom.txtConfigRoomName");
    var _loc3_: Sprite = new Sprite();
    _loc3_.graphics.beginFill(16777215);
    _loc3_.graphics.drawRect(this._txtConfigRoomName.x, this._txtConfigRoomName.y, 226, 24);
    _loc3_.graphics.endFill();
    this.addToContent(_loc3_);
    this.addToContent(this._txtConfigRoomName);
    this._chkConfigRoomPassword = ComponentFactory.Instance.creat("church.weddingRoom.chkConfigRoomPassword");
    this.addToContent(this._chkConfigRoomPassword);
    this._txtConfigRoomPassword = ComponentFactory.Instance.creat("church.weddingRoom.txtConfigRoomPassword");
    this._txtConfigRoomPassword.displayAsPassword = true;
    this._txtConfigRoomPassword.enable = false;
    this._txtConfigRoomPassword.maxChars = 6;
    this.addToContent(this._txtConfigRoomPassword);
    this._txtConfigRoomIntro = ComponentFactory.Instance.creat("church.weddingRoom.txtConfigRoomIntro");
    this._txtConfigRoomIntro.maxChars = 300;
    this.addToContent(this._txtConfigRoomIntro);
    this._configIntroMaxChBg = ComponentFactory.Instance.creat("asset.church.roomCreateIntroMaxChBgAsset");
    _loc4_ = ComponentFactory.Instance.creatCustomObject("church.room.IntroMaxChBgPos");
    this._configIntroMaxChBg.x = _loc4_.x;
    this._configIntroMaxChBg.y = _loc4_.y;
    this.addToContent(this._configIntroMaxChBg);
    this._roomConfigIntroMaxChLabel = ComponentFactory.Instance.creat("church.weddingRoom.roomConfigIntroMaxChLabelAsset");
    this.addToContent(this._roomConfigIntroMaxChLabel);
    this.getRoomInfo();
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._chkConfigRoomPassword.addEventListener(MouseEvent.CLICK, $m(this, "onRoomPasswordCheck"));
    this._txtConfigRoomIntro.addEventListener(Event.CHANGE, $m(this, "onRemarkChange"));
  }

  getRoomInfo(): void {
    this._txtConfigRoomName.text = ChurchManager.instance.currentRoom.roomName;
    this._txtConfigRoomIntro.text = ChurchManager.instance.currentRoom.discription;
    this.onRemarkChange();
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
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    if (!this.checkRoom()) {
      return;
    }
    var _loc1_: string = FilterWordManager.filterWrod(this._txtConfigRoomIntro.text);
    ChurchManager.instance.currentRoom.roomName = this._txtConfigRoomName.text;
    ChurchManager.instance.currentRoom.discription = _loc1_;
    this._controller.modifyDiscription(this._txtConfigRoomName.text, this._chkConfigRoomPassword.selected, this._txtConfigRoomPassword.text, _loc1_);
    this.dispose();
  }

  checkRoom(): boolean {
    if (StringUtils.isEmpty(this._txtConfigRoomName.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.name"));
      return false;
    }
    if (FilterWordManager.isGotForbiddenWords(this._txtConfigRoomName.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.string"));
      return false;
    }
    if (this._chkConfigRoomPassword.selected && FilterWordManager.IsNullorEmpty(this._txtConfigRoomPassword.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.set"));
      this._txtConfigRoomPassword.setFocus();
      return false;
    }
    return true;
  }

  onRoomPasswordCheck(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._txtConfigRoomPassword.enable = this._chkConfigRoomPassword.selected;
    if (this._txtConfigRoomPassword.enable) {
      this._txtConfigRoomPassword.setFocus();
    }
    else {
      this._txtConfigRoomPassword.text = "";
    }
  }

  onRemarkChange(param1: Event = null): void {
    this._roomConfigIntroMaxChLabel.text = LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.spare") + String(this._txtConfigRoomIntro.maxChars - this._txtConfigRoomIntro.text.length) + LanguageMgr.GetTranslation("church.churchScene.frame.ModifyDiscriptionFrame.word");
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  removeView(): void {
    this._alertInfo = null;
    if (this._configRoomFrameTopBg) {
      if (this._configRoomFrameTopBg.parent) {
        this._configRoomFrameTopBg.parent.removeChild(this._configRoomFrameTopBg);
      }
      this._configRoomFrameTopBg.dispose();
    }
    this._configRoomFrameTopBg = null;
    if (this._configRoomFrameBottomBg) {
      if (this._configRoomFrameBottomBg.parent) {
        this._configRoomFrameBottomBg.parent.removeChild(this._configRoomFrameBottomBg);
      }
      this._configRoomFrameBottomBg.dispose();
    }
    this._configRoomFrameBottomBg = null;
    if (this._roomNameTitle) {
      if (this._roomNameTitle.parent) {
        this._roomNameTitle.parent.removeChild(this._roomNameTitle);
      }
      this._roomNameTitle.bitmapData.dispose();
      this._roomNameTitle.bitmapData = null;
    }
    this._roomNameTitle = null;
    if (this._roomIntroTitle) {
      if (this._roomIntroTitle.parent) {
        this._roomIntroTitle.parent.removeChild(this._roomIntroTitle);
      }
      this._roomIntroTitle.bitmapData.dispose();
      this._roomIntroTitle.bitmapData = null;
    }
    this._roomIntroTitle = null;
    if (this._configIntroMaxChBg) {
      if (this._configIntroMaxChBg.parent) {
        this._configIntroMaxChBg.parent.removeChild(this._configIntroMaxChBg);
      }
      this._configIntroMaxChBg.bitmapData.dispose();
      this._configIntroMaxChBg.bitmapData = null;
    }
    this._configIntroMaxChBg = null;
    if (this._txtConfigRoomName) {
      if (this._txtConfigRoomName.parent) {
        this._txtConfigRoomName.parent.removeChild(this._txtConfigRoomName);
      }
      this._txtConfigRoomName.dispose();
    }
    this._txtConfigRoomName = null;
    if (this._chkConfigRoomPassword) {
      if (this._chkConfigRoomPassword.parent) {
        this._chkConfigRoomPassword.parent.removeChild(this._chkConfigRoomPassword);
      }
      this._chkConfigRoomPassword.dispose();
    }
    this._chkConfigRoomPassword = null;
    if (this._txtConfigRoomPassword) {
      if (this._txtConfigRoomPassword.parent) {
        this._txtConfigRoomPassword.parent.removeChild(this._txtConfigRoomPassword);
      }
      this._txtConfigRoomPassword.dispose();
    }
    this._txtConfigRoomPassword = null;
    ObjectUtils.disposeObject(this._txtConfigRoomIntro);
    this._txtConfigRoomIntro = null;
    if (this._roomConfigIntroMaxChLabel) {
      if (this._roomConfigIntroMaxChLabel.parent) {
        this._roomConfigIntroMaxChLabel.parent.removeChild(this._roomConfigIntroMaxChLabel);
      }
      this._roomConfigIntroMaxChLabel.dispose();
    }
    this._roomConfigIntroMaxChLabel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._chkConfigRoomPassword) {
      this._chkConfigRoomPassword.removeEventListener(MouseEvent.CLICK, $m(this, "onRoomPasswordCheck"));
    }
    if (this._txtConfigRoomIntro) {
      this._txtConfigRoomIntro.removeEventListener(Event.CHANGE, $m(this, "onRemarkChange"));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
    super.dispose();
  }

}
$class(WeddingRoomConfigView, "church.view.weddingRoom.frame.WeddingRoomConfigView", {
  fields(this: WeddingRoomConfigView) {
    this._controller ??= null;
    this._model ??= null;
    this._alertInfo ??= null;
    this._configRoomFrameTopBg ??= null;
    this._configRoomFrameBottomBg ??= null;
    this._roomNameTitle ??= null;
    this._roomIntroTitle ??= null;
    this._txtConfigRoomName ??= null;
    this._chkConfigRoomPassword ??= null;
    this._txtConfigRoomPassword ??= null;
    this._txtConfigRoomIntro ??= null;
    this._configIntroMaxChBg ??= null;
    this._roomConfigIntroMaxChLabel ??= null;
  },
  describe: "a:controller:church.controller::ChurchRoomController:readwrite",
});
