// Gerado de `ddt/manager/PayManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PayManager {
  static _ins: PayManager = null;

  constructor() {
    $init(this);
  }

  static Instance(): PayManager {
    return PayManager._ins = PayManager._ins || new PayManager();
  }

}
$class(PayManager, "ddt.manager.PayManager");
