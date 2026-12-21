// Gerado de `ddt/data/store/FineSuitVo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FineSuitVo {
  declare level: number;
  declare type: number;
  declare materialID: number;
  declare exp: number;
  declare Defence: number;
  declare hp: number;
  declare Luck: number;
  declare Agility: number;
  declare MagicDefence: number;
  declare Armor: number;

  constructor() {
    $init(this);
  }

}
$class(FineSuitVo, "ddt.data.store.FineSuitVo", {
  fields(this: FineSuitVo) {
    this.level ??= 0;
    this.type ??= 0;
    this.materialID ??= 0;
    this.exp ??= 0;
    this.Defence ??= 0;
    this.hp ??= 0;
    this.Luck ??= 0;
    this.Agility ??= 0;
    this.MagicDefence ??= 0;
    this.Armor ??= 0;
  },
  describe: "v:level:int;v:type:int;v:materialID:int;v:exp:int;v:Defence:int;v:hp:int;v:Luck:int;v:Agility:int;v:MagicDefence:int;v:Armor:int",
});
