// Gerado de `socialContact/microcobol/MicrocobolFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";

export class MicrocobolFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _textBg: Bitmap;
  declare _inputText: TextArea;
  declare _infoText: FilterFrameText;
  declare _maxChatNum: number;
  declare _addYNum: number;
  declare _textOldY: number;
  declare _issueBt: BaseButton;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.im.microcobol.tip"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._textBg = ComponentFactory.Instance.creatBitmap("microBlog.TextArea");
    this.addToContent(this._textBg);
    this._inputText = ComponentFactory.Instance.creatComponentByStylename("Microcobol.inputText");
    this.addToContent(this._inputText);
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("Microcobol.InfoText");
    this._textOldY = int(this._infoText.y);
    this._inputTextChange();
    this.addToContent(this._infoText);
    this._issueBt = ComponentFactory.Instance.creatComponentByStylename("MicroBlog.IssueBt");
    this.addToContent(this._issueBt);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    if (this._inputText) {
      StageReferance.stage.focus = this._inputText.textField;
    }
  }

  setList(param1: any[]): void {
  }

  _inputTextChange(param1: Event = null): void {
    var _loc2_: string = "";
    if (this._inputText.text.length > this._maxChatNum) {
      this._infoText.setFrame(2);
      _loc2_ = LanguageMgr.GetTranslation("socialContact.microcobol.infoTextII");
      _loc2_ = _loc2_.replace(/r/g, String(this._inputText.text.length - this._maxChatNum));
    }
    else {
      this._infoText.setFrame(2);
      _loc2_ = LanguageMgr.GetTranslation("socialContact.microcobol.infoTextIII");
      _loc2_ = _loc2_.replace(/r/g, String(this._maxChatNum - this._inputText.text.length));
    }
    this._infoText.htmlText = _loc2_;
    this._infoText.y = this._textOldY;
  }

  _clickIssueBt(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._inputText.text.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("socialContact.microcobol.infoTextI"));
      return;
    }
    if (this._inputText.text.length > this._maxChatNum) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("socialContact.microcobol.infoTextTooLong"));
      return;
    }
    var _loc2_: URLVariables = new URLVariables();
    _loc2_.serverId = ServerManager.Instance.AgentID;
    _loc2_.fuid = PlayerManager.Instance.Account.Account;
    _loc2_.inviteCaption = this._inputText.text;
    _loc2_.ran = Math.random();
    _loc2_.screenshot = "";
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getMicrocobolPath(), BaseLoader.REQUEST_LOADER, _loc2_);
    LoaderManager.Instance.startLoad(_loc3_);
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("socialContact.microcobol.succeed"));
    this.dispose();
    this.dispatchEvent(new Event("submit"));
  }

  removeView(): void {
    super.dispose();
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._inputText.addEventListener(Event.CHANGE, $m(this, "_inputTextChange"));
    this._issueBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickIssueBt"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "_inputTextChange"));
    this._issueBt.removeEventListener(MouseEvent.CLICK, $m(this, "_clickIssueBt"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("close"));
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("submit"));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
    super.dispose();
    this._alertInfo = null;
    this._textBg = null;
    this._inputText = null;
    this._infoText = null;
    this._issueBt = null;
  }

}
$class(MicrocobolFrame, "socialContact.microcobol.MicrocobolFrame", {
  fields(this: MicrocobolFrame) {
    this._alertInfo ??= null;
    this._textBg ??= null;
    this._inputText ??= null;
    this._infoText ??= null;
    this._maxChatNum = 140;
    this._addYNum = 6;
    this._textOldY ??= 0;
    this._issueBt ??= null;
  },
});
