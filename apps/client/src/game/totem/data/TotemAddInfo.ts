// Gerado de `totem/data/TotemAddInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TotemAddInfo {
  declare Attack: number;
  declare Defence: number;
  declare Agility: number;
  declare Luck: number;
  declare Blood: number;
  declare Damage: number;
  declare Guard: number;

  constructor() {
    $init(this);
  }

}
$class(TotemAddInfo, "totem.data.TotemAddInfo", {
  fields(this: TotemAddInfo) {
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Agility ??= 0;
    this.Luck ??= 0;
    this.Blood ??= 0;
    this.Damage ??= 0;
    this.Guard ??= 0;
  },
  describe: "v:Attack:int;v:Defence:int;v:Agility:int;v:Luck:int;v:Blood:int;v:Damage:int;v:Guard:int",
});
