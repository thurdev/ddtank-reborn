// Gerado de `im/IMEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class IMEvent extends Event {
  declare data: any;

  static readonly ADDNEW_FRIEND: string = "addnewfriend";
  static readonly ADD_NEW_GROUP: string = "addNewGroup";
  static readonly UPDATE_GROUP: string = "updateGroup";
  static readonly DELETE_GROUP: string = "deleteGroup";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(IMEvent, "im.IMEvent", {
  fields(this: IMEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
