// Gerado de `petsBag/data/PetMoePropertyInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetMoePropertyInfo {
  declare Level: number;
  declare Attack: number;
  declare Lucky: number;
  declare Agility: number;
  declare Blood: number;
  declare Defence: number;
  declare Guard: number;
  declare Exp: number;

  constructor() {
    $init(this);
  }

}
$class(PetMoePropertyInfo, "petsBag.data.PetMoePropertyInfo", {
  fields(this: PetMoePropertyInfo) {
    this.Level ??= 0;
    this.Attack ??= 0;
    this.Lucky ??= 0;
    this.Agility ??= 0;
    this.Blood ??= 0;
    this.Defence ??= 0;
    this.Guard ??= 0;
    this.Exp ??= 0;
  },
  describe: "v:Level:int;v:Attack:int;v:Lucky:int;v:Agility:int;v:Blood:int;v:Defence:int;v:Guard:int;v:Exp:int",
});
