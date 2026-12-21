// Gerado de `road7th/events/LivingEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LivingEvent extends Event {
  declare _val: number;
  declare _old: number;
  declare _params: any[];

  static readonly MoveTo: string = "moveTo";
  static readonly ShootPreparedChanged: string = "shootPreparedChanged";
  static readonly ShootingChanged: string = "shootingChanged";
  static readonly Shoot: string = "shoot";
  static readonly DirectionChanged: string = "directionChanged";
  static readonly EnergyChanged: string = "energyChanged";
  static readonly BloodChanged: string = "bloodChanged";
  static readonly PosChanged: string = "posChanged";
  static readonly AttackChanged: string = "attackChanged";
  static readonly HiddenChanged: string = "hiddenChanged";
  static readonly BeginShoot: string = "beginShoot";
  static readonly SendShootAction: string = "sendShootAction";
  static readonly AngleChanged: string = "angleChanged";
  static readonly Dress: string = "dress";
  static readonly PLAY_MOVIE: string = "playmovie";

  constructor(type: string, value: number = 0, old: number = 0, ...arg: any[]) {
    value = +value; old = +old;
    var $pre__val: number = NaN;
    $pre__val = value;
    var $pre__old: number = NaN;
    $pre__old = old;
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
$class(LivingEvent, "road7th.events.LivingEvent", {
  fields(this: LivingEvent) {
    this._val ??= NaN;
    this._old ??= NaN;
    this._params ??= null;
  },
  describe: "a:value:Number:readonly;a:old:Number:readonly;a:params:Array:readonly",
});
