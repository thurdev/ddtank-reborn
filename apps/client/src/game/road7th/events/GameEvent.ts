// Gerado de `road7th/events/GameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GameEvent extends Event {
  declare _val: number;
  declare _old: number;
  declare _params: any[];

  static readonly NewTurn: string = "newTurn";
  static readonly CurrentChanged: string = "currentChanged";
  static readonly GameStart: string = "gameStart";
  static readonly GameOver: string = "gameOver";
  static readonly WindChanged: string = "windChanged";
  static readonly AddLiving: string = "addLiving";
  static readonly RemoveLiving: string = "removeLiving";
  static readonly AddBox: string = "addBox";
  static readonly RemoveBox: string = "removeBox";
  static readonly HitLiving: string = "hitLiving";
  static readonly HitSelf: string = "hitSelf";
  static readonly StateChanged: string = "stateChanged";

  constructor(type: string, value: number = 0, old: number = 0, ...arg: any[]) {
    value = +value; old = +old;
    var $pre__val: number = NaN;
    $pre__val = value;
    var $pre__old: number = NaN;
    $pre__old = value;
    var $pre__params: any[] = null;
    $pre__params = arg;
    super(...$pre(new.target, { "_val": $pre__val, "_old": $pre__old, "_params": $pre__params }, [type]) as [any]);
    $init(this);
  }

  get value(): number {
    return this._val;
  }

  get old(): number {
    return this._old;
  }

  get params(): any[] {
    return this._params;
  }

}
$class(GameEvent, "road7th.events.GameEvent", {
  fields(this: GameEvent) {
    this._val ??= NaN;
    this._old ??= NaN;
    this._params ??= null;
  },
  describe: "a:value:Number:readonly;a:old:Number:readonly;a:params:Array:readonly",
});
