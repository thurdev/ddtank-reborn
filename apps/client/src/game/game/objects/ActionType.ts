// Gerado de `game/objects/ActionType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";

export class ActionType {
  static readonly STAND_ACTION: string = "stand";
  static readonly ANGRY_ACTION: string = "angry";
  static readonly DEFENCE_ACTION: string = "shield";
  static readonly FORZEN_ACTION: string = "cryB";
  static readonly STANDB_ACTION: string = "standB";
  static readonly STANDC_ACTION: string = "standC";
  static readonly STANDD_ACTION: string = "standD";
  static readonly PICK: number = 1;
  static readonly BOMB: number = 2;
  static readonly START_MOVE: number = 3;
  static readonly FLY_OUT: number = 4;
  static readonly KILL_PLAYER: number = 5;
  static readonly TRANSLATE: number = 6;
  static readonly FORZEN: number = 7;
  static readonly CHANGE_SPEED: number = 8;
  static readonly UNFORZEN: number = 9;
  static readonly DANER: number = 10;
  static readonly CURE: number = 11;
  static readonly PLAYBUFFER: number = 15;
  static readonly Laser: number = 16;
  static readonly GEM_DEFENSE_CHANGED: number = 12;
  static readonly CHANGE_STATE: number = 13;
  static readonly DO_ACTION: number = 14;
  static readonly BOMBED: number = 17;
  declare static ACTION_TYPES: any[];
  static readonly PUP: number = 18;
  static readonly AUP: number = 19;
  static readonly PET: number = 20;

  constructor() {
    $init(this);
  }

}
$class(ActionType, "game.objects.ActionType");
$statics(ActionType, ["ACTION_TYPES"], () => {
  ActionType.ACTION_TYPES = [ActionType.STAND_ACTION, ActionType.ANGRY_ACTION, ActionType.DEFENCE_ACTION, ActionType.FORZEN_ACTION, ActionType.STANDB_ACTION, ActionType.STANDC_ACTION, ActionType.STANDD_ACTION];
});
