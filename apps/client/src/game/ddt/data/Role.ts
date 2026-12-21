// Gerado de `ddt/data/Role.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Role {
  declare NickName: string;
  declare Rename: boolean;
  declare ConsortiaName: string;
  declare ConsortiaRename: boolean;
  declare NameChanged: boolean;
  declare ConsortiaNameChanged: boolean;
  declare Grade: number;
  declare WinCount: number;
  declare TotalCount: number;
  declare EscapeCount: number;
  declare ChairmanID: number;
  declare LastDate: Date;

  constructor() {
    $init(this);
  }

}
$class(Role, "ddt.data.Role", {
  fields(this: Role) {
    this.NickName ??= null;
    this.Rename ??= false;
    this.ConsortiaName ??= null;
    this.ConsortiaRename ??= false;
    this.NameChanged ??= false;
    this.ConsortiaNameChanged ??= false;
    this.Grade ??= 0;
    this.WinCount ??= 0;
    this.TotalCount ??= 0;
    this.EscapeCount ??= 0;
    this.ChairmanID ??= 0;
    this.LastDate ??= null;
  },
  describe: "v:NickName:String;v:Rename:Boolean;v:ConsortiaName:String;v:ConsortiaRename:Boolean;v:NameChanged:Boolean;v:ConsortiaNameChanged:Boolean;v:Grade:int;v:WinCount:int;v:TotalCount:int;v:EscapeCount:int;v:ChairmanID:int;v:LastDate:Date",
});
