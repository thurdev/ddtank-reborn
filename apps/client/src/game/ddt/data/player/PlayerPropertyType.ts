// Gerado de `ddt/data/player/PlayerPropertyType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PlayerPropertyType {
  static readonly LastLuckyNum: string = "luckynum";
  static readonly Exp: number = 1;
  static readonly Offer: number = 2;
  static readonly Attack: number = 1;
  static readonly Defence: number = 5;
  static readonly Agility: number = 3;
  static readonly Luck: number = 4;
  static readonly Damage: number = 8;
  static readonly Recovery: number = 7;
  static readonly MaxHp: number = 3;

  constructor() {
    $init(this);
  }

}
$class(PlayerPropertyType, "ddt.data.player.PlayerPropertyType");
