// Gerado de `ddt/data/effort/EffortRewardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EffortRewardInfo {
  declare AchievementID: number;
  declare RewardType: number;
  declare RewardPara: string;
  declare RewardValueId: number;
  declare RewardCount: number;

  constructor() {
    $init(this);
  }

}
$class(EffortRewardInfo, "ddt.data.effort.EffortRewardInfo", {
  fields(this: EffortRewardInfo) {
    this.AchievementID ??= 0;
    this.RewardType ??= 0;
    this.RewardPara ??= null;
    this.RewardValueId ??= 0;
    this.RewardCount ??= 0;
  },
  describe: "v:AchievementID:int;v:RewardType:int;v:RewardPara:String;v:RewardValueId:int;v:RewardCount:int",
});
