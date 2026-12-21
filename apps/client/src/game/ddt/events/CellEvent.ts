// Gerado de `ddt/events/CellEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CellEvent extends Event {
  declare data: any;
  declare ctrlKey: boolean;

  static readonly ITEM_CLICK: string = "itemclick";
  static readonly DOUBLE_CLICK: string = "doubleclick";
  static readonly LOCK_CHANGED: string = "lockChanged";
  static readonly DRAGSTART: string = "dragStart";
  static readonly DRAGSTOP: string = "dragStop";
  static readonly BAG_CLOSE: string = "bagClose";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false, param5: boolean = false) {
    var $pre_data: any = null;
    $pre_data = param2;
    var $pre_ctrlKey: boolean = false;
    $pre_ctrlKey = param5;
    super(...$pre(new.target, { "data": $pre_data, "ctrlKey": $pre_ctrlKey }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(CellEvent, "ddt.events.CellEvent", {
  fields(this: CellEvent) {
    this.data ??= null;
    this.ctrlKey ??= false;
  },
  describe: "v:data:Object;v:ctrlKey:Boolean",
});
