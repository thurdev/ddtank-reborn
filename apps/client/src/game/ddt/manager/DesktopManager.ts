// Gerado de `ddt/manager/DesktopManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";

export class DesktopManager {
  declare _desktopType: number;

  static _instance: DesktopManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): DesktopManager {
    if (DesktopManager._instance == null) {
      DesktopManager._instance = new DesktopManager();
    }
    return DesktopManager._instance;
  }

  checkIsDesktop(): void {
    if (ExternalInterface.available) {
      ExternalInterface.addCallback("SetIsDesktop", $m(this, "SetIsDesktop"));
      ExternalInterface.call("IsDesktop");
    }
  }

  SetIsDesktop(): void {
    this._desktopType = 1;
  }

  get isDesktop(): boolean {
    return this._desktopType > 0;
  }

  get desktopType(): number {
    return this._desktopType;
  }

  backToLogin(): void {
    ExternalInterface.call("WindowReturn");
  }

}
$class(DesktopManager, "ddt.manager.DesktopManager", {
  fields(this: DesktopManager) {
    this._desktopType ??= 0;
  },
  describe: "a:isDesktop:Boolean:readonly;a:desktopType:int:readonly",
});
