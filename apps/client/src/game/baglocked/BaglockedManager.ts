// Gerado de `baglocked/BaglockedManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { BagLockedController } from "./BagLockedController";

export class BaglockedManager {
  declare isBagLocked: boolean;
  declare bagLockedController: BagLockedController;

  static _instance: BaglockedManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): BaglockedManager {
    if (BaglockedManager._instance == null) {
      BaglockedManager._instance = new BaglockedManager();
    }
    return BaglockedManager._instance;
  }

  show(): void {
    if (this.bagLockedController == null) {
      this.bagLockedController = new BagLockedController();
    }
    this.bagLockedController.openBagLockedGetFrame();
  }

}
$class(BaglockedManager, "baglocked.BaglockedManager", {
  fields(this: BaglockedManager) {
    this.isBagLocked = false;
    this.bagLockedController ??= null;
  },
  describe: "v:isBagLocked:Boolean",
});
