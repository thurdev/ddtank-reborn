// Gerado de `com/pickgliss/events/UIModuleEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { BaseLoader } from "../loader/BaseLoader";

export class UIModuleEvent extends Event {
  declare module: string;
  declare loader: BaseLoader;
  declare state: string;

  static readonly UI_MODULE_COMPLETE: string = "uiModuleComplete";
  static readonly UI_MODULE_ERROR: string = "uiModuleError";
  static readonly UI_MODULE_PROGRESS: string = "uiMoudleProgress";

  constructor(param1: string, param2: BaseLoader = null) {
    var $pre_loader: BaseLoader = null;
    $pre_loader = param2;
    var $pre_module: string = null;
    $pre_module = param2.loadProgressMessage;
    var $pre_state: string = null;
    $pre_state = param2.loadCompleteMessage;
    super(...$pre(new.target, { "loader": $pre_loader, "module": $pre_module, "state": $pre_state }, [param1]) as [any]);
    $init(this);
  }

}
$class(UIModuleEvent, "com.pickgliss.events.UIModuleEvent", {
  fields(this: UIModuleEvent) {
    this.module ??= null;
    this.loader ??= null;
    this.state ??= null;
  },
  describe: "v:module:String;v:loader:com.pickgliss.loader::BaseLoader;v:state:String",
});
