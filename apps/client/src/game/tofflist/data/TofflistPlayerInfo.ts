// Gerado de `tofflist/data/TofflistPlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class TofflistPlayerInfo extends PlayerInfo {
  declare AddDayGP: number;
  declare AddDayOffer: number;
  declare AddWeekGP: number;
  declare AddWeekOffer: number;
  declare AreaName: string;
  declare AddDayAchievementPoint: number;
  declare AddWeekAchievementPoint: number;
  declare GiftGp: number;
  declare GiftLevel: number;
  declare AddDayGiftGp: number;
  declare AddWeekGiftGp: number;
  declare AddWeekLeagueScore: number;

  constructor() {
    super();
  }

}
$class(TofflistPlayerInfo, "tofflist.data.TofflistPlayerInfo", {
  fields(this: TofflistPlayerInfo) {
    this.AddDayGP ??= 0;
    this.AddDayOffer ??= 0;
    this.AddWeekGP ??= 0;
    this.AddWeekOffer ??= 0;
    this.AreaName ??= null;
    this.AddDayAchievementPoint ??= 0;
    this.AddWeekAchievementPoint ??= 0;
    this.GiftGp ??= 0;
    this.GiftLevel ??= 0;
    this.AddDayGiftGp ??= 0;
    this.AddWeekGiftGp ??= 0;
    this.AddWeekLeagueScore ??= 0;
  },
  describe: "v:AddDayGP:int;v:AddDayOffer:int;v:AddWeekGP:int;v:AddWeekOffer:int;v:AreaName:String;v:AddDayAchievementPoint:int;v:AddWeekAchievementPoint:int;v:GiftGp:int;v:GiftLevel:int;v:AddDayGiftGp:int;v:AddWeekGiftGp:int;v:AddWeekLeagueScore:int",
});
