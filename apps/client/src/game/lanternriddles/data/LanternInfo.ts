// Gerado de `lanternriddles/data/LanternInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { LanternAwardInfo } from "./LanternAwardInfo";

export class LanternInfo {
  declare QuestionIndex: number;
  declare QuestionID: number;
  declare Count: number;
  declare EndDate: Date;
  declare Option: number;
  declare QuestionContent: string;
  declare Option1: string;
  declare Option2: string;
  declare Option3: string;
  declare Option4: string;
  declare Rank: number;
  declare NickName: string;
  declare TypeVIP: number;
  declare Integer: number;
  declare AwardInfoVec: LanternAwardInfo[];

  constructor() {
    $init(this);
  }

  get IsVIP(): boolean {
    return this.TypeVIP >= 1;
  }

}
$class(LanternInfo, "lanternriddles.data.LanternInfo", {
  fields(this: LanternInfo) {
    this.QuestionIndex ??= 0;
    this.QuestionID ??= 0;
    this.Count ??= 0;
    this.EndDate ??= null;
    this.Option ??= 0;
    this.QuestionContent ??= null;
    this.Option1 ??= null;
    this.Option2 ??= null;
    this.Option3 ??= null;
    this.Option4 ??= null;
    this.Rank ??= 0;
    this.NickName ??= null;
    this.TypeVIP ??= 0;
    this.Integer ??= 0;
    this.AwardInfoVec ??= null;
    this.AwardInfoVec = [];
  },
  describe: "v:QuestionIndex:int;v:QuestionID:int;v:Count:int;v:EndDate:Date;v:Option:int;v:QuestionContent:String;v:Option1:String;v:Option2:String;v:Option3:String;v:Option4:String;v:Rank:int;v:NickName:String;v:TypeVIP:int;v:Integer:int;v:AwardInfoVec:__AS3__.vec::Vector.<lanternriddles.data::LanternAwardInfo>;a:IsVIP:Boolean:readonly",
});
