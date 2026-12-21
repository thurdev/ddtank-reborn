// Gerado de `gemstone/info/GemstoneUpGradeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { GemstListInfo } from "./GemstListInfo";

export class GemstoneUpGradeInfo {
  declare isUp: boolean;
  declare isMaxLevel: boolean;
  declare isFall: boolean;
  declare fightSpiritId: number;
  declare level: number;
  declare exp: number;
  declare place: number;
  declare equipPlace: number;
  declare list: GemstListInfo[];
  declare dir: number;
  declare num: number;

  constructor() {
    $init(this);
  }

}
$class(GemstoneUpGradeInfo, "gemstone.info.GemstoneUpGradeInfo", {
  fields(this: GemstoneUpGradeInfo) {
    this.isUp ??= false;
    this.isMaxLevel ??= false;
    this.isFall ??= false;
    this.fightSpiritId ??= 0;
    this.level ??= 0;
    this.exp ??= 0;
    this.place ??= 0;
    this.equipPlace ??= 0;
    this.list ??= null;
    this.dir ??= 0;
    this.num ??= 0;
  },
  describe: "v:isUp:Boolean;v:isMaxLevel:Boolean;v:isFall:Boolean;v:fightSpiritId:int;v:level:int;v:exp:int;v:place:int;v:equipPlace:int;v:list:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:dir:int;v:num:int",
});
