// Gerado de `consortion/view/selfConsortia/ConsortionQuitFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class ConsortionQuitFrame extends Frame {
  declare _bg: MutipleImage;
  declare _explain: FilterFrameText;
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
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.ExitConsortiaFrame.titleText");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.quitFrame.bg");
    this._explain = ComponentFactory.Instance.creatComponentByStylename("consortion.quitFrame.explain");
    this._input = ComponentFactory.Instance.creatComponentByStylename("consortion.quitFrame.input");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.quitFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.quitFrame.cancel");
    this.addToContent(this._bg);
    this.addToContent(this._explain);
    this.addToContent(this._input);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._explain.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.ExitConsortiaFrame.quit");
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._ok.enable = false;
    this._input.textField.maxChars = 8;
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
      this.quit();
    }
  }

  __addToStageHandler(param1: Event): void {
    this._input.setFocus();
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.quit();
  }

  quit(): void {
    if (this._input.text.toLowerCase() == "quit") {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      SocketManager.Instance.out.sendConsortiaOut(PlayerManager.Instance.Self.ID);
      ConsortionModelControl.Instance.quitConstrion = true;
      this.dispose();
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __inputChangeHandler(param1: Event): void {
    if (this._input.text.toLowerCase() == "quit") {
      this._ok.enable = true;
    }
    else {
      this._ok.enable = false;
    }
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      SoundManager.instance.play("008");
      this.quit();
    }
    else if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._explain = null;
    this._input = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionQuitFrame, "consortion.view.selfConsortia.ConsortionQuitFrame", {
  fields(this: ConsortionQuitFrame) {
    this._bg ??= null;
    this._explain ??= null;
    this._input ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
