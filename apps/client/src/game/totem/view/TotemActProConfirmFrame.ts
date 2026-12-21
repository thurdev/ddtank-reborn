// Gerado de `totem/view/TotemActProConfirmFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SimpleAlert } from "../../com/pickgliss/ui/controls/alert/SimpleAlert";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";

export class TotemActProConfirmFrame extends SimpleAlert {
  declare _scb: SelectedCheckButton;

  constructor() {
    super();
  }

  get isNoPrompt(): boolean {
    return this._scb.selected;
  }

  set info(param1: AlertInfo) {
    super.info = param1;
    this._scb = ComponentFactory.Instance.creatComponentByStylename("totem.activateProtect.scb");
    this.addToContent(this._scb);
    this._scb.text = LanguageMgr.GetTranslation("ddt.consortiaBattle.buyConfirm.noAlertTxt");
    this._seleContent.y += 28;
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (!this._seleContent) {
      return;
    }
    this._backgound.width = Math.max(this._width, this._seleContent.width + 14);
    this._backgound.height = this._height + 44;
    this._submitButton.y += 44;
    this._cancelButton.y += 44;
  }

}
$class(TotemActProConfirmFrame, "totem.view.TotemActProConfirmFrame", {
  fields(this: TotemActProConfirmFrame) {
    this._scb ??= null;
  },
  describe: "a:isNoPrompt:Boolean:readonly;a:info:com.pickgliss.ui.vo::AlertInfo:writeonly",
});
