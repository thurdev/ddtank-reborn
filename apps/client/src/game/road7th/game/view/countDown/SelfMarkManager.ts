// Gerado de `road7th/game/view/countDown/SelfMarkManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { SelfMarkBar } from "./SelfMarkBar";
import { Global } from "../../../core/Global";
import { LayerManager } from "../../../manager/LayerManager";
import { LayerType } from "../../../display/LayerType";

export class SelfMarkManager {
  declare _view: SelfMarkBar;
  declare _canDo: boolean;

  static _instance: SelfMarkManager = null;

  constructor() {
    $init(this);
  }

  static get instance(): SelfMarkManager {
    if (SelfMarkManager._instance == null) {
      SelfMarkManager._instance = new SelfMarkManager();
    }
    return SelfMarkManager._instance;
  }

  get canDo(): boolean {
    return this._canDo;
  }

  set canDo(value: boolean) {
    if (this._canDo == value) {
      return;
    }
    this._canDo = value;
  }

  show(): void {
    if (Boolean(this._view) || !this._canDo) {
      this.dispose();
      return;
    }
    this._view = new SelfMarkBar();
    this._view.x = Global.stageWidth / 2;
    this._view.y = Global.stageHeight / 2 - 200;
    LayerManager.addToLayer(this._view, LayerType.Top);
    this._view.showNum();
  }

  pause(): void {
    if (Boolean(this._view)) {
      this._view.pause();
    }
  }

  dispose(): void {
    if (Boolean(this._view)) {
      this._view.dispose();
    }
    this._view = null;
  }

}
$class(SelfMarkManager, "road7th.game.view.countDown.SelfMarkManager", {
  fields(this: SelfMarkManager) {
    this._view ??= null;
    this._canDo = true;
  },
  describe: "a:canDo:Boolean:readwrite",
});
