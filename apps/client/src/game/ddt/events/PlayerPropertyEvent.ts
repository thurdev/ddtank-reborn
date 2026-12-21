// Gerado de `ddt/events/PlayerPropertyEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class PlayerPropertyEvent extends Event {
  declare _changedProperties: Dictionary;
  declare _lastValue: Dictionary;

  static readonly PROPERTY_CHANGE: string = "propertychange";

  constructor(param1: string, param2: Dictionary, param3: Dictionary = null) {
    var $pre__changedProperties: Dictionary = null;
    $pre__changedProperties = param2;
    var $pre__lastValue: Dictionary = null;
    $pre__lastValue = param3;
    super(...$pre(new.target, { "_changedProperties": $pre__changedProperties, "_lastValue": $pre__lastValue }, [param1]) as [any]);
    $init(this);
  }

  get changedProperties(): Dictionary {
    return this._changedProperties;
  }

  get lastValue(): Dictionary {
    return this._lastValue;
  }

}
$class(PlayerPropertyEvent, "ddt.events.PlayerPropertyEvent", {
  fields(this: PlayerPropertyEvent) {
    this._changedProperties ??= null;
    this._lastValue ??= null;
  },
  describe: "a:changedProperties:flash.utils::Dictionary:readonly;a:lastValue:flash.utils::Dictionary:readonly",
});
