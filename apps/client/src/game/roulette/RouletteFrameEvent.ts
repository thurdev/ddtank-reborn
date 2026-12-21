// Gerado de `roulette/RouletteFrameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class RouletteFrameEvent extends Event {
  declare _reward: string;
  declare _arr: any[];

  static readonly ROULETTE_RESULT: string = "roulette_result";
  static readonly GUN_VISIBLE: string = "gun_visible";
  static readonly ROULETTE_VISIBLE: string = "roulette_visible";
  static readonly LEFTGUN_ENABLE: string = "leftGun_enable";
  static readonly BUTTON_CLICK: string = "button_click";

  constructor(param1: string, param2: string = null, param3: any[] = null, param4: boolean = false, param5: boolean = false) {
    super(param1);
    $init(this);
    this._reward = param2;
    this._arr = param3;
  }

  get reward(): string {
    return this._reward;
  }

  get arr(): any[] {
    return this._arr;
  }

}
$class(RouletteFrameEvent, "roulette.RouletteFrameEvent", {
  fields(this: RouletteFrameEvent) {
    this._reward ??= null;
    this._arr ??= null;
  },
  describe: "a:reward:String:readonly;a:arr:Array:readonly",
});
