// Gerado de `consortion/view/selfConsortia/ConsortionMailFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { TextArea } from "../../../com/pickgliss/ui/text/TextArea";

export class ConsortionMailFrame extends Frame {
  declare _bg: MovieClip;
  declare _topWord: Bitmap;
  declare _explain: Bitmap;
  declare _send: TextButton;
  declare _close: TextButton;
  declare _recevier: FilterFrameText;
  declare _topic: TextInput;
  declare _content: TextArea;

  static readonly MAIL_PAY: number = 1000;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.consortion.mailFrame.title");
    this._bg = $as(ClassUtils.CreatInstance("asset.consortion.mail.bg"), MovieClip);
    this._topWord = ComponentFactory.Instance.creatBitmap("asset.consortion.mail.topword");
    this._explain = ComponentFactory.Instance.creatBitmap("asset.consortion.mail.explain");
    this._send = ComponentFactory.Instance.creatComponentByStylename("consortion.mailFrame.send");
    this._close = ComponentFactory.Instance.creatComponentByStylename("consortion.mailFrame.close");
    this._recevier = ComponentFactory.Instance.creatComponentByStylename("consortion.mailFrame.recevier");
    this._topic = ComponentFactory.Instance.creatComponentByStylename("consortion.mailFrame.title");
    this._content = ComponentFactory.Instance.creatComponentByStylename("consortion.mailFrame.content");
    this._content.textField.maxChars = 200;
    this.addToContent(this._bg);
    this.addToContent(this._topWord);
    this.addToContent(this._explain);
    this.addToContent(this._send);
    this.addToContent(this._close);
    this.addToContent(this._recevier);
    this.addToContent(this._topic);
    this.addToContent(this._content);
    PositionUtils.setPos(this._bg, "consortion.mailFrame.bgPos");
    this._send.text = LanguageMgr.GetTranslation("send");
    this._close.text = LanguageMgr.GetTranslation("cancel");
    this._recevier.text = LanguageMgr.GetTranslation("ddt.consortion.mailFrame.all");
    this._topic.textField.maxChars = 16;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._content.textField.addEventListener(TextEvent.TEXT_INPUT, $m(this, "_contentInputHandler"));
    this._send.addEventListener(MouseEvent.CLICK, $m(this, "__sendHandler"));
    this._close.addEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONSORTION_MAIL, $m(this, "__consortionMailResponse"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._content.textField.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "_contentInputHandler"));
    this._send.removeEventListener(MouseEvent.CLICK, $m(this, "__sendHandler"));
    this._close.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CONSORTION_MAIL, $m(this, "__consortionMailResponse"));
  }

  __consortionMailResponse(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.mailFrame.success"));
      ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "selfConsortionComplete"), 1, 6, PlayerManager.Instance.Self.consortiaInfo.ConsortiaName, -1, -1, -1, PlayerManager.Instance.Self.consortiaInfo.ConsortiaID);
      this.dispose();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.mailFrame.fail"));
      this._send.enable = true;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  _contentInputHandler(param1: TextEvent): void {
    if (this._content.text.length > 300) {
      param1.preventDefault();
    }
  }

  __sendHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.consortiaInfo.Riches < ConsortionMailFrame.MAIL_PAY) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.mailFrame.noEnagth"));
      return;
    }
    if (FilterWordManager.IsNullorEmpty(this._topic.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.topic"));
      return;
    }
    if (this._content.text.length > 300) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.WritingView.contentLength"));
      return;
    }
    var _loc2_: string = FilterWordManager.filterWrod(this._topic.text);
    var _loc3_: string = FilterWordManager.filterWrod(this._content.text);
    SocketManager.Instance.out.sendConsortionMail(_loc2_, _loc3_);
    this._send.enable = false;
  }

  __closeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._topWord = null;
    this._explain = null;
    this._send = null;
    this._close = null;
    this._recevier = null;
    this._topic = null;
    this._content = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionMailFrame, "consortion.view.selfConsortia.ConsortionMailFrame", {
  fields(this: ConsortionMailFrame) {
    this._bg ??= null;
    this._topWord ??= null;
    this._explain ??= null;
    this._send ??= null;
    this._close ??= null;
    this._recevier ??= null;
    this._topic ??= null;
    this._content ??= null;
  },
});
