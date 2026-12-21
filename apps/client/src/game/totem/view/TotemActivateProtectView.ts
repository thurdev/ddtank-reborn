// Gerado de `totem/view/TotemActivateProtectView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TotemManager } from "../TotemManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";

export class TotemActivateProtectView extends Sprite {
  declare _activateProtectSCB: SelectedCheckButton;

  constructor() {
    super();
    $init(this);
    this._activateProtectSCB = ComponentFactory.Instance.creatComponentByStylename("totem.activateProtectSCB");
    this._activateProtectSCB.selected = TotemManager.instance.isSelectedActPro;
    this._activateProtectSCB.tipData = LanguageMgr.GetTranslation("ddt.totem.activateProtectTipTxt");
    this._activateProtectSCB.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"), false, 0, true);
    this.addChild(this._activateProtectSCB);
    this._activateProtectSCB.visible = false;
  }

  clickHandler(param1: MouseEvent): void {
    TotemManager.instance.isSelectedActPro = this._activateProtectSCB.selected;
    TotemManager.instance.isDonotPromptActPro = false;
    TotemManager.instance.isBindInNoPrompt = false;
  }

  dispose(): void {
    if (this._activateProtectSCB) {
      this._activateProtectSCB.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    }
    ObjectUtils.disposeObject(this._activateProtectSCB);
    this._activateProtectSCB = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemActivateProtectView, "totem.view.TotemActivateProtectView", {
  implements: [Disposeable],
  fields(this: TotemActivateProtectView) {
    this._activateProtectSCB ??= null;
  },
});
