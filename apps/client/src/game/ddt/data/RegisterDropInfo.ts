// Gerado de `ddt/data/RegisterDropInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class RegisterDropInfo {
  declare Id: number;
  declare DropId: number;
  declare ItemId: number;
  declare ValueDate: number;
  declare IsBind: boolean;
  declare Random: number;
  declare BeginData: number;
  declare EndData: number;
  declare IsTips: boolean;

  constructor() {
    $init(this);
  }

}
$class(RegisterDropInfo, "ddt.data.RegisterDropInfo", {
  fields(this: RegisterDropInfo) {
    this.Id ??= 0;
    this.DropId ??= 0;
    this.ItemId ??= 0;
    this.ValueDate ??= 0;
    this.IsBind ??= false;
    this.Random ??= 0;
    this.BeginData ??= 0;
    this.EndData ??= 0;
    this.IsTips ??= false;
  },
  describe: "v:Id:int;v:DropId:int;v:ItemId:int;v:ValueDate:int;v:IsBind:Boolean;v:Random:int;v:BeginData:int;v:EndData:int;v:IsTips:Boolean",
});
