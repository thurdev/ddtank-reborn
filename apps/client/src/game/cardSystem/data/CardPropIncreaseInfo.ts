// Gerado de `cardSystem/data/CardPropIncreaseInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class CardPropIncreaseInfo {
  declare Level: number;
  declare Attack: number;
  declare Defend: number;
  declare Agility: number;
  declare Lucky: number;
  declare Guard: number;
  declare Damage: number;

  constructor() {
    $init(this);
  }

}
$class(CardPropIncreaseInfo, "cardSystem.data.CardPropIncreaseInfo", {
  fields(this: CardPropIncreaseInfo) {
    this.Level ??= 0;
    this.Attack ??= 0;
    this.Defend ??= 0;
    this.Agility ??= 0;
    this.Lucky ??= 0;
    this.Guard ??= 0;
    this.Damage ??= 0;
  },
  describe: "v:Level:int;v:Attack:int;v:Defend:int;v:Agility:int;v:Lucky:int;v:Guard:int;v:Damage:int",
});
