// Gerado de `ddt/events/LivingCommandEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LivingCommandEvent extends Event {
  declare _cmdType: string;
  declare _cmdObj: any;

  static readonly COMMAND: string = "livingCommand";

  constructor(param1: string, param2: any = null, param3: string = "livingCommand", param4: boolean = false, param5: boolean = false) {
    super(param3, param4, param5);
    $init(this);
    this._cmdType = param1;
    this._cmdObj = param2;
  }

  get commandType(): string {
    return this._cmdType;
  }

  get object(): any {
    return this._cmdObj;
  }

}
$class(LivingCommandEvent, "ddt.events.LivingCommandEvent", {
  fields(this: LivingCommandEvent) {
    this._cmdType ??= null;
    this._cmdObj ??= null;
  },
  describe: "a:commandType:String:readonly;a:object:Object:readonly",
});
