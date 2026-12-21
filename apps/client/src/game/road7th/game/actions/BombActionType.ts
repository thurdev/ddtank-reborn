// Gerado de `road7th/game/actions/BombActionType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BombActionType {
  static readonly Walk: string = "walk";
  static readonly Stand: string = "stand";
  static readonly Shoot: string = "shoot";
  static readonly BeatA: string = "beatA";
  static readonly BeatB: string = "beatB";
  static readonly Beat2: string = "beat2";
  static readonly Cry: string = "cry";
  static readonly Born: string = "born";
  static readonly Renew: string = "renew";
  static readonly Angry: string = "angry";
  static readonly Die: string = "die";
  static readonly BOMB: number = 2;
  static readonly FLY_OUT: number = 3;
  static readonly KILL_PLAYER: number = 5;

  constructor() {
    $init(this);
  }

}
$class(BombActionType, "road7th.game.actions.BombActionType");
