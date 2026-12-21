// Gerado de `game/model/BaseSettleInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BaseSettleInfo {
  declare playerid: number;
  declare level: number;
  declare hert: number;
  declare hertAll: number;
  declare treatment: number;
  declare treatmentAll: number;
  declare made: number;
  declare madeAll: number;
  declare exp: number;
  declare expAll: number;
  declare VipExp: number;
  declare AcademyOnlineExp: number;
  declare AcademyTeamExp: number;
  declare graded: number;
  declare gradedAll: number;
  declare canEnterHidden: boolean;
  declare score: number;
  declare scoreAll: number;

  constructor() {
    $init(this);
  }

}
$class(BaseSettleInfo, "game.model.BaseSettleInfo", {
  fields(this: BaseSettleInfo) {
    this.playerid ??= 0;
    this.level ??= 0;
    this.hert ??= 0;
    this.hertAll ??= 0;
    this.treatment ??= 0;
    this.treatmentAll ??= 0;
    this.made ??= 0;
    this.madeAll ??= 0;
    this.exp ??= 0;
    this.expAll ??= 0;
    this.VipExp ??= 0;
    this.AcademyOnlineExp ??= 0;
    this.AcademyTeamExp ??= 0;
    this.graded ??= 0;
    this.gradedAll ??= 0;
    this.canEnterHidden ??= false;
    this.score ??= 0;
    this.scoreAll ??= 0;
  },
  describe: "v:playerid:int;v:level:int;v:hert:uint;v:hertAll:uint;v:treatment:uint;v:treatmentAll:uint;v:made:int;v:madeAll:int;v:exp:uint;v:expAll:uint;v:VipExp:int;v:AcademyOnlineExp:int;v:AcademyTeamExp:int;v:graded:uint;v:gradedAll:uint;v:canEnterHidden:Boolean;v:score:int;v:scoreAll:int",
});
