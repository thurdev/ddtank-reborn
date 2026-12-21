// Gerado de `ddt/data/DaylyGiveInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DaylyGiveInfo {
  declare ID: number;
  declare Type: number;
  declare TemplateID: number;
  declare Count: number;
  declare validDate: number;
  declare IsBinds: number;
  declare Sex: number;
  declare Remark: string;
  declare CountRemark: string;
  declare GetWay: number;
  declare AwardDays: number;

  constructor() {
    $init(this);
  }

}
$class(DaylyGiveInfo, "ddt.data.DaylyGiveInfo", {
  fields(this: DaylyGiveInfo) {
    this.ID ??= 0;
    this.Type ??= 0;
    this.TemplateID ??= 0;
    this.Count ??= 0;
    this.validDate ??= 0;
    this.IsBinds ??= 0;
    this.Sex ??= 0;
    this.Remark ??= null;
    this.CountRemark ??= null;
    this.GetWay ??= 0;
    this.AwardDays ??= 0;
  },
  describe: "v:ID:int;v:Type:int;v:TemplateID:int;v:Count:int;v:validDate:int;v:IsBinds:int;v:Sex:int;v:Remark:String;v:CountRemark:String;v:GetWay:int;v:AwardDays:int",
});
