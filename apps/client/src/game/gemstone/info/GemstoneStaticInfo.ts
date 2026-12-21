// Gerado de `gemstone/info/GemstoneStaticInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GemstoneStaticInfo {
  declare id: number;
  declare fightSpiritIcon: string;
  declare level: number;
  declare attack: number;
  declare defence: number;
  declare agility: number;
  declare luck: number;
  declare Exp: number;
  declare blood: number;

  constructor() {
    $init(this);
  }

}
$class(GemstoneStaticInfo, "gemstone.info.GemstoneStaticInfo", {
  fields(this: GemstoneStaticInfo) {
    this.id ??= 0;
    this.fightSpiritIcon ??= null;
    this.level ??= 0;
    this.attack ??= 0;
    this.defence ??= 0;
    this.agility ??= 0;
    this.luck ??= 0;
    this.Exp ??= 0;
    this.blood ??= 0;
  },
  describe: "v:id:int;v:fightSpiritIcon:String;v:level:int;v:attack:int;v:defence:int;v:agility:int;v:luck:int;v:Exp:int;v:blood:int",
});
