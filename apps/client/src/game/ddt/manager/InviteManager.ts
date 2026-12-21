// Gerado de `ddt/manager/InviteManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class InviteManager {
  declare _enabled: boolean;

  static _ins: InviteManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): InviteManager {
    return InviteManager._ins = InviteManager._ins || new InviteManager();
  }

  get enabled(): boolean {
    return this._enabled;
  }

  set enabled(param1: boolean) {
    if (this._enabled == param1) {
      return;
    }
    this._enabled = param1;
  }

}
$class(InviteManager, "ddt.manager.InviteManager", {
  fields(this: InviteManager) {
    this._enabled = true;
  },
  describe: "a:enabled:Boolean:readwrite",
});
