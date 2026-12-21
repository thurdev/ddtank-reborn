// Gerado de `littleGame/events/LittleGameSocketEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class LittleGameSocketEvent extends Event {
  declare _pkg: PackageIn;

  static readonly INHALED: string = "inhaled";
  static readonly WORLD_LIST: string = "worldlist";
  static readonly START_LOAD: string = "startload";
  static readonly GAME_START: string = "gamestart";
  static readonly ADD_SPRITE: string = "addsprite";
  static readonly REMOVE_SPRITE: string = "removesprite";
  static readonly MOVE: string = "move";
  static readonly ADD_SCHEDULE: string = "addschedule";
  static readonly REMOVE_SCHEDULE: string = "removeschedule";
  static readonly INVOKE_SCHEDULE: string = "invokeschedule";
  static readonly UPDATE_POS: string = "updatepos";
  static readonly ADD_OBJECT: string = "addObject";
  static readonly REMOVE_OBJECT: string = "removeObject";
  static readonly INVOKE_OBJECT: string = "invokeObject";
  static readonly UPDATELIVINGSPROPERTY: string = "updatelivingsproperty";
  static readonly DOMOVIE: string = "domive";
  static readonly DOACTION: string = "doaction";
  static readonly GETSCORE: string = "getscore";
  static readonly SETCLOCK: string = "setclock";
  static readonly PONG: string = "pong";
  static readonly NET_DELAY: string = "netdelay";
  static readonly KICK_PLAYE: string = "kickpalyer";

  constructor(type: string, pkg: PackageIn = null) {
    super(type);
    $init(this);
    this._pkg = pkg;
  }

  get pkg(): PackageIn {
    return this._pkg;
  }

}
$class(LittleGameSocketEvent, "littleGame.events.LittleGameSocketEvent", {
  fields(this: LittleGameSocketEvent) {
    this._pkg ??= null;
  },
  describe: "a:pkg:road7th.comm::PackageIn:readonly",
});
