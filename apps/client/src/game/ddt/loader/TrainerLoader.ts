// Gerado de `ddt/loader/TrainerLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";

export class TrainerLoader extends EventDispatcher {
  declare _module: string;
  declare _loadCompleted: boolean;

  constructor(param1: string) {
    super();
    $init(this);
    this._module = UIModuleTypes.TRAINER + param1;
  }

  get completed(): boolean {
    return this._loadCompleted;
  }

  load(): void {
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleLoader.Instance.addUIModuleImp(this._module);
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    if (param1.module == this._module) {
      this._loadCompleted = true;
    }
  }

  dispose(): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
  }

}
$class(TrainerLoader, "ddt.loader.TrainerLoader", {
  implements: [Disposeable],
  fields(this: TrainerLoader) {
    this._module ??= null;
    this._loadCompleted ??= false;
  },
  describe: "a:completed:Boolean:readonly",
});
