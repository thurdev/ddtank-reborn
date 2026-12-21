// Gerado de `ddt/manager/PageInterfaceManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { DesktopManager } from "./DesktopManager";
import { LanguageMgr } from "./LanguageMgr";
import { PathManager } from "./PathManager";

export class PageInterfaceManager {
  constructor() {
    $init(this);
  }

  static changePageTitle(param1: string): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("title_effect.tickerBegin", LanguageMgr.GetTranslation("pageInterface.yourturn"));
    }
  }

  static restorePageTitle(): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("title_effect.tickerStop");
    }
  }

  static askForFavorite(): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("AddFavorite", PathManager.solveLogin());
    }
  }

  static call(param1: string, ...rest: any[]): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call(param1, rest);
    }
  }

}
$class(PageInterfaceManager, "ddt.manager.PageInterfaceManager");
