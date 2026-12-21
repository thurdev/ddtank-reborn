// Gerado de `ConsoleLog.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";

export class ConsoleLog {
  static _instance: ConsoleLog = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ConsoleLog {
    if (!ConsoleLog._instance) {
      ConsoleLog._instance = new ConsoleLog();
    }
    return ConsoleLog._instance;
  }

  static write(param1: string): void {
    if (ExternalInterface.available) {
      ExternalInterface.call("console.log", param1);
    }
  }

}
$class(ConsoleLog, "ConsoleLog");
