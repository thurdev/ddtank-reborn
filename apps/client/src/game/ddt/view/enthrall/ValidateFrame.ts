// Gerado de `ddt/view/enthrall/ValidateFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { SocketManager } from "../../manager/SocketManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class ValidateFrame extends Frame {
  declare _bg: Bitmap;
  declare _nameInput: FilterFrameText;
  declare _idInput: FilterFrameText;
  declare _errorText: FilterFrameText;
  declare _okBtn: TextButton;
  declare _cancelBtn: TextButton;

  constructor() {
    super();
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
  }

  __focusIn(param1: FocusEvent): void {
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creat("asset.core.view.enthrall.ValidateFrameBG");
    this.addToContent(this._bg);
    this._nameInput = ComponentFactory.Instance.creat("core.view.enthrall.ValidateNameInput");
    this.addToContent(this._nameInput);
    this._idInput = ComponentFactory.Instance.creat("core.view.enthrall.ValidateIDInput");
    this._idInput.restrict = "0-9 xX";
    this._idInput.maxChars = 18;
    this.addToContent(this._idInput);
    this._errorText = ComponentFactory.Instance.creat("core.view.enthrall.ValidateErrorText");
    this.addToContent(this._errorText);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("core.simplebt");
    this._okBtn.y = this._bg.y + this._bg.height + 17;
    this._okBtn.x = 185;
    this._okBtn.text = LanguageMgr.GetTranslation("tank.view.enthrallCheckFrame.checkBtn");
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__check"));
    this.addToContent(this._okBtn);
    this._errorText.text = "";
    this.titleText = LanguageMgr.GetTranslation("tank.view.enthrallCheckFrame.checkTitle");
  }

  __check(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._nameInput.text == null || this._nameInput.text == "") {
      this._errorText.text = LanguageMgr.GetTranslation("ddt.enthrall.emptyName");
    }
    else if (StringHelper.cidCheck(this._idInput.text)) {
      SocketManager.Instance.out.sendCIDInfo(this._nameInput.text, this._idInput.text.toUpperCase());
      this.clear();
    }
    else {
      this._errorText.text = LanguageMgr.GetTranslation("ddt.enthrall.invalidID");
    }
  }

  clear(): void {
    this._nameInput.text = "";
    this._idInput.text = "";
    this._errorText.text = "";
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.hide();
    }
  }

  hide(): void {
    this.clear();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.hide();
    this.removeEvent();
    super.dispose();
  }

}
$class(ValidateFrame, "ddt.view.enthrall.ValidateFrame", {
  fields(this: ValidateFrame) {
    this._bg ??= null;
    this._nameInput ??= null;
    this._idInput ??= null;
    this._errorText ??= null;
    this._okBtn ??= null;
    this._cancelBtn ??= null;
  },
});
