// Gerado de `consortion/data/BadgeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BadgeInfo {
  declare BadgeID: number;
  declare BadgeName: string;
  declare Cost: number;
  declare ValidDate: number;
  declare LimitLevel: number;

  constructor() {
    $init(this);
  }

}
$class(BadgeInfo, "consortion.data.BadgeInfo", {
  fields(this: BadgeInfo) {
    this.BadgeID = 1;
    this.BadgeName = "";
    this.Cost = 200;
    this.ValidDate = 30;
    this.LimitLevel = 1;
  },
  describe: "v:BadgeID:int;v:BadgeName:String;v:Cost:int;v:ValidDate:int;v:LimitLevel:int",
});
