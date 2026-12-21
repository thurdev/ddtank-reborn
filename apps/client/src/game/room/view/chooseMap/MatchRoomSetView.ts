// Gerado de `room/view/chooseMap/MatchRoomSetView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { RoomManager } from "../../RoomManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { RoomInfo } from "../../model/RoomInfo";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class MatchRoomSetView extends Sprite {
  declare _frame: BaseAlerFrame;
  declare _bg: Scale9CornerImage;
  declare _roomMode: Bitmap;
  declare _roomModeBlackBg: Scale9CornerImage;
  declare _modelIcon: Bitmap;
  declare _isDisposed: boolean;
  declare _isReset: boolean;
  declare _isChanged: boolean;
  declare _explainTxt: FilterFrameText;
  declare _passTxt: TextInput;
  declare _checkBox: SelectedCheckButton;
  declare _textImage: Bitmap;
  declare _passBg: ScaleFrameImage;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc2_: Sprite = null;
    _loc2_ = null;
    this._frame = ComponentFactory.Instance.creatComponentByStylename("room.MatchRoomSetView");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.room.MatchRoomSetViewBg");
    this._roomMode = ComponentFactory.Instance.creatBitmap("asset.room.roomTypeAsset");
    this._roomModeBlackBg = ComponentFactory.Instance.creatComponentByStylename("asset.room.challengeChooseMapViewBgTopLeft");
    this._roomModeBlackBg.x = 9;
    this._roomModeBlackBg.y = 51;
    this._modelIcon = ComponentFactory.Instance.creatBitmap("asset.roomList.mode_0");
    this._modelIcon.x = 103;
    this._modelIcon.y = 8;
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("tank.room.RoomIIMapSetPanel.room");
    _loc1_.moveEnable = false;
    _loc1_.showCancel = false;
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    this._isDisposed = false;
    this._frame.info = _loc1_;
    PositionUtils.setPos(this._roomMode, "room.ChallengeChooseMapRoomModeTitlePos");
    this._roomMode.x = 3;
    this._roomMode.y = 10;
    this._passTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.passText");
    this._passTxt.x = 88;
    this._passTxt.y = 100;
    this._passTxt.text = "";
    this._passTxt.textField.restrict = "0-9 A-Z a-z";
    this._passTxt.visible = false;
    this._explainTxt = ComponentFactory.Instance.creat("roomList.pvpRoomList.ExplainText");
    this._explainTxt.x = 116;
    this._explainTxt.y = 70;
    _loc2_ = new Sprite();
    _loc2_.graphics.beginFill(16777215);
    _loc2_.graphics.drawRect(this._explainTxt.x, this._explainTxt.y, this._explainTxt.width, this._explainTxt.height);
    _loc2_.graphics.endFill();
    this._checkBox = ComponentFactory.Instance.creat("roomList.pvpRoomList.simpleSelectBtn");
    this._checkBox.x = 264;
    this._checkBox.y = 103;
    this._textImage = ComponentFactory.Instance.creatBitmap("asset.roomList.txtImage");
    this._textImage.x = 17;
    this._textImage.y = 68;
    this._passBg = ComponentFactory.Instance.creat("roomList.pvpRoomList.textBg");
    this._passBg.x = 88;
    this._passBg.y = 102;
    this._frame.addToContent(this._bg);
    this._frame.addToContent(this._roomMode);
    this._frame.addToContent(this._roomModeBlackBg);
    this._frame.addToContent(this._modelIcon);
    this._frame.addToContent(this._textImage);
    this._frame.addToContent(this._passBg);
    this._frame.addToContent(this._passTxt);
    this._frame.addToContent(this._checkBox);
    this._frame.addToContent(_loc2_);
    this._frame.addToContent(this._explainTxt);
    this.addChild(this._frame);
    this._checkBox.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this.updateRoomInfo();
  }

  updateRoomInfo(): void {
    this._explainTxt.text = RoomManager.Instance.current.Name;
    if (RoomManager.Instance.current.roomPass) {
      this._checkBox.selected = true;
      this._passBg.setFrame(1);
      this._passTxt.visible = true;
      this._passTxt.text = RoomManager.Instance.current.roomPass;
    }
    else {
      this._checkBox.selected = false;
      this._passBg.setFrame(2);
      this._passTxt.visible = false;
    }
  }

  __checkBoxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.upadtePassTextBg();
  }

  upadtePassTextBg(): void {
    if (this._checkBox.selected) {
      this._passBg.setFrame(1);
      this._passTxt.visible = true;
      this._passTxt.setFocus();
    }
    else {
      this._passBg.setFrame(2);
      this._passTxt.text = "";
      this._passTxt.visible = false;
    }
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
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
          GameInSocketOut.sendGameRoomSetUp(0, RoomInfo.MATCH_ROOM, false, this._passTxt.text, this._explainTxt.text, 3, 0, 0, RoomManager.Instance.current.isCrossZone, 0);
          RoomManager.Instance.current.roomName = this._explainTxt.text;
          RoomManager.Instance.current.roomPass = this._passTxt.text;
          this.hide();
        }
        break;
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
    }
  }

  showMatchRoomSetView(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    StageReferance.stage.focus = this._frame;
  }

  hide(): void {
    this._isChanged = false;
    this.parent.removeChild(this);
  }

  dispose(): void {
    if (!this._isDisposed) {
      this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
      this.removeChild(this._frame);
      if (this.parent) {
        this.parent.removeChild(this);
      }
      this._frame.dispose();
      this._frame = null;
      this._bg.dispose();
      this._bg = null;
      this._roomMode = null;
      this._roomModeBlackBg.dispose();
      this._roomModeBlackBg = null;
      this._explainTxt.dispose();
      this._explainTxt = null;
      this._passTxt.dispose();
      this._passTxt = null;
      this._checkBox.dispose();
      this._checkBox = null;
      this._textImage = null;
      this._passBg.dispose();
      this._passBg = null;
      this._passBg = null;
      this._modelIcon.bitmapData.dispose();
      this._modelIcon = null;
      this._isDisposed = true;
    }
  }

}
$class(MatchRoomSetView, "room.view.chooseMap.MatchRoomSetView", {
  implements: [Disposeable],
  fields(this: MatchRoomSetView) {
    this._frame ??= null;
    this._bg ??= null;
    this._roomMode ??= null;
    this._roomModeBlackBg ??= null;
    this._modelIcon ??= null;
    this._isDisposed ??= false;
    this._isReset ??= false;
    this._isChanged = false;
    this._explainTxt ??= null;
    this._passTxt ??= null;
    this._checkBox ??= null;
    this._textImage ??= null;
    this._passBg ??= null;
  },
});
