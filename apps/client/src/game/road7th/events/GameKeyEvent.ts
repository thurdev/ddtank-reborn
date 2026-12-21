// Gerado de `road7th/events/GameKeyEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GameKeyEvent extends Event {
  declare _charCode: number;

  static readonly KEY_DOWN: string = "key_down";
  static readonly KEY_UP: string = "key_up";

  constructor(type: string, charCode: number = 0, bubbles: boolean = false, cancelable: boolean = false) {
    charCode >>>= 0;
    var $pre__charCode: number = 0;
    $pre__charCode = charCode;
    super(...$pre(new.target, { "_charCode": $pre__charCode }, [type, bubbles, cancelable]) as [any, any, any]);
    $init(this);
  }

  get charCode(): number {
    return this._charCode;
  }

}
$class(GameKeyEvent, "road7th.events.GameKeyEvent", {
  fields(this: GameKeyEvent) {
    this._charCode ??= 0;
  },
  describe: "a:charCode:uint:readonly",
});
