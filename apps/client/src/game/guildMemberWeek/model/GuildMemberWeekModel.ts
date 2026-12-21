// Gerado de `guildMemberWeek/model/GuildMemberWeekModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class GuildMemberWeekModel extends EventDispatcher {
  declare isOpen: boolean;
  declare upData: string;
  declare MyRanking: number;
  declare MyContribute: number;
  declare AddRanking: any[];
  declare TopTenMemberData: any[];
  declare TopTenGiftData: any[];
  declare TopTenAddPointBook: any[];
  declare PlayerAddPointBook: any[];
  declare PlayerAddPointBookBefor: any[];
  declare CanAddPointBook: boolean;
  declare ActivityStartTime: string;
  declare ActivityEndTime: string;
  declare items: any[];

  constructor() {
    super();
    $init(this);
  }

}
$class(GuildMemberWeekModel, "guildMemberWeek.model.GuildMemberWeekModel", {
  fields(this: GuildMemberWeekModel) {
    this.isOpen ??= false;
    this.upData = "no record...";
    this.MyRanking = 10;
    this.MyContribute = 0;
    this.AddRanking ??= null;
    this.TopTenMemberData ??= null;
    this.TopTenGiftData ??= null;
    this.TopTenAddPointBook ??= null;
    this.PlayerAddPointBook ??= null;
    this.PlayerAddPointBookBefor ??= null;
    this.CanAddPointBook = true;
    this.ActivityStartTime = "Início do evento";
    this.ActivityEndTime = "Fim do evento";
    this.items ??= null;
    this.AddRanking = new Array();
    this.TopTenMemberData = new Array();
    this.TopTenGiftData = new Array("7007,5,7010,5,7012,5,7006,5", "7007,5,7010,5,7012,5,7006,4", "7007,5,7010,5,7012,4,7006,4", "7007,5,7010,4,7012,4,7006,4", "7007,4,7010,4,7012,4,7006,4", "7007,4,7010,4,7012,4,7006,3", "7007,4,7010,4,7012,3,7006,3", "7007,4,7010,3,7012,3,7006,3", "7007,3,7010,3,7012,3,7006,3", "7007,3,7010,3,7012,3,7006,2");
    this.TopTenAddPointBook = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    this.PlayerAddPointBook = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    this.PlayerAddPointBookBefor = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  },
  describe: "v:isOpen:Boolean;v:upData:String;v:MyRanking:int;v:MyContribute:int;v:AddRanking:Array;v:TopTenMemberData:Array;v:TopTenGiftData:Array;v:TopTenAddPointBook:Array;v:PlayerAddPointBook:Array;v:PlayerAddPointBookBefor:Array;v:CanAddPointBook:Boolean;v:ActivityStartTime:String;v:ActivityEndTime:String;v:items:Array",
});
