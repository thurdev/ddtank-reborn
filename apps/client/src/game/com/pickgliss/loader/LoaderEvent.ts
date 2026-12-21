// Gerado de `com/pickgliss/loader/LoaderEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { BaseLoader } from "./BaseLoader";

export class LoaderEvent extends Event {
  declare loader: BaseLoader;

  static readonly COMPLETE = "complete";
  static readonly LOAD_ERROR: string = "loadError";
  static readonly PROGRESS: string = "progress";

  constructor(param1: string, param2: BaseLoader) {
    var $pre_loader: BaseLoader = null;
    $pre_loader = param2;
    super(...$pre(new.target, { "loader": $pre_loader }, [param1]) as [any]);
    $init(this);
  }

}
$class(LoaderEvent, "com.pickgliss.loader.LoaderEvent", {
  fields(this: LoaderEvent) {
    this.loader ??= null;
  },
  describe: "v:loader:com.pickgliss.loader::BaseLoader",
});
