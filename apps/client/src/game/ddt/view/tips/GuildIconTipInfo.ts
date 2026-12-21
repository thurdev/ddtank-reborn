// Gerado de `ddt/view/tips/GuildIconTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GuildIconTipInfo {
  declare Level: number;
  declare State: number;
  declare Repute: number;

  static readonly MEMBER: number = 1;
  static readonly NEUTRAL: number = 2;
  static readonly ENEMY: number = 3;

  constructor() {
    $init(this);
  }

}
$class(GuildIconTipInfo, "ddt.view.tips.GuildIconTipInfo", {
  fields(this: GuildIconTipInfo) {
    this.Level ??= 0;
    this.State ??= 0;
    this.Repute ??= 0;
  },
  describe: "v:Level:int;v:State:int;v:Repute:int",
});
