// Gerado de `im/chatFrame/PrivateChatFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { MinimizeFrame } from "../../com/pickgliss/ui/controls/MinimizeFrame";
import { PrivateRecordFrame } from "./PrivateRecordFrame";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { VipController } from "../../vip/VipController";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { Event } from "@ddt/flash/events/Event";
import { IMController } from "../IMController";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { PlayerPortraitView } from "../../ddt/view/PlayerPortraitView";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";

export class PrivateChatFrame extends MinimizeFrame {
  declare _info: PlayerInfo;
  declare _outputBG: ScaleBitmapImage;
  declare _inputBG: ScaleBitmapImage;
  declare _output: TextArea;
  declare _input: TextArea;
  declare _send: SimpleBitmapButton;
  declare _record: SimpleBitmapButton;
  declare _recordFrame: PrivateRecordFrame;
  declare _show: boolean;
  declare _selfPortrait: PlayerPortraitView;
  declare _selfLevelT: FilterFrameText;
  declare _selfLevel: LevelIcon;
  declare _selfName: FilterFrameText;
  declare _selfVipName: GradientText;
  declare _targetProtrait: PlayerPortraitView;
  declare _targetLevelT: FilterFrameText;
  declare _targetLevel: LevelIcon;
  declare _targetName: FilterFrameText;
  declare _targetVipName: GradientText;
  declare _warningBg: Bitmap;
  declare _warning: Bitmap;
  declare _warningWord: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: SelfInfo = null;
    _loc1_ = null;
    this._selfPortrait = ComponentFactory.Instance.creatCustomObject("chatFrame.selfPortrait", ["right"]);
    this._selfLevelT = ComponentFactory.Instance.creatComponentByStylename("chatFrame.selflevel");
    this._selfLevel = ComponentFactory.Instance.creatCustomObject("chatFrame.selfLevelIcon");
    this._targetProtrait = ComponentFactory.Instance.creatCustomObject("chatFrame.targetPortrait", ["right"]);
    this._targetLevelT = ComponentFactory.Instance.creatComponentByStylename("chatFrame.targetlevel");
    this._targetLevel = ComponentFactory.Instance.creatCustomObject("chatFrame.targetLevelIcon");
    this._outputBG = ComponentFactory.Instance.creatComponentByStylename("chatFrame.outputBG");
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("chatFrame.inputBG");
    this._output = ComponentFactory.Instance.creatComponentByStylename("chatFrame.output");
    this._input = ComponentFactory.Instance.creatComponentByStylename("chatFrame.input");
    this._send = ComponentFactory.Instance.creatComponentByStylename("chatFrame.send");
    this._record = ComponentFactory.Instance.creatComponentByStylename("chatFrame.record");
    this._warningBg = ComponentFactory.Instance.creatBitmap("asset.chatFrame.worningbg");
    this._warning = ComponentFactory.Instance.creatBitmap("asset.chatFrame.worning");
    this._warningWord = ComponentFactory.Instance.creatComponentByStylename("chatFrame.warningword");
    this.addToContent(this._selfPortrait);
    this.addToContent(this._selfLevelT);
    this.addToContent(this._selfLevel);
    this.addToContent(this._targetProtrait);
    this.addToContent(this._targetLevelT);
    this.addToContent(this._targetLevel);
    this.addToContent(this._outputBG);
    this.addToContent(this._inputBG);
    this.addToContent(this._output);
    this.addToContent(this._input);
    this.addToContent(this._send);
    this.addToContent(this._record);
    this.addToContent(this._warningBg);
    this.addToContent(this._warningWord);
    this.addToContent(this._warning);
    this._input.textField.maxChars = 150;
    this._send.tipStyle = "ddt.view.tips.OneLineTip";
    this._send.tipDirctions = "0";
    this._send.tipGapV = 5;
    this._send.tipData = LanguageMgr.GetTranslation("IM.privateChatFrame.send.tipdata");
    _loc1_ = PlayerManager.Instance.Self;
    this._selfPortrait.info = _loc1_;
    this._selfLevelT.text = LanguageMgr.GetTranslation("IM.ChatFrame.level");
    this._selfLevel.setSize(LevelIcon.SIZE_SMALL);
    this._selfLevel.setInfo(_loc1_.Grade, _loc1_.Repute, _loc1_.WinCount, _loc1_.TotalCount, _loc1_.FightPower, _loc1_.Offer, false, true);
    this._selfLevel.mouseChildren = false;
    this._selfLevel.mouseEnabled = false;
    if (_loc1_.IsVIP) {
      this._selfVipName = VipController.instance.getVipNameTxt(84, _loc1_.typeVIP);
      this._selfVipName.textSize = 14;
      this._selfVipName.x = 16;
      this._selfVipName.y = 303;
      this._selfVipName.text = _loc1_.NickName;
      this.addToContent(this._selfVipName);
    }
    else {
      this._selfName = ComponentFactory.Instance.creatComponentByStylename("chatFrame.selfName");
      this._selfName.text = _loc1_.NickName;
      this.addToContent(this._selfName);
    }
    this._targetLevelT.text = LanguageMgr.GetTranslation("IM.ChatFrame.level");
    this._targetLevel.setSize(LevelIcon.SIZE_SMALL);
    this._targetLevel.mouseChildren = false;
    this._targetLevel.mouseEnabled = false;
    this._warningWord.text = LanguageMgr.GetTranslation("IM.ChatFrame.warning");
  }

  set playerInfo(param1: PlayerInfo) {
    if (this._info != param1) {
      this._input.text = "";
      this._output.htmlText = "";
      this.closeRecordFrame();
    }
    this._info = param1;
    this._targetProtrait.info = this._info;
    this._targetLevel.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, false, true);
    if (this._info.IsVIP) {
      if (this._targetVipName == null) {
        this._targetVipName = VipController.instance.getVipNameTxt(84, this._info.typeVIP);
        this._targetVipName.textSize = 14;
        this._targetVipName.x = 16;
        this._targetVipName.y = 136;
        this.addToContent(this._targetVipName);
      }
      if (this._targetName) {
        this._targetName.visible = false;
      }
      this._targetVipName.visible = true;
      this._targetVipName.text = this._info.NickName;
    }
    else {
      if (this._targetName == null) {
        this._targetName = ComponentFactory.Instance.creatComponentByStylename("chatFrame.targetName");
        this.addToContent(this._targetName);
      }
      if (this._targetVipName) {
        this._targetVipName.visible = false;
      }
      this._targetName.visible = true;
      this._targetName.text = this._info.NickName;
    }
  }

  clearOutput(): void {
    this._output.htmlText = "";
  }

  addMessage(param1: string): void {
    this._output.htmlText += param1 + "<br/>";
    this._output.textField.setSelection(this._output.text.length - 1, this._output.text.length - 1);
    this._output.upScrollArea();
  }

  addAllMessage(param1: string[]): void {
    this._output.htmlText = "";
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      this._output.htmlText += param1[_loc2_] + "<br/>";
      _loc2_++;
    }
    this._output.textField.setSelection(this._output.text.length - 1, this._output.text.length - 1);
    this._output.upScrollArea();
  }

  get playerInfo(): PlayerInfo {
    return this._info;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._send.addEventListener(MouseEvent.CLICK, $m(this, "__sendHandler"));
    this._record.addEventListener(MouseEvent.CLICK, $m(this, "__recordHandler"));
    this._input.addEventListener(KeyboardEvent.KEY_UP, $m(this, "__keyUpHandler"));
    this._input.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._input.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusInHandler"));
    this._input.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOutHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._send.removeEventListener(MouseEvent.CLICK, $m(this, "__sendHandler"));
    this._record.removeEventListener(MouseEvent.CLICK, $m(this, "__recordHandler"));
    this._input.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "__keyUpHandler"));
    this._input.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._input.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusInHandler"));
    this._input.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOutHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  __addToStageHandler(param1: Event): void {
    this._input.textField.setFocus();
  }

  __focusOutHandler(param1: FocusEvent): void {
    IMController.Instance.privateChatFocus = false;
  }

  __focusInHandler(param1: FocusEvent): void {
    IMController.Instance.privateChatFocus = true;
  }

  __keyUpHandler(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.__sendHandler(null);
    }
  }

  __recordHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._recordFrame == null) {
      this._recordFrame = ComponentFactory.Instance.creatComponentByStylename("privateRecordFrame");
      this._recordFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__recordResponseHandler"));
      this._recordFrame.addEventListener(PrivateRecordFrame.CLOSE, $m(this, "__recordCloseHandler"));
      PositionUtils.setPos(this._recordFrame, "recordFrame.pos");
    }
    if (!this._show) {
      this.addToContent(this._recordFrame);
      this._recordFrame.playerId = int(this._info.ID);
      this._show = true;
    }
    else {
      this.closeRecordFrame();
    }
  }

  closeRecordFrame(): void {
    if (this._recordFrame && this._recordFrame.parent) {
      this._recordFrame.parent.removeChild(this._recordFrame);
    }
    this._show = false;
  }

  __recordCloseHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this._recordFrame.parent.removeChild(this._recordFrame);
    this._show = false;
  }

  __recordResponseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK) {
      SoundManager.instance.play("008");
      this._recordFrame.parent.removeChild(this._recordFrame);
      this._show = false;
    }
  }

  __sendHandler(param1: MouseEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.play("008");
    if (this._info.Grade < 5) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.other.noEnough.five"));
      return;
    }
    if (StringHelper.trim(this._input.text) != "") {
      _loc2_ = this._input.text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      _loc2_ = FilterWordManager.filterWrod(_loc2_);
      SocketManager.Instance.out.sendOneOnOneTalk(this._info.ID, _loc2_);
      this._input.text = "";
    }
    else {
      this._input.text = "";
    }
    this.__addToStageHandler(null);
  }

  checkHtmlTag(param1: string): boolean {
    if (param1.indexOf("<") != -1 || FilterWordManager.isGotForbiddenWords(param1)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.privateChatFrame.failWord"));
      return false;
    }
    return true;
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        IMController.Instance.disposePrivateFrame(this._info.ID);
        this._output.htmlText = "";
        break;
      case FrameEvent.MINIMIZE_CLICK:
        IMController.Instance.hidePrivateFrame(this._info.ID);
    }
  }

  dispose(): void {
    IMController.Instance.privateChatFocus = false;
    this.removeEvent();
    super.dispose();
    if (this._recordFrame) {
      this._recordFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__recordResponseHandler"));
      this._recordFrame.removeEventListener(PrivateRecordFrame.CLOSE, $m(this, "__recordCloseHandler"));
      this._recordFrame.dispose();
      this._recordFrame = null;
    }
    this._info = null;
    if (this._outputBG) {
      ObjectUtils.disposeObject(this._outputBG);
    }
    this._outputBG = null;
    if (this._inputBG) {
      ObjectUtils.disposeObject(this._inputBG);
    }
    this._inputBG = null;
    if (this._output) {
      ObjectUtils.disposeObject(this._output);
    }
    this._output = null;
    if (this._input) {
      ObjectUtils.disposeObject(this._input);
    }
    this._input = null;
    if (this._send) {
      ObjectUtils.disposeObject(this._send);
    }
    this._send = null;
    if (this._record) {
      ObjectUtils.disposeObject(this._record);
    }
    this._record = null;
    if (this._selfPortrait) {
      ObjectUtils.disposeObject(this._selfPortrait);
    }
    this._selfPortrait = null;
    if (this._selfLevelT) {
      ObjectUtils.disposeObject(this._selfLevelT);
    }
    this._selfLevelT = null;
    if (this._selfLevel) {
      ObjectUtils.disposeObject(this._selfLevel);
    }
    this._selfLevel = null;
    if (this._selfName) {
      ObjectUtils.disposeObject(this._selfName);
    }
    this._selfName = null;
    if (this._selfVipName) {
      ObjectUtils.disposeObject(this._selfVipName);
    }
    this._selfVipName = null;
    if (this._targetProtrait) {
      ObjectUtils.disposeObject(this._targetProtrait);
    }
    this._targetProtrait = null;
    if (this._targetLevelT) {
      ObjectUtils.disposeObject(this._targetLevelT);
    }
    this._targetLevelT = null;
    if (this._targetLevel) {
      ObjectUtils.disposeObject(this._targetLevel);
    }
    this._targetLevel = null;
    if (this._targetName) {
      ObjectUtils.disposeObject(this._targetName);
    }
    this._targetName = null;
    if (this._targetVipName) {
      ObjectUtils.disposeObject(this._targetVipName);
    }
    this._targetVipName = null;
    if (this._warningBg) {
      ObjectUtils.disposeObject(this._warningBg);
    }
    this._warningBg = null;
    if (this._warning) {
      ObjectUtils.disposeObject(this._warning);
    }
    this._warning = null;
    if (this._warningWord) {
      ObjectUtils.disposeObject(this._warningWord);
    }
    this._warningWord = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PrivateChatFrame, "im.chatFrame.PrivateChatFrame", {
  fields(this: PrivateChatFrame) {
    this._info ??= null;
    this._outputBG ??= null;
    this._inputBG ??= null;
    this._output ??= null;
    this._input ??= null;
    this._send ??= null;
    this._record ??= null;
    this._recordFrame ??= null;
    this._show = false;
    this._selfPortrait ??= null;
    this._selfLevelT ??= null;
    this._selfLevel ??= null;
    this._selfName ??= null;
    this._selfVipName ??= null;
    this._targetProtrait ??= null;
    this._targetLevelT ??= null;
    this._targetLevel ??= null;
    this._targetName ??= null;
    this._targetVipName ??= null;
    this._warningBg ??= null;
    this._warning ??= null;
    this._warningWord ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:readwrite",
});
