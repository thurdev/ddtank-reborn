// Gerado de `ddt/manager/IMEManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Capabilities } from "@ddt/flash/system/Capabilities";
import { IME } from "@ddt/flash/system/IME";

export class IMEManager {
  constructor() {
    $init(this);
  }

  static enable(): void {
    if (Capabilities.hasIME) {
      try {
        IME.enabled = true;
        return;
      } catch (e: any) {
        return;
      }
    }
    else {
      return;
    }
  }

  static disable(): void {
    if (Capabilities.hasIME) {
      try {
        IME.enabled = false;
        return;
      } catch (e: any) {
        return;
      }
    }
    else {
      return;
    }
  }

}
$class(IMEManager, "ddt.manager.IMEManager");
