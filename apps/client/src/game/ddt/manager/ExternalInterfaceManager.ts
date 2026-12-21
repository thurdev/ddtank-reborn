// Gerado de `ddt/manager/ExternalInterfaceManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { URLLoader } from "@ddt/flash/net/URLLoader";

export class ExternalInterfaceManager {
  static loader: URLLoader = null;

  constructor() {
    $init(this);
  }

  // Legacy partner tracking is disabled for all servers.
  static sendToAgent(..._args: unknown[]): void {}

  static sendTo360Agent(_event: number): void {}
}
$class(ExternalInterfaceManager, "ddt.manager.ExternalInterfaceManager");
