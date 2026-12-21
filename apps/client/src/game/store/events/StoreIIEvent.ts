// Gerado de `store/events/StoreIIEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class StoreIIEvent extends Event {
  declare data: any;
  declare bool: boolean;

  static readonly ITEM_CLICK: string = "itemclick";
  static readonly UPPREVIEW: string = "upPreview";
  static readonly EMBED_CLICK: string = "embedClick";
  static readonly EMBED_INFORCHANGE: string = "embedInfoChange";
  static readonly TRANSFER_LIGHT: string = "transferLight";
  static readonly EXALT_FINISH: string = "exaltFinish";
  static readonly EXALT_FAIL: string = "exaltFail";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false, param5: boolean = false) {
    var $pre_data: any = null;
    $pre_data = param2;
    var $pre_bool: boolean = false;
    $pre_bool = param3;
    super(...$pre(new.target, { "data": $pre_data, "bool": $pre_bool }, [param1, param4, param5]) as [any, any, any]);
    $init(this);
  }

}
$class(StoreIIEvent, "store.events.StoreIIEvent", {
  fields(this: StoreIIEvent) {
    this.data ??= null;
    this.bool ??= false;
  },
  describe: "v:data:Object;v:bool:Boolean",
});
