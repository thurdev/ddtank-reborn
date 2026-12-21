// Gerado de `ddt/view/tips/LevelTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LevelTipInfo {
  declare Level: number;
  declare Repute: number;
  declare Win: number;
  declare exploit: number;
  declare Total: number;
  declare Battle: number;
  declare enableTip: boolean;
  declare team: number;
  declare nickName: string;

  constructor() {
    $init(this);
  }

}
$class(LevelTipInfo, "ddt.view.tips.LevelTipInfo", {
  fields(this: LevelTipInfo) {
    this.Level ??= 0;
    this.Repute ??= 0;
    this.Win ??= 0;
    this.exploit ??= 0;
    this.Total ??= 0;
    this.Battle ??= 0;
    this.enableTip ??= false;
    this.team = 1;
    this.nickName ??= null;
  },
  describe: "v:Level:int;v:Repute:int;v:Win:int;v:exploit:int;v:Total:int;v:Battle:int;v:enableTip:Boolean;v:team:int;v:nickName:String",
});
