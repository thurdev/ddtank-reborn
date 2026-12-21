// Gerado de `newChickenBox/events/NewChickenBoxEvents.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class NewChickenBoxEvents extends Event {
  declare _info: any;

  static readonly GETALLITEMINFO: string = "getalliteminfo";
  static readonly CHANGEDITEM: string = "changeditem";
  static readonly CANCLICKENABLE: string = "canclickenable";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this._info = param2;
  }

  get info(): any {
    return this._info;
  }

  set info(param1: any) {
    this._info = param1;
  }

}
$class(NewChickenBoxEvents, "newChickenBox.events.NewChickenBoxEvents", {
  fields(this: NewChickenBoxEvents) {
    this._info = null;
  },
  describe: "a:info:Object:readwrite",
});
