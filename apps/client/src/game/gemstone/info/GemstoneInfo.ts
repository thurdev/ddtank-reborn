// Gerado de `gemstone/info/GemstoneInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GemstoneInfo {
  declare id: number;
  declare name: string;
  declare type: string;
  declare attack: string;
  declare defence: string;
  declare agility: string;
  declare luck: string;
  declare item_grade: number;

  constructor() {
    $init(this);
  }

}
$class(GemstoneInfo, "gemstone.info.GemstoneInfo", {
  fields(this: GemstoneInfo) {
    this.id ??= 0;
    this.name ??= null;
    this.type ??= null;
    this.attack ??= null;
    this.defence ??= null;
    this.agility ??= null;
    this.luck ??= null;
    this.item_grade ??= 0;
  },
  describe: "v:id:int;v:name:String;v:type:String;v:attack:String;v:defence:String;v:agility:String;v:luck:String;v:item_grade:int",
});
