// Gerado de `road7th/comm/SocketEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "./PackageIn";

export class SocketEvent extends Event {
  declare _data: PackageIn;

  static readonly DATA: string = "data";

  constructor(param1: string, param2: PackageIn) {
    super(param1);
    $init(this);
    this._data = param2;
  }

  get data(): PackageIn {
    return this._data;
  }

}
$class(SocketEvent, "road7th.comm.SocketEvent", {
  fields(this: SocketEvent) {
    this._data ??= null;
  },
  describe: "a:data:road7th.comm::PackageIn:readonly",
});
