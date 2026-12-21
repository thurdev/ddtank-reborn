// Gerado de `ddt/data/effort/EffortQualificationInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EffortQualificationInfo {
  declare AchievementID: number;
  declare CondictionID: number;
  declare CondictionType: number;
  declare Condiction_Para1: number;
  declare Condiction_Para2: number;
  declare para2_currentValue: number;

  constructor() {
    $init(this);
  }

}
$class(EffortQualificationInfo, "ddt.data.effort.EffortQualificationInfo", {
  fields(this: EffortQualificationInfo) {
    this.AchievementID ??= 0;
    this.CondictionID ??= 0;
    this.CondictionType ??= 0;
    this.Condiction_Para1 ??= 0;
    this.Condiction_Para2 ??= 0;
    this.para2_currentValue ??= 0;
  },
  describe: "v:AchievementID:int;v:CondictionID:int;v:CondictionType:int;v:Condiction_Para1:int;v:Condiction_Para2:int;v:para2_currentValue:int",
});
