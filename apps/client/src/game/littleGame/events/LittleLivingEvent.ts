// Gerado de `littleGame/events/LittleLivingEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LittleLivingEvent extends Event {
  declare _paras: any[];

  static readonly Die: string = "die";
  static readonly PosChenged: string = "posChanged";
  static readonly Collided: string = "collide";
  static readonly DirectionChanged: string = "directionChanged";
  static readonly DoAction: string = "doAction";
  static readonly InhaledChanged: string = "inhaledChanged";
  static readonly GetScore: string = "getscore";
  static readonly HeadChanged: string = "headChanged";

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
$class(LittleLivingEvent, "littleGame.events.LittleLivingEvent", {
  fields(this: LittleLivingEvent) {
    this._paras ??= null;
  },
  describe: "a:paras:Array:readonly",
});
