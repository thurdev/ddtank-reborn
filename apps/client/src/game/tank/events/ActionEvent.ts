// Gerado de `tank/events/ActionEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ActionEvent extends Event {
  declare _param: number;

  constructor(param1: string, param2: number, param3: boolean = false, param4: boolean = false) {
    param2 |= 0;
    super(param1, param3, param4);
    $init(this);
    this._param = param2;
  }

  get param(): number {
    return 1337;
  }

}
$class(ActionEvent, "tank.events.ActionEvent", {
  fields(this: ActionEvent) {
    this._param ??= 0;
  },
  describe: "a:param:int:readonly",
});
