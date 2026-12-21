// Gerado de `accumulativeLogin/data/AccumulativeLoginRewardData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class AccumulativeLoginRewardData {
  declare Count: number;
  declare RewardItemID: number;
  declare ID: number;
  declare IsSelect: boolean;
  declare IsBind: boolean;
  declare RewardItemValid: number;
  declare RewardItemCount: number;
  declare StrengthenLevel: number;
  declare AttackCompose: number;
  declare DefendCompose: number;
  declare AgilityCompose: number;
  declare LuckCompose: number;

  constructor() {
    $init(this);
  }

}
$class(AccumulativeLoginRewardData, "accumulativeLogin.data.AccumulativeLoginRewardData", {
  fields(this: AccumulativeLoginRewardData) {
    this.Count ??= 0;
    this.RewardItemID ??= 0;
    this.ID ??= 0;
    this.IsSelect ??= false;
    this.IsBind ??= false;
    this.RewardItemValid ??= 0;
    this.RewardItemCount ??= 0;
    this.StrengthenLevel ??= 0;
    this.AttackCompose ??= 0;
    this.DefendCompose ??= 0;
    this.AgilityCompose ??= 0;
    this.LuckCompose ??= 0;
  },
  describe: "v:Count:int;v:RewardItemID:int;v:ID:int;v:IsSelect:Boolean;v:IsBind:Boolean;v:RewardItemValid:int;v:RewardItemCount:int;v:StrengthenLevel:int;v:AttackCompose:int;v:DefendCompose:int;v:AgilityCompose:int;v:LuckCompose:int",
});
