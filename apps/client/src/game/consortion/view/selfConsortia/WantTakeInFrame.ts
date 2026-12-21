// Gerado de `consortion/view/selfConsortia/WantTakeInFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class WantTakeInFrame extends Frame {
  declare _tip: FilterFrameText;
  declare _input: TextInput;
  declare _ok: TextButton;
  declare _cancel: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.enterEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.RecruitMemberFrame.titleText");
    this._tip = ComponentFactory.Instance.creatComponentByStylename("consortion.WantTakeInFrame.tip");
    this._input = ComponentFactory.Instance.creatComponentByStylename("consortion.WantTakeInFrame.input");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.WantTakeInFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.WantTakeInFrame.cancel");
    this.addToContent(this._input);
    this.addToContent(this._tip);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._tip.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.RecruitMemberFrame.tipTxt");
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._ok.enable = false;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.addEventListener(Event.CHANGE, $m(this, "__inputChangeHandler"));
    this._input.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.removeEventListener(Event.CHANGE, $m(this, "__inputChangeHandler"));
    this._input.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
    if (param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.__clickHandler(null);
    }
  }

  __addToStageHandler(param1: Event): void {
    this._input.setFocus();
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._input.text != "") {
      SocketManager.Instance.out.sendConsortiaInvate(StringHelper.trim(this._input.text));
      this.dispose();
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __inputChangeHandler(param1: Event): void {
    StringHelper.checkTextFieldLength(this._input.textField, 14);
    if (this._input.text != "") {
      this._ok.enable = true;
    }
    else {
      this._ok.enable = false;
    }
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.__clickHandler(null);
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._tip = null;
    this._input = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WantTakeInFrame, "consortion.view.selfConsortia.WantTakeInFrame", {
  fields(this: WantTakeInFrame) {
    this._tip ??= null;
    this._input ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
