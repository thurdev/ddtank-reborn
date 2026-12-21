// Gerado de `ddt/manager/DebugManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";

// Keep the chat command hook inert so debug input never enters public chat.
export class DebugManager {
  private static readonly instance = new DebugManager();

  static getInstance(): DebugManager {
    return DebugManager.instance;
  }

  get enabled(): boolean {
    return false;
  }

  handle(_command: string): void {}
}
$class(DebugManager, "ddt.manager.DebugManager");
