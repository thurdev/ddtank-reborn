// Gerado de `hamster/events/GameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GameEvent extends Event {
  declare _paras: any[];

  static readonly STATE_CHANGE: string = "stateChange";
  static readonly GAME_PLAY: string = "gamePlay";
  static readonly HIT_ADDSCORE: string = "hitAddScore";
  static readonly QUICKEN: string = "quicken";

  constructor(type: string, ...args: any[]) {
    super(type);
    $init(this);
    this._paras = args;
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(GameEvent, "hamster.events.GameEvent", {
  fields(this: GameEvent) {
    this._paras ??= null;
  },
  describe: "a:paras:Array:readonly",
});
