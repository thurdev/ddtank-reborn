// Gerado de `store/fineStore/view/pageBringUp/FineBringUpAlertYESConfirm.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { SimpleAlert } from "../../../../com/pickgliss/ui/controls/alert/SimpleAlert";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../../com/pickgliss/ui/controls/TextInput";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class FineBringUpAlertYESConfirm extends SimpleAlert {
  declare _confirmLabel: FilterFrameText;
  declare _confirmInput: TextInput;
  declare _itemNameText: FilterFrameText;
  declare _icon: Bitmap;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.enterEnable = true;
    this.escEnable = true;
    this._confirmLabel = ComponentFactory.Instance.creat("storeBringUp.alertYesLabel");
    this._confirmLabel.htmlText = LanguageMgr.GetTranslation("tank.view.bagII.alertConfirm");
    this.addToContent(this._confirmLabel);
    this._confirmInput = ComponentFactory.Instance.creat("storeBringUp.alertInput");
    this.addToContent(this._confirmInput);
    this._confirmInput.textField.addEventListener(Event.CHANGE, $m(this, "onInput"));
    this._confirmInput.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this.textStyle = "bringup.simpleAlertContentText";
  }

  onKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.dispatchEvent(new FrameEvent(FrameEvent.SUBMIT_CLICK));
      param1.stopPropagation();
    }
  }

  set submitButtonStyle(param1: string) {
    if (this._submitButtonStyle == param1) {
      return;
    }
    this._submitButtonStyle = param1;
    this._submitButton = ComponentFactory.Instance.creat(this._submitButtonStyle);
    this.onPropertiesChanged(BaseAlerFrame.P_submitButton);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    this._submitButton && false;
  }

  onInput(param1: Event): void {
    if (this._confirmInput.text.toLowerCase() == "yes") {
      this._submitButton.enable = true;
    }
    else {
      this._submitButton.enable = false;
    }
  }

  upadteView(param1: string, param2: string): void {
    !this._itemNameText && (this._itemNameText = ComponentFactory.Instance.creat("bringup.itemNameText"));
    this.addToContent(this._itemNameText);
    this._itemNameText.text = param2;
    this.textStyle = "bringup.simpleAlertContentText";
    this._textField.x = 69;
    this._textField.y = 48;
    this._textField.multiline = true;
    this._textField.wordWrap = true;
    this._textField.width = 250;
    this._textField.height = 50;
    this._textField.htmlText = param1;
  }

  isYesCorrect(): boolean {
    return this._confirmInput.text.toLowerCase() == "yes";
  }

  dispose(): void {
    this._confirmInput && this._confirmInput.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this._confirmInput && this._confirmInput.textField.removeEventListener(Event.CHANGE, $m(this, "onInput"));
    super.dispose();
    this._confirmInput = null;
  }

}
$class(FineBringUpAlertYESConfirm, "store.fineStore.view.pageBringUp.FineBringUpAlertYESConfirm", {
  fields(this: FineBringUpAlertYESConfirm) {
    this._confirmLabel ??= null;
    this._confirmInput ??= null;
    this._itemNameText ??= null;
    this._icon ??= null;
  },
  describe: "a:submitButtonStyle:String:writeonly",
});
