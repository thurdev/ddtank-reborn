// Gerado de `roomList/pvpRoomList/RoomListCreateRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $statics, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../../trainer/data/Step";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ArrowType } from "../../trainer/data/ArrowType";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class RoomListCreateRoomView extends BaseAlerFrame {
  declare _athleticsBg: Bitmap;
  declare _athleticsBtn: SimpleBitmapButton;
  declare _bg: Bitmap;
  declare _checkBox: SelectedCheckButton;
  declare _createRoomBitmap: Bitmap;
  declare _explainTxt: FilterFrameText;
  declare _exploreBtn: SimpleBitmapButton;
  declare _passBtn: SimpleBitmapButton;
  declare _passTxt: TextInput;
  declare _roomModelBitmap: Bitmap;
  declare _textBG: ScaleFrameImage;
  declare _textbg: Bitmap;
  declare _alertInfo: AlertInfo;

  declare static PREWORD: any[];

  constructor() {
    super();
    this.initContainer();
    this.initEvent();
  }

  initContainer(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.titleText");
    this.info = this._alertInfo;
    this._roomModelBitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.roomModelText");
    this.addToContent(this._roomModelBitmap);
    this._createRoomBitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.CreateRoomText");
    this.addToContent(this._createRoomBitmap);
    this._textBG = ComponentFactory.Instance.creat("roomList.pvpRoomList.textBg");
    this._textBG.setFrame(2);
    this.addToContent(this._textBG);
    this._explainTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.ExplainText");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215);
    _loc1_.graphics.drawRect(this._explainTxt.x, this._explainTxt.y, this._explainTxt.width, this._explainTxt.height);
    _loc1_.graphics.endFill();
    this.addToContent(_loc1_);
    this._explainTxt.text = RoomListCreateRoomView.PREWORD[int(Math.random() * RoomListCreateRoomView.PREWORD.length)];
    this.addToContent(this._explainTxt);
    this._passTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.passText");
    this._passTxt.text = "";
    this._passTxt.textField.restrict = "0-9 A-Z a-z";
    this._passTxt.visible = false;
    this.addToContent(this._passTxt);
    this._exploreBtn = ComponentFactory.Instance.creat("roomList.pvpRoomList.exploreBtn");
    this.addToContent(this._exploreBtn);
    this._athleticsBg = ComponentFactory.Instance.creatBitmap("asset.roomList.athletics");
    this.addToContent(this._athleticsBg);
    this._athleticsBtn = ComponentFactory.Instance.creat("roomList.pvpRoomList.LightAthleticsBtn");
    this._athleticsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    this.addToContent(this._athleticsBtn);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomList.bg_01");
    this.addToContent(this._bg);
    this._textbg = ComponentFactory.Instance.creatBitmap("asset.roomList.explainText_2");
    this.addToContent(this._textbg);
    this._checkBox = ComponentFactory.Instance.creat("roomList.pvpRoomList.simpleSelectBtn");
    this.addToContent(this._checkBox);
    this._passBtn = ComponentFactory.Instance.creat("roomList.pvpRoomList.passBtn");
    this.addToContent(this._passBtn);
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CREATE_ROOM_SURE_TIP)) {
      NewHandContainer.Instance.showArrow(ArrowType.WAIT_GAME, -45, "trainer.creatRoomSureArrowPos", "asset.trainer.clickTipAsset", "trainer.creatRoomSureTipPos");
    }
  }

  initEvent(): void {
    this._checkBox.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._passBtn.addEventListener(MouseEvent.CLICK, $m(this, "__passBtnClick"));
    this._passTxt.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__passKeyDown"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
  }

  __btnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __frameEvent(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.submit();
    }
  }

  __passBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._checkBox.selected = !this._checkBox.selected;
    this.upadtePassTextBg();
  }

  __checkBoxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.upadtePassTextBg();
  }

  __passKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.submit();
    }
  }

  upadtePassTextBg(): void {
    if (this._checkBox.selected) {
      this._textBG.setFrame(1);
      this._passTxt.visible = true;
      this._passTxt.setFocus();
    }
    else {
      this._textBG.setFrame(2);
      this._passTxt.visible = false;
    }
  }

  submit(): void {
    if (FilterWordManager.IsNullorEmpty(this._explainTxt.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.name"));
      SoundManager.instance.play("008");
    }
    else if (FilterWordManager.isGotForbiddenWords(this._explainTxt.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.string"));
      SoundManager.instance.play("008");
    }
    else if (this._checkBox.selected && FilterWordManager.IsNullorEmpty(this._passTxt.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreateRoomView.set"));
      SoundManager.instance.play("008");
    }
    else {
      GameInSocketOut.sendCreateRoom(this._explainTxt.text, 0, 3, !!this._checkBox.selected ? this._passTxt.text : "");
      SocketManager.Instance.out.syncWeakStep(Step.CREATE_ROOM_TIP);
      SocketManager.Instance.out.syncWeakStep(Step.CREATE_ROOM_SURE_TIP);
      this.hide();
    }
  }

  hide(): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.WAIT_GAME);
    if (this._checkBox) {
      this._checkBox.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    }
    if (this._passBtn) {
      this._passBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__passBtnClick"));
    }
    if (this._passTxt) {
      this._passTxt.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__passKeyDown"));
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ObjectUtils.disposeObject(this._athleticsBg);
    ObjectUtils.disposeObject(this._bg);
    ObjectUtils.disposeObject(this._createRoomBitmap);
    ObjectUtils.disposeObject(this._roomModelBitmap);
    ObjectUtils.disposeObject(this._textbg);
    ObjectUtils.disposeObject(this._athleticsBtn);
    ObjectUtils.disposeObject(this._checkBox);
    ObjectUtils.disposeObject(this._explainTxt);
    ObjectUtils.disposeObject(this._exploreBtn);
    ObjectUtils.disposeObject(this._passBtn);
    ObjectUtils.disposeObject(this._passTxt);
    ObjectUtils.disposeObject(this._textBG);
    this._alertInfo = null;
    this._checkBox = null;
    this._passBtn = null;
    this._passTxt = null;
    this._athleticsBg = null;
    this._bg = null;
    this._createRoomBitmap = null;
    this._roomModelBitmap = null;
    this._textbg = null;
    this._athleticsBtn = null;
    this._explainTxt = null;
    this._exploreBtn = null;
    this._textBG = null;
    super.dispose();
  }

  beforeUserGuide55(): void {
    this._checkBox.selected = true;
    this._passTxt.visible = true;
    this._passTxt.text = String(Math.random() * 1000).substr(0, 6);
    this._passTxt.enable = false;
  }

}
$class(RoomListCreateRoomView, "roomList.pvpRoomList.RoomListCreateRoomView", {
  implements: [Disposeable],
  fields(this: RoomListCreateRoomView) {
    this._athleticsBg ??= null;
    this._athleticsBtn ??= null;
    this._bg ??= null;
    this._checkBox ??= null;
    this._createRoomBitmap ??= null;
    this._explainTxt ??= null;
    this._exploreBtn ??= null;
    this._passBtn ??= null;
    this._passTxt ??= null;
    this._roomModelBitmap ??= null;
    this._textBG ??= null;
    this._textbg ??= null;
    this._alertInfo ??= null;
  },
});
$statics(RoomListCreateRoomView, ["PREWORD"], () => {
  RoomListCreateRoomView.PREWORD = [LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreatePveRoomView.tank"), LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreatePveRoomView.go"), LanguageMgr.GetTranslation("tank.roomlist.RoomListIICreatePveRoomView.fire")];
});
