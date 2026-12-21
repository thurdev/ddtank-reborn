// Gerado de `consortion/view/selfConsortia/ConsortionTrasferFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { CreateConsortionFrame } from "../club/CreateConsortionFrame";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { ConsortiaPlayerInfo } from "../../../ddt/data/player/ConsortiaPlayerInfo";

export class ConsortionTrasferFrame extends Frame {
  declare _input: TextInput;
  declare _explain: FilterFrameText;
  declare _hint: FilterFrameText;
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
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.AlienationConsortiaFrame.titleText");
    this._input = ComponentFactory.Instance.creatComponentByStylename("consortion.transferFrame.input");
    this._explain = ComponentFactory.Instance.creatComponentByStylename("consortion.transferFrame.explain");
    this._hint = ComponentFactory.Instance.creatComponentByStylename("consortion.transferFrame.hint");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.transferFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.transferFrame.cancel");
    this.addToContent(this._input);
    this.addToContent(this._explain);
    this.addToContent(this._hint);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._explain.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.AlienationConsortiaFrame.inputName");
    this._hint.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.AlienationConsortiaFrame.info");
    this._ok.enable = false;
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._input.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._input.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._input.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  __addToStageHandler(param1: Event): void {
    this._input.setFocus();
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
    if (param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.__okHandler(null);
    }
  }

  __okHandler(param1: MouseEvent): void {
    var _loc2_: ConsortiaPlayerInfo = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._ok.enable = false;
    for (_loc2_ of $each(ConsortionModelControl.Instance.model.memberList)) {
      if (_loc2_.NickName == this._input.text) {
        if (this._input.text == PlayerManager.Instance.Self.NickName) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.AlienationConsortiaFrame.NickName"));
          this._ok.enable = false;
          this._input.text = "";
          return;
        }
        if (_loc2_.Grade < CreateConsortionFrame.MIN_CREAT_CONSROTIA_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.AlienationConsortiaFrame.Grade"));
          this._ok.enable = false;
          this._input.text = "";
          return;
        }
        SocketManager.Instance.out.sendConsortiaChangeChairman(this._input.text);
        this._input.text = "";
        this.dispose();
        return;
      }
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __changeHandler(param1: Event): void {
    var _loc2_: ConsortiaPlayerInfo = null;
    if (this._input.text != "") {
      for (_loc2_ of $each(ConsortionModelControl.Instance.model.memberList)) {
        if (_loc2_.NickName == this._input.text) {
          this._ok.enable = true;
          return;
        }
      }
    }
    this._ok.enable = false;
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      if (this._ok.enable) {
        this.__okHandler(null);
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._input = null;
    this._explain = null;
    this._hint = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionTrasferFrame, "consortion.view.selfConsortia.ConsortionTrasferFrame", {
  fields(this: ConsortionTrasferFrame) {
    this._input ??= null;
    this._explain ??= null;
    this._hint ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
