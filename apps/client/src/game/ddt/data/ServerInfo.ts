// Gerado de `ddt/data/ServerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ServerInfo {
  declare Name: string;
  declare ID: number;
  declare IP: string;
  declare Port: number;
  declare Remark: string;
  declare State: number;
  declare MustLevel: number;
  declare LowestLevel: number;
  declare Online: number;

  static readonly MAINTAIN: number = 1;
  static readonly ALL_FULL: number = 5;
  static readonly UNIMPEDED: number = 2;
  static readonly HALF: number = 4;

  constructor() {
    $init(this);
  }

}
$class(ServerInfo, "ddt.data.ServerInfo", {
  fields(this: ServerInfo) {
    this.Name ??= null;
    this.ID ??= NaN;
    this.IP = "127.0.0.1";
    this.Port = 9200;
    this.Remark ??= null;
    this.State ??= 0;
    this.MustLevel ??= 0;
    this.LowestLevel ??= 0;
    this.Online ??= 0;
  },
  describe: "v:Name:String;v:ID:Number;v:IP:String;v:Port:Number;v:Remark:String;v:State:int;v:MustLevel:int;v:LowestLevel:int;v:Online:int",
});
