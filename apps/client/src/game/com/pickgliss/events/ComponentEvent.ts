// Gerado de `com/pickgliss/events/ComponentEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class ComponentEvent extends Event {
  declare _changedProperties: Dictionary;

  static readonly PROPERTIES_CHANGED: string = "propertiesChanged";
  static readonly DISPOSE: string = "dispose";

  constructor(param1: string, param2: Dictionary = null) {
    var $pre__changedProperties: Dictionary = null;
    $pre__changedProperties = param2;
    super(...$pre(new.target, { "_changedProperties": $pre__changedProperties }, [param1]) as [any]);
    $init(this);
  }

  get changedProperties(): Dictionary {
    return this._changedProperties;
  }

}
$class(ComponentEvent, "com.pickgliss.events.ComponentEvent", {
  fields(this: ComponentEvent) {
    this._changedProperties ??= null;
  },
  describe: "a:changedProperties:flash.utils::Dictionary:readonly",
});
