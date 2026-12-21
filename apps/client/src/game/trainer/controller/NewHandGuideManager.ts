// Gerado de `trainer/controller/NewHandGuideManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class NewHandGuideManager {
  declare _progress: number;
  declare _mapID: number;

  static readonly CUSTOM_PROGRESS: number = 0;
  static _instance: NewHandGuideManager = null;

  constructor(param1: NewHandGuideManagerEnforcer) {
    $init(this);
    this.initData();
  }

  static get Instance(): NewHandGuideManager {
    if (!NewHandGuideManager._instance) {
      NewHandGuideManager._instance = new NewHandGuideManager(new NewHandGuideManagerEnforcer());
    }
    return NewHandGuideManager._instance;
  }

  get progress(): number {
    return this._progress;
  }

  set progress(param1: number) {
    param1 |= 0;
    if (param1 <= this._progress) {
      return;
    }
    this._progress = param1;
  }

  get mapID(): number {
    return this._mapID;
  }

  set mapID(param1: number) {
    param1 |= 0;
    this._mapID = param1;
  }

  initData(): void {
    if (NewHandGuideManager.CUSTOM_PROGRESS > 0) {
      this._progress = NewHandGuideManager.CUSTOM_PROGRESS;
    }
  }

  hasShowEnergyMsg(): boolean {
    return this.mapID != 111;
  }

  isNewHandFB(): boolean {
    if (this.mapID == 111 || this.mapID == 112 || this.mapID == 113 || this.mapID == 114 || this.mapID == 115 || this.mapID == 116) {
      return true;
    }
    return false;
  }

}
$class(NewHandGuideManager, "trainer.controller.NewHandGuideManager", {
  fields(this: NewHandGuideManager) {
    this._progress ??= 0;
    this._mapID ??= 0;
  },
  describe: "a:progress:int:readwrite;a:mapID:int:readwrite",
});

class NewHandGuideManagerEnforcer {
  constructor() {
    $init(this);
  }

}
$class(NewHandGuideManagerEnforcer, "trainer.controller.NewHandGuideManagerEnforcer");
