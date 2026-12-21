// Gerado de `guildMemberWeek/data/GuildMemberWeekItemsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GuildMemberWeekItemsInfo {
  declare ActivityType: number;
  declare Quality: number;
  declare TemplateID: number;
  declare ValidDate: number;
  declare Count: number;
  declare IsBind: boolean;
  declare StrengthLevel: number;
  declare AttackCompose: number;
  declare DefendCompose: number;
  declare AgilityCompose: number;
  declare LuckCompose: number;

  constructor(param1: number = 0, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this.Quality = param1;
    this.TemplateID = param2;
  }

}
$class(GuildMemberWeekItemsInfo, "guildMemberWeek.data.GuildMemberWeekItemsInfo", {
  fields(this: GuildMemberWeekItemsInfo) {
    this.ActivityType ??= 0;
    this.Quality ??= 0;
    this.TemplateID ??= 0;
    this.ValidDate ??= 0;
    this.Count = 1;
    this.IsBind ??= false;
    this.StrengthLevel ??= 0;
    this.AttackCompose ??= 0;
    this.DefendCompose ??= 0;
    this.AgilityCompose ??= 0;
    this.LuckCompose ??= 0;
  },
  describe: "v:ActivityType:int;v:Quality:int;v:TemplateID:int;v:ValidDate:int;v:Count:int;v:IsBind:Boolean;v:StrengthLevel:int;v:AttackCompose:int;v:DefendCompose:int;v:AgilityCompose:int;v:LuckCompose:int",
});
