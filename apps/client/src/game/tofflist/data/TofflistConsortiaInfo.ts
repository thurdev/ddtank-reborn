// Gerado de `tofflist/data/TofflistConsortiaInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ConsortiaInfo } from "../../ddt/data/ConsortiaInfo";

export class TofflistConsortiaInfo extends ConsortiaInfo {
  declare AddDayHonor: number;
  declare AddDayRiches: number;
  declare AddWeekHonor: number;
  declare AddWeekRiches: number;
  declare AreaName: string;
  declare ConsortiaGiftGp: number;
  declare ConsortiaGiftLevel: number;
  declare ConsortiaAddDayGiftGp: number;
  declare ConsortiaAddWeekGiftGp: number;

  constructor() {
    super();
  }

}
$class(TofflistConsortiaInfo, "tofflist.data.TofflistConsortiaInfo", {
  fields(this: TofflistConsortiaInfo) {
    this.AddDayHonor ??= 0;
    this.AddDayRiches ??= 0;
    this.AddWeekHonor ??= 0;
    this.AddWeekRiches ??= 0;
    this.AreaName ??= null;
    this.ConsortiaGiftGp ??= 0;
    this.ConsortiaGiftLevel ??= 0;
    this.ConsortiaAddDayGiftGp ??= 0;
    this.ConsortiaAddWeekGiftGp ??= 0;
  },
  describe: "v:AddDayHonor:int;v:AddDayRiches:int;v:AddWeekHonor:int;v:AddWeekRiches:int;v:AreaName:String;v:ConsortiaGiftGp:int;v:ConsortiaGiftLevel:int;v:ConsortiaAddDayGiftGp:int;v:ConsortiaAddWeekGiftGp:int",
});
