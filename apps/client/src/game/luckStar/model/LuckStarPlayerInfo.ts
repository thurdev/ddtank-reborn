// Gerado de `luckStar/model/LuckStarPlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LuckStarPlayerInfo {
  declare name: string;
  declare rank: number;
  declare starNum: number;
  declare isVip: boolean;

  constructor() {
    $init(this);
  }

}
$class(LuckStarPlayerInfo, "luckStar.model.LuckStarPlayerInfo", {
  fields(this: LuckStarPlayerInfo) {
    this.name ??= null;
    this.rank ??= 0;
    this.starNum ??= 0;
    this.isVip ??= false;
  },
  describe: "v:name:String;v:rank:int;v:starNum:int;v:isVip:Boolean",
});
