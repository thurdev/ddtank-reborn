// Gerado de `ddt/events/PlayerEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class PlayerEvent extends Event {
  declare _value: number;
  declare _old: number;
  declare _paras: any[];

  static readonly BLOOD_CHANGED: string = "bloodChanged";
  static readonly TEAM_CHANGED: string = "teamChanged";
  static readonly HOST_CHANGED: string = "hostChanged";
  static readonly READY_CHANGED: string = "readyChanged";
  static readonly ROOMPOS_CHANGED: string = "roomposChanged";
  static readonly POS_CHANGED: string = "posChanged";
  static readonly POS_DEAD_PLAYER: string = "posDeadPlayer";
  static readonly INVIOLABLE_CHANGED: string = "inviolableChanged";
  static readonly SHOOT: string = "shoot";
  static readonly BEGIN_SHOOT: string = "beginShoot";
  static readonly DANDER_CHANGED: string = "danderChanged";
  static readonly FORZEN_CHANGED: string = "forzenChanged";
  static readonly ATTACKING_CHANGED: string = "attackingChanged";
  static readonly USING_PROP: string = "usingProp";
  static readonly DIR_CHANGED: string = "dirChanged";
  static readonly ADD_STATE: string = "addState";
  static readonly HIDDEN_CHANGED: string = "hiddenChanged";
  static readonly NONOLE_CHANGED: string = "noNoleChanged";
  static readonly TRANSMIT: string = "transmit";
  static readonly START_MOVING: string = "startMoving";
  static readonly STOP_MOVING: string = "stopMoving";
  static readonly ENERGY_CHANGED: string = "energyChanged";
  static readonly GUNANGLE_CHANGED: string = "gunangleChanged";
  static readonly PLAYERANGLE_CHANGED: string = "playerangleChanged";
  static readonly FORCE_CHANGED: string = "forceChanged";
  static readonly BOMB_CHANGED: string = "bombChanged";
  static readonly DIE: string = "die";
  static readonly TARGETPOS_CHANGED: string = "targetposChanged";
  static readonly BEGIN_NEW_TURN: string = "beginNewTurn";
  static readonly USING_SPECIAL_SKILL: string = "usingSpecialSkill";
  static readonly TROPHY_EVENT: string = "trophyEvent";
  static readonly LEADER_CHANGE: string = "leaderchange";
  static readonly PLAYER_OUT_SHOOT: string = "playerOutShoot";
  static readonly PLAYER_SHOOT_TAG: string = "playerShootTag";
  static readonly LOADING_PROGRESS: string = "loadingprogress";
  static readonly UPDATE_GRADE: string = "updateGrade";
  static readonly NOENTERGY_CARTOON: string = "noEnergyCartoon";
  static readonly UPDATE_BLOOD_BYFLYOUTMAO: string = "updateBloodByFlyoutmap";
  static readonly SKIP: string = "skip";
  static readonly BEAT: string = "beat";
  static readonly ONLINE: string = "online";

  constructor(param1: string, param2: number = 0, param3: number = 0, ...rest: any[]) {
    param2 = +param2; param3 = +param3;
    super(param1);
    $init(this);
    this._value = param2;
    this._old = param3;
    this._paras = rest;
  }

  get value(): number {
    return this._value;
  }

  get old(): number {
    return this._old;
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(PlayerEvent, "ddt.events.PlayerEvent", {
  fields(this: PlayerEvent) {
    this._value ??= NaN;
    this._old ??= NaN;
    this._paras ??= null;
  },
  describe: "a:value:Number:readonly;a:old:Number:readonly;a:paras:Array:readonly",
});
