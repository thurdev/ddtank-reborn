// Gerado de `consortion/data/ConsortiaApplyInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaApplyInfo {
  declare ID: number;
  declare ApplyDate: string;
  declare ConsortiaID: number;
  declare ConsortiaName: string;
  declare ChairmanID: number;
  declare ChairmanName: string;
  declare Remark: string;
  declare UserID: number;
  declare UserName: string;
  declare UserLevel: number;
  declare Repute: number;
  declare Win: number;
  declare Total: number;
  declare typeVIP: number;
  declare FightPower: number;
  declare Offer: number;

  constructor() {
    $init(this);
  }

  get IsVIP(): boolean {
    return this.typeVIP >= 1;
  }

}
$class(ConsortiaApplyInfo, "consortion.data.ConsortiaApplyInfo", {
  fields(this: ConsortiaApplyInfo) {
    this.ID ??= 0;
    this.ApplyDate ??= null;
    this.ConsortiaID ??= 0;
    this.ConsortiaName ??= null;
    this.ChairmanID ??= 0;
    this.ChairmanName ??= null;
    this.Remark ??= null;
    this.UserID ??= 0;
    this.UserName ??= null;
    this.UserLevel ??= 0;
    this.Repute ??= 0;
    this.Win ??= 0;
    this.Total ??= 0;
    this.typeVIP ??= 0;
    this.FightPower ??= 0;
    this.Offer ??= 0;
  },
  describe: "v:ID:int;v:ApplyDate:String;v:ConsortiaID:int;v:ConsortiaName:String;v:ChairmanID:int;v:ChairmanName:String;v:Remark:String;v:UserID:int;v:UserName:String;v:UserLevel:int;v:Repute:int;v:Win:int;v:Total:int;v:typeVIP:int;v:FightPower:int;v:Offer:int;a:IsVIP:Boolean:readonly",
});
