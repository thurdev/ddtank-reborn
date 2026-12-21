// Gerado de `church/view/menu/MenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { MenuPanel } from "./MenuPanel";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";

export class MenuView {
  static _menu: MenuPanel = null;

  constructor() {
    $init(this);
  }

  static show(param1: PlayerInfo): void {
    if (param1 == null) {
      return;
    }
    if (MenuView._menu == null) {
      MenuView._menu = new MenuPanel();
    }
    MenuView._menu.playerInfo = param1;
    MenuView._menu.show();
  }

  static hide(): void {
    if (MenuView._menu) {
      MenuView._menu.hide();
    }
  }

  dispose(): void {
    if (MenuView._menu && MenuView._menu.parent) {
      MenuView._menu.parent.removeChild(MenuView._menu);
    }
    if (MenuView._menu) {
      MenuView._menu.dispose();
    }
    MenuView._menu = null;
  }

}
$class(MenuView, "church.view.menu.MenuView");
