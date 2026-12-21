// Gerado de `cardSystem/data/SetsUpgradeRuleInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SetsUpgradeRuleInfo {
  declare Level: number;
  declare Exp: number;
  declare UpdateCardCount: number;
  declare MinExp: number;
  declare MaxExp: number;
  declare ResetCardCount: number;
  declare ResetMoney: number;

  constructor() {
    $init(this);
  }

}
$class(SetsUpgradeRuleInfo, "cardSystem.data.SetsUpgradeRuleInfo", {
  fields(this: SetsUpgradeRuleInfo) {
    this.Level ??= 0;
    this.Exp ??= 0;
    this.UpdateCardCount ??= 0;
    this.MinExp ??= 0;
    this.MaxExp ??= 0;
    this.ResetCardCount ??= 0;
    this.ResetMoney ??= 0;
  },
  describe: "v:Level:int;v:Exp:int;v:UpdateCardCount:int;v:MinExp:int;v:MaxExp:int;v:ResetCardCount:int;v:ResetMoney:int",
});
