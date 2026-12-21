// Gerado de `invite/view/NavButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";

export class NavButton extends BaseButton {
  declare _selected: boolean;

  constructor() {
    super();
    this.mouseChildren = false;
  }

  addEvent(): void {
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected != param1) {
      this._selected = param1;
      if (this._selected) {
        this.setFrame(2);
      }
      else {
        this.setFrame(1);
      }
    }
  }

}
$class(NavButton, "invite.view.NavButton", {
  fields(this: NavButton) {
    this._selected = false;
  },
  describe: "a:selected:Boolean:readwrite",
});
