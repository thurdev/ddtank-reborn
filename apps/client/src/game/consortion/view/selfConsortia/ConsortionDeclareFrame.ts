// Gerado de `consortion/view/selfConsortia/ConsortionDeclareFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { TextArea } from "../../../com/pickgliss/ui/text/TextArea";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class ConsortionDeclareFrame extends Frame {
  declare _input: TextArea;
  declare _ok: TextButton;
  declare _cancel: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaDeclarationFrame.titleText");
    this._input = ComponentFactory.Instance.creatComponentByStylename("consortion.declareFrame.input");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.declareFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.declareFrame.cancel");
    this.addToContent(this._input);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._ok.enable = false;
    this._input.text = PlayerManager.Instance.Self.consortiaInfo.Description;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.addEventListener(Event.CHANGE, $m(this, "__inputChangeHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.removeEventListener(Event.CHANGE, $m(this, "__inputChangeHandler"));
  }

  __addToStageHandler(param1: Event): void {
    this._input.textField.setFocus();
    this._input.textField.setSelection(this._input.text.length, this._input.text.length);
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
    if (param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendDeclar();
    }
  }

  __okHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendDeclar();
  }

  sendDeclar(): void {
    var _loc1_: ByteArray = new ByteArray();
    _loc1_.writeUTF(StringHelper.trim(this._input.text));
    if (_loc1_.length > 300) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaDeclarationFrame.long"));
      return;
    }
    if (FilterWordManager.isGotForbiddenWords(this._input.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaAfficheFrame"));
      return;
    }
    var _loc2_: string = FilterWordManager.filterWrod(this._input.text);
    _loc2_.replace("\r", "");
    _loc2_.replace("\n", "");
    _loc2_ = StringHelper.trim(_loc2_);
    SocketManager.Instance.out.sendConsortiaUpdateDescription(_loc2_);
    this.dispose();
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __inputChangeHandler(param1: Event): void {
    StringHelper.checkTextFieldLength(this._input.textField, 300);
    if (this._input.text != PlayerManager.Instance.Self.consortiaInfo.Description) {
      this._ok.enable = true;
    }
    else {
      this._ok.enable = false;
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._input = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionDeclareFrame, "consortion.view.selfConsortia.ConsortionDeclareFrame", {
  fields(this: ConsortionDeclareFrame) {
    this._input ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
