// Gerado de `ddt/manager/ConsortiaDutyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class ConsortiaDutyManager extends EventDispatcher {
  static _instance: ConsortiaDutyManager = null;

  constructor() {
    super();
    $init(this);
  }

  static GetRight(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return (param1 & int(param2)) != 0;
  }

  static get Instance(): ConsortiaDutyManager {
    if (ConsortiaDutyManager._instance == null) {
      ConsortiaDutyManager._instance = new ConsortiaDutyManager();
    }
    return ConsortiaDutyManager._instance;
  }

}
$class(ConsortiaDutyManager, "ddt.manager.ConsortiaDutyManager");
