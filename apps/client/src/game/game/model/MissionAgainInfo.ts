// Gerado de `game/model/MissionAgainInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class MissionAgainInfo {
  declare host: string;
  declare value: number;
  declare win: boolean;
  declare hasLevelAgain: boolean;

  constructor() {
    $init(this);
  }

}
$class(MissionAgainInfo, "game.model.MissionAgainInfo", {
  fields(this: MissionAgainInfo) {
    this.host ??= null;
    this.value ??= 0;
    this.win ??= false;
    this.hasLevelAgain = false;
  },
  describe: "v:host:String;v:value:int;v:win:Boolean;v:hasLevelAgain:Boolean",
});
