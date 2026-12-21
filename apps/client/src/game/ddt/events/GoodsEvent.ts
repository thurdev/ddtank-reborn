// Gerado de `ddt/events/GoodsEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GoodsEvent extends Event {
  declare property: string;
  declare value: any;

  static readonly PROPERTY_CHANGE: string = "propertyChange";

  constructor(param1: string, param2: string = "", param3: any = null, param4: boolean = false, param5: boolean = false) {
    var $pre_value: any = undefined;
    $pre_value = param3;
    super(...$pre(new.target, { "value": $pre_value }, [param1, param4, param5]) as [any, any, any]);
    $init(this);
    this.property = param2;
  }

}
$class(GoodsEvent, "ddt.events.GoodsEvent", {
  fields(this: GoodsEvent) {
    this.property = "";
    this.value ??= undefined;
  },
  describe: "v:property:String;v:value:*",
});
