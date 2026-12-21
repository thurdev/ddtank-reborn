// Gerado de `littleGame/events/LittleGameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LittleGameEvent extends Event {
  declare _paras: any[];

  static readonly AddLiving: string = "addLiving";
  static readonly RemoveLiving: string = "removeLiving";
  static readonly Update: string = "update";
  static readonly Mark: string = "mark";
  static readonly Startup: string = "startup";
  static readonly Shutdown: string = "shutdown";
  static readonly SoundEnabledChanged: string = "soundEnabledChanged";
  static readonly ActivedChanged: string = "activedChanged";
  static readonly SelfInhaleChanged: string = "selfInhaledChanged";

  constructor(type: string, ...arg: any[]) {
    var $pre__paras: any[] = null;
    $pre__paras = arg;
    super(...$pre(new.target, { "_paras": $pre__paras }, [type]) as [any]);
    $init(this);
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(LittleGameEvent, "littleGame.events.LittleGameEvent", {
  fields(this: LittleGameEvent) {
    this._paras ??= null;
  },
  describe: "a:paras:Array:readonly",
});
