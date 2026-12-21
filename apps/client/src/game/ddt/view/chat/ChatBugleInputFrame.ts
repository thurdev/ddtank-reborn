// Gerado de `ddt/view/chat/ChatBugleInputFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { setTimeout } from "@ddt/flash/utils/functions";
import { SoundManager } from "../../manager/SoundManager";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { FilterWordManager } from "../../utils/FilterWordManager";
import { SocketManager } from "../../manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ChatBugleInputFrame extends BaseAlerFrame {
  declare _bg: Scale9CornerImage;
  declare _textBg: Scale9CornerImage;
  declare _textTitle: Bitmap;
  declare _remainTxt: FilterFrameText;
  declare _inputTxt: FilterFrameText;
  declare _remainStr: string;
  declare templateID: number;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("chat.BugleInputFrameBg");
    this._textBg = ComponentFactory.Instance.creatComponentByStylename("chat.BugleInputFrameTextBg");
    this._textTitle = ComponentFactory.Instance.creatBitmap("asset.chat.BugleInputTitleBitmap");
    this._remainTxt = ComponentFactory.Instance.creatComponentByStylename("chat.BugleInputFrameRemainText");
    this._inputTxt = ComponentFactory.Instance.creatComponentByStylename("chat.BugleInputFrameInputText");
    this.titleText = LanguageMgr.GetTranslation("chat.BugleInputFrameTitleString");
    this._remainStr = LanguageMgr.GetTranslation("chat.BugleInputFrameRemainString");
    this._remainTxt.text = this._remainStr + this._inputTxt.maxChars.toString();
    this.addToContent(this._bg);
    this.addToContent(this._textBg);
    this.addToContent(this._textTitle);
    this.addToContent(this._remainTxt);
    this.addToContent(this._inputTxt);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
  }

  initEvents(): void {
    this._submitButton.addEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
    this._inputTxt.addEventListener(Event.CHANGE, $m(this, "__upDateRemainTxt"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __setFocus(param1: Event): void {
    setTimeout($m(this._inputTxt, "setFocus"), 100);
    this.initEvents();
  }

  __onResponse(param1: FrameEvent): void {
    var _loc2_: string = null;
    var _loc3_: RegExp = null;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        if (StringHelper.trim(this._inputTxt.text).length <= 0) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("chat.BugleInputNull"));
          return;
        }
        _loc2_ = FilterWordManager.filterWrod(this._inputTxt.text);
        _loc3_ = /\r/gm;
        _loc2_ = _loc2_.replace(_loc3_, "");
        SocketManager.Instance.out.sendBBugle(_loc2_, this.templateID);
        this._inputTxt.text = "";
        this._remainTxt.text = this._remainStr + this._inputTxt.maxChars.toString();
        if (this.parent) {
          this.parent.removeChild(this);
        }
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._inputTxt.text = "";
        this._remainTxt.text = this._remainStr + this._inputTxt.maxChars.toString();
        if (this.parent) {
          this.parent.removeChild(this);
        }
    }
  }

  __upDateRemainTxt(param1: Event): void {
    this._remainTxt.text = this._remainStr + String(this._inputTxt.maxChars - this._inputTxt.text.length);
  }

  dispose(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
    this._inputTxt.removeEventListener(Event.CHANGE, $m(this, "__upDateRemainTxt"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._textBg) {
      ObjectUtils.disposeObject(this._textBg);
    }
    this._textBg = null;
    if (this._textTitle) {
      ObjectUtils.disposeObject(this._textTitle);
    }
    this._textTitle = null;
    if (this._remainTxt) {
      ObjectUtils.disposeObject(this._remainTxt);
    }
    this._remainTxt = null;
    if (this._inputTxt) {
      ObjectUtils.disposeObject(this._inputTxt);
    }
    this._inputTxt = null;
    super.dispose();
  }

}
$class(ChatBugleInputFrame, "ddt.view.chat.ChatBugleInputFrame", {
  fields(this: ChatBugleInputFrame) {
    this._bg ??= null;
    this._textBg ??= null;
    this._textTitle ??= null;
    this._remainTxt ??= null;
    this._inputTxt ??= null;
    this._remainStr ??= null;
    this.templateID ??= 0;
  },
  describe: "v:templateID:int",
});
